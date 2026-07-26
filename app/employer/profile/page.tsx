"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { normalizeFoundedYear } from "@/lib/formatBudget";

interface CompanyProfile {
  name: string;
  initials: string;
  category: string;
  subCategory: string;
  type: string;
  size: string;
  founded: string;
  headOffice: string;
  website: string;
  followers: number;
  about: string;
  services: string[];
  bannerUrl?: string | null;
  logoUrl?: string | null;
}

interface SocialLinks {
  linkedin?: string | null;
  twitter?: string | null;
  instagram?: string | null;
  youtube?: string | null;
}

interface KeyPerson {
  personId: string;
  name: string;
  role: string;
  linkedinUrl?: string | null;
}

interface Achievement {
  achievementId: string;
  title: string;
  org: string;
  year: string;
  icon?: string;
}

interface HiringDepartment {
  deptId: string;
  dept: string;
  roles: string[];
  count: number;
  isActive: boolean;
}

interface Benefit {
  benefitId: string;
  icon: string;
  title: string;
  description: string;
}

interface HiringStep {
  stepId: string;
  title: string;
  description: string;
  duration: string;
  order: number;
}

interface GalleryItem {
  mediaId: string;
  type: "image" | "video";
  url: string;
  caption: string;
}

interface PastJob {
  id: string;
  title: string;
  freelancer: string;
  initials: string;
  color: string;
  budget: string;
  duration: string;
  completedAt: string;
  status: string;
  ratingGiven: number;
}

interface RatingCategory {
  label: string;
  value: number;
}

interface EmployerReviewItem {
  reviewerName: string;
  overallRating: number;
  feedback: string;
  submittedAt?: string;
}

interface DashboardStat {
  label: string;
  value: string;
  change?: string;
}

const AVATAR_GRADIENTS = [
  "from-indigo-500 to-blue-600",
  "from-purple-500 to-violet-600",
  "from-teal-500 to-cyan-600",
  "from-rose-500 to-pink-600",
  "from-amber-500 to-orange-600",
  "from-green-500 to-emerald-600",
];

const AVATAR_BGS = ["bg-green-600", "bg-orange-500", "bg-pink-500", "bg-blue-500", "bg-indigo-500", "bg-teal-500", "bg-purple-500"];

const ACHIEVEMENT_STYLES = [
  { color: "from-amber-50 to-yellow-50 border-amber-200", badge: "bg-amber-100 text-amber-700", icon: "🏆" },
  { color: "from-blue-50 to-indigo-50 border-blue-200", badge: "bg-blue-100 text-blue-700", icon: "🌟" },
  { color: "from-green-50 to-emerald-50 border-green-200", badge: "bg-green-100 text-green-700", icon: "🛡️" },
  { color: "from-purple-50 to-violet-50 border-purple-200", badge: "bg-purple-100 text-purple-700", icon: "🎯" },
];

const DEPT_ICONS = ["💻", "🎨", "📣", "📊", "💰", "🔧", "📱", "🛒"];

function personInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase() || "?";
}

function avatarGradient(name: string) {
  const code = name.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  return AVATAR_GRADIENTS[code % AVATAR_GRADIENTS.length];
}

function parseTotalJobs(change?: string) {
  if (!change) return "0";
  const m = change.match(/(\d+)\s+total posted/);
  return m ? m[1] : "0";
}

function avatarBg(name: string) {
  const code = name.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  return AVATAR_BGS[code % AVATAR_BGS.length];
}

function resolveMediaUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  if (url.startsWith("data:") || url.startsWith("http://") || url.startsWith("https://")) return url;
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:5000";
  return `${backend}${url.startsWith("/") ? url : `/${url}`}`;
}

function companyInitials(name: string) {
  const trimmed = name.trim();
  if (!trimmed) return "?";
  const parts = trimmed.split(/\s+/).filter((w) => w.length > 1);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return trimmed.slice(0, 2).toUpperCase();
}

const DEFAULT_COMPANY: CompanyProfile = {
  name: "", initials: "?", category: "", subCategory: "", type: "Pvt Ltd",
  size: "", founded: "", headOffice: "", website: "", followers: 0, about: "", services: [],
  bannerUrl: null, logoUrl: null,
};

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    label: "in",
    url: "#",
    bg: "bg-blue-700",
    hover: "hover:bg-blue-800",
    followers: "3.2K",
  },
  {
    name: "Twitter / X",
    label: "𝕏",
    url: "#",
    bg: "bg-slate-900",
    hover: "hover:bg-black",
    followers: "1.8K",
  },
  {
    name: "Instagram",
    label: "▣",
    url: "#",
    bg: "bg-gradient-to-br from-purple-500 to-pink-500",
    hover: "hover:opacity-90",
    followers: "920",
  },
  {
    name: "YouTube",
    label: "▶",
    url: "#",
    bg: "bg-red-600",
    hover: "hover:bg-red-700",
    followers: "480",
  },
];

const ACHIEVEMENTS = [
  {
    title: "Best B2B SaaS Startup",
    org: "Nasscom Awards",
    year: "2024",
    icon: "🏆",
    color: "from-amber-50 to-yellow-50 border-amber-200",
    badge: "bg-amber-100 text-amber-700",
  },
  {
    title: "Top 50 Startups to Watch",
    org: "Economic Times",
    year: "2023",
    icon: "🌟",
    color: "from-blue-50 to-indigo-50 border-blue-200",
    badge: "bg-blue-100 text-blue-700",
  },
  {
    title: "ISO 27001 Certified",
    org: "Bureau Veritas",
    year: "2022",
    icon: "🛡️",
    color: "from-green-50 to-emerald-50 border-green-200",
    badge: "bg-green-100 text-green-700",
  },
  {
    title: "1 Lakh+ Active Users",
    org: "Internal Milestone",
    year: "2025",
    icon: "🎯",
    color: "from-purple-50 to-violet-50 border-purple-200",
    badge: "bg-purple-100 text-purple-700",
  },
];

const KEY_PERSONS = [
  {
    name: "Arjun Mehta",
    role: "Founder & CEO",
    initials: "AM",
    color: "from-indigo-500 to-blue-600",
    linkedin: "#",
  },
  {
    name: "Priya Sharma",
    role: "Chief Technology Officer",
    initials: "PS",
    color: "from-purple-500 to-violet-600",
    linkedin: "#",
  },
  {
    name: "Vikram Nair",
    role: "Head of Product",
    initials: "VN",
    color: "from-teal-500 to-cyan-600",
    linkedin: "#",
  },
  {
    name: "Divya Patel",
    role: "VP Engineering",
    initials: "DP",
    color: "from-rose-500 to-pink-600",
    linkedin: "#",
  },
];

