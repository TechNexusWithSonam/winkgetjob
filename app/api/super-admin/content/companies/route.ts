import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { getCompanies, addCompany } from "@/lib/mock-content";

export async function GET(req: NextRequest) {
  const res = await proxySA(req, "/api/super-admin/content/companies");
  if (res.status === 200) return res;
  return NextResponse.json({ data: getCompanies() });
}

export async function POST(req: NextRequest) {
  const res = await proxySA(req, "/api/super-admin/content/companies");
  if (res.status === 200 || res.status === 201) return res;
  const body = await req.json().catch(() => ({})) as { name?: string };
  if (!body.name?.trim()) return NextResponse.json({ error: "name required" }, { status: 400 });
  return NextResponse.json({ data: addCompany(body.name.trim()) }, { status: 201 });
}
