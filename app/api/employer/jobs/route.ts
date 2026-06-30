import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

const MOCK_JOBS = [
  { id: "j-001", title: "React Developer for SaaS Dashboard", description: "Looking for an experienced React developer to build a modern analytics dashboard.", budget: "₹80,000–₹1,20,000", budgetType: "Fixed", skills: ["React", "TypeScript", "Tailwind CSS"], status: "Active", applications: 14, postedAt: "18 Jun 2026", deadline: "30 Jun 2026", category: "Web Development", location: "Remote" },
  { id: "j-002", title: "Node.js Backend Engineer", description: "Join our team to build high-performance backend services for our fintech platform.", budget: "₹1,50,000/mo", budgetType: "Monthly", skills: ["Node.js", "PostgreSQL", "AWS"], status: "Active", applications: 8, postedAt: "15 Jun 2026", deadline: "25 Jun 2026", category: "Backend Development", location: "Remote" },
  { id: "j-003", title: "UI/UX Designer (Figma)", description: "Need a talented designer to create wireframes and high-fidelity mockups.", budget: "₹60,000–₹80,000", budgetType: "Fixed", skills: ["Figma", "UI Design", "Prototyping"], status: "Paused", applications: 5, postedAt: "10 Jun 2026", deadline: "20 Jun 2026", category: "Design", location: "Remote" },
  { id: "j-004", title: "DevOps & AWS Infrastructure", description: "Set up and manage our AWS infrastructure including ECS, RDS, and CloudFront.", budget: "₹2,00,000/mo", budgetType: "Monthly", skills: ["AWS", "Docker", "Terraform", "CI/CD"], status: "Closed", applications: 3, postedAt: "05 Jun 2026", deadline: "15 Jun 2026", category: "DevOps", location: "Remote" },
];

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/jobs");
  if (backendRes.status === 200) return backendRes;

  const { searchParams } = new URL(req.url);
  const limit = Number(searchParams.get("limit") ?? MOCK_JOBS.length);
  return NextResponse.json({ data: MOCK_JOBS.slice(0, limit), total: MOCK_JOBS.length });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const cloned = new NextRequest(req.url, { method: "POST", headers: req.headers, body: JSON.stringify(body) });
  const backendRes = await proxyEmployer(cloned, "/api/employer/jobs");
  if (backendRes.status === 200 || backendRes.status === 201) return backendRes;
  const newJob = { id: `j-${Date.now()}`, ...body, status: "Active", applications: 0, postedAt: new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) };
  return NextResponse.json({ success: true, data: newJob }, { status: 201 });
}
