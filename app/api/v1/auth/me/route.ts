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

function resolveMediaUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  if (url.startsWith("data:") || url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${BACKEND}${url.startsWith("/") ? url : `/${url}`}`;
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
    avatarUrl: resolveMediaUrl(avatarUrl),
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
      companyName: user.companyName,
      avatarUrl: user.avatarUrl,
    }),
    COOKIE_OPTS,
  );
  return res;
}

type ProfileCookie = {
  id?: string;
  fullName?: string;
  email?: string;
  role?: "seeker" | "employer";
  companyName?: string;
  avatarUrl?: string | null;
};

function userFromProfileCookie(profile: ProfileCookie) {
  if (!profile.id || !profile.fullName || !profile.role) return null;
  return buildUser(
    profile.id,
    profile.fullName,
    profile.email ?? "",
    profile.role,
    profile.avatarUrl,
    profile.companyName,
  );
}

async function refreshEmployerToken(refreshToken: string) {
  try {
    const res = await fetch(`${BACKEND}/api/employer/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.token) return null;
    return { access: data.token as string, refresh: data.refreshToken as string | undefined };
  } catch {
    return null;
  }
}

function userFromEmployerProfile(
  data: Record<string, unknown>,
  userId: string,
  role: "employer",
) {
  const profile = (data.data ?? data) as Record<string, unknown>;
  const company = (data.company ?? profile.company) as { logoUrl?: string | null; name?: string } | undefined;
  const companyName = (profile.companyName as string | undefined) ?? company?.name;
  const name = companyName || (profile.name as string) || (profile.fullName as string) || "Employer";
  const email = (profile.email as string) ?? "";
  const rawAvatar =
    (profile.avatarUrl as string | null) ??
    (profile.logoUrl as string | null) ??
    company?.logoUrl ??
    null;
  return buildUser((profile.userId as string) ?? userId, name, email, role, rawAvatar, companyName);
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
  let profileCookie: ProfileCookie | null = null;
  if (profileRaw) {
    try {
      profileCookie = JSON.parse(profileRaw) as ProfileCookie;
    } catch {
      profileCookie = null;
    }
  }

  // Local Google session (no real backend JWT) — always serve from profile cookie
  if (token.startsWith("google-")) {
    const user = profileCookie ? userFromProfileCookie(profileCookie) : null;
    if (user) return NextResponse.json({ success: true, user });
    return NextResponse.json({ success: false }, { status: 401 });
  }

  const employerCookieUser =
    profileCookie?.role === "employer" &&
    profileCookie.id === userId &&
    profileCookie.fullName
      ? userFromProfileCookie(profileCookie)
      : null;

  if (profileCookie) {
    if (employerCookieUser) {
      return NextResponse.json({ success: true, user: employerCookieUser });
    }
    if (profileCookie.role === "seeker" && profileCookie.id && profileCookie.fullName && profileCookie.avatarUrl) {
      const user = userFromProfileCookie(profileCookie);
      if (user) {
        return NextResponse.json({ success: true, user });
      }
    }
  }

  if (token === "demo-token") {
    const demo = DEMO_USERS[userId];
    if (!demo) return NextResponse.json({ success: false }, { status: 401 });
    return withProfileCookie(buildUser(userId, demo.fullName, demo.email, demo.role));
  }

  const profilePath = isEmployer ? "/api/employer/profile/me" : "/api/user/profile";

  async function fetchProfile(accessToken: string) {
    const res = await fetch(`${BACKEND}${profilePath}`, {
      headers: { Authorization: `Bearer ${accessToken}` },
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    return { res, data };
  }

  try {
    let accessToken = token;
    let { res, data } = await fetchProfile(accessToken);

    if (!res.ok && isEmployer) {
      const refreshToken = cookieStore.get("employer-refresh-token")?.value;
      if (refreshToken) {
        const refreshed = await refreshEmployerToken(refreshToken);
        if (refreshed) {
          accessToken = refreshed.access;
          ({ res, data } = await fetchProfile(accessToken));
          if (res.ok) {
            const user = userFromEmployerProfile(data, userId, role as "employer");
            const response = withProfileCookie(user);
            response.cookies.set("employer-token", refreshed.access, COOKIE_OPTS);
            if (refreshed.refresh) {
              response.cookies.set("employer-refresh-token", refreshed.refresh, {
                ...COOKIE_OPTS,
                maxAge: 7 * 24 * 60 * 60,
              });
            }
            return response;
          }
        }
      }

      if (employerCookieUser) {
        return NextResponse.json({ success: true, user: employerCookieUser });
      }
    }

    if (res.ok) {
      if (isEmployer) {
        return withProfileCookie(userFromEmployerProfile(data, userId, role as "employer"));
      }
      const profile = data.data ?? data;
      const company = profile.company as { logoUrl?: string | null } | undefined;
      const companyName = profile.companyName as string | undefined;
      const name = profile.name ?? profile.fullName ?? "User";
      const email = profile.email ?? "";
      const rawAvatar = profile.avatarUrl ?? profile.logoUrl ?? company?.logoUrl ?? null;
      return withProfileCookie(
        buildUser(profile.userId ?? userId, name, email, role, rawAvatar, companyName),
      );
    }

    const jwtUserId = decodeJwtUserId(token);
    if (jwtUserId && jwtUserId === userId) {
      if (employerCookieUser) {
        return NextResponse.json({ success: true, user: employerCookieUser });
      }
      return withProfileCookie(buildUser(userId, role === "employer" ? "Employer" : "Freelancer", "", role));
    }

    if (employerCookieUser) {
      return NextResponse.json({ success: true, user: employerCookieUser });
    }

    return NextResponse.json({ success: false }, { status: res.status });
  } catch {
    const jwtUserId = decodeJwtUserId(token);
    if (jwtUserId && jwtUserId === userId) {
      if (employerCookieUser) {
        return NextResponse.json({ success: true, user: employerCookieUser });
      }
      return withProfileCookie(buildUser(userId, role === "employer" ? "Employer" : "Freelancer", "", role));
    }
    if (employerCookieUser) {
      return NextResponse.json({ success: true, user: employerCookieUser });
    }
    return NextResponse.json({ success: false }, { status: 503 });
  }
}
