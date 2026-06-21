import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const POST = (req: NextRequest) => proxyEmployer(req, "/api/employer/profile/me/hiring-departments");
