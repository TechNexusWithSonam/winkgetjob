import { employerInvoices } from "@/lib/employer/data";

export async function GET() {
  return Response.json(employerInvoices);
}
