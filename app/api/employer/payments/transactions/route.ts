import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxyEmployer(req, "/api/employer/payments/transactions");
}
