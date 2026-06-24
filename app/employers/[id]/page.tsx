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
  totalJobs: number;
  activeJobs: number;
  avgRating: number;
  totalReviews: number;
  hireRate: number;
  isVerified?: boolean;
  about: string;
  skills: string[];
  reviews: EmployerReview[];
}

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
      const d = empRes.data;
      setEmployer({
        id: String(d.id),
        name: d.name,
        initials: d.initials,
        avatarColor: resolveAvatarClass(d.avatarColor),
        avatarUrl: d.avatarUrl || null,
        bannerUrl: d.bannerUrl ? resolveMediaUrl(d.bannerUrl) : null,
        tagline: d.tagline || d.about?.slice(0, 120) || "",
        location: d.location || "",
        memberSince: formatMemberSince(d.memberSince),
        website: d.website,
        industry: d.industry || "",
        category: d.category || "",
        subCategory: d.subCategory || "",
        companyType: d.companyType || "",
        companySize: d.companySize || "",
        totalJobs: d.totalJobs || 0,
        activeJobs: d.activeJobs || 0,
        avgRating: d.avgRating || 0,
        totalReviews: d.reviewCount || 0,
        hireRate: d.hireRate || 0,
        isVerified: d.isVerified,
        about: d.about || d.description || "",
        skills: d.skills || d.services || [],
        reviews: d.reviews || [],
      });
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
          const d = empRes.data;
          setEmployer({
            id: String(d.id),
            name: d.name,
            initials: d.initials,
            avatarColor: resolveAvatarClass(d.avatarColor),
            avatarUrl: d.avatarUrl || null,
            bannerUrl: d.bannerUrl ? resolveMediaUrl(d.bannerUrl) : null,
            tagline: d.tagline || d.about?.slice(0, 120) || "",
            location: d.location || "",
            memberSince: formatMemberSince(d.memberSince),
            website: d.website,
            industry: d.industry || "",
            category: d.category || "",
            subCategory: d.subCategory || "",
            companyType: d.companyType || "",
            companySize: d.companySize || "",
            totalJobs: d.totalJobs || 0,
            activeJobs: d.activeJobs || 0,
            avgRating: d.avgRating || 0,
            totalReviews: d.reviewCount || 0,
            hireRate: d.hireRate || 0,
            isVerified: d.isVerified,
            about: d.about || d.description || "",
            skills: d.skills || d.services || [],
            reviews: d.reviews || [],
          });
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
                  {(employer.category || employer.subCategory) && (
                    <div className="flex justify-between gap-3">
                      <dt className="text-gray-500 shrink-0">Sector</dt>
                      <dd className="font-medium text-gray-800 text-right">
                        {[employer.category, employer.subCategory].filter(Boolean).join(" · ")}
                      </dd>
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
            <h2 className="font-bold text-gray-900 mb-3">About</h2>
            <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">{employer.about || "No description available."}</p>
            {employer.skills.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
                {employer.skills.map((skill) => (
                  <span key={skill} className="bg-green-50 text-green-700 border border-green-200 text-xs font-medium px-2.5 py-1 rounded-lg">
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </div>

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
