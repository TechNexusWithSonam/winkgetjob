import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export const PATCH = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(({ id }) => proxyUser(req, `/api/user/notifications/${id}/read`));
