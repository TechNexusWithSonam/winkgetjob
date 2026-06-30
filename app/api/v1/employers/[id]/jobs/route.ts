import { NextRequest, NextResponse } from "next/server";
import { proxyPublic } from "@/lib/proxy";

type Ctx = { params: Promise<{ id: string }> };

const MOCK_JOBS: Record<string, object[]> = {
  "USR-005": [
    { id: "j-tv-001", title: "Senior React Developer for SaaS Dashboard", budget: 110000, budgetType: "Fixed", workMode: "Remote", experience: "Senior", applicants: 14, skills: ["React", "TypeScript", "Tailwind CSS", "REST APIs"] },
    { id: "j-tv-002", title: "Node.js Backend Engineer — Fintech Platform", budget: 175000, budgetType: "Monthly", workMode: "Remote", experience: "Senior", applicants: 8, skills: ["Node.js", "PostgreSQL", "AWS", "Docker"] },
    { id: "j-tv-003", title: "UI/UX Designer for Mobile App Redesign", budget: 70000, budgetType: "Fixed", workMode: "Remote", experience: "Mid", applicants: 11, skills: ["Figma", "UI Design", "Prototyping"] },
    { id: "j-tv-004", title: "DevOps Engineer — AWS & CI/CD Setup", budget: 200000, budgetType: "Monthly", workMode: "Remote", experience: "Expert", applicants: 5, skills: ["AWS", "Kubernetes", "Terraform", "GitHub Actions"] },
  ],
};

const FALLBACK_JOBS = (id: string) => [
  { id: `j-${id}-001`, title: "Full Stack Developer Needed", budget: 80000, budgetType: "Fixed", workMode: "Remote", experience: "Mid", applicants: 6, skills: ["React", "Node.js"] },
  { id: `j-${id}-002`, title: "UI/UX Designer for Web App", budget: 50000, budgetType: "Fixed", workMode: "Remote", experience: "Entry", applicants: 4, skills: ["Figma", "UI Design"] },
];

export async function GET(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const backendRes = await proxyPublic(req, `/api/v1/employers/${id}/jobs`);
  if (backendRes.status === 200) return backendRes;

  const jobs = MOCK_JOBS[id] ?? FALLBACK_JOBS(id);
  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get("limit") ?? jobs.length);
  return NextResponse.json({ success: true, data: jobs.slice(0, limit) });
}
