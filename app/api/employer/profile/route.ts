import { NextRequest } from "next/server";
import { employerProfile } from "@/lib/employer/data";

export async function GET() {
  return Response.json(employerProfile);
}

export async function PUT(request: NextRequest) {
  const body = await request.json() as Partial<typeof employerProfile>;
  if (body.company) Object.assign(employerProfile.company, body.company);
  if (body.services) employerProfile.services = body.services;
  return Response.json(employerProfile);
}
