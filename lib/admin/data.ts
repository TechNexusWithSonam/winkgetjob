// In-memory data store for the Admin panel (not Super Admin).
// Reset on hot-reload in dev; replace with a real DB when backend is ready.

export type AdminUserRole = "Freelancer" | "Employer";
export type AdminUserStatus = "Active" | "Flagged" | "Suspended" | "Pending";
export type DisputeStatus = "Open" | "Under Review" | "Escalated" | "Resolved";
export type TxnStatus = "Pending Verification" | "Verified" | "Flagged" | "Suspicious" | "Processing" | "Completed";
export type TxnType = "Funded" | "Milestone Release" | "Fee" | "Refund";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminUserRole;
  status: AdminUserStatus;
  joined: string;
  lastActive: string;
  jobsOrProposals: number;
  totalSpentOrEarned: number;
  flagReason?: string;
}

export interface AdminDispute {
  id: string;
  contractId: string;
  title: string;
  employer: string;
  freelancer: string;
  amount: number;
  raised: string;
  status: DisputeStatus;
  reason: string;
  adminNotes: string[];
  escalated: boolean;
}

export interface AdminTransaction {
  id: string;
  contractId: string;
  type: TxnType;
  employer: string;
  freelancer: string;
  amount: number;
  date: string;
  status: TxnStatus;
  gateway: string;
  flagNote?: string;
}

export interface SystemService {
  name: string;
  status: "operational" | "degraded" | "down";
  latency: string;
  uptime: string;
}

export interface UserEvent {
  time: string;
  user: string;
  event: string;
  type: string;
}

export interface JobCategory {
  category: string;
  count: number;
  pct: number;
}

// ── Users ─────────────────────────────────────────────────────────────────────

export const adminUsers: AdminUser[] = [
  { id: "USR-1001", name: "Rahul Sharma", email: "rahul@gmail.com", role: "Freelancer", status: "Active", joined: "Jan 2025", lastActive: "Today", jobsOrProposals: 14, totalSpentOrEarned: 285000 },
  { id: "USR-1002", name: "TechVision Pvt Ltd", email: "hr@techvision.in", role: "Employer", status: "Active", joined: "Feb 2025", lastActive: "Today", jobsOrProposals: 8, totalSpentOrEarned: 620000 },
  { id: "USR-1003", name: "Priya Mehta", email: "priya.f@gmail.com", role: "Freelancer", status: "Active", joined: "Mar 2025", lastActive: "Yesterday", jobsOrProposals: 9, totalSpentOrEarned: 142000 },
  { id: "USR-1004", name: "StartupCore", email: "ops@startupcore.io", role: "Employer", status: "Flagged", joined: "Apr 2025", lastActive: "3 days ago", jobsOrProposals: 3, totalSpentOrEarned: 95000, flagReason: "Dispute DIS-306 — delayed payment release" },
  { id: "USR-1005", name: "Sanjay Kapoor", email: "sanjay.dev@gmail.com", role: "Freelancer", status: "Active", joined: "May 2025", lastActive: "Today", jobsOrProposals: 21, totalSpentOrEarned: 412000 },
  { id: "USR-1006", name: "Neha Joshi", email: "neha.design@gmail.com", role: "Freelancer", status: "Active", joined: "Jun 2025", lastActive: "2 days ago", jobsOrProposals: 6, totalSpentOrEarned: 78000 },
  { id: "USR-1007", name: "DataNexus", email: "admin@datanexus.co", role: "Employer", status: "Flagged", joined: "Aug 2025", lastActive: "1 week ago", jobsOrProposals: 1, totalSpentOrEarned: 88000, flagReason: "Dispute DIS-302 — alleged IP violation under legal review" },
  { id: "USR-1008", name: "Vikram Rao", email: "vikram.data@gmail.com", role: "Freelancer", status: "Suspended", joined: "Sep 2025", lastActive: "12 Apr 2026", jobsOrProposals: 4, totalSpentOrEarned: 32000, flagReason: "Multiple employer complaints about missed deliverables" },
  { id: "USR-1009", name: "Ananya Singh", email: "ananya.seo@gmail.com", role: "Freelancer", status: "Active", joined: "Oct 2025", lastActive: "Today", jobsOrProposals: 11, totalSpentOrEarned: 156000 },
  { id: "USR-1010", name: "GrowEasy Ltd", email: "grow@groweasy.in", role: "Employer", status: "Pending", joined: "May 2026", lastActive: "Never", jobsOrProposals: 0, totalSpentOrEarned: 0 },
];

