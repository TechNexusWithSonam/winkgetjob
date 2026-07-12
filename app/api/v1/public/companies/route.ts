import { NextRequest } from "next/server";
import { proxyPublic } from "@/lib/proxy";

export const GET = (req: NextRequest) => proxyPublic(req, "/api/v1/public/trusted-companies");
