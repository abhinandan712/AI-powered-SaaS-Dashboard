import { NextResponse } from "next/server";
import { registerSchema } from "@/lib/validations";
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  getCookieOptions,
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
      { error: parsed.error.issues[0]?.message || "Invalid registration data." },
      { status: 400 }
    );
  }

  const user = {
    name: parsed.data.name.trim(),
    email: parsed.data.email.trim().toLowerCase(),
    company: parsed.data.company.trim(),
    role: "Owner",
  };

  const token = await createSessionToken(user);
  const res = NextResponse.json({
    user: { ...user, signedInAt: new Date().toISOString() },
  });
  res.cookies.set(SESSION_COOKIE_NAME, token, getCookieOptions());
  return res;
}