// ── Disputes ──────────────────────────────────────────────────────────────────

export const adminDisputes: AdminDispute[] = [
  { id: "DIS-307", contractId: "EC-1042", title: "E-commerce React App", employer: "TechVision Pvt Ltd", freelancer: "Rahul Sharma", amount: 145000, raised: "5 May 2026", status: "Escalated", reason: "Deliverables not matching agreed specifications. Client claims 3 of 5 modules are incomplete.", adminNotes: ["Contacted both parties on 5 May — awaiting freelancer's response"], escalated: true },
  { id: "DIS-306", contractId: "EC-0991", title: "Backend API Development", employer: "StartupCore", freelancer: "Priya Mehta", amount: 75000, raised: "4 May 2026", status: "Under Review", reason: "Freelancer claims payment not released despite approved milestone completion.", adminNotes: [], escalated: false },
  { id: "DIS-305", contractId: "EC-1010", title: "Logo & Branding Kit", employer: "GrowEasy Ltd", freelancer: "Neha Joshi", amount: 18000, raised: "2 May 2026", status: "Open", reason: "Design submitted but employer has not responded within 5-day review window.", adminNotes: [], escalated: false },
  { id: "DIS-302", contractId: "EC-0940", title: "Data Pipeline Setup", employer: "DataNexus", freelancer: "Vikram Rao", amount: 88000, raised: "22 Apr 2026", status: "Escalated", reason: "Employer alleges IP violation. Legal review requested.", adminNotes: ["Escalated to Super Admin on 25 Apr — legal team notified"], escalated: true },
  { id: "DIS-301", contractId: "EC-0921", title: "WordPress Migration", employer: "RetailHub", freelancer: "Pooja Desai", amount: 35000, raised: "18 Apr 2026", status: "Open", reason: "Site downtime reported post-migration. Employer requesting full refund.", adminNotes: [], escalated: false },
];

// ── Transactions ──────────────────────────────────────────────────────────────

export const adminTransactions: AdminTransaction[] = [
  { id: "TXN-1049", contractId: "EC-1048", type: "Funded", employer: "TechBridge Ltd", freelancer: "—", amount: 180000, date: "7 May 2026, 11:30", status: "Pending Verification", gateway: "Razorpay" },
  { id: "TXN-1048", contractId: "EC-1042", type: "Milestone Release", employer: "TechVision Pvt Ltd", freelancer: "Rahul Sharma", amount: 45000, date: "7 May 2026, 10:15", status: "Pending Verification", gateway: "NEFT" },
  { id: "TXN-1047", contractId: "EC-0998", type: "Funded", employer: "DevHouse Pvt Ltd", freelancer: "—", amount: 95000, date: "6 May 2026, 17:40", status: "Verified", gateway: "UPI" },
  { id: "TXN-1046", contractId: "EC-1011", type: "Funded", employer: "MediaPro", freelancer: "—", amount: 420000, date: "6 May 2026, 14:55", status: "Suspicious", gateway: "Card", flagNote: "Unusually large single transaction from new employer account. Card registered < 24hr ago." },
  { id: "TXN-1045", contractId: "EC-0991", type: "Funded", employer: "StartupCore", freelancer: "—", amount: 75000, date: "6 May 2026, 12:20", status: "Flagged", gateway: "Razorpay", flagNote: "Employer has active dispute DIS-306. Payment on hold pending resolution." },
  { id: "TXN-1044", contractId: "EC-1009", type: "Fee", employer: "Platform", freelancer: "—", amount: 2400, date: "5 May 2026, 09:00", status: "Completed", gateway: "Internal" },
  { id: "TXN-1043", contractId: "EC-0978", type: "Milestone Release", employer: "QuickLaunch", freelancer: "Sanjay Kapoor", amount: 25000, date: "3 May 2026, 16:10", status: "Verified", gateway: "IMPS" },
  { id: "TXN-1042", contractId: "EC-0956", type: "Refund", employer: "RetailHub", freelancer: "Pooja Desai", amount: 35000, date: "29 Apr 2026, 14:30", status: "Completed", gateway: "NEFT" },
  { id: "TXN-1041", contractId: "EC-0940", type: "Funded", employer: "DataNexus", freelancer: "—", amount: 88000, date: "22 Apr 2026, 10:45", status: "Flagged", gateway: "Razorpay", flagNote: "Flagged: account under legal dispute investigation. Funds frozen." },
];

