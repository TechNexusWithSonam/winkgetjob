import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";
export const GET   = (req: NextRequest, { params }: { params: Promise<{ conversationId: string }> }) =>
  params.then(p => proxyUser(req, `/api/user/messages/${p.conversationId}`));
export const POST  = (req: NextRequest, { params }: { params: Promise<{ conversationId: string }> }) =>
  params.then(p => proxyUser(req, `/api/user/messages/${p.conversationId}`));
export const PATCH = (req: NextRequest, { params }: { params: Promise<{ conversationId: string }> }) =>
  params.then(p => proxyUser(req, `/api/user/messages/${p.conversationId}/read`));