const POSTS = [
  {
    id: 1,
    date: "April 28, 2026",
    content:
      "🚀 We're excited to announce the launch of TechVision CRM 3.0 — now with AI-powered insights and deeper Zoho integration! Check out the release notes on our website.",
    likes: 48,
    comments: 12,
    tag: "Product Update",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    date: "April 15, 2026",
    content:
      "We're hiring! Looking for talented React & Node.js developers to join our growing team. If you love building scalable SaaS products, apply via WinkGetJob — link in bio.",
    likes: 74,
    comments: 23,
    tag: "Hiring",
    tagColor: "bg-green-100 text-green-700",
  },
  {
    id: 3,
    date: "March 30, 2026",
    content:
      "Proud to cross the ₹10 Cr ARR milestone! 🎉 Thank you to our incredible team and the 500+ businesses that trust TechVision every day.",
    likes: 132,
    comments: 41,
    tag: "Milestone",
    tagColor: "bg-amber-100 text-amber-700",
  },
];

const HIRING_DEPARTMENTS = [
  {
    dept: "Engineering",
    icon: "💻",
    roles: ["Frontend Developer", "Backend Engineer", "DevOps", "QA Engineer"],
    count: 4,
    active: true,
  },
  {
    dept: "Design",
    icon: "🎨",
    roles: ["UI/UX Designer", "Graphic Designer"],
    count: 2,
    active: true,
  },
  {
    dept: "Marketing",
    icon: "📣",
    roles: ["Content Writer", "SEO Specialist"],
    count: 2,
    active: true,
  },
  {
    dept: "Sales",
    icon: "📊",
    roles: ["Business Development Manager"],
    count: 1,
    active: false,
  },
  {
    dept: "Finance",
    icon: "💰",
    roles: ["Accountant", "Financial Analyst"],
    count: 2,
    active: false,
  },
];

const PAST_JOBS = [
  {
    id: 1,
    title: "E-commerce React Application",
    freelancer: "Rahul Sharma",
    initials: "RS",
    color: "bg-green-600",
    budget: "₹45,000",
    duration: "3 months",
    completedAt: "March 2026",
    status: "Completed",
    ratingGiven: 5,
  },
  {
    id: 2,
    title: "Mobile App — React Native",
    freelancer: "Sanjay Joshi",
    initials: "SJ",
    color: "bg-orange-500",
    budget: "₹85,000",
    duration: "5 months",
    completedAt: "January 2026",
    status: "Completed",
    ratingGiven: 4,
  },
  {
    id: 3,
    title: "Brand Identity & Logo Design",
    freelancer: "Nisha Kapoor",
    initials: "NK",
    color: "bg-pink-500",
    budget: "₹12,000",
    duration: "3 weeks",
    completedAt: "December 2025",
    status: "Completed",
    ratingGiven: 5,
  },
  {
    id: 4,
    title: "SEO & Content Strategy",
    freelancer: "Deepak Sharma",
    initials: "DS",
    color: "bg-blue-500",
    budget: "₹18,000",
    duration: "2 months",
    completedAt: "November 2025",
    status: "Completed",
    ratingGiven: 4,
  },
  {
    id: 5,
    title: "CRM Integration (Salesforce)",
    freelancer: "Aishwarya Patel",
    initials: "AP",
    color: "bg-indigo-500",
    budget: "₹60,000",
    duration: "6 weeks",
    completedAt: "October 2025",
    status: "Completed",
    ratingGiven: 5,
  },
];

const FREELANCER_REVIEWS = [
  {
    name: "Rahul Sharma",
    role: "React Developer",
    initials: "RS",
    color: "bg-green-600",
    rating: 5,
    date: "March 2026",
    text: "TechVision is an absolute pleasure to work with. Requirements were crystal clear, feedback was prompt, and payments were released on time. This is how a professional client relationship should look.",
  },
  {
    name: "Sanjay Joshi",
    role: "React Native Developer",
    initials: "SJ",
    color: "bg-orange-500",
    rating: 5,
    date: "January 2026",
    text: "Great communication throughout the entire project. They respected timelines, gave constructive feedback, and the escrow system gave me complete confidence. Would work again.",
  },
  {
    name: "Nisha Kapoor",
    role: "Graphic Designer",
    initials: "NK",
    color: "bg-pink-500",
    rating: 4,
    date: "December 2025",
    text: "Professional team, clear brief, and fair budget. There were a few revision requests mid-project but they were reasonable. Would recommend as an employer.",
  },
];

const METRICS = [
  { label: "Jobs Posted", value: "18", icon: "📋" },
  { label: "Freelancers Hired", value: "14", icon: "👥" },
  { label: "Avg. Rating Given", value: "4.8★", icon: "⭐" },
  { label: "Total Spent", value: "₹8.4L", icon: "💰" },
];

const EMPLOYER_RATINGS = [
  { label: "Payment Timeliness", value: 4.9 },
  { label: "Clear Requirements", value: 4.7 },
  { label: "Communication", value: 4.8 },
  { label: "Fair Expectations", value: 4.6 },
  { label: "Overall Rating", value: 4.8 },
];

/* ── Sub-components ── */

function StarRow({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <svg
            key={i}
            className={`w-3.5 h-3.5 ${i <= Math.round(value) ? "text-yellow-400" : "text-slate-200"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${(value / 5) * 100}%` }} />
      </div>
      <span className="text-xs font-bold text-slate-700 w-6 text-right">{value}</span>
    </div>
  );
}

