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
  "Gemini 2.5 Flash": "gemini-2.5-flash",
  "Gemini 2.0 Flash": "gemini-2.0-flash",
  "Gemini 1.5 Flash": "gemini-1.5-flash",
  "GPT-4o": "gemini-2.5-flash",
  "Claude 3.7 Sonnet": "gemini-2.5-flash",
  "Llama 3.3 70B": "gemini-2.5-flash",
};

export async function POST(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  if (!session) {
    return NextResponse.json(
      { error: "Unauthorized. Please sign in to use the AI Assistant." },
      { status: 401 }
    );
  }

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "GEMINI_API_KEY is not configured in .env.local." },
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
  const modelId = (model && MODEL_MAP[model]) || "gemini-2.5-flash";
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

  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${modelId}:generateContent?key=${encodeURIComponent(
    apiKey
  )}`;

  try {
    const response = await fetch(endpoint, {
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

    const data = await response.json();

    if (!response.ok) {
      const apiError =
        data?.error?.message ||
        `Gemini API returned status ${response.status}.`;
      return NextResponse.json({ error: apiError }, { status: response.status });
    }

    const content =
      data?.candidates?.[0]?.content?.parts
        ?.map((part: { text?: string }) => part.text ?? "")
        .join("")
        .trim() || "No response text was returned by Gemini.";

    return NextResponse.json({
      content,
      model: modelId,
      latencyMs: Date.now() - start,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to reach the Gemini API.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
