import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export const dynamic = "force-dynamic";

const MOCK_SETTINGS = {
  company: {
    name: "TechVision Pvt Ltd",
    email: "hr@techvision.in",
    phone: "+91 98765 43210",
    website: "https://techvision.in",
    industry: "Software & Technology",
    size: "11–50 employees",
    location: "Bangalore, India",
    description: "We build cutting-edge SaaS products for global markets. Looking for top-tier freelancers to join our projects.",
    logoUrl: "",
  },
  billing: {
    planName: "Business Plan",
    planPrice: "₹4,999/mo",
    nextBilling: "01 Jul 2026",
    jobPostsUsed: 4,
    jobPostsLimit: 10,
  },
  notifications: {
    newApplications: true,
    messages: true,
    paymentAlerts: true,
    weeklyDigest: false,
  },
};

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/settings");
  if (backendRes.status === 200) return backendRes;
  return NextResponse.json({ success: true, data: MOCK_SETTINGS });
}

export async function PUT(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const cloned = new NextRequest(req.url, { method: "PUT", headers: req.headers, body: JSON.stringify(body) });
  const backendRes = await proxyEmployer(cloned, "/api/employer/settings");
  if (backendRes.status === 200) return backendRes;
  return NextResponse.json({ success: true, data: { ...MOCK_SETTINGS, ...body } });
}
