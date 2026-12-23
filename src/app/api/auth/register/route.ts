import { NextResponse } from "next/server";
import { registerSchema } from "@/lib/validations";
import { createUserRecord, toPublicUser } from "@/lib/users-store";
import {
  ACCOUNT_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  createAccountToken,
  createSessionToken,
  getAccountCookieOptions,
  getSessionCookieOptions,
} from "@/lib/session";

export async function POST(req: Request) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error:
          parsed.error.issues[0]?.message || "Invalid registration data.",
      },
      { status: 400 }
    );
  }

  try {
    const stored = await createUserRecord({
      name: parsed.data.name,
      email: parsed.data.email,
      company: parsed.data.company,
      password: parsed.data.password,
      role: "Owner",
    });

    const user = toPublicUser(stored);
    const sessionToken = await createSessionToken({
      id: user.id,
      name: user.name,
      email: user.email,
      company: user.company,
      role: user.role,
    });
    const accountToken = await createAccountToken({
      id: stored.id,
      name: stored.name,
      email: stored.email,
      company: stored.company,
      role: stored.role,
      bio: stored.bio,
      passwordHash: stored.passwordHash,
      passwordSalt: stored.passwordSalt,
      createdAt: stored.createdAt,
      updatedAt: stored.updatedAt,
    });

    const res = NextResponse.json(
      { user: { ...user, signedInAt: new Date().toISOString() } },
      { status: 201 }
    );
    res.cookies.set(SESSION_COOKIE_NAME, sessionToken, getSessionCookieOptions());
    res.cookies.set(ACCOUNT_COOKIE_NAME, accountToken, getAccountCookieOptions());
    return res;
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code === "DUPLICATE_EMAIL") {
      return NextResponse.json(
        { error: "An account with this email already exists." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      {
        error:
          err instanceof Error
            ? err.message
            : "Unable to create account.",
      },
      { status: 500 }
    );
  }
}
