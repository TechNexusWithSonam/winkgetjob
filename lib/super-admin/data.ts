// In-memory mock data store — mutated by API route handlers.
// Reset on hot-reload in dev; replace with a real DB when backend is ready.

export type AdminRole = "Super Admin" | "Admin" | "Moderator" | "Finance";
export type AdminStatus = "Active" | "Inactive" | "Suspended";
export type UserType = "Job Seeker" | "Employer";
export type UserStatus = "Active" | "Suspended" | "Pending";
export type DisputeStatus = "Open" | "Under Review" | "Escalated" | "Resolved";
export type Resolution = "Release to Freelancer" | "Refund to Employer" | "Split Payment";
export type EscrowStatus = "Held" | "Pending Release" | "Released" | "On Hold" | "Disputed" | "Refunded";
export type TxnType = "Funded" | "Released" | "Refunded" | "Fee" | "Hold";
export type AuditCategory = "Admin" | "Payment" | "Dispute" | "Settings" | "User" | "System";
export type AuditSeverity = "Info" | "Warning" | "Critical";

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: AdminStatus;
  last_login: string;
  actions_count: number;
  created_at: string;
  permissions: string[];
}

export interface PlatformUser {
  id: string;
  name: string;
  email: string;
  type: UserType;
  status: UserStatus;
  location: string;
  jobs_or_hires: number;
  total_earnings_inr: number;
  joined_at: string;
  last_active_at: string;
}

export interface Dispute {
  id: string;
  contract_title: string;
  contract_id: string;
  employer_name: string;
  employer_id: string;
  freelancer_name: string;
  freelancer_id: string;
  amount_inr: number;
  raised_at: string;
  status: DisputeStatus;
  reason: string;
  is_escalated: boolean;
  timeline: { label: string; completed: boolean; date: string | null }[];
  resolution: Resolution | null;
  resolved_by: string | null;
  resolved_at: string | null;
}

export interface EscrowContract {
  id: string;
  contract_id: string;
  title: string;
  employer_name: string;
  freelancer_name: string;
  total_amount_inr: number;
  released_amount_inr: number;
  status: EscrowStatus;
  progress_percent: number;
  last_activity_at: string;
  is_flagged: boolean;
}

export interface Transaction {
  id: string;
  type: TxnType;
  contract_id: string;
  party_name: string;
  amount_inr: number;
  created_at: string;
  actioned_by: string | null;
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  actor_name: string;
  actor_role: string;
  actor_id: string;
  action: string;
  target: string;
  category: AuditCategory;
  severity: AuditSeverity;
  ip_address: string;
  detail: string | null;
}

export interface Settings {
  general: {
    site_name: string;
    support_email: string;
    platform_fee_percent: number;
    max_escrow_limit_inr: number;
    maintenance_mode: boolean;
    registration_open: boolean;
  };
  features: { id: string; label: string; enabled: boolean }[];
  security: {
    enforce_2fa: boolean;
    session_timeout_minutes: number;
    max_login_attempts: number;
    audit_retention_days: number;
    ip_whitelist: string[];
  };
  integrations: { id: string; label: string; enabled: boolean }[];
}

// ── Admins ────────────────────────────────────────────────────────────────────

export const admins: Admin[] = [
  { id: "ADM-001", name: "Sonam Jaiswal", email: "sonam@winkgetjob.com", role: "Super Admin", status: "Active", last_login: "2026-05-20T11:42:00Z", actions_count: 1204, created_at: "2025-01-01T00:00:00Z", permissions: ["all"] },
  { id: "ADM-002", name: "Priya Mehta", email: "priya.admin@winkgetjob.com", role: "Admin", status: "Active", last_login: "2026-05-20T09:17:00Z", actions_count: 347, created_at: "2025-03-01T00:00:00Z", permissions: ["users", "disputes", "payments"] },
  { id: "ADM-003", name: "Karan Kapoor", email: "karan.mod@winkgetjob.com", role: "Moderator", status: "Active", last_login: "2026-05-19T16:30:00Z", actions_count: 189, created_at: "2025-06-01T00:00:00Z", permissions: ["disputes", "users:read"] },
  { id: "ADM-004", name: "Rohan Verma", email: "rohan.finance@winkgetjob.com", role: "Finance", status: "Active", last_login: "2026-05-07T08:00:00Z", actions_count: 412, created_at: "2025-02-01T00:00:00Z", permissions: ["payments", "escrow", "reports"] },
  { id: "ADM-005", name: "Anu Sharma", email: "anu@oldteam.com", role: "Moderator", status: "Suspended", last_login: "2026-04-12T00:00:00Z", actions_count: 56, created_at: "2025-09-01T00:00:00Z", permissions: ["disputes"] },
];

