import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export const GET = (req: NextRequest, { params }: { params: Promise<{ employerId: string }> }) =>
  params.then(({ employerId }) => proxyUser(req, `/api/user/reviews/eligibility/employer/${employerId}`));
