"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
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
  workMode: string;
  experience: string;
  applicants: number;
  skills: string[];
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

function DetailRow({ label, value }: { label: string; value?: string | number | null }) {
  if (value == null || value === "") return null;
  return (
    <div className="py-2.5 border-b border-gray-50 last:border-0">
      <p className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide mb-0.5">{label}</p>
      <p className="text-sm text-gray-800 whitespace-pre-wrap">{value}</p>
    </div>
  );
}

function mapEmployerFromApi(d: Record<string, unknown>): Employer {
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
    reviews: Array.isArray(d.reviews) ? (d.reviews as EmployerReview[]) : [],
  };
}

function budgetLabel(type: string) {
  return type === "Fixed" || type === "Fixed Price" ? "project" : type.toLowerCase();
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

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`${cls} ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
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
      </div>
      <div className="flex items-center gap-1 mt-3">
        <StarRating rating={employer.avgRating} />
        <span className="text-xs text-gray-500">({employer.reviewCount})</span>
      </div>
      <div className="flex flex-wrap gap-2 mt-2 text-xs text-gray-500">
        {employer.location && <span>{employer.location}</span>}
        {employer.activeJobs > 0 && <span>· {employer.activeJobs} open jobs</span>}
      </div>
      {employer.about && <p className="text-xs text-gray-400 mt-2 line-clamp-2">{employer.about}</p>}
    </Link>
  );
}

function JobSlideCard({
  job,
  companyName,
  isSeeker,
  hasApplied,
  onApplied,
}: {
  job: EmployerJob;
  companyName: string;
  isSeeker: boolean;
  hasApplied: boolean;
  onApplied: (jobId: string) => void;
}) {
  return (
    <div className="snap-start shrink-0 w-[280px] bg-white border border-gray-100 rounded-2xl p-4 hover:border-green-200 hover:shadow-md transition-all group">
      <Link href={`/jobs/${job.id}`} className="block">
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-green-700 line-clamp-2">{job.title}</h3>
        <p className="text-sm font-extrabold text-gray-900 mt-2">
          ₹{job.budget.toLocaleString()}
          <span className="text-xs font-normal text-gray-400">/{budgetLabel(job.budgetType)}</span>
        </p>
        <div className="flex gap-2 mt-2 text-xs text-gray-500">
          <span>{job.workMode}</span>
          <span>· {job.experience}</span>
          <span>· {job.applicants} applicants</span>
        </div>
        {job.skills.length > 0 && (
          <div className="flex gap-1.5 mt-2 flex-wrap">
            {job.skills.slice(0, 3).map((s) => (
              <span key={s} className="text-xs bg-gray-50 text-gray-600 px-2 py-0.5 rounded-md border border-gray-100">{s}</span>
            ))}
          </div>
        )}
      </Link>
      {isSeeker && (
        <div className="mt-3 pt-3 border-t border-gray-50">
          <JobApplyActions
            job={{ id: job.id, title: job.title, company: companyName, budget: job.budget, budgetType: job.budgetType }}
            isSeeker
            hasApplied={hasApplied}
            onApplied={onApplied}
            layout="stacked"
          />
        </div>
      )}
    </div>
  );
}

export default function PublicEmployerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const [employer, setEmployer] = useState<Employer | null>(null);
  const [jobs, setJobs] = useState<EmployerJob[]>([]);
  const [relatedEmployers, setRelatedEmployers] = useState<RelatedEmployer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [userRole, setUserRole] = useState<"seeker" | "employer" | null>(null);
  const [reviewVersion, setReviewVersion] = useState(0);
  const isSeeker = userRole === "seeker";
  const { hasApplied, markApplied } = useSeekerAppliedJobs(isSeeker);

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
      .catch(() => setUserRole(null));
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 py-16 animate-pulse">
          <div className="h-32 bg-gray-200 rounded-2xl mb-6" />
          <div className="h-48 bg-gray-200 rounded-2xl" />
        </div>
      </div>
    );
  }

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
  const onBanner = !!employer.bannerUrl;
  const socialPlatforms = SOCIAL_PLATFORMS.filter((s) => {
    const url = employer.socialLinks[s.key];
    return typeof url === "string" && url.trim().length > 0;
  });
  const titleCls = onBanner ? "text-white" : "text-gray-900";
  const subCls = onBanner ? "text-white/85" : "text-gray-500";
  const metaCls = onBanner ? "text-white/75" : "text-gray-500";
  const websiteCls = onBanner ? "text-emerald-200 hover:text-white" : "text-green-600 hover:underline";

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="hover:text-green-600 transition-colors">Home</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <Link href="/jobs" className="hover:text-green-600 transition-colors">Find Work</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-gray-700 font-medium truncate max-w-xs">{employer.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="relative min-h-[220px] sm:min-h-[240px]">
            <div
              className={`absolute inset-0 ${onBanner ? "" : "bg-gradient-to-r from-green-500 to-emerald-600"}`}
              style={
                onBanner
                  ? {
                      backgroundImage: `url(${employer.bannerUrl})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }
                  : undefined
              }
            />
            {onBanner && <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/20" />}

            <div className="relative px-6 pt-6 pb-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
                <div className="w-16 h-16 rounded-2xl border-4 border-white shadow-md shrink-0 overflow-hidden">
                  <ProfileAvatar
                    avatarUrl={employer.avatarUrl}
                    initials={employer.initials}
                    avatarColor={employer.avatarColor}
                    className="w-full h-full rounded-none"
                    textClassName="text-lg"
                  />
                </div>
                {jobs.length > 0 && (
                  <a
                    href="#open-jobs"
                    className="text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl transition-colors shadow-sm shrink-0"
                  >
                    View Open Jobs ({employer.activeJobs})
                  </a>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className={`text-xl font-extrabold ${titleCls}`}>{employer.name}</h1>
                {employer.isVerified && (
                  <span className={`inline-flex items-center gap-1 text-xs font-medium ${onBanner ? "text-blue-200" : "text-blue-600"}`}>
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Verified Employer
                  </span>
                )}
              </div>
              {employer.tagline && <p className={`text-sm mt-0.5 ${subCls}`}>{employer.tagline}</p>}
              <div className={`flex flex-wrap items-center gap-2 mt-3 text-xs ${metaCls}`}>
                {[employer.category, employer.subCategory].filter(Boolean).length > 0 && (
                  <span className={`px-2.5 py-1 rounded-full ${onBanner ? "bg-white/15 text-white" : "bg-gray-100 text-gray-600"}`}>
                    {[employer.category, employer.subCategory].filter(Boolean).join(" · ")}
                  </span>
                )}
                {employer.companyType && (
                  <span className={`px-2.5 py-1 rounded-full ${onBanner ? "bg-white/15 text-white" : "bg-indigo-50 text-indigo-700"}`}>
                    {employer.companyType}
                  </span>
                )}
                {employer.companySize && (
                  <span className={`px-2.5 py-1 rounded-full ${onBanner ? "bg-white/15 text-white" : "bg-gray-100 text-gray-600"}`}>
                    {employer.companySize} employees
                  </span>
                )}
                {employer.founded && (
                  <span className={`px-2.5 py-1 rounded-full ${onBanner ? "bg-white/15 text-white" : "bg-gray-100 text-gray-600"}`}>
                    Founded {employer.founded}
                  </span>
                )}
              </div>
              <div className={`flex flex-wrap items-center gap-3 mt-3 text-xs ${metaCls}`}>
                {employer.location && (
                  <span className="flex items-center gap-1">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {employer.location}
                  </span>
                )}
                <span>Member since {employer.memberSince}</span>
                {showWebsite && employer.website && (
                  <a
                    href={employer.website.startsWith("http") ? employer.website : `https://${employer.website}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={websiteCls}
                  >
                    {employer.website.replace(/^https?:\/\//, "")}
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="px-6 pb-6 border-t border-gray-100 bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-5">
              <div className="rounded-xl bg-gray-50 border border-gray-100 p-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Employer Stats</h3>
                <div className="space-y-2.5">
                  {[
                    { label: "Jobs Posted", value: employer.totalJobs },
                    { label: "Active Jobs", value: employer.activeJobs },
                    { label: "Hire Rate", value: `${employer.hireRate}%` },
                  ].map((stat) => (
                    <div key={stat.label} className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">{stat.label}</span>
                      <span className="font-bold text-gray-900">{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-gray-50 border border-gray-100 p-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Company Info</h3>
                <dl className="space-y-2.5 text-sm">
                  {employer.industry && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-gray-500 shrink-0">Industry</dt>
                      <dd className="font-medium text-gray-800 text-right">{employer.industry}</dd>
                    </div>
                  )}
                  {employer.category && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-gray-500 shrink-0">Category</dt>
                      <dd className="font-medium text-gray-800 text-right">{employer.category}</dd>
                    </div>
                  )}
                  {employer.subCategory && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-gray-500 shrink-0">Sub-category</dt>
                      <dd className="font-medium text-gray-800 text-right">{employer.subCategory}</dd>
                    </div>
                  )}
                  {employer.companyType && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-gray-500 shrink-0">Type</dt>
                      <dd className="font-medium text-gray-800 text-right">{employer.companyType}</dd>
                    </div>
                  )}
                  {employer.companySize && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-gray-500 shrink-0">Size</dt>
                      <dd className="font-medium text-gray-800 text-right">{employer.companySize}</dd>
                    </div>
                  )}
                  {employer.founded && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-gray-500 shrink-0">Founded</dt>
                      <dd className="font-medium text-gray-800 text-right">{employer.founded}</dd>
                    </div>
                  )}
                  {employer.followers > 0 && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-gray-500 shrink-0">Followers</dt>
                      <dd className="font-medium text-gray-800 text-right">{employer.followers.toLocaleString()}</dd>
                    </div>
                  )}
                  {showWebsite && employer.website && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-gray-500 shrink-0">Website</dt>
                      <dd className="font-medium text-gray-800 text-right truncate">
                        {employer.website.replace(/^https?:\/\//, "")}
                      </dd>
                    </div>
                  )}
                  {employer.location && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-gray-500 shrink-0">Location</dt>
                      <dd className="font-medium text-gray-800 text-right">{employer.location}</dd>
                    </div>
                  )}
                </dl>
              </div>

              <div className="rounded-xl bg-gray-50 border border-gray-100 p-4 flex flex-col justify-center">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Overall Rating</h3>
                {employer.totalReviews > 0 ? (
                  <div className="flex items-center gap-4">
                    <span className={`text-4xl font-extrabold leading-none ${ratingColor}`}>{employer.avgRating}</span>
                    <div>
                      <StarRating rating={employer.avgRating} size="md" />
                      <p className="text-sm text-gray-600 mt-1.5 font-medium">{employer.totalReviews} review{employer.totalReviews !== 1 ? "s" : ""}</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-1">
                    <div className="flex justify-center mb-2">
                      <StarRating rating={0} size="md" />
                    </div>
                    <p className="text-sm font-medium text-gray-600">No ratings yet</p>
                    <p className="text-xs text-gray-400 mt-1">Be the first to work with this employer</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {jobs.length > 0 && (
          <div id="open-jobs" className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 text-base mb-4">Open Jobs by {employer.name}</h2>
            <div className="flex gap-4 overflow-x-auto pb-2 snap-x snap-mandatory">
              {jobs.map((job) => (
                <JobSlideCard
                  key={job.id}
                  job={job}
                  companyName={employer?.name || ""}
                  isSeeker={isSeeker}
                  hasApplied={hasApplied(job.id)}
                  onApplied={markApplied}
                />
              ))}
            </div>
          </div>
        )}

        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-4">Company Profile Details</h2>
            <div className="grid sm:grid-cols-2 gap-x-8">
              <DetailRow label="Company Name" value={employer.name} />
              <DetailRow label="Industry" value={employer.industry} />
              <DetailRow label="Category" value={employer.category} />
              <DetailRow label="Sub-category" value={employer.subCategory} />
              <DetailRow label="Company Type" value={employer.companyType} />
              <DetailRow label="Company Size" value={employer.companySize ? `${employer.companySize} employees` : ""} />
              <DetailRow label="Founded" value={employer.founded} />
              <DetailRow label="Head Office" value={employer.location} />
              <DetailRow label="Website" value={showWebsite ? employer.website?.replace(/^https?:\/\//, "") : ""} />
              <DetailRow label="Member Since" value={employer.memberSince} />
              <DetailRow label="Followers" value={employer.followers > 0 ? employer.followers.toLocaleString() : ""} />
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-3">About the Company</h2>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{employer.about || "No description available..."}</p>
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

          {employer.keyPersons.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900">Key Persons</h2>
                <p className="text-xs text-gray-400 mt-0.5">Leadership & management team</p>
              </div>
              <div className="px-6 py-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
                {employer.keyPersons.map((p) => (
                  <div key={p.personId || p.name} className="flex flex-col items-center text-center gap-2 p-3 rounded-xl bg-gray-50/60">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${avatarGradient(p.name)} flex items-center justify-center text-white font-extrabold text-base shadow`}>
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
                        className="text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100 hover:bg-blue-100"
                      >
                        LinkedIn
                      </a>
                    )}
                  </div>
                ))}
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

          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
              <h2 className="font-bold text-gray-900">Freelancer Reviews</h2>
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
              <p className="text-sm text-gray-500">No reviews yet.</p>
            ) : (
              <div className="space-y-4">
                {employer.reviews.map((review, idx) => (
                  <div key={idx} className="border border-gray-100 rounded-xl p-4">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center text-xs font-bold shrink-0">
                          {review.initials}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-gray-900">{review.freelancer}</p>
                          <p className="text-xs text-gray-400">{review.project}</p>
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
        </div>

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
    </div>
  );
}
