import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const DELETE = (req: NextRequest, { params }: { params: Promise<{ benefitId: string }> }) =>
  params.then((p) => proxyEmployer(req, `/api/employer/profile/me/benefits/${p.benefitId}`));
