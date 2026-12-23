/**
 * Auth Service Boundary
 * ---------------------
 * Supports manual account registration and sign-in stored locally in the
 * browser for development/testing. Replace these functions with a real
 * authentication provider (Auth.js, Supabase Auth, Clerk, or custom API)
 * before deploying to production.
 */

import type {
  ForgotPasswordFormValues,
  LoginFormValues,
  RegisterFormValues,
} from "@/lib/validations";

const SESSION_KEY = "pulseai-session";
const USERS_KEY = "pulseai-registered-users";

export interface AuthSession {
  name: string;
  email: string;
  company?: string;
  role: string;
  signedInAt: string;
}

interface StoredUser {
  name: string;
  email: string;
  company: string;
  password: string;
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getStoredUsers(): StoredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as StoredUser[]) : [];
  } catch {
    return [];
  }
}

function nameFromEmail(email: string): string {
  const localPart = email.split("@")[0] || "User";
  return localPart
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export async function signInWithEmail(
  values: LoginFormValues
): Promise<AuthSession> {
  await delay(400);

  const email = values.email.trim().toLowerCase();
  const users = getStoredUsers();
  const existingUser = users.find((u) => u.email.toLowerCase() === email);

  if (existingUser) {
    if (existingUser.password !== values.password) {
      throw new Error("Invalid password for this account. Please try again.");
    }

    const session: AuthSession = {
      name: existingUser.name,
      email: existingUser.email,
      company: existingUser.company,
      role: "Owner",
      signedInAt: new Date().toISOString(),
    };

    if (typeof window !== "undefined") {
      window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    }

    return session;
  }

  // Local dev convenience: allow manual sign-in with any valid email/password
  // when that email hasn't been registered yet.
  const session: AuthSession = {
    name: nameFromEmail(email),
    email,
    role: "Member",
    signedInAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  return session;
}

export async function registerAccount(
  values: RegisterFormValues
): Promise<AuthSession> {
  await delay(450);

  const email = values.email.trim().toLowerCase();
  const users = getStoredUsers();

  if (users.some((u) => u.email.toLowerCase() === email)) {
    throw new Error("An account with this email already exists.");
  }

  const newUser: StoredUser = {
    name: values.name.trim(),
    email,
    company: values.company.trim(),
    password: values.password,
  };

  const session: AuthSession = {
    name: newUser.name,
    email: newUser.email,
    company: newUser.company,
    role: "Owner",
    signedInAt: new Date().toISOString(),
  };

  if (typeof window !== "undefined") {
    window.localStorage.setItem(USERS_KEY, JSON.stringify([...users, newUser]));
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  return session;
}

export async function requestPasswordReset(values: ForgotPasswordFormValues) {
  await delay(450);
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

export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
}
