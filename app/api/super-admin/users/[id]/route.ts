import { platformUsers } from "@/lib/super-admin/data";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = platformUsers.find((u) => u.id === id);
  if (!user) {
    return Response.json({ error: { code: "NOT_FOUND", message: "User not found", status: 404 } }, { status: 404 });
  }
  return Response.json(user);
}
