import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

const BACKEND = process.env.BACKEND_URL ?? "http://localhost:5000";

async function buildRequest(
  req: NextRequest,
  backendPath: string,
  tokenCookie: string,
  methodOverride?: string,
): Promise<{ url: string; init: RequestInit }> {
  const method = methodOverride ?? req.method;
  const url = new URL(backendPath, BACKEND);
  req.nextUrl.searchParams.forEach((v, k) => url.searchParams.set(k, v));

  const cookieStore = await cookies();
  const token = cookieStore.get(tokenCookie)?.value;
  const headers: Record<string, string> = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;

  const contentType = req.headers.get("content-type") ?? "";
  let body: BodyInit | undefined;

  if (!["GET", "HEAD"].includes(method)) {
    if (contentType.includes("multipart/form-data")) {
      const fd = await req.formData();
      body = fd as FormData;
      // Don't set Content-Type — fetch sets it with boundary automatically
    } else {
      const text = await req.text();
      if (text) {
        body = text;
        headers["Content-Type"] = "application/json";
      }
    }
  }

  return { url: url.toString(), init: { method, headers, body } };
}

async function doProxy(
  req: NextRequest,
  backendPath: string,
  tokenCookie: string,
  methodOverride?: string,
): Promise<NextResponse> {
  try {
    const { url, init } = await buildRequest(req, backendPath, tokenCookie, methodOverride);
    const res = await fetch(url, init);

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
