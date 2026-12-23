import { NextResponse } from "next/server";
import { SESSION_COOKIE_NAME, getClearCookieOptions } from "@/lib/session";

export async function POST() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE_NAME, "", getClearCookieOptions());
  return res;
}
