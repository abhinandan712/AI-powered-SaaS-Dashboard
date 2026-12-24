import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";

const chatRequestSchema = z.object({
  prompt: z
    .string()
    .trim()
    .min(1, "Prompt cannot be empty.")
    .max(4000, "Prompt must be under 4,000 characters."),
  model: z.string().optional(),
  history: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().max(8000),
      })
    )
    .max(20)
    .optional(),
});

const MODEL_MAP: Record<string, string> = {
  "Gemini 3.5 Flash Lite": "gemini-3.5-flash-lite",
  "Gemini 3.5 Flash": "gemini-3.5-flash",
  "Gemini 2.5 Pro": "gemini-2.5-pro",
};

// Lightweight per-user in-memory rate limiter (20 requests / minute)
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 20;
const globalForRate = globalThis as unknown as {
  __pulseaiChatRate?: Map<string, { count: number; resetAt: number }>;
};

function checkRateLimit(userId: string): boolean {
  if (!globalForRate.__pulseaiChatRate) {
    globalForRate.__pulseaiChatRate = new Map();
  }
  const now = Date.now();
  const entry = globalForRate.__pulseaiChatRate.get(userId);
  if (!entry || now > entry.resetAt) {
    globalForRate.__pulseaiChatRate.set(userId, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return true;
  }
  if (entry.count >= RATE_LIMIT_MAX) {
    return false;
  }
  entry.count += 1;
  return true;
}

export async function POST(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in to use the AI Assistant." },
      { status: 401 }
    );
  }

  if (!checkRateLimit(session.id)) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Please wait a minute and try again." },
      { status: 429 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured in the server environment." },
      { status: 500 }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = chatRequestSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid request payload." },
      { status: 400 }
    );
  }

  const { prompt, model, history } = parsed.data;
  const modelId = (model && MODEL_MAP[model]) || "gemini-3.5-flash-lite";
  const start = Date.now();

  const contents = [
    ...(history ?? []).slice(-10).map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    })),
    {
      role: "user",
      parts: [{ text: prompt }],
    },
  ];

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:streamGenerateContent?alt=sse&key=${encodeURIComponent(
    apiKey
  )}`;

  try {
    const upstream = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: {
          parts: [
            {
              text: "You are PulseAI, a helpful, concise, and professional AI assistant inside a SaaS dashboard for project management and analytics.",
            },
          ],
        },
        contents,
      }),
    });

    if (!upstream.ok) {
      let apiError = `Gemini API returned status ${upstream.status}.`;
      try {
        const errJson = (await upstream.json()) as {
          error?: { message?: string };
        };
        if (errJson?.error?.message) apiError = errJson.error.message;
      } catch {
        // fall back to generic status message
      }
      if (upstream.status === 429) {
        apiError = "Gemini API quota exceeded. Please try again shortly.";
      }
      return NextResponse.json({ error: apiError }, { status: upstream.status });
    }

    if (!upstream.body) {
      return NextResponse.json(
        { error: "Upstream response stream was empty." },
        { status: 502 }
      );
    }

    const encoder = new TextEncoder();
    const decoder = new TextDecoder();
    const reader = upstream.body.getReader();

    const stream = new ReadableStream({
      async start(controller) {
        let buffer = "";
        try {
          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });

            const lines = buffer.split("\n");
            buffer = lines.pop() ?? "";

            for (const line of lines) {
              const trimmed = line.trim();
              if (!trimmed.startsWith("data:")) continue;
              const jsonText = trimmed.slice(5).trim();
              if (!jsonText || jsonText === "[DONE]") continue;
              try {
                const payload = JSON.parse(jsonText) as {
                  candidates?: Array<{
                    content?: { parts?: Array<{ text?: string }> };
                  }>;
                };
                const chunk =
                  payload.candidates?.[0]?.content?.parts
                    ?.map((p) => p.text ?? "")
                    .join("") ?? "";
                if (chunk) {
                  controller.enqueue(
                    encoder.encode(
                      `data: ${JSON.stringify({ text: chunk })}\n\n`
                    )
                  );
                }
              } catch {
                // skip malformed partial SSE frames
              }
            }
          }

          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                done: true,
                model: modelId,
                latencyMs: Date.now() - start,
              })}\n\n`
            )
          );
          controller.close();
        } catch (err) {
          controller.enqueue(
            encoder.encode(
              `data: ${JSON.stringify({
                error:
                  err instanceof Error ? err.message : "Streaming interrupted.",
              })}\n\n`
            )
          );
          controller.close();
        }
      },
      cancel() {
        reader.cancel().catch(() => {});
      },
    });

    return new Response(stream, {
      headers: {
        "Content-Type": "text/event-stream; charset=utf-8",
        "Cache-Control": "no-cache, no-transform",
        Connection: "keep-alive",
      },
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to reach the Gemini API.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
