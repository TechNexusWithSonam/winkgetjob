import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { proxySA } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  const store = await cookies();
  if (store.get("sa-token")?.value === "mock-sa-token-local-dev") {
    return NextResponse.json({
      id: "sa-001",
      name: "Sonam Jaiswal",
      email: "superadmin@winkgetjob.com",
      role: "Super Admin",
      permissions: ["*"],
    });
  }
  return proxySA(req, "/api/super-admin/auth/me");
}
