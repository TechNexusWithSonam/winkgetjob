import { disputes } from "@/lib/super-admin/data";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const dispute = disputes.find((d) => d.id === id);
  if (!dispute) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Dispute not found", status: 404 } }, { status: 404 });
  }

  const { employer_name, employer_id, freelancer_name, freelancer_id, ...rest } = dispute;
  return Response.json({
    ...rest,
    employer: { name: employer_name, id: employer_id },
    freelancer: { name: freelancer_name, id: freelancer_id },
  });
}
