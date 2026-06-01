import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const GET = (req: NextRequest) => proxyEmployer(req, "/api/employer/settings");
export const PUT = (req: NextRequest) => proxyEmployer(req, "/api/employer/settings/profile");
