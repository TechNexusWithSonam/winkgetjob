import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export const GET = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then((p) => proxyEmployer(req, `/api/employer/work-tracking/${encodeURIComponent(p.jobId)}`));
