import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const PATCH = (req: NextRequest, { params }: { params: Promise<{ contractId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/payments/${p.contractId}/release`));
export const POST  = (req: NextRequest, { params }: { params: Promise<{ contractId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/payments/${p.contractId}/release`));
