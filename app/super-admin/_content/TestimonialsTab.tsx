"use client";

import { useEffect, useState, useCallback } from "react";
import { Testimonial, Skeleton, Modal, Field, inputCls, ImageUploadField } from "./shared";

const defaultForm = { name: "", role: "", quote: "", avatar_url: "", rating: 5, is_featured: true };
type TestimonialForm = typeof defaultForm;

function StarPicker({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <button key={n} type="button" onClick={() => onChange(n)} className="p-0.5">
          <svg
            className={`w-6 h-6 ${n <= value ? "text-amber-400" : "text-slate-200"}`}
            fill="currentColor" viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        </button>
      ))}
    </div>
  );
}

export function TestimonialsTab() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"add" | { type: "edit"; testimonial: Testimonial } | "delete" | null>(null);
  const [form, setForm] = useState<TestimonialForm>(defaultForm);
  const [deleteTarget, setDeleteTarget] = useState<Testimonial | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/super-admin/content/testimonials")
      .then((r) => r.json())
      .then((res) => setTestimonials(res.data ?? []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  function setField<K extends keyof TestimonialForm>(k: K, v: TestimonialForm[K]) { setForm((f) => ({ ...f, [k]: v })); }
  function openAdd() { setForm(defaultForm); setModal("add"); }
  function openEdit(t: Testimonial) {
    setForm({ name: t.name, role: t.role, quote: t.quote, avatar_url: t.avatar_url ?? "", rating: t.rating, is_featured: t.is_featured });
    setModal({ type: "edit", testimonial: t });
  }
  function openDelete(t: Testimonial) { setDeleteTarget(t); setModal("delete"); }
  function closeModal() { setModal(null); setDeleteTarget(null); }

  async function handleSave() {
    if (!form.name.trim() || !form.quote.trim()) return;
    setSubmitting(true);
    const payload = {
      name: form.name.trim(),
      role: form.role.trim(),
      quote: form.quote.trim(),
      avatar_url: form.avatar_url.trim() || null,
      rating: form.rating,
      is_featured: form.is_featured,
    };
    if (modal === "add") {
      await fetch("/api/super-admin/content/testimonials", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else if (modal !== null && typeof modal === "object" && modal.type === "edit") {
      await fetch(`/api/super-admin/content/testimonials/${modal.testimonial.id}`, {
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
    await fetch(`/api/super-admin/content/testimonials/${deleteTarget.id}`, { method: "DELETE" });
    setSubmitting(false);
    closeModal();
    load();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm text-slate-500">{testimonials.length} testimonials shown on the About page</p>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-semibold rounded-xl hover:bg-violet-700 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add Testimonial
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-4 space-y-3">{[...Array(4)].map((_, i) => <Skeleton key={i} className="h-14" />)}</div>
        ) : testimonials.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">No testimonials yet. Add one above.</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="w-14 px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Avatar</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Name / Role</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Quote</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Rating</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Featured</th>
                <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {testimonials.map((t) => (
                <tr key={t.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-3 py-2.5">
                    {t.avatar_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={t.avatar_url} alt="" className="w-9 h-9 rounded-full object-cover bg-slate-50 border border-slate-100" />
                    ) : (
                      <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-400">
                        {t.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <p className="font-semibold text-slate-800">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400 text-xs hidden md:table-cell truncate max-w-[260px]">{t.quote}</td>
                  <td className="px-5 py-3.5 hidden lg:table-cell text-amber-500 font-semibold">{t.rating.toFixed(1)} ★</td>
                  <td className="px-5 py-3.5 hidden lg:table-cell">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${t.is_featured ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"}`}>
                      {t.is_featured ? "Featured" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button onClick={() => openEdit(t)} className="px-3 py-1.5 text-xs font-medium text-violet-600 hover:bg-violet-50 rounded-lg transition-colors">Edit</button>
                      <button onClick={() => openDelete(t)} className="px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors">Delete</button>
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
        <Modal title={modal === "add" ? "Add Testimonial" : "Edit Testimonial"} onClose={closeModal}>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Field label="Name *">
                <input className={inputCls} value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="e.g. Ananya Rao" autoFocus />
              </Field>
              <Field label="Role / Company">
                <input className={inputCls} value={form.role} onChange={(e) => setField("role", e.target.value)} placeholder="Founder, Studio Loop" />
              </Field>
            </div>
            <Field label="Quote *">
              <textarea
                className={`${inputCls} resize-none`} rows={3} value={form.quote}
                onChange={(e) => setField("quote", e.target.value)} placeholder="What did they say?"
              />
            </Field>
            <ImageUploadField
              label="Avatar"
              value={form.avatar_url}
              onChange={(url) => setField("avatar_url", url)}
              placeholder="https://… or paste URL"
              aspect="avatar"
              uploadUrl="/api/super-admin/content/testimonials/upload"
            />
            <Field label="Rating">
              <StarPicker value={form.rating} onChange={(v) => setField("rating", v)} />
            </Field>
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input type="checkbox" checked={form.is_featured} onChange={(e) => setField("is_featured", e.target.checked)}
                className="w-4 h-4 accent-violet-600 rounded" />
              <span className="text-sm font-medium text-slate-700">Show on About page</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={submitting || !form.name.trim() || !form.quote.trim()} className="px-5 py-2 text-sm font-semibold bg-violet-600 text-white rounded-xl hover:bg-violet-700 disabled:opacity-50 transition-colors">
                {submitting ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "delete" && deleteTarget && (
        <Modal title="Remove Testimonial" onClose={closeModal}>
          <p className="text-sm text-slate-600 mb-5">Remove the testimonial from <span className="font-semibold text-slate-800">{deleteTarget.name}</span>?</p>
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
