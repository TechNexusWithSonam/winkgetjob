import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

const MOCK_PROPOSALS = [
  {
    id: "pr-001", status: "new",
    freelancer: "Arjun Mehta", freelancerInitials: "AM", freelancerBg: "bg-gradient-to-br from-blue-500 to-indigo-600",
    freelancerTitle: "Full Stack Developer", freelancerRating: 4.8, freelancerReviews: 47, freelancerLocation: "Bangalore, India",
    jobTitle: "React Dashboard Development", bidAmount: "₹95,000", budgetType: "Fixed", jobBudget: "₹80,000–₹1,20,000",
    availability: "Full-time", submittedOn: "15 Jun 2026",
    coverLetterPreview: "Hi, I have 5 years of React experience and have built similar SaaS dashboards. I'm confident I can deliver an excellent product within your timeline.",
    skills: ["React", "TypeScript", "Node.js", "Tailwind CSS"],
  },
  {
    id: "pr-002", status: "new",
    freelancer: "Priya Nair", freelancerInitials: "PN", freelancerBg: "bg-gradient-to-br from-pink-500 to-rose-600",
    freelancerTitle: "UI/UX & Frontend Developer", freelancerRating: 4.9, freelancerReviews: 63, freelancerLocation: "Pune, India",
    jobTitle: "React Dashboard Development", bidAmount: "₹1,10,000", budgetType: "Fixed", jobBudget: "₹80,000–₹1,20,000",
    availability: "Full-time", submittedOn: "16 Jun 2026",
    coverLetterPreview: "I specialise in building high-performance dashboards with clean UI. My portfolio includes 3 similar projects — happy to share. Let's discuss!",
    skills: ["React", "Figma", "TypeScript", "CSS Animations"],
  },
  {
    id: "pr-003", status: "shortlisted",
    freelancer: "Karan Verma", freelancerInitials: "KV", freelancerBg: "bg-gradient-to-br from-emerald-500 to-teal-600",
    freelancerTitle: "React & Node.js Developer", freelancerRating: 4.7, freelancerReviews: 29, freelancerLocation: "Delhi, India",
    jobTitle: "React Dashboard Development", bidAmount: "₹88,000", budgetType: "Fixed", jobBudget: "₹80,000–₹1,20,000",
    availability: "Part-time", submittedOn: "14 Jun 2026",
    coverLetterPreview: "I have worked on 10+ dashboard projects for fintech and SaaS companies. My bid is competitive and I can start immediately.",
    skills: ["React", "Redux", "Node.js", "PostgreSQL"],
  },
  {
    id: "pr-004", status: "accepted",
    freelancer: "Sneha Iyer", freelancerInitials: "SI", freelancerBg: "bg-gradient-to-br from-violet-500 to-purple-600",
    freelancerTitle: "Senior Frontend Engineer", freelancerRating: 5.0, freelancerReviews: 82, freelancerLocation: "Chennai, India",
    jobTitle: "Node.js API Integration", bidAmount: "₹1,80,000", budgetType: "Monthly", jobBudget: "₹1,50,000–₹2,00,000",
    availability: "Full-time", submittedOn: "08 Jun 2026",
    coverLetterPreview: "5 years of API integration experience. I've worked with payment gateways, third-party SaaS, and complex REST workflows.",
    skills: ["Node.js", "Express", "PostgreSQL", "AWS Lambda"],
  },
  {
    id: "pr-005", status: "rejected",
    freelancer: "Rahul Gupta", freelancerInitials: "RG", freelancerBg: "bg-gradient-to-br from-amber-500 to-orange-600",
    freelancerTitle: "Backend Developer", freelancerRating: 4.2, freelancerReviews: 11, freelancerLocation: "Hyderabad, India",
    jobTitle: "Node.js API Integration", bidAmount: "₹2,50,000", budgetType: "Monthly", jobBudget: "₹1,50,000–₹2,00,000",
    availability: "Full-time", submittedOn: "07 Jun 2026",
    coverLetterPreview: "Experienced Node developer looking for long-term engagement.",
    skills: ["Node.js", "MongoDB", "REST APIs"],
  },
];

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/proposals/received");
  if (backendRes.status === 200) return backendRes;

  const counts = {
    new: MOCK_PROPOSALS.filter((p) => p.status === "new").length,
    shortlisted: MOCK_PROPOSALS.filter((p) => p.status === "shortlisted").length,
    accepted: MOCK_PROPOSALS.filter((p) => p.status === "accepted").length,
    rejected: MOCK_PROPOSALS.filter((p) => p.status === "rejected").length,
  };
  return NextResponse.json({ data: MOCK_PROPOSALS, counts });
}
