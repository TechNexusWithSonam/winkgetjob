"use client";

import { useEffect, useState, useCallback } from "react";
import { Category, Skeleton, Modal, Field, inputCls, ImageUploadField } from "./shared";

const defaultCatForm = { name: "", slug: "", icon: "", image_url: "", topSkills: "", featured: true, order: 0 };
type CatForm = typeof defaultCatForm;

function slugify(s: string) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

export function CategoriesTab() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"add" | { type: "edit"; cat: Category } | { type: "delete"; cat: Category } | null>(null);
  const [form, setForm] = useState<CatForm>(defaultCatForm);
  const [slugTouched, setSlugTouched] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [saveError, setSaveError] = useState("");

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/super-admin/content/categories")
      .then((r) => r.json())
      .then((res) => setCategories(res.data ?? []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  function setField<K extends keyof CatForm>(k: K, v: CatForm[K]) { setForm((f) => ({ ...f, [k]: v })); }
  function setName(v: string) {
    setForm((f) => ({ ...f, name: v, slug: slugTouched ? f.slug : slugify(v) }));
  }
  function setSlug(v: string) { setSlugTouched(true); setField("slug", v); }
  function openAdd() { setForm(defaultCatForm); setSlugTouched(false); setSaveError(""); setModal("add"); }
  function openEdit(c: Category) {
    setForm({
      name: c.name, slug: c.slug, icon: c.icon, image_url: c.image_url ?? "",
      topSkills: c.topSkills.join(", "), featured: c.featured, order: c.order,
    });
    setSlugTouched(true);
    setSaveError("");
    setModal({ type: "edit", cat: c });
  }
  function closeModal() { setModal(null); }

  async function handleSave() {
    if (!form.name.trim() || !form.slug.trim()) return;
    setSubmitting(true);
    setSaveError("");
    const payload = {
      name: form.name.trim(),
      slug: form.slug.trim(),
      icon: form.icon.trim(),
      image_url: form.image_url.trim() || null,
      topSkills: form.topSkills.split(",").map((s) => s.trim()).filter(Boolean),
      featured: form.featured,
      order: form.order,
    };
    try {
      const res = modal === "add"
        ? await fetch("/api/super-admin/content/categories", {
            method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
          })
        : await fetch(`/api/super-admin/content/categories/${(modal as { type: "edit"; cat: Category }).cat.id}`, {
            method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
          });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === false) {
        setSaveError(data.error?.message ?? data.message ?? "Failed to save category.");
        setSubmitting(false);
        return;
      }
    } catch {
      setSaveError("Failed to save category — check your connection.");
      setSubmitting(false);
      return;
    }
    setSubmitting(false);
    closeModal();
    load();
  }

  async function handleDelete(cat: Category) {
    setSubmitting(true);
    await fetch(`/api/super-admin/content/categories/${cat.id}`, { method: "DELETE" });
    setSubmitting(false);
    closeModal();
    load();
  }

  const isDeleteModal = typeof modal === "object" && modal !== null && modal.type === "delete";
  const deleteCat = isDeleteModal ? (modal as { type: "delete"; cat: Category }).cat : null;
  const isFormModal = modal === "add" || (typeof modal === "object" && modal !== null && modal.type === "edit");

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm text-slate-500">{categories.length} categories on homepage</p>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-semibold rounded-xl hover:bg-violet-700 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add Category
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-4 space-y-3">{[...Array(8)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : categories.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">No categories yet.</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[560px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="w-14 px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Icon</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Name</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Slug</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Featured</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {categories.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-3 py-2.5">
                    {c.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.image_url} alt="" className="w-9 h-9 rounded-lg object-cover bg-slate-50 border border-slate-100" />
                    ) : (
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl text-lg bg-slate-50">{c.icon || "—"}</span>
                    )}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800">{c.name}</td>
                  <td className="px-5 py-3.5 text-slate-400 font-mono text-xs hidden md:table-cell">{c.slug}</td>
                  <td className="px-5 py-3.5 hidden lg:table-cell">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${c.featured ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"}`}>
                      {c.featured ? "Featured" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button onClick={() => openEdit(c)} className="px-3 py-1.5 text-xs font-medium text-violet-600 hover:bg-violet-50 rounded-lg transition-colors">Edit</button>
                      <button onClick={() => setModal({ type: "delete", cat: c })} className="px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors">Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
      </div>

      {isFormModal && (
        <Modal title={modal === "add" ? "Add Category" : "Edit Category"} onClose={closeModal}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Name *">
                <input className={inputCls} value={form.name} onChange={(e) => setName(e.target.value)} placeholder="Web Development" />
              </Field>
              <Field label="Slug *">
                <input className={inputCls} value={form.slug} onChange={(e) => setSlug(e.target.value)} placeholder="web-development" />
              </Field>
            </div>
            <Field label="Icon (emoji fallback)">
              <input className={inputCls} value={form.icon} onChange={(e) => setField("icon", e.target.value)} placeholder="💻" />
            </Field>
            <ImageUploadField
              label="Category Image"
              value={form.image_url}
              onChange={(url) => setField("image_url", url)}
              placeholder="https://… or paste URL"
              aspect="avatar"
              uploadUrl="/api/super-admin/content/categories/upload"
            />
            <Field label="Top Skills (comma-separated, used to count matching freelancers)">
              <input className={inputCls} value={form.topSkills} onChange={(e) => setField("topSkills", e.target.value)} placeholder="React, Node.js, TypeScript" />
            </Field>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Display Order">
                <input type="number" className={inputCls} value={form.order} onChange={(e) => setField("order", Number(e.target.value))} />
              </Field>
              <label className="flex items-center gap-2.5 cursor-pointer select-none pt-6">
                <input type="checkbox" checked={form.featured} onChange={(e) => setField("featured", e.target.checked)}
                  className="w-4 h-4 accent-violet-600 rounded" />
                <span className="text-sm font-medium text-slate-700">Show on homepage</span>
              </label>
            </div>
            {saveError && <p className="text-sm text-red-500">{saveError}</p>}
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={submitting || !form.name.trim() || !form.slug.trim()} className="px-5 py-2 text-sm font-semibold bg-violet-600 text-white rounded-xl hover:bg-violet-700 disabled:opacity-50 transition-colors">
                {submitting ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {isDeleteModal && deleteCat && (
        <Modal title="Delete Category" onClose={closeModal}>
          <p className="text-sm text-slate-600 mb-5">Delete the <span className="font-semibold text-slate-800">{deleteCat.name}</span> category from the homepage?</p>
          <div className="flex justify-end gap-2">
            <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
            <button onClick={() => handleDelete(deleteCat)} disabled={submitting} className="px-5 py-2 text-sm font-semibold bg-red-600 text-white rounded-xl hover:bg-red-700 disabled:opacity-50 transition-colors">
              {submitting ? "Deleting…" : "Delete"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
