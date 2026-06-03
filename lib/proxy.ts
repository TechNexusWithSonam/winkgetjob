import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";

async function doProxy(
  req: NextRequest,
  backendPath: string,
  tokenCookie: string,
  methodOverride?: string,
): Promise<NextResponse> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(tokenCookie)?.value;

    // Auth guard — block unauthenticated requests before hitting the backend
    if (!token) {
      return NextResponse.json(
        { error: { code: "UNAUTHORIZED", message: "Not authenticated." } },
        { status: 401 },
      );
    }

    const method = methodOverride ?? req.method;
    const url = new URL(backendPath, BACKEND);
    req.nextUrl.searchParams.forEach((v, k) => url.searchParams.set(k, v));

    const headers: Record<string, string> = {
      Authorization: `Bearer ${token}`,
    };

    const contentType = req.headers.get("content-type") ?? "";
    let body: BodyInit | undefined;

    if (!["GET", "HEAD"].includes(method)) {
      if (contentType.includes("multipart/form-data")) {
        // Stream multipart as-is; fetch sets Content-Type with boundary
        const fd = await req.formData();
        body = fd as FormData;
      } else {
        const text = await req.text();
        if (text) {
          body = text;
          headers["Content-Type"] = "application/json";
        }
      }
    }

    const res = await fetch(url.toString(), { method, headers, body });

    if (res.status === 204) return new NextResponse(null, { status: 204 });

    const ct = res.headers.get("content-type") ?? "";
    if (ct.includes("text/csv")) {
      return new NextResponse(await res.text(), {
        status: res.status,
        headers: {
          "Content-Type": "text/csv",
          "Content-Disposition": res.headers.get("content-disposition") ?? "",
        },
      });
    }

    const data = await res.json().catch(() => ({}));
    return NextResponse.json(data, { status: res.status });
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
        const fd = await req.formData();
        body = fd as FormData;
      } else {
        const text = await req.text();
        if (text) {
          body = text;
          headers["Content-Type"] = "application/json";
        }
      }
    }

    const res = await fetch(url.toString(), { method, headers, body });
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
