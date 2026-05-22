import { NextRequest, NextResponse } from "next/server";
import { JOBS } from "@/app/lib/data";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const job = JOBS.find((j) => j.id === parseInt(id));
  if (!job) {
    return NextResponse.json({ success: false, error: { code: "NOT_FOUND", message: "Job not found" } }, { status: 404 });
  }
  const related = JOBS.filter((j) => j.id !== job.id && j.experience === job.experience).slice(0, 4);
  return NextResponse.json({ success: true, data: { ...job, related } });
}
