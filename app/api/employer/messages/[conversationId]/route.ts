import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const GET   = (req: NextRequest, { params }: { params: Promise<{ conversationId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/messages/${p.conversationId}`));
export const POST  = (req: NextRequest, { params }: { params: Promise<{ conversationId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/messages/${p.conversationId}`));
export const PATCH = (req: NextRequest, { params }: { params: Promise<{ conversationId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/messages/${p.conversationId}/read`));
