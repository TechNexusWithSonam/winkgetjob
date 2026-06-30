"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { formatElapsed } from "@/lib/workTracking/format";
import TrackingSessionActionModal from "@/app/employer/components/TrackingSessionActionModal";
import TrackingSessionDetailModal, {
  type SessionActionTarget,
} from "@/app/employer/components/TrackingSessionDetailModal";

export interface TrackingSessionRow {
  sessionId: string;
  freelancerId: string;
  freelancerName: string;
  status: string;
  approvalStatus: string;
  elapsedSeconds: number;
  screenshotCount: number;
  startedAt: string;
  approvalReason?: string | null;
}

function formatCreatedAt(iso: string) {
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

interface FreelancerOption {
  seekerId: string;
  name: string;
}

interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface TrackingSessionsTableProps {
  jobId: string;
  buildApiUrl: (jobId: string, queryString: string) => string;
  showFreelancerFilter?: boolean;
  showUserNameColumn?: boolean;
  allowApproveReject?: boolean;
  sessionDetailApiUrl?: (sessionId: string) => string;
  subtitle?: string;
  onSessionsChange?: () => void;
}

const PAGE_SIZE_OPTIONS = [10, 20, 50, 100] as const;

const GRID_COLS_WITH_NAME_SELECT =
  "grid grid-cols-[2.25rem_2.5rem_minmax(5rem,1fr)_minmax(4.5rem,0.85fr)_minmax(4.5rem,0.9fr)_minmax(5rem,0.95fr)_minmax(4.5rem,0.85fr)_minmax(8rem,1.1fr)_minmax(7rem,1.2fr)] gap-2";

const GRID_COLS_NO_NAME_SELECT =
  "grid grid-cols-[2.25rem_2.5rem_minmax(4.5rem,0.85fr)_minmax(4.5rem,0.9fr)_minmax(5rem,0.95fr)_minmax(4.5rem,0.85fr)_minmax(8rem,1.1fr)_minmax(7rem,1.2fr)] gap-2";

const GRID_COLS_WITH_NAME =
  "grid grid-cols-[2.5rem_minmax(5rem,1fr)_minmax(4.5rem,0.85fr)_minmax(4.5rem,0.9fr)_minmax(5rem,0.95fr)_minmax(4.5rem,0.85fr)_minmax(8rem,1.1fr)_minmax(7rem,1.2fr)] gap-2";

const GRID_COLS_NO_NAME =
  "grid grid-cols-[2.5rem_minmax(4.5rem,0.85fr)_minmax(4.5rem,0.9fr)_minmax(5rem,0.95fr)_minmax(4.5rem,0.85fr)_minmax(8rem,1.1fr)_minmax(7rem,1.2fr)] gap-2";

function sessionEligibleForAction(session: TrackingSessionRow, action: "approve" | "reject") {
  if (session.status !== "stopped") return false;
  if (action === "approve") {
    return session.approvalStatus === "pending" || session.approvalStatus === "rejected";
  }
  return session.approvalStatus === "pending" || session.approvalStatus === "approved";
}

export default function TrackingSessionsTable({
  jobId,
  buildApiUrl,
  showFreelancerFilter = true,
  showUserNameColumn = true,
  allowApproveReject = true,
  sessionDetailApiUrl,
  subtitle = "All tracking for this job across freelancers",
  onSessionsChange,
}: TrackingSessionsTableProps) {
  const [sessions, setSessions] = useState<TrackingSessionRow[]>([]);
  const [freelancers, setFreelancers] = useState<FreelancerOption[]>([]);
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 10, total: 0, totalPages: 1 });
  const [loading, setLoading] = useState(true);

  const [freelancerId, setFreelancerId] = useState("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [approvalFilter, setApprovalFilter] = useState("all");
  const [applied, setApplied] = useState({
    freelancerId: "all",
    fromDate: "",
    toDate: "",
    approvalFilter: "all",
  });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [sessionDetail, setSessionDetail] = useState<{ sessionId: string; freelancerName: string } | null>(null);
  const [actionSession, setActionSession] = useState<SessionActionTarget | null>(null);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [bulkLoading, setBulkLoading] = useState(false);
  const [bulkMessage, setBulkMessage] = useState<string | null>(null);
  const selectAllRef = useRef<HTMLInputElement>(null);

  const gridCols = allowApproveReject
    ? (showUserNameColumn ? GRID_COLS_WITH_NAME_SELECT : GRID_COLS_NO_NAME_SELECT)
    : (showUserNameColumn ? GRID_COLS_WITH_NAME : GRID_COLS_NO_NAME);
  const tableMinWidth = allowApproveReject
    ? (showUserNameColumn ? "min-w-[900px]" : "min-w-[780px]")
    : (showUserNameColumn ? "min-w-[880px]" : "min-w-[760px]");
  const filterCols = showFreelancerFilter ? "lg:grid-cols-4" : "lg:grid-cols-3";

  const loadSessions = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(pageSize),
        approvalStatus: applied.approvalFilter,
      });
      if (showFreelancerFilter && applied.freelancerId !== "all") {
        params.set("freelancerId", applied.freelancerId);
      }
      if (applied.fromDate) params.set("fromDate", applied.fromDate);
      if (applied.toDate) params.set("toDate", applied.toDate);

      const res = await fetch(buildApiUrl(jobId, params.toString()), {
        credentials: "include",
        cache: "no-store",
      });
      const data = await res.json();
      if (data.success) {
        setSessions(data.sessions ?? []);
        setFreelancers(data.freelancers ?? []);
        setPagination(data.pagination ?? { page: 1, limit: 10, total: 0, totalPages: 1 });
      }
    } finally {
      setLoading(false);
    }
  }, [jobId, page, pageSize, applied, buildApiUrl, showFreelancerFilter]);

  useEffect(() => {
    loadSessions();
  }, [loadSessions]);

  useEffect(() => {
    setSelectedIds(new Set());
    setBulkMessage(null);
  }, [page, pageSize, applied]);

  const pageSessionIds = sessions.map((s) => s.sessionId);
  const allPageSelected = pageSessionIds.length > 0 && pageSessionIds.every((id) => selectedIds.has(id));
  const somePageSelected = pageSessionIds.some((id) => selectedIds.has(id)) && !allPageSelected;

  useEffect(() => {
    if (selectAllRef.current) {
      selectAllRef.current.indeterminate = somePageSelected;
    }
  }, [somePageSelected, sessions]);

  function toggleSelectAllOnPage() {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (allPageSelected) {
        pageSessionIds.forEach((id) => next.delete(id));
      } else {
        pageSessionIds.forEach((id) => next.add(id));
      }
      return next;
    });
  }

  function toggleSelectOne(sessionId: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(sessionId)) next.delete(sessionId);
      else next.add(sessionId);
      return next;
    });
  }

  async function runBulkAction(action: "approve" | "reject") {
    const selected = sessions.filter((s) => selectedIds.has(s.sessionId));
    const eligible = selected.filter((s) => sessionEligibleForAction(s, action));
    if (eligible.length === 0) {
      setBulkMessage(`No selected sessions can be ${action === "approve" ? "approved" : "rejected"}.`);
      return;
    }
    const pastTense = action === "approve" ? "approved" : "rejected";
    if (!window.confirm(`${action === "approve" ? "Approve" : "Reject"} ${eligible.length} session(s)?`)) {
      return;
    }

    setBulkLoading(true);
    setBulkMessage(null);
    try {
      const results = await Promise.allSettled(
        eligible.map((s) =>
          fetch(`/api/employer/work-tracking/sessions/${encodeURIComponent(s.sessionId)}/${action}`, {
            method: "PATCH",
            credentials: "include",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({}),
          }),
        ),
      );
      const succeeded = results.filter((r) => r.status === "fulfilled" && r.value.ok).length;
      const failed = eligible.length - succeeded;
      setBulkMessage(
        failed === 0
          ? `${succeeded} session(s) ${pastTense}.`
          : `${succeeded} ${pastTense}, ${failed} failed.`,
      );
      setSelectedIds(new Set());
      handleActionComplete();
    } finally {
      setBulkLoading(false);
    }
  }

  function applyFilters() {
    setApplied({ freelancerId, fromDate, toDate, approvalFilter });
    setPage(1);
  }

  function clearFilters() {
    const empty = { freelancerId: "all", fromDate: "", toDate: "", approvalFilter: "all" };
    setFreelancerId(empty.freelancerId);
    setFromDate(empty.fromDate);
    setToDate(empty.toDate);
    setApprovalFilter(empty.approvalFilter);
    setApplied(empty);
    setPage(1);
  }

  function handleActionComplete() {
    loadSessions();
    onSessionsChange?.();
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h2 className="font-bold text-slate-900">Tracking Sessions</h2>
        <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
      </div>

      <div className="px-5 py-4 border-b border-slate-100 bg-slate-50/50">
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${filterCols} gap-3`}>
          {showFreelancerFilter && (
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Freelancer</label>
              <select
                value={freelancerId}
                onChange={(e) => setFreelancerId(e.target.value)}
                className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-green-500/30"
              >
                <option value="all">All users</option>
                {freelancers.map((f) => (
                  <option key={f.seekerId} value={f.seekerId}>{f.name}</option>
                ))}
              </select>
            </div>
          )}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">From date</label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-green-500/30"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">To date</label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-green-500/30"
            />
          </div>
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Approval status</label>
            <select
              value={approvalFilter}
              onChange={(e) => setApprovalFilter(e.target.value)}
              className="w-full text-sm border border-slate-200 rounded-lg px-3 py-2 bg-white outline-none focus:ring-2 focus:ring-green-500/30"
            >
              <option value="all">All</option>
              <option value="approved">Approved</option>
              <option value="not_approved">Not approved</option>
            </select>
          </div>
        </div>
        <div className="flex gap-2 mt-3">
          <button
            type="button"
            onClick={applyFilters}
            className="text-xs font-bold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
          >
            Apply filters
          </button>
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-semibold text-slate-600 border border-slate-200 hover:bg-white px-4 py-2 rounded-lg"
          >
            Clear
          </button>
        </div>
      </div>

      {allowApproveReject && selectedIds.size > 0 && (
        <div className="px-5 py-3 border-b border-green-100 bg-green-50/60 flex flex-wrap items-center gap-3">
          <span className="text-sm font-semibold text-slate-700">
            {selectedIds.size} selected
          </span>
          <button
            type="button"
            disabled={bulkLoading}
            onClick={() => runBulkAction("approve")}
            className="text-xs font-bold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg disabled:opacity-50"
          >
            {bulkLoading ? "Processing…" : "Approve All"}
          </button>
          <button
            type="button"
            disabled={bulkLoading}
            onClick={() => runBulkAction("reject")}
            className="text-xs font-bold text-red-600 border border-red-200 bg-white hover:bg-red-50 px-4 py-2 rounded-lg disabled:opacity-50"
          >
            Reject All
          </button>
          <button
            type="button"
            disabled={bulkLoading}
            onClick={() => {
              setSelectedIds(new Set());
              setBulkMessage(null);
            }}
            className="text-xs font-semibold text-slate-600 hover:text-slate-800"
          >
            Clear selection
          </button>
          {bulkMessage && (
            <span className="text-xs text-slate-600">{bulkMessage}</span>
          )}
        </div>
      )}

      <div className="px-5 py-4 overflow-x-auto">
        <div className={tableMinWidth}>
          <div className={`${gridCols} px-3 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-wide border-b border-slate-200`}>
            {allowApproveReject && (
              <span className="flex flex-col items-center gap-1 leading-none">
                <span>#</span>
                <input
                  ref={selectAllRef}
                  type="checkbox"
                  checked={allPageSelected}
                  onChange={toggleSelectAllOnPage}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-green-600 focus:ring-green-500/30"
                  aria-label="Select all on this page"
                />
              </span>
            )}
            <span>S.no</span>
            {showUserNameColumn && <span>User Name</span>}
            <span>Session Time</span>
            <span>Session Running Status</span>
            <span>Session Approved Status</span>
            <span>Number Of Screenshots</span>
            <span>Created At</span>
            <span className="text-right">Actions</span>
          </div>

          {loading ? (
            <div className="space-y-2 mt-2">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-12 bg-slate-100 rounded-lg animate-pulse" />
              ))}
            </div>
          ) : sessions.length === 0 ? (
            <p className="text-sm text-slate-500 text-center py-10">No tracking sessions match your filters.</p>
          ) : (
            <div className="space-y-1.5 mt-1.5">
              {sessions.map((s, idx) => (
                <div key={s.sessionId} className={`${gridCols} items-center text-sm bg-slate-50 rounded-lg px-3 py-2`}>
                  {allowApproveReject && (
                    <span className="flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={selectedIds.has(s.sessionId)}
                        onChange={() => toggleSelectOne(s.sessionId)}
                        className="h-3.5 w-3.5 rounded border-slate-300 text-green-600 focus:ring-green-500/30"
                        aria-label={`Select session ${(page - 1) * pageSize + idx + 1}`}
                      />
                    </span>
                  )}
                  <span className="text-xs font-semibold text-slate-500 tabular-nums">
                    {(page - 1) * pageSize + idx + 1}
                  </span>
                  {showUserNameColumn && (
                    <span className="text-xs font-semibold text-slate-800 truncate">{s.freelancerName}</span>
                  )}
                  <span className="font-mono text-xs font-semibold text-slate-700">{formatElapsed(s.elapsedSeconds)}</span>
                  <span className="text-xs text-slate-500 capitalize">{s.status}</span>
                  <span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${
                      s.approvalStatus === "approved" ? "bg-green-100 text-green-700"
                        : s.approvalStatus === "rejected" ? "bg-red-100 text-red-600"
                          : "bg-amber-100 text-amber-700"
                    }`}>
                      {s.approvalStatus}
                    </span>
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {s.screenshotCount} screenshot{s.screenshotCount === 1 ? "" : "s"}
                  </span>
                  <span className="text-[10px] text-slate-500 leading-tight">
                    {s.startedAt ? formatCreatedAt(s.startedAt) : "—"}
                  </span>
                  <div className="flex gap-1.5 flex-wrap justify-end">
                    <button
                      type="button"
                      onClick={() => setSessionDetail({ sessionId: s.sessionId, freelancerName: s.freelancerName })}
                      className="text-[10px] font-bold text-blue-700 border border-blue-200 bg-blue-50 hover:bg-blue-100 px-2.5 py-1 rounded-md"
                    >
                      View Detail
                    </button>
                    {allowApproveReject && s.status === "stopped" && (s.approvalStatus === "pending" || s.approvalStatus === "rejected") && (
                      <button
                        type="button"
                        onClick={() => setActionSession({
                          sessionId: s.sessionId,
                          freelancerName: s.freelancerName,
                          approvalStatus: s.approvalStatus,
                          status: s.status,
                        })}
                        className="text-[10px] font-bold text-white bg-green-600 hover:bg-green-700 px-2.5 py-1 rounded-md"
                      >
                        Approve
                      </button>
                    )}
                    {allowApproveReject && s.status === "stopped" && (s.approvalStatus === "pending" || s.approvalStatus === "approved") && (
                      <button
                        type="button"
                        onClick={() => setActionSession({
                          sessionId: s.sessionId,
                          freelancerName: s.freelancerName,
                          approvalStatus: s.approvalStatus,
                          status: s.status,
                        })}
                        className="text-[10px] font-bold text-red-600 border border-red-200 hover:bg-red-50 px-2.5 py-1 rounded-md"
                      >
                        Reject
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {pagination.total > 0 && (
        <div className="px-5 py-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs text-slate-500">
              Page {pagination.page} of {pagination.totalPages} · {pagination.total} session{pagination.total === 1 ? "" : "s"}
            </p>
            <div className="flex items-center gap-2">
              <label className="text-xs text-slate-500 font-semibold">Rows per page</label>
              <select
                value={pageSize}
                onChange={(e) => {
                  setPageSize(Number(e.target.value));
                  setPage(1);
                }}
                className="text-xs border border-slate-200 rounded-lg px-2 py-1.5 bg-white outline-none focus:ring-2 focus:ring-green-500/30"
              >
                {PAGE_SIZE_OPTIONS.map((n) => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              disabled={page <= 1 || loading}
              onClick={() => setPage((p) => p - 1)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50"
            >
              Previous
            </button>
            <button
              type="button"
              disabled={page >= pagination.totalPages || loading}
              onClick={() => setPage((p) => p + 1)}
              className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50"
            >
              Next
            </button>
          </div>
        </div>
      )}

      {sessionDetail && (
        <TrackingSessionDetailModal
          sessionId={sessionDetail.sessionId}
          freelancerName={sessionDetail.freelancerName}
          detailApiUrl={
            sessionDetailApiUrl
              ? sessionDetailApiUrl(sessionDetail.sessionId)
              : undefined
          }
          readOnly={!allowApproveReject}
          onClose={() => setSessionDetail(null)}
          onRequestAction={allowApproveReject ? (session) => {
            setSessionDetail(null);
            setActionSession(session);
          } : undefined}
        />
      )}

      {allowApproveReject && actionSession && (
        <TrackingSessionActionModal
          sessionId={actionSession.sessionId}
          freelancerName={actionSession.freelancerName}
          approvalStatus={actionSession.approvalStatus}
          status={actionSession.status}
          onClose={() => setActionSession(null)}
          onComplete={handleActionComplete}
        />
      )}
    </div>
  );
}
