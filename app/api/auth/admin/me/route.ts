import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const session = req.cookies.get("admin-session")?.value ?? "";
  const role = session.startsWith("Admin:") ? "Admin"
    : session.startsWith("Moderator:") ? "Moderator"
    : session.startsWith("Finance:") ? "Finance"
    : null;

  if (!role) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ role });
}
