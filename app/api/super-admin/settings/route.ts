import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { mockSettings, AllSettings } from "@/lib/mock-settings";

export async function GET(req: NextRequest) {
  const res = await proxySA(req, "/api/super-admin/settings");
  if (res.status === 200) return res;
  return NextResponse.json(mockSettings);
}

export async function PUT(req: NextRequest) {
  const res = await proxySA(req, "/api/super-admin/settings");
  if (res.status === 200) return res;

  const body = await req.json().catch(() => ({})) as Partial<AllSettings>;
  if (body.general)      Object.assign(mockSettings.general, body.general);
  if (body.security)     Object.assign(mockSettings.security, body.security);
  if (body.features)     mockSettings.features = body.features;
  if (body.integrations) mockSettings.integrations = body.integrations;

  return NextResponse.json(mockSettings);
}
