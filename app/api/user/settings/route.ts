import { NextRequest, NextResponse } from "next/server";
import { parseSessionToken, findById } from "@/lib/userStore";
import { userSettings } from "@/lib/user/data";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("user-session")?.value ?? "";
  const session = parseSessionToken(token);

  if (session) {
    const user = findById(session.id);
    if (user) {
      // Return settings merged with the real user's data
      return NextResponse.json({
        ...userSettings,
        profile: {
          ...userSettings.profile,
          fullName: user.fullName,
          email: user.email,
          phone: user.phone,
          ...(user.skills ? { skills: user.skills } : {}),
          ...(user.bio ? { bio: user.bio } : {}),
        },
      });
    }
  }

  // Fallback: return default settings (demo user)
  return NextResponse.json(userSettings);
}
