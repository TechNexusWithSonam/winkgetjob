"use client";

import { useState, useEffect } from "react";

// ── Types ──────────────────────────────────────────────────────────────────────

type TrackingType = "Hourly" | "Weekly" | "Monthly";
type JobStatus = "In Progress" | "Under Review" | "Overdue" | "Completed";

interface Milestone {
  id: number;
  title: string;
  due: string;
  done: boolean;
  current: boolean;
}

interface TrackedJob {
  id: number;
  title: string;
  client: string;
  clientInitials: string;
  clientColor: string;
  trackingType: TrackingType;
  status: JobStatus;
  startDate: string;
  deadline: string;
  budget: string;
  progress: number;
  hoursLogged: number;
  hoursTotal: number;
  daysLeft: number;
  deadlineTs: number; // unix ms — static future timestamp
  milestones: Milestone[];
  category: string;
  urgency: "low" | "medium" | "high";
}

// ── Static Data ────────────────────────────────────────────────────────────────

// Static "now" anchor so SSR and client match
const NOW_MS = new Date("2026-05-02T10:00:00").getTime();

function futureMs(days: number, hours = 0) {
  return NOW_MS + days * 86_400_000 + hours * 3_600_000;
}

const JOBS: TrackedJob[] = [
  {
    id: 1,
    title: "E-commerce React Dashboard",
    client: "TechVision Pvt Ltd",
    clientInitials: "TV",
    clientColor: "from-blue-500 to-indigo-600",
    trackingType: "Weekly",
    status: "In Progress",
    startDate: "Apr 14, 2026",
    deadline: "May 18, 2026",
    budget: "₹45,000",
    progress: 65,
    hoursLogged: 52,
    hoursTotal: 80,
    daysLeft: 16,
    deadlineTs: futureMs(16, 6),
    urgency: "medium",
    category: "Web Development",
    milestones: [
      { id: 1, title: "Project Setup & Architecture", due: "Apr 18", done: true, current: false },
      { id: 2, title: "Core UI Components", due: "Apr 28", done: true, current: false },
      { id: 3, title: "Checkout & Payments Module", due: "May 8", done: false, current: true },
      { id: 4, title: "Testing & Final Delivery", due: "May 18", done: false, current: false },
    ],
  },
  {
    id: 2,
    title: "Node.js REST API for Mobile App",
    client: "StartupLab India",
    clientInitials: "SL",
    clientColor: "from-purple-500 to-violet-600",
    trackingType: "Hourly",
    status: "Under Review",
    startDate: "Apr 20, 2026",
    deadline: "May 25, 2026",
    budget: "₹1,200/hr",
    progress: 88,
    hoursLogged: 34,
    hoursTotal: 40,
    daysLeft: 23,
    deadlineTs: futureMs(23, 2),
    urgency: "low",
    category: "Backend Development",
    milestones: [
      { id: 1, title: "API Architecture & Auth", due: "Apr 25", done: true, current: false },
      { id: 2, title: "Core Endpoints", due: "May 5", done: true, current: false },
      { id: 3, title: "Testing & Documentation", due: "May 20", done: false, current: true },
      { id: 4, title: "Deployment & Handover", due: "May 25", done: false, current: false },
    ],
  },
  {
    id: 3,
    title: "UI/UX Redesign — SaaS Platform",
    client: "CloudSoft Solutions",
    clientInitials: "CS",
    clientColor: "from-emerald-500 to-teal-600",
    trackingType: "Monthly",
    status: "In Progress",
    startDate: "May 1, 2026",
    deadline: "Jun 5, 2026",
    budget: "₹80,000/mo",
    progress: 18,
    hoursLogged: 14,
    hoursTotal: 80,
    daysLeft: 34,
    deadlineTs: futureMs(34, 10),
    urgency: "low",
    category: "UI/UX Design",
    milestones: [
      { id: 1, title: "Discovery & Research", due: "May 8", done: true, current: false },
      { id: 2, title: "Wireframes & Prototypes", due: "May 20", done: false, current: true },
      { id: 3, title: "High-Fidelity Designs", due: "May 30", done: false, current: false },
      { id: 4, title: "Design Handoff", due: "Jun 5", done: false, current: false },
    ],
  },
  {
    id: 4,
    title: "Python Data Analytics Dashboard",
    client: "FinAnalytics Co.",
    clientInitials: "FA",
    clientColor: "from-amber-500 to-orange-500",
    trackingType: "Weekly",
    status: "Overdue",
    startDate: "Mar 10, 2026",
    deadline: "Apr 28, 2026",
    budget: "₹55,000",
    progress: 72,
    hoursLogged: 58,
    hoursTotal: 80,
    daysLeft: -4,
    deadlineTs: futureMs(-4),
    urgency: "high",
    category: "Data Science",
    milestones: [
      { id: 1, title: "Data Pipeline Setup", due: "Mar 20", done: true, current: false },
      { id: 2, title: "Chart Components", due: "Apr 5", done: true, current: false },
      { id: 3, title: "Filters & Export", due: "Apr 20", done: false, current: true },
      { id: 4, title: "Final QA & Delivery", due: "Apr 28", done: false, current: false },
    ],
  },
];

