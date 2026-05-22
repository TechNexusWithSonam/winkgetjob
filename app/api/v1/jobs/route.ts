import { NextRequest, NextResponse } from "next/server";
import { JOBS, getJobFilterMeta } from "@/app/lib/data";

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;

  const search = p.get("search") || "";
  const budgetMin = p.get("budgetMin");
  const budgetMax = p.get("budgetMax");
  const experience = p.get("experience");
  const budgetType = p.get("budgetType");
  const workMode = p.get("workMode");
  const sortBy = p.get("sortBy") || "latest";
  const page = Math.max(1, parseInt(p.get("page") || "1"));
  const limit = Math.min(50, parseInt(p.get("limit") || "10"));

  let jobs = [...JOBS];

  if (search) {
    const q = search.toLowerCase();
    jobs = jobs.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        j.description.toLowerCase().includes(q) ||
        j.skills.some((s) => s.toLowerCase().includes(q))
    );
  }
  if (budgetMin) jobs = jobs.filter((j) => j.budget >= parseInt(budgetMin));
  if (budgetMax && budgetMax !== "Infinity")
    jobs = jobs.filter((j) => j.budget <= parseInt(budgetMax));
  if (experience) {
    const levels = experience.split(",");
    jobs = jobs.filter((j) => levels.includes(j.experience));
  }
  if (budgetType) {
    const types = budgetType.split(",");
    jobs = jobs.filter((j) => types.includes(j.budgetType));
  }
  if (workMode) {
    const modes = workMode.split(",");
    jobs = jobs.filter((j) => modes.includes(j.workMode));
  }

  switch (sortBy) {
    case "budget_high": jobs.sort((a, b) => b.budget - a.budget); break;
    case "budget-high": jobs.sort((a, b) => b.budget - a.budget); break;
    case "budget_low": jobs.sort((a, b) => a.budget - b.budget); break;
    case "budget-low": jobs.sort((a, b) => a.budget - b.budget); break;
    case "rating": jobs.sort((a, b) => b.rating - a.rating); break;
  }

  const total = jobs.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const data = jobs.slice(start, start + limit);

  return NextResponse.json({
    success: true,
    data,
    pagination: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
    filterMeta: getJobFilterMeta(),
  });
}
