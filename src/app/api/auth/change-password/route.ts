import { NextResponse, type NextRequest } from "next/server";
import { passwordChangeSchema } from "@/lib/validations";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";
import { changeUserPassword } from "@/lib/users-store";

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

  return NextResponse.json({ ok: true });
}
