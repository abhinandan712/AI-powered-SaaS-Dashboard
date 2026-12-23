/**
 * Auth Service Boundary
 * ---------------------
 * Calls the backend auth API routes (`/api/auth/*`) which issue and verify
 * signed HttpOnly session cookies for protected routes and API authorization.
 */

import type {
  ForgotPasswordFormValues,
  LoginFormValues,
  RegisterFormValues,
} from "@/lib/validations";

const SESSION_KEY = "pulseai-session";

export interface AuthSession {
  name: string;
  email: string;
  company?: string;
  role: string;
  signedInAt: string;
}

export async function signInWithEmail(
  values: LoginFormValues
): Promise<AuthSession> {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const data = (await res.json()) as { user?: AuthSession; error?: string };
  if (!res.ok || !data.user) {
    throw new Error(data.error || "Invalid email or password.");
  }

  if (typeof window !== "undefined") {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
  }

  return data.user;
}

export async function registerAccount(
  values: RegisterFormValues
): Promise<AuthSession> {
  const res = await fetch("/api/auth/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const data = (await res.json()) as { user?: AuthSession; error?: string };
  if (!res.ok || !data.user) {
    throw new Error(data.error || "Registration failed.");
  }

  if (typeof window !== "undefined") {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
  }

  return data.user;
}

export async function requestPasswordReset(values: ForgotPasswordFormValues) {
  await new Promise((resolve) => setTimeout(resolve, 400));
  return {
    demo: true,
    email: values.email,
  };
}

export function getStoredSession(): AuthSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as AuthSession) : null;
  } catch {
    return null;
  }
}

export async function clearSession() {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(SESSION_KEY);
  }
  try {
    await fetch("/api/auth/logout", { method: "POST" });
  } catch {
    // ignore network errors on logout
  }
}