// ── Role permissions ──────────────────────────────────────────────────────────

export const rolePermissions: Record<AdminRole, string[]> = {
  "Super Admin": ["All platform access", "Admin management", "System settings", "Payments", "Disputes", "Audit logs"],
  "Admin": ["User management", "Dispute resolution", "Payment oversight", "Reports"],
  "Moderator": ["Dispute management", "User reports", "Content moderation"],
  "Finance": ["Escrow management", "Payment release/hold", "Financial reports"],
};

// ── Platform users ────────────────────────────────────────────────────────────

export const platformUsers: PlatformUser[] = [
  { id: "USR-001", name: "Rahul Sharma", email: "rahul.sharma@gmail.com", type: "Job Seeker", status: "Active", location: "Bangalore, IN", jobs_or_hires: 14, total_earnings_inr: 324000, joined_at: "2025-01-01T00:00:00Z", last_active_at: "2026-05-20T09:00:00Z" },
  { id: "USR-002", name: "TechVision Pvt Ltd", email: "hr@techvision.com", type: "Employer", status: "Active", location: "Mumbai, IN", jobs_or_hires: 8, total_earnings_inr: 1850000, joined_at: "2025-02-01T00:00:00Z", last_active_at: "2026-05-20T09:00:00Z" },
  { id: "USR-003", name: "Ananya Kapoor", email: "ananya.k@outlook.com", type: "Job Seeker", status: "Active", location: "Delhi, IN", jobs_or_hires: 7, total_earnings_inr: 182000, joined_at: "2025-03-01T00:00:00Z", last_active_at: "2026-05-19T09:00:00Z" },
  { id: "USR-004", name: "InnovateTech Solutions", email: "talent@innovatetech.in", type: "Employer", status: "Active", location: "Hyderabad, IN", jobs_or_hires: 5, total_earnings_inr: 920000, joined_at: "2025-03-01T00:00:00Z", last_active_at: "2026-05-18T09:00:00Z" },
  { id: "USR-005", name: "Vikram Nair", email: "vikram.nair@proton.me", type: "Job Seeker", status: "Active", location: "Pune, IN", jobs_or_hires: 21, total_earnings_inr: 560000, joined_at: "2025-04-01T00:00:00Z", last_active_at: "2026-05-20T09:00:00Z" },
  { id: "USR-006", name: "GrowthLabs Inc", email: "ops@growthlabs.io", type: "Employer", status: "Suspended", location: "Chennai, IN", jobs_or_hires: 2, total_earnings_inr: 110000, joined_at: "2025-05-01T00:00:00Z", last_active_at: "2026-04-12T09:00:00Z" },
  { id: "USR-007", name: "Preethi Iyer", email: "preethi.iyer@gmail.com", type: "Job Seeker", status: "Active", location: "Coimbatore, IN", jobs_or_hires: 9, total_earnings_inr: 214000, joined_at: "2025-06-01T00:00:00Z", last_active_at: "2026-05-20T09:00:00Z" },
  { id: "USR-008", name: "BuildRight Co.", email: "hiring@buildright.co", type: "Employer", status: "Active", location: "Kolkata, IN", jobs_or_hires: 11, total_earnings_inr: 2200000, joined_at: "2025-07-01T00:00:00Z", last_active_at: "2026-05-19T09:00:00Z" },
  { id: "USR-009", name: "Arjun Menon", email: "arjun.m@freelance.dev", type: "Job Seeker", status: "Pending", location: "Kochi, IN", jobs_or_hires: 0, total_earnings_inr: 0, joined_at: "2025-10-01T00:00:00Z", last_active_at: "2026-05-17T09:00:00Z" },
  { id: "USR-010", name: "SparkUI Studio", email: "hello@sparkui.design", type: "Employer", status: "Active", location: "Jaipur, IN", jobs_or_hires: 4, total_earnings_inr: 640000, joined_at: "2025-11-01T00:00:00Z", last_active_at: "2026-05-20T09:00:00Z" },
  { id: "USR-011", name: "Neha Rastogi", email: "neha.rastogi@yahoo.in", type: "Job Seeker", status: "Suspended", location: "Lucknow, IN", jobs_or_hires: 3, total_earnings_inr: 58000, joined_at: "2025-12-01T00:00:00Z", last_active_at: "2026-03-01T09:00:00Z" },
  { id: "USR-012", name: "DataCore Analytics", email: "recruit@datacore.ai", type: "Employer", status: "Active", location: "Noida, IN", jobs_or_hires: 6, total_earnings_inr: 1420000, joined_at: "2026-01-01T00:00:00Z", last_active_at: "2026-05-19T09:00:00Z" },
];

