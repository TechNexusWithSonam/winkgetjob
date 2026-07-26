"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import JobApplyActions from "../../components/JobApplyActions";
import ProfileAvatar from "../../components/ProfileAvatar";
import { resolveMediaUrl } from "@/lib/mediaUrl";
import { useSeekerAppliedJobs } from "@/lib/hooks/useSeekerAppliedJobs";
import SeekerEmployerReviewCTA from "../../components/reviews/SeekerEmployerReviewCTA";

interface EmployerReview {
  freelancer: string;
  initials: string;
  rating: number;
  comment: string;
  project: string;
  date: string;
}

interface KeyPerson {
  personId?: string;
  name: string;
  role: string;
  linkedinUrl?: string | null;
}

interface Achievement {
  achievementId?: string;
  title: string;
  org: string;
  year: string;
  icon?: string;
}

interface HiringDepartment {
  deptId?: string;
  dept: string;
  roles: string[];
  count: number;
  isActive: boolean;
}

interface Benefit {
  benefitId?: string;
  icon: string;
  title: string;
  description: string;
}

interface HiringStep {
  stepId?: string;
  title: string;
  description: string;
  duration: string;
  order: number;
}

interface GalleryItem {
  mediaId?: string;
  type: "image" | "video";
  url: string;
  caption: string;
}

interface HiringTrendPoint {
  month: string;
  count: number;
}

interface EmployerInsights {
  jobsFilled: number;
  hiringTrend: HiringTrendPoint[];
  applicationSuccessRate: number | null;
  avgResponseTimeHours: number | null;
  totalApplications: number;
}

interface SocialLinks {
  linkedin?: string | null;
  twitter?: string | null;
  instagram?: string | null;
  youtube?: string | null;
}

interface EmployerJob {
  id: string;
  title: string;
  budget: number;
  budgetType: string;
  salaryMax?: number | null;
  workMode: string;
  experience: string;
  applicants: number;
  skills: string[];
  isFeatured?: boolean;
  isUrgent?: boolean;
  postedAt?: string;
  deadline?: string | null;
}

interface RelatedEmployer {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  avatarUrl?: string | null;
  industry: string;
  category: string;
  location: string;
  avgRating: number;
  reviewCount: number;
  activeJobs: number;
  about: string;
}

interface Employer {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  avatarUrl?: string | null;
  bannerUrl?: string | null;
  tagline: string;
  location: string;
  memberSince: string;
  website?: string;
  industry: string;
  category: string;
  subCategory: string;
  companyType: string;
  companySize: string;
  founded: string;
  followers: number;
  totalJobs: number;
  activeJobs: number;
  avgRating: number;
  totalReviews: number;
  hireRate: number;
  isVerified?: boolean;
  about: string;
  services: string[];
  skills: string[];
  socialLinks: SocialLinks;
  keyPersons: KeyPerson[];
  achievements: Achievement[];
  hiringDepartments: HiringDepartment[];
  benefits: Benefit[];
  hiringProcess: HiringStep[];
  gallery: GalleryItem[];
  insights: EmployerInsights;
  reviews: EmployerReview[];
}

const ACHIEVEMENT_STYLES = [
  { color: "from-amber-50 to-yellow-50 border-amber-200", badge: "bg-amber-100 text-amber-700", icon: "🏆" },
  { color: "from-blue-50 to-indigo-50 border-blue-200", badge: "bg-blue-100 text-blue-700", icon: "🌟" },
  { color: "from-green-50 to-emerald-50 border-green-200", badge: "bg-green-100 text-green-700", icon: "🛡️" },
  { color: "from-purple-50 to-violet-50 border-purple-200", badge: "bg-purple-100 text-purple-700", icon: "🎯" },
];

const DEPT_ICONS = ["💻", "🎨", "📣", "📊", "💰", "🔧", "📱", "🛒"];

const SOCIAL_PLATFORMS = [
  { key: "linkedin" as const, name: "LinkedIn", label: "in", bg: "bg-blue-700", hover: "hover:bg-blue-800" },
  { key: "twitter" as const, name: "Twitter / X", label: "𝕏", bg: "bg-slate-900", hover: "hover:bg-black" },
  { key: "instagram" as const, name: "Instagram", label: "▣", bg: "bg-gradient-to-br from-purple-500 to-pink-500", hover: "hover:opacity-90" },
  { key: "youtube" as const, name: "YouTube", label: "▶", bg: "bg-red-600", hover: "hover:bg-red-700" },
];

const NAV_ITEMS = [
  { id: "overview", label: "Overview" },
  { id: "jobs", label: "Jobs" },
  { id: "about", label: "About" },
  { id: "benefits", label: "Benefits" },
  { id: "reviews", label: "Reviews" },
  { id: "photos", label: "Photos" },
  { id: "hiring-process", label: "Hiring Process" },
];

const AVATAR_BG: Record<string, string> = {
  blue: "bg-blue-500", green: "bg-green-500", purple: "bg-purple-500", orange: "bg-orange-500",
  pink: "bg-pink-500", teal: "bg-teal-500", red: "bg-red-500", indigo: "bg-indigo-500",
};

function resolveAvatarClass(color: string) {
  if (!color) return "bg-gray-500";
  if (color.startsWith("bg-")) return color;
  return AVATAR_BG[color] || "bg-gray-500";
}

function formatMemberSince(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

function personInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase() || "?";
}

