import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export const GET = (req: NextRequest) => proxyEmployer(req, "/api/employer/notifications");
export const PATCH = (req: NextRequest) => proxyEmployer(req, "/api/employer/notifications/read-all");