// ── Disputes ──────────────────────────────────────────────────────────────────

export const disputes: Dispute[] = [
  {
    id: "DIS-307", contract_title: "E-commerce React App", contract_id: "EC-1042",
    employer_name: "TechVision Pvt Ltd", employer_id: "USR-002",
    freelancer_name: "Rahul Sharma", freelancer_id: "USR-001",
    amount_inr: 145000, raised_at: "2026-05-05T00:00:00Z", status: "Escalated",
    reason: "Deliverables not matching agreed specifications. Client claims 3 of 5 modules are incomplete.",
    is_escalated: true,
    timeline: [
      { label: "Dispute raised", completed: true, date: "2026-05-05" },
      { label: "Mediation initiated (24hr window)", completed: true, date: "2026-05-06" },
      { label: "Resolution proposed", completed: false, date: null },
      { label: "Funds disbursed", completed: false, date: null },
    ],
    resolution: null, resolved_by: null, resolved_at: null,
  },
  {
    id: "DIS-306", contract_title: "Backend API Development", contract_id: "EC-0991",
    employer_name: "StartupCore", employer_id: "USR-004",
    freelancer_name: "Priya Mehta", freelancer_id: "USR-003",
    amount_inr: 75000, raised_at: "2026-05-04T00:00:00Z", status: "Under Review",
    reason: "Freelancer claims payment not released despite approved milestone completion.",
    is_escalated: false,
    timeline: [
      { label: "Dispute raised", completed: true, date: "2026-05-04" },
      { label: "Mediation initiated (24hr window)", completed: true, date: "2026-05-05" },
      { label: "Resolution proposed", completed: false, date: null },
      { label: "Funds disbursed", completed: false, date: null },
    ],
    resolution: null, resolved_by: null, resolved_at: null,
  },
  {
    id: "DIS-305", contract_title: "Logo & Branding Kit", contract_id: "EC-1010",
    employer_name: "GrowEasy Ltd", employer_id: "USR-006",
    freelancer_name: "Neha Joshi", freelancer_id: "USR-007",
    amount_inr: 18000, raised_at: "2026-05-02T00:00:00Z", status: "Open",
    reason: "Design submitted but employer has not responded within 5-day review window.",
    is_escalated: false,
    timeline: [
      { label: "Dispute raised", completed: true, date: "2026-05-02" },
      { label: "Mediation initiated (24hr window)", completed: false, date: null },
      { label: "Resolution proposed", completed: false, date: null },
      { label: "Funds disbursed", completed: false, date: null },
    ],
    resolution: null, resolved_by: null, resolved_at: null,
  },
  {
    id: "DIS-304", contract_title: "Mobile App MVP", contract_id: "EC-0978",
    employer_name: "QuickLaunch", employer_id: "USR-008",
    freelancer_name: "Sanjay Kapoor", freelancer_id: "USR-005",
    amount_inr: 120000, raised_at: "2026-04-28T00:00:00Z", status: "Resolved",
    reason: "Both parties agreed to partial release after milestone review.",
    is_escalated: false,
    timeline: [
      { label: "Dispute raised", completed: true, date: "2026-04-28" },
      { label: "Mediation initiated (24hr window)", completed: true, date: "2026-04-29" },
      { label: "Resolution proposed", completed: true, date: "2026-05-01" },
      { label: "Funds disbursed", completed: true, date: "2026-05-01" },
    ],
    resolution: "Split Payment", resolved_by: "Admin Karan", resolved_at: "2026-05-01T00:00:00Z",
  },
  {
    id: "DIS-303", contract_title: "SEO Audit & Strategy", contract_id: "EC-0956",
    employer_name: "MediaPro", employer_id: "USR-010",
    freelancer_name: "Ananya Singh", freelancer_id: "USR-003",
    amount_inr: 22000, raised_at: "2026-04-25T00:00:00Z", status: "Resolved",
    reason: "Freelancer completed scope, employer was unresponsive. Auto-release triggered.",
    is_escalated: false,
    timeline: [
      { label: "Dispute raised", completed: true, date: "2026-04-25" },
      { label: "Mediation initiated (24hr window)", completed: true, date: "2026-04-26" },
      { label: "Resolution proposed", completed: true, date: "2026-04-29" },
      { label: "Funds disbursed", completed: true, date: "2026-04-29" },
    ],
    resolution: "Release to Freelancer", resolved_by: "System", resolved_at: "2026-04-29T00:00:00Z",
  },
  {
    id: "DIS-302", contract_title: "Data Pipeline Setup", contract_id: "EC-0940",
    employer_name: "DataNexus", employer_id: "USR-012",
    freelancer_name: "Vikram Rao", freelancer_id: "USR-005",
    amount_inr: 88000, raised_at: "2026-04-22T00:00:00Z", status: "Escalated",
    reason: "Employer alleges IP violation. Legal review requested.",
    is_escalated: true,
    timeline: [
      { label: "Dispute raised", completed: true, date: "2026-04-22" },
      { label: "Mediation initiated (24hr window)", completed: true, date: "2026-04-23" },
      { label: "Resolution proposed", completed: false, date: null },
      { label: "Funds disbursed", completed: false, date: null },
    ],
    resolution: null, resolved_by: null, resolved_at: null,
  },
  {
    id: "DIS-301", contract_title: "WordPress Migration", contract_id: "EC-0921",
    employer_name: "RetailHub", employer_id: "USR-008",
    freelancer_name: "Pooja Desai", freelancer_id: "USR-007",
    amount_inr: 35000, raised_at: "2026-04-18T00:00:00Z", status: "Open",
    reason: "Site downtime reported post-migration. Employer requesting full refund.",
    is_escalated: false,
    timeline: [
      { label: "Dispute raised", completed: true, date: "2026-04-18" },
      { label: "Mediation initiated (24hr window)", completed: false, date: null },
      { label: "Resolution proposed", completed: false, date: null },
      { label: "Funds disbursed", completed: false, date: null },
    ],
    resolution: null, resolved_by: null, resolved_at: null,
  },
];

