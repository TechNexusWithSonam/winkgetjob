"use client";

import { useEffect, useState, useCallback } from "react";

// ── Types ─────────────────────────────────────────────────────────────────────

interface Company {
  id: number;
  name: string;
}

interface Category {
  name: string;
  slug: string;
  icon: string;
  count: string;
  bg: string;
  text: string;
}

interface BlogPost {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  authorEmoji: string;
  authorImage?: string;
  coverImage?: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
  bg: string;
  accent: string;
  badge: string;
}

type Tab = "companies" | "categories" | "blog";

// ── Helpers ───────────────────────────────────────────────────────────────────

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h3 className="font-bold text-slate-800 text-base">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

const inputCls = "w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-400 text-slate-800 placeholder-slate-400";

// ── Companies Tab ─────────────────────────────────────────────────────────────

function CompaniesTab() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"add" | { type: "edit"; company: Company } | "delete" | null>(null);
  const [name, setName] = useState("");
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

  function openAdd() { setName(""); setModal("add"); }
  function openEdit(c: Company) { setName(c.name); setModal({ type: "edit", company: c }); }
  function openDelete(c: Company) { setDeleteTarget(c); setModal("delete"); }
  function closeModal() { setModal(null); setDeleteTarget(null); }

  async function handleSave() {
    if (!name.trim()) return;
    setSubmitting(true);
    if (modal === "add") {
      await fetch("/api/super-admin/content/companies", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });
    } else if (modal !== null && typeof modal === "object" && modal.type === "edit") {
      await fetch(`/api/super-admin/content/companies/${modal.company.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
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
          <table className="w-full text-sm min-w-[480px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">ID</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Company Name</th>
                <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {companies.map((c) => (
                <tr key={c.id} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-3.5 text-slate-400 font-mono text-xs">{c.id}</td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800">{c.name}</td>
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
            <Field label="Company Name">
              <input className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Razorpay" autoFocus />
            </Field>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={submitting || !name.trim()} className="px-5 py-2 text-sm font-semibold bg-violet-600 text-white rounded-xl hover:bg-violet-700 disabled:opacity-50 transition-colors">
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

// ── Categories Tab ────────────────────────────────────────────────────────────

const defaultCatForm = { name: "", slug: "", icon: "", count: "", bg: "bg-blue-50", text: "text-blue-600" };
type CatForm = typeof defaultCatForm;

function CategoriesTab() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState<"add" | { type: "edit"; slug: string } | { type: "delete"; cat: Category } | null>(null);
  const [form, setForm] = useState<CatForm>(defaultCatForm);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback(() => {
    setLoading(true);
    fetch("/api/super-admin/content/categories")
      .then((r) => r.json())
      .then((res) => setCategories(res.data ?? []))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => { load(); }, [load]);

  function openAdd() { setForm(defaultCatForm); setModal("add"); }
  function openEdit(c: Category) {
    setForm({ name: c.name, slug: c.slug, icon: c.icon, count: c.count, bg: c.bg, text: c.text });
    setModal({ type: "edit", slug: c.slug });
  }
  function closeModal() { setModal(null); }

  function setField(k: keyof CatForm, v: string) { setForm((f) => ({ ...f, [k]: v })); }

  async function handleSave() {
    if (!form.name.trim() || !form.slug.trim() || !form.icon.trim()) return;
    setSubmitting(true);
    if (modal === "add") {
      await fetch("/api/super-admin/content/categories", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form),
      });
    } else if (modal !== null && typeof modal === "object" && modal.type === "edit") {
      await fetch(`/api/super-admin/content/categories/${modal.slug}`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form),
      });
    }
    setSubmitting(false);
    closeModal();
    load();
  }

  async function handleDelete(cat: Category) {
    setSubmitting(true);
    await fetch(`/api/super-admin/content/categories/${cat.slug}`, { method: "DELETE" });
    setSubmitting(false);
    closeModal();
    load();
  }

  const isDeleteModal = typeof modal === "object" && modal !== null && "cat" in modal;
  const deleteCat = isDeleteModal ? (modal as { type: "delete"; cat: Category }).cat : null;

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
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Icon</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Name</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Slug</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Count Label</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {categories.map((c) => (
                <tr key={c.slug} className="hover:bg-slate-50/60 transition-colors">
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center justify-center w-9 h-9 rounded-xl text-lg ${c.bg}`}>{c.icon}</span>
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-slate-800">{c.name}</td>
                  <td className="px-5 py-3.5 text-slate-400 font-mono text-xs hidden md:table-cell">{c.slug}</td>
                  <td className="px-5 py-3.5 text-slate-500 hidden lg:table-cell">{c.count}</td>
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

      {(modal === "add" || (modal !== null && typeof modal === "object" && "slug" in modal && modal.type === "edit")) && (
        <Modal title={modal === "add" ? "Add Category" : "Edit Category"} onClose={closeModal}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Name *">
                <input className={inputCls} value={form.name} onChange={(e) => setField("name", e.target.value)} placeholder="Web Development" />
              </Field>
              <Field label="Slug *">
                <input className={inputCls} value={form.slug} onChange={(e) => setField("slug", e.target.value)} placeholder="web-development" />
              </Field>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Icon (emoji) *">
                <input className={inputCls} value={form.icon} onChange={(e) => setField("icon", e.target.value)} placeholder="💻" />
              </Field>
              <Field label="Count Label">
                <input className={inputCls} value={form.count} onChange={(e) => setField("count", e.target.value)} placeholder="12,400+ freelancers" />
              </Field>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Background (Tailwind class)">
                <input className={inputCls} value={form.bg} onChange={(e) => setField("bg", e.target.value)} placeholder="bg-blue-50" />
              </Field>
              <Field label="Text (Tailwind class)">
                <input className={inputCls} value={form.text} onChange={(e) => setField("text", e.target.value)} placeholder="text-blue-600" />
              </Field>
            </div>
            {form.icon && (
              <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <span className="text-xs text-slate-500">Preview:</span>
                <span className={`inline-flex items-center justify-center w-10 h-10 rounded-xl text-xl ${form.bg}`}>{form.icon}</span>
                <span className={`text-sm font-semibold ${form.text}`}>{form.name || "Category Name"}</span>
              </div>
            )}
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={submitting || !form.name.trim() || !form.slug.trim() || !form.icon.trim()} className="px-5 py-2 text-sm font-semibold bg-violet-600 text-white rounded-xl hover:bg-violet-700 disabled:opacity-50 transition-colors">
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

// ── Blog Tab ──────────────────────────────────────────────────────────────────

const defaultBlogForm = {
  category: "", title: "", excerpt: "", author: "", authorRole: "", authorEmoji: "✍️",
  authorImage: "", coverImage: "",
  date: "", readTime: "5 min read", featured: false, tags: "",
  bg: "bg-gray-50", accent: "text-gray-600", badge: "bg-gray-100 text-gray-700",
};
type BlogForm = typeof defaultBlogForm;

function ImageUploadField({
  label, value, onChange, placeholder, aspect,
}: {
  label: string; value: string; onChange: (url: string) => void;
  placeholder: string; aspect: "cover" | "avatar";
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useState<HTMLInputElement | null>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    try {
      const res = await fetch("/api/super-admin/content/blog/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data.success) onChange(data.url);
      else setError(data.error?.message ?? "Upload failed");
    } catch {
      setError("Upload failed — check connection");
    } finally {
      setUploading(false);
    }
  }

  const isCover = aspect === "cover";

  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
      <div className={`border-2 border-dashed rounded-xl overflow-hidden transition-colors ${value ? "border-violet-200 bg-violet-50/30" : "border-slate-200 bg-slate-50"}`}>
        {value ? (
          <div className={`relative ${isCover ? "h-32" : "h-20"} group`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="preview" className={`w-full h-full ${isCover ? "object-cover" : "object-contain"}`} />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <label className="cursor-pointer px-2 py-1 bg-white rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-100">
                {uploading ? "Uploading…" : "Replace"}
                <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFile} />
              </label>
              <button type="button" onClick={() => onChange("")} className="px-2 py-1 bg-red-500 rounded-lg text-xs font-semibold text-white hover:bg-red-600">Remove</button>
            </div>
          </div>
        ) : (
          <label className={`flex flex-col items-center justify-center gap-1.5 cursor-pointer ${isCover ? "py-6" : "py-4"}`}>
            <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs text-slate-500">{uploading ? "Uploading…" : "Click to upload"}</span>
            <span className="text-[10px] text-slate-400">JPEG, PNG, WebP · max 5 MB</span>
            <input type="file" accept="image/jpeg,image/png,image/webp" className="hidden" onChange={handleFile} disabled={uploading} />
          </label>
        )}
      </div>
      {/* URL fallback */}
      <input
        ref={(el) => { inputRef[0] = el; }}
        className={`${inputCls} mt-2`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}

function BlogTab() {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<{ name: string; count: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCat, setFilterCat] = useState("All");
  const [modal, setModal] = useState<"add" | { type: "edit"; post: BlogPost } | { type: "delete"; post: BlogPost } | null>(null);
  const [form, setForm] = useState<BlogForm>(defaultBlogForm);
  const [submitting, setSubmitting] = useState(false);

  const load = useCallback((cat = filterCat) => {
    setLoading(true);
    const params = cat !== "All" ? `?category=${encodeURIComponent(cat)}` : "";
    fetch(`/api/super-admin/content/blog${params}`)
      .then((r) => r.json())
      .then((res) => { setPosts(res.data ?? []); setCategories(res.categories ?? []); })
      .finally(() => setLoading(false));
  }, [filterCat]);

  useEffect(() => { load(); }, [load]);

  function openAdd() { setForm(defaultBlogForm); setModal("add"); }
  function openEdit(p: BlogPost) {
    setForm({
      category: p.category, title: p.title, excerpt: p.excerpt,
      author: p.author, authorRole: p.authorRole, authorEmoji: p.authorEmoji,
      authorImage: p.authorImage ?? "", coverImage: p.coverImage ?? "",
      date: p.date, readTime: p.readTime, featured: p.featured,
      tags: p.tags.join(", "), bg: p.bg, accent: p.accent, badge: p.badge,
    });
    setModal({ type: "edit", post: p });
  }
  function closeModal() { setModal(null); }
  function setField<K extends keyof BlogForm>(k: K, v: BlogForm[K]) { setForm((f) => ({ ...f, [k]: v })); }

  async function handleSave() {
    if (!form.category.trim() || !form.title.trim() || !form.excerpt.trim() || !form.author.trim()) return;
    setSubmitting(true);
    const payload = {
      ...form,
      tags: form.tags.split(",").map((t) => t.trim()).filter(Boolean),
      coverImage: form.coverImage || undefined,
      authorImage: form.authorImage || undefined,
    };
    if (modal === "add") {
      await fetch("/api/super-admin/content/blog", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
    } else if (modal !== null && typeof modal === "object" && modal.type === "edit") {
      await fetch(`/api/super-admin/content/blog/${modal.post.id}`, {
        method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload),
      });
    }
    setSubmitting(false);
    closeModal();
    load();
  }

  async function handleDelete(post: BlogPost) {
    setSubmitting(true);
    await fetch(`/api/super-admin/content/blog/${post.id}`, { method: "DELETE" });
    setSubmitting(false);
    closeModal();
    load();
  }

  const isDeleteModal = typeof modal === "object" && modal !== null && modal.type === "delete";
  const deletePost = isDeleteModal ? (modal as { type: "delete"; post: BlogPost }).post : null;
  const isFormModal = modal === "add" || (typeof modal === "object" && modal !== null && modal.type === "edit");

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 flex-wrap">
          {categories.map((c) => (
            <button key={c.name} onClick={() => { setFilterCat(c.name); load(c.name); }}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${filterCat === c.name ? "bg-violet-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
              {c.name} <span className="opacity-60">({c.count})</span>
            </button>
          ))}
        </div>
        <button onClick={openAdd} className="flex items-center gap-2 px-4 py-2 bg-violet-600 text-white text-sm font-semibold rounded-xl hover:bg-violet-700 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          New Post
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-4 space-y-3">{[...Array(6)].map((_, i) => <Skeleton key={i} className="h-16" />)}</div>
        ) : posts.length === 0 ? (
          <div className="py-16 text-center text-slate-400 text-sm">No posts found.</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[640px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>
                <th className="w-14 px-3 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Cover</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Post</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Author</th>
                <th className="text-left px-5 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Date · Read</th>
                <th className="px-5 py-3 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {posts.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/60 transition-colors">
                  {/* Cover thumbnail */}
                  <td className="px-3 py-2.5 hidden sm:table-cell">
                    <div className={`w-12 h-10 rounded-lg overflow-hidden shrink-0 ${p.bg} flex items-center justify-center text-xl`}>
                      {p.coverImage
                        ? <img src={p.coverImage} alt="" className="w-full h-full object-cover" />
                        : <span>{p.category === "Freelancing Tips" ? "💡" : p.category === "Hiring Guides" ? "🎯" : p.category === "Success Stories" ? "🏆" : p.category === "Product Updates" ? "🚀" : p.category === "Industry Insights" ? "📊" : "✍️"}</span>
                      }
                    </div>
                  </td>
                  <td className="px-5 py-3.5 max-w-xs">
                    <div className="flex items-start gap-2">
                      {p.featured && (
                        <span className="mt-0.5 shrink-0 text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">Featured</span>
                      )}
                      <div>
                        <p className="font-semibold text-slate-800 leading-snug line-clamp-1">{p.title}</p>
                        <span className="text-xs text-slate-400">{p.category}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 hidden md:table-cell">
                    <div className="flex items-center gap-1.5">
                      {p.authorImage
                        ? <img src={p.authorImage} alt="" className="w-6 h-6 rounded-full object-cover" />
                        : <span className="text-base">{p.authorEmoji}</span>
                      }
                      <span className="text-slate-600 text-xs">{p.author}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-slate-400 text-xs hidden lg:table-cell">
                    <p>{p.date}</p>
                    <p>{p.readTime}</p>
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button onClick={() => openEdit(p)} className="px-3 py-1.5 text-xs font-medium text-violet-600 hover:bg-violet-50 rounded-lg transition-colors">Edit</button>
                      <button onClick={() => setModal({ type: "delete", post: p })} className="px-3 py-1.5 text-xs font-medium text-red-500 hover:bg-red-50 rounded-lg transition-colors">Delete</button>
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
        <Modal title={modal === "add" ? "New Blog Post" : "Edit Blog Post"} onClose={closeModal}>
          <div className="space-y-4">
            {/* Cover image */}
            <ImageUploadField
              label="Cover Image"
              value={form.coverImage}
              onChange={(url) => setField("coverImage", url)}
              placeholder="https://… or paste URL"
              aspect="cover"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Category *">
                <input className={inputCls} value={form.category} onChange={(e) => setField("category", e.target.value)} placeholder="Freelancing Tips" />
              </Field>
              <Field label="Read Time">
                <input className={inputCls} value={form.readTime} onChange={(e) => setField("readTime", e.target.value)} placeholder="5 min read" />
              </Field>
            </div>
            <Field label="Title *">
              <input className={inputCls} value={form.title} onChange={(e) => setField("title", e.target.value)} placeholder="Article title…" />
            </Field>
            <Field label="Excerpt *">
              <textarea className={`${inputCls} resize-none`} rows={3} value={form.excerpt} onChange={(e) => setField("excerpt", e.target.value)} placeholder="Short summary shown in the card…" />
            </Field>

            {/* Author */}
            <div className="p-3 bg-slate-50 rounded-xl space-y-3">
              <p className="text-xs font-semibold text-slate-600 uppercase tracking-wider">Author</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Field label="Name *">
                  <input className={inputCls} value={form.author} onChange={(e) => setField("author", e.target.value)} placeholder="Priya Sharma" />
                </Field>
                <Field label="Role">
                  <input className={inputCls} value={form.authorRole} onChange={(e) => setField("authorRole", e.target.value)} placeholder="CEO, WinkGetJob" />
                </Field>
                <Field label="Fallback Emoji">
                  <input className={inputCls} value={form.authorEmoji} onChange={(e) => setField("authorEmoji", e.target.value)} placeholder="👩‍💼" />
                </Field>
              </div>
              <ImageUploadField
                label="Author Photo"
                value={form.authorImage}
                onChange={(url) => setField("authorImage", url)}
                placeholder="https://… or paste URL"
                aspect="avatar"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Field label="Date">
                <input className={inputCls} value={form.date} onChange={(e) => setField("date", e.target.value)} placeholder="Apr 28, 2026" />
              </Field>
              <Field label="Tags (comma-separated)">
                <input className={inputCls} value={form.tags} onChange={(e) => setField("tags", e.target.value)} placeholder="tips, hiring, guide" />
              </Field>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Field label="Card BG class">
                <input className={inputCls} value={form.bg} onChange={(e) => setField("bg", e.target.value)} placeholder="bg-green-50" />
              </Field>
              <Field label="Accent class">
                <input className={inputCls} value={form.accent} onChange={(e) => setField("accent", e.target.value)} placeholder="text-green-600" />
              </Field>
              <Field label="Badge class">
                <input className={inputCls} value={form.badge} onChange={(e) => setField("badge", e.target.value)} placeholder="bg-green-100 text-green-700" />
              </Field>
            </div>
            <label className="flex items-center gap-2.5 cursor-pointer select-none">
              <input type="checkbox" checked={form.featured} onChange={(e) => setField("featured", e.target.checked)}
                className="w-4 h-4 accent-violet-600 rounded" />
              <span className="text-sm font-medium text-slate-700">Mark as featured post</span>
              <span className="text-xs text-slate-400">(will unfeature current featured post)</span>
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
              <button onClick={handleSave} disabled={submitting || !form.category.trim() || !form.title.trim() || !form.excerpt.trim() || !form.author.trim()}
                className="px-5 py-2 text-sm font-semibold bg-violet-600 text-white rounded-xl hover:bg-violet-700 disabled:opacity-50 transition-colors">
                {submitting ? "Saving…" : "Save Post"}
              </button>
            </div>
          </div>
        </Modal>
      )}

      {isDeleteModal && deletePost && (
        <Modal title="Delete Blog Post" onClose={closeModal}>
          {deletePost.coverImage && (
            <img src={deletePost.coverImage} alt="" className="w-full h-28 object-cover rounded-xl mb-4" />
          )}
          <p className="text-sm text-slate-600 mb-5">Permanently delete <span className="font-semibold text-slate-800">"{deletePost.title}"</span>?</p>
          <div className="flex justify-end gap-2">
            <button onClick={closeModal} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors">Cancel</button>
            <button onClick={() => handleDelete(deletePost)} disabled={submitting} className="px-5 py-2 text-sm font-semibold bg-red-600 text-white rounded-xl hover:bg-red-700 disabled:opacity-50 transition-colors">
              {submitting ? "Deleting…" : "Delete"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "companies", label: "Trusted Companies", icon: "🏢" },
  { id: "categories", label: "Browse Categories", icon: "🗂️" },
  { id: "blog", label: "Blog Posts", icon: "✍️" },
];

export default function ContentManagementPage() {
  const [activeTab, setActiveTab] = useState<Tab>("companies");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Content Management</h1>
        <p className="text-sm text-slate-400 mt-0.5">Manage homepage companies, categories, and blog posts</p>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-2xl overflow-x-auto max-w-full">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
              activeTab === tab.id
                ? "bg-white text-violet-700 shadow-sm"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "companies" && <CompaniesTab />}
      {activeTab === "categories" && <CategoriesTab />}
      {activeTab === "blog" && <BlogTab />}
    </div>
  );
}
