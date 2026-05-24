import { NextRequest, NextResponse } from "next/server";
import { trackedJobs } from "@/lib/user/data";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) {
  const { jobId } = await params;
  const job = trackedJobs.find((j) => j.id === jobId);
  if (!job) return NextResponse.json({ error: { code: "NOT_FOUND", message: "Job not found", status: 404 } }, { status: 404 });
  return NextResponse.json({
    jobId: job.id,
    title: job.title,
    deadline: job.deadline,
    progressPercent: job.progress,
    isOverdue: job.isOverdue,
    milestones: job.milestones.map((m) => ({
      id: m.id,
      title: m.title,
      dueDate: m.due,
      status: m.done ? "done" : m.current ? "current" : "pending",
      description: "",
    })),
    hoursLogged: job.hoursLogged,
    budgetType: job.budgetType,
  });
}
