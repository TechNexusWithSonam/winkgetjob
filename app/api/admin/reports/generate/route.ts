import { NextRequest } from "next/server";
import { proxyAdmin } from "@/lib/proxy";
export const POST = (req: NextRequest) => proxyAdmin(req, "/api/admin/reports/generate");
