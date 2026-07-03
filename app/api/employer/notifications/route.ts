import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxyEmployer(req, "/api/employer/notifications");
}

export async function PATCH(req: NextRequest) {
  return proxyEmployer(req, "/api/employer/notifications/read-all");
}
