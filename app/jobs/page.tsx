"use client";

import { useState, useEffect, useCallback, useRef, Suspense, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Navbar from "../components/Navbar";
import JobApplyActions from "../components/JobApplyActions";
import ListPagination from "../components/ListPagination";
import { useSeekerAppliedJobs } from "@/lib/hooks/useSeekerAppliedJobs";
import { useSeekerSavedJobs } from "@/lib/hooks/useSeekerSavedJobs";
import { formatSalaryRange } from "@/lib/formatBudget";
import ProfileAvatar from "../components/ProfileAvatar";
import { resolveMediaUrl } from "@/lib/mediaUrl";

const PAGE_SIZE = 4;

type JobType = "Hourly" | "Weekly" | "Monthly" | "Fixed" | "Project";
type WorkMode = "Remote" | "On-site" | "Hybrid";
type ExperienceLevel = "Entry" | "Mid" | "Senior" | "Expert";
type SortOption = "latest" | "budget-high" | "budget-low" | "rating";

interface Job {
  id: string;
  title: string;
  postingType?: "job" | "task";
  company: string;
  location: string;
  description: string;
  budget: number;
  budgetMax?: number | null;
  budgetType: JobType;
  salaryType?: string;
  workMode: WorkMode;
  experience: ExperienceLevel;
  rating: number;
  reviewCount: number;
  skills: string[];
  postedAt: string;
  duration: string;
  deadline?: string | null;
  initials: string;
  avatarColor: string;
  companyLogoUrl?: string | null;
  isVerified?: boolean;
  isFeatured?: boolean;
}

interface FilterMeta {
  experienceCounts: Record<string, number>;
  jobTypeCounts: Record<string, number>;
  workModeCounts: Record<string, number>;
}

const BUDGET_RANGES = [
  { label: "Under ₹1,000", min: 0, max: 999 },
  { label: "₹1,000 – ₹2,500", min: 1000, max: 2500 },
  { label: "₹2,500 – ₹5,000", min: 2501, max: 5000 },
  { label: "₹5,000+", min: 5001, max: Infinity },
];

const EXPERIENCE_LEVELS: ExperienceLevel[] = ["Entry", "Mid", "Senior", "Expert"];
const JOB_TYPES: JobType[] = ["Hourly", "Weekly", "Monthly", "Fixed", "Project"];
const WORK_MODES: WorkMode[] = ["Remote", "On-site", "Hybrid"];

const JOB_TYPE_COLORS: Record<JobType, string> = {
  Hourly: "bg-blue-100 text-blue-700",
  Weekly: "bg-purple-100 text-purple-700",
  Monthly: "bg-orange-100 text-orange-700",
  Fixed: "bg-gray-100 text-gray-600",
  Project: "bg-teal-100 text-teal-700",
};
const WORK_MODE_COLORS: Record<WorkMode, string> = {
  Remote: "bg-green-100 text-green-700",
  "On-site": "bg-yellow-100 text-yellow-700",
  Hybrid: "bg-cyan-100 text-cyan-700",
};

const AVATAR_BG: Record<string, string> = {
  blue: "bg-blue-500", green: "bg-green-500", purple: "bg-purple-500", orange: "bg-orange-500",
  pink: "bg-pink-500", teal: "bg-teal-500", red: "bg-red-500", indigo: "bg-indigo-500",
};

function resolveAvatarClass(color: string) {
  if (!color) return "bg-gray-500";
  if (color.startsWith("bg-")) return color;
  return AVATAR_BG[color] || "bg-gray-500";
}

function stripHtml(html: string) {
  return html.replace(/<[^>]*>/g, "").trim();
}

function formatPostedAt(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const diff = Date.now() - d.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days}d ago`;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : i - 0.5 <= rating ? "text-yellow-300" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function CheckboxItem({ checked, onChange, label, count }: { checked: boolean; onChange: () => void; label: string; count?: number }) {
  return (
    <label className="flex items-center justify-between gap-3 cursor-pointer group py-1">
      <div className="flex items-center gap-2.5">
        <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${checked ? "bg-green-600 border-green-600" : "border-gray-300 group-hover:border-green-400"}`}>
          {checked && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
        </div>
        <span className={`text-sm transition-colors ${checked ? "text-gray-900 font-medium" : "text-gray-600 group-hover:text-gray-800"}`}>{label}</span>
      </div>
      {count !== undefined && <span className="text-xs text-gray-400">{count}</span>}
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
    </label>
  );
}

