import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";
export const PATCH = (req: NextRequest, { params }: { params: Promise<{ notificationId: string }> }) =>
  params.then(p => proxyUser(req, `/api/user/work-tracking/notifications/${p.notificationId}/read`));
