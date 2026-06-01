import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const PUT    = (req: NextRequest) => proxyEmployer(req, "/api/employer/settings/profile");
export const DELETE = (req: NextRequest) => proxyEmployer(req, "/api/employer/settings/account");
