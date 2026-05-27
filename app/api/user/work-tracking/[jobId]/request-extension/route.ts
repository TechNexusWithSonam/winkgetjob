import { NextRequest, NextResponse } from "next/server";
import { trackedJobs } from "@/lib/user/data";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ jobId: string }> }
) {
  const { jobId } = await params;
  const body = await req.json() as { extensionDays: number; reason: string };
  const { extensionDays, reason } = body;

  if (!extensionDays || !reason?.trim()) {
    return NextResponse.json({ success: false, message: "extensionDays and reason are required." }, { status: 400 });
  }

  const job = trackedJobs.find((j) => j.id === jobId);
  if (!job) {
    return NextResponse.json({ success: false, message: "Job not found." }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    message: `Extension request of ${extensionDays} days submitted. The employer will be notified.`,
    jobId,
    extensionDays,
    reason,
  });
}
