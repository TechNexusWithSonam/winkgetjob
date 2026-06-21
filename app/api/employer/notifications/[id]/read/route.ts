import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export const PATCH = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(({ id }) => proxyEmployer(req, `/api/employer/notifications/${id}/read`));
