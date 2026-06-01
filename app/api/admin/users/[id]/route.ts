import { NextRequest } from "next/server";
import { proxyAdmin } from "@/lib/proxy";
export const GET   = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxyAdmin(req, `/api/admin/users/${p.id}`));
export const POST  = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxyAdmin(req, `/api/admin/users/${p.id}/suspend`));
export const PATCH = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxyAdmin(req, `/api/admin/users/${p.id}`));
