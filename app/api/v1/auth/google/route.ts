import { NextRequest, NextResponse } from "next/server";

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID ?? "";

function resolveAppUrl(req: NextRequest): string {
  // Explicit env var wins — set APP_URL in Vercel dashboard for production
  if (process.env.APP_URL) return process.env.APP_URL;
  // Derive from the request itself — always matches the domain the user is on.
  // Do NOT use VERCEL_URL: it's the deployment-specific URL, not the production alias,
  // so it won't match the redirect URI registered in Google Cloud Console.
  return new URL(req.url).origin;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const role = (searchParams.get("role") ?? "seeker") as "seeker" | "employer";
  const redirect = searchParams.get("redirect") ?? "";
  const appUrl = resolveAppUrl(req);

  if (!CLIENT_ID) {
    return NextResponse.redirect(`${appUrl}/login?error=google_not_configured`);
  }

  // Store appUrl in state so the callback uses the exact same origin
  const state = Buffer.from(JSON.stringify({ role, redirect, appUrl, ts: Date.now() })).toString("base64url");
  const callbackUrl = `${appUrl}/api/v1/auth/google/callback`;

  const googleUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  googleUrl.searchParams.set("client_id", CLIENT_ID);
  googleUrl.searchParams.set("redirect_uri", callbackUrl);
  googleUrl.searchParams.set("response_type", "code");
  googleUrl.searchParams.set("scope", "openid email profile");
  googleUrl.searchParams.set("state", state);
  googleUrl.searchParams.set("access_type", "offline");
  googleUrl.searchParams.set("prompt", "select_account");

  return NextResponse.redirect(googleUrl.toString());
}
