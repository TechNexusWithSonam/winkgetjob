import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export const POST = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then((p) => proxyUser(req, `/api/user/work-tracking/${p.jobId}/sessions/start`, "POST"));
