import { NextRequest, NextResponse } from "next/server";
import { proxyPublic } from "@/lib/proxy";

type Ctx = { params: Promise<{ id: string }> };

const MOCK_EMPLOYERS: Record<string, object> = {
  "USR-005": {
    id: "USR-005",
    name: "TechVision Pvt Ltd",
    initials: "TV",
    avatarColor: "bg-gradient-to-br from-blue-500 to-indigo-600",
    avatarUrl: null,
    bannerUrl: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop&q=80",
    tagline: "Building cutting-edge SaaS products for global markets",
    location: "Bangalore, India",
    memberSince: "2022-01-15",
    website: "https://techvision.in",
    industry: "Software & Technology",
    category: "SaaS / Product",
    subCategory: "B2B Software",
    companyType: "Private Limited",
    companySize: "11–50 employees",
    totalJobs: 28,
    activeJobs: 4,
    avgRating: 4.8,
    reviewCount: 19,
    hireRate: 72,
    isVerified: true,
    about: "TechVision is a fast-growing SaaS company building analytics and workflow automation tools for mid-market enterprises. We are headquartered in Bangalore with a distributed team across India.\n\nWe work with top freelancers for product development, design, and content — offering fair pay, clear briefs, and timely feedback. We've completed 23+ successful freelance engagements and pride ourselves on long-term collaborations.",
    skills: ["React", "Node.js", "Python", "AWS", "UI/UX Design", "DevOps", "Data Engineering"],
    reviews: [
      { freelancer: "Arjun Mehta", initials: "AM", rating: 5, comment: "Outstanding client. Clear requirements, quick feedback, and paid on time every milestone. Would love to work with TechVision again.", project: "React Dashboard Development", date: "Jun 2026" },
      { freelancer: "Sneha Iyer", initials: "SI", rating: 5, comment: "One of the best employers I've worked with on this platform. Professional, respectful, and genuinely cared about the quality of the final product.", project: "Node.js API Integration", date: "May 2026" },
      { freelancer: "Karan Verma", initials: "KV", rating: 4, comment: "Good experience overall. Scope changed slightly mid-project but they were fair about adjusting the budget. Communication could be slightly faster.", project: "DevOps Setup & CI/CD", date: "Apr 2026" },
      { freelancer: "Meera Pillai", initials: "MP", rating: 5, comment: "Excellent project brief, very organised team. They had everything ready — mockups, API docs, access credentials — before I even started.", project: "ML Pipeline Development", date: "Mar 2026" },
    ],
  },
};

const FALLBACK_EMPLOYER = (id: string) => ({
  id,
  name: `Employer ${id}`,
  initials: id.slice(0, 2).toUpperCase(),
  avatarColor: "bg-gradient-to-br from-slate-500 to-slate-700",
  avatarUrl: null,
  tagline: "Hiring top freelancers on WinkGetJob",
  location: "India",
  memberSince: "2024-01-01",
  website: "",
  industry: "Technology",
  category: "Software",
  subCategory: "",
  companyType: "Private",
  companySize: "1–10 employees",
  totalJobs: 5,
  activeJobs: 2,
  avgRating: 4.5,
  reviewCount: 3,
  hireRate: 60,
  isVerified: false,
  about: "Active employer on WinkGetJob looking for skilled freelancers.",
  skills: ["Web Development", "Design"],
  reviews: [],
});

export async function GET(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const backendRes = await proxyPublic(req, `/api/v1/employers/${id}`);
  if (backendRes.status === 200) return backendRes;

  const data = MOCK_EMPLOYERS[id] ?? FALLBACK_EMPLOYER(id);
  return NextResponse.json({ success: true, data });
}
