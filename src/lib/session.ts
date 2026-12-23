/**
 * Signed Session & Serverless Account Token Utilities (Web Crypto API)
 * -------------------------------------------------------------------
 * Uses HMAC-SHA256 to sign HttpOnly cookies for protected routes,
 * backend API authorization, and cross-lambda serverless persistence.
 */

export const SESSION_COOKIE_NAME = "pulseai_session";
export const ACCOUNT_COOKIE_NAME = "pulseai_account";
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days
const ACCOUNT_TTL_SECONDS = 60 * 60 * 24 * 30; // 30 days

const DEV_ONLY_FALLBACK_SECRET =
  "dev-only-insecure-session-secret-never-use-in-prod";

export interface SessionPayload {
  id: string;
  name: string;
  email: string;
  company?: string;
  role: "Owner" | "Admin" | "Member";
  exp: number;
}

export interface SignedAccountPayload {
  id: string;
  name: string;
  email: string;
  company: string;
  role: "Owner" | "Admin" | "Member";
  bio: string;
  passwordHash: string;
  passwordSalt: string;
  createdAt: string;
  updatedAt: string;
  exp: number;
}

function getSecret(): string {
  const secret = process.env.SESSION_SECRET;
  if (secret && secret.length >= 16) {
    return secret;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error(
      "SESSION_SECRET environment variable is missing or too short (min 16 characters) in production."
    );
  }
  return secret || DEV_ONLY_FALLBACK_SECRET;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(str: string): Uint8Array {
  const padded = str.replace(/-/g, "+").replace(/_/g, "/");
  const padLen = (4 - (padded.length % 4)) % 4;
  const binary = atob(padded + "=".repeat(padLen));
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function importHmacKey(): Promise<CryptoKey> {
  const enc = new TextEncoder();
  return crypto.subtle.importKey(
    "raw",
    enc.encode(getSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

async function signPayload<T extends object>(payload: T): Promise<string> {
  const enc = new TextEncoder();
  const payloadB64 = toBase64Url(enc.encode(JSON.stringify(payload)));
  const key = await importHmacKey();
  const sig = await crypto.subtle.sign("HMAC", key, enc.encode(payloadB64));
  const sigB64 = toBase64Url(new Uint8Array(sig));
  return `${payloadB64}.${sigB64}`;
}

async function verifyPayload<T extends { exp?: number }>(
  token: string | undefined | null
): Promise<T | null> {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [payloadB64, sigB64] = parts;
  if (!payloadB64 || !sigB64) return null;

  try {
    const enc = new TextEncoder();
    const key = await importHmacKey();
    const sigBytes = fromBase64Url(sigB64);
    const sigBuffer = sigBytes.buffer.slice(
      sigBytes.byteOffset,
      sigBytes.byteOffset + sigBytes.byteLength
    ) as ArrayBuffer;
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      sigBuffer,
      enc.encode(payloadB64)
    );
    if (!valid) return null;

    const json = new TextDecoder().decode(fromBase64Url(payloadB64));
    const payload = JSON.parse(json) as T;
    if (!payload.exp || payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export async function createSessionToken(
  user: Omit<SessionPayload, "exp">
): Promise<string> {
  return signPayload<SessionPayload>({
    ...user,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  });
}

export async function verifySessionToken(
  token: string | undefined | null
): Promise<SessionPayload | null> {
  const payload = await verifyPayload<SessionPayload>(token);
  if (!payload || !payload.id || !payload.email) return null;
  return payload;
}

export async function createAccountToken(
  account: Omit<SignedAccountPayload, "exp">
): Promise<string> {
  return signPayload<SignedAccountPayload>({
    ...account,
    exp: Math.floor(Date.now() / 1000) + ACCOUNT_TTL_SECONDS,
  });
}

export async function verifyAccountToken(
  token: string | undefined | null
): Promise<SignedAccountPayload | null> {
  const payload = await verifyPayload<SignedAccountPayload>(token);
  if (
    !payload ||
    !payload.id ||
    !payload.email ||
    !payload.passwordHash ||
    !payload.passwordSalt
  ) {
    return null;
  }
  return payload;
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}

export function getAccountCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ACCOUNT_TTL_SECONDS,
  };
}

export function getClearCookieOptions() {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 0,
  };
}

export function nameFromEmail(email: string): string {
  const localPart = email.split("@")[0] || "User";
  return localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}
