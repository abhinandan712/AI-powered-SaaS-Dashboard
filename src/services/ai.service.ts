/**
 * AI Service Boundary
 * -------------------
 * Calls the server-side Next.js API route (`/api/chat`) which securely
 * forwards requests to the Google Gemini API using `GEMINI_API_KEY`
 * from `.env.local`.
 */

export interface AICompletionRequest {
  prompt: string;
  model?: string;
  history?: Array<{ role: "user" | "assistant"; content: string }>;
}

export interface AICompletionResponse {
  content: string;
  model: string;
  latencyMs: number;
}

export async function generateAICompletion(
  req: AICompletionRequest
): Promise<AICompletionResponse> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      prompt: req.prompt,
      model: req.model,
      history: req.history,
    }),
  });

  const data = (await response.json()) as Partial<AICompletionResponse> & {
    error?: string;
  };

  if (!response.ok) {
    throw new Error(
      data.error || `Request failed with status ${response.status}.`
    );
  }

  return {
    content: data.content || "",
    model: data.model || req.model || "gemini-2.5-flash",
    latencyMs: data.latencyMs ?? 0,
  };
}