function JobCard({
  job,
  saved,
  onToggleSave,
  isSeeker,
  hasApplied,
  onApplied,
}: {
  job: Job;
  saved: boolean;
  onToggleSave: () => void;
  isSeeker: boolean;
  hasApplied: boolean;
  onApplied: (jobId: string) => void;
}) {
  return (
    <div className={`relative bg-white rounded-2xl border transition-all duration-200 hover:shadow-lg hover:shadow-green-900/5 hover:border-green-200 hover:-translate-y-0.5 group cursor-pointer ${job.isFeatured ? "border-green-200 shadow-sm" : "border-gray-100"}`}>
      <Link
        href={`/jobs/${job.id}`}
        className="absolute inset-0 z-0 rounded-2xl"
        aria-label={`View job: ${job.title}`}
      />
      <div className="relative z-[1] px-5 pt-4 pb-0 pointer-events-none flex items-center gap-2">
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${job.postingType === "task" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>
          {job.postingType === "task" ? "TASK" : "JOB"}
        </span>
        {job.isFeatured && (
          <span className="text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-200">✦ Featured</span>
        )}
      </div>
      <div className="relative z-[1] p-5 pointer-events-none">
        <div className="flex gap-4">
          <ProfileAvatar
            avatarUrl={job.companyLogoUrl}
            initials={job.initials}
            avatarColor={job.avatarColor}
            className="w-12 h-12 rounded-xl shrink-0 shadow-sm"
            textClassName="text-sm font-bold"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-1">
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900 text-base leading-snug group-hover:text-green-700 transition-colors truncate">{job.title}</h3>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <span className="text-sm text-gray-500">{job.company}</span>
                  {job.isVerified && (
                    <span className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                      Verified
                    </span>
                  )}
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    {job.location}
                  </span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="text-lg font-extrabold text-gray-900">
                  {job.budget
                    ? formatSalaryRange(job.budget, job.budgetMax, job.salaryType, job.budgetType)
                    : "Not disclosed"}
                </p>
                {isSeeker && (
                <button
                  type="button"
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggleSave(); }}
                  className={`mt-1 p-1.5 rounded-lg transition-colors pointer-events-auto relative z-[2] ${saved ? "text-green-600 bg-green-50" : "text-gray-300 hover:text-gray-500 hover:bg-gray-50"}`}
                  title={saved ? "Saved" : "Save job"}
                >
                  <svg className="w-4 h-4" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                </button>
                )}
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mt-2 line-clamp-2">{stripHtml(job.description)}</p>
            <div className="flex items-center gap-2 flex-wrap mt-3">
              {job.skills.slice(0, 4).map((skill) => (
                <span key={skill} className="text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2.5 py-1 rounded-lg font-medium">{skill}</span>
              ))}
              {job.skills.length > 4 && <span className="text-xs text-gray-400">+{job.skills.length - 4} more</span>}
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4 pt-4 border-t border-gray-50">
              <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${JOB_TYPE_COLORS[job.budgetType]}`}>{job.budgetType}</span>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${WORK_MODE_COLORS[job.workMode]}`}>{job.workMode}</span>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {job.duration}
                </span>
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
                  {job.experience}
                </span>
                <div className="flex items-center gap-1.5">
                  <StarRating rating={job.rating} />
                  <span className="text-xs text-gray-500 font-medium">{job.rating}</span>
                  <span className="text-xs text-gray-400">({job.reviewCount})</span>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto">
                <span className="text-xs text-gray-400">{job.postedAt}</span>
                <span className="text-xs font-semibold text-green-700 group-hover:text-green-800 flex items-center gap-1">
                  {job.postingType === "task" ? "View Task" : "View Job"}
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                </span>
                <div className="pointer-events-auto relative z-[2]">
                  <JobApplyActions
                  job={{ id: job.id, title: job.title, company: job.company, budget: job.budget, budgetType: job.budgetType }}
                  isSeeker={isSeeker}
                  hasApplied={hasApplied}
                  onApplied={onApplied}
                  hideViewLink
                />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function JobSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse">
      <div className="flex gap-4">
        <div className="w-12 h-12 rounded-xl bg-gray-200 shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-4 bg-gray-200 rounded w-3/4" />
          <div className="h-3 bg-gray-200 rounded w-1/2" />
          <div className="h-3 bg-gray-200 rounded w-full" />
          <div className="h-3 bg-gray-200 rounded w-5/6" />
          <div className="flex gap-2 mt-2">
            {[1, 2, 3].map((i) => <div key={i} className="h-6 bg-gray-200 rounded-lg w-16" />)}
          </div>
        </div>
      </div>
    </div>
  );
}

