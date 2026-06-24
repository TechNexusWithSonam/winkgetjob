import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export const GET = (req: NextRequest, { params }: { params: Promise<{ freelancerId: string }> }) =>
  params.then(({ freelancerId }) =>
    proxyEmployer(req, `/api/employer/reviews/eligibility/freelancer/${freelancerId}`),
  );
