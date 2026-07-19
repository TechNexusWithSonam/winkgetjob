import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";
const SECURE = process.env.NODE_ENV === "production";

const COOKIE_OPTS = {
  httpOnly: true,
  secure: SECURE,
  sameSite: "lax" as const,
  path: "/",
};

type RefreshedTokens = { access: string; refresh?: string };

async function refreshEmployerToken(refreshToken: string): Promise<RefreshedTokens | null> {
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

async function refreshUserToken(refreshToken: string): Promise<RefreshedTokens | null> {
  try {
    const res = await fetch(`${BACKEND}/api/user/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken }),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    const access = (data.token ?? data.access_token) as string | undefined;
    if (!res.ok || !access) return null;
    return {
      access,
      refresh: (data.refreshToken ?? data.refresh_token) as string | undefined,
    };
  } catch {
    return null;
  }
}

async function refreshAdminConsoleToken(refreshToken: string): Promise<RefreshedTokens | null> {
  try {
    const res = await fetch(`${BACKEND}/api/admin/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.access_token) return null;
    return { access: data.access_token as string };
  } catch {
    return null;
  }
}

async function refreshSuperAdminToken(refreshToken: string): Promise<RefreshedTokens | null> {
  try {
    const res = await fetch(`${BACKEND}/api/auth/super-admin/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refresh_token: refreshToken }),
      cache: "no-store",
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.access_token) return null;
    return { access: data.access_token as string };
  } catch {
    return null;
  }
}

const REFRESH_COOKIE_NAMES: Record<string, string> = {
  "employer-token": "employer-refresh-token",
  "user-token":     "user-refresh-token",
  "admin-token":    "admin-refresh-token",
  "sa-token":       "sa-refresh-token",
};

const REFRESH_FNS: Record<string, (refreshToken: string) => Promise<RefreshedTokens | null>> = {
  "employer-token": refreshEmployerToken,
  "user-token":     refreshUserToken,
  "admin-token":    refreshAdminConsoleToken,
  "sa-token":       refreshSuperAdminToken,
};

// The access-token cookie's browser-side lifetime is intentionally longer than the JWT's
// own ~1hr server-side expiry: maxAge only controls how long the browser keeps sending the
// cookie. Matching it to the JWT's expiry meant the browser dropped the cookie at the same
// instant the token expired, so the request never reached the server to trigger a refresh.
const ACCESS_COOKIE_MAX_AGE = 7 * 24 * 3600;

function applyTokenCookies(
  response: NextResponse,
  tokenCookie: string,
  tokens: RefreshedTokens,
) {
  response.cookies.set(tokenCookie, tokens.access, { ...COOKIE_OPTS, maxAge: ACCESS_COOKIE_MAX_AGE });
  const refreshCookie = REFRESH_COOKIE_NAMES[tokenCookie] ?? "user-refresh-token";
  if (tokens.refresh) {
    response.cookies.set(refreshCookie, tokens.refresh, { ...COOKIE_OPTS, maxAge: 7 * 24 * 3600 });
  }
}

async function tryRefreshToken(tokenCookie: string): Promise<RefreshedTokens | null> {
  const cookieStore = await cookies();
  const refreshCookieName = REFRESH_COOKIE_NAMES[tokenCookie] ?? "user-refresh-token";
  const refreshToken = cookieStore.get(refreshCookieName)?.value;
  if (!refreshToken) return null;
  const refreshFn = REFRESH_FNS[tokenCookie] ?? refreshUserToken;
  return refreshFn(refreshToken);
}

async function doProxy(
  req: NextRequest,
  backendPath: string,
  tokenCookie: string,
  methodOverride?: string,
): Promise<NextResponse> {
  try {
    const cookieStore = await cookies();
    const initialToken = cookieStore.get(tokenCookie)?.value;

    if (!initialToken || initialToken === "demo-token") {
      return NextResponse.json(
        {
          success: false,
          message: initialToken === "demo-token"
            ? "Demo login cannot access this feature. Please sign in with a real account."
            : "Not authenticated.",
        },
        { status: 401 },
      );
    }

    const method = methodOverride ?? req.method;
    const url = new URL(backendPath, BACKEND);
    req.nextUrl.searchParams.forEach((v, k) => url.searchParams.set(k, v));

    const contentType = req.headers.get("content-type") ?? "";
    let body: BodyInit | undefined;
    let forwardContentType = "";   // set only when we must preserve the original header

    if (!["GET", "HEAD"].includes(method)) {
      if (contentType.includes("multipart/form-data")) {
        // Forward raw bytes so the original boundary is preserved.
        // Re-parsing with req.formData() generates a new boundary which
        // causes backend multer to receive a malformed body (→ 500).
        body = await req.arrayBuffer();
        forwardContentType = contentType;
      } else {
        const text = await req.text();
        if (text) body = text;
      }
    }

    let accessToken = initialToken;
    let refreshedTokens: RefreshedTokens | undefined;

    async function backendFetch() {
      const headers: Record<string, string> = {
        Authorization: `Bearer ${accessToken}`,
      };
      if (forwardContentType) {
        headers["Content-Type"] = forwardContentType;
      } else if (body && typeof body === "string") {
        headers["Content-Type"] = "application/json";
      }
      return fetch(url.toString(), { method, headers, body, cache: "no-store" });
    }

    let res = await backendFetch();

    if (res.status === 401) {
      const refreshed = await tryRefreshToken(tokenCookie);
      if (refreshed) {
        accessToken = refreshed.access;
        refreshedTokens = refreshed;
        res = await backendFetch();
      }
    }

    if (res.status === 204) {
      const empty = new NextResponse(null, { status: 204 });
      if (refreshedTokens) applyTokenCookies(empty, tokenCookie, refreshedTokens);
      return empty;
    }

    const ct = res.headers.get("content-type") ?? "";
    if (ct.includes("text/csv")) {
      const csvRes = new NextResponse(await res.text(), {
        status: res.status,
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": res.headers.get("content-disposition") ?? "",
        },
      });
      if (refreshedTokens) applyTokenCookies(csvRes, tokenCookie, refreshedTokens);
      return csvRes;
    }

    if (ct.includes("application/pdf")) {
      const pdfRes = new NextResponse(await res.arrayBuffer(), {
        status: res.status,
        headers: {
          "Content-Type": "application/pdf",
          "Content-Disposition": res.headers.get("content-disposition") ?? "",
        },
      });
      if (refreshedTokens) applyTokenCookies(pdfRes, tokenCookie, refreshedTokens);
      return pdfRes;
    }

    const data = await res.json().catch(() => ({}));
    const response = NextResponse.json(data, { status: res.status });
    if (refreshedTokens) applyTokenCookies(response, tokenCookie, refreshedTokens);
    return response;
  } catch {
    return NextResponse.json(
      { error: { code: "PROXY_ERROR", message: "Backend unavailable" } },
      { status: 503 },
    );
  }
}

export const proxyUser     = (req: NextRequest, path: string, m?: string) => doProxy(req, path, "user-token",     m);
export const proxyEmployer = (req: NextRequest, path: string, m?: string) => doProxy(req, path, "employer-token", m);
export const proxyAdmin    = (req: NextRequest, path: string, m?: string) => doProxy(req, path, "admin-token",    m);
export const proxySA       = (req: NextRequest, path: string, m?: string) => doProxy(req, path, "sa-token",       m);

async function doProxyPublic(
  req: NextRequest,
  backendPath: string,
  methodOverride?: string,
): Promise<NextResponse> {
  try {
    const method = methodOverride ?? req.method;
    const url = new URL(backendPath, BACKEND);
    req.nextUrl.searchParams.forEach((v, k) => url.searchParams.set(k, v));

    const headers: Record<string, string> = {};
    const contentType = req.headers.get("content-type") ?? "";
    let body: BodyInit | undefined;

    if (!["GET", "HEAD"].includes(method)) {
      if (contentType.includes("multipart/form-data")) {
        body = await req.arrayBuffer();
        headers["Content-Type"] = contentType; // preserve boundary
      } else {
        const text = await req.text();
        if (text) {
          body = text;
          headers["Content-Type"] = "application/json";
        }
      }
    }

    const res = await fetch(url.toString(), { method, headers, body, cache: "no-store" });
    if (res.status === 204) return new NextResponse(null, { status: 204 });
    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
  } catch {
    return NextResponse.json(
      { error: { code: "PROXY_ERROR", message: "Backend unavailable" } },
      { status: 503 },
    );
  }
}

export const proxyPublic = (req: NextRequest, path: string, m?: string) => doProxyPublic(req, path, m);
