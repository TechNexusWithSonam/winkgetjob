import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

const MOCK_SHORTLIST = [
  { id: "fl-001", name: "Arjun Mehta", role: "Full Stack Developer", initials: "AM", avatarColor: "bg-gradient-to-br from-blue-500 to-indigo-600", rating: 4.8, reviews: 47, rate: 1200, skills: ["React", "TypeScript", "Node.js", "Tailwind CSS"], available: true, location: "Bangalore, India", experience: "5+ years", bio: "Specialise in building scalable SaaS products. Delivered 30+ projects with 100% client satisfaction.", completedJobs: 34, successRate: 98 },
  { id: "fl-002", name: "Priya Nair", role: "UI/UX Designer", initials: "PN", avatarColor: "bg-gradient-to-br from-pink-500 to-rose-600", rating: 4.9, reviews: 63, rate: 1000, skills: ["Figma", "UI Design", "Prototyping", "Design Systems"], available: true, location: "Pune, India", experience: "4 years", bio: "Product designer with a passion for clean, user-centric interfaces. Ex-Zomato design team.", completedJobs: 51, successRate: 99 },
  { id: "fl-003", name: "Karan Verma", role: "Backend Developer", initials: "KV", avatarColor: "bg-gradient-to-br from-emerald-500 to-teal-600", rating: 4.7, reviews: 29, rate: 1500, skills: ["Node.js", "PostgreSQL", "AWS", "Docker"], available: false, location: "Delhi, India", experience: "6 years", bio: "Backend specialist with fintech expertise. Built high-availability APIs handling millions of daily transactions.", completedJobs: 22, successRate: 95 },
];

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/shortlist");
  if (backendRes.status === 200) return backendRes;

  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get("page") ?? 1);
  const limit = Number(searchParams.get("limit") ?? 6);
  const start = (page - 1) * limit;
  const paginated = MOCK_SHORTLIST.slice(start, start + limit);

  return NextResponse.json({
    success: true,
    data: paginated,
    pagination: { page, limit, total: MOCK_SHORTLIST.length, totalPages: Math.ceil(MOCK_SHORTLIST.length / limit) },
  });
}
