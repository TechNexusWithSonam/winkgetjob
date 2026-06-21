import { NextRequest, NextResponse } from "next/server";
import { proxyUser } from "@/lib/proxy";

const MOCK_JOBS = [
  {
    id: "wt-001",
    title: "React SaaS Dashboard Development",
    clientName: "TechVision Pvt. Ltd.",
    clientInitials: "TV",
    clientColor: "from-blue-500 to-indigo-600",
    budgetType: "Hourly",
    status: "In Progress",
    startDate: "01 Jun 2026",
    deadline: "2026-07-15",
    budget: "₹95,000",
    progress: 65,
    hoursLogged: 52,
    hoursTotal: 80,
    daysLeft: 24,
    isOverdue: false,
    category: "Web Development",
    urgency: "medium",
    milestones: [
      { id: "m1", title: "Project Setup & Auth", due: "05 Jun 2026", done: true, current: false },
      { id: "m2", title: "Dashboard Layout & Nav", due: "15 Jun 2026", done: true, current: false },
      { id: "m3", title: "Charts & Data Tables", due: "28 Jun 2026", done: false, current: true },
      { id: "m4", title: "API Integration", due: "10 Jul 2026", done: false, current: false },
      { id: "m5", title: "Testing & Delivery", due: "15 Jul 2026", done: false, current: false },
    ],
  },
  {
    id: "wt-002",
    title: "Node.js Payment Gateway Integration",
    clientName: "FinEdge Technologies",
    clientInitials: "FE",
    clientColor: "from-emerald-500 to-teal-600",
    budgetType: "Fixed",
    status: "Under Review",
    startDate: "10 Jun 2026",
    deadline: "2026-06-30",
    budget: "₹1,20,000",
    progress: 90,
    hoursLogged: 36,
    hoursTotal: 40,
    daysLeft: 9,
    isOverdue: false,
    category: "Backend Development",
    urgency: "high",
    milestones: [
      { id: "m1", title: "API Design & Auth", due: "13 Jun 2026", done: true, current: false },
      { id: "m2", title: "Razorpay Integration", due: "18 Jun 2026", done: true, current: false },
      { id: "m3", title: "Webhook Handlers", due: "22 Jun 2026", done: true, current: false },
      { id: "m4", title: "Testing & Review", due: "30 Jun 2026", done: false, current: true },
    ],
  },
  {
    id: "wt-003",
    title: "Mobile App UI/UX Redesign",
    clientName: "AppNova Solutions",
    clientInitials: "AN",
    clientColor: "from-violet-500 to-purple-600",
    budgetType: "Monthly",
    status: "Overdue",
    startDate: "01 May 2026",
    deadline: "2026-06-10",
    budget: "₹60,000",
    progress: 40,
    hoursLogged: 28,
    hoursTotal: 70,
    daysLeft: -11,
    isOverdue: true,
    category: "UI/UX Design",
    urgency: "high",
    milestones: [
      { id: "m1", title: "User Research", due: "10 May 2026", done: true, current: false },
      { id: "m2", title: "Wireframes", due: "20 May 2026", done: true, current: false },
      { id: "m3", title: "High-Fi Mockups", due: "05 Jun 2026", done: false, current: true },
      { id: "m4", title: "Design System & Handoff", due: "10 Jun 2026", done: false, current: false },
    ],
  },
];

const MOCK_NOTIFICATIONS = [
  { id: "n1", message: "TechVision approved your milestone: Dashboard Layout & Nav", type: "success", isRead: false, createdAt: "2026-06-18T09:30:00Z" },
  { id: "n2", message: "Deadline reminder: Node.js Payment project due in 9 days", type: "warning", isRead: false, createdAt: "2026-06-20T08:00:00Z" },
  { id: "n3", message: "AppNova Solutions sent you a message", type: "info", isRead: true, createdAt: "2026-06-19T15:45:00Z" },
  { id: "n4", message: "Mobile App Redesign is overdue — request extension if needed", type: "warning", isRead: false, createdAt: "2026-06-21T07:00:00Z" },
];

export async function GET(req: NextRequest) {
  const backendRes = await proxyUser(req, "/api/user/work-tracking");
  if (backendRes.status === 200) return backendRes;

  const stats = {
    activeJobs: MOCK_JOBS.length,
    overdueJobs: MOCK_JOBS.filter((j) => j.isOverdue).length,
    totalHoursLogged: MOCK_JOBS.reduce((s, j) => s + j.hoursLogged, 0),
    avgProgress: Math.round(MOCK_JOBS.reduce((s, j) => s + j.progress, 0) / MOCK_JOBS.length),
  };
  return NextResponse.json({ jobs: MOCK_JOBS, notifications: MOCK_NOTIFICATIONS, stats });
}
