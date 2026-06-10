import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export const GET = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then((p) => {
    const qs = req.nextUrl.searchParams.toString();
    const path = `/api/employer/jobs/${p.jobId}/tracking-sessions${qs ? `?${qs}` : ""}`;
    return proxyEmployer(req, path);
  });
