import { rolePermissions } from "@/lib/super-admin/data";

export async function GET() {
  return Response.json({ roles: rolePermissions });
}
