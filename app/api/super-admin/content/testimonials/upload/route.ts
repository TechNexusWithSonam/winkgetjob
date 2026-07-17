import { NextRequest } from "next/server";
import { proxySA } from "@/lib/proxy";
export const POST = (req: NextRequest) => proxySA(req, "/api/super-admin/content/testimonials/upload");