// ── Escrow contracts ──────────────────────────────────────────────────────────

export const escrowContracts: EscrowContract[] = [
  { id: "ESC-001", contract_id: "EC-1042", title: "E-commerce React App", employer_name: "TechVision Pvt Ltd", freelancer_name: "Rahul Sharma", total_amount_inr: 145000, released_amount_inr: 45000, status: "Disputed", progress_percent: 65, last_activity_at: "2026-05-05T00:00:00Z", is_flagged: true },
  { id: "ESC-002", contract_id: "EC-0991", title: "Backend API Development", employer_name: "StartupCore", freelancer_name: "Priya Mehta", total_amount_inr: 75000, released_amount_inr: 0, status: "On Hold", progress_percent: 30, last_activity_at: "2026-05-04T00:00:00Z", is_flagged: true },
  { id: "ESC-003", contract_id: "EC-1010", title: "Logo & Branding Kit", employer_name: "GrowEasy Ltd", freelancer_name: "Neha Joshi", total_amount_inr: 18000, released_amount_inr: 0, status: "Pending Release", progress_percent: 100, last_activity_at: "2026-05-02T00:00:00Z", is_flagged: false },
  { id: "ESC-004", contract_id: "EC-0978", title: "Mobile App MVP", employer_name: "QuickLaunch", freelancer_name: "Sanjay Kapoor", total_amount_inr: 120000, released_amount_inr: 85000, status: "Held", progress_percent: 88, last_activity_at: "2026-05-07T00:00:00Z", is_flagged: false },
  { id: "ESC-005", contract_id: "EC-0956", title: "SEO Audit & Strategy", employer_name: "MediaPro", freelancer_name: "Ananya Singh", total_amount_inr: 22000, released_amount_inr: 22000, status: "Released", progress_percent: 100, last_activity_at: "2026-04-29T00:00:00Z", is_flagged: false },
  { id: "ESC-006", contract_id: "EC-0940", title: "Data Pipeline Setup", employer_name: "DataNexus", freelancer_name: "Vikram Rao", total_amount_inr: 88000, released_amount_inr: 0, status: "On Hold", progress_percent: 45, last_activity_at: "2026-04-22T00:00:00Z", is_flagged: true },
];

