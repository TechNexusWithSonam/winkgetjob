import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export const GET = (req: NextRequest, { params }: { params: Promise<{ sessionId: string }> }) =>
  params.then(({ sessionId }) =>
    proxyUser(req, `/api/user/work-tracking/sessions/${sessionId}`),
  );
