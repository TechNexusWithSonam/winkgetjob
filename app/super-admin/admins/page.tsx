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
  password?: string;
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

type ModalState =
  | { type: "create" }
  | { type: "edit"; admin: Admin }
  | { type: "deactivate"; admin: Admin }
  | { type: "permissions"; admin: Admin }
  | null;

function formatLogin(iso: string) {
  if (iso === "Never") return "Never";
  const d = new Date(iso);
  const now = new Date();
  const diffH = Math.floor((now.getTime() - d.getTime()) / 3600000);
  if (diffH < 1) return "Just now";
  if (diffH < 24) return `Today, ${d.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`;
  if (diffH < 48) return "Yesterday";
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function generatePassword(): string {
  const upper = "ABCDEFGHJKLMNPQRSTUVWXYZ";
  const lower = "abcdefghjkmnpqrstuvwxyz";
  const digits = "23456789";
  const special = "@#$!%*?&";
  const all = upper + lower + digits + special;
  const rand = (s: string) => s[Math.floor(Math.random() * s.length)];
  const base = [rand(upper), rand(lower), rand(digits), rand(special)];
  for (let i = 0; i < 8; i++) base.push(rand(all));
  return base.sort(() => Math.random() - 0.5).join("");
}

function PasswordField({
  value, onChange, placeholder = "••••••••", label, hint,
}: {
  value: string; onChange: (v: string) => void;
  placeholder?: string; label: string; hint?: string;
}) {
  const [show, setShow] = useState(false);
  return (
    <div>
      <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">{label}</label>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type={show ? "text" : "password"}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className="w-full border border-slate-200 rounded-xl px-4 py-2.5 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 font-mono"
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            tabIndex={-1}
          >
            {show ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
            ) : (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
            )}
          </button>
        </div>
        <button
          type="button"
          onClick={() => onChange(generatePassword())}
          title="Generate secure password"
          className="px-3 py-2.5 text-xs font-semibold border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 whitespace-nowrap transition-colors"
        >
          Generate
        </button>
      </div>
      {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
    </div>
  );
}

export default function AdminsPage() {
  const [admins, setAdmins] = useState<Admin[]>([]);
  const [rolePerms, setRolePerms] = useState<Record<Role, string[]>>({} as Record<Role, string[]>);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<ModalState>(null);
  const [submitting, setSubmitting] = useState(false);

  // create form
  const [newAdmin, setNewAdmin] = useState({ name: "", email: "", role: "Moderator" as Role, password: "" });
  const [createdPassword, setCreatedPassword] = useState<string | null>(null);

  // edit form
  const [editForm, setEditForm] = useState({ name: "", email: "", role: "Moderator" as Role, password: "" });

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

  function openEdit(admin: Admin) {
    setEditForm({ name: admin.name, email: admin.email, role: admin.role, password: "" });
    setModal({ type: "edit", admin });
  }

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
    if (!newAdmin.name || !newAdmin.email || !newAdmin.password) return;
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
        setCreatedPassword(newAdmin.password);
        setNewAdmin({ name: "", email: "", role: "Moderator", password: "" });
        setModal(null);
      }
    } finally {
      setSubmitting(false);
    }
  }

  async function saveEdit() {
    if (modal?.type !== "edit") return;
    if (!editForm.name || !editForm.email) return;
    setSubmitting(true);
    try {
      const payload: Record<string, string> = {
        name: editForm.name,
        email: editForm.email,
        role: editForm.role,
      };
      if (editForm.password) payload.password = editForm.password;

      const res = await fetch(`/api/super-admin/admins/${modal.admin.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        const updated = await res.json();
        setAdmins((prev) => prev.map((a) => a.id === modal.admin.id ? { ...a, ...updated } : a));
        setModal(null);
      }
    } finally {
      setSubmitting(false);
    }
  }

  const inputCls = "w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-800">Admin Accounts</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage admin roles, permissions, and access</p>
        </div>
        <button
          onClick={() => { setNewAdmin({ name: "", email: "", role: "Moderator", password: "" }); setModal({ type: "create" }); }}
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-colors shadow-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          New Admin
        </button>
      </div>

      {/* Created password success banner */}
      {createdPassword && (
        <div className="flex items-start justify-between gap-4 p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
          <div>
            <p className="text-sm font-bold text-emerald-800 mb-1">Admin account created successfully</p>
            <p className="text-xs text-emerald-700">
              Share this password securely — it will not be shown again after you dismiss this.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <code className="text-sm font-mono font-bold bg-white border border-emerald-200 text-emerald-800 px-3 py-1 rounded-lg tracking-wider">
                {createdPassword}
              </code>
              <button
                onClick={() => navigator.clipboard.writeText(createdPassword)}
                className="text-xs font-semibold text-emerald-700 hover:text-emerald-900 px-2 py-1 rounded-lg hover:bg-emerald-100 transition-colors"
              >
                Copy
              </button>
            </div>
          </div>
          <button onClick={() => setCreatedPassword(null)} className="text-emerald-500 hover:text-emerald-700 shrink-0">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      )}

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
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => openEdit(admin)}
                          className="text-xs font-semibold text-slate-600 hover:text-slate-800 px-2.5 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
                        >
                          Edit
                        </button>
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
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>

            {/* Create modal */}
            {modal.type === "create" && (
              <div className="p-6">
                <h3 className="text-lg font-extrabold text-slate-800 mb-1">Create Admin Account</h3>
                <p className="text-sm text-slate-400 mb-5">Fill in all fields. Share the password securely after creation.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Full Name</label>
                    <input
                      className={inputCls}
                      placeholder="e.g. Raj Kumar"
                      value={newAdmin.name}
                      onChange={(e) => setNewAdmin((p) => ({ ...p, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Email Address</label>
                    <input
                      type="email"
                      className={inputCls}
                      placeholder="name@winkgetjob.com"
                      value={newAdmin.email}
                      onChange={(e) => setNewAdmin((p) => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Role</label>
                    <select
                      className={inputCls}
                      value={newAdmin.role}
                      onChange={(e) => setNewAdmin((p) => ({ ...p, role: e.target.value as Role }))}
                    >
                      {(["Admin", "Moderator", "Finance"] as Role[]).map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                  </div>
                  <PasswordField
                    label="Password"
                    value={newAdmin.password}
                    onChange={(v) => setNewAdmin((p) => ({ ...p, password: v }))}
                    hint="Min. 8 characters. Use Generate for a secure random password."
                  />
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
                  <button
                    onClick={createAdmin}
                    disabled={submitting || !newAdmin.name || !newAdmin.email || !newAdmin.password}
                    className="flex-1 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-60"
                  >
                    {submitting ? "Creating…" : "Create Account"}
                  </button>
                </div>
              </div>
            )}

            {/* Edit modal */}
            {modal.type === "edit" && (
              <div className="p-6">
                <h3 className="text-lg font-extrabold text-slate-800 mb-1">Edit Admin</h3>
                <p className="text-sm text-slate-400 mb-5">Leave password blank to keep current password.</p>
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Full Name</label>
                    <input
                      className={inputCls}
                      value={editForm.name}
                      onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Email Address</label>
                    <input
                      type="email"
                      className={inputCls}
                      value={editForm.email}
                      onChange={(e) => setEditForm((p) => ({ ...p, email: e.target.value }))}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1.5 uppercase tracking-wide">Role</label>
                    <select
                      className={inputCls}
                      value={editForm.role}
                      disabled={modal.admin.role === "Super Admin"}
                      onChange={(e) => setEditForm((p) => ({ ...p, role: e.target.value as Role }))}
                    >
                      {(["Admin", "Moderator", "Finance", ...(modal.admin.role === "Super Admin" ? ["Super Admin"] : [])] as Role[]).map((r) => (
                        <option key={r} value={r}>{r}</option>
                      ))}
                    </select>
                    {modal.admin.role === "Super Admin" && (
                      <p className="text-xs text-slate-400 mt-1">Super Admin role cannot be changed.</p>
                    )}
                  </div>

                  {/* Current password reveal */}
                  {modal.admin.password && (
                    <div className="p-3 bg-slate-50 rounded-xl">
                      <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Current Password</p>
                      <PasswordField
                        label=""
                        value={modal.admin.password}
                        onChange={() => {}}
                        placeholder="(stored password)"
                      />
                    </div>
                  )}

                  <PasswordField
                    label="New Password (optional)"
                    value={editForm.password}
                    onChange={(v) => setEditForm((p) => ({ ...p, password: v }))}
                    hint="Leave blank to keep the current password unchanged."
                  />
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setModal(null)} className="flex-1 px-4 py-2.5 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors">Cancel</button>
                  <button
                    onClick={saveEdit}
                    disabled={submitting || !editForm.name || !editForm.email}
                    className="flex-1 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-semibold transition-colors disabled:opacity-60"
                  >
                    {submitting ? "Saving…" : "Save Changes"}
                  </button>
                </div>
              </div>
            )}

            {/* Deactivate modal */}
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
                    ? `This will immediately revoke ${modal.admin.name}'s access.`
                    : `This will restore ${modal.admin.name}'s access with existing permissions.`}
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

            {/* Permissions modal */}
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
