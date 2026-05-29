import { NextRequest, NextResponse } from "next/server";
import { FREELANCERS, getFreelancerFilterMeta } from "@/app/lib/data";

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;

  const search = p.get("search") || "";
  const category = p.get("category");
  const rateMin = p.get("rateMin");
  const rateMax = p.get("rateMax");
  const experience = p.get("experience");
  const available = p.get("available");
  const location = p.get("location");
  const sortBy = p.get("sortBy") || "top_rated";
  const page = Math.max(1, parseInt(p.get("page") || "1"));
  const limit = Math.min(50, parseInt(p.get("limit") || "12"));

  let list = [...FREELANCERS];

  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.role.toLowerCase().includes(q) ||
        f.bio.toLowerCase().includes(q) ||
        f.skills.some((s) => s.toLowerCase().includes(q))
    );
  }
  if (category) {
    const cats = category.split(",");
    list = list.filter((f) => cats.includes(f.category));
  }
  if (rateMin) list = list.filter((f) => f.rate >= parseInt(rateMin));
  if (rateMax && rateMax !== "Infinity")
    list = list.filter((f) => f.rate <= parseInt(rateMax));
  if (experience) {
    const levels = experience.split(",");
    list = list.filter((f) => levels.includes(f.experience));
  }
  if (available === "true") list = list.filter((f) => f.available);
  if (location) list = list.filter((f) => f.location.toLowerCase().includes(location.toLowerCase()));

  switch (sortBy) {
    case "rate_low": case "rate-low": list.sort((a, b) => a.rate - b.rate); break;
    case "rate_high": case "rate-high": list.sort((a, b) => b.rate - a.rate); break;
    case "most_jobs": case "jobs": list.sort((a, b) => b.completedJobs - a.completedJobs); break;
    default: list.sort((a, b) => b.rating - a.rating); break;
  }

  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const start = (page - 1) * limit;
  const data = list.slice(start, start + limit);

  return NextResponse.json({
    success: true,
    data,
    pagination: { page, limit, total, totalPages, hasNext: page < totalPages, hasPrev: page > 1 },
    filterMeta: getFreelancerFilterMeta(),
  });
}