function avatarGradient(name: string) {
  const gradients = [
    "from-indigo-500 to-blue-600",
    "from-purple-500 to-violet-600",
    "from-teal-500 to-cyan-600",
    "from-rose-500 to-pink-600",
    "from-amber-500 to-orange-600",
    "from-green-500 to-emerald-600",
  ];
  const code = name.split("").reduce((s, c) => s + c.charCodeAt(0), 0);
  return gradients[code % gradients.length];
}

function mapEmployerFromApi(d: Record<string, unknown>): Employer {
  const insightsRaw = (d.insights && typeof d.insights === "object" ? d.insights : {}) as Record<string, unknown>;
  return {
    id: String(d.id),
    name: String(d.name || ""),
    initials: String(d.initials || "??"),
    avatarColor: resolveAvatarClass(String(d.avatarColor || "blue")),
    avatarUrl: d.avatarUrl ? resolveMediaUrl(String(d.avatarUrl)) : null,
    bannerUrl: d.bannerUrl ? resolveMediaUrl(String(d.bannerUrl)) : null,
    tagline: String(d.tagline || (d.about ? String(d.about).slice(0, 120) + (String(d.about).length > 120 ? "…" : "") : "")),
    location: String(d.location || ""),
    memberSince: formatMemberSince(String(d.memberSince || "")),
    website: d.website ? String(d.website) : undefined,
    industry: String(d.industry || d.category || ""),
    category: String(d.category || ""),
    subCategory: String(d.subCategory || ""),
    companyType: String(d.companyType || ""),
    companySize: String(d.companySize || ""),
    founded: String(d.founded || ""),
    followers: Number(d.followers) || 0,
    totalJobs: Number(d.totalJobs) || 0,
    activeJobs: Number(d.activeJobs) || 0,
    avgRating: Number(d.avgRating) || 0,
    totalReviews: Number(d.reviewCount) || 0,
    hireRate: Number(d.hireRate) || 0,
    isVerified: Boolean(d.isVerified),
    about: String(d.about || d.description || ""),
    services: Array.isArray(d.services) ? (d.services as string[]) : [],
    skills: Array.isArray(d.skills) ? (d.skills as string[]) : Array.isArray(d.services) ? (d.services as string[]) : [],
    socialLinks: (d.socialLinks && typeof d.socialLinks === "object" ? d.socialLinks : {}) as SocialLinks,
    keyPersons: Array.isArray(d.keyPersons) ? (d.keyPersons as KeyPerson[]) : [],
    achievements: Array.isArray(d.achievements) ? (d.achievements as Achievement[]) : [],
    hiringDepartments: Array.isArray(d.hiringDepartments) ? (d.hiringDepartments as HiringDepartment[]) : [],
    benefits: Array.isArray(d.benefits) ? (d.benefits as Benefit[]) : [],
    hiringProcess: Array.isArray(d.hiringProcess) ? (d.hiringProcess as HiringStep[]) : [],
    gallery: Array.isArray(d.gallery) ? (d.gallery as GalleryItem[]) : [],
    insights: {
      jobsFilled: Number(insightsRaw.jobsFilled) || 0,
      hiringTrend: Array.isArray(insightsRaw.hiringTrend) ? (insightsRaw.hiringTrend as HiringTrendPoint[]) : [],
      applicationSuccessRate: insightsRaw.applicationSuccessRate == null ? null : Number(insightsRaw.applicationSuccessRate),
      avgResponseTimeHours: insightsRaw.avgResponseTimeHours == null ? null : Number(insightsRaw.avgResponseTimeHours),
      totalApplications: Number(insightsRaw.totalApplications) || 0,
    },
    reviews: Array.isArray(d.reviews) ? (d.reviews as EmployerReview[]) : [],
  };
}

function budgetLabel(type: string) {
  return type === "Fixed" || type === "Fixed Price" ? "project" : type.toLowerCase();
}

function formatSalaryRange(job: EmployerJob) {
  const fmt = (n: number) => `₹${n.toLocaleString("en-IN")}`;
  const suffix = budgetLabel(job.budgetType);
  if (job.salaryMax && job.salaryMax > job.budget) {
    return `${fmt(job.budget)} – ${fmt(job.salaryMax)}/${suffix}`;
  }
  return `${fmt(job.budget)}/${suffix}`;
}

function timeAgo(dateStr?: string) {
  if (!dateStr) return "";
  const diffMs = Date.now() - new Date(dateStr).getTime();
  const day = 86_400_000;
  if (diffMs < day) return "Today";
  if (diffMs < 2 * day) return "Yesterday";
  const days = Math.floor(diffMs / day);
  if (days < 30) return `${days}d ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months}mo ago`;
  return `${Math.floor(months / 12)}y ago`;
}

function formatResponseTime(hours: number | null) {
  if (hours == null) return null;
  if (hours < 24) return `${Math.max(1, Math.round(hours))} hr${Math.round(hours) === 1 ? "" : "s"}`;
  const days = Math.round(hours / 24);
  return `${days} day${days === 1 ? "" : "s"}`;
}

