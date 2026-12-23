import { NextResponse, type NextRequest } from "next/server";
import { loginSchema } from "@/lib/validations";
import {
  authenticateUser,
  findUserByEmail,
  hydrateStoredUser,
} from "@/lib/users-store";
import {
  ACCOUNT_COOKIE_NAME,
  SESSION_COOKIE_NAME,
  createSessionToken,
  getSessionCookieOptions,
  verifyAccountToken,
} from "@/lib/session";

export async function POST(req: NextRequest) {
  let rawBody: unknown;
  try {
    rawBody = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid credentials." },
      { status: 400 }
    );
  }

  const normalizedEmail = parsed.data.email.trim().toLowerCase();

  // If this serverless instance doesn't have the user in memory yet,
  // hydrate from the signed HttpOnly account cookie (contains scrypt hash only).
  const existing = await findUserByEmail(normalizedEmail);
  if (!existing) {
    const accountToken = req.cookies.get(ACCOUNT_COOKIE_NAME)?.value;
    const savedAccount = await verifyAccountToken(accountToken);
    if (savedAccount && savedAccount.email.toLowerCase() === normalizedEmail) {
      hydrateStoredUser({
        id: savedAccount.id,
        name: savedAccount.name,
        email: savedAccount.email,
        company: savedAccount.company,
        role: savedAccount.role,
        bio: savedAccount.bio,
        passwordHash: savedAccount.passwordHash,
        passwordSalt: savedAccount.passwordSalt,
        createdAt: savedAccount.createdAt,
        updatedAt: savedAccount.updatedAt,
      });
    }
  }

  const user = await authenticateUser(normalizedEmail, parsed.data.password);
  if (!user) {
    return NextResponse.json(
      { error: "Invalid email or password." },
      { status: 401 }
    );
  }

  try {
    const token = await createSessionToken({
      id: user.id,
      name: user.name,
      email: user.email,
      company: user.company,
      role: user.role,
    });

    const res = NextResponse.json({
      user: { ...user, signedInAt: new Date().toISOString() },
    });
    res.cookies.set(SESSION_COOKIE_NAME, token, getSessionCookieOptions());
    return res;
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Unable to create session.",
      },
      { status: 500 }
    );
  }
}
