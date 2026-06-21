import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export const GET = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then(({ jobId }) =>
    proxyUser(req, `/api/user/work-tracking/${jobId}/tracking-sessions`),
  );
