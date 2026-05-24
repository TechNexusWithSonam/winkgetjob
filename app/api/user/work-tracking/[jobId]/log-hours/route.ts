import { NextRequest, NextResponse } from "next/server";
import { trackedJobs } from "@/lib/user/data";

export async function POST(req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) {
  const { jobId } = await params;
  const idx = trackedJobs.findIndex((j) => j.id === jobId);
  if (idx === -1) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Job not found", status: 404 } }, { status: 404 });
  const body = await req.json();
  const hours = Number(body.hours ?? 0);
  trackedJobs[idx] = { ...trackedJobs[idx], hoursLogged: trackedJobs[idx].hoursLogged + hours };
  return NextResponse.json({ logId: `log-${Date.now()}`, totalHoursLogged: trackedJobs[idx].hoursLogged }, { status: 201 });
}
