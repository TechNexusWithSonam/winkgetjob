import { NextRequest } from "next/server";
import { proxyPublic } from "@/lib/proxy";

export const GET = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(({ id }) => proxyPublic(req, `/api/v1/jobs/${id}/related-employers`));
