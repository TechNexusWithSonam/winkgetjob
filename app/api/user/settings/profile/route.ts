import { NextRequest, NextResponse } from "next/server";
import { parseSessionToken, findById, updateUser } from "@/lib/userStore";
import { userSettings } from "@/lib/user/data";

export async function PUT(req: NextRequest) {
  const body = await req.json();

  const token = req.cookies.get("user-session")?.value ?? "";
  const session = parseSessionToken(token);

  if (session) {
    const user = findById(session.id);
    if (user) {
      // Persist name/email/phone/skills/bio back to the store
      updateUser(user.id, {
        ...(body.fullName ? { fullName: body.fullName } : {}),
        ...(body.email ? { email: body.email } : {}),
        ...(body.phone ? { phone: body.phone } : {}),
        ...(body.skills !== undefined ? { skills: body.skills } : {}),
        ...(body.bio !== undefined ? { bio: body.bio } : {}),
      });
    }
  }

  Object.assign(userSettings.profile, body);
  return NextResponse.json(userSettings.profile);
}
