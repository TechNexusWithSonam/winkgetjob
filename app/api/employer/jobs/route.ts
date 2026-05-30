import { NextRequest } from "next/server";
import { employerJobs } from "@/lib/employer/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status") ?? "all";
  const search = (searchParams.get("search") ?? "").toLowerCase();

  let filtered = [...employerJobs];
  if (status !== "all") filtered = filtered.filter((j) => j.status.toLowerCase() === status.toLowerCase());
  if (search) filtered = filtered.filter((j) => j.title.toLowerCase().includes(search) || j.category.toLowerCase().includes(search));

  return Response.json({ data: filtered, total: filtered.length });
}

export async function POST(request: NextRequest) {
  const body = await request.json() as Partial<typeof employerJobs[0]>;
  if ((body.salaryMin !== undefined && body.salaryMin < 0) || (body.salaryMax !== undefined && body.salaryMax < 0)) {
    return Response.json({ error: "Salary values cannot be negative" }, { status: 400 });
  }
  const newJob: typeof employerJobs[0] = {
    id: String(Date.now()),
    title: body.title ?? "Untitled Job",
    category: body.category ?? body.department ?? "Other",
    budget: body.budget ?? "TBD",
    type: body.type ?? "Fixed Price",
    experience: body.experience ?? "Any",
    workMode: body.workMode ?? "Office",
    applications: 0,
    newApplications: 0,
    postedAt: "just now",
    deadline: body.deadline ?? "",
    status: "Active" as const,
    skills: body.skills ?? [],
    hires: 0,
    description: body.description,
    department: body.department,
    jobRole: body.jobRole,
    salaryMin: body.salaryMin,
    salaryMax: body.salaryMax,
    salaryType: body.salaryType,
    jobType: body.jobType,
    employmentType: body.employmentType,
    shift: body.shift,
    education: body.education,
    gender: body.gender,
    faqs: body.faqs,
  };
  employerJobs.push(newJob);
  return Response.json(newJob, { status: 201 });
}
