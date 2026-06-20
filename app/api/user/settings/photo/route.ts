import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";
export const POST = (req: NextRequest) => proxyUser(req, "/api/user/profile/avatar");
export const config = { api: { bodyParser: false } };
