import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ data: [], total: 0, page: 1, limit: 50 });
}

export async function POST(request: NextRequest) {
  const body = await request.json();
  const { name, email, role } = body as { name: string; email: string; role: string };

  if (!name || !email || !role) {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "name, email, and role are required", status: 400 } }, { status: 400 });
  }
  if (role === "Super Admin") {
    return NextResponse.json({ error: { code: "VALIDATION_ERROR", message: "Cannot create Super Admin via API", status: 400 } }, { status: 400 });
  }

  const fresh = {
    id: `ADM-${Date.now()}`,
    name, email, role,
    status: "Active",
    last_login: "Never",
    actions_count: 0,
    created_at: new Date().toISOString(),
  };

  return NextResponse.json(fresh, { status: 201 });
}
