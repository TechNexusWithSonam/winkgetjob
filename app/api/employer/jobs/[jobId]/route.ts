import { NextRequest } from "next/server";
import { employerJobs } from "@/lib/employer/data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ jobId: string }> }
) {
  const { jobId } = await params;
  const job = employerJobs.find((j) => j.id === jobId);
  if (!job) return Response.json({ error: "Job not found" }, { status: 404 });
  return Response.json(job);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ jobId: string }> }
) {
  const { jobId } = await params;
  const job = employerJobs.find((j) => j.id === jobId);
  if (!job) return Response.json({ error: "Job not found" }, { status: 404 });

  const body = await request.json() as { status?: typeof job.status };
  if (body.status) job.status = body.status;
  return Response.json(job);
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ jobId: string }> }
) {
  const { jobId } = await params;
  const idx = employerJobs.findIndex((j) => j.id === jobId);
  if (idx === -1) return Response.json({ error: "Job not found" }, { status: 404 });
  employerJobs.splice(idx, 1);
  return Response.json({ success: true });
}
