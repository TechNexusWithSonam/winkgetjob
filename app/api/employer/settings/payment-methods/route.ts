import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const GET  = (req: NextRequest) => proxyEmployer(req, "/api/employer/settings/payment-methods");
export const POST = (req: NextRequest) => proxyEmployer(req, "/api/employer/settings/payment-methods");
