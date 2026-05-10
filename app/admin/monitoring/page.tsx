"use client";

import { useAdminRole, type AdminRole } from "../admin-context";

// ── Activity data ──────────────────────────────────────────────────────────

const USER_EVENTS = [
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

const SYSTEM_SERVICES = [
  { name: "API Gateway", status: "operational", latency: "42ms", uptime: "99.97%" },
  { name: "Escrow Engine", status: "operational", latency: "18ms", uptime: "99.99%" },
  { name: "Auth Service", status: "operational", latency: "11ms", uptime: "100%" },
  { name: "Notification Queue", status: "degraded", latency: "340ms", uptime: "98.4%" },
  { name: "File Storage", status: "operational", latency: "62ms", uptime: "99.95%" },
  { name: "Search Index", status: "operational", latency: "28ms", uptime: "99.91%" },
];

const JOB_ACTIVITY = [
  { category: "React / Frontend", count: 312, pct: 85 },
  { category: "Node.js / Backend", count: 214, pct: 58 },
  { category: "Mobile (Flutter/React Native)", count: 178, pct: 48 },
  { category: "Data / ML", count: 134, pct: 36 },
  { category: "Design / UI-UX", count: 98, pct: 27 },
  { category: "DevOps / Cloud", count: 76, pct: 21 },
];

const TXN_METRICS = [
  { label: "Transactions Today", value: "₹22.4L", sub: "47 transactions" },
  { label: "Avg Transaction", value: "₹47,660", sub: "across all contracts" },
  { label: "Failed Payments", value: "3", sub: "0.9% failure rate" },
  { label: "Flagged Today", value: "2", sub: "pending review" },
];

const accentColor: Record<AdminRole, string> = {
  Admin: "text-sky-600", Moderator: "text-amber-600", Finance: "text-emerald-600",
};
const accentBg: Record<AdminRole, string> = {
  Admin: "bg-sky-50", Moderator: "bg-amber-50", Finance: "bg-emerald-50",
};
const barColor: Record<AdminRole, string> = {
  Admin: "bg-sky-500", Moderator: "bg-amber-500", Finance: "bg-emerald-500",
};

const eventTypeColor: Record<string, string> = {
  register: "bg-emerald-100 text-emerald-600",
  job: "bg-blue-100 text-blue-600",
  proposal: "bg-violet-100 text-violet-600",
  payment: "bg-teal-100 text-teal-600",
  security: "bg-red-100 text-red-600",
  milestone: "bg-amber-100 text-amber-600",
  review: "bg-slate-100 text-slate-600",
};

function AccessRestricted({ section }: { section: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-14 text-center">
      <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mb-4">
        <svg className="w-7 h-7 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      </div>
      <p className="text-sm font-semibold text-slate-600">{section} is not available for your role</p>
      <p className="text-xs text-slate-400 mt-1">Contact a Super Admin to request access</p>
    </div>
  );
}

export default function MonitoringPage() {
  const { role, can } = useAdminRole();

  // Moderators don't see financial transaction data
  const showFinancials = can("payments.view");
  // Finance role only sees financial data, not user/job activity
  const showUserActivity = role !== "Finance";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Platform Monitoring</h1>
        <p className="text-sm text-slate-400 mt-0.5">
          {role === "Finance"
            ? "Financial transaction activity and system health"
            : role === "Moderator"
            ? "User activity, job postings, and system status"
            : "Full platform activity overview"}
        </p>
      </div>

      {/* System health — all roles */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">System Health</h2>
          <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">5/6 Operational</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
          {SYSTEM_SERVICES.map((svc) => (
            <div key={svc.name} className="px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full shrink-0 ${svc.status === "operational" ? "bg-emerald-400" : "bg-amber-400"}`} />
                <div>
                  <p className="text-sm font-semibold text-slate-700">{svc.name}</p>
                  <p className={`text-xs font-semibold ${svc.status === "operational" ? "text-emerald-600" : "text-amber-600"}`}>{svc.status}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs font-mono text-slate-500">{svc.latency}</p>
                <p className="text-xs text-slate-400">{svc.uptime} up</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Finance metrics — Finance + Admin only */}
      {showFinancials ? (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {TXN_METRICS.map((m) => (
            <div key={m.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
              <p className={`text-xl font-extrabold ${accentColor[role]}`}>{m.value}</p>
              <p className="text-sm font-semibold text-slate-700 mt-1">{m.label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{m.sub}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100"><h2 className="font-bold text-slate-800">Transaction Metrics</h2></div>
          <AccessRestricted section="Financial transaction data" />
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* User & job activity — Admin + Moderator */}
        {showUserActivity ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Live User Activity</h2>
              <p className="text-xs text-slate-400 mt-0.5">Last 20 platform events</p>
            </div>
            <ul className="divide-y divide-slate-50">
              {USER_EVENTS.map((e, i) => (
                <li key={i} className="flex items-start gap-3 px-5 py-3">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 mt-0.5 ${eventTypeColor[e.type] ?? "bg-slate-100 text-slate-600"}`}>
                    {e.type}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-700"><span className="font-semibold">{e.user}</span> — {e.event}</p>
                    <p className="text-xs text-slate-400">{e.time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100"><h2 className="font-bold text-slate-800">Live User Activity</h2></div>
            <AccessRestricted section="User activity data" />
          </div>
        )}

        {/* Job activity chart — Admin + Moderator */}
        {showUserActivity ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Job Postings by Category</h2>
              <p className="text-xs text-slate-400 mt-0.5">Active listings this week</p>
            </div>
            <div className="p-5 space-y-4">
              {JOB_ACTIVITY.map((j) => (
                <div key={j.category}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="text-slate-600 font-medium">{j.category}</span>
                    <span className="font-bold text-slate-800">{j.count}</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${barColor[role]}`} style={{ width: `${j.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100"><h2 className="font-bold text-slate-800">Job Activity</h2></div>
            <AccessRestricted section="Job posting data" />
          </div>
        )}
      </div>

      {/* Registration trend — Admin + Moderator */}
      {showUserActivity && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <h2 className="font-bold text-slate-800 mb-1">User Registration Trend (Last 7 Days)</h2>
          <p className="text-xs text-slate-400 mb-4">Freelancers vs Employers</p>
          <div className="flex items-end gap-2 h-24">
            {[
              { day: "Mon", freelancers: 42, employers: 18 },
              { day: "Tue", freelancers: 58, employers: 24 },
              { day: "Wed", freelancers: 35, employers: 12 },
              { day: "Thu", freelancers: 71, employers: 31 },
              { day: "Fri", freelancers: 64, employers: 28 },
              { day: "Sat", freelancers: 29, employers: 9 },
              { day: "Sun", freelancers: 47, employers: 19 },
            ].map(({ day, freelancers, employers }) => (
              <div key={day} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-0.5 h-16">
                  <div className={`flex-1 rounded-t ${barColor[role]} opacity-80`} style={{ height: `${(freelancers / 80) * 100}%` }} />
                  <div className="flex-1 rounded-t bg-slate-200" style={{ height: `${(employers / 80) * 100}%` }} />
                </div>
                <span className="text-[10px] text-slate-400 font-medium">{day}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1.5">
              <span className={`w-3 h-2 rounded ${barColor[role]} opacity-80`} />
              <span className="text-xs text-slate-500">Freelancers</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-2 rounded bg-slate-200" />
              <span className="text-xs text-slate-500">Employers</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
