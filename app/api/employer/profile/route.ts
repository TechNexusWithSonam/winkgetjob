import { NextRequest } from "next/server";
import { employerProfile, employerSettings } from "@/lib/employer/data";

export async function GET() {
  return Response.json({
    ...employerProfile,
    logoUrl: employerSettings.company.logoUrl,
    bannerUrl: employerSettings.company.bannerUrl,
  });
}

export async function PUT(request: NextRequest) {
  const body = await request.json() as Partial<typeof employerProfile>;
  if (body.company) Object.assign(employerProfile.company, body.company);
  if (body.services) employerProfile.services = body.services;
  return Response.json({
    ...employerProfile,
    logoUrl: employerSettings.company.logoUrl,
    bannerUrl: employerSettings.company.bannerUrl,
  });
}
