import { NextRequest } from "next/server";
import { employerApplications } from "@/lib/employer/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? "all";
  const jobId = searchParams.get("jobId") ?? "all";
  const search = (searchParams.get("search") ?? "").toLowerCase();

  let filtered = [...employerApplications];
  if (status !== "all") filtered = filtered.filter((a) => a.status.toLowerCase() === status.toLowerCase());
  if (jobId !== "all") filtered = filtered.filter((a) => a.jobId === jobId);
  if (search) filtered = filtered.filter((a) => a.name.toLowerCase().includes(search) || a.jobTitle.toLowerCase().includes(search));

  const counts = {
    all: employerApplications.length,
    pending: employerApplications.filter((a) => a.status === "Pending").length,
    shortlisted: employerApplications.filter((a) => a.status === "Shortlisted").length,
    accepted: employerApplications.filter((a) => a.status === "Accepted").length,
    rejected: employerApplications.filter((a) => a.status === "Rejected").length,
  };

  const jobTitles = [...new Set(employerApplications.map((a) => a.jobTitle))];

  return Response.json({ data: filtered, counts, jobTitles });
}
