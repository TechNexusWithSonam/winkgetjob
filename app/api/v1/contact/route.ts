import { NextRequest } from "next/server";
import { proxyPublic } from "@/lib/proxy";

export const POST = (req: NextRequest) => proxyPublic(req, "/api/v1/contact");
