import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxyUser(req, "/api/user/work-tracking");
}