// ── Monitoring data ───────────────────────────────────────────────────────────

export const systemServices: SystemService[] = [
  { name: "API Gateway", status: "operational", latency: "42ms", uptime: "99.97%" },
  { name: "Escrow Engine", status: "operational", latency: "18ms", uptime: "99.99%" },
  { name: "Auth Service", status: "operational", latency: "11ms", uptime: "100%" },
  { name: "Notification Queue", status: "degraded", latency: "340ms", uptime: "98.4%" },
  { name: "File Storage", status: "operational", latency: "62ms", uptime: "99.95%" },
  { name: "Search Index", status: "operational", latency: "28ms", uptime: "99.91%" },
];

export const userEvents: UserEvent[] = [
  { time: "11:42 AM", user: "Riya Kapoor", event: "Registered as Freelancer", type: "register" },
  { time: "11:38 AM", user: "TechBridge Ltd", event: "Posted new job: React Developer", type: "job" },
  { time: "11:30 AM", user: "Arjun Nair", event: "Submitted proposal for job #JB-2041", type: "proposal" },
  { time: "11:15 AM", user: "QuickLaunch", event: "Funded escrow for contract EC-1048", type: "payment" },
  { time: "10:58 AM", user: "Priya Mehta", event: "Account login — new device detected", type: "security" },
  { time: "10:44 AM", user: "Sanjay Kapoor", event: "Milestone marked as complete", type: "milestone" },
  { time: "10:30 AM", user: "DataNexus", event: "Registered as Employer", type: "register" },
  { time: "10:15 AM", user: "Meena Shah", event: "Proposal accepted by StartupCore", type: "proposal" },
  { time: "09:52 AM", user: "DevHouse Pvt Ltd", event: "Posted new job: Node.js + AWS", type: "job" },
  { time: "09:40 AM", user: "Rahul Sharma", event: "Left review for contract EC-0978", type: "review" },
];

export const jobCategories: JobCategory[] = [
  { category: "React / Frontend", count: 312, pct: 85 },
  { category: "Node.js / Backend", count: 214, pct: 58 },
  { category: "Mobile (Flutter/React Native)", count: 178, pct: 48 },
  { category: "Data / ML", count: 134, pct: 36 },
  { category: "Design / UI-UX", count: 98, pct: 27 },
  { category: "DevOps / Cloud", count: 76, pct: 21 },
];

export const registrationTrend = [
  { day: "Mon", freelancers: 42, employers: 18 },
  { day: "Tue", freelancers: 58, employers: 24 },
  { day: "Wed", freelancers: 35, employers: 12 },
  { day: "Thu", freelancers: 71, employers: 31 },
  { day: "Fri", freelancers: 64, employers: 28 },
  { day: "Sat", freelancers: 29, employers: 9 },
  { day: "Sun", freelancers: 47, employers: 19 },
];

// ── Report data ───────────────────────────────────────────────────────────────

export type ReportType = "User Growth" | "Job Activity" | "Dispute Summary" | "Transaction Overview" | "Financial Revenue" | "Moderation Activity" | "Content Flags" | "Escrow Status";

