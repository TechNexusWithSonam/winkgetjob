import { NextResponse } from "next/server";

export async function DELETE() {
  // In production: delete user data, revoke sessions, send confirmation email
  return NextResponse.json({ success: true, message: "Account deleted successfully." });
}
