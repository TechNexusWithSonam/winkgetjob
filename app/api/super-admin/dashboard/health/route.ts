import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { proxySA } from "@/lib/proxy";

const MOCK = {
  services: [
    { name: "API Server",       status: "operational", latency_ms: 42  },
    { name: "Database",         status: "operational", latency_ms: 8   },
    { name: "Auth Service",     status: "operational", latency_ms: 15  },
    { name: "Payment Gateway",  status: "operational", latency_ms: 120 },
    { name: "Storage",          status: "operational", latency_ms: 35  },
  ],
};

export async function GET(req: NextRequest) {
  const store = await cookies();
  if (store.get("sa-token")?.value === "mock-sa-token-local-dev") {
    return NextResponse.json(MOCK);
  }
  return proxySA(req, "/api/super-admin/dashboard/health");
}
