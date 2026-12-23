import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/session";
import { projectSchema } from "@/lib/validations";
import { createProject, listProjects } from "@/lib/projects-store";

export async function GET(req: NextRequest) {
  const token = req.cookies.get(SESSION_COOKIE_NAME)?.value;
  const session = await verifySessionToken(token);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  const sp = req.nextUrl.searchParams;
  const sortByParam = sp.get("sortBy");
  const sortBy =
    sortByParam === "name" ||
    sortByParam === "requests" ||
    sortByParam === "updatedAt"
      ? sortByParam
      : "updatedAt";

  const sortOrderParam = sp.get("sortOrder");
  const sortOrder =
    sortOrderParam === "asc" || sortOrderParam === "desc"
      ? sortOrderParam
      : undefined;

  const result = listProjects(session.id, {
    search: sp.get("search") ?? "",
    status: sp.get("status") ?? "All",
    sortBy,
    sortOrder,
    page: Number(sp.get("page") || 1),
    pageSize: Number(sp.get("pageSize") || 6),
  });

  return NextResponse.json(result);
}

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

  const parsed = projectSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid project data." },
      { status: 400 }
    );
  }

  const project = createProject(session.id, parsed.data);
  return NextResponse.json({ project }, { status: 201 });
}