// ── Transactions ──────────────────────────────────────────────────────────────

export const transactions: Transaction[] = [
  { id: "TXN-1041", type: "Hold", contract_id: "EC-0991", party_name: "StartupCore", amount_inr: 75000, created_at: "2026-05-04T00:00:00Z", actioned_by: "Admin Rohan" },
  { id: "TXN-1040", type: "Released", contract_id: "EC-0978", party_name: "Sanjay Kapoor", amount_inr: 25000, created_at: "2026-05-03T00:00:00Z", actioned_by: "Admin Priya" },
  { id: "TXN-1039", type: "Funded", contract_id: "EC-1042", party_name: "TechVision Pvt Ltd", amount_inr: 145000, created_at: "2026-05-01T00:00:00Z", actioned_by: null },
  { id: "TXN-1038", type: "Refunded", contract_id: "EC-0921", party_name: "RetailHub", amount_inr: 35000, created_at: "2026-04-29T00:00:00Z", actioned_by: "Super Admin" },
  { id: "TXN-1037", type: "Released", contract_id: "EC-0956", party_name: "Ananya Singh", amount_inr: 22000, created_at: "2026-04-29T00:00:00Z", actioned_by: "System" },
  { id: "TXN-1036", type: "Fee", contract_id: "EC-0956", party_name: "Platform", amount_inr: 550, created_at: "2026-04-29T00:00:00Z", actioned_by: null },
  { id: "TXN-1035", type: "Funded", contract_id: "EC-0940", party_name: "DataNexus", amount_inr: 88000, created_at: "2026-04-22T00:00:00Z", actioned_by: null },
];

// ── Audit logs ────────────────────────────────────────────────────────────────

