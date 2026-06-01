import { NextRequest } from "next/server";
import { proxySA } from "@/lib/proxy";
export const GET  = (req: NextRequest) => proxySA(req, "/api/super-admin/content/companies");
export const POST = (req: NextRequest) => proxySA(req, "/api/super-admin/content/companies");
