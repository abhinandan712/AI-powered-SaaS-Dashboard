/**
 * Auth Service Boundary
 * ---------------------
 * Calls backend auth API routes (`/api/auth/*`) which hash passwords with
 * crypto.scrypt and issue signed HttpOnly session cookies.
 * Passwords, hashes, and salts are NEVER stored in localStorage.
 */

import type {
  ForgotPasswordFormValues,
  LoginFormValues,
  PasswordChangeFormValues,
  ProfileFormValues,
  RegisterFormValues,
} from "@/lib/validations";

const SESSION_KEY = "pulseai-session";

export interface AuthSession {
  id: string;
  name: string;
  email: string;
  company?: string;
  role: string;
  bio?: string;
  signedInAt?: string;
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

export async function fetchCurrentSession(): Promise<AuthSession | null> {
  try {
    const res = await fetch("/api/auth/session", { cache: "no-store" });
    if (!res.ok) return null;
    const data = (await res.json()) as { user?: AuthSession };
    if (data.user && typeof window !== "undefined") {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
    }
    return data.user ?? null;
  } catch {
    return null;
  }
}

export async function updateProfile(
  values: ProfileFormValues
): Promise<AuthSession> {
  const res = await fetch("/api/auth/profile", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const data = (await res.json()) as { user?: AuthSession; error?: string };
  if (!res.ok || !data.user) {
    throw new Error(data.error || "Unable to update profile.");
  }

  if (typeof window !== "undefined") {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(data.user));
  }

  return data.user;
}

export async function changePassword(
  values: PasswordChangeFormValues
): Promise<void> {
  const res = await fetch("/api/auth/change-password", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  const data = (await res.json()) as { ok?: boolean; error?: string };
  if (!res.ok) {
    throw new Error(data.error || "Unable to update password.");
  }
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
