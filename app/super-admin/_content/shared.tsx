"use client";

import { useState } from "react";

export interface Company {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string | null;
  is_featured: boolean;
  display_order: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image_url: string | null;
  color: string;
  bg_color: string;
  text_color: string;
  topSkills: string[];
  featured: boolean;
  order: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo_url: string | null;
  is_featured: boolean;
  display_order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar_url: string | null;
  rating: number;
  is_featured: boolean;
  display_order: number;
}

export interface AboutStat {
  id: string;
  label: string;
  value: number;
  prefix: string;
  suffix: string;
  is_active: boolean;
  display_order: number;
}

export interface Faq {
  id: string;
  question: string;
  answer: string;
  category: string;
  icon: string;
  is_active: boolean;
  show_on_support: boolean;
  show_on_contact: boolean;
  display_order: number;
}

export interface BlogPost {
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

export function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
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

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">{label}</label>
      {children}
    </div>
  );
}

export const inputCls = "w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-400 text-slate-800 placeholder-slate-400";

export function ImageUploadField({
  label, value, onChange, placeholder, aspect, uploadUrl,
}: {
  label: string; value: string; onChange: (url: string) => void;
  placeholder: string; aspect: "cover" | "avatar"; uploadUrl: string;
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setError("");
    setUploading(true);
    const fd = new FormData();
    fd.append("image", file);
    try {
      const res = await fetch(uploadUrl, { method: "POST", body: fd });
      const data = await res.json();
      if (data.success) onChange(data.url);
      else setError(data.error?.message ?? data.message ?? "Upload failed");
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
        className={`${inputCls} mt-2`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
