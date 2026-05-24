import { NextRequest } from "next/server";
import { employerSettings } from "@/lib/employer/data";

export async function GET() {
  return Response.json(employerSettings);
}

export async function PUT(request: NextRequest) {
  const body = await request.json() as Partial<typeof employerSettings>;
  if (body.company) Object.assign(employerSettings.company, body.company);
  if (body.account) Object.assign(employerSettings.account, body.account);
  if (body.notifications) Object.assign(employerSettings.notifications, body.notifications);
  if (body.billing) Object.assign(employerSettings.billing, body.billing);
  return Response.json(employerSettings);
}
