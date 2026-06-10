import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { proxySA } from "@/lib/proxy";

const MOCK = {
  items: [
    { timestamp: "2026-06-10T10:00:00Z", relative_time: "2 min ago",  actor: "Sonam Jaiswal", action: "resolved dispute for",  target: "Contract #C-1092", type: "dispute",  severity: "success" },
    { timestamp: "2026-06-10T09:45:00Z", relative_time: "17 min ago", actor: "Sonam Jaiswal", action: "released escrow for",    target: "Contract #C-1087", type: "payment",  severity: "success" },
    { timestamp: "2026-06-10T09:30:00Z", relative_time: "32 min ago", actor: "Sonam Jaiswal", action: "suspended user",         target: "user@example.com", type: "user",     severity: "warning" },
    { timestamp: "2026-06-10T09:10:00Z", relative_time: "52 min ago", actor: "System",         action: "flagged payment from",  target: "Employer #E-221",  type: "payment",  severity: "warning" },
    { timestamp: "2026-06-10T08:50:00Z", relative_time: "1 hr ago",   actor: "Sonam Jaiswal", action: "updated settings for",  target: "Feature: Escrow",  type: "settings", severity: "info"    },
    { timestamp: "2026-06-10T08:20:00Z", relative_time: "2 hrs ago",  actor: "Sonam Jaiswal", action: "created admin account", target: "admin@winkgetjob.com", type: "admin", severity: "info"  },
    { timestamp: "2026-06-10T07:55:00Z", relative_time: "2 hrs ago",  actor: "System",         action: "auto-escalated dispute", target: "Contract #C-1079", type: "dispute", severity: "danger" },
  ],
};

export async function GET(req: NextRequest) {
  const store = await cookies();
  if (store.get("sa-token")?.value === "mock-sa-token-local-dev") {
    return NextResponse.json(MOCK);
  }
  return proxySA(req, "/api/super-admin/dashboard/activity");
}
