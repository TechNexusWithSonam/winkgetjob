import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

type Ctx = { params: Promise<{ conversationId: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  const { conversationId } = await params;
  return proxyEmployer(req, `/api/employer/messages/${conversationId}`);
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const { conversationId } = await params;
  return proxyEmployer(req, `/api/employer/messages/${conversationId}`);
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { conversationId } = await params;
  return proxyEmployer(req, `/api/employer/messages/${conversationId}/read`);
}
