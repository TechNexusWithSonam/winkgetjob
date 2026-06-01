import { NextRequest } from "next/server";
import { proxyAdmin } from "@/lib/proxy";
export const GET = (req: NextRequest, { params }: { params: Promise<{ type: string }> }) =>
  params.then(p => proxyAdmin(req, `/api/admin/reports/${p.type}`));
