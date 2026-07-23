"use client";

import { useEffect, useState, useCallback } from "react";
import { Faq, Skeleton, Modal, Field, inputCls } from "./shared";

const defaultForm = {
  question: "",
  answer: "",
  category: "",
  icon: "❓",
  is_active: true,
  show_on_support: true,
  show_on_contact: false,
  display_order: 0,
};
type FaqForm = typeof defaultForm;

export function FaqsTab() {
  const [faqs, setFaqs] = useState<Faq[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"add" | { type: "edit"; faq: Faq } | "delete" | null>(null);
  const [form, setForm] = useState<FaqForm>(defaultForm);
  const [deleteTarget, setDeleteTarget] = useState<Faq | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/super-admin/content/faqs")
      .then((r) => r.json())
      .then((res) => setFaqs(res.data ?? []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  function setField<K extends keyof FaqForm>(k: K, v: FaqForm[K]) { setForm((f) => ({ ...f, [k]: v })); }
  function openAdd() { setForm(defaultForm); setModal("add"); }
  function openEdit(f: Faq) {
    setForm({
      question: f.question,
      answer: f.answer,
      category: f.category ?? "",
      icon: f.icon ?? "❓",
      is_active: f.is_active,
      show_on_support: f.show_on_support,
      show_on_contact: f.show_on_contact,
      display_order: f.display_order,
    });
    setModal({ type: "edit", faq: f });
  }
  function openDelete(f: Faq) { setDeleteTarget(f); setModal("delete"); }
  function closeModal() { setModal(null); setDeleteTarget(null); }

  async function handleSave() {
    if (!form.question.trim() || !form.answer.trim()) return;
    setSubmitting(true);
    const payload = {
      question: form.question.trim(),
      answer: form.answer.trim(),
      category: form.category.trim(),
      icon: form.icon.trim() || "❓",
      is_active: form.is_active,
      show_on_support: form.show_on_support,
      show_on_contact: form.show_on_contact,
      display_order: form.display_order,
    };
    if (modal === "add") {
      await fetch("/api/super-admin/content/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else if (modal !== null && typeof modal === "object" && modal.type === "edit") {
      await fetch(`/api/super-admin/content/faqs/${modal.faq.id}`, {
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
    await fetch(`/api/super-admin/content/faqs/${deleteTarget.id}`, { method: "DELETE" });
    setSubmitting(false);
    closeModal();
    load();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm text-slate-500">{faqs.length} FAQs — shown on the Support and/or Contact pages</p>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-semibold rounded-xl hover:bg-violet-700 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add FAQ
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-4 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : faqs.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">No FAQs yet. Add one above.</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[720px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Question</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Category</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Shown on</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Order</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Status</th>
                <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {faqs.map((f) => (
                <tr key={f.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-3.5 max-w-xs">
                    <p className="font-semibold text-slate-800 truncate">{f.icon} {f.question}</p>
                  </td>
                  <td className="px-5 py-3.5 hidden md:table-cell text-slate-500">{f.category || "—"}</td>
                  <td className="px-5 py-3.5 hidden lg:table-cell">
                    <div className="flex gap-1">
                      {f.show_on_support && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-600">Support</span>}
                      {f.show_on_contact && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-50 text-purple-600">Contact</span>}
                      {!f.show_on_support && !f.show_on_contact && <span className="text-[10px] text-slate-400">None</span>}
                    </div>
                  </td>
                  <td className="px-5 py-3.5 hidden lg:table-cell text-slate-400">{f.display_order}</td>
                  <td className="px-5 py-3.5 hidden lg:table-cell">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${f.is_active ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"}`}>
                      {f.is_active ? "Active" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button onClick={() => openEdit(f)} className="px-3 py-1.5 text-xs font-medium text-violet-600 hover:bg-violet-50 rounded-lg transition-colors">Edit</button>
                      <button onClick={() => openDelete(f)} className="px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors">Delete</button>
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
        <Modal title={modal === "add" ? "Add FAQ" : "Edit FAQ"} onClose={closeModal}>
          <div className="space-y-4">
            <Field label="Question *">
              <input className={inputCls} value={form.question} onChange={(e) => setField("question", e.target.value)} placeholder="e.g. How do I create an account?" autoFocus />
            </Field>
            <Field label="Answer *">
              <textarea className={`${inputCls} min-h-[90px] resize-y`} value={form.answer} onChange={(e) => setField("answer", e.target.value)} placeholder="Answer shown when the question is expanded" />
            </Field>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Category">
                <input className={inputCls} value={form.category} onChange={(e) => setField("category", e.target.value)} placeholder="e.g. Getting Started" />
              </Field>
              <Field label="Icon (emoji)">
                <input className={inputCls} value={form.icon} onChange={(e) => setField("icon", e.target.value)} placeholder="🚀" />
              </Field>
            </div>
            <Field label="Display Order">
              <input className={inputCls} type="number" value={form.display_order} onChange={(e) => setField("display_order", Number(e.target.value))} />
            </Field>
            <div className="space-y-2">
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input type="checkbox" checked={form.show_on_support} onChange={(e) => setField("show_on_support", e.target.checked)}
                  className="w-4 h-4 accent-violet-600 rounded" />
                <span className="text-sm font-medium text-slate-700">Show on Support page</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input type="checkbox" checked={form.show_on_contact} onChange={(e) => setField("show_on_contact", e.target.checked)}
                  className="w-4 h-4 accent-violet-600 rounded" />
                <span className="text-sm font-medium text-slate-700">Show on Contact page</span>
              </label>
              <label className="flex items-center gap-2.5 cursor-pointer select-none">
                <input type="checkbox" checked={form.is_active} onChange={(e) => setField("is_active", e.target.checked)}
                  className="w-4 h-4 accent-violet-600 rounded" />
                <span className="text-sm font-medium text-slate-700">Active</span>
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={submitting || !form.question.trim() || !form.answer.trim()} className="px-5 py-2 text-sm font-semibold bg-violet-600 text-white rounded-xl hover:bg-violet-700 disabled:opacity-50 transition-colors">
                {submitting ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "delete" && deleteTarget && (
        <Modal title="Remove FAQ" onClose={closeModal}>
          <p className="text-sm text-slate-600 mb-5">Remove the FAQ <span className="font-semibold text-slate-800">{deleteTarget.question}</span>?</p>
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