function isValidWebsite(url: string) {
  if (!url?.trim()) return false;
  if (/localhost|127\.0\.0\.1|\/api\//i.test(url)) return false;
  return true;
}

function ratingTone(avg: number, totalReviews: number) {
  if (totalReviews === 0) return "text-gray-400";
  if (avg >= 4.5) return "text-green-600";
  if (avg >= 3.5) return "text-amber-600";
  return "text-red-500";
}

function toEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes("youtube.com")) {
      const v = u.searchParams.get("v");
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (u.pathname.startsWith("/embed/")) return url;
    }
    if (u.hostname === "youtu.be") {
      const vid = u.pathname.slice(1);
      if (vid) return `https://www.youtube.com/embed/${vid}`;
    }
    if (u.hostname.includes("vimeo.com")) {
      const vid = u.pathname.split("/").filter(Boolean).pop();
      if (vid) return `https://player.vimeo.com/video/${vid}`;
    }
  } catch {
    /* not a valid absolute URL */
  }
  return null;
}

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" | "lg" }) {
  const cls = size === "lg" ? "w-5 h-5" : size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`${cls} ${i <= Math.round(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/* ── Icon set (inline, no external deps) ── */
const Icon = {
  briefcase: (c = "w-4 h-4") => (
    <svg className={c} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>
  ),
  users: (c = "w-4 h-4") => (
    <svg className={c} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
  ),
  calendar: (c = "w-4 h-4") => (
    <svg className={c} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
  ),
  pin: (c = "w-4 h-4") => (
    <svg className={c} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
  ),
  globe: (c = "w-4 h-4") => (
    <svg className={c} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" /></svg>
  ),
  building: (c = "w-4 h-4") => (
    <svg className={c} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5m9-13h1m-1 4h1m-1 4h1M9 9h1m-1 4h1m-1 4h1" /></svg>
  ),
  clock: (c = "w-4 h-4") => (
    <svg className={c} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
  ),
  check: (c = "w-4 h-4") => (
    <svg className={c} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
  ),
  bolt: (c = "w-3.5 h-3.5") => (
    <svg className={c} fill="currentColor" viewBox="0 0 20 20"><path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" /></svg>
  ),
  fire: (c = "w-3.5 h-3.5") => (
    <svg className={c} fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" /></svg>
  ),
};

/* ── Skeleton loader ── */
function ProfileSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />
      <div className="animate-pulse">
        <div className="h-52 sm:h-64 bg-gray-200" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="-mt-14 sm:-mt-16 bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-end gap-4">
              <div className="w-24 h-24 rounded-2xl bg-gray-200 -mt-16 border-4 border-white" />
              <div className="flex-1 space-y-2 pb-1">
                <div className="h-5 w-56 bg-gray-200 rounded" />
                <div className="h-3 w-40 bg-gray-100 rounded" />
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-20 bg-white border border-gray-100 rounded-2xl" />
            ))}
          </div>
          <div className="space-y-4 mt-6 pb-10">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-40 bg-white border border-gray-100 rounded-2xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Stat/highlight cards ── */
function HighlightCard({ icon, value, label }: { icon: React.ReactNode; value: string | number; label: string }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-4 text-center shadow-sm hover:shadow-md hover:border-green-200 transition-all">
      <div className="w-9 h-9 rounded-xl bg-green-50 text-green-600 flex items-center justify-center mx-auto mb-2">
        {icon}
      </div>
      <p className="text-lg font-extrabold text-gray-900 leading-tight">{value}</p>
      <p className="text-[11px] text-gray-400 font-medium mt-0.5">{label}</p>
    </div>
  );
}

/* ── Two-column company info row ── */
function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value?: string | number | null }) {
  if (value == null || value === "") return null;
  return (
    <div className="flex items-start gap-3 py-3 border-b border-gray-50 last:border-0">
      <div className="w-8 h-8 rounded-lg bg-gray-50 text-gray-500 flex items-center justify-center shrink-0 mt-0.5">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">{label}</p>
        <p className="text-sm font-semibold text-gray-800 mt-0.5 break-words">{value}</p>
      </div>
    </div>
  );
}

/* ── Modern open-job card ── */
function ModernJobCard({
  job,
  companyName,
  companyAvatarUrl,
  companyInitials,
  companyAvatarColor,
  isSeeker,
  hasApplied,
  onApplied,
}: {
  job: EmployerJob;
  companyName: string;
  companyAvatarUrl?: string | null;
  companyInitials: string;
  companyAvatarColor: string;
  isSeeker: boolean;
  hasApplied: boolean;
  onApplied: (jobId: string) => void;
}) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-green-200 hover:shadow-md transition-all group flex flex-col h-full">
      <div className="flex items-start gap-3 mb-3">
        <ProfileAvatar
          avatarUrl={companyAvatarUrl}
          initials={companyInitials}
          avatarColor={companyAvatarColor}
          className="w-11 h-11 rounded-xl shrink-0"
          textClassName="text-xs"
        />
        <div className="flex-1 min-w-0">
          <Link href={`/jobs/${job.id}`} className="block">
            <h3 className="text-sm font-bold text-gray-900 group-hover:text-green-700 line-clamp-2 leading-snug">{job.title}</h3>
          </Link>
          <p className="text-xs text-gray-400 mt-0.5">{companyName}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 mb-3">
        {job.isUrgent && (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-red-700 bg-red-50 border border-red-100 px-2 py-0.5 rounded-full">
            {Icon.fire()} Urgent Hiring
          </span>
        )}
        {job.isFeatured && (
          <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-100 px-2 py-0.5 rounded-full">
            ★ Featured
          </span>
        )}
        <span className="inline-flex items-center gap-1 text-[10px] font-bold text-green-700 bg-green-50 border border-green-100 px-2 py-0.5 rounded-full">
          {Icon.bolt()} Easy Apply
        </span>
      </div>

      <p className="text-base font-extrabold text-gray-900">{formatSalaryRange(job)}</p>

      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-2 text-xs text-gray-500">
        <span className="flex items-center gap-1">{Icon.briefcase("w-3.5 h-3.5")} {job.experience}</span>
        <span className="flex items-center gap-1">{Icon.building("w-3.5 h-3.5")} {job.workMode}</span>
        <span className="flex items-center gap-1">{Icon.users("w-3.5 h-3.5")} {job.applicants} applicants</span>
      </div>

      {job.skills.length > 0 && (
        <div className="flex gap-1.5 mt-3 flex-wrap">
          {job.skills.slice(0, 4).map((s) => (
            <span key={s} className="text-[11px] bg-gray-50 text-gray-600 px-2 py-0.5 rounded-md border border-gray-100">{s}</span>
          ))}
          {job.skills.length > 4 && (
            <span className="text-[11px] text-gray-400 px-1 py-0.5">+{job.skills.length - 4} more</span>
          )}
        </div>
      )}

      <div className="mt-auto">
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-50">
          <span className="text-[11px] text-gray-400 flex items-center gap-1">{Icon.clock("w-3 h-3")} Posted {timeAgo(job.postedAt)}</span>
        </div>

        {isSeeker && (
          <div className="mt-3">
            <JobApplyActions
              job={{ id: job.id, title: job.title, company: companyName, budget: job.budget, budgetType: job.budgetType }}
              isSeeker
              hasApplied={hasApplied}
              onApplied={onApplied}
              layout="stacked"
            />
          </div>
        )}
        {!isSeeker && (
          <Link href={`/jobs/${job.id}`} className="mt-3 block text-center text-xs font-semibold text-gray-700 border border-gray-200 rounded-xl py-2 hover:bg-gray-50 transition-colors">
            View Details
          </Link>
        )}
      </div>
    </div>
  );
}

function mapRelatedEmployer(raw: Record<string, unknown>): RelatedEmployer {
  return {
    id: String(raw.id),
    name: String(raw.name || ""),
    initials: String(raw.initials || "??"),
    avatarColor: resolveAvatarClass(String(raw.avatarColor || "blue")),
    avatarUrl: raw.avatarUrl ? String(raw.avatarUrl) : null,
    industry: String(raw.industry || ""),
    category: String(raw.category || ""),
    location: String(raw.location || ""),
    avgRating: Number(raw.avgRating) || 0,
    reviewCount: Number(raw.reviewCount) || 0,
    activeJobs: Number(raw.activeJobs) || 0,
    about: String(raw.about || ""),
  };
}

function RelatedEmployerCard({ employer }: { employer: RelatedEmployer }) {
  return (
    <Link
      href={`/employers/${employer.id}`}
      className="snap-start shrink-0 w-[260px] sm:w-[280px] bg-white border border-gray-100 rounded-2xl p-4 hover:border-green-200 hover:shadow-md transition-all group"
    >
      <div className="flex items-start gap-3">
        <ProfileAvatar
          avatarUrl={employer.avatarUrl}
          initials={employer.initials}
          avatarColor={employer.avatarColor}
          className="w-11 h-11 rounded-xl shrink-0"
          textClassName="text-xs"
        />
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 group-hover:text-green-700 truncate">{employer.name}</h3>
          <p className="text-xs text-gray-500 mt-0.5 truncate">{employer.industry || employer.category || "Employer"}</p>
        </div>
        <svg className="w-4 h-4 text-gray-300 group-hover:text-green-500 shrink-0 mt-1 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </div>
      <div className="flex items-center gap-1 mt-3">
        <StarRating rating={employer.avgRating} />
        <span className="text-xs text-gray-500">({employer.reviewCount})</span>
      </div>
      <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-500">
        {employer.location && <span className="flex items-center gap-1">{Icon.pin("w-3 h-3")} {employer.location}</span>}
        {employer.activeJobs > 0 && <span>· {employer.activeJobs} open jobs</span>}
      </div>
      {employer.about && <p className="text-xs text-gray-400 mt-2 line-clamp-2">{employer.about}</p>}
    </Link>
  );
}

function GalleryLightbox({ items, index, onClose, onNav }: { items: GalleryItem[]; index: number; onClose: () => void; onNav: (i: number) => void }) {
  const item = items[index];
  if (!item) return null;
  const embed = item.type === "video" ? toEmbedUrl(item.url) : null;
  return (
    <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4" onClick={onClose}>
      <button onClick={onClose} className="absolute top-4 right-4 text-white/80 hover:text-white p-2" aria-label="Close">
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
      </button>
      {items.length > 1 && (
        <>
          <button
            onClick={(e) => { e.stopPropagation(); onNav((index - 1 + items.length) % items.length); }}
            className="absolute left-2 sm:left-4 text-white/80 hover:text-white p-2"
            aria-label="Previous"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onNav((index + 1) % items.length); }}
            className="absolute right-2 sm:right-4 text-white/80 hover:text-white p-2"
            aria-label="Next"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </>
      )}
      <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
        {item.type === "image" ? (
          <img src={resolveMediaUrl(item.url)} alt={item.caption || "Gallery"} className="w-full max-h-[80vh] object-contain rounded-lg mx-auto" />
        ) : embed ? (
          <div className="aspect-video w-full">
            <iframe src={embed} title={item.caption || "Video"} className="w-full h-full rounded-lg" allow="autoplay; encrypted-media" allowFullScreen />
          </div>
        ) : (
          <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-white underline block text-center py-10">
            Open video ↗
          </a>
        )}
        {item.caption && <p className="text-white/80 text-sm text-center mt-3">{item.caption}</p>}
      </div>
    </div>
  );
}

/* ── Sticky follow / apply bar ── */
function FollowButton({
  following,
  loading,
  onClick,
  className = "",
}: {
  following: boolean;
  loading: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className={`inline-flex items-center justify-center gap-1.5 text-sm font-semibold px-4 py-2.5 rounded-xl transition-colors disabled:opacity-60 ${
        following ? "bg-green-50 text-green-700 border border-green-200 hover:bg-green-100" : "border border-gray-200 text-gray-700 hover:bg-gray-50"
      } ${className}`}
    >
      {following ? (
        <>{Icon.check("w-4 h-4")} Following</>
      ) : (
        <>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          Follow
        </>
      )}
    </button>
  );
}

function JobsSlider({
  jobs,
  companyName,
  companyAvatarUrl,
  companyInitials,
  companyAvatarColor,
  isSeeker,
  hasApplied,
  onApplied,
}: {
  jobs: EmployerJob[];
  companyName: string;
  companyAvatarUrl?: string | null;
  companyInitials: string;
  companyAvatarColor: string;
  isSeeker: boolean;
  hasApplied: (jobId: string) => boolean;
  onApplied: (jobId: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scrollByCards(dir: 1 | -1) {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-job-card]");
    const amount = (card ? card.offsetWidth : 300) + 16;
    el.scrollBy({ left: dir * amount, behavior: "smooth" });
  }

  return (
    <div className="relative">
      <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory scrollbar-hide scroll-smooth">
        {jobs.map((job) => (
          <div key={job.id} data-job-card className="snap-start shrink-0 w-[280px] sm:w-[320px]">
            <ModernJobCard
              job={job}
              companyName={companyName}
              companyAvatarUrl={companyAvatarUrl}
              companyInitials={companyInitials}
              companyAvatarColor={companyAvatarColor}
              isSeeker={isSeeker}
              hasApplied={hasApplied(job.id)}
              onApplied={onApplied}
            />
          </div>
        ))}
      </div>
      {jobs.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => scrollByCards(-1)}
            aria-label="Previous jobs"
            className="hidden sm:flex items-center justify-center absolute -left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md text-gray-600 hover:text-green-700 hover:border-green-200 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCards(1)}
            aria-label="Next jobs"
            className="hidden sm:flex items-center justify-center absolute -right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white border border-gray-200 shadow-md text-gray-600 hover:text-green-700 hover:border-green-200 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </>
      )}
    </div>
  );
}

export default function PublicEmployerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [employer, setEmployer] = useState<Employer | null>(null);
  const [jobs, setJobs] = useState<EmployerJob[]>([]);
  const [relatedEmployers, setRelatedEmployers] = useState<RelatedEmployer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<"seeker" | "employer" | null>(null);
  const [reviewVersion, setReviewVersion] = useState(0);
  const [following, setFollowing] = useState(false);
  const [followLoading, setFollowLoading] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const isSeeker = userRole === "seeker";
  const { hasApplied, markApplied } = useSeekerAppliedJobs(isSeeker);
  const authChecked = useRef(false);

  async function reloadEmployer() {
    if (!id) return;
    const empRes = await fetch(`/api/v1/employers/${id}`).then((r) => r.json());
    if (empRes.success && empRes.data) {
      setEmployer(mapEmployerFromApi(empRes.data as Record<string, unknown>));
    }
    setReviewVersion((v) => v + 1);
  }

  useEffect(() => {
    fetch("/api/v1/auth/me", { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.success && data.user?.role) setUserRole(data.user.role);
        else setUserRole(null);
      })
      .catch(() => setUserRole(null))
      .finally(() => { authChecked.current = true; });
  }, []);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    Promise.all([
      fetch(`/api/v1/employers/${id}`).then((r) => r.json()),
      fetch(`/api/v1/employers/${id}/jobs?status=active&limit=12`).then((r) => r.json()),
      fetch(`/api/v1/employers/${id}/related`).then((r) => r.json()),
    ])
      .then(([empRes, jobsRes, relatedRes]) => {
        if (empRes.success && empRes.data) {
          setEmployer(mapEmployerFromApi(empRes.data as Record<string, unknown>));
        } else {
          setEmployer(null);
          setError(empRes.error?.message || "Employer not found.");
        }
        if (jobsRes.success && Array.isArray(jobsRes.data)) {
          setJobs(jobsRes.data);
        }
        if (relatedRes.success && Array.isArray(relatedRes.data)) {
          setRelatedEmployers(relatedRes.data.map((r: Record<string, unknown>) => mapRelatedEmployer(r)));
        } else {
          setRelatedEmployers([]);
        }
      })
      .catch(() => {
        setEmployer(null);
        setError("Could not load employer profile.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!id || userRole !== "seeker") return;
    fetch(`/api/user/employers/${id}/follow`, { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((res) => {
        if (res?.success && res.data) setFollowing(Boolean(res.data.following));
      })
      .catch(() => {});
  }, [id, userRole]);

  async function handleFollowToggle() {
    if (!employer) return;
    if (authChecked.current && userRole === null) {
      router.push(`/login?redirect=/employers/${id}`);
      return;
    }
    if (userRole !== "seeker") return;
    setFollowLoading(true);
    const prevFollowing = following;
    setFollowing(!prevFollowing);
    setEmployer((prev) => (prev ? { ...prev, followers: Math.max(0, prev.followers + (prevFollowing ? -1 : 1)) } : prev));
    try {
      const res = await fetch(`/api/user/employers/${id}/follow`, { method: "POST", credentials: "include" });
      const data = await res.json();
      if (data?.success && data.data) {
        setFollowing(Boolean(data.data.following));
        setEmployer((prev) => (prev ? { ...prev, followers: Number(data.data.followers) || 0 } : prev));
      } else {
        setFollowing(prevFollowing);
      }
    } catch {
      setFollowing(prevFollowing);
    } finally {
      setFollowLoading(false);
    }
  }

  if (loading) return <ProfileSkeleton />;

  if (!employer) {
    return (
      <div className="min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <p className="text-5xl mb-4">🔍</p>
            <h1 className="text-xl font-bold text-gray-900 mb-2">Employer Not Found</h1>
            <p className="text-gray-500 text-sm mb-6">{error}</p>
            <Link href="/jobs" className="bg-green-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors text-sm">
              Browse Jobs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const ratingColor = ratingTone(employer.avgRating, employer.totalReviews);
  const showWebsite = isValidWebsite(employer.website || "");
  const socialPlatforms = SOCIAL_PLATFORMS.filter((s) => {
    const url = employer.socialLinks[s.key];
    return typeof url === "string" && url.trim().length > 0;
  });
  const responseTimeLabel = formatResponseTime(employer.insights.avgResponseTimeHours);
  const hiringProcessSorted = employer.hiringProcess.slice().sort((a, b) => (a.order || 0) - (b.order || 0));

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-16 sm:pb-0">
      <Navbar />

      {/* ══ HERO ══ */}
      <div className="relative">
        <div className="h-44 sm:h-64 md:h-72 w-full overflow-hidden bg-gradient-to-br from-green-600 via-emerald-600 to-teal-700 relative">
          {employer.bannerUrl && (
            <img src={employer.bannerUrl} alt="" className="w-full h-full object-cover" loading="eager" decoding="async" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative -mt-12 sm:-mt-16 bg-white rounded-t-3xl sm:rounded-3xl border border-gray-100 shadow-sm px-5 sm:px-8 pt-5 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-6">
              <div className="relative -mt-14 sm:-mt-20 shrink-0 z-10">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl border-4 border-white shadow-lg overflow-hidden bg-white">
                  <ProfileAvatar
                    avatarUrl={employer.avatarUrl}
                    initials={employer.initials}
                    avatarColor={employer.avatarColor}
                    className="w-full h-full rounded-none"
                    textClassName="text-2xl"
                  />
                </div>
              </div>

              <div className="flex-1 min-w-0 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-tight">{employer.name}</h1>
                    {employer.isVerified && (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Verified Employer
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5 mt-1.5">
                    <StarRating rating={employer.avgRating} size="md" />
                    <span className={`text-sm font-bold ${ratingColor}`}>{employer.avgRating > 0 ? employer.avgRating : "New"}</span>
                    {employer.totalReviews > 0 && <span className="text-xs text-gray-400">({employer.totalReviews} reviews)</span>}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-2.5 text-xs text-gray-500">
                    {employer.industry && <span className="flex items-center gap-1">{Icon.briefcase("w-3.5 h-3.5")} {employer.industry}</span>}
                    {employer.companySize && <span className="flex items-center gap-1">{Icon.users("w-3.5 h-3.5")} {employer.companySize} employees</span>}
                    {employer.location && <span className="flex items-center gap-1">{Icon.pin("w-3.5 h-3.5")} {employer.location}</span>}
                    {employer.founded && <span className="flex items-center gap-1">{Icon.calendar("w-3.5 h-3.5")} Founded {employer.founded}</span>}
                  </div>
                </div>

                <div className="hidden sm:flex flex-wrap gap-2 shrink-0">
                  <FollowButton following={following} loading={followLoading} onClick={handleFollowToggle} />
                  {jobs.length > 0 && (
                    <a href="#jobs" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-5 py-2.5 rounded-xl transition-colors shadow-sm">
                      View Open Jobs ({employer.activeJobs})
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* mobile action row */}
            <div className="flex sm:hidden gap-2 mt-4">
              <FollowButton following={following} loading={followLoading} onClick={handleFollowToggle} className="flex-1" />
              {jobs.length > 0 && (
                <a href="#jobs" className="flex-1 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2.5 rounded-xl transition-colors shadow-sm">
                  View Jobs
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ══ HIGHLIGHT CARDS ══ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          <HighlightCard icon={Icon.briefcase()} value={employer.activeJobs} label="Open Jobs" />
          <HighlightCard icon={Icon.users()} value={employer.companySize || "—"} label="Employees" />
          <HighlightCard icon={Icon.bolt()} value={`${employer.hireRate}%`} label="Hiring Rate" />
          <HighlightCard icon={Icon.clock()} value={responseTimeLabel || "—"} label="Response Time" />
          <HighlightCard icon={Icon.check()} value={employer.followers.toLocaleString()} label="Followers" />
          <HighlightCard icon={"★"} value={employer.avgRating > 0 ? employer.avgRating : "—"} label="Overall Rating" />
        </div>
      </div>

      {/* ══ STICKY NAV ══ */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur border-b border-gray-100 mt-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="whitespace-nowrap text-sm font-semibold text-gray-500 hover:text-green-700 px-3.5 py-3.5 border-b-2 border-transparent hover:border-green-500 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-gray-400 -mt-4">
          <Link href="/" className="hover:text-green-600 transition-colors">Home</Link>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <Link href="/jobs" className="hover:text-green-600 transition-colors">Find Work</Link>
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          <span className="text-gray-600 font-medium truncate max-w-xs">{employer.name}</span>
        </nav>

        {/* ══ OVERVIEW ══ */}
        <section id="overview" className="scroll-mt-32 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-3">About {employer.name}</h2>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line line-clamp-4">{employer.about || "No description available yet."}</p>
            <a href="#about" className="inline-block text-xs font-semibold text-green-600 hover:text-green-700 mt-3">Read more about the company →</a>
          </div>

          {/* Key Persons */}
          {employer.keyPersons.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Key Persons</h2>
                <p className="text-xs text-gray-400 mt-0.5">Leadership & management team</p>
              </div>
              <div className="px-6 py-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                {employer.keyPersons.map((p) => (
                  <div key={p.personId || p.name} className="flex flex-col items-center text-center gap-2.5 p-4 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all">
                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${avatarGradient(p.name)} flex items-center justify-center text-white font-extrabold text-lg shadow`}>
                      {personInitials(p.name)}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-800">{p.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{p.role}</p>
                    </div>
                    {p.linkedinUrl && (
                      <a
                        href={p.linkedinUrl.startsWith("http") ? p.linkedinUrl : `https://${p.linkedinUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[10px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100 hover:bg-blue-100"
                      >
                        <span className="font-bold">in</span> LinkedIn
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ══ JOBS ══ */}
        <section id="jobs" className="scroll-mt-32">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900 text-base">Open Jobs at {employer.name}</h2>
              <span className="text-xs text-gray-400">{employer.activeJobs} active role{employer.activeJobs !== 1 ? "s" : ""}</span>
            </div>
            {jobs.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-10">No open jobs right now. Follow this company to get notified.</p>
            ) : (
              <JobsSlider
                jobs={jobs}
                companyName={employer.name}
                companyAvatarUrl={employer.avatarUrl}
                companyInitials={employer.initials}
                companyAvatarColor={employer.avatarColor}
                isSeeker={isSeeker}
                hasApplied={hasApplied}
                onApplied={markApplied}
              />
            )}
          </div>
        </section>

        {/* ══ ABOUT ══ */}
        <section id="about" className="scroll-mt-32 space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-4">Company Information</h2>
            <div className="grid sm:grid-cols-2 gap-x-10">
              <div>
                <InfoItem icon={Icon.building()} label="Industry" value={employer.industry} />
                <InfoItem icon={Icon.briefcase()} label="Category" value={[employer.category, employer.subCategory].filter(Boolean).join(" · ")} />
                <InfoItem icon={Icon.building()} label="Company Type" value={employer.companyType} />
                <InfoItem icon={Icon.users()} label="Company Size" value={employer.companySize ? `${employer.companySize} employees` : ""} />
              </div>
              <div>
                <InfoItem icon={Icon.calendar()} label="Founded" value={employer.founded} />
                <InfoItem icon={Icon.pin()} label="Head Office" value={employer.location} />
                <InfoItem icon={Icon.globe()} label="Website" value={showWebsite ? employer.website?.replace(/^https?:\/\//, "") : ""} />
                <InfoItem icon={Icon.calendar()} label="Member Since" value={employer.memberSince} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-3">About the Company</h2>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{employer.about || "No description available yet."}</p>
          </div>

          {employer.services.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-3">Services</h2>
              <div className="flex flex-wrap gap-2">
                {employer.services.map((service) => (
                  <span key={service} className="bg-gray-50 text-gray-700 border border-gray-200 text-xs font-medium px-3 py-1.5 rounded-full">
                    {service}
                  </span>
                ))}
              </div>
            </div>
          )}

          {socialPlatforms.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 mb-3">Social Media</h2>
              <div className="flex flex-wrap gap-3">
                {socialPlatforms.map((s) => {
                  const url = employer.socialLinks[s.key] || "";
                  const href = url.startsWith("http") ? url : `https://${url}`;
                  return (
                    <a
                      key={s.key}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center gap-2 ${s.bg} ${s.hover} text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-opacity`}
                    >
                      <span className="text-sm">{s.label}</span>
                      <span>{s.name}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          )}

          {employer.achievements.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Achievements</h2>
                <p className="text-xs text-gray-400 mt-0.5">Awards, certifications & milestones</p>
              </div>
              <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {employer.achievements.map((a, i) => {
                  const style = ACHIEVEMENT_STYLES[i % ACHIEVEMENT_STYLES.length];
                  return (
                    <div key={a.achievementId || `${a.title}-${i}`} className={`flex items-start gap-4 p-4 rounded-xl border bg-gradient-to-br ${style.color}`}>
                      <div className="text-3xl shrink-0">{a.icon || style.icon}</div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-gray-800">{a.title}</p>
                        <p className="text-xs text-gray-500 mt-0.5">{a.org}</p>
                        <span className={`inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${style.badge}`}>
                          {a.year}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {employer.hiringDepartments.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Hiring by Department</h2>
                <p className="text-xs text-gray-400 mt-0.5">Departments currently recruiting freelancers</p>
              </div>
              <div className="divide-y divide-gray-50">
                {employer.hiringDepartments.map((d, i) => (
                  <div key={d.deptId || d.dept} className="flex items-start gap-4 px-6 py-4">
                    <span className="text-2xl shrink-0 mt-0.5">{DEPT_ICONS[i % DEPT_ICONS.length]}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                        <p className="text-sm font-bold text-gray-800">{d.dept}</p>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${d.isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                          {d.isActive ? "Actively Hiring" : "Paused"}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {(d.roles || []).map((r) => (
                          <span key={r} className="text-xs bg-white border border-gray-200 text-gray-600 px-2.5 py-0.5 rounded-full">
                            {r}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <p className="text-lg font-extrabold text-gray-900">{d.count ?? d.roles?.length ?? 0}</p>
                      <p className="text-[10px] text-gray-400">open role{(d.count ?? 0) !== 1 ? "s" : ""}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* ══ BENEFITS ══ */}
        <section id="benefits" className="scroll-mt-32">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-1">Employee Benefits</h2>
            <p className="text-xs text-gray-400 mb-5">Perks & benefits offered by {employer.name}</p>
            {employer.benefits.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-10">No benefits listed yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {employer.benefits.map((b) => (
                  <div key={b.benefitId || b.title} className="flex items-start gap-3 p-4 rounded-2xl border border-gray-100 hover:border-green-200 hover:shadow-md transition-all">
                    <div className="w-11 h-11 rounded-xl bg-green-50 text-2xl flex items-center justify-center shrink-0">{b.icon}</div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-gray-800">{b.title}</p>
                      {b.description && <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{b.description}</p>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ══ REVIEWS ══ */}
        <section id="reviews" className="scroll-mt-32">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
              <div>
                <h2 className="font-bold text-gray-900">Freelancer Reviews</h2>
                <p className="text-xs text-gray-400 mt-0.5">What freelancers say about working with {employer.name}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <StarRating rating={employer.avgRating} size="md" />
                <span className={`text-sm font-bold ${ratingColor}`}>{employer.avgRating}</span>
                <span className="text-xs text-gray-400">({employer.totalReviews})</span>
              </div>
            </div>

            {isSeeker && (
              <div className="mb-5 pb-5 border-b border-gray-100">
                <SeekerEmployerReviewCTA
                  key={reviewVersion}
                  employerId={employer.id}
                  employerName={employer.name}
                  onReviewSubmitted={() => void reloadEmployer()}
                />
              </div>
            )}

            {employer.reviews.length === 0 ? (
              <p className="text-sm text-gray-500 text-center py-10">No reviews yet.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {employer.reviews.map((review, idx) => (
                  <div key={idx} className="border border-gray-100 rounded-2xl p-4 hover:border-green-200 hover:shadow-md transition-all">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs font-bold shrink-0">
                          {review.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{review.freelancer}</p>
                          <p className="text-xs text-gray-400">Reviewed for: {review.project}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <StarRating rating={review.rating} />
                        <span className="text-xs text-gray-400">{review.date}</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{review.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ══ PHOTOS / GALLERY ══ */}
        <section id="photos" className="scroll-mt-32">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-1">Company Gallery</h2>
            <p className="text-xs text-gray-400 mb-5">A look inside {employer.name}</p>
            {employer.gallery.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-10">No photos or videos added yet.</p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                {employer.gallery.map((g, i) => (
                  <button
                    key={g.mediaId || i}
                    type="button"
                    onClick={() => setLightboxIndex(i)}
                    className="relative aspect-square rounded-2xl overflow-hidden border border-gray-100 bg-gray-100 group text-left"
                  >
                    {g.type === "image" ? (
                      <img src={resolveMediaUrl(g.url)} alt={g.caption || "Gallery"} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-700 to-gray-900 text-white text-3xl">▶</div>
                    )}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                    {g.caption && (
                      <p className="absolute bottom-0 left-0 right-0 text-[10px] text-white bg-black/50 px-2 py-1 truncate">{g.caption}</p>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ══ HIRING PROCESS ══ */}
        <section id="hiring-process" className="scroll-mt-32">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-1">Hiring Process</h2>
            <p className="text-xs text-gray-400 mb-6">What to expect when you apply to {employer.name}</p>
            {hiringProcessSorted.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-10">No hiring process details added yet.</p>
            ) : (
              <ol className="relative border-l-2 border-gray-100 ml-3 space-y-8">
                {hiringProcessSorted.map((s, i) => (
                  <li key={s.stepId || i} className="ml-6">
                    <span className="absolute -left-[15px] w-7 h-7 rounded-full bg-green-600 text-white text-xs font-bold flex items-center justify-center shadow ring-4 ring-white">
                      {i + 1}
                    </span>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="text-sm font-bold text-gray-900">{s.title}</p>
                      {s.duration && <span className="text-[10px] font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{s.duration}</span>}
                    </div>
                    {s.description && <p className="text-sm text-gray-500 mt-1 leading-relaxed">{s.description}</p>}
                  </li>
                ))}
              </ol>
            )}
          </div>
        </section>

        {/* ══ SIMILAR COMPANIES ══ */}
        {relatedEmployers.length > 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900 text-base">Similar Employers</h2>
              <span className="text-xs text-gray-400">Same industry or sector</span>
            </div>
            <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
              {relatedEmployers.map((emp) => (
                <RelatedEmployerCard key={emp.id} employer={emp} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Mobile sticky CTA bar */}
      {jobs.length > 0 && (
        <div className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-100 shadow-[0_-4px_12px_rgba(0,0,0,0.04)] px-4 py-3 flex gap-2">
          <FollowButton following={following} loading={followLoading} onClick={handleFollowToggle} className="flex-1" />
          <a href="#jobs" className="flex-1 inline-flex items-center justify-center gap-1.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2.5 rounded-xl transition-colors">
            View Jobs
          </a>
        </div>
      )}

      {lightboxIndex !== null && (
        <GalleryLightbox
          items={employer.gallery}
          index={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNav={(i) => setLightboxIndex(i)}
        />
      )}
    </div>
  );
}
