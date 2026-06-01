import { NextRequest } from "next/server";
import { proxySA } from "@/lib/proxy";
export const GET = (req: NextRequest) => proxySA(req, "/api/super-admin/settings");
export const PUT = (req: NextRequest) => proxySA(req, "/api/super-admin/settings");
