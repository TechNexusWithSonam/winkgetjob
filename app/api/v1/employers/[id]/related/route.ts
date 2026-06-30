import { NextRequest, NextResponse } from "next/server";
import { proxyPublic } from "@/lib/proxy";

type Ctx = { params: Promise<{ id: string }> };

const RELATED_EMPLOYERS = [
  { id: "USR-010", name: "FinEdge Technologies", initials: "FE", avatarColor: "bg-gradient-to-br from-emerald-500 to-teal-600", industry: "Fintech", category: "SaaS / Product", location: "Pune, India", avgRating: 4.9, reviewCount: 24, activeJobs: 3, about: "Fintech SaaS company building payment and reconciliation tools for enterprises." },
  { id: "USR-017", name: "AppNova Solutions", initials: "AN", avatarColor: "bg-gradient-to-br from-violet-500 to-purple-600", industry: "Mobile Technology", category: "Mobile App Dev", location: "Mumbai, India", avgRating: 4.5, reviewCount: 11, activeJobs: 2, about: "Mobile-first product company. We build iOS and Android apps for health, finance, and e-commerce." },
  { id: "USR-023", name: "DataBridge Analytics", initials: "DB", avatarColor: "bg-gradient-to-br from-cyan-500 to-blue-600", industry: "Data & Analytics", category: "Data Science", location: "Hyderabad, India", avgRating: 4.7, reviewCount: 8, activeJobs: 1, about: "Analytics platform company hiring ML engineers and data scientists for enterprise AI projects." },
  { id: "USR-031", name: "CloudSprint Pvt Ltd", initials: "CS", avatarColor: "bg-gradient-to-br from-orange-500 to-amber-600", industry: "Cloud Infrastructure", category: "DevOps / Cloud", location: "Bangalore, India", avgRating: 4.6, reviewCount: 15, activeJobs: 2, about: "Cloud infrastructure company specialising in AWS and Azure solutions for startups and scale-ups." },
];

export async function GET(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const backendRes = await proxyPublic(req, `/api/v1/employers/${id}/related`);
  if (backendRes.status === 200) return backendRes;

  const related = RELATED_EMPLOYERS.filter((e) => e.id !== id);
  return NextResponse.json({ success: true, data: related });
}
