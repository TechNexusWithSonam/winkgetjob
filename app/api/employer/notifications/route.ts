import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

const MOCK_NOTIFS = [
  { id: "n-001", title: "New Application Received", body: "Arjun Mehta applied to React Developer for SaaS Dashboard", type: "application", isRead: false, time: "2 hours ago" },
  { id: "n-002", title: "Message from Priya Nair", body: "Hi, I have some questions about the React dashboard project scope.", type: "info", isRead: false, time: "4 hours ago" },
  { id: "n-003", title: "Milestone Payment Released", body: "₹25,000 released to Arjun Mehta for Milestone 2 completion", type: "success", isRead: false, time: "Yesterday, 3:15 PM" },
  { id: "n-004", title: "Deadline Reminder", body: "Node.js API Integration project is due in 9 days (30 Jun 2026)", type: "warning", isRead: true, time: "Yesterday, 9:00 AM" },
  { id: "n-005", title: "5 New Applications", body: "5 freelancers applied to Node.js Backend Engineer role", type: "application", isRead: true, time: "20 Jun 2026" },
];

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/notifications");
  if (backendRes.status === 200) return backendRes;
  return NextResponse.json({ data: MOCK_NOTIFS, unreadCount: MOCK_NOTIFS.filter((n) => !n.isRead).length });
}

export async function PATCH(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/notifications/read-all");
  if (backendRes.status === 200 || backendRes.status === 204) return backendRes;
  return NextResponse.json({ success: true });
}
