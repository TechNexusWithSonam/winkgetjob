import { admins, disputes } from "@/lib/super-admin/data";

export async function GET() {
  const adminCount = admins.filter((a) => a.role !== "Super Admin").length;
  const openDisputeCount = disputes.filter((d) => d.status !== "Resolved").length;
  return Response.json({ adminCount, openDisputeCount });
}
