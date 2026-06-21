import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export const GET = (req: NextRequest) => proxyUser(req, "/api/user/notifications");
export const PATCH = (req: NextRequest) => proxyUser(req, "/api/user/notifications/read-all");
