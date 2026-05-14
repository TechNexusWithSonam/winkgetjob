"use client";

import Link from "next/link";

// ── Data ──────────────────────────────────────────────────────────────────────

const STATS = [
  {
    label: "Active Jobs",
    value: "3",
    change: "+1 this week",
    positive: true,
    bg: "bg-green-50",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
    valueColor: "text-green-700",
    iconD:
      "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    label: "Total Earnings",
    value: "₹1,24,500",
    change: "+₹12,000 this month",
    positive: true,
    bg: "bg-blue-50",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
    valueColor: "text-blue-700",
    iconD:
      "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    label: "Pending Proposals",
    value: "7",
    change: "2 under review",
    positive: null,
    bg: "bg-amber-50",
    iconBg: "bg-amber-100",
    iconColor: "text-amber-600",
    valueColor: "text-amber-700",
    iconD:
      "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
  {
    label: "Completed Jobs",
    value: "42",
    change: "3 this month",
    positive: true,
    bg: "bg-purple-50",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
    valueColor: "text-purple-700",
    iconD:
      "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z",
  },
];

const ACTIVE_JOBS = [
  {
    id: 1,
    title: "E-commerce React Application",
    client: "TechNova Solutions",
    progress: 65,
    daysLeft: 5,
    status: "In Progress",
    budget: "₹45,000",
    avatarColor: "bg-blue-500",
    initials: "TN",
  },
  {
    id: 2,
    title: "Django REST API for Fintech",
    client: "DataStream Labs",
    progress: 30,
    daysLeft: 12,
    status: "In Progress",
    budget: "₹60,000",
    avatarColor: "bg-cyan-600",
    initials: "DL",
  },
  {
    id: 3,
    title: "WordPress Business Website",
    client: "Creative Works",
    progress: 90,
    daysLeft: 2,
    status: "Review",
    budget: "₹15,000",
    avatarColor: "bg-orange-500",
    initials: "CW",
  },
];

const PROPOSALS = [
  {
    title: "React Native Food Delivery App",
    amount: "₹55,000",
    status: "Under Review",
    date: "2 days ago",
  },
  {
    title: "Node.js Microservices Setup",
    amount: "₹80,000",
    status: "Pending",
    date: "3 days ago",
  },
  {
    title: "UI/UX Design for SaaS Dashboard",
    amount: "₹30,000",
    status: "Accepted",
    date: "5 days ago",
  },
  {
    title: "Python Data Pipeline & ETL",
    amount: "₹45,000",
    status: "Rejected",
    date: "1 week ago",
  },
];

const EARNINGS_DATA = [
  { month: "Sep", value: 12000 },
  { month: "Oct", value: 19000 },
  { month: "Nov", value: 15000 },
  { month: "Dec", value: 25000 },
  { month: "Jan", value: 22000 },
  { month: "Feb", value: 18000 },
  { month: "Mar", value: 32000 },
  { month: "Apr", value: 28000 },
  { month: "May", value: 38000 },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

function ProgressBar({ progress }: { progress: number }) {
  const color =
    progress >= 90
      ? "bg-emerald-500"
      : progress >= 60
      ? "bg-green-500"
      : progress >= 30
      ? "bg-amber-400"
      : "bg-blue-400";

  return (
    <div className="flex items-center gap-3">
      <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${color}`}
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="text-xs font-semibold text-gray-500 shrink-0 w-8 text-right">{progress}%</span>
    </div>
  );
}

const PROPOSAL_STATUS: Record<string, { bg: string; text: string }> = {
  Pending: { bg: "bg-gray-100", text: "text-gray-600" },
  "Under Review": { bg: "bg-blue-100", text: "text-blue-700" },
  Accepted: { bg: "bg-green-100", text: "text-green-700" },
  Rejected: { bg: "bg-red-100", text: "text-red-600" },
};

function EarningsChart({ data }: { data: { month: string; value: number }[] }) {
  const W = 760;
  const H = 200;
  const padL = 52;
  const padR = 20;
  const padT = 18;
  const padB = 38;
  const cW = W - padL - padR;
  const cH = H - padT - padB;
  const rawMax = Math.max(...data.map((d) => d.value));
  const max = Math.ceil((rawMax * 1.2) / 10000) * 10000;
  const xStep = cW / (data.length - 1);

  const pts = data.map((d, i) => ({
    x: padL + i * xStep,
    y: padT + cH - (d.value / max) * cH,
  }));

  let line = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const cp1x = pts[i - 1].x + xStep / 3;
    const cp2x = pts[i].x - xStep / 3;
    line += ` C ${cp1x.toFixed(1)} ${pts[i - 1].y.toFixed(1)}, ${cp2x.toFixed(1)} ${pts[i].y.toFixed(1)}, ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)}`;
  }

  const area =
    line +
    ` L ${pts[pts.length - 1].x.toFixed(1)} ${(padT + cH).toFixed(1)} L ${pts[0].x.toFixed(1)} ${(padT + cH).toFixed(1)} Z`;

  const yLevels = [0, 0.25, 0.5, 0.75, 1].map((f) => ({
    y: padT + cH * (1 - f),
    label: `₹${Math.round((max * f) / 1000)}k`,
  }));

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full" style={{ height: "200px" }}>
      <defs>
        <linearGradient id="earningsGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#16a34a" stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {/* Grid */}
      {yLevels.map((level, i) => (
        <g key={i}>
          <line x1={padL} y1={level.y} x2={W - padR} y2={level.y} stroke="#f3f4f6" strokeWidth="1" />
          <text x={padL - 6} y={level.y + 4} textAnchor="end" fontSize="11" fill="#9ca3af">
            {level.label}
          </text>
        </g>
      ))}

      {/* Area fill */}
      <path d={area} fill="url(#earningsGradient)" />

      {/* Line */}
      <path d={line} fill="none" stroke="#16a34a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Data points + month labels */}
      {pts.map((pt, i) => (
        <g key={i}>
          <circle cx={pt.x} cy={pt.y} r="5" fill="#16a34a" />
          <circle cx={pt.x} cy={pt.y} r="3" fill="white" />
          <text x={pt.x} y={H - 6} textAnchor="middle" fontSize="11" fill="#9ca3af">
            {data[i].month}
          </text>
        </g>
      ))}
    </svg>
  );
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const thisMonthEarnings = EARNINGS_DATA[EARNINGS_DATA.length - 1].value;
  const prevMonthEarnings = EARNINGS_DATA[EARNINGS_DATA.length - 2].value;
  const monthGrowth = (((thisMonthEarnings - prevMonthEarnings) / prevMonthEarnings) * 100).toFixed(1);
  const totalEarnings = EARNINGS_DATA.reduce((s, d) => s + d.value, 0);

  return (
    <div className="space-y-6 max-w-[1200px]">
      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">
            {getGreeting()}, Rahul 👋
          </h1>
          <p className="text-sm text-gray-400 mt-0.5">{today}</p>
        </div>
        <Link
          href="/jobs"
          className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Browse New Jobs
        </Link>
      </div>

      {/* ── Stats Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {STATS.map((stat) => (
          <div key={stat.label} className={`${stat.bg} rounded-2xl p-5 border border-white shadow-sm`}>
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${stat.iconBg} flex items-center justify-center`}>
                <svg className={`w-5 h-5 ${stat.iconColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d={stat.iconD} />
                </svg>
              </div>
              {stat.positive !== null && (
                <span
                  className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                    stat.positive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
                  }`}
                >
                  {stat.positive ? "↑" : "→"} {stat.change}
                </span>
              )}
            </div>
            <p className={`text-3xl font-extrabold ${stat.valueColor} mb-1`}>{stat.value}</p>
            <p className="text-sm font-medium text-gray-500">{stat.label}</p>
            {stat.positive === null && (
              <p className="text-xs text-gray-400 mt-1">{stat.change}</p>
            )}
          </div>
        ))}
      </div>

      {/* ── Active Jobs + Recent Proposals ── */}
      <div className="grid lg:grid-cols-[1fr_340px] gap-6">
        {/* Active Jobs */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <div>
              <h2 className="font-bold text-gray-900">Active Jobs</h2>
              <p className="text-xs text-gray-400 mt-0.5">3 jobs currently in progress</p>
            </div>
            <Link href="/dashboard/jobs" className="text-xs font-semibold text-green-600 hover:text-green-700 transition-colors">
              View All →
            </Link>
          </div>

          <div className="divide-y divide-gray-50">
            {ACTIVE_JOBS.map((job) => (
              <div key={job.id} className="px-5 py-4 hover:bg-gray-50/60 transition-colors">
                <div className="flex items-start gap-4">
                  {/* Avatar */}
                  <div
                    className={`w-10 h-10 rounded-xl ${job.avatarColor} flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-sm`}
                  >
                    {job.initials}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <div className="min-w-0">
                        <p className="font-semibold text-gray-900 text-sm truncate">{job.title}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{job.client}</p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {/* Days left */}
                        <span
                          className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                            job.daysLeft <= 3
                              ? "bg-red-100 text-red-600"
                              : job.daysLeft <= 7
                              ? "bg-amber-100 text-amber-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {job.daysLeft}d left
                        </span>
                        {/* Status */}
                        <span
                          className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                            job.status === "Review"
                              ? "bg-purple-100 text-purple-700"
                              : "bg-blue-100 text-blue-700"
                          }`}
                        >
                          {job.status}
                        </span>
                      </div>
                    </div>

                    {/* Progress */}
                    <div className="mt-3">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-xs text-gray-400">Completion</span>
                        <span className="text-xs font-semibold text-gray-600">{job.budget}</span>
                      </div>
                      <ProgressBar progress={job.progress} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Proposals */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
            <div>
              <h2 className="font-bold text-gray-900">Recent Proposals</h2>
              <p className="text-xs text-gray-400 mt-0.5">Your latest bids</p>
            </div>
            <Link href="/dashboard/proposals" className="text-xs font-semibold text-green-600 hover:text-green-700 transition-colors">
              View All →
            </Link>
          </div>

          <div className="divide-y divide-gray-50">
            {PROPOSALS.map((p, i) => {
              const badge = PROPOSAL_STATUS[p.status] ?? PROPOSAL_STATUS["Pending"];
              return (
                <div key={i} className="px-5 py-3.5 hover:bg-gray-50/60 transition-colors">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="text-sm font-medium text-gray-800 leading-snug line-clamp-2 flex-1">
                      {p.title}
                    </p>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${badge.bg} ${badge.text}`}>
                      {p.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-green-700">{p.amount}</span>
                    <span className="text-xs text-gray-400">{p.date}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* ── Earnings Overview ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 border-b border-gray-50">
          <div>
            <h2 className="font-bold text-gray-900">Earnings Overview</h2>
            <p className="text-xs text-gray-400 mt-0.5">Last 9 months</p>
          </div>
          {/* Summary pills */}
          <div className="flex items-center gap-3 flex-wrap">
            <div className="text-center px-3 py-1.5 bg-green-50 rounded-xl">
              <p className="text-xs text-gray-400">This Month</p>
              <p className="text-sm font-extrabold text-green-700">
                ₹{(thisMonthEarnings / 1000).toFixed(0)}k
              </p>
            </div>
            <div className="text-center px-3 py-1.5 bg-blue-50 rounded-xl">
              <p className="text-xs text-gray-400">Total (9 mo)</p>
              <p className="text-sm font-extrabold text-blue-700">
                ₹{(totalEarnings / 1000).toFixed(0)}k
              </p>
            </div>
            <div className="text-center px-3 py-1.5 bg-emerald-50 rounded-xl">
              <p className="text-xs text-gray-400">Growth</p>
              <p className="text-sm font-extrabold text-emerald-700">+{monthGrowth}%</p>
            </div>
          </div>
        </div>
        <div className="px-3 py-4">
          <EarningsChart data={EARNINGS_DATA} />
        </div>
      </div>
    </div>
  );
}
