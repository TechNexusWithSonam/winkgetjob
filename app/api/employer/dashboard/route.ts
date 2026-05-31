import { NextResponse } from "next/server";
import { employerJobs } from "@/lib/employer/data";

export async function GET() {
  const activeJobs = employerJobs.filter((j) => j.status === "Active").length;

  const stats = [
    { label: "Active Jobs", value: String(activeJobs), change: "", up: null, accentColor: "#22c55e", iconColor: "text-green-600", iconBg: "bg-green-100", iconD: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
    { label: "Total Hires", value: "0", change: "All time", up: null, accentColor: "#3b82f6", iconColor: "text-blue-600", iconBg: "bg-blue-100", iconD: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
    { label: "Pending Applications", value: "0", change: "", up: null, accentColor: "#f59e0b", iconColor: "text-amber-600", iconBg: "bg-amber-100", iconD: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
    { label: "Escrow Balance", value: "₹0", change: "0 active holds", up: null, accentColor: "#8b5cf6", iconColor: "text-violet-600", iconBg: "bg-violet-100", iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
  ];

  return NextResponse.json({
    stats,
    recentActivity: [],
    navBadges: { myJobs: activeJobs, proposals: 0, applications: 0, messages: 0, reviews: 0 },
  });
}
