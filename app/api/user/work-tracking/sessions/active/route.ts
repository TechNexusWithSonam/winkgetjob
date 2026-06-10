import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export const GET = (req: NextRequest) =>
  proxyUser(req, "/api/user/work-tracking/sessions/active");
