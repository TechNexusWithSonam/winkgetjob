"use client";

import { useEffect, useState, useCallback } from "react";
import { AboutStat, Skeleton, Modal, Field, inputCls } from "./shared";

const defaultForm = { label: "", value: "", prefix: "", suffix: "", is_active: true, display_order: 0 };
type AboutStatForm = typeof defaultForm;

export function AboutStatsTab() {
  const [stats, setStats] = useState<AboutStat[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"add" | { type: "edit"; stat: AboutStat } | "delete" | null>(null);
  const [form, setForm] = useState<AboutStatForm>(defaultForm);
  const [deleteTarget, setDeleteTarget] = useState<AboutStat | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/super-admin/content/about-stats")
      .then((r) => r.json())
      .then((res) => setStats(res.data ?? []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  function setField<K extends keyof AboutStatForm>(k: K, v: AboutStatForm[K]) { setForm((f) => ({ ...f, [k]: v })); }
  function openAdd() { setForm(defaultForm); setModal("add"); }
  function openEdit(s: AboutStat) {
    setForm({
      label: s.label,
      value: String(s.value),
      prefix: s.prefix ?? "",
      suffix: s.suffix ?? "",
      is_active: s.is_active,
      display_order: s.display_order,
    });
    setModal({ type: "edit", stat: s });
  }
  function openDelete(s: AboutStat) { setDeleteTarget(s); setModal("delete"); }
  function closeModal() { setModal(null); setDeleteTarget(null); }

  async function handleSave() {
    if (!form.label.trim() || form.value.trim() === "" || Number.isNaN(Number(form.value))) return;
    setSubmitting(true);
    const payload = {
      label: form.label.trim(),
      value: Number(form.value),
      prefix: form.prefix.trim(),
      suffix: form.suffix.trim(),
      is_active: form.is_active,
      display_order: form.display_order,
    };
    if (modal === "add") {
      await fetch("/api/super-admin/content/about-stats", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else if (modal !== null && typeof modal === "object" && modal.type === "edit") {
      await fetch(`/api/super-admin/content/about-stats/${modal.stat.id}`, {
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
    await fetch(`/api/super-admin/content/about-stats/${deleteTarget.id}`, { method: "DELETE" });
    setSubmitting(false);
    closeModal();
    load();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm text-slate-500">{stats.length} stats shown on the About page</p>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-semibold rounded-xl hover:bg-violet-700 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add Stat
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-4 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : stats.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">No stats yet. Add one above.</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Label</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Preview</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Order</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Status</th>
                <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {stats.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-slate-800">{s.label}</p>
                  </td>
                  <td className="px-5 py-3.5 text-slate-600 font-semibold">
                    {s.prefix}{s.value}{s.suffix}
                  </td>
                  <td className="px-5 py-3.5 hidden lg:table-cell text-slate-400">{s.display_order}</td>
                  <td className="px-5 py-3.5 hidden lg:table-cell">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${s.is_active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"}`}>
                      {s.is_active ? "Active" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button onClick={() => openEdit(s)} className="px-3 py-1.5 text-xs font-medium text-violet-600 hover:bg-violet-50 rounded-lg transition-colors">Edit</button>
                      <button onClick={() => openDelete(s)} className="px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors">Delete</button>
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
        <Modal title={modal === "add" ? "Add Stat" : "Edit Stat"} onClose={closeModal}>
          <div className="space-y-4">
            <Field label="Label *">
              <input className={inputCls} value={form.label} onChange={(e) => setField("label", e.target.value)} placeholder="e.g. Registered professionals" autoFocus />
            </Field>
            <div className="grid grid-cols-3 gap-4">
              <Field label="Prefix">
                <input className={inputCls} value={form.prefix} onChange={(e) => setField("prefix", e.target.value)} placeholder="₹" />
              </Field>
              <Field label="Value *">
                <input className={inputCls} type="number" value={form.value} onChange={(e) => setField("value", e.target.value)} placeholder="50" />
              </Field>
              <Field label="Suffix">
                <input className={inputCls} value={form.suffix} onChange={(e) => setField("suffix", e.target.value)} placeholder="K+" />
              </Field>
            </div>
            <Field label="Display Order">
              <input className={inputCls} type="number" value={form.display_order} onChange={(e) => setField("display_order", Number(e.target.value))} />
            </Field>
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input type="checkbox" checked={form.is_active} onChange={(e) => setField("is_active", e.target.checked)}
                className="w-4 h-4 accent-violet-600 rounded" />
              <span className="text-sm font-medium text-slate-700">Show on About page</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={submitting || !form.label.trim() || form.value.trim() === "" || Number.isNaN(Number(form.value))} className="px-5 py-2 text-sm font-semibold bg-violet-600 text-white rounded-xl hover:bg-violet-700 disabled:opacity-50 transition-colors">
                {submitting ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "delete" && deleteTarget && (
        <Modal title="Remove Stat" onClose={closeModal}>
          <p className="text-sm text-slate-600 mb-5">Remove the stat <span className="font-semibold text-slate-800">{deleteTarget.label}</span>?</p>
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
