"use client";

import { useEffect, useState, useCallback } from "react";
import { BlogPost, Skeleton, Modal, Field, inputCls, ImageUploadField } from "./shared";

const defaultBlogForm = {
  category: "", title: "", excerpt: "", author: "", authorRole: "", authorEmoji: "✍️",
  authorImage: "", coverImage: "",
  date: "", readTime: "5 min read", featured: false, tags: "",
  bg: "bg-gray-50", accent: "text-gray-600", badge: "bg-gray-100 text-gray-700",
};
type BlogForm = typeof defaultBlogForm;

export function BlogTab() {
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
              uploadUrl="/api/super-admin/content/blog/upload"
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
                uploadUrl="/api/super-admin/content/blog/upload"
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
