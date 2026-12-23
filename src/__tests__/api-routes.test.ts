import { describe, expect, it, beforeEach, afterEach } from "vitest";
import { NextRequest } from "next/server";
import { POST as chatPost } from "@/app/api/chat/route";
import { GET as projectsGet, POST as projectsPost } from "@/app/api/projects/route";
import { createSessionToken, SESSION_COOKIE_NAME } from "@/lib/session";
import { resetProjectsStoreForTests } from "@/lib/projects-store";

const originalEnv = { ...process.env };

function makeRequest(
  url: string,
  options: { method?: string; body?: unknown; cookie?: string } = {}
) {
  const headers: Record<string, string> = {};
  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }
  if (options.cookie) {
    headers["Cookie"] = `${SESSION_COOKIE_NAME}=${options.cookie}`;
  }
  return new NextRequest(url, {
    method: options.method || "GET",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
  });
}

describe("Protected API routes", () => {
  beforeEach(() => {
    resetProjectsStoreForTests();
  });

  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("rejects unauthenticated requests to /api/chat with 401", async () => {
    const req = makeRequest("http://localhost:3000/api/chat", {
      method: "POST",
      body: { prompt: "Hello" },
    });
    const res = await chatPost(req);
    expect(res.status).toBe(401);
  });

  it("returns 500 when GEMINI_API_KEY is missing for authenticated /api/chat", async () => {
    delete process.env.GEMINI_API_KEY;
    const token = await createSessionToken({
      id: "user-api-1",
      name: "API Tester",
      email: "api@example.com",
      role: "Owner",
    });
    const req = makeRequest("http://localhost:3000/api/chat", {
      method: "POST",
      body: { prompt: "Hello" },
      cookie: token,
    });
    const res = await chatPost(req);
    expect(res.status).toBe(500);
  });

  it("validates /api/chat payload with 400 when prompt is empty", async () => {
    process.env.GEMINI_API_KEY = "test-key";
    const token = await createSessionToken({
      id: "user-api-2",
      name: "API Tester",
      email: "api2@example.com",
      role: "Owner",
    });
    const req = makeRequest("http://localhost:3000/api/chat", {
      method: "POST",
      body: { prompt: "" },
      cookie: token,
    });
    const res = await chatPost(req);
    expect(res.status).toBe(400);
  });

  it("rejects unauthenticated requests to /api/projects with 401", async () => {
    const req = makeRequest("http://localhost:3000/api/projects");
    const res = await projectsGet(req);
    expect(res.status).toBe(401);
  });

  it("supports authenticated CRUD validation on /api/projects", async () => {
    const token = await createSessionToken({
      id: "user-prj-1",
      name: "Project Tester",
      email: "prj@example.com",
      role: "Owner",
    });

    const invalidCreate = await projectsPost(
      makeRequest("http://localhost:3000/api/projects", {
        method: "POST",
        body: { name: "A" },
        cookie: token,
      })
    );
    expect(invalidCreate.status).toBe(400);

    const validCreate = await projectsPost(
      makeRequest("http://localhost:3000/api/projects", {
        method: "POST",
        body: {
          name: "Test AI Pipeline",
          description: "Validates authenticated backend project creation.",
          status: "Active",
          priority: "High",
          model: "Gemini 2.5 Flash",
          owner: "Project Tester",
        },
        cookie: token,
      })
    );
    expect(validCreate.status).toBe(201);

    const listRes = await projectsGet(
      makeRequest(
        "http://localhost:3000/api/projects?search=Test+AI+Pipeline",
        { cookie: token }
      )
    );
    expect(listRes.status).toBe(200);
    const json = (await listRes.json()) as { total: number; items: Array<{ name: string }> };
    expect(json.total).toBe(1);
    expect(json.items[0]?.name).toBe("Test AI Pipeline");
  });
});
