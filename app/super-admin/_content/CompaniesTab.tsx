"use client";

import { useEffect, useState, useCallback } from "react";
import { Company, Skeleton, Modal, Field, inputCls, ImageUploadField } from "./shared";

const defaultForm = { name: "", logo_url: "", website_url: "", is_featured: true };
type CompanyForm = typeof defaultForm;

export function CompaniesTab() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"add" | { type: "edit"; company: Company } | "delete" | null>(null);
  const [form, setForm] = useState<CompanyForm>(defaultForm);
  const [deleteTarget, setDeleteTarget] = useState<Company | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/super-admin/content/companies")
      .then((r) => r.json())
      .then((res) => setCompanies(res.data ?? []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  function setField(k: keyof CompanyForm, v: string | boolean) { setForm((f) => ({ ...f, [k]: v })); }
  function openAdd() { setForm(defaultForm); setModal("add"); }
  function openEdit(c: Company) {
    setForm({ name: c.name, logo_url: c.logo_url ?? "", website_url: c.website_url ?? "", is_featured: c.is_featured });
    setModal({ type: "edit", company: c });
  }
  function openDelete(c: Company) { setDeleteTarget(c); setModal("delete"); }
  function closeModal() { setModal(null); setDeleteTarget(null); }

  async function handleSave() {
    if (!form.name.trim()) return;
    setSubmitting(true);
    const payload = {
      name: form.name.trim(),
      logo_url: form.logo_url.trim() || null,
      website_url: form.website_url.trim() || null,
      is_featured: form.is_featured,
    };
    if (modal === "add") {
      await fetch("/api/super-admin/content/companies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } else if (modal !== null && typeof modal === "object" && modal.type === "edit") {
      await fetch(`/api/super-admin/content/companies/${modal.company.id}`, {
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
    await fetch(`/api/super-admin/content/companies/${deleteTarget.id}`, { method: "DELETE" });
    setSubmitting(false);
    closeModal();
    load();
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <p className="text-sm text-slate-500">{companies.length} companies shown on homepage</p>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-semibold rounded-xl hover:bg-violet-700 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Add Company
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-4 space-y-3">{[...Array(7)].map((_, i) => <Skeleton key={i} className="h-12" />)}</div>
        ) : companies.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">No companies yet. Add one above.</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="w-14 px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Logo</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company Name</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Website</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Featured</th>
                <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {companies.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-3 py-2.5">
                    {c.logo_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={c.logo_url} alt="" className="w-9 h-9 rounded-lg object-contain bg-slate-50 border border-slate-100" />
                    ) : (
                      <div className="w-9 h-9 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-400">
                        {c.name.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800">{c.name}</td>
                  <td className="px-5 py-3.5 text-slate-400 text-xs hidden md:table-cell truncate max-w-[180px]">{c.website_url ?? "—"}</td>
                  <td className="px-5 py-3.5 hidden lg:table-cell">
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${c.is_featured ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-400"}`}>
                      {c.is_featured ? "Featured" : "Hidden"}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button onClick={() => openEdit(c)} className="px-3 py-1.5 text-xs font-medium text-violet-600 hover:bg-violet-50 rounded-lg transition-colors">Edit</button>
                      <button onClick={() => openDelete(c)} className="px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors">Delete</button>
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
        <Modal title={modal === "add" ? "Add Trusted Company" : "Edit Company"} onClose={closeModal}>
          <div className="space-y-4">
            <Field label="Company Name *">
              <input className={inputCls} value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="e.g. Razorpay" autoFocus />
            </Field>
            <ImageUploadField
              label="Company Logo"
              value={form.logo_url}
              onChange={(url) => setField("logo_url", url)}
              placeholder="https://… or paste URL"
              aspect="avatar"
              uploadUrl="/api/super-admin/content/companies/upload"
            />
            <Field label="Website URL">
              <input className={inputCls} value={form.website_url} onChange={(e) => setField("website_url", e.target.value)} placeholder="https://razorpay.com" />
            </Field>
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input type="checkbox" checked={form.is_featured} onChange={(e) => setField("is_featured", e.target.checked)}
                className="w-4 h-4 accent-violet-600 rounded" />
              <span className="text-sm font-medium text-slate-700">Show on homepage</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={submitting || !form.name.trim()} className="px-5 py-2 text-sm font-semibold bg-violet-600 text-white rounded-xl hover:bg-violet-700 disabled:opacity-50 transition-colors">
                {submitting ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {modal === "delete" && deleteTarget && (
        <Modal title="Remove Company" onClose={closeModal}>
          <p className="text-sm text-slate-600 mb-5">Remove <span className="font-semibold text-slate-800">{deleteTarget.name}</span> from the trusted companies section?</p>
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
