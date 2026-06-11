import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export const POST = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then((p) => proxyEmployer(req, `/api/employer/jobs/${p.jobId}/approve-all-tracking`, "POST"));
