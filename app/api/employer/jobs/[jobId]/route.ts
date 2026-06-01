import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const GET    = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/jobs/${p.jobId}`));
export const PUT    = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/jobs/${p.jobId}`));
export const PATCH  = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/jobs/${p.jobId}`));
export const DELETE = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/jobs/${p.jobId}`));
