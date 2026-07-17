"use client";

import { useEffect, useState, useCallback } from "react";
import { TeamMember, Skeleton, Modal, Field, inputCls, ImageUploadField } from "./shared";

const defaultForm = { name: "", role: "", bio: "", photo_url: "", is_featured: true };
type TeamForm = typeof defaultForm;

export function TeamTab() {
  const [members, setMembers] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"add" | { type: "edit"; member: TeamMember } | "delete" | null>(null);
  const [form, setForm] = useState<TeamForm>(defaultForm);
  const [deleteTarget, setDeleteTarget] = useState<TeamMember | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/super-admin/content/team")
      .then((r) => r.json())
      .then((res) => setMembers(res.data ?? []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  function setField(k: keyof TeamForm, v: string | boolean) { setForm((f) => ({ ...f, [k]: v })); }
  function openAdd() { setForm(defaultForm); setModal("add"); }
  function openEdit(m: TeamMember) {
    setForm({ name: m.name, role: m.role, bio: m.bio, photo_url: m.photo_url ?? "", is_featured: m.is_featured });
    setModal({ type: "edit", member: m });
  }
  function openDelete(m: TeamMember) { setDeleteTarget(m); setModal("delete"); }
  function closeModal() { setModal(null); setDeleteTarget(null); }

  async function handleSave() {
    if (!form.name.trim() || !form.role.trim()) return;
    setSubmitting(true);
    const payload = {
      name: form.name.trim(),
      role: form.role.trim(),
      bio: form.bio.trim(),
      photo_url: form.photo_url.trim() || null,
      is_featured: form.is_featured,
    };
    if (modal === "add") {
      await fetch("/api/super-admin/content/team", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else if (modal !== null && typeof modal === "object" && modal.type === "edit") {
      await fetch(`/api/super-admin/content/team/${modal.member.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    }
    setSubmitting(false);
    closeModal();
    load();
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setSubmitting(true);
    await fetch(`/api/super-admin/content/team/${deleteTarget.id}`, { method: "DELETE" });
    setSubmitting(false);
    closeModal();
    load();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm text-slate-500">{members.length} team members shown on About Us page</p>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-semibold rounded-xl hover:bg-violet-700 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add Team Member
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-4 space-y-3">{[...Array(6)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : members.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">No team members yet. Add one above.</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="w-14 px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Photo</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Name</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Role</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Visible</th>
                <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {members.map((m) => (
                <tr key={m.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-3 py-2.5">
                    {m.photo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={m.photo_url} alt="" className="w-9 h-9 rounded-full object-cover bg-slate-50 border border-slate-100" />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-400">
                        {m.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800">{m.name}</td>
                  <td className="px-5 py-3.5 text-slate-400 text-xs hidden md:table-cell truncate max-w-[180px]">{m.role}</td>
                  <td className="px-5 py-3.5 hidden lg:table-cell">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${m.is_featured ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"}`}>
                      {m.is_featured ? "Visible" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button onClick={() => openEdit(m)} className="px-3 py-1.5 text-xs font-medium text-violet-600 hover:bg-violet-50 rounded-lg transition-colors">Edit</button>
                      <button onClick={() => openDelete(m)} className="px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
      </div>

      {(modal === "add" || (modal !== null && typeof modal === "object" && modal.type === "edit")) && (
        <Modal title={modal === "add" ? "Add Team Member" : "Edit Team Member"} onClose={closeModal}>
          <div className="space-y-4">
            <Field label="Name *">
              <input className={inputCls} value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="e.g. Priya Sharma" autoFocus />
            </Field>
            <Field label="Role *">
              <input className={inputCls} value={form.role} onChange={(e) => setField("role", e.target.value)} placeholder="e.g. CEO & Co-Founder" />
            </Field>
            <Field label="Bio">
              <textarea className={inputCls} rows={2} value={form.bio} onChange={(e) => setField("bio", e.target.value)} placeholder="Short one-line bio" />
            </Field>
            <ImageUploadField
              label="Photo"
              value={form.photo_url}
              onChange={(url) => setField("photo_url", url)}
              placeholder="https://… or paste URL"
              aspect="avatar"
              uploadUrl="/api/super-admin/content/team/upload"
            />
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input type="checkbox" checked={form.is_featured} onChange={(e) => setField("is_featured", e.target.checked)}
                className="w-4 h-4 accent-violet-600 rounded" />
              <span className="text-sm font-medium text-slate-700">Show on About Us page</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={submitting || !form.name.trim() || !form.role.trim()} className="px-5 py-2 text-sm font-semibold bg-violet-600 text-white rounded-xl hover:bg-violet-700 disabled:opacity-50 transition-colors">
                {submitting ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "delete" && deleteTarget && (
        <Modal title="Remove Team Member" onClose={closeModal}>
          <p className="text-sm text-slate-600 mb-5">Remove <span className="font-semibold text-slate-800">{deleteTarget.name}</span> from the About Us page?</p>
          <div className="flex justify-end gap-2">
            <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
            <button onClick={handleDelete} disabled={submitting} className="px-5 py-2 text-sm font-semibold bg-red-600 text-white rounded-xl hover:bg-red-700 disabled:opacity-50 transition-colors">
              {submitting ? "Removing…" : "Remove"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
