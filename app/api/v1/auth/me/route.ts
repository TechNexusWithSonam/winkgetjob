import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export const dynamic = "force-dynamic";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";

const AVATAR_GRADIENTS: Record<string, string> = {
  blue: "bg-gradient-to-br from-blue-500 to-indigo-600",
  green: "bg-gradient-to-br from-green-500 to-emerald-600",
  purple: "bg-gradient-to-br from-purple-500 to-violet-600",
  orange: "bg-gradient-to-br from-orange-500 to-amber-600",
  pink: "bg-gradient-to-br from-pink-500 to-rose-600",
  teal: "bg-gradient-to-br from-teal-500 to-cyan-600",
  red: "bg-gradient-to-br from-red-500 to-rose-600",
  indigo: "bg-gradient-to-br from-indigo-500 to-blue-700",
};

const COLOR_KEYS = Object.keys(AVATAR_GRADIENTS);

function parseSession(session: string) {
  const colon = session.indexOf(":");
  if (colon < 1) return null;
  const rolePrefix = session.slice(0, colon);
  const userId = session.slice(colon + 1);
  if (!userId) return null;
  if (rolePrefix === "employer") return { role: "employer" as const, userId, isEmployer: true };
  if (rolePrefix === "seeker") return { role: "seeker" as const, userId, isEmployer: false };
  return null;
}

function initials(name: string) {
  const p = (name || "").trim().split(/\s+/);
  return (p.length === 1 ? (name || "").slice(0, 2) : p[0][0] + p[p.length - 1][0]).toUpperCase();
}

function avatarClass(userId: string) {
  const key = COLOR_KEYS[(userId || "").charCodeAt(0) % COLOR_KEYS.length];
  return AVATAR_GRADIENTS[key];
}

function decodeJwtUserId(token: string): string | null {
  try {
    const payload = token.split(".")[1];
    if (!payload) return null;
    const json = Buffer.from(payload, "base64url").toString("utf8");
    const data = JSON.parse(json) as { userId?: string };
    return data.userId ?? null;
  } catch {
    return null;
  }
}

function buildUser(
  id: string,
  fullName: string,
  email: string,
  role: "seeker" | "employer",
  avatarUrl?: string | null,
  companyName?: string,
) {
  const employerCompany = role === "employer" ? (companyName || fullName) : undefined;
  return {
    id,
    fullName: role === "employer" ? (employerCompany || fullName) : fullName,
    email,
    role,
    companyName: employerCompany,
    initials: initials(employerCompany || fullName),
    avatarClass: avatarClass(id),
    avatarUrl: avatarUrl ?? null,
  };
}

const COOKIE_OPTS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  maxAge: 3600,
  path: "/",
};

function withProfileCookie(user: ReturnType<typeof buildUser>) {
  const res = NextResponse.json({ success: true, user });
  res.cookies.set(
    "user-profile",
    JSON.stringify({
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      role: user.role,
    }),
    COOKIE_OPTS,
  );
  return res;
}

const DEMO_USERS: Record<string, { fullName: string; email: string; role: "seeker" | "employer" }> = {
  "demo-seeker-1": { fullName: "Rahul Sharma", email: "rahul.sharma@email.com", role: "seeker" },
  "demo-employer-1": { fullName: "TechVision HR", email: "hr@techvision.in", role: "employer" },
  "demo-employer-2": { fullName: "TechHire HR", email: "hr@techhire.com", role: "employer" },
};

export async function GET() {
  const cookieStore = await cookies();
  const session = cookieStore.get("user-session")?.value ?? "";
  const parsed = parseSession(session);
  if (!parsed) {
    return NextResponse.json({ success: false }, { status: 401 });
  }

  const { role, userId, isEmployer } = parsed;
  const token = cookieStore.get(isEmployer ? "employer-token" : "user-token")?.value ?? "";
  if (!token) {
    return NextResponse.json({ success: false }, { status: 401 });
  }

  const profileRaw = cookieStore.get("user-profile")?.value;

  // Local Google session (no real backend JWT) — always serve from profile cookie
  if (token.startsWith("google-")) {
    if (profileRaw) {
      try {
        const profile = JSON.parse(profileRaw) as {
          id?: string; fullName?: string; email?: string; role?: "seeker" | "employer"; avatarUrl?: string | null;
        };
        if (profile.id && profile.fullName && profile.role) {
          return NextResponse.json({
            success: true,
            user: buildUser(profile.id, profile.fullName, profile.email ?? "", profile.role, profile.avatarUrl),
          });
        }
      } catch {}
    }
    return NextResponse.json({ success: false }, { status: 401 });
  }

  if (profileRaw) {
    try {
      const profile = JSON.parse(profileRaw) as {
        id?: string;
        fullName?: string;
        email?: string;
        role?: "seeker" | "employer";
        companyName?: string;
      };
      if (profile.id && profile.fullName && profile.role) {
        return NextResponse.json({
          success: true,
          user: buildUser(
            profile.id,
            profile.fullName,
            profile.email ?? "",
            profile.role,
            undefined,
            profile.companyName,
          ),
        });
      }
    } catch {
      // fall through to backend / demo
    }
  }

  if (token === "demo-token") {
    const demo = DEMO_USERS[userId];
    if (!demo) return NextResponse.json({ success: false }, { status: 401 });
    return withProfileCookie(buildUser(userId, demo.fullName, demo.email, demo.role));
  }

  const profilePath = isEmployer ? "/api/employer/profile/me" : "/api/user/profile";

  try {
    const res = await fetch(`${BACKEND}${profilePath}`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      const profile = data.data ?? data;
      const companyName = profile.companyName as string | undefined;
      const name = role === "employer"
        ? (companyName || profile.name || profile.fullName || "Employer")
        : (profile.name ?? profile.fullName ?? "User");
      const email = profile.email ?? "";
      return withProfileCookie(
        buildUser(profile.userId ?? userId, name, email, role, profile.avatarUrl ?? profile.logoUrl, companyName),
      );
    }

    const jwtUserId = decodeJwtUserId(token);
    if (jwtUserId && jwtUserId === userId) {
      return withProfileCookie(buildUser(userId, role === "employer" ? "Employer" : "Freelancer", "", role));
    }

    return NextResponse.json({ success: false }, { status: res.status });
  } catch {
    const jwtUserId = decodeJwtUserId(token);
    if (jwtUserId && jwtUserId === userId) {
      return withProfileCookie(buildUser(userId, role === "employer" ? "Employer" : "Freelancer", "", role));
    }
    return NextResponse.json({ success: false }, { status: 503 });
  }
}
