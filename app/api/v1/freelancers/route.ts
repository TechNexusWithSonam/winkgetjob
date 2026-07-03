import { NextRequest } from "next/server";
import { proxyPublic } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxyPublic(req, "/api/v1/freelancers");
}
