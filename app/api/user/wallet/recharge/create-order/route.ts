import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export const POST = (req: NextRequest) =>
  proxyUser(req, "/api/user/wallet/recharge/create-order");
