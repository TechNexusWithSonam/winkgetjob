import { NextRequest, NextResponse } from "next/server";
import { FREELANCERS } from "@/app/lib/data";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const freelancer = FREELANCERS.find((f) => f.id === parseInt(id));
  if (!freelancer) {
    return NextResponse.json({ success: false, error: { code: "NOT_FOUND", message: "Freelancer not found" } }, { status: 404 });
  }
  return NextResponse.json({ success: true, data: freelancer });
}
