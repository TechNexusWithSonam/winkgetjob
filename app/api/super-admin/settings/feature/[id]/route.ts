import { NextRequest } from "next/server";
import { proxySA } from "@/lib/proxy";
export const PATCH = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxySA(req, `/api/super-admin/settings/feature/${p.id}`));
