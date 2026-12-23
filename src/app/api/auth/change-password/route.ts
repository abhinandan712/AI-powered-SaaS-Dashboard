import { NextResponse, type NextRequest } from "next/server";
import { passwordChangeSchema } from "@/lib/validations";
import {
  ACCOUNT_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  createAccountToken,
  getAccountCookieOptions,
  verifyAccountToken,
  verifySessionToken,
} from "@/lib/session";
import {
  changeUserPassword,
  findUserById,
  hydrateStoredUser,
} from "@/lib/users-store";

export async function POST(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = passwordChangeSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid password data." },
      { status: 400 }
    );
  }

  // Hydrate from signed HttpOnly account cookie on cold serverless instances
  if (!(await findUserById(session.id))) {
    const saved = await verifyAccountToken(
      req.cookies.get(ACCOUNT_COOKIE_NAME)?.value
    );
    if (saved && saved.id === session.id) {
      hydrateStoredUser({
        id: saved.id,
        name: saved.name,
        email: saved.email,
        company: saved.company,
        role: saved.role,
        bio: saved.bio,
        passwordHash: saved.passwordHash,
        passwordSalt: saved.passwordSalt,
        createdAt: saved.createdAt,
        updatedAt: saved.updatedAt,
      });
    }
  }

  const result = await changeUserPassword(
    session.id,
    parsed.data.currentPassword,
    parsed.data.newPassword
  );

  if (result === "not_found") {
    return NextResponse.json({ error: "User not found." }, { status: 404 });
  }
  if (result === "invalid_current") {
    return NextResponse.json(
      { error: "Current password is incorrect." },
      { status: 401 }
    );
  }

  const res = NextResponse.json({ ok: true });
  const stored = await findUserById(session.id);
  if (stored) {
    const newAccountToken = await createAccountToken({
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
    res.cookies.set(
      ACCOUNT_COOKIE_NAME,
      newAccountToken,
      getAccountCookieOptions()
    );
  }
  return res;
}
