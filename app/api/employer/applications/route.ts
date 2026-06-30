import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

const MOCK_APPLICATIONS = [
  { id: "a-001", name: "Arjun Mehta", role: "Full Stack Developer", initials: "AM", avatarColor: "bg-gradient-to-br from-blue-500 to-indigo-600", rating: 4.8, reviews: 47, completionRate: 98, proposed: "₹95,000", jobTitle: "React Developer for SaaS Dashboard", jobId: "j-001", experience: "Senior", excerpt: "I have 5+ years of React experience and have built similar SaaS dashboards. I am confident I can deliver within timeline.", submittedAt: "19 Jun 2026", status: "Pending", skills: ["React", "TypeScript", "Node.js"] },
  { id: "a-002", name: "Priya Nair", role: "UI/UX & Frontend Developer", initials: "PN", avatarColor: "bg-gradient-to-br from-pink-500 to-rose-600", rating: 4.9, reviews: 63, completionRate: 99, proposed: "₹1,10,000", jobTitle: "React Developer for SaaS Dashboard", jobId: "j-001", experience: "Senior", excerpt: "Specialise in high-performance dashboards. Portfolio includes 3 similar SaaS projects.", submittedAt: "19 Jun 2026", status: "Shortlisted", skills: ["React", "Figma", "Tailwind CSS"] },
  { id: "a-003", name: "Karan Verma", role: "React & Node.js Developer", initials: "KV", avatarColor: "bg-gradient-to-br from-emerald-500 to-teal-600", rating: 4.7, reviews: 29, completionRate: 95, proposed: "₹88,000", jobTitle: "React Developer for SaaS Dashboard", jobId: "j-001", experience: "Mid", excerpt: "10+ dashboard projects for fintech and SaaS. Competitive bid, can start immediately.", submittedAt: "18 Jun 2026", status: "Pending", skills: ["React", "Node.js", "MongoDB"] },
  { id: "a-004", name: "Sneha Iyer", role: "Senior Frontend Engineer", initials: "SI", avatarColor: "bg-gradient-to-br from-violet-500 to-purple-600", rating: 5.0, reviews: 38, completionRate: 100, proposed: "₹1,80,000/mo", jobTitle: "Node.js Backend Engineer", jobId: "j-002", experience: "Senior", excerpt: "5 years of API integration. Built payment reconciliation handling 50k daily transactions.", submittedAt: "17 Jun 2026", status: "Accepted", skills: ["Node.js", "PostgreSQL", "AWS"] },
  { id: "a-005", name: "Rahul Gupta", role: "Backend Developer", initials: "RG", avatarColor: "bg-gradient-to-br from-amber-500 to-orange-600", rating: 4.2, reviews: 18, completionRate: 88, proposed: "₹2,50,000/mo", jobTitle: "Node.js Backend Engineer", jobId: "j-002", experience: "Mid", excerpt: "Experienced Node developer looking for long-term engagement in fintech.", submittedAt: "17 Jun 2026", status: "Rejected", skills: ["Node.js", "Express", "MongoDB"] },
];

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/applications");
  if (backendRes.status === 200) return backendRes;

  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get("limit") ?? MOCK_APPLICATIONS.length);
  const status = searchParams.get("status");
  const filtered = status ? MOCK_APPLICATIONS.filter((a) => a.status === status) : MOCK_APPLICATIONS;

  const jobTitles = [...new Set(MOCK_APPLICATIONS.map((a) => a.jobTitle))];
  const counts = {
    all: MOCK_APPLICATIONS.length,
    pending: MOCK_APPLICATIONS.filter((a) => a.status === "Pending").length,
    shortlisted: MOCK_APPLICATIONS.filter((a) => a.status === "Shortlisted").length,
    accepted: MOCK_APPLICATIONS.filter((a) => a.status === "Accepted").length,
    rejected: MOCK_APPLICATIONS.filter((a) => a.status === "Rejected").length,
  };
  return NextResponse.json({ data: filtered.slice(0, limit), total: filtered.length, counts, jobTitles });
}
