import { NextRequest } from "next/server";
import { proxySA } from "@/lib/proxy";

export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return proxySA(req, `/api/super-admin/disputes/${id}/escalate`);
}
