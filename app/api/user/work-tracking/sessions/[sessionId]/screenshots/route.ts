import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export const POST = (req: NextRequest, { params }: { params: Promise<{ sessionId: string }> }) =>
  params.then((p) => proxyUser(req, `/api/user/work-tracking/sessions/${p.sessionId}/screenshots`, "POST"));