export const reportData: Record<ReportType, { headers: string[]; rows: string[][] }> = {
  "User Growth": {
    headers: ["Week", "Freelancers", "Employers", "Total", "Growth"],
    rows: [
      ["W14 (Apr 1–7)", "218", "89", "307", "+8.2%"],
      ["W15 (Apr 8–14)", "241", "102", "343", "+11.7%"],
      ["W16 (Apr 15–21)", "197", "78", "275", "-19.8%"],
      ["W17 (Apr 22–28)", "263", "115", "378", "+37.5%"],
      ["W18 (Apr 29–May 5)", "312", "131", "443", "+17.2%"],
    ],
  },
  "Job Activity": {
    headers: ["Category", "Posted", "Applications", "Filled", "Fill Rate"],
    rows: [
      ["React / Frontend", "89", "1,204", "71", "79.8%"],
      ["Node.js / Backend", "67", "943", "54", "80.6%"],
      ["Mobile Dev", "45", "612", "38", "84.4%"],
      ["Data / ML", "34", "287", "21", "61.8%"],
      ["Design / UI-UX", "29", "534", "26", "89.7%"],
    ],
  },
  "Dispute Summary": {
    headers: ["Month", "Opened", "Resolved", "Escalated", "Avg Days"],
    rows: [
      ["January 2026", "12", "10", "2", "3.4"],
      ["February 2026", "9", "9", "0", "2.8"],
      ["March 2026", "15", "11", "4", "5.1"],
      ["April 2026", "11", "8", "3", "4.7"],
      ["May 2026 (partial)", "7", "2", "2", "—"],
    ],
  },
  "Transaction Overview": {
    headers: ["Month", "Funded (₹)", "Released (₹)", "Refunded (₹)", "Net"],
    rows: [
      ["January 2026", "₹82,40,000", "₹68,20,000", "₹4,80,000", "₹77,60,000"],
      ["February 2026", "₹91,10,000", "₹79,50,000", "₹2,20,000", "₹88,90,000"],
      ["March 2026", "₹1,04,80,000", "₹95,10,000", "₹6,40,000", "₹98,40,000"],
      ["April 2026", "₹1,12,60,000", "₹1,03,40,000", "₹5,80,000", "₹1,06,80,000"],
    ],
  },
  "Financial Revenue": {
    headers: ["Month", "Fee Revenue (₹)", "Starter Subs", "Pro Subs", "Enterprise"],
    rows: [
      ["January 2026", "₹2,06,000", "1,240", "318", "12"],
      ["February 2026", "₹2,27,750", "1,290", "341", "14"],
      ["March 2026", "₹2,62,000", "1,360", "378", "17"],
      ["April 2026", "₹2,81,500", "1,420", "401", "19"],
    ],
  },
  "Escrow Status": {
    headers: ["Status", "Contracts", "Amount (₹)", "Avg Age", "Action Required"],
    rows: [
      ["Held", "34", "₹1,84,20,000", "12 days", "None"],
      ["Pending Release", "8", "₹28,40,000", "5 days", "Verification"],
      ["On Hold", "3", "₹2,38,000", "22 days", "Dispute review"],
      ["Disputed", "2", "₹5,44,000", "18 days", "Super Admin"],
    ],
  },
  "Moderation Activity": {
    headers: ["Admin", "Role", "Disputes Handled", "Flags Raised", "Notes Added"],
    rows: [
      ["Priya Mehta", "Admin", "8", "5", "23"],
      ["Karan Kapoor", "Moderator", "12", "9", "41"],
      ["Rohan Verma", "Finance", "0", "3", "7"],
    ],
  },
  "Content Flags": {
    headers: ["Flag Type", "Count", "Resolved", "Pending", "Escalated"],
    rows: [
      ["Suspicious Job Listing", "14", "11", "2", "1"],
      ["Fake Profile", "8", "6", "1", "1"],
      ["Spam Proposal", "22", "22", "0", "0"],
      ["Inappropriate Content", "5", "3", "2", "0"],
    ],
  },
};

// ── Recent activity (for dashboard) ──────────────────────────────────────────

export const recentActivity = [
  { time: "2h ago", action: "Verified payment transaction", contract: "EC-1039", type: "payment", permission: "payments.verify" },
  { time: "3h ago", action: "Flagged suspicious transaction", contract: "TXN-1044", type: "flag", permission: "payments.flag" },
  { time: "5h ago", action: "Added note to dispute", contract: "DIS-306", type: "dispute", permission: "disputes.manage" },
  { time: "Yesterday", action: "Flagged user account", contract: "USR-8821", type: "user", permission: "users.flag" },
  { time: "Yesterday", action: "Generated weekly report", contract: "RPT-042", type: "report", permission: "reports.generate" },
];
