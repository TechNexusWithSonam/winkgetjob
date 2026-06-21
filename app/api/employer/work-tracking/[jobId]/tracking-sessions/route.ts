import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export const GET = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then(({ jobId }) =>
    proxyEmployer(req, `/api/employer/work-tracking/${jobId}/tracking-sessions`),
  );
