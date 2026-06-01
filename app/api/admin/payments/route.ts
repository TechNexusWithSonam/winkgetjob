import { NextRequest } from "next/server";
import { proxyAdmin } from "@/lib/proxy";
export const GET = (req: NextRequest) => proxyAdmin(req, "/api/admin/payments/transactions");