export const auditLogs: AuditEntry[] = [
  { id: "AUD-2001", timestamp: "2026-05-07T11:42:18Z", actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001", action: "Viewed audit logs", target: "Audit Logs Module", category: "Admin", severity: "Info", ip_address: "192.168.1.1", detail: null },
  { id: "AUD-2000", timestamp: "2026-05-07T11:30:05Z", actor_name: "Admin Priya", actor_role: "Admin", actor_id: "ADM-002", action: "Released escrow payment", target: "Contract EC-1038 (₹25,000)", category: "Payment", severity: "Warning", ip_address: "10.0.0.42", detail: "Manual release approved by admin following milestone completion. Freelancer: Sanjay Kapoor." },
  { id: "AUD-1999", timestamp: "2026-05-07T10:55:00Z", actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001", action: "Deactivated admin account", target: "anu@oldteam.com (Admin ADM-005)", category: "Admin", severity: "Critical", ip_address: "192.168.1.1", detail: "Account suspended due to policy violation. Access revoked immediately." },
  { id: "AUD-1998", timestamp: "2026-05-07T10:12:33Z", actor_name: "Admin Karan", actor_role: "Moderator", actor_id: "ADM-003", action: "Resolved dispute", target: "DIS-304 — Mobile App MVP", category: "Dispute", severity: "Warning", ip_address: "172.16.0.5", detail: "Resolution: Split Payment. Both parties accepted." },
  { id: "AUD-1997", timestamp: "2026-05-07T09:00:01Z", actor_name: "System", actor_role: "System", actor_id: "System", action: "Maintenance mode check", target: "Platform Config", category: "System", severity: "Info", ip_address: "127.0.0.1", detail: null },
  { id: "AUD-1996", timestamp: "2026-05-06T17:44:22Z", actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001", action: "Disabled feature toggle", target: "Crypto Payments", category: "Settings", severity: "Critical", ip_address: "192.168.1.1", detail: "Feature disabled pending regulatory approval from RBI." },
  { id: "AUD-1995", timestamp: "2026-05-06T16:10:00Z", actor_name: "Admin Priya", actor_role: "Admin", actor_id: "ADM-002", action: "Created admin account", target: "moderator@winkgetjob.com (Moderator)", category: "Admin", severity: "Warning", ip_address: "10.0.0.42", detail: null },
  { id: "AUD-1994", timestamp: "2026-05-06T14:30:00Z", actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001", action: "Updated security policy", target: "2FA Enforcement — Enabled", category: "Settings", severity: "Critical", ip_address: "192.168.1.1", detail: null },
  { id: "AUD-1993", timestamp: "2026-05-06T11:20:05Z", actor_name: "Admin Rohan", actor_role: "Finance", actor_id: "ADM-004", action: "Put payment on hold", target: "Contract EC-0991 (₹75,000)", category: "Payment", severity: "Critical", ip_address: "10.0.1.12", detail: "Hold placed pending dispute investigation DIS-306." },
  { id: "AUD-1992", timestamp: "2026-05-06T09:05:00Z", actor_name: "System", actor_role: "System", actor_id: "System", action: "Auto-released escrow", target: "Contract EC-0956 (₹22,000)", category: "Payment", severity: "Info", ip_address: "127.0.0.1", detail: "5-day review window expired with no employer action. Auto-release triggered." },
  { id: "AUD-1991", timestamp: "2026-05-05T20:00:00Z", actor_name: "System", actor_role: "System", actor_id: "System", action: "Fraud detection alert", target: "User account #USR-9021", category: "User", severity: "Critical", ip_address: "127.0.0.1", detail: "Multiple failed login attempts from unusual IP range. Account temporarily locked." },
  { id: "AUD-1990", timestamp: "2026-05-05T15:15:33Z", actor_name: "Admin Priya", actor_role: "Admin", actor_id: "ADM-002", action: "Escalated dispute", target: "DIS-302 — Data Pipeline Setup", category: "Dispute", severity: "Critical", ip_address: "10.0.0.42", detail: "Escalated to legal review due to alleged IP violation claim." },
];

// ── System settings ───────────────────────────────────────────────────────────

export const settings: Settings = {
  general: {
    site_name: "WinkGetJob",
    support_email: "support@winkgetjob.com",
    platform_fee_percent: 2.5,
    max_escrow_limit_inr: 1000000,
    maintenance_mode: false,
    registration_open: true,
  },
  features: [
    { id: "escrow",        label: "Escrow Payments",  enabled: true  },
    { id: "disputes",      label: "Dispute System",    enabled: true  },
    { id: "work_tracking", label: "Work Tracking",     enabled: true  },
    { id: "reviews",       label: "Review System",     enabled: true  },
    { id: "crypto",        label: "Crypto Payments",   enabled: false },
    { id: "ai_matching",   label: "AI Job Matching",   enabled: false },
    { id: "bulk_hiring",   label: "Bulk Hiring",       enabled: false },
  ],
  security: {
    enforce_2fa: true,
    session_timeout_minutes: 60,
    max_login_attempts: 5,
    audit_retention_days: 365,
    ip_whitelist: [],
  },
  integrations: [
    { id: "razorpay",     label: "Razorpay",     enabled: true  },
    { id: "sendgrid",     label: "SendGrid",      enabled: true  },
    { id: "twilio",       label: "Twilio SMS",    enabled: true  },
    { id: "slack_alerts", label: "Slack Alerts",  enabled: false },
    { id: "sentry",       label: "Sentry",        enabled: false },
  ],
};

// ── Helpers ───────────────────────────────────────────────────────────────────

let auditIdCounter = 2002;
let adminIdCounter = 6;
let companyIdCounter = 8;
let categoryIdCounter = 9;
let blogIdCounter = 7;

export function nextAuditId() {
  return `AUD-${auditIdCounter++}`;
}

export function nextAdminId() {
  return `ADM-00${adminIdCounter++}`;
}

export function nextCompanyId() {
  return companyIdCounter++;
}

export function nextCategoryId() {
  return categoryIdCounter++;
}

export function nextBlogId() {
  return blogIdCounter++;
}

export function addAuditEntry(entry: Omit<AuditEntry, "id">) {
  auditLogs.unshift({ id: nextAuditId(), ...entry });
}
