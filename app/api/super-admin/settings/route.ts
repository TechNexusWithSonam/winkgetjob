import { NextRequest } from "next/server";
import { proxySA } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxySA(req, "/api/super-admin/settings");
}

export async function PUT(req: NextRequest) {
  return proxySA(req, "/api/super-admin/settings");
}
