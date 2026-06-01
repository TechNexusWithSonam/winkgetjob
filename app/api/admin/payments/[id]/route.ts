import { NextRequest } from "next/server";
import { proxyAdmin } from "@/lib/proxy";
export const GET  = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxyAdmin(req, `/api/admin/payments/${p.id}`));
export const POST = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxyAdmin(req, `/api/admin/payments/transactions/${p.id}/verify`));
