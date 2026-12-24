/**
 * AI Service Boundary (Streaming SSE Client)
 * ------------------------------------------
 * Consumes incremental Server-Sent Events from `/api/chat`, which securely
 * streams from Google Gemini using server-side `GEMINI_API_KEY`.
 */

export interface AICompletionRequest {
  prompt: string;
  model?: string;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
  signal?: AbortSignal;
  onChunk?: (chunk: string, accumulated: string) => void;
}

export interface AICompletionResponse {
  content: string;
  model: string;
  latencyMs: number;
}

export async function generateAICompletion(
  req: AICompletionRequest
): Promise<AICompletionResponse> {
  const start = Date.now();
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt: req.prompt,
      model: req.model,
      history: req.history,
    }),
    signal: req.signal,
  });

  if (!response.ok) {
    const errData = (await response.json().catch(() => ({}))) as {
      error?: string;
    };
    throw new Error(
      errData.error || `Request failed with status ${response.status}.`
    );
  }

  const contentType = response.headers.get("content-type") || "";
  // Support standard JSON fallback in case of mocked tests or non-SSE upstream
  if (!contentType.includes("text/event-stream") || !response.body) {
    const data = (await response.json()) as Partial<AICompletionResponse>;
    const content = data.content || "";
    req.onChunk?.(content, content);
    return {
      content,
      model: data.model || req.model || "gemini-3.5-flash-lite",
      latencyMs: data.latencyMs ?? Date.now() - start,
    };
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let accumulated = "";
  let resolvedModel = req.model || "gemini-3.5-flash-lite";
  let latencyMs = 0;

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
      if (!jsonText) continue;

      let event: {
        text?: string;
        done?: boolean;
        model?: string;
        latencyMs?: number;
        error?: string;
      };
      try {
        event = JSON.parse(jsonText) as typeof event;
      } catch {
        continue;
      }

      if (event.error) {
        throw new Error(event.error);
      }

      if (event.text) {
        accumulated += event.text;
        req.onChunk?.(event.text, accumulated);
      }

      if (event.done) {
        if (event.model) resolvedModel = event.model;
        if (event.latencyMs !== undefined) latencyMs = event.latencyMs;
      }
    }
  }

  return {
    content: accumulated,
    model: resolvedModel,
    latencyMs: latencyMs || Date.now() - start,
  };
}
