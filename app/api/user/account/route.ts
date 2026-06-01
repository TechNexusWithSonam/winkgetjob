import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";
export const PUT    = (req: NextRequest) => proxyUser(req, "/api/user/settings/account/contact");
export const DELETE = (req: NextRequest) => proxyUser(req, "/api/user/settings/account");
