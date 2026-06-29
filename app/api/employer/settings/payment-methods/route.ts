import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const GET    = (req: NextRequest) => proxyEmployer(req, "/api/employer/settings/payment-methods");
export const POST   = (req: NextRequest) => proxyEmployer(req, "/api/employer/settings/payment-methods");
export const PUT    = (req: NextRequest) => proxyEmployer(req, "/api/employer/settings/payment-methods", "PUT");
export const DELETE = (req: NextRequest) => proxyEmployer(req, "/api/employer/settings/payment-methods", "DELETE");
