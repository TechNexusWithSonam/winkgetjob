import { adminUsers, adminDisputes, adminTransactions, recentActivity } from "@/lib/admin/data";

export async function GET() {
  const totalUsers = adminUsers.length;
  const activeJobs = 1847;
  const escrowHeld = "₹4.2 Cr";
  const openDisputes = adminDisputes.filter((d) => d.status !== "Resolved").length;
  const escalated = adminDisputes.filter((d) => d.escalated).length;
  const pendingVerification = adminTransactions.filter((t) => t.status === "Pending Verification").length;
  const flaggedTxns = adminTransactions.filter((t) => t.status === "Flagged" || t.status === "Suspicious").length;

  const stats = [
    { label: "Total Users", value: totalUsers.toLocaleString("en-IN"), change: "+312", up: true, permission: "monitoring", iconD: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
    { label: "Active Jobs", value: activeJobs.toLocaleString("en-IN"), change: "+89", up: true, permission: "monitoring", iconD: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
    { label: "Escrow Held", value: escrowHeld, change: "+₹18L", up: true, permission: "payments.view", iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
    { label: "Open Disputes", value: openDisputes.toString(), change: `${escalated} escalated`, up: false, permission: "disputes.view", iconD: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" },
    { label: "Pending Verification", value: pendingVerification.toString(), change: `${flaggedTxns} flagged`, up: false, permission: "payments.verify", iconD: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 4h4m-4 4h4" },
    { label: "Platform Revenue", value: "₹8.4L", change: "+12% MoM", up: true, permission: "payments.view", iconD: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  ];

  return Response.json({ stats, activity: recentActivity });
}
