import { NextRequest } from "next/server";
import { proxyAdmin } from "@/lib/proxy";
export const GET   = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxyAdmin(req, `/api/admin/disputes/${p.id}`));
export const PATCH = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxyAdmin(req, `/api/admin/disputes/${p.id}`));
