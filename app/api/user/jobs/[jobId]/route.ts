import { NextRequest, NextResponse } from "next/server";
import { userJobs } from "@/lib/user/data";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) {
  const { jobId } = await params;
  const job = userJobs.find((j) => j.id === jobId);
  if (!job) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Job not found", status: 404 } }, { status: 404 });
  return NextResponse.json(job);
}
