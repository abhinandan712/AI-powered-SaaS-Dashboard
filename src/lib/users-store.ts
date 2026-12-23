/**
 * Server-Side User Store
 * ----------------------
 * Provides a clean repository interface for user registration, lookup, profile
 * updates, and password rotation. Uses a globalThis-backed in-memory store for
 * zero-config local development and Vercel preview deployments.
 *
 * Production Persistence Note:
 * In serverless environments (like Vercel Functions), in-memory state resets
 * on cold starts or across instances. To persist users permanently in
 * production, attach a PostgreSQL/Supabase/KV adapter behind this interface
 * using `process.env.DATABASE_URL`.
 */

import { randomUUID } from "crypto";
import { hashPassword, verifyPassword } from "@/lib/password";

export type UserRole = "Owner" | "Admin" | "Member";

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: UserRole;
  bio: string;
  passwordHash: string;
  passwordSalt: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  company: string;
  role: UserRole;
  bio: string;
  createdAt: string;
  updatedAt: string;
}

export function toPublicUser(user: StoredUser): PublicUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    company: user.company,
    role: user.role,
    bio: user.bio,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };
}

const globalForUsers = globalThis as unknown as {
  __pulseaiUsers?: Map<string, StoredUser>;
};

function getMap(): Map<string, StoredUser> {
  if (!globalForUsers.__pulseaiUsers) {
    globalForUsers.__pulseaiUsers = new Map<string, StoredUser>();
  }
  return globalForUsers.__pulseaiUsers;
}

export async function findUserByEmail(
  email: string
): Promise<StoredUser | null> {
  const normalized = email.trim().toLowerCase();
  for (const user of getMap().values()) {
    if (user.email === normalized) return user;
  }
  return null;
}

export async function findUserById(id: string): Promise<StoredUser | null> {
  return getMap().get(id) ?? null;
}

export function hydrateStoredUser(record: StoredUser): StoredUser {
  const existing = getMap().get(record.id);
  if (existing) return existing;
  getMap().set(record.id, { ...record });
  return record;
}

export async function createUserRecord(input: {
  name: string;
  email: string;
  company: string;
  password: string;
  role?: UserRole;
}): Promise<StoredUser> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const existing = await findUserByEmail(normalizedEmail);
  if (existing) {
    const err = new Error("An account with this email already exists.") as Error & {
      code?: string;
    };
    err.code = "DUPLICATE_EMAIL";
    throw err;
  }

  const { hash, salt } = await hashPassword(input.password);
  const now = new Date().toISOString();
  const user: StoredUser = {
    id: randomUUID(),
    name: input.name.trim(),
    email: normalizedEmail,
    company: input.company.trim(),
    role: input.role ?? "Owner",
    bio: "",
    passwordHash: hash,
    passwordSalt: salt,
    createdAt: now,
    updatedAt: now,
  };

  getMap().set(user.id, user);
  return user;
}

export async function createUser(input: {
  name: string;
  email: string;
  company: string;
  password: string;
  role?: UserRole;
}): Promise<PublicUser> {
  const user = await createUserRecord(input);
  return toPublicUser(user);
}

export async function authenticateUser(
  email: string,
  password: string
): Promise<PublicUser | null> {
  const user = await findUserByEmail(email);
  if (!user) return null;
  const ok = await verifyPassword(password, user.passwordSalt, user.passwordHash);
  if (!ok) return null;
  return toPublicUser(user);
}

export async function updateUserProfile(
  id: string,
  updates: { name: string; email: string; company: string; role?: string; bio?: string }
): Promise<PublicUser | null> {
  const user = await findUserById(id);
  if (!user) return null;

  const normalizedEmail = updates.email.trim().toLowerCase();
  if (normalizedEmail !== user.email) {
    const collision = await findUserByEmail(normalizedEmail);
    if (collision && collision.id !== id) {
      const err = new Error("That email is already in use.") as Error & {
        code?: string;
      };
      err.code = "DUPLICATE_EMAIL";
      throw err;
    }
  }

  user.name = updates.name.trim();
  user.email = normalizedEmail;
  user.company = updates.company.trim();
  if (updates.bio !== undefined) user.bio = updates.bio.trim();
  user.updatedAt = new Date().toISOString();
  getMap().set(user.id, user);
  return toPublicUser(user);
}

export async function changeUserPassword(
  id: string,
  currentPassword: string,
  newPassword: string
): Promise<"ok" | "not_found" | "invalid_current"> {
  const user = await findUserById(id);
  if (!user) return "not_found";

  const ok = await verifyPassword(
    currentPassword,
    user.passwordSalt,
    user.passwordHash
  );
  if (!ok) return "invalid_current";

  const { hash, salt } = await hashPassword(newPassword);
  user.passwordHash = hash;
  user.passwordSalt = salt;
  user.updatedAt = new Date().toISOString();
  getMap().set(user.id, user);
  return "ok";
}

export function resetUsersStoreForTests() {
  getMap().clear();
}
