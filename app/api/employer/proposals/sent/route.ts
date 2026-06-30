import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

const MOCK_SENT = [
  {
    id: "si-001", status: "pending",
    freelancer: "Meera Pillai", freelancerInitials: "MP", freelancerBg: "bg-gradient-to-br from-cyan-500 to-blue-600",
    freelancerTitle: "Python & ML Engineer", freelancerRating: 4.9, freelancerReviews: 38,
    jobTitle: "ML Data Pipeline", sentOn: "14 Jun 2026", offeredBudget: "₹2,00,000/mo",
    message: "Hi Meera, we reviewed your profile and believe you'd be a great fit for our ML data pipeline project. We'd love to discuss the scope and timeline with you.",
  },
  {
    id: "si-002", status: "accepted",
    freelancer: "Vikram Singh", freelancerInitials: "VS", freelancerBg: "bg-gradient-to-br from-green-500 to-emerald-600",
    freelancerTitle: "DevOps & Cloud Engineer", freelancerRating: 4.8, freelancerReviews: 54,
    jobTitle: "AWS Infrastructure Setup", sentOn: "10 Jun 2026", offeredBudget: "₹1,50,000",
    message: "Hi Vikram, we're setting up AWS infrastructure for our new product and your experience with ECS and RDS is exactly what we need. Interested?",
  },
  {
    id: "si-003", status: "declined",
    freelancer: "Anjali Rao", freelancerInitials: "AR", freelancerBg: "bg-gradient-to-br from-rose-500 to-pink-600",
    freelancerTitle: "Content & Technical Writer", freelancerRating: 4.6, freelancerReviews: 22,
    jobTitle: "API Documentation", sentOn: "05 Jun 2026", offeredBudget: "₹40,000",
    message: "Hi Anjali, we need someone to document our REST APIs and write developer guides. Your portfolio looks great — would you be available?",
  },
];

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/proposals/sent");
  if (backendRes.status === 200) return backendRes;

  const counts = {
    pending: MOCK_SENT.filter((s) => s.status === "pending").length,
    accepted: MOCK_SENT.filter((s) => s.status === "accepted").length,
    declined: MOCK_SENT.filter((s) => s.status === "declined").length,
  };
  return NextResponse.json({ data: MOCK_SENT, counts });
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const cloned = new NextRequest(req.url, { method: "POST", headers: req.headers, body: JSON.stringify(body) });
  const backendRes = await proxyEmployer(cloned, "/api/employer/proposals/sent");
  if (backendRes.status === 200 || backendRes.status === 201) return backendRes;
  return NextResponse.json({ success: true, message: "Invitation sent (demo)." });
}
