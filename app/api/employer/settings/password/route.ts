import { NextRequest } from "next/server";

export async function PUT(req: NextRequest) {
  const { currentPassword, newPassword } = await req.json() as {
    currentPassword: string;
    newPassword: string;
  };
  if (!currentPassword || !newPassword) {
    return Response.json({ success: false, message: "All fields are required." }, { status: 400 });
  }
  if (newPassword.length < 8) {
    return Response.json({ success: false, message: "Password must be at least 8 characters." }, { status: 400 });
  }
  // Placeholder: accept any non-empty current password
  return Response.json({ success: true, message: "Password updated successfully." });
}