const NOTIFICATIONS = [
  { id: 1, type: "warning", icon: "⏰", title: "Deadline in 2 days", body: "E-commerce React Dashboard milestone is due May 8.", time: "1 hr ago", read: false },
  { id: 2, type: "info", icon: "📋", title: "Work log reminder", body: "You haven't logged hours today for Node.js REST API.", time: "3 hrs ago", read: false },
  { id: 3, type: "success", icon: "✅", title: "Milestone approved", body: "TechVision approved 'Core UI Components' milestone.", time: "Yesterday", read: true },
  { id: 4, type: "error", icon: "🚨", title: "Overdue alert", body: "Python Data Analytics Dashboard is 4 days overdue.", time: "Yesterday", read: false },
  { id: 5, type: "info", icon: "🔔", title: "Extension granted", body: "CloudSoft extended your deadline by 5 days.", time: "2 days ago", read: true },
];

const TRACKING_INFO = [
  {
    type: "Hourly" as TrackingType,
    icon: "⏱️",
    color: "border-blue-200 bg-blue-50",
    badge: "bg-blue-100 text-blue-700",
    title: "Hourly Tracking",
    desc: "Log hours worked each session. Billing is calculated automatically based on your agreed hourly rate. Ideal for ongoing or open-ended projects.",
    features: ["Per-session time logging", "Auto billing calculation", "Weekly hour summaries", "Client-visible timesheets"],
  },
  {
    type: "Weekly" as TrackingType,
    icon: "📅",
    color: "border-violet-200 bg-violet-50",
    badge: "bg-violet-100 text-violet-700",
    title: "Weekly Tracking",
    desc: "Work is tracked in weekly sprints. Submit a weekly progress report every Friday. Best for milestone-driven projects with regular check-ins.",
    features: ["Weekly sprint cycles", "Friday progress reports", "Milestone-linked sprints", "Sprint velocity tracking"],
  },
  {
    type: "Monthly" as TrackingType,
    icon: "🗓️",
    color: "border-emerald-200 bg-emerald-50",
    badge: "bg-emerald-100 text-emerald-700",
    title: "Monthly Tracking",
    desc: "Full-month engagement with a single monthly deliverable review. Perfect for retainer-based or long-term contracts with broad scope.",
    features: ["Monthly deliverable review", "Retainer-friendly billing", "Broad scope flexibility", "Monthly performance report"],
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────────

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function msToCountdown(ms: number) {
  if (ms <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  const totalSec = Math.floor(ms / 1000);
  return {
    days: Math.floor(totalSec / 86400),
    hours: Math.floor((totalSec % 86400) / 3600),
    minutes: Math.floor((totalSec % 3600) / 60),
    seconds: totalSec % 60,
    expired: false,
  };
}

const STATUS_STYLE: Record<JobStatus, string> = {
  "In Progress": "bg-blue-100 text-blue-700",
  "Under Review": "bg-amber-100 text-amber-700",
  "Overdue": "bg-red-100 text-red-600",
  "Completed": "bg-green-100 text-green-700",
};

const TRACKING_BADGE: Record<TrackingType, string> = {
  Hourly: "bg-blue-100 text-blue-700",
  Weekly: "bg-violet-100 text-violet-700",
  Monthly: "bg-emerald-100 text-emerald-700",
};

// ── Countdown Digit ────────────────────────────────────────────────────────────

function CountdownDigit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative">
        <div className="w-16 h-16 sm:w-20 sm:h-20 bg-slate-900 rounded-2xl flex items-center justify-center shadow-lg">
          <span className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums tracking-tight">
            {pad(value)}
          </span>
        </div>
        {/* Flip line */}
        <div className="absolute inset-x-0 top-1/2 h-px bg-black/20 pointer-events-none" />
      </div>
      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{label}</span>
    </div>
  );
}

// ── Circular Progress ──────────────────────────────────────────────────────────

function CircularProgress({ pct, size = 80, stroke = 7, color = "#16a34a" }: { pct: number; size?: number; stroke?: number; color?: string }) {
  const r = (size - stroke) / 2;
  const circ = r * 2 * Math.PI;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#f1f5f9" strokeWidth={stroke} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
          strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset}
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-slate-800">
        {pct}%
      </span>
    </div>
  );
}

