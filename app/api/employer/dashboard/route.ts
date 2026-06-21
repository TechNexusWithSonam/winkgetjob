import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/dashboard");
  if (backendRes.status === 200) return backendRes;

  return NextResponse.json({
    stats: [
      { label: "Active Jobs", value: "4", change: "+1 this week", up: true, accentColor: "#16a34a", iconColor: "text-green-600", iconBg: "bg-green-50", iconD: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
      { label: "Total Applications", value: "27", change: "+5 new today", up: true, accentColor: "#2563eb", iconColor: "text-blue-600", iconBg: "bg-blue-50", iconD: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
      { label: "Freelancers Hired", value: "12", change: "All time", up: null, accentColor: "#7c3aed", iconColor: "text-violet-600", iconBg: "bg-violet-50", iconD: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
      { label: "Escrow Balance", value: "₹1,50,000", change: "Across 3 contracts", up: null, accentColor: "#0891b2", iconColor: "text-cyan-600", iconBg: "bg-cyan-50", iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
    ],
    navBadges: { myJobs: 4, proposals: 7, applications: 5, messages: 2, reviews: 0 },
    recentJobPosts: [
      { id: "j-001", title: "React Developer for SaaS Dashboard", postedAt: "18 Jun 2026", applications: 14, status: "Active", budget: "₹80,000–₹1,20,000" },
      { id: "j-002", title: "Node.js Backend Engineer", postedAt: "15 Jun 2026", applications: 8, status: "Active", budget: "₹1,50,000/mo" },
      { id: "j-003", title: "UI/UX Designer (Figma)", postedAt: "10 Jun 2026", applications: 5, status: "Paused", budget: "₹60,000–₹80,000" },
      { id: "j-004", title: "DevOps & AWS Infrastructure", postedAt: "05 Jun 2026", applications: 0, status: "Closed", budget: "₹2,00,000/mo" },
    ],
    applications: [
      { id: "a-001", name: "Arjun Mehta", role: "Full Stack Developer", initials: "AM", avatarColor: "bg-gradient-to-br from-blue-500 to-indigo-600", rating: 4.8, proposed: "₹95,000", jobTitle: "React Developer for SaaS Dashboard", experience: "Senior", excerpt: "I have 5+ years of React experience and have built similar SaaS dashboards. I am confident I can deliver within timeline.", submittedAt: "19 Jun 2026", status: "Pending" },
      { id: "a-002", name: "Priya Nair", role: "UI/UX & Frontend Developer", initials: "PN", avatarColor: "bg-gradient-to-br from-pink-500 to-rose-600", rating: 4.9, proposed: "₹1,10,000", jobTitle: "React Developer for SaaS Dashboard", experience: "Senior", excerpt: "Specialise in high-performance dashboards. My portfolio includes 3 similar SaaS projects. Let us discuss.", submittedAt: "19 Jun 2026", status: "Shortlisted" },
      { id: "a-003", name: "Karan Verma", role: "React & Node.js Developer", initials: "KV", avatarColor: "bg-gradient-to-br from-emerald-500 to-teal-600", rating: 4.7, proposed: "₹88,000", jobTitle: "React Developer for SaaS Dashboard", experience: "Mid", excerpt: "10+ dashboard projects for fintech and SaaS. My bid is competitive and I can start immediately.", submittedAt: "18 Jun 2026", status: "Pending" },
      { id: "a-004", name: "Sneha Iyer", role: "Senior Frontend Engineer", initials: "SI", avatarColor: "bg-gradient-to-br from-violet-500 to-purple-600", rating: 5.0, proposed: "₹1,80,000/mo", jobTitle: "Node.js Backend Engineer", experience: "Senior", excerpt: "5 years of API integration. Built payment reconciliation handling 50k daily transactions with 99.99% uptime.", submittedAt: "17 Jun 2026", status: "Accepted" },
    ],
    ongoingJobs: [
      { id: "c-001", jobTitle: "React Dashboard Development", freelancer: { name: "Arjun Mehta", initials: "AM", color: "bg-gradient-to-br from-blue-500 to-indigo-600" }, progress: 65, totalAmount: 95000, releasedAmount: 25000, status: "Held", dueDate: "15 Jul 2026" },
      { id: "c-002", jobTitle: "Node.js API Integration", freelancer: { name: "Sneha Iyer", initials: "SI", color: "bg-gradient-to-br from-violet-500 to-purple-600" }, progress: 90, totalAmount: 180000, releasedAmount: 150000, status: "Pending Release", dueDate: "30 Jun 2026" },
    ],
    escrowSummary: { total: 150000 },
    recentActivity: [
      { type: "application", text: "Arjun Mehta applied to React Developer job", time: "2h ago", color: "bg-blue-500" },
      { type: "message", text: "New message from Priya Nair", time: "4h ago", color: "bg-slate-500" },
      { type: "payment", text: "Milestone payment released — ₹25,000", time: "Yesterday", color: "bg-green-500" },
      { type: "application", text: "5 new applications on Node.js job", time: "Yesterday", color: "bg-blue-500" },
    ],
  });
}
