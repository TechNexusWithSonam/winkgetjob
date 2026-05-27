import { employerPlan } from "@/lib/employer/data";

export async function GET() {
  return Response.json(employerPlan);
}
