import { NextRequest, NextResponse } from "next/server";

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID ?? "";
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET ?? "";
const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";
const SECURE = process.env.NODE_ENV === "production";

interface GoogleState {
  role: "seeker" | "employer";
  redirect: string;
  appUrl?: string;   // set by the initiate route; used for all redirects here
  ts: number;
}

interface GoogleUserInfo {
  sub: string;
  name: string;
  email: string;
  picture?: string;
}

function parseState(raw: string): GoogleState | null {
  try {
    const json = Buffer.from(raw, "base64url").toString("utf-8");
    const parsed = JSON.parse(json) as GoogleState;
    if (!parsed.role || !parsed.ts) return null;
    if (Date.now() - parsed.ts > 10 * 60 * 1000) return null;
    return parsed;
  } catch {
    return null;
  }
}

function setAuthCookies(
  response: NextResponse,
  opts: {
    jwt: string;
    refreshToken?: string;
    userId: string;
    role: "seeker" | "employer";
    fullName: string;
    email: string;
    avatarUrl?: string;
  },
) {
  const cookieOpts = { httpOnly: true, secure: SECURE, sameSite: "lax" as const, maxAge: 3600, path: "/" };
  const tokenCookie = opts.role === "employer" ? "employer-token" : "user-token";
  const refreshCookie = opts.role === "employer" ? "employer-refresh-token" : "user-refresh-token";
  const sessionPrefix = opts.role === "employer" ? "employer" : "seeker";
  response.cookies.set(tokenCookie, opts.jwt, cookieOpts);
  if (opts.refreshToken) {
    response.cookies.set(refreshCookie, opts.refreshToken, { ...cookieOpts, maxAge: 7 * 24 * 60 * 60 });
  }
  response.cookies.set("user-session", `${sessionPrefix}:${opts.userId}`, cookieOpts);
  response.cookies.set(
    "user-profile",
    JSON.stringify({ id: opts.userId, fullName: opts.fullName, email: opts.email, role: opts.role, avatarUrl: opts.avatarUrl ?? null }),
    cookieOpts,
  );
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const stateRaw = searchParams.get("state") ?? "";
  const oauthError = searchParams.get("error");

  // Resolve base URL before any early returns so it's always in scope.
  // Priority: appUrl stored in state → APP_URL env var → VERCEL_URL → request origin.
  const state = parseState(stateRaw);
  const APP_URL =
    state?.appUrl ??
    process.env.APP_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : new URL(req.url).origin);

  if (oauthError || !code) {
    return NextResponse.redirect(`${APP_URL}/login?error=google_cancelled`);
  }

  if (!state) {
    return NextResponse.redirect(`${APP_URL}/login?error=invalid_state`);
  }

  const { role, redirect: redirectPath } = state;
  const callbackUrl = `${APP_URL}/api/v1/auth/google/callback`;

  // Exchange code for Google tokens
  let googleAccessToken = "";
  let googleIdToken = "";
  try {
    const tokenRes = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: CLIENT_ID,
        client_secret: CLIENT_SECRET,
        redirect_uri: callbackUrl,
        grant_type: "authorization_code",
      }),
    });
    const tokenData = (await tokenRes.json()) as { access_token?: string; id_token?: string; error?: string };
    if (tokenData.error || !tokenData.access_token) {
      return NextResponse.redirect(`${APP_URL}/login?error=google_token_failed`);
    }
    googleAccessToken = tokenData.access_token;
    googleIdToken = tokenData.id_token ?? "";
  } catch {
    return NextResponse.redirect(`${APP_URL}/login?error=google_token_failed`);
  }

  // Fetch user profile from Google
  let googleUser: GoogleUserInfo;
  try {
    const userRes = await fetch("https://www.googleapis.com/oauth2/v3/userinfo", {
      headers: { Authorization: `Bearer ${googleAccessToken}` },
    });
    googleUser = (await userRes.json()) as GoogleUserInfo;
    if (!googleUser.email) throw new Error("no email");
  } catch {
    return NextResponse.redirect(`${APP_URL}/login?error=google_userinfo_failed`);
  }

  const destination = redirectPath || (role === "employer" ? "/employer" : "/dashboard");

  // Try the backend's Google auth endpoint
  const backendPath = role === "employer" ? "/api/employer/auth/google" : "/api/user/auth/google";
  try {
    const backendRes = await fetch(`${BACKEND}${backendPath}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        idToken: googleIdToken,
        accessToken: googleAccessToken,
        email: googleUser.email,
        name: googleUser.name,
        googleId: googleUser.sub,
        picture: googleUser.picture,
      }),
    });
    if (backendRes.ok) {
      const data = (await backendRes.json()) as Record<string, unknown>;
      const jwt = ((data.token ?? data.access_token ?? "") as string) || `google-${googleUser.sub}`;
      const refreshToken = (data.refreshToken ?? data.refresh_token ?? "") as string;
      const user = (data.user ?? data.employer ?? {}) as Record<string, unknown>;
      const userId = ((user.userId || user.id || googleUser.sub) as string) || `google-${googleUser.sub}`;
      // use || so empty-string values from backend still fall through to Google's data
      const fullName = ((user.name || user.fullName) as string) || googleUser.name;
      const userEmail = (user.email as string) || googleUser.email;
      const avatarUrl = ((user.picture || user.avatarUrl || user.logoUrl) as string) || googleUser.picture || "";
      const response = NextResponse.redirect(`${APP_URL}${destination}`);
      setAuthCookies(response, { jwt, refreshToken: refreshToken || undefined, userId, role, fullName, email: userEmail, avatarUrl });
      return response;
    }
  } catch {
    // backend unreachable — fall through to local session
  }

  // Backend doesn't support Google auth yet — create a local session from Google profile
  const response = NextResponse.redirect(`${APP_URL}${destination}`);
  setAuthCookies(response, {
    jwt: `google-${googleUser.sub}`,
    userId: `google-${googleUser.sub}`,
    role,
    fullName: googleUser.name,
    email: googleUser.email,
    avatarUrl: googleUser.picture ?? "",
  });
  return response;
}
