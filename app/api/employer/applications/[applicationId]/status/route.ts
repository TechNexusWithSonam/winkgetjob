import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const PATCH = (req: NextRequest, { params }: { params: Promise<{ applicationId: string }> }) =>
  params.then(p => proxyEmployer(req, `/api/employer/applications/${p.applicationId}/status`));
