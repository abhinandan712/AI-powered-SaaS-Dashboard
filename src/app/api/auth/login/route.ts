import { NextResponse } from "next/server";
import { loginSchema } from "@/lib/validations";
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  getCookieOptions,
  nameFromEmail,
} from "@/lib/session";

export async function POST(req: Request) {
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

  const email = parsed.data.email.trim().toLowerCase();
  const user = {
    name: nameFromEmail(email),
    email,
    role: "Member",
  };

  const token = await createSessionToken(user);
  const res = NextResponse.json({
    user: { ...user, signedInAt: new Date().toISOString() },
  });
  res.cookies.set(SESSION_COOKIE_NAME, token, getCookieOptions());
  return res;
}
