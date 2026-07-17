"use client";

import { useEffect, useState, useCallback } from "react";

type TicketStatus = "Open" | "In Progress" | "Resolved";

interface ContactTicket {
  id: string;
  ticketId: string;
  name: string;
  email: string;
  phone: string;
  department: string;
  subject: string;
  message: string;
  status: TicketStatus;
  createdAt: string;
}

interface TicketCounts {
  open: number;
  in_progress: number;
  resolved: number;
}

const statusColor: Record<TicketStatus, string> = {
  "Open": "bg-blue-100 text-blue-700",
  "In Progress": "bg-amber-100 text-amber-700",
  "Resolved": "bg-emerald-100 text-emerald-700",
};

function fmtDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function ContactMessagesPage() {
  const [tickets, setTickets] = useState<ContactTicket[]>([]);
  const [counts, setCounts] = useState<TicketCounts>({ open: 0, in_progress: 0, resolved: 0 });
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<ContactTicket | null>(null);
  const [filterStatus, setFilterStatus] = useState<TicketStatus | "All">("All");
  const [search, setSearch] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const loadTickets = useCallback(() => {
    setLoading(true);
    const params = new URLSearchParams({ limit: "50" });
    if (search.trim()) params.set("search", search.trim());
    fetch(`/api/super-admin/contact?${params.toString()}`)
      .then((r) => r.json())
      .then((res) => {
        setTickets(res.data ?? []);
        if (res.counts) setCounts(res.counts);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [search]);

  useEffect(() => { loadTickets(); }, [loadTickets]);

  async function updateStatus(id: string, status: TicketStatus) {
    setSubmitting(true);
    const res = await fetch(`/api/super-admin/contact/${id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    }).then((r) => r.json());
    const updated = res.data as ContactTicket | undefined;
    if (updated) {
      setTickets((prev) => prev.map((t) => t.id === id ? updated : t));
      setActive(updated);
      loadTickets();
    }
    setSubmitting(false);
  }

  const filtered = filterStatus === "All" ? tickets : tickets.filter((t) => t.status === filterStatus);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Contact Messages</h1>
        <p className="text-sm text-slate-400 mt-0.5">Messages submitted through the public /contact form</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Open", count: counts.open, color: "blue" },
          { label: "In Progress", count: counts.in_progress, color: "amber" },
          { label: "Resolved", count: counts.resolved, color: "emerald" },
        ].map(({ label, count, color }) => (
          <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100 text-center">
            {loading ? <Skeleton className="h-8 mb-1" /> : <p className={`text-2xl font-extrabold text-${color}-600`}>{count}</p>}
            <p className="text-xs font-semibold text-slate-500 mt-1">{label}</p>
          </div>
        ))}
      </div>

      {/* Filter tabs + search */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {(["All", "Open", "In Progress", "Resolved"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3.5 py-1.5 rounded-xl text-sm font-semibold transition-colors ${filterStatus === s ? "bg-violet-600 text-white" : "bg-white text-slate-500 border border-slate-200 hover:border-violet-300 hover:text-violet-600"}`}
            >
              {s}
            </button>
          ))}
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, email, subject, ticket ID…"
          className="px-3.5 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-400 text-slate-800 placeholder-slate-400 sm:w-72"
        />
      </div>

      {/* Tickets table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(7)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : filtered.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">No contact messages found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="text-left px-6 py-3">Ticket</th>
                  <th className="text-left px-6 py-3">From</th>
                  <th className="text-left px-6 py-3">Department</th>
                  <th className="text-left px-6 py-3">Subject</th>
                  <th className="text-left px-6 py-3">Received</th>
                  <th className="text-left px-6 py-3">Status</th>
                  <th className="text-left px-6 py-3">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filtered.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-800">{t.ticketId}</td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-800">{t.name}</p>
                      <p className="text-xs text-slate-400">{t.email}</p>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{t.department}</td>
                    <td className="px-6 py-4 max-w-[220px] truncate text-slate-700">{t.subject}</td>
                    <td className="px-6 py-4 text-slate-400">{fmtDate(t.createdAt)}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[t.status]}`}>{t.status}</span>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setActive(t)}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg text-violet-600 hover:bg-violet-50 hover:text-violet-800 transition-colors"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail drawer */}
      {active && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-end" onClick={() => setActive(null)}>
          <div className="h-full w-full max-w-lg bg-white shadow-2xl flex flex-col overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-5 border-b border-slate-100">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-lg font-extrabold text-slate-800">{active.ticketId}</span>
                    <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[active.status]}`}>{active.status}</span>
                  </div>
                  <p className="text-sm text-slate-500">{fmtDate(active.createdAt)}</p>
                </div>
                <button onClick={() => setActive(null)} className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>

            <div className="flex-1 p-6 space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-blue-50 rounded-xl">
                  <p className="text-xs font-bold text-blue-600 uppercase mb-1">From</p>
                  <p className="text-sm font-semibold text-slate-800">{active.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{active.email}</p>
                  {active.phone && <p className="text-xs text-slate-500">{active.phone}</p>}
                </div>
                <div className="p-3 bg-emerald-50 rounded-xl">
                  <p className="text-xs font-bold text-emerald-600 uppercase mb-1">Department</p>
                  <p className="text-sm font-semibold text-slate-800">{active.department}</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Subject</p>
                <p className="text-sm font-semibold text-slate-800">{active.subject}</p>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Message</p>
                <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-xl leading-relaxed whitespace-pre-wrap">{active.message}</p>
              </div>

              <div className="pt-2">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Update Status</p>
                <div className="flex gap-2">
                  {(["Open", "In Progress", "Resolved"] as TicketStatus[]).map((s) => (
                    <button
                      key={s}
                      onClick={() => updateStatus(active.id, s)}
                      disabled={submitting || active.status === s}
                      className={`flex-1 px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${active.status === s ? "bg-violet-600 text-white" : "border border-slate-200 text-slate-600 hover:border-violet-300 hover:text-violet-600"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
