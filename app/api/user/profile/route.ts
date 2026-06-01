import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";
export const GET = (req: NextRequest) => proxyUser(req, "/api/user/profile");
export const PUT = (req: NextRequest) => proxyUser(req, "/api/user/profile");
