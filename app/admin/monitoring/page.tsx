"use client";

import { useEffect, useState } from "react";
import { useAdminRole, type AdminRole } from "../admin-context";

interface SystemService { name: string; status: string; latency: string; uptime: string; }
interface UserEvent { time: string; user: string; event: string; type: string; }
interface JobCategory { category: string; count: number; pct: number; }
interface TxnMetric { label: string; value: string; sub: string; }
interface RegTrend { day: string; freelancers: number; employers: number; }

const accentColor: Record<AdminRole, string> = { Admin: "text-sky-600", Moderator: "text-amber-600", Finance: "text-emerald-600" };
const accentBg: Record<AdminRole, string> = { Admin: "bg-sky-50", Moderator: "bg-amber-50", Finance: "bg-emerald-50" };
const barColor: Record<AdminRole, string> = { Admin: "bg-sky-500", Moderator: "bg-amber-500", Finance: "bg-emerald-500" };

const eventTypeColor: Record<string, string> = {
  register: "bg-emerald-100 text-emerald-600",
  job: "bg-blue-100 text-blue-600",
  proposal: "bg-violet-100 text-violet-600",
  payment: "bg-teal-100 text-teal-600",
  security: "bg-red-100 text-red-600",
  milestone: "bg-amber-100 text-amber-600",
  review: "bg-slate-100 text-slate-600",
};

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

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
  const [services, setServices] = useState<SystemService[]>([]);
  const [operational, setOperational] = useState(0);
  const [txnMetrics, setTxnMetrics] = useState<TxnMetric[]>([]);
  const [userEvents, setUserEvents] = useState<UserEvent[]>([]);
  const [jobCategories, setJobCategories] = useState<JobCategory[]>([]);
  const [regTrend, setRegTrend] = useState<RegTrend[]>([]);
  const [loading, setLoading] = useState(true);

  const showFinancials = can("payments.view");
  const showUserActivity = role !== "Finance";

  useEffect(() => {
    fetch("/api/admin/monitoring")
      .then((r) => r.json())
      .then((d) => {
        setServices(d.services ?? []);
        setOperational(d.operationalCount ?? 0);
        setTxnMetrics(d.txnMetrics ?? []);
        setUserEvents(d.userEvents ?? []);
        setJobCategories(d.jobCategories ?? []);
        setRegTrend(d.registrationTrend ?? []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Platform Monitoring</h1>
        <p className="text-sm text-slate-400 mt-0.5">
          {role === "Finance" ? "Financial transaction activity and system health" : role === "Moderator" ? "User activity, job postings, and system status" : "Full platform activity overview"}
        </p>
      </div>

      {/* System health */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">System Health</h2>
          {!loading && <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2.5 py-1 rounded-full">{operational}/{services.length} Operational</span>}
        </div>
        {loading ? (
          <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {[...Array(6)].map((_, i) => <Skeleton key={i} className="h-14" />)}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-100">
            {services.map((svc) => (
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
        )}
      </div>

      {/* Finance metrics */}
      {showFinancials ? (
        loading ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-24" />)}</div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {txnMetrics.map((m) => (
              <div key={m.label} className="bg-white rounded-2xl p-5 shadow-sm border border-slate-100">
                <p className={`text-xl font-extrabold ${accentColor[role]}`}>{m.value}</p>
                <p className="text-sm font-semibold text-slate-700 mt-1">{m.label}</p>
                <p className="text-xs text-slate-400 mt-0.5">{m.sub}</p>
              </div>
            ))}
          </div>
        )
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-100"><h2 className="font-bold text-slate-800">Transaction Metrics</h2></div>
          <AccessRestricted section="Financial transaction data" />
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* User activity */}
        {showUserActivity ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Live User Activity</h2>
              <p className="text-xs text-slate-400 mt-0.5">Last 20 platform events</p>
            </div>
            {loading ? (
              <div className="p-4 space-y-2">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-10" />)}</div>
            ) : (
              <ul className="divide-y divide-slate-50">
                {userEvents.map((e, i) => (
                  <li key={i} className="flex items-start gap-3 px-5 py-3">
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md shrink-0 mt-0.5 ${eventTypeColor[e.type] ?? "bg-slate-100 text-slate-600"}`}>{e.type}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-slate-700"><span className="font-semibold">{e.user}</span> — {e.event}</p>
                      <p className="text-xs text-slate-400">{e.time}</p>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100"><h2 className="font-bold text-slate-800">Live User Activity</h2></div>
            <AccessRestricted section="User activity data" />
          </div>
        )}

        {/* Job categories */}
        {showUserActivity ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100">
              <h2 className="font-bold text-slate-800">Job Postings by Category</h2>
              <p className="text-xs text-slate-400 mt-0.5">Active listings this week</p>
            </div>
            {loading ? (
              <div className="p-5 space-y-3">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-8" />)}</div>
            ) : (
              <div className="p-5 space-y-4">
                {jobCategories.map((j) => (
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
            )}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="px-5 py-4 border-b border-slate-100"><h2 className="font-bold text-slate-800">Job Activity</h2></div>
            <AccessRestricted section="Job posting data" />
          </div>
        )}
      </div>

      {/* Registration trend */}
      {showUserActivity && !loading && regTrend.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
          <h2 className="font-bold text-slate-800 mb-1">User Registration Trend (Last 7 Days)</h2>
          <p className="text-xs text-slate-400 mb-4">Freelancers vs Employers</p>
          <div className="flex items-end gap-2 h-24">
            {regTrend.map(({ day, freelancers, employers }) => (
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
