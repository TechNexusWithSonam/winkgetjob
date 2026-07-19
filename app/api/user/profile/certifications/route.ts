import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export async function POST(req: NextRequest) {
  return proxyUser(req, "/api/user/profile/certifications");
}