// ── Stats Bar ──────────────────────────────────────────────────────────────────

function StatsBar() {
  const active = JOBS.filter((j) => j.status === "In Progress" || j.status === "Under Review").length;
  const overdue = JOBS.filter((j) => j.status === "Overdue").length;
  const totalHours = JOBS.reduce((s, j) => s + j.hoursLogged, 0);
  const avgProgress = Math.round(JOBS.reduce((s, j) => s + j.progress, 0) / JOBS.length);

  const stats = [
    { label: "Active Jobs", value: String(active), icon: "💼", color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Overdue", value: String(overdue), icon: "🚨", color: "text-red-600", bg: "bg-red-50" },
    { label: "Hours Logged", value: `${totalHours}h`, icon: "⏱️", color: "text-violet-600", bg: "bg-violet-50" },
    { label: "Avg Progress", value: `${avgProgress}%`, icon: "📊", color: "text-green-600", bg: "bg-green-50" },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {stats.map((s) => (
        <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-3">
          <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center text-lg shrink-0`}>
            {s.icon}
          </div>
          <div>
            <p className={`text-xl font-extrabold ${s.color}`}>{s.value}</p>
            <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// ── Main Countdown Card ────────────────────────────────────────────────────────

function CountdownCard({ job }: { job: TrackedJob }) {
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const tick = () => setElapsed(Date.now() - NOW_MS);
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const remaining = job.deadlineTs - NOW_MS - elapsed;
  const cd = msToCountdown(remaining);

  const progressColor =
    job.status === "Overdue" ? "#ef4444" :
    job.progress >= 80 ? "#16a34a" :
    job.progress >= 50 ? "#2563eb" : "#f59e0b";

  return (
    <div className={`bg-white rounded-2xl border-2 shadow-sm overflow-hidden ${
      job.status === "Overdue" ? "border-red-200" :
      job.urgency === "high" ? "border-orange-200" : "border-gray-100"
    }`}>
      {/* Top accent bar */}
      <div className={`h-1.5 w-full ${
        job.status === "Overdue" ? "bg-gradient-to-r from-red-400 to-rose-500" :
        job.status === "Under Review" ? "bg-gradient-to-r from-amber-400 to-orange-400" :
        "bg-gradient-to-r from-green-400 to-emerald-500"
      }`} />

      <div className="p-5 sm:p-6">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
          <div className="flex items-start gap-3">
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${job.clientColor} flex items-center justify-center text-white font-extrabold text-sm shrink-0 shadow-sm`}>
              {job.clientInitials}
            </div>
            <div>
              <h3 className="font-extrabold text-gray-900 text-base leading-tight">{job.title}</h3>
              <p className="text-xs text-gray-400 mt-0.5">{job.client} · {job.category}</p>
              <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_STYLE[job.status]}`}>
                  {job.status}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${TRACKING_BADGE[job.trackingType]}`}>
                  {job.trackingType}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <CircularProgress pct={job.progress} size={72} stroke={6} color={progressColor} />
            <div className="text-right">
              <p className="text-lg font-extrabold text-gray-900">{job.budget}</p>
              <p className="text-xs text-gray-400">{job.hoursLogged}h / {job.hoursTotal}h logged</p>
            </div>
          </div>
        </div>

        {/* Countdown */}
        <div className={`rounded-2xl p-5 mb-5 ${
          job.status === "Overdue"
            ? "bg-red-50 border border-red-100"
            : "bg-slate-50 border border-slate-100"
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className={`text-xs font-bold uppercase tracking-widest ${job.status === "Overdue" ? "text-red-500" : "text-slate-400"}`}>
                {job.status === "Overdue" ? "⚠️ Overdue by" : "⏳ Time Remaining"}
              </p>
              <p className="text-sm font-semibold text-gray-700 mt-0.5">
                Deadline: <span className="text-gray-900">{job.deadline}</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-400">Started</p>
              <p className="text-sm font-semibold text-gray-700">{job.startDate}</p>
            </div>
          </div>

          {cd.expired ? (
            <div className="flex items-center justify-center gap-3 py-3">
              <span className="text-2xl">🚨</span>
              <div>
                <p className="font-extrabold text-red-600 text-lg">Deadline Passed</p>
                <p className="text-xs text-red-400">Contact your client to request an extension</p>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center gap-3 sm:gap-4">
              <CountdownDigit value={cd.days} label="Days" />
              <span className="text-2xl font-extrabold text-slate-300 mb-5">:</span>
              <CountdownDigit value={cd.hours} label="Hours" />
              <span className="text-2xl font-extrabold text-slate-300 mb-5">:</span>
              <CountdownDigit value={cd.minutes} label="Mins" />
              <span className="text-2xl font-extrabold text-slate-300 mb-5">:</span>
              <CountdownDigit value={cd.seconds} label="Secs" />
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-semibold text-gray-500">Overall Progress</span>
            <span className="text-xs font-extrabold text-gray-800">{job.progress}%</span>
          </div>
          <div className="h-2.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${job.progress}%`, backgroundColor: progressColor }}
            />
          </div>
        </div>

        {/* Milestones mini-timeline */}
        <div className="flex items-center gap-0 mb-5">
          {job.milestones.map((m, i) => (
            <div key={m.id} className="flex items-center flex-1">
              <div className="flex flex-col items-center gap-1 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 transition-all ${
                  m.done ? "bg-green-500 border-green-500 text-white" :
                  m.current ? "bg-white border-blue-500 text-blue-600 shadow-md shadow-blue-100" :
                  "bg-white border-gray-200 text-gray-300"
                }`}>
                  {m.done ? (
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    i + 1
                  )}
                </div>
                <span className="text-[9px] text-gray-400 text-center leading-tight max-w-[60px] hidden sm:block">
                  {m.title.split(" ").slice(0, 2).join(" ")}
                </span>
              </div>
              {i < job.milestones.length - 1 && (
                <div className={`h-0.5 flex-1 -mt-4 sm:-mt-5 ${m.done ? "bg-green-400" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Action buttons */}
        <div className="flex items-center gap-2 flex-wrap">
          <button className="text-xs font-semibold bg-green-600 text-white hover:bg-green-700 px-4 py-2 rounded-xl transition-colors">
            Log Hours
          </button>
          <button className="text-xs font-semibold text-blue-600 bg-blue-50 border border-blue-200 hover:bg-blue-100 px-4 py-2 rounded-xl transition-colors">
            Submit Work
          </button>
          <button className="text-xs font-semibold text-gray-600 bg-gray-50 border border-gray-200 hover:bg-gray-100 px-4 py-2 rounded-xl transition-colors">
            Message Client
          </button>
          {job.status === "Overdue" && (
            <button className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 hover:bg-red-100 px-4 py-2 rounded-xl transition-colors ml-auto">
              Request Extension
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── All Jobs Grid ─────────────────────────────────────────────────────────────

function AllJobsGrid({ onSelect, activeId }: { onSelect: (id: number) => void; activeId: number }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-gray-900">All Tracked Jobs</h2>
          <p className="text-xs text-gray-400 mt-0.5">{JOBS.length} jobs · click to view countdown</p>
        </div>
      </div>
      <div className="divide-y divide-gray-50">
        {JOBS.map((job) => (
          <button
            key={job.id}
            onClick={() => onSelect(job.id)}
            className={`w-full text-left flex items-center gap-4 px-5 py-4 hover:bg-gray-50/70 transition-colors ${
              activeId === job.id ? "bg-green-50/60 border-l-4 border-l-green-500" : ""
            }`}
          >
            <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${job.clientColor} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
              {job.clientInitials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-gray-900 truncate">{job.title}</p>
              <p className="text-xs text-gray-400 mt-0.5">{job.client} · {job.trackingType}</p>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_STYLE[job.status]}`}>
                {job.status}
              </span>
              <div className="flex items-center gap-2">
                <div className="w-20 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${job.progress}%`,
                      backgroundColor:
                        job.status === "Overdue" ? "#ef4444" :
                        job.progress >= 80 ? "#16a34a" : "#2563eb",
                    }}
                  />
                </div>
                <span className="text-[10px] font-bold text-gray-500">{job.progress}%</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ── Milestone Detail Timeline ──────────────────────────────────────────────────

function MilestoneTimeline({ job }: { job: TrackedJob }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100">
        <h2 className="font-bold text-gray-900">Milestone Timeline</h2>
        <p className="text-xs text-gray-400 mt-0.5">{job.title}</p>
      </div>
      <div className="p-5">
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-5 bottom-5 w-0.5 bg-gray-100" />

          <div className="space-y-5">
            {job.milestones.map((m, i) => (
              <div key={m.id} className="relative flex items-start gap-4 pl-14">
                {/* Dot */}
                <div className={`absolute left-3 w-5 h-5 rounded-full border-2 flex items-center justify-center z-10 ${
                  m.done
                    ? "bg-green-500 border-green-500"
                    : m.current
                    ? "bg-white border-blue-500 shadow-md shadow-blue-100"
                    : "bg-white border-gray-200"
                }`}>
                  {m.done ? (
                    <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : m.current ? (
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                  ) : (
                    <div className="w-2 h-2 bg-gray-200 rounded-full" />
                  )}
                </div>

                {/* Step number */}
                <div className="absolute left-0 w-5 h-5 flex items-center justify-center">
                  <span className="text-[9px] font-bold text-gray-300">{i + 1}</span>
                </div>

                {/* Content */}
                <div className={`flex-1 p-3.5 rounded-xl border transition-all ${
                  m.done
                    ? "bg-green-50 border-green-100"
                    : m.current
                    ? "bg-blue-50 border-blue-200 shadow-sm"
                    : "bg-gray-50 border-gray-100"
                }`}>
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-sm font-semibold ${
                      m.done ? "text-green-800" :
                      m.current ? "text-blue-800" : "text-gray-500"
                    }`}>
                      {m.title}
                    </p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      m.done ? "bg-green-200 text-green-700" :
                      m.current ? "bg-blue-200 text-blue-700" :
                      "bg-gray-200 text-gray-500"
                    }`}>
                      {m.done ? "Done" : m.current ? "Active" : "Pending"}
                    </span>
                  </div>
                  <p className={`text-xs mt-1 ${
                    m.done ? "text-green-600" :
                    m.current ? "text-blue-600" : "text-gray-400"
                  }`}>
                    Due: {m.due}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Extend Duration Modal ──────────────────────────────────────────────────────

function ExtendModal({ job, onClose }: { job: TrackedJob; onClose: () => void }) {
  const [days, setDays] = useState(7);
  const [reason, setReason] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit() {
    if (!reason.trim()) return;
    setDone(true);
    setTimeout(onClose, 1800);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
        {done ? (
          <div className="flex flex-col items-center justify-center py-14 px-8 text-center">
            <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Extension Requested!</h3>
            <p className="text-sm text-gray-500">The employer will be notified of your extension request.</p>
          </div>
        ) : (
          <>
            <div className="flex items-start justify-between p-5 border-b border-gray-100">
              <div>
                <h3 className="font-bold text-gray-900">Request Deadline Extension</h3>
                <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[260px]">{job.title}</p>
              </div>
              <button onClick={onClose} className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-5 space-y-4">
              {/* Current deadline */}
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                <span className="text-xs text-gray-500">Current Deadline</span>
                <span className="text-sm font-bold text-gray-900">{job.deadline}</span>
              </div>

              {/* Days selector */}
              <div>
                <label className="text-sm font-semibold text-gray-900 block mb-2">Extend by</label>
                <div className="flex items-center gap-2 flex-wrap">
                  {[3, 5, 7, 10, 14].map((d) => (
                    <button
                      key={d}
                      onClick={() => setDays(d)}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                        days === d
                          ? "bg-gray-900 text-white shadow-sm"
                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                      }`}
                    >
                      {d} days
                    </button>
                  ))}
                </div>
              </div>

              {/* Reason */}
              <div>
                <label className="text-sm font-semibold text-gray-900 block mb-2">Reason for extension</label>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Explain why you need more time..."
                  rows={3}
                  className="w-full text-sm border border-gray-200 rounded-xl px-3.5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent placeholder:text-gray-300"
                />
              </div>

              {/* New deadline preview */}
              <div className="flex items-center justify-between p-3 bg-green-50 border border-green-100 rounded-xl">
                <span className="text-xs text-green-700 font-medium">New Deadline (if approved)</span>
                <span className="text-sm font-bold text-green-800">
                  +{days} days from {job.deadline}
                </span>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!reason.trim()}
                  className="flex-1 py-2.5 rounded-xl text-sm font-bold bg-green-600 text-white hover:bg-green-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Send Request
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

// ── Tracking Info Cards ──────────────────────────────────────────────────────────

function TrackingInfoCards() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="font-bold text-gray-900 mb-1">How Tracking Works</h2>
        <p className="text-xs text-gray-400">Choose the right tracking mode for your project type</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {TRACKING_INFO.map((t) => (
          <div
            key={t.type}
            className={`rounded-2xl border p-5 hover:shadow-md transition-shadow ${t.color}`}
          >
            <div className="flex items-center gap-3 mb-3">
              <span className="text-3xl">{t.icon}</span>
              <div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${t.badge}`}>{t.type}</span>
                <h3 className="text-sm font-extrabold text-gray-900 mt-0.5">{t.title}</h3>
              </div>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed mb-4">{t.desc}</p>
            <ul className="space-y-1.5">
              {t.features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-gray-700">
                  <svg className="w-3.5 h-3.5 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {f}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Notifications Panel ──────────────────────────────────────────────────────────

const NOTIF_STYLE: Record<string, string> = {
  warning: "border-l-amber-400 bg-amber-50",
  info: "border-l-blue-400 bg-blue-50",
  success: "border-l-green-400 bg-green-50",
  error: "border-l-red-400 bg-red-50",
};

function NotificationsPanel() {
  const [notifs, setNotifs] = useState(NOTIFICATIONS);
  const unread = notifs.filter((n) => !n.read).length;

  function markRead(id: number) {
    setNotifs((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }

  function markAllRead() {
    setNotifs((prev) => prev.map((n) => ({ ...n, read: true })));
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="font-bold text-gray-900">Notifications & Reminders</h2>
          {unread > 0 && (
            <span className="text-[10px] font-extrabold bg-red-500 text-white w-5 h-5 rounded-full flex items-center justify-center">
              {unread}
            </span>
          )}
        </div>
        {unread > 0 && (
          <button
            onClick={markAllRead}
            className="text-xs font-semibold text-green-600 hover:text-green-700 transition-colors"
          >
            Mark all read
          </button>
        )}
      </div>
      <div className="divide-y divide-gray-50">
        {notifs.map((n) => (
          <div
            key={n.id}
            className={`flex items-start gap-3 px-5 py-4 border-l-4 transition-all ${
              n.read ? "border-l-transparent bg-white" : NOTIF_STYLE[n.type]
            }`}
          >
            <span className="text-xl shrink-0 mt-0.5">{n.icon}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <p className={`text-sm font-semibold ${n.read ? "text-gray-500" : "text-gray-900"}`}>
                  {n.title}
                </p>
                <span className="text-[10px] text-gray-400 shrink-0">{n.time}</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5 leading-snug">{n.body}</p>
            </div>
            {!n.read && (
              <button
                onClick={() => markRead(n.id)}
                className="shrink-0 w-2 h-2 bg-blue-500 rounded-full mt-2 hover:bg-blue-700 transition-colors"
                title="Mark as read"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Page Export ────────────────────────────────────────────────────────────────

export default function WorkTrackingPage() {
  const [activeJobId, setActiveJobId] = useState(1);
  const [showExtend, setShowExtend] = useState(false);
  const activeJob = JOBS.find((j) => j.id === activeJobId) ?? JOBS[0];

  return (
    <div className="space-y-6 max-w-[1100px]">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Work Tracking</h1>
          <p className="text-sm text-gray-400 mt-0.5">
            Live countdown timers, milestone tracking, and progress for all active jobs
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-green-700 bg-green-50 border border-green-100 px-3 py-1.5 rounded-full">
            <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            Live Tracking Active
          </span>
          <button
            onClick={() => setShowExtend(true)}
            className="flex items-center gap-1.5 text-xs font-semibold text-violet-700 bg-violet-50 border border-violet-100 hover:bg-violet-100 px-3 py-1.5 rounded-full transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Extend Deadline
          </button>
        </div>
      </div>

      {/* Stats bar */}
      <StatsBar />

      {/* Job selector tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {JOBS.map((job) => (
          <button
            key={job.id}
            onClick={() => setActiveJobId(job.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all shrink-0 ${
              activeJobId === job.id
                ? "bg-gray-900 text-white shadow-md"
                : "bg-white border border-gray-200 text-gray-600 hover:border-gray-300"
            }`}
          >
            <span className={`w-2 h-2 rounded-full shrink-0 ${
              job.status === "Overdue" ? "bg-red-500" :
              job.status === "Under Review" ? "bg-amber-400" :
              "bg-green-500"
            }`} />
            {job.title.split(" ").slice(0, 3).join(" ")}
            {job.status === "Overdue" && (
              <span className="text-[10px] bg-red-500 text-white px-1.5 py-0.5 rounded-full font-bold">!</span>
            )}
          </button>
        ))}
      </div>

      {/* Main 2-col layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <CountdownCard job={activeJob} />
          <MilestoneTimeline job={activeJob} />
        </div>
        <div className="space-y-6">
          <AllJobsGrid onSelect={setActiveJobId} activeId={activeJobId} />
          <NotificationsPanel />
        </div>
      </div>

      {/* Tracking info cards */}
      <TrackingInfoCards />

      {/* Extend modal */}
      {showExtend && <ExtendModal job={activeJob} onClose={() => setShowExtend(false)} />}
    </div>
  );
}