function JobsPageContent() {
  const searchParams = useSearchParams();
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filterMeta, setFilterMeta] = useState<FilterMeta>({ experienceCounts: {}, jobTypeCounts: {}, workModeCounts: {} });

  const [searchQuery, setSearchQuery] = useState(() => searchParams.get("search") ?? "");
  const [locationFilter, setLocationFilter] = useState(() => searchParams.get("location") ?? "");
  const [selectedBudget, setSelectedBudget] = useState<number | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceLevel[]>(() => {
    const raw = searchParams.get("experience");
    if (!raw) return [];
    return raw.split(",").filter((v): v is ExperienceLevel => (EXPERIENCE_LEVELS as string[]).includes(v));
  });
  const [selectedJobTypes, setSelectedJobTypes] = useState<JobType[]>([]);
  const [selectedWorkModes, setSelectedWorkModes] = useState<WorkMode[]>([]);
  const [postingTypeFilter, setPostingTypeFilter] = useState<"All" | "job" | "task">("All");
  const [sortBy, setSortBy] = useState<SortOption>("latest");
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const locationInputRef = useRef<HTMLInputElement>(null);
  const [userRole, setUserRole] = useState<"seeker" | "employer" | null>(null);
  const isSeeker = userRole === "seeker";
  const { hasApplied, markApplied } = useSeekerAppliedJobs(isSeeker);
  const { isSaved, toggleSave } = useSeekerSavedJobs(isSeeker);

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
    setPage(1);
  }, [searchQuery, locationFilter, selectedBudget, selectedExperience, selectedJobTypes, selectedWorkModes, postingTypeFilter, sortBy]);

  const fetchJobs = useCallback(() => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (locationFilter) params.set("location", locationFilter);
    if (selectedBudget !== null) {
      params.set("budgetMin", String(BUDGET_RANGES[selectedBudget].min));
      if (BUDGET_RANGES[selectedBudget].max !== Infinity) {
        params.set("budgetMax", String(BUDGET_RANGES[selectedBudget].max));
      }
    }
    if (selectedExperience.length) params.set("experience", selectedExperience.join(","));
    if (selectedJobTypes.length) params.set("budgetType", selectedJobTypes.join(","));
    if (selectedWorkModes.length) params.set("workMode", selectedWorkModes.join(","));
    if (postingTypeFilter !== "All") params.set("postingType", postingTypeFilter);
    params.set("sortBy", sortBy);
    params.set("page", String(page));
    params.set("limit", String(PAGE_SIZE));

    setLoading(true);
    fetch(`/api/v1/jobs?${params}`)
      .then((r) => r.json())
      .then((res) => {
        if (res.success) {
          setJobs(
            res.data.map((j: Job & { avatarColor?: string; postedAt?: string; companyLogoUrl?: string | null }) => ({
              ...j,
              id: String(j.id),
              avatarColor: resolveAvatarClass(j.avatarColor || ""),
              companyLogoUrl: j.companyLogoUrl ? resolveMediaUrl(j.companyLogoUrl) : null,
              postedAt: formatPostedAt(String(j.postedAt || "")),
            })),
          );
          setTotal(res.pagination.total);
          setTotalPages(res.pagination.totalPages ?? 1);
          if (res.filterMeta) setFilterMeta(res.filterMeta);
        }
      })
      .finally(() => setLoading(false));
  }, [searchQuery, locationFilter, selectedBudget, selectedExperience, selectedJobTypes, selectedWorkModes, postingTypeFilter, sortBy, page]);

  useEffect(() => { fetchJobs(); }, [fetchJobs]);

  function handleHeroSearch(e?: FormEvent) {
    e?.preventDefault();
    setSearchQuery((searchInputRef.current?.value ?? "").trim());
    setLocationFilter((locationInputRef.current?.value ?? "").trim());
  }

  function toggleExperience(level: ExperienceLevel) {
    setSelectedExperience((prev) => prev.includes(level) ? prev.filter((x) => x !== level) : [...prev, level]);
  }
  function toggleJobType(type: JobType) {
    setSelectedJobTypes((prev) => prev.includes(type) ? prev.filter((x) => x !== type) : [...prev, type]);
  }
  function toggleWorkMode(mode: WorkMode) {
    setSelectedWorkModes((prev) => prev.includes(mode) ? prev.filter((x) => x !== mode) : [...prev, mode]);
  }
  function clearAll() {
    setSearchQuery("");
    setLocationFilter("");
    setSelectedBudget(null);
    setSelectedExperience([]);
    setSelectedJobTypes([]);
    setSelectedWorkModes([]);
    setPage(1);
  }

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const activeFiltersCount =
    (searchQuery.trim() ? 1 : 0) + (locationFilter ? 1 : 0) +
    (selectedBudget !== null ? 1 : 0) + selectedExperience.length + selectedJobTypes.length + selectedWorkModes.length;

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      {/* ── Hero ── */}
      <div className="relative overflow-hidden bg-gradient-to-br from-green-700 via-green-600 to-emerald-600 text-white">
        {/* Decorative glow shapes — purely visual, clipped to the hero */}
        <div className="pointer-events-none absolute -top-24 -right-16 w-80 h-80 bg-white/10 rounded-full blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-32 -left-20 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute top-1/3 right-1/4 w-40 h-40 bg-white/5 rounded-full blur-2xl hidden lg:block" aria-hidden />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-8 lg:pt-10 pb-8 sm:pb-12 lg:pb-14">
          <nav className="flex items-center gap-1.5 sm:gap-2 text-green-200 text-xs sm:text-sm mb-5 sm:mb-6">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-white font-medium">Browse Jobs</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-center gap-8 lg:gap-10">
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold leading-tight max-w-xl">Find Your Next Opportunity</h1>
              <p className="text-green-50/90 text-sm sm:text-base mt-2.5 sm:mt-3 max-w-lg">
                Explore opportunities from companies looking for talented professionals like you.
              </p>

              {/* Search bar */}
              <form
                onSubmit={handleHeroSearch}
                className="mt-6 bg-white rounded-2xl shadow-xl shadow-black/10 p-1.5 sm:p-2 flex flex-col sm:flex-row items-stretch gap-1.5 sm:gap-1 max-w-2xl"
              >
                <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5">
                  <svg className="w-4.5 h-4.5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" /></svg>
                  <input
                    key={`search-${searchQuery}`}
                    ref={searchInputRef}
                    defaultValue={searchQuery}
                    placeholder="Job title, skills or keywords"
                    className="flex-1 min-w-0 text-sm text-gray-800 placeholder:text-gray-400 outline-none bg-transparent"
                  />
                </div>
                <div className="hidden sm:block w-px bg-gray-100 my-1.5" />
                <div className="flex-1 sm:flex-none sm:w-52 flex items-center gap-2.5 px-3.5 py-2.5 border-t sm:border-t-0 border-gray-100">
                  <svg className="w-4.5 h-4.5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  <input
                    key={`location-${locationFilter}`}
                    ref={locationInputRef}
                    defaultValue={locationFilter}
                    placeholder="City, state or remote"
                    className="flex-1 min-w-0 text-sm text-gray-800 placeholder:text-gray-400 outline-none bg-transparent"
                  />
                </div>
                <button
                  type="submit"
                  className="shrink-0 inline-flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z" /></svg>
                  Search Jobs
                </button>
              </form>

              {/* Trust indicators */}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 text-xs sm:text-sm text-green-50/90">
                <span className="inline-flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-green-200 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V7a2 2 0 00-2-2h-3V4a2 2 0 00-2-2h-2a2 2 0 00-2 2v1H6a2 2 0 00-2 2v6m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4m6-2h4" /></svg>
                  {loading ? "…" : total} Jobs Available
                </span>
                <span className="hidden sm:inline text-white/30">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-green-200 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
                  Verified Companies
                </span>
                <span className="hidden sm:inline text-white/30">•</span>
                <span className="inline-flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-green-200 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  Remote &amp; On-site Opportunities
                </span>
              </div>
            </div>

            {/* Abstract hiring illustration — decorative, hidden below lg */}
            <div className="relative hidden lg:flex items-center justify-center w-64 h-64 shrink-0">
              <div className="absolute inset-4 bg-white/10 rounded-[2.5rem] rotate-6" aria-hidden />
              <div className="absolute w-40 rotate-[-8deg] -translate-x-7 -translate-y-10 bg-white rounded-2xl shadow-2xl p-3.5">
                <div className="w-9 h-9 rounded-xl bg-green-100 flex items-center justify-center mb-2.5">
                  <svg className="w-5 h-5 text-green-700" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V7a2 2 0 00-2-2h-3V4a2 2 0 00-2-2h-2a2 2 0 00-2 2v1H6a2 2 0 00-2 2v6m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0H4m6-2h4" /></svg>
                </div>
                <div className="h-2 bg-gray-200 rounded-full w-full mb-1.5" />
                <div className="h-2 bg-gray-100 rounded-full w-2/3" />
              </div>
              <div className="absolute w-44 rotate-3 translate-x-9 translate-y-14 bg-white rounded-2xl shadow-2xl p-3.5 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-green-600 flex items-center justify-center shrink-0">
                  <svg className="w-4.5 h-4.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="h-2 bg-gray-200 rounded-full w-full mb-1.5" />
                  <div className="h-2 bg-gray-100 rounded-full w-1/2" />
                </div>
              </div>
              <div className="absolute -top-3 right-4 w-12 h-12 rounded-2xl bg-yellow-300 shadow-lg rotate-12 flex items-center justify-center">
                <svg className="w-5 h-5 text-yellow-800" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* Results toolbar */}
        <div className="bg-white border border-gray-100 rounded-2xl shadow-sm px-4 sm:px-5 py-3.5 mb-4 sm:mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap min-w-0">
            <p className="text-sm text-gray-600 shrink-0">
              <span className="font-bold text-gray-900">{loading ? "…" : total}</span> job{total === 1 ? "" : "s"} found
            </p>
            <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-lg p-1 shrink-0">
              {([
                { key: "All", label: "All" },
                { key: "job", label: "Jobs" },
                { key: "task", label: "Tasks" },
              ] as const).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setPostingTypeFilter(key)}
                  className={`text-xs font-semibold px-3 py-1.5 rounded-md transition-all ${
                    postingTypeFilter === key ? "bg-green-600 text-white" : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            {activeFiltersCount > 0 && (
              <div className="flex items-center gap-2 flex-wrap">
                {searchQuery.trim() && (
                  <span className="inline-flex items-center gap-1.5 bg-gray-50 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full border border-gray-200">
                    &ldquo;{searchQuery.trim()}&rdquo;
                    <button onClick={() => setSearchQuery("")}><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg></button>
                  </span>
                )}
                {locationFilter && (
                  <span className="inline-flex items-center gap-1.5 bg-gray-50 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full border border-gray-200">
                    {locationFilter}
                    <button onClick={() => setLocationFilter("")}><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg></button>
                  </span>
                )}
                {selectedBudget !== null && (
                  <span className="inline-flex items-center gap-1.5 bg-gray-50 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full border border-gray-200">
                    {BUDGET_RANGES[selectedBudget].label}
                    <button onClick={() => setSelectedBudget(null)}><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg></button>
                  </span>
                )}
                {selectedExperience.map((lvl) => (
                  <span key={lvl} className="inline-flex items-center gap-1.5 bg-gray-50 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full border border-gray-200">
                    {lvl}<button onClick={() => toggleExperience(lvl)}><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg></button>
                  </span>
                ))}
                {selectedJobTypes.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1.5 bg-gray-50 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full border border-gray-200">
                    {t}<button onClick={() => toggleJobType(t)}><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg></button>
                  </span>
                ))}
                {selectedWorkModes.map((m) => (
                  <span key={m} className="inline-flex items-center gap-1.5 bg-gray-50 text-gray-700 text-xs font-medium px-2.5 py-1 rounded-full border border-gray-200">
                    {m}<button onClick={() => toggleWorkMode(m)}><svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg></button>
                  </span>
                ))}
                <button onClick={clearAll} className="text-xs text-green-600 hover:text-green-700 font-semibold underline underline-offset-2 transition-colors">Clear all</button>
              </div>
            )}
          </div>
          <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto shrink-0">
            <button
              onClick={() => setShowMobileFilter(true)}
              className="lg:hidden flex flex-1 sm:flex-none items-center justify-center gap-2 bg-gray-50 border border-gray-200 text-gray-700 text-sm font-semibold px-3 sm:px-4 py-2.5 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
              Filters{activeFiltersCount > 0 && ` (${activeFiltersCount})`}
            </button>
            <span className="text-xs text-gray-400 whitespace-nowrap hidden sm:block">Sort by:</span>
            <div className="relative flex-1 sm:flex-none min-w-0">
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value as SortOption)} className="appearance-none w-full sm:w-auto bg-gray-50 border border-gray-200 text-gray-700 text-sm font-medium px-3 sm:px-4 py-2.5 pr-8 sm:pr-9 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-200 cursor-pointer hover:bg-gray-100 transition-colors">
                <option value="latest">Latest First</option>
                <option value="budget-high">Budget: High to Low</option>
                <option value="budget-low">Budget: Low to High</option>
                <option value="rating">Highest Rated</option>
              </select>
              <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
            </div>
          </div>
        </div>

        <div className="flex gap-6 items-start">
          {/* ── Sidebar ── */}
          <aside className="hidden lg:block w-64 shrink-0 sticky top-20">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3.5 border-b border-gray-100">
                <h2 className="font-bold text-gray-900 text-sm">Filters</h2>
                {activeFiltersCount > 0 && (
                  <button onClick={clearAll} className="text-xs text-green-600 font-semibold hover:text-green-700 flex items-center gap-1">
                    Clear all
                    <span className="bg-green-100 text-green-700 w-5 h-5 rounded-full inline-flex items-center justify-center font-bold">{activeFiltersCount}</span>
                  </button>
                )}
              </div>

              {/* Budget Range */}
              <div className="px-4 py-3.5 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">Budget Range</h3>
                <div className="space-y-0.5">
                  {BUDGET_RANGES.map((range, idx) => (
                    <label key={idx} className="flex items-center gap-2.5 cursor-pointer group py-1">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${selectedBudget === idx ? "border-green-600 bg-green-600" : "border-gray-300 group-hover:border-green-400"}`}>
                        {selectedBudget === idx && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      <span className={`text-sm transition-colors ${selectedBudget === idx ? "text-gray-900 font-medium" : "text-gray-600 group-hover:text-gray-800"}`}>{range.label}</span>
                      <input type="radio" name="budget" checked={selectedBudget === idx} onChange={() => setSelectedBudget(selectedBudget === idx ? null : idx)} className="sr-only" />
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div className="px-4 py-3.5 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">Experience Level</h3>
                <div className="space-y-0">
                  {EXPERIENCE_LEVELS.map((lvl) => (
                    <CheckboxItem key={lvl} checked={selectedExperience.includes(lvl)} onChange={() => toggleExperience(lvl)} label={lvl} count={filterMeta.experienceCounts?.[lvl]} />
                  ))}
                </div>
              </div>

              {/* Job Type */}
              <div className="px-4 py-3.5 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">Job Type</h3>
                <div className="space-y-0">
                  {JOB_TYPES.map((t) => (
                    <CheckboxItem key={t} checked={selectedJobTypes.includes(t)} onChange={() => toggleJobType(t)} label={t} count={filterMeta.jobTypeCounts?.[t]} />
                  ))}
                </div>
              </div>

              {/* Work Mode */}
              <div className="px-4 py-3.5">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2.5">Work Mode</h3>
                <div className="space-y-0">
                  {WORK_MODES.map((m) => (
                    <CheckboxItem key={m} checked={selectedWorkModes.includes(m)} onChange={() => toggleWorkMode(m)} label={m} count={filterMeta.workModeCounts?.[m]} />
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* ── Job List ── */}
          <main className="flex-1 min-w-0">
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => <JobSkeleton key={i} />)}
              </div>
            ) : jobs.length > 0 ? (
              <>
              <div className="space-y-4">
                {jobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    saved={isSaved(job.id)}
                    onToggleSave={() => void toggleSave(job.id)}
                    isSeeker={isSeeker}
                    hasApplied={hasApplied(job.id)}
                    onApplied={markApplied}
                  />
                ))}
              </div>
              <ListPagination
                page={page}
                totalPages={totalPages}
                total={total}
                itemLabel="jobs"
                loading={loading}
                onPageChange={handlePageChange}
              />
              </>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-8 sm:p-16 text-center">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No jobs match your filters</h3>
                <p className="text-gray-400 text-sm mb-6">Try adjusting or clearing your filters to see more results.</p>
                <button onClick={clearAll} className="bg-green-600 text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-green-700 transition-colors">Clear All Filters</button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Mobile filter bottom sheet */}
      {showMobileFilter && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setShowMobileFilter(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100 shrink-0">
              <h2 className="font-bold text-gray-900">Filters</h2>
              <div className="flex items-center gap-3">
                {activeFiltersCount > 0 && (
                  <button onClick={clearAll} className="text-xs text-green-600 font-semibold hover:text-green-700">
                    Clear all ({activeFiltersCount})
                  </button>
                )}
                <button onClick={() => setShowMobileFilter(false)} className="text-gray-400 hover:text-gray-600 p-1">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            </div>
            <div className="overflow-y-auto flex-1 px-5 py-4 space-y-5">
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Budget Range</h3>
                <div className="space-y-1">
                  {BUDGET_RANGES.map((range, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer py-2">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${selectedBudget === idx ? "border-green-600 bg-green-600" : "border-gray-300"}`}>
                        {selectedBudget === idx && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      <span className={`text-sm ${selectedBudget === idx ? "text-gray-900 font-medium" : "text-gray-600"}`}>{range.label}</span>
                      <input type="radio" name="budget-mobile" checked={selectedBudget === idx} onChange={() => setSelectedBudget(selectedBudget === idx ? null : idx)} className="sr-only" />
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Experience Level</h3>
                <div className="space-y-0.5">
                  {EXPERIENCE_LEVELS.map((lvl) => (
                    <CheckboxItem key={lvl} checked={selectedExperience.includes(lvl)} onChange={() => toggleExperience(lvl)} label={lvl} count={filterMeta.experienceCounts?.[lvl]} />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Job Type</h3>
                <div className="space-y-0.5">
                  {JOB_TYPES.map((t) => (
                    <CheckboxItem key={t} checked={selectedJobTypes.includes(t)} onChange={() => toggleJobType(t)} label={t} count={filterMeta.jobTypeCounts?.[t]} />
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Work Mode</h3>
                <div className="space-y-0.5">
                  {WORK_MODES.map((m) => (
                    <CheckboxItem key={m} checked={selectedWorkModes.includes(m)} onChange={() => toggleWorkMode(m)} label={m} count={filterMeta.workModeCounts?.[m]} />
                  ))}
                </div>
              </div>
            </div>
            <div className="px-5 py-4 border-t border-gray-100 shrink-0 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button
                onClick={() => setShowMobileFilter(false)}
                className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold text-sm hover:bg-green-700 transition-colors"
              >
                Show {total} Jobs
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-green-600 flex items-center justify-center"><span className="text-white font-extrabold text-xs">W</span></div>
                <span className="text-base font-extrabold text-white">Wink<span className="text-green-500">GetJob</span></span>
              </Link>
              <p className="text-sm leading-relaxed">India&apos;s leading freelance hiring platform.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">For Clients</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/jobs" className="hover:text-green-400 transition-colors">Browse Jobs</Link></li>
                <li><Link href="/register" className="hover:text-green-400 transition-colors">Post a Job</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">For Freelancers</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/jobs" className="hover:text-green-400 transition-colors">Find Work</Link></li>
                <li><Link href="/register" className="hover:text-green-400 transition-colors">Create Profile</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Legal & Help</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/support" className="hover:text-green-400 transition-colors">Support</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-green-400 transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>© 2026 WinkGetJob Technologies Pvt. Ltd. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="text-gray-400">Loading...</div></div>}>
      <JobsPageContent />
    </Suspense>
  );
}
