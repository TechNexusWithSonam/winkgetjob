import { NextRequest } from "next/server";
import { proxySA } from "@/lib/proxy";
export const GET = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxySA(req, `/api/super-admin/disputes/${p.id}`));
