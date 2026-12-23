import { NextResponse, type NextRequest } from "next/server";
import { profileSchema } from "@/lib/validations";
import {
  ACCOUNT_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  createAccountToken,
  createSessionToken,
  getAccountCookieOptions,
  getSessionCookieOptions,
  verifyAccountToken,
  verifySessionToken,
} from "@/lib/session";
import {
  findUserById,
  hydrateStoredUser,
  updateUserProfile,
} from "@/lib/users-store";

export async function PATCH(req: NextRequest) {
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

  const parsed = profileSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid profile data." },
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

  try {
    const updated = await updateUserProfile(session.id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const stored = await findUserById(session.id);
    const newSessionToken = await createSessionToken({
      id: updated.id,
      name: updated.name,
      email: updated.email,
      company: updated.company,
      role: updated.role,
    });

    const res = NextResponse.json({ user: updated });
    res.cookies.set(
      SESSION_COOKIE_NAME,
      newSessionToken,
      getSessionCookieOptions()
    );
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
  } catch (err) {
    const code = (err as { code?: string }).code;
    if (code === "DUPLICATE_EMAIL") {
      return NextResponse.json(
        { error: "That email is already in use." },
        { status: 409 }
      );
    }
    return NextResponse.json(
      { error: "Unable to update profile." },
      { status: 500 }
    );
  }
}
