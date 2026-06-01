import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";
export const GET  = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then(p => proxyUser(req, `/api/user/jobs/${p.jobId}`));
export const POST = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then(p => proxyUser(req, `/api/user/jobs/${p.jobId}/submit`));