function Stars({ value, size = "sm" }: { value: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-5 h-5" : "w-3.5 h-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`${cls} ${i <= value ? "text-yellow-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ModalShell({ title, subtitle, onClose, children }: { title: string; subtitle?: string; onClose: () => void; children: React.ReactNode; }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="font-bold text-gray-900 text-base">{title}</h2>
            {subtitle ? <p className="text-xs text-gray-400 mt-0.5">{subtitle}</p> : null}
          </div>
          <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

function KeyPersonModal({ onClose, onSaved }: { onClose: () => void; onSaved: (p: KeyPerson) => void; }) {
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/employer/profile/key-persons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, role, linkedinUrl: linkedinUrl || undefined }),
      });
      const d = await res.json();
      if (d.data) onSaved({ personId: d.data.personId, name, role, linkedinUrl: linkedinUrl || null });
      onClose();
    } catch { /* ignore */ } finally { setSaving(false); }
  }

  return (
    <ModalShell title="Add Key Person" subtitle="Leadership & management team" onClose={onClose}>
      <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Role / Title</label>
          <input value={role} onChange={(e) => setRole(e.target.value)} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">LinkedIn URL (optional)</label>
          <input value={linkedinUrl} onChange={(e) => setLinkedinUrl(e.target.value)} placeholder="https://linkedin.com/in/..." className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <button type="submit" disabled={saving} className="w-full py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-50">
          {saving ? "Saving…" : "Add Person"}
        </button>
      </form>
    </ModalShell>
  );
}

function AchievementModal({ onClose, onSaved }: { onClose: () => void; onSaved: (a: Achievement) => void; }) {
  const [title, setTitle] = useState("");
  const [org, setOrg] = useState("");
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [icon, setIcon] = useState("🏆");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/employer/profile/achievements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, org, year, icon }),
      });
      const d = await res.json();
      if (d.data) onSaved({ achievementId: d.data.achievementId, title, org, year, icon });
      onClose();
    } catch { /* ignore */ } finally { setSaving(false); }
  }

  return (
    <ModalShell title="Add Achievement" subtitle="Awards, certifications & milestones" onClose={onClose}>
      <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Organization</label>
          <input value={org} onChange={(e) => setOrg(e.target.value)} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Year</label>
            <input value={year} onChange={(e) => setYear(e.target.value)} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Icon</label>
            <input value={icon} onChange={(e) => setIcon(e.target.value)} maxLength={4} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
        </div>
        <button type="submit" disabled={saving} className="w-full py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-50">
          {saving ? "Saving…" : "Add Achievement"}
        </button>
      </form>
    </ModalShell>
  );
}

function HiringDeptModal({ onClose, onSaved }: { onClose: () => void; onSaved: (d: HiringDepartment) => void; }) {
  const [dept, setDept] = useState("");
  const [rolesText, setRolesText] = useState("");
  const [count, setCount] = useState(1);
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const roles = rolesText.split(",").map((r) => r.trim()).filter(Boolean);
    setSaving(true);
    try {
      const res = await fetch("/api/employer/profile/hiring-departments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dept, roles, count }),
      });
      const d = await res.json();
      if (d.data) onSaved({ deptId: d.data.deptId, dept, roles, count, isActive: true });
      onClose();
    } catch { /* ignore */ } finally { setSaving(false); }
  }

  return (
    <ModalShell title="Add Department" subtitle="Departments currently recruiting" onClose={onClose}>
      <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Department Name</label>
          <input value={dept} onChange={(e) => setDept(e.target.value)} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Roles (comma-separated)</label>
          <input value={rolesText} onChange={(e) => setRolesText(e.target.value)} placeholder="Frontend Developer, Backend Engineer" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Open Roles Count</label>
          <input type="number" min={0} value={count} onChange={(e) => setCount(Number(e.target.value))} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <button type="submit" disabled={saving} className="w-full py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-50">
          {saving ? "Saving…" : "Add Department"}
        </button>
      </form>
    </ModalShell>
  );
}

function BenefitModal({ onClose, onSaved }: { onClose: () => void; onSaved: (b: Benefit) => void; }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("🎁");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/employer/profile/benefits", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, icon }),
      });
      const d = await res.json();
      if (d.data) onSaved({ benefitId: d.data.benefitId, title, description, icon });
      onClose();
    } catch { /* ignore */ } finally { setSaving(false); }
  }

  return (
    <ModalShell title="Add Employee Benefit" subtitle="Perks shown on your public profile" onClose={onClose}>
      <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Health Insurance" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Comprehensive medical cover for you & family" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Icon (emoji)</label>
          <input value={icon} onChange={(e) => setIcon(e.target.value)} maxLength={4} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <button type="submit" disabled={saving} className="w-full py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-50">
          {saving ? "Saving…" : "Add Benefit"}
        </button>
      </form>
    </ModalShell>
  );
}

function HiringStepModal({ onClose, onSaved, nextOrder }: { onClose: () => void; onSaved: (s: HiringStep) => void; nextOrder: number; }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [duration, setDuration] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/employer/profile/hiring-process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, duration, order: nextOrder }),
      });
      const d = await res.json();
      if (d.data) onSaved({ stepId: d.data.stepId, title, description, duration, order: nextOrder });
      onClose();
    } catch { /* ignore */ } finally { setSaving(false); }
  }

  return (
    <ModalShell title="Add Hiring Process Step" subtitle="Shown as a timeline to candidates" onClose={onClose}>
      <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Step Title</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Technical Interview" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
          <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="1:1 call with the hiring manager" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Typical Duration</label>
          <input value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="2-3 days" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <button type="submit" disabled={saving} className="w-full py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-50">
          {saving ? "Saving…" : "Add Step"}
        </button>
      </form>
    </ModalShell>
  );
}

function GalleryModal({ onClose, onSaved }: { onClose: () => void; onSaved: (g: GalleryItem) => void; }) {
  const [type, setType] = useState<"image" | "video">("image");
  const [url, setUrl] = useState("");
  const [caption, setCaption] = useState("");
  const [saving, setSaving] = useState(false);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setUrl(reader.result as string);
    reader.readAsDataURL(file);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/employer/profile/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type, url, caption }),
      });
      const d = await res.json();
      if (d.data) onSaved({ mediaId: d.data.mediaId, type, url, caption });
      onClose();
    } catch { /* ignore */ } finally { setSaving(false); }
  }

  return (
    <ModalShell title="Add Gallery Media" subtitle="Photos & videos of your workplace" onClose={onClose}>
      <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
        <div className="flex gap-2">
          {(["image", "video"] as const).map((t) => (
            <button key={t} type="button" onClick={() => setType(t)}
              className={`flex-1 py-2 rounded-xl border text-sm font-semibold capitalize transition ${type === t ? "border-green-500 bg-green-50 text-green-700" : "border-gray-200 text-gray-600"}`}>
              {t}
            </button>
          ))}
        </div>
        {type === "image" ? (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Upload Image</label>
            <input type="file" accept="image/*" onChange={handleFile} className="w-full text-sm" />
            {url && <img src={url} alt="Preview" className="mt-2 h-24 rounded-lg object-cover" />}
          </div>
        ) : (
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Video URL (YouTube/Vimeo)</label>
            <input value={url} onChange={(e) => setUrl(e.target.value)} required placeholder="https://youtube.com/watch?v=..." className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
        )}
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Caption (optional)</label>
          <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Our Bengaluru office" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
        </div>
        <button type="submit" disabled={saving || !url.trim()} className="w-full py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-50">
          {saving ? "Saving…" : "Add to Gallery"}
        </button>
      </form>
    </ModalShell>
  );
}

/* ── Edit Profile Modal ── */

function EditProfileModal({ onClose, company, onSave }: { onClose: () => void; company: CompanyProfile; onSave: (updated: CompanyProfile) => void; }) {
  const [name, setName] = useState(company.name);
  const [category, setCategory] = useState(company.category);
  const [size, setSize] = useState(company.size);
  const [location, setLocation] = useState(company.headOffice);
  const [website, setWebsite] = useState(company.website);
  const [about, setAbout] = useState(company.about);
  const [serviceInput, setServiceInput] = useState("");
  const [services, setServices] = useState([...company.services]);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  function addService() {
    const v = serviceInput.trim();
    if (v && !services.includes(v)) setServices((prev) => [...prev, v]);
    setServiceInput("");
  }
  function removeService(s: string) {
    setServices((prev) => prev.filter((x) => x !== s));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setSaveError("");
    try {
      const res = await fetch("/api/employer/profile", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          category,
          companySize: size,
          headOffice: location,
          website,
          about,
          services,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSaveError((data as { message?: string }).message || "Failed to save changes. Please try again.");
        return;
      }
      const updated: CompanyProfile = { ...company, name, category, size, headOffice: location, website, about, services };
      onSave(updated);
      setSaved(true);
      setTimeout(onClose, 1200);
    } catch {
      setSaveError("Failed to save changes. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }

  const SIZES = ["1–10", "11–50", "51–200", "201–500", "500+"];
  const INDUSTRIES = ["Software Products & SaaS", "IT Services", "E-commerce", "Fintech", "Healthtech", "EdTech", "Marketing", "Consulting", "Manufacturing", "Other"];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full sm:max-w-2xl sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="font-bold text-gray-900 text-base">Edit Company Profile</h2>
            <p className="text-xs text-gray-400 mt-0.5">Changes are visible to freelancers browsing your profile</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors p-1">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
          {/* Company name + industry */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Company Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Industry / Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none">
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
          </div>

          {/* Location + website */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Head Office Location</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, State, Country" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Website</label>
              <input value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="company.com" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
          </div>

          {/* Company size */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Company Size</label>
            <div className="flex gap-2 flex-wrap">
              {SIZES.map((s) => (
                <button key={s} type="button" onClick={() => setSize(s)}
                  className={`px-4 py-2 rounded-xl border text-sm font-semibold transition ${size === s ? "border-green-500 bg-green-50 text-green-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* About */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">About the Company</label>
            <textarea rows={5} value={about} onChange={(e) => setAbout(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none leading-relaxed" />
            <p className="text-xs text-gray-400 mt-1">{about.length}/1000 characters</p>
          </div>

          {/* Services */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Services Offered</label>
            <div className="flex gap-2 mb-2">
              <input value={serviceInput} onChange={(e) => setServiceInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addService(); }}}
                placeholder="Add a service and press Enter"
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              <button type="button" onClick={addService} className="px-4 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition">Add</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5 text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200">
                  {s}
                  <button type="button" onClick={() => removeService(s)} className="text-slate-400 hover:text-red-500 transition-colors">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </span>
              ))}
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 shrink-0">
          {saveError && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-2.5 mb-3">{saveError}</p>
          )}
          <div className="flex gap-3">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
            Cancel
          </button>
          <button
            onClick={(e) => handleSubmit(e as unknown as React.FormEvent)}
            disabled={saving}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 disabled:opacity-60 ${saved ? "bg-green-100 text-green-700" : "bg-green-600 text-white hover:bg-green-700"}`}
          >
            {saved ? (
              <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>Saved!</>
            ) : saving ? "Saving…" : "Save Changes"}
          </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Main Page ── */

export default function EmployerProfilePage() {
  const [company, setCompany] = useState<CompanyProfile>(DEFAULT_COMPANY);
  const [socialLinks, setSocialLinks] = useState<SocialLinks>({});
  const [keyPersons, setKeyPersons] = useState<KeyPerson[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [hiringDepartments, setHiringDepartments] = useState<HiringDepartment[]>([]);
  const [benefits, setBenefits] = useState<Benefit[]>([]);
  const [hiringProcess, setHiringProcess] = useState<HiringStep[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [pastJobs, setPastJobs] = useState<PastJob[]>([]);
  const [ratingCategories, setRatingCategories] = useState<RatingCategory[]>([]);
  const [ratingSummary, setRatingSummary] = useState({ avgRating: 0, totalReviews: 0 });
  const [employerReviews, setEmployerReviews] = useState<EmployerReviewItem[]>([]);
  const [metrics, setMetrics] = useState([
    { label: "Jobs Posted", value: "0", icon: "📋" },
    { label: "Freelancers Hired", value: "0", icon: "👥" },
    { label: "Avg. Rating", value: "—", icon: "⭐" },
    { label: "Escrow Balance", value: "₹0", icon: "💰" },
  ]);
  const [followed, setFollowed] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showKeyPersonModal, setShowKeyPersonModal] = useState(false);
  const [showAchievementModal, setShowAchievementModal] = useState(false);
  const [showHiringDeptModal, setShowHiringDeptModal] = useState(false);
  const [showBenefitModal, setShowBenefitModal] = useState(false);
  const [showHiringStepModal, setShowHiringStepModal] = useState(false);
  const [showGalleryModal, setShowGalleryModal] = useState(false);

  const loadProfile = useCallback(() => {
    Promise.all([
      fetch("/api/employer/profile", { credentials: "include", cache: "no-store" }),
      fetch("/api/employer/settings", { credentials: "include", cache: "no-store" }),
    ])
      .then(async ([profileRes, settingsRes]) => {
        const d = profileRes.ok ? await profileRes.json() : {};
        const settings = settingsRes.ok ? await settingsRes.json() : {};
        const companyPayload = (d.company ?? {}) as Record<string, unknown>;
        const data = (d.data ?? {}) as Record<string, unknown>;
        const settingsCompany = (settings.company ?? {}) as Record<string, string>;

        const name = String(
          settingsCompany.name ||
          companyPayload.name ||
          data.companyName ||
          data.name ||
          "",
        );
        const logoUrl = resolveMediaUrl(
          settingsCompany.logoUrl ||
          (companyPayload.logoUrl as string | null) ||
          (data.logoUrl as string | null),
        );
        const bannerUrl = resolveMediaUrl(
          settingsCompany.bannerUrl ||
          (companyPayload.bannerUrl as string | null) ||
          (data.bannerUrl as string | null),
        );

        setCompany({
          name,
          initials: companyInitials(name),
          category: String(data.category || data.industry || companyPayload.category || settingsCompany.industry || ""),
          subCategory: String(data.subCategory || companyPayload.subCategory || ""),
          type: String(data.companyType || companyPayload.type || "Pvt Ltd"),
          size: String(data.companySize || companyPayload.size || settingsCompany.companySize || ""),
          founded: normalizeFoundedYear(String(data.founded || companyPayload.founded || settingsCompany.founded || "")),
          headOffice: String(data.headOffice || companyPayload.headOffice || settingsCompany.location || ""),
          website: String(data.website || companyPayload.website || settingsCompany.website || ""),
          followers: Number(data.followers ?? companyPayload.followers) || 0,
          about: String(data.about || data.description || companyPayload.about || settingsCompany.description || ""),
          services: Array.isArray(d.services) ? d.services : Array.isArray(data.services) ? (data.services as string[]) : [],
          bannerUrl,
          logoUrl,
        });
        if (data.socialLinks && typeof data.socialLinks === "object") {
          setSocialLinks(data.socialLinks as SocialLinks);
        }
        if (Array.isArray(data.keyPersons)) setKeyPersons(data.keyPersons as KeyPerson[]);
        if (Array.isArray(data.achievements)) setAchievements(data.achievements as Achievement[]);
        if (Array.isArray(data.hiringDepartments)) setHiringDepartments(data.hiringDepartments as HiringDepartment[]);
        if (Array.isArray(data.benefits)) setBenefits(data.benefits as Benefit[]);
        if (Array.isArray(data.hiringProcess)) setHiringProcess((data.hiringProcess as HiringStep[]).slice().sort((a, b) => (a.order || 0) - (b.order || 0)));
        if (Array.isArray(data.gallery)) setGallery(data.gallery as GalleryItem[]);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    loadProfile();
    fetch("/api/employer/dashboard")
      .then((r) => r.json())
      .then((d) => {
        const stats = (d.stats ?? []) as DashboardStat[];
        const activeJobs = stats.find((s) => s.label === "Active Jobs");
        const hires = stats.find((s) => s.label === "Total Hires");
        const escrow = stats.find((s) => s.label === "Escrow Balance");
        setMetrics((prev) => [
          { ...prev[0], value: parseTotalJobs(activeJobs?.change) },
          { ...prev[1], value: hires?.value ?? "0" },
          prev[2],
          { ...prev[3], value: escrow?.value ?? "₹0" },
        ]);
      })
      .catch(() => {});
    fetch("/api/employer/profile/past-jobs?limit=5")
      .then((r) => r.json())
      .then((d) => { if (Array.isArray(d.data)) setPastJobs(d.data); })
      .catch(() => {});
    Promise.all([
      fetch("/api/employer/reviews/summary").then((r) => r.json()),
      fetch("/api/employer/reviews/received?limit=5").then((r) => r.json()),
    ])
      .then(([summary, received]) => {
        const s = summary.data ?? summary;
        setRatingSummary({ avgRating: s.avgRating ?? 0, totalReviews: s.totalReviews ?? 0 });
        setRatingCategories(s.categories ?? []);
        setMetrics((prev) => [
          prev[0],
          prev[1],
          { ...prev[2], value: s.totalReviews ? `${s.avgRating}★` : "—" },
          prev[3],
        ]);
        const rows = received.data ?? [];
        setEmployerReviews(rows.slice(0, 5));
      })
      .catch(() => {});
  }, [loadProfile]);

  async function removeKeyPerson(personId: string) {
    await fetch(`/api/employer/profile/key-persons/${personId}`, { method: "DELETE" });
    setKeyPersons((prev) => prev.filter((p) => p.personId !== personId));
  }

  async function removeAchievement(achievementId: string) {
    await fetch(`/api/employer/profile/achievements/${achievementId}`, { method: "DELETE" });
    setAchievements((prev) => prev.filter((a) => a.achievementId !== achievementId));
  }

  async function removeHiringDept(deptId: string) {
    await fetch(`/api/employer/profile/hiring-departments/${deptId}`, { method: "DELETE" });
    setHiringDepartments((prev) => prev.filter((d) => d.deptId !== deptId));
  }

  async function removeBenefit(benefitId: string) {
    await fetch(`/api/employer/profile/benefits/${benefitId}`, { method: "DELETE" });
    setBenefits((prev) => prev.filter((b) => b.benefitId !== benefitId));
  }

  async function removeHiringStep(stepId: string) {
    await fetch(`/api/employer/profile/hiring-process/${stepId}`, { method: "DELETE" });
    setHiringProcess((prev) => prev.filter((s) => s.stepId !== stepId));
  }

  async function removeGalleryItem(mediaId: string) {
    await fetch(`/api/employer/profile/gallery/${mediaId}`, { method: "DELETE" });
    setGallery((prev) => prev.filter((g) => g.mediaId !== mediaId));
  }

  const socialPlatforms = [
    { key: "linkedin" as const, name: "LinkedIn", label: "in", bg: "bg-blue-700", hover: "hover:bg-blue-800" },
    { key: "twitter" as const, name: "Twitter / X", label: "𝕏", bg: "bg-slate-900", hover: "hover:bg-black" },
    { key: "instagram" as const, name: "Instagram", label: "▣", bg: "bg-gradient-to-br from-purple-500 to-pink-500", hover: "hover:opacity-90" },
    { key: "youtube" as const, name: "YouTube", label: "▶", bg: "bg-red-600", hover: "hover:bg-red-700" },
  ].filter((s) => socialLinks[s.key]);

  const DASHBOARD_LINKS: { label: string; icon: string; href: string; desc: string; color: string; badge?: number }[] = [
    { label: "Post a Job", icon: "📋", href: "/employer/post-job", desc: "Create new listing", color: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100" },
    { label: "Applications", icon: "👥", href: "/employer/applications", desc: "Pending review", color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" },
    { label: "My Jobs", icon: "💼", href: "/employer/jobs", desc: "Active listings", color: "bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100" },
    { label: "Payments", icon: "💳", href: "/employer/payments", desc: "Escrow & history", color: "bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100" },
    { label: "Messages", icon: "💬", href: "/employer/messages", desc: "Messages", color: "bg-pink-50 text-pink-700 border-pink-200 hover:bg-pink-100" },
    { label: "Reviews", icon: "⭐", href: "/employer/reviews", desc: "Reviews", color: "bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100" },
  ];

  return (
    <div className="space-y-5 max-w-[900px]">

      {/* ══ 0. DASHBOARD OVERVIEW STRIP ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900 text-sm">Dashboard Quick Access</h2>
            <p className="text-xs text-slate-400 mt-0.5">Manage all aspects of your employer account</p>
          </div>
          <Link href="/employer" className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
            Full Dashboard →
          </Link>
        </div>
        <div className="px-5 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {DASHBOARD_LINKS.map((link) => (
            <Link key={link.label} href={link.href}
              className={`relative flex flex-col items-center text-center p-3 rounded-xl border transition-all group ${link.color}`}>
              {link.badge ? (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {link.badge > 9 ? "9+" : link.badge}
                </span>
              ) : null}
              <span className="text-xl mb-1.5">{link.icon}</span>
              <p className="text-xs font-bold leading-tight">{link.label}</p>
              <p className="text-[10px] mt-0.5 opacity-70 leading-tight">{link.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* ══ 1. COMPANY HERO CARD ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm">

        {/* Banner */}
        <div className="overflow-hidden rounded-t-2xl">
        <div
          className="h-44 relative overflow-hidden bg-gradient-to-r from-slate-800 via-slate-700 to-indigo-900"
          style={company.bannerUrl ? { backgroundImage: `url(${company.bannerUrl})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}
        >
          {!company.bannerUrl && (
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage:
                "linear-gradient(45deg,white 25%,transparent 25%),linear-gradient(-45deg,white 25%,transparent 25%),linear-gradient(45deg,transparent 75%,white 75%),linear-gradient(-45deg,transparent 75%,white 75%)",
              backgroundSize: "20px 20px",
              backgroundPosition: "0 0,0 10px,10px -10px,-10px 0px",
            }}
          />
          )}
          {/* edit cover */}
          <Link href="/employer/settings" className="absolute top-3 right-3 bg-white/15 hover:bg-white/25 text-white text-xs font-medium px-3 py-1.5 rounded-lg backdrop-blur transition-colors flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            Edit Banner
          </Link>
        </div>
        </div>

        <div className="px-6 pb-6">
          {/* Logo + name row — only logo overlaps banner, not the company title */}
          <div className="flex flex-col sm:flex-row sm:items-start gap-4 mb-5">
            <div className="relative shrink-0 -mt-10 z-10">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg ring-4 ring-white overflow-hidden">
                {company.logoUrl ? (
                  <img src={company.logoUrl} alt={`${company.name || "Company"} logo`} className="w-full h-full object-cover" />
                ) : (
                  company.initials
                )}
              </div>
              <Link href="/employer/settings" className="absolute -bottom-1 -right-1 w-6 h-6 bg-white border border-slate-200 rounded-full shadow flex items-center justify-center hover:bg-slate-50 transition-colors" aria-label="Edit logo">
                <svg className="w-3.5 h-3.5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </Link>
            </div>

            <div className="flex-1 min-w-0 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 sm:pt-1">
            {/* Name + category */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-extrabold text-slate-900 leading-snug">{company.name || "Your Company"}</h1>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Verified Employer
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-0.5 font-medium">
                {[company.category, company.subCategory].filter(Boolean).join(" · ") || "Add industry in Edit Profile"}
              </p>

              {/* Meta row */}
              <div className="flex items-center gap-3 mt-2 flex-wrap text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  {company.type}
                </span>
                <span className="text-slate-200">·</span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {company.size} employees
                </span>
                <span className="text-slate-200">·</span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Founded {company.founded}
                </span>
                <span className="text-slate-200">·</span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {company.headOffice}
                </span>
                {company.website ? (
                <>
                <span className="text-slate-200">·</span>
                <a href={company.website.startsWith("http") ? company.website : `https://${company.website}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-green-600 hover:underline">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  {company.website}
                </a>
                </>
                ) : null}
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                onClick={() => setFollowed((f) => !f)}
                className={`text-sm font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                  followed
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {followed ? (
                  <>
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Following
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Follow
                  </>
                )}
              </button>
              <button onClick={() => setShowEdit(true)} className="text-sm font-semibold text-slate-700 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                Edit Profile
              </button>
              <Link href="/employer/post-job" className="text-sm font-semibold bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
                Create Job
              </Link>
            </div>
            </div>
          </div>

          {/* Followers count */}
          <p className="text-xs text-slate-400 mb-4">
            <span className="font-semibold text-slate-700">{(company.followers + (followed ? 1 : 0)).toLocaleString()}</span> followers
          </p>

          {/* About */}
          <div className="mb-5">
            <h3 className="text-sm font-bold text-slate-900 mb-1.5">About the Company</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{company.about || "No description added yet. Click Edit Profile to add one."}</p>
          </div>

          {/* Services */}
          <div className="mb-5">
            <h3 className="text-sm font-bold text-slate-900 mb-2">Services</h3>
            <div className="flex flex-wrap gap-2">
              {company.services.map((s) => (
                <span key={s} className="text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200 hover:bg-slate-200 transition-colors cursor-default">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Social Media */}
          {socialPlatforms.length > 0 && (
          <div className="mb-5">
            <h3 className="text-sm font-bold text-slate-900 mb-2">Social Media</h3>
            <div className="flex flex-wrap gap-3">
              {socialPlatforms.map((s) => (
                <a
                  key={s.name}
                  href={socialLinks[s.key] || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-2 ${s.bg} ${s.hover} text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-opacity`}
                >
                  <span className="text-sm">{s.label}</span>
                  <span>{s.name}</span>
                </a>
              ))}
            </div>
          </div>
          )}

          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {metrics.map((m) => (
              <div key={m.label} className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
                <p className="text-2xl mb-1">{m.icon}</p>
                <p className="text-lg font-extrabold text-slate-900">{m.value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ 2. KEY PERSONS ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Key Persons</h2>
            <p className="text-xs text-slate-400 mt-0.5">Leadership & management team</p>
          </div>
          <button type="button" onClick={() => setShowKeyPersonModal(true)} className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Person
          </button>
        </div>
        <div className="px-6 py-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {keyPersons.length === 0 ? (
            <p className="col-span-full text-sm text-slate-400 text-center py-6">No key persons added yet.</p>
          ) : keyPersons.map((p) => (
            <div key={p.personId} className="relative flex flex-col items-center text-center gap-2 p-3 rounded-xl hover:bg-slate-50 transition-colors group">
              <button type="button" onClick={() => removeKeyPerson(p.personId)} className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-opacity" aria-label="Remove">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${avatarGradient(p.name)} flex items-center justify-center text-white font-extrabold text-base shadow`}>
                {personInitials(p.name)}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{p.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{p.role}</p>
              </div>
              {p.linkedinUrl ? (
              <a href={p.linkedinUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100 hover:bg-blue-100 transition-colors">
                <span className="font-bold">in</span> LinkedIn
              </a>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      {/* ══ 3. ACHIEVEMENTS ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Achievements</h2>
            <p className="text-xs text-slate-400 mt-0.5">Awards, certifications & milestones</p>
          </div>
          <button type="button" onClick={() => setShowAchievementModal(true)} className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add
          </button>
        </div>
        <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {achievements.length === 0 ? (
            <p className="col-span-full text-sm text-slate-400 text-center py-6">No achievements added yet.</p>
          ) : achievements.map((a, i) => {
            const style = ACHIEVEMENT_STYLES[i % ACHIEVEMENT_STYLES.length];
            return (
            <div key={a.achievementId} className={`relative flex items-start gap-4 p-4 rounded-xl border bg-gradient-to-br ${style.color} group`}>
              <button type="button" onClick={() => removeAchievement(a.achievementId)} className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-500 transition-opacity" aria-label="Remove">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div className="text-3xl shrink-0">{a.icon || style.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800">{a.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{a.org}</p>
                <span className={`inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${style.badge}`}>
                  {a.year}
                </span>
              </div>
            </div>
            );
          })}
        </div>
      </div>

      {/* ══ 4. HIRING BY DEPARTMENT ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Hiring by Department</h2>
            <p className="text-xs text-slate-400 mt-0.5">Active departments currently recruiting freelancers</p>
          </div>
          <button type="button" onClick={() => setShowHiringDeptModal(true)} className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Department
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {hiringDepartments.length === 0 ? (
            <p className="px-6 py-8 text-sm text-slate-400 text-center">No hiring departments added yet.</p>
          ) : hiringDepartments.map((d, i) => (
            <div key={d.deptId} className="flex items-start gap-4 px-6 py-4 hover:bg-slate-50/60 transition-colors group">
              <span className="text-2xl shrink-0 mt-0.5">{DEPT_ICONS[i % DEPT_ICONS.length]}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <p className="text-sm font-bold text-slate-800">{d.dept}</p>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      d.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {d.isActive ? "● Actively Hiring" : "Paused"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(d.roles || []).map((r) => (
                    <span key={r} className="text-xs bg-white border border-slate-200 text-slate-600 px-2.5 py-0.5 rounded-full">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
              <div className="shrink-0 text-right flex flex-col items-end gap-1">
                <p className="text-lg font-extrabold text-slate-900">{d.count ?? (d.roles?.length || 0)}</p>
                <p className="text-[10px] text-slate-400">open role{(d.count ?? 0) !== 1 ? "s" : ""}</p>
                <button type="button" onClick={() => removeHiringDept(d.deptId)} className="opacity-0 group-hover:opacity-100 text-xs text-red-500 hover:text-red-600">Remove</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ 4b. EMPLOYEE BENEFITS ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Employee Benefits</h2>
            <p className="text-xs text-slate-400 mt-0.5">Perks shown on your public profile</p>
          </div>
          <button type="button" onClick={() => setShowBenefitModal(true)} className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Benefit
          </button>
        </div>
        <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {benefits.length === 0 ? (
            <p className="col-span-full text-sm text-slate-400 text-center py-6">No benefits added yet.</p>
          ) : benefits.map((b) => (
            <div key={b.benefitId} className="relative flex items-start gap-3 p-4 rounded-xl border border-slate-100 bg-slate-50/60 group">
              <button type="button" onClick={() => removeBenefit(b.benefitId)} className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 text-slate-300 hover:text-red-500 transition-opacity" aria-label="Remove">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              <div className="text-2xl shrink-0">{b.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800">{b.title}</p>
                {b.description && <p className="text-xs text-slate-500 mt-0.5">{b.description}</p>}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ 4c. HIRING PROCESS TIMELINE ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Hiring Process</h2>
            <p className="text-xs text-slate-400 mt-0.5">Shown as a timeline to candidates</p>
          </div>
          <button type="button" onClick={() => setShowHiringStepModal(true)} className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Step
          </button>
        </div>
        <div className="px-6 py-5">
          {hiringProcess.length === 0 ? (
            <p className="text-sm text-slate-400 text-center py-6">No hiring process steps added yet.</p>
          ) : (
            <ol className="space-y-4">
              {hiringProcess.map((s, i) => (
                <li key={s.stepId} className="relative flex items-start gap-3 group">
                  <span className="w-7 h-7 rounded-full bg-green-100 text-green-700 text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-bold text-slate-800">{s.title}</p>
                      {s.duration && <span className="text-[10px] font-semibold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{s.duration}</span>}
                    </div>
                    {s.description && <p className="text-xs text-slate-500 mt-0.5">{s.description}</p>}
                  </div>
                  <button type="button" onClick={() => removeHiringStep(s.stepId)} className="opacity-0 group-hover:opacity-100 text-xs text-red-500 hover:text-red-600 shrink-0">Remove</button>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      {/* ══ 4d. COMPANY GALLERY ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Company Gallery</h2>
            <p className="text-xs text-slate-400 mt-0.5">Photos & videos of your workplace</p>
          </div>
          <button type="button" onClick={() => setShowGalleryModal(true)} className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            Add Media
          </button>
        </div>
        <div className="px-6 py-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {gallery.length === 0 ? (
            <p className="col-span-full text-sm text-slate-400 text-center py-6">No gallery media added yet.</p>
          ) : gallery.map((g) => (
            <div key={g.mediaId} className="relative rounded-xl overflow-hidden border border-slate-100 aspect-square bg-slate-100 group">
              {g.type === "image" ? (
                <img src={g.url} alt={g.caption || "Gallery"} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400 text-3xl">▶</div>
              )}
              <button type="button" onClick={() => removeGalleryItem(g.mediaId)} className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/50 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity" aria-label="Remove">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
              {g.caption && <p className="absolute bottom-0 left-0 right-0 text-[10px] text-white bg-black/50 px-2 py-1 truncate">{g.caption}</p>}
            </div>
          ))}
        </div>
      </div>

      {/* ══ 5. POSTS — hidden per product request (keep code, do not delete) ══ */}
      {false && (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Posts</h2>
            <p className="text-xs text-slate-400 mt-0.5">Company updates & announcements</p>
          </div>
          <button type="button" className="text-sm font-semibold bg-green-600 text-white px-3.5 py-1.5 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-1.5">
            New Post
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {POSTS.map((post) => (
            <div key={post.id} className="px-6 py-5 hover:bg-slate-50/40 transition-colors">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-extrabold text-xs shrink-0">
                  {company.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-bold text-slate-900">{company.name}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${post.tagColor}`}>{post.tag}</span>
                    <span className="text-xs text-slate-400 ml-auto shrink-0">{post.date}</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{post.content}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      )}

      {/* ══ 6. EMPLOYER RATINGS ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">Employer Ratings</h2>
          <p className="text-xs text-slate-400 mt-0.5">How freelancers rate working with {company.name}</p>
        </div>
        <div className="px-6 py-5">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="text-center shrink-0">
              <p className="text-5xl font-extrabold text-slate-900">{ratingSummary.avgRating || "—"}</p>
              <div className="flex items-center gap-0.5 justify-center my-1.5">
                <Stars value={Math.round(ratingSummary.avgRating)} size="md" />
              </div>
              <p className="text-xs text-slate-400">
                {ratingSummary.totalReviews > 0
                  ? `Based on ${ratingSummary.totalReviews} review${ratingSummary.totalReviews === 1 ? "" : "s"}`
                  : "No reviews yet — hired seekers can rate you after project completion"}
              </p>
            </div>
            <div className="flex-1 min-w-[200px] space-y-2.5">
              {(ratingCategories.length ? ratingCategories : [
                { label: "Payment Timeliness", value: 0 },
                { label: "Clear Requirements", value: 0 },
                { label: "Communication", value: 0 },
                { label: "Fair Expectations", value: 0 },
              ]).map((r) => (
                <div key={r.label} className="flex items-center gap-4">
                  <span className="text-xs text-slate-500 w-44 shrink-0">{r.label}</span>
                  <StarRow value={r.value} />
                </div>
              ))}
            </div>
          </div>
          {employerReviews.length > 0 && (
            <div className="mt-6 pt-6 border-t border-slate-100 space-y-4">
              <h3 className="text-sm font-bold text-slate-900">Recent Reviews</h3>
              {employerReviews.map((r, i) => (
                <div key={i} className="flex gap-3">
                  <div className={`w-9 h-9 rounded-full ${avatarBg(r.reviewerName)} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                    {personInitials(r.reviewerName)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-sm font-semibold text-slate-900">{r.reviewerName}</span>
                      <Stars value={Math.round(r.overallRating)} />
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{r.feedback}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ══ 7. CREATE JOB BANNER ══ */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-lg mb-1">Ready to hire your next freelancer?</h3>
          <p className="text-green-100 text-sm">Post a new job and get matched with verified talent in minutes.</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Link href="/employer/jobs" className="text-sm font-semibold bg-white/15 border border-white/30 text-white px-4 py-2.5 rounded-xl hover:bg-white/25 transition-colors whitespace-nowrap">
            Manage Jobs
          </Link>
          <Link href="/employer/post-job" className="text-sm font-semibold bg-white text-green-700 px-5 py-2.5 rounded-xl hover:bg-green-50 transition-colors flex items-center gap-1.5 whitespace-nowrap">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
            Post a Job
          </Link>
        </div>
      </div>

      {/* ══ 8. COMPLETED JOBS ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">Completed Jobs ({pastJobs.length})</h2>
          <p className="text-xs text-slate-400 mt-0.5">Recently completed contracts with freelancers</p>
        </div>
        <div className="divide-y divide-slate-50">
          {pastJobs.length === 0 ? (
            <p className="px-6 py-10 text-sm text-slate-400 text-center">No completed jobs yet.</p>
          ) : pastJobs.map((job) => (
            <div key={job.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/60 transition-colors">
              <div className={`w-9 h-9 rounded-xl ${job.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                {job.initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-slate-800 text-sm truncate">{job.title}</p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {job.freelancer} · {job.duration} · {job.completedAt}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm font-bold text-slate-700">{job.budget}</span>
                {job.ratingGiven > 0 ? <Stars value={job.ratingGiven} /> : null}
                <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">
                  {job.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ Freelancer Reviews tab — hidden per product request (keep code, do not delete) ══ */}
      {false && (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-100">
          <button type="button" className="flex-1 sm:flex-none sm:px-8 py-4 text-sm font-semibold text-slate-900 relative">
            Freelancer Reviews ({FREELANCER_REVIEWS.length})
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full" />
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {FREELANCER_REVIEWS.map((r, i) => (
            <div key={i} className="px-6 py-5 hover:bg-slate-50/60 transition-colors">
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full ${r.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                  {r.initials}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <div>
                      <span className="text-sm font-semibold text-slate-900">{r.name}</span>
                      <span className="text-xs text-slate-400 ml-2">{r.role}</span>
                    </div>
                    <span className="text-xs text-slate-400">{r.date}</span>
                  </div>
                  <div className="mb-2"><Stars value={r.rating} /></div>
                  <p className="text-sm text-slate-600 leading-relaxed">{r.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      )}

      {showEdit && <EditProfileModal onClose={() => setShowEdit(false)} company={company} onSave={(updated) => { setCompany(updated); loadProfile(); }} />}
      {showKeyPersonModal && <KeyPersonModal onClose={() => setShowKeyPersonModal(false)} onSaved={(p) => setKeyPersons((prev) => [...prev, p])} />}
      {showAchievementModal && <AchievementModal onClose={() => setShowAchievementModal(false)} onSaved={(a) => setAchievements((prev) => [...prev, a])} />}
      {showHiringDeptModal && <HiringDeptModal onClose={() => setShowHiringDeptModal(false)} onSaved={(d) => setHiringDepartments((prev) => [...prev, d])} />}
      {showBenefitModal && <BenefitModal onClose={() => setShowBenefitModal(false)} onSaved={(b) => setBenefits((prev) => [...prev, b])} />}
      {showHiringStepModal && (
        <HiringStepModal
          onClose={() => setShowHiringStepModal(false)}
          onSaved={(s) => setHiringProcess((prev) => [...prev, s])}
          nextOrder={hiringProcess.length}
        />
      )}
      {showGalleryModal && <GalleryModal onClose={() => setShowGalleryModal(false)} onSaved={(g) => setGallery((prev) => [...prev, g])} />}
    </div>
  );
}
