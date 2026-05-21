"use client";

import { useEffect, useState, useCallback } from "react";

type Role = "Super Admin" | "Admin" | "Moderator" | "Finance";
type Status = "Active" | "Inactive" | "Suspended";

interface Admin {
  id: string;
  name: string;
  email: string;
  role: Role;
  status: Status;
  last_login: string;
  actions_count: number;
  created_at: string;
  permissions: string[];
}

const roleColor: Record<Role, string> = {
  "Super Admin": "bg-violet-100 text-violet-700",
  "Admin": "bg-blue-100 text-blue-700",
  "Moderator": "bg-amber-100 text-amber-700",
  "Finance": "bg-emerald-100 text-emerald-700",
};

const statusColor: Record<Status, string> = {
  "Active": "bg-emerald-100 text-emerald-700",
  "Inactive": "bg-slate-100 text-slate-500",
  "Suspended": "bg-red-100 text-red-600",
};

type ModalState = { type: "create" } | { type: "deactivate"; admin: Admin } | { type: "permissions"; admin: Admin } | null;

function formatLogin(iso: string) {
  if (iso === "Never") return "Never";
  const d = new Date(iso);
  const now = new Date();
  const diffH = Math.floor((now.getTime() - d.getTime()) / 3600000);
  if (diffH < 1) return "Just now";
  if (diffH < 24) return `Today, ${d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`;
  if (diffH < 48) return `Yesterday`;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function AdminsPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [rolePerms, setRolePerms] = useState<Record<Role, string[]>>({} as Record<Role, string[]>);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<ModalState>(null);
  const [newAdmin, setNewAdmin] = useState({ name: "", email: "", role: "Moderator" as Role });
  const [submitting, setSubmitting] = useState(false);

  const loadData = useCallback(() => {
    setLoading(true);
    Promise.all([
      fetch("/api/super-admin/admins").then((r) => r.json()),
      fetch("/api/super-admin/admins/roles").then((r) => r.json()),
    ])
      .then(([adminsRes, rolesRes]) => {
        setAdmins(adminsRes.data ?? []);
        setRolePerms(rolesRes.roles ?? {});
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  async function toggleStatus(admin: Admin) {
    const newStatus = admin.status === "Active" ? "Suspended" : "Active";
    await fetch(`/api/super-admin/admins/${admin.id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: newStatus }),
    });
    setAdmins((prev) => prev.map((a) => a.id === admin.id ? { ...a, status: newStatus } : a));
    setModal(null);
  }

  async function createAdmin() {
    if (!newAdmin.name || !newAdmin.email) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/super-admin/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newAdmin),
      });
      if (res.ok) {
        const created = await res.json();
        setAdmins((prev) => [created, ...prev]);
        setNewAdmin({ name: "", email: "", role: "Moderator" });
        setModal(null);
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Admin Accounts</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage admin roles, permissions, and access</p>
        </div>
        <button
          onClick={() => setModal({ type: "create" })}
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          New Admin
        </button>
      </div>

      {/* Role permission summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {loading
          ? [...Array(4)].map((_, i) => <Skeleton key={i} className="h-28" />)
          : (Object.entries(rolePerms) as [Role, string[]][]).map(([role, perms]) => (
            <div key={role} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-100">
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${roleColor[role]}`}>{role}</span>
              <ul className="mt-3 space-y-1">
                {perms.slice(0, 3).map((p) => (
                  <li key={p} className="text-xs text-slate-500 flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-slate-300 rounded-full" />
                    {p}
                  </li>
                ))}
                {perms.length > 3 && <li className="text-xs text-slate-400">+{perms.length - 3} more</li>}
              </ul>
            </div>
          ))}
      </div>

      {/* Admins table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-800">All Admin Accounts ({admins.length})</h2>
        </div>
        {loading ? (
          <div className="p-6 space-y-3">{[...Array(5)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <th className="text-left px-6 py-3">Admin</th>
                  <th className="text-left px-6 py-3">Role</th>
                  <th className="text-left px-6 py-3">Status</th>
                  <th className="text-left px-6 py-3">Last Login</th>
                  <th className="text-left px-6 py-3">Actions Logged</th>
                  <th className="text-left px-6 py-3">Since</th>
                  <th className="text-left px-6 py-3">Controls</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {admins.map((admin) => (
                  <tr key={admin.id} className="hover:bg-slate-50/60 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-sm text-white shrink-0 ${
                          admin.role === "Super Admin" ? "bg-gradient-to-br from-violet-500 to-indigo-600" :
                          admin.role === "Admin" ? "bg-gradient-to-br from-blue-500 to-blue-600" :
                          admin.role === "Finance" ? "bg-gradient-to-br from-emerald-500 to-teal-600" :
                          "bg-gradient-to-br from-amber-500 to-orange-500"
                        }`}>
                          {admin.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                        </div>
                        <div>
                          <p className="font-semibold text-slate-800">{admin.name}</p>
                          <p className="text-xs text-slate-400">{admin.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${roleColor[admin.role]}`}>{admin.role}</span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${statusColor[admin.status]}`}>{admin.status}</span>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{formatLogin(admin.last_login)}</td>
                    <td className="px-6 py-4 text-slate-700 font-semibold">{admin.actions_count.toLocaleString()}</td>
                    <td className="px-6 py-4 text-slate-400">{formatDate(admin.created_at)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setModal({ type: "permissions", admin })}
                          className="text-xs font-semibold text-violet-600 hover:text-violet-800 px-2.5 py-1.5 rounded-lg hover:bg-violet-50 transition-colors"
                        >
                          Permissions
                        </button>
                        {admin.role !== "Super Admin" && (
                          <button
                            onClick={() => setModal({ type: "deactivate", admin })}
                            className={`text-xs font-semibold px-2.5 py-1.5 rounded-lg transition-colors ${
                              admin.status === "Active"
                                ? "text-red-600 hover:text-red-800 hover:bg-red-50"
                                : "text-emerald-600 hover:text-emerald-800 hover:bg-emerald-50"
                            }`}
                          >
                            {admin.status === "Active" ? "Suspend" : "Restore"}
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* ── Modals ── */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setModal(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={(e) => e.stopPropagation()}>

            {modal.type === "create" && (
              <div className="p-6">
                <h3 className="text-lg font-extrabold text-slate-800 mb-1">Create Admin Account</h3>
                <p className="text-sm text-slate-400 mb-5">A welcome email with setup instructions will be sent.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Full Name</label>
                    <input
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                      placeholder="e.g. Raj Kumar"
                      value={newAdmin.name}
                      onChange={(e) => setNewAdmin((p) => ({ ...p, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Email Address</label>
                    <input
                      type="email"
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                      placeholder="name@winkgetjob.com"
                      value={newAdmin.email}
                      onChange={(e) => setNewAdmin((p) => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Role</label>
                    <select
                      className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500"
                      value={newAdmin.role}
                      onChange={(e) => setNewAdmin((p) => ({ ...p, role: e.target.value as Role }))}
                    >
                      {(["Admin", "Moderator", "Finance"] as Role[]).map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                  {rolePerms[newAdmin.role] && (
                    <div className="p-3 bg-violet-50 rounded-xl">
                      <p className="text-xs font-bold text-violet-700 mb-1">Permissions for {newAdmin.role}:</p>
                      <ul className="space-y-0.5">
                        {rolePerms[newAdmin.role].map((p) => (
                          <li key={p} className="text-xs text-violet-600 flex items-center gap-1.5">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setModal(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
                  <button onClick={createAdmin} disabled={submitting} className="flex-1 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-60">
                    {submitting ? "Creating…" : "Create Account"}
                  </button>
                </div>
              </div>
            )}

            {modal.type === "deactivate" && (
              <div className="p-6">
                <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.7} d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                  </svg>
                </div>
                <h3 className="text-lg font-extrabold text-slate-800 text-center mb-1">
                  {modal.admin.status === "Active" ? "Suspend Account" : "Restore Account"}
                </h3>
                <p className="text-sm text-slate-500 text-center mb-6">
                  {modal.admin.status === "Active"
                    ? `This will immediately revoke ${modal.admin.name}'s access. They will be unable to log in.`
                    : `This will restore ${modal.admin.name}'s access with their existing role and permissions.`}
                </p>
                <div className="flex gap-3">
                  <button onClick={() => setModal(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
                  <button
                    onClick={() => toggleStatus(modal.admin)}
                    className={`flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-colors ${
                      modal.admin.status === "Active" ? "bg-red-600 hover:bg-red-700" : "bg-emerald-600 hover:bg-emerald-700"
                    }`}
                  >
                    {modal.admin.status === "Active" ? "Suspend" : "Restore"}
                  </button>
                </div>
              </div>
            )}

            {modal.type === "permissions" && (
              <div className="p-6">
                <h3 className="text-lg font-extrabold text-slate-800 mb-1">{modal.admin.name}</h3>
                <p className="text-sm text-slate-400 mb-4">
                  {modal.admin.email} · <span className={`font-semibold ${roleColor[modal.admin.role]} px-1.5 py-0.5 rounded-md text-xs`}>{modal.admin.role}</span>
                </p>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">Granted Permissions</p>
                <ul className="space-y-2">
                  {(rolePerms[modal.admin.role] ?? modal.admin.permissions).map((perm) => (
                    <li key={perm} className="flex items-center gap-3 p-2.5 bg-slate-50 rounded-xl">
                      <div className="w-6 h-6 rounded-lg bg-violet-100 flex items-center justify-center shrink-0">
                        <svg className="w-3.5 h-3.5 text-violet-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                      </div>
                      <span className="text-sm text-slate-700 font-medium">{perm}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={() => setModal(null)} className="w-full mt-5 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Close</button>
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}
