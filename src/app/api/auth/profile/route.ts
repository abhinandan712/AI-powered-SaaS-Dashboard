import { NextResponse, type NextRequest } from "next/server";
import { profileSchema } from "@/lib/validations";
import {
  SESSION_COOKIE_NAME,
  createSessionToken,
  getSessionCookieOptions,
  verifySessionToken,
} from "@/lib/session";
import { updateUserProfile } from "@/lib/users-store";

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

  try {
    const updated = await updateUserProfile(session.id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }

    const newToken = await createSessionToken({
      id: updated.id,
      name: updated.name,
      email: updated.email,
      company: updated.company,
      role: updated.role,
    });

    const res = NextResponse.json({ user: updated });
    res.cookies.set(SESSION_COOKIE_NAME, newToken, getSessionCookieOptions());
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
