import { NextRequest } from "next/server";
import { adminUsers } from "@/lib/admin/data";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const user = adminUsers.find((u) => u.id === id);
  if (!user) {
    return Response.json({ error: { message: "User not found", status: 404 } }, { status: 404 });
  }
  return Response.json(user);
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const body = await request.json() as { action: "flag" | "unflag" | "suspend"; reason?: string };

  const user = adminUsers.find((u) => u.id === id);
  if (!user) {
    return Response.json({ error: { message: "User not found", status: 404 } }, { status: 404 });
  }

  if (body.action === "flag") {
    user.status = "Flagged";
    user.flagReason = body.reason ?? "Flagged by admin";
  } else if (body.action === "unflag") {
    user.status = "Active";
    delete user.flagReason;
  } else if (body.action === "suspend") {
    user.status = "Suspended";
  } else if (body.action === "reinstate") {
    user.status = "Active";
    delete user.flagReason;
  } else {
    return Response.json({ error: { message: "Invalid action", status: 400 } }, { status: 400 });
  }

  return Response.json(user);
}
