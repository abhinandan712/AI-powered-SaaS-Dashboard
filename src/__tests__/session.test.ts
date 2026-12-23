import { describe, expect, it, afterEach } from "vitest";
import { createSessionToken, verifySessionToken } from "@/lib/session";

const originalEnv = { ...process.env };

describe("Session token utilities", () => {
  afterEach(() => {
    process.env = { ...originalEnv };
  });

  it("creates and verifies a valid HMAC-SHA256 session token", async () => {
    const token = await createSessionToken({
      id: "user-123",
      name: "Alex Rivera",
      email: "alex@company.com",
      role: "Owner",
    });

    const verified = await verifySessionToken(token);
    expect(verified).not.toBeNull();
    expect(verified?.id).toBe("user-123");
    expect(verified?.email).toBe("alex@company.com");
    expect(verified?.role).toBe("Owner");
  });

  it("rejects tampered tokens", async () => {
    const token = await createSessionToken({
      id: "user-123",
      name: "Alex Rivera",
      email: "alex@company.com",
      role: "Member",
    });

    const [payload, sig] = token.split(".");
    const tampered = `${payload}.${sig.slice(0, -1)}${
      sig.endsWith("a") ? "b" : "a"
    }`;
    expect(await verifySessionToken(tampered)).toBeNull();
  });

  it("rejects malformed or missing tokens", async () => {
    expect(await verifySessionToken(undefined)).toBeNull();
    expect(await verifySessionToken("")).toBeNull();
    expect(await verifySessionToken("not-a-valid-token")).toBeNull();
  });

  it("throws in production when SESSION_SECRET is missing", async () => {
    (process.env as Record<string, string | undefined>).NODE_ENV = "production";
    delete process.env.SESSION_SECRET;

    await expect(
      createSessionToken({
        id: "user-1",
        name: "Prod User",
        email: "prod@company.com",
        role: "Owner",
      })
    ).rejects.toThrow(/SESSION_SECRET/i);
  });
});
