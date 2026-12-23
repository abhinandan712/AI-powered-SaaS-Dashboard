import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";
import { findUserById, toPublicUser } from "@/lib/users-store";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);

  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }

  const stored = await findUserById(session.id);
  const user = stored
    ? toPublicUser(stored)
    : {
        id: session.id,
        name: session.name,
        email: session.email,
        company: session.company ?? "",
        role: session.role,
        bio: "",
      };

  return NextResponse.json({
    authenticated: true,
    user,
  });
}
