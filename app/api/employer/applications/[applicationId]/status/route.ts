import { NextRequest } from "next/server";
import { employerApplications } from "@/lib/employer/data";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ applicationId: string }> }
) {
  const { applicationId } = await params;
  const app = employerApplications.find((a) => a.id === applicationId);
  if (!app) return Response.json({ error: "Application not found" }, { status: 404 });

  const body = await request.json() as { status: typeof app.status };
  if (!body.status) return Response.json({ error: "status required" }, { status: 400 });
  app.status = body.status;
  return Response.json(app);
}
