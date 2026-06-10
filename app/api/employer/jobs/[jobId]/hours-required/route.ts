import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export const PATCH = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then((p) => proxyEmployer(req, `/api/employer/jobs/${p.jobId}/hours-required`, "PATCH"));
