"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { Suspense } from "react";
import Navbar from "../components/Navbar";
import HireMeModal, { type HireFreelancerInfo } from "../components/HireMeModal";
import ListPagination from "../components/ListPagination";
import ProfileAvatar from "../components/ProfileAvatar";
import SaveToShortlistButton from "../components/SaveToShortlistButton";

const PAGE_SIZE = 6;

type Category = "Web Development" | "UI/UX Design" | "Digital Marketing" | "Content Writing" | "Mobile App Dev" | "Data Science" | "Video Editing" | "SEO & SEM" | "Graphic Design";
type RateRange = { label: string; min: number; max: number };
type ExperienceLevel = "Entry" | "Mid" | "Senior" | "Expert";

interface Freelancer {
  id: string | number;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  avatarUrl?: string | null;
  rating: number;
  reviews: number;
  rate: number;
  category: Category;
  skills: string[];
  available: boolean;
  location: string;
  experience: ExperienceLevel;
  bio: string;
  completedJobs: number;
  successRate: number;
}

interface FilterMeta {
  categoryCounts: Record<string, number>;
  experienceCounts: Record<string, number>;
}

const RATE_RANGES: RateRange[] = [
  { label: "Under ₹1,000/hr", min: 0, max: 999 },
  { label: "₹1,000 – ₹2,000/hr", min: 1000, max: 2000 },
  { label: "₹2,000 – ₹3,500/hr", min: 2001, max: 3500 },
  { label: "₹3,500+/hr", min: 3501, max: Infinity },
];

const CATEGORIES: Category[] = ["Web Development", "UI/UX Design", "Digital Marketing", "Content Writing", "Mobile App Dev", "Data Science", "Video Editing", "SEO & SEM", "Graphic Design"];
const EXPERIENCE_LEVELS: ExperienceLevel[] = ["Entry", "Mid", "Senior", "Expert"];

const CATEGORY_SLUG_MAP: Record<string, Category> = {
  "web-development": "Web Development",
  "ui-ux-design": "UI/UX Design",
  "digital-marketing": "Digital Marketing",
  "content-writing": "Content Writing",
  "mobile-app-dev": "Mobile App Dev",
  "data-science": "Data Science",
  "video-editing": "Video Editing",
  "seo-sem": "SEO & SEM",
  "graphic-design": "Graphic Design",
};

const AVATAR_BG: Record<string, string> = {
  blue: "bg-gradient-to-br from-blue-400 to-blue-600",
  green: "bg-gradient-to-br from-green-400 to-green-600",
  purple: "bg-gradient-to-br from-purple-400 to-purple-600",
  orange: "bg-gradient-to-br from-orange-400 to-orange-600",
  pink: "bg-gradient-to-br from-pink-400 to-pink-600",
  teal: "bg-gradient-to-br from-teal-400 to-teal-600",
  red: "bg-gradient-to-br from-red-400 to-red-600",
  indigo: "bg-gradient-to-br from-indigo-400 to-indigo-600",
  cyan: "bg-gradient-to-br from-cyan-400 to-cyan-600",
  yellow: "bg-gradient-to-br from-yellow-400 to-yellow-600",
  rose: "bg-gradient-to-br from-rose-400 to-rose-600",
  emerald: "bg-gradient-to-br from-emerald-400 to-emerald-600",
};

function resolveAvatarColor(color: string | null | undefined): string {
  if (!color) return "bg-gradient-to-br from-gray-400 to-gray-600";
  if (color.startsWith("bg-") || color.startsWith("from-")) return color;
  return AVATAR_BG[color.toLowerCase()] ?? "bg-gradient-to-br from-gray-400 to-gray-600";
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function FreelancerCard({
  freelancer,
  isEmployer,
  onHire,
}: {
  freelancer: Freelancer;
  isEmployer: boolean;
  onHire: (f: HireFreelancerInfo) => void;
}) {
  return (
    <div className="relative bg-white rounded-2xl border border-gray-100 hover:shadow-md hover:border-green-200 transition-all duration-200 group cursor-pointer">
      <Link
        href={`/freelancers/${freelancer.id}`}
        className="absolute inset-0 z-0 rounded-2xl"
        aria-label={`View profile of ${freelancer.name}`}
      />
      <div className="relative z-[1] p-5 pointer-events-none">
        <div className="flex gap-4">
          <ProfileAvatar
            avatarUrl={freelancer.avatarUrl}
            initials={freelancer.initials}
            avatarColor={freelancer.avatarColor}
            className="w-14 h-14 rounded-2xl shrink-0"
            textClassName="text-base"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-bold text-gray-900 text-base group-hover:text-green-700 transition-colors">{freelancer.name}</h3>
                <p className="text-sm text-gray-500">{freelancer.role}</p>
              </div>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${freelancer.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                {freelancer.available ? "Available" : "Busy"}
              </span>
            </div>

            <div className="flex items-center gap-3 mt-2 flex-wrap">
              <div className="flex items-center gap-1.5">
                <StarRating rating={freelancer.rating} />
                <span className="text-xs font-semibold text-gray-700">{freelancer.rating}</span>
                <span className="text-xs text-gray-400">({freelancer.reviews})</span>
              </div>
              <span className="text-xs text-gray-400 flex items-center gap-1">
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                {freelancer.location}
              </span>
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{freelancer.experience}</span>
            </div>

            <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed">{freelancer.bio}</p>

            <div className="flex items-center gap-2 flex-wrap mt-3">
              {freelancer.skills.slice(0, 4).map((s) => (
                <span key={s} className="text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2.5 py-1 rounded-lg">{s}</span>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-50">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-lg font-extrabold text-gray-900">₹{(freelancer.rate ?? 0).toLocaleString()}</span>
                  <span className="text-sm text-gray-400">/hr</span>
                </div>
                <div className="text-xs text-gray-400">
                  <span className="font-semibold text-gray-700">{freelancer.completedJobs}</span> jobs · <span className="font-semibold text-gray-700">{freelancer.successRate}%</span> success
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <SaveToShortlistButton freelancerId={String(freelancer.id)} />
                  {isEmployer ? (
                  <button
                    type="button"
                    disabled={!freelancer.available}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onHire({
                        id: String(freelancer.id),
                        name: freelancer.name,
                        role: freelancer.role,
                        initials: freelancer.initials,
                        avatarColor: freelancer.avatarColor,
                        rating: freelancer.rating,
                        reviews: freelancer.reviews,
                        rate: freelancer.rate ?? 0,
                      });
                    }}
                    className={`pointer-events-auto relative z-[2] shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                      freelancer.available
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    Hire Me
                  </button>
                  ) : (
                    <span className="pointer-events-auto relative z-[2] shrink-0 text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-lg">
                      Employers only
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FreelancerSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse">
      <div className="flex gap-4">
        <div className="w-14 h-14 rounded-2xl bg-gray-200 shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-4 bg-gray-200 rounded w-1/2" />
          <div className="h-3 bg-gray-200 rounded w-1/3" />
          <div className="h-3 bg-gray-200 rounded w-full" />
          <div className="flex gap-2"><div className="h-6 bg-gray-200 rounded-lg w-16" /><div className="h-6 bg-gray-200 rounded-lg w-16" /></div>
        </div>
      </div>
    </div>
  );
}

function FreelancerSearchInput({
  value,
  onChange,
  onSubmit,
  onClear,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (e?: React.FormEvent) => void;
  onClear: () => void;
}) {
  return (
    <form onSubmit={onSubmit}>
      <div className="relative">
        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Job title or skill..."
          className="w-full pl-9 pr-9 py-2.5 text-sm text-gray-700 placeholder-gray-400 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-colors"
        />
        {value && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </form>
  );
}

function FreelancersContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const categorySlug = searchParams.get("category");
  const initialCategory = categorySlug ? CATEGORY_SLUG_MAP[categorySlug] : null;
  const initialExperience = searchParams.get("experience") as ExperienceLevel | null;
  const initialLocation = searchParams.get("location") || "";
  const initialAvailable = searchParams.get("available") === "true";
  const urlSearch = searchParams.get("search") || "";
  const urlName = searchParams.get("name") || "";

  const [freelancers, setFreelancers] = useState<Freelancer[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filterMeta, setFilterMeta] = useState<FilterMeta>({ categoryCounts: {}, experienceCounts: {} });

  const [selectedCategories, setSelectedCategories] = useState<Category[]>(initialCategory ? [initialCategory] : []);
  const [selectedRate, setSelectedRate] = useState<number | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceLevel[]>(initialExperience ? [initialExperience] : []);
  const [availableOnly, setAvailableOnly] = useState(initialAvailable);
  const [sortBy, setSortBy] = useState<"rating" | "rate-low" | "rate-high" | "jobs">("rating");
  const [showMobileFilter, setShowMobileFilter] = useState(false);
  const [searchInput, setSearchInput] = useState(urlSearch);
  const [nameInput, setNameInput] = useState(urlName);
  const [locationFilter] = useState(initialLocation);
  const [userRole, setUserRole] = useState<"seeker" | "employer" | null>(null);
  const [hireTarget, setHireTarget] = useState<HireFreelancerInfo | null>(null);

  useEffect(() => {
    fetch("/api/v1/auth/me", { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d?.success && d.user?.role) setUserRole(d.user.role); })
      .catch(() => {});
  }, []);

  useEffect(() => { setSearchInput(urlSearch); }, [urlSearch]);
  useEffect(() => { setNameInput(urlName); }, [urlName]);

  useEffect(() => {
    setPage(1);
  }, [selectedCategories, selectedRate, selectedExperience, availableOnly, sortBy, urlSearch, urlName, locationFilter]);

  function updateQueryParams(updates: Record<string, string | null>) {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(updates).forEach(([key, value]) => {
      if (value) params.set(key, value);
      else params.delete(key);
    });
    const qs = params.toString();
    router.push(qs ? `/freelancers?${qs}` : "/freelancers");
  }

  function applySearch(e?: React.FormEvent) {
    e?.preventDefault();
    updateQueryParams({ search: searchInput.trim() || null });
  }

  function clearSearch() {
    setSearchInput("");
    updateQueryParams({ search: null });
  }

  function applyName(e?: React.FormEvent) {
    e?.preventDefault();
    updateQueryParams({ name: nameInput.trim() || null });
  }
  function clearName() {
    setNameInput("");
    updateQueryParams({ name: null });
  }

  const fetchFreelancers = useCallback(() => {
    const params = new URLSearchParams();
    if (selectedCategories.length) params.set("category", selectedCategories.join(","));
    if (urlSearch) params.set("search", urlSearch);
    if (urlName) params.set("name", urlName);
    if (locationFilter) params.set("location", locationFilter);
    if (selectedRate !== null) {
      params.set("rateMin", String(RATE_RANGES[selectedRate].min));
      if (RATE_RANGES[selectedRate].max !== Infinity) params.set("rateMax", String(RATE_RANGES[selectedRate].max));
    }
    if (selectedExperience.length) params.set("experience", selectedExperience.join(","));
    if (availableOnly) params.set("available", "true");
    params.set("sortBy", sortBy);
    params.set("page", String(page));
    params.set("limit", String(PAGE_SIZE));

    setLoading(true);
    fetch(`/api/v1/freelancers?${params}`)
      .then((r) => r.json())
      .then((res) => {
        if (res.success) {
          setFreelancers(
            res.data.map((f: Freelancer & { hourlyRate?: number; reviewCount?: number }) => ({
              ...f,
              rate: f.rate ?? f.hourlyRate ?? 0,
              reviews: f.reviews ?? f.reviewCount ?? 0,
              avatarColor: resolveAvatarColor(f.avatarColor),
            })),
          );
          setTotal(res.pagination.total);
          setTotalPages(res.pagination.totalPages ?? 1);
          if (res.filterMeta) setFilterMeta(res.filterMeta);
        }
      })
      .finally(() => setLoading(false));
  }, [selectedCategories, selectedRate, selectedExperience, availableOnly, sortBy, urlSearch, urlName, locationFilter, page]);

  useEffect(() => { fetchFreelancers(); }, [fetchFreelancers]);

  function toggleCategory(cat: Category) {
    setSelectedCategories((prev) => prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]);
  }
  function toggleExperience(lvl: ExperienceLevel) {
    setSelectedExperience((prev) => prev.includes(lvl) ? prev.filter((e) => e !== lvl) : [...prev, lvl]);
  }

  const activeFiltersCount =
    selectedCategories.length + (selectedRate !== null ? 1 : 0) + selectedExperience.length + (availableOnly ? 1 : 0) + (urlSearch ? 1 : 0) + (urlName ? 1 : 0);

  function clearAll() {
    setSelectedCategories([]);
    setSelectedRate(null);
    setSelectedExperience([]);
    setAvailableOnly(false);
    setSearchInput("");
    setNameInput("");
    setPage(1);
    router.push("/freelancers");
  }

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      {/* Page Header */}
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-green-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute -top-10 left-16 w-72 h-72 bg-green-400 rounded-full filter blur-3xl" />
          <div className="absolute -bottom-16 right-10 w-56 h-56 bg-blue-400 rounded-full filter blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 relative z-10">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-6">
            <Link href="/" className="hover:text-white transition-colors flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
              Home
            </Link>
            <svg className="w-3.5 h-3.5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <Link href="/hire-talent" className="hover:text-white transition-colors">Hire Talent</Link>
            <svg className="w-3.5 h-3.5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-white font-medium truncate max-w-[160px] sm:max-w-none">{selectedCategories.length === 1 ? selectedCategories[0] : "All Freelancers"}</span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-2 bg-green-500/15 border border-green-500/30 text-green-300 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                <span className={`w-1.5 h-1.5 rounded-full bg-green-400 ${loading ? "" : "animate-pulse"}`} />
                {loading ? "Searching…" : `${total.toLocaleString()} freelancer${total === 1 ? "" : "s"} found`}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight mb-2">
                {selectedCategories.length === 1 ? (
                  selectedCategories[0]
                ) : (
                  <>Browse <span className="text-green-400">Freelancers</span></>
                )}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base max-w-xl">
                Find vetted, top-rated professionals ready to start your project today.
              </p>

              {(urlName || urlSearch || activeFiltersCount > 0) && !loading && (
                <div className="flex items-center gap-2 mt-4 flex-wrap">
                  {urlName && (
                    <span className="text-xs font-medium text-green-300 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full">
                      Name: &quot;{urlName}&quot;
                    </span>
                  )}
                  {urlSearch && (
                    <span className="text-xs font-medium text-green-300 bg-green-500/10 border border-green-500/20 px-3 py-1 rounded-full">
                      Skill: &quot;{urlSearch}&quot;
                    </span>
                  )}
                  {activeFiltersCount > 0 && (
                    <span className="text-xs font-medium text-slate-300 bg-white/10 border border-white/10 px-3 py-1 rounded-full">
                      {activeFiltersCount} filter{activeFiltersCount > 1 ? "s" : ""} applied
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-2xl p-2 shrink-0">
              <button
                onClick={() => setShowMobileFilter(true)}
                className="lg:hidden flex items-center gap-2 bg-white/10 border border-white/20 text-white text-sm font-semibold px-4 py-2.5 rounded-xl hover:bg-white/20 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" /></svg>
                Filters{activeFiltersCount > 0 && ` (${activeFiltersCount})`}
              </button>
              <div className="hidden sm:flex items-center gap-2 pl-1">
                <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h13M3 8h9M3 12h9m0 0l3-3m-3 3l3 3M17 20V8" /></svg>
                <span className="text-sm text-slate-300 whitespace-nowrap">Sort by</span>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="appearance-none bg-white/10 border border-white/20 text-white text-sm font-medium px-4 py-2.5 pr-9 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-400/40 cursor-pointer hover:bg-white/20 transition-colors"
              >
                <option value="rating" className="text-gray-900 bg-white">Top Rated</option>
                <option value="rate-low" className="text-gray-900 bg-white">Rate/Hour: Low to High</option>
                <option value="rate-high" className="text-gray-900 bg-white">Rate/Hour: High to Low</option>
                <option value="jobs" className="text-gray-900 bg-white">Most Jobs Done</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6 items-start">
          {/* Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-20">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900 text-sm">Filters</h2>
                {activeFiltersCount > 0 && (
                  <button onClick={clearAll} className="text-xs text-green-600 font-semibold hover:text-green-700 flex items-center gap-1">
                    Clear all
                    <span className="bg-green-100 text-green-700 w-5 h-5 rounded-full inline-flex items-center justify-center font-bold">{activeFiltersCount}</span>
                  </button>
                )}
              </div>

              {/* Search by Name */}
              <div className="px-5 py-4 border-b border-gray-50">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Freelancer Name</p>
                <form onSubmit={applyName}>
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      placeholder="e.g. Arjun Mehta"
                      className="w-full pl-9 pr-9 py-2.5 text-sm text-gray-700 placeholder-gray-400 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-colors"
                    />
                    {nameInput && (
                      <button type="button" onClick={clearName} aria-label="Clear name"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    )}
                  </div>
                </form>
              </div>

              {/* Search by Skill / Title */}
              <div className="px-5 py-4 border-b border-gray-50">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Skill / Job Title</p>
                <FreelancerSearchInput
                  value={searchInput}
                  onChange={setSearchInput}
                  onSubmit={applySearch}
                  onClear={clearSearch}
                />
              </div>

              {/* Availability */}
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Availability</h3>
                <label className="flex items-center gap-3 cursor-pointer group py-1">
                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${availableOnly ? "bg-green-600 border-green-600" : "border-gray-300 group-hover:border-green-400"}`}>
                    {availableOnly && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                  </div>
                  <span className={`text-sm ${availableOnly ? "text-gray-900 font-medium" : "text-gray-600"}`}>Available Now Only</span>
                  <input type="checkbox" checked={availableOnly} onChange={() => setAvailableOnly((v) => !v)} className="sr-only" />
                </label>
              </div>

              {/* Category */}
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Category</h3>
                <div className="space-y-0.5 max-h-52 overflow-y-auto">
                  {CATEGORIES.map((cat) => {
                    const checked = selectedCategories.includes(cat);
                    const count = filterMeta.categoryCounts?.[cat];
                    return (
                      <label key={cat} className="flex items-center justify-between gap-3 cursor-pointer group py-1">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${checked ? "bg-green-600 border-green-600" : "border-gray-300 group-hover:border-green-400"}`}>
                            {checked && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                          </div>
                          <span className={`text-sm ${checked ? "text-gray-900 font-medium" : "text-gray-600"}`}>{cat}</span>
                        </div>
                        <span className="text-xs text-gray-400">{count}</span>
                        <input type="checkbox" checked={checked} onChange={() => toggleCategory(cat)} className="sr-only" />
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Rate */}
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Hourly Rate</h3>
                <div className="space-y-1">
                  {RATE_RANGES.map((range, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer group py-1">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${selectedRate === idx ? "border-green-600 bg-green-600" : "border-gray-300 group-hover:border-green-400"}`}>
                        {selectedRate === idx && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      <span className={`text-sm ${selectedRate === idx ? "text-gray-900 font-medium" : "text-gray-600"}`}>{range.label}</span>
                      <input type="radio" name="rate" checked={selectedRate === idx} onChange={() => setSelectedRate(selectedRate === idx ? null : idx)} className="sr-only" />
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="px-5 py-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Experience Level</h3>
                <div className="space-y-0.5">
                  {EXPERIENCE_LEVELS.map((lvl) => {
                    const checked = selectedExperience.includes(lvl);
                    const count = filterMeta.experienceCounts?.[lvl];
                    return (
                      <label key={lvl} className="flex items-center justify-between gap-3 cursor-pointer group py-1">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${checked ? "bg-green-600 border-green-600" : "border-gray-300 group-hover:border-green-400"}`}>
                            {checked && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                          </div>
                          <span className={`text-sm ${checked ? "text-gray-900 font-medium" : "text-gray-600"}`}>{lvl}</span>
                        </div>
                        <span className="text-xs text-gray-400">{count}</span>
                        <input type="checkbox" checked={checked} onChange={() => toggleExperience(lvl)} className="sr-only" />
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Freelancer List */}
          <main className="flex-1 min-w-0">
            {loading ? (
              <div className="space-y-4">
                {[1, 2, 3].map((i) => <FreelancerSkeleton key={i} />)}
              </div>
            ) : freelancers.length > 0 ? (
              <>
                <div className="space-y-4">
                  {freelancers.map((f) => (
                    <FreelancerCard
                      key={f.id}
                      freelancer={f}
                      isEmployer={userRole === "employer"}
                      onHire={(target) => {
                        fetch("/api/v1/auth/me", { credentials: "include" })
                          .then((r) => (r.ok ? r.json() : null))
                          .then((d) => {
                            if (d?.success && d.user?.role === "employer") setHireTarget({ ...target, avatarUrl: f.avatarUrl });
                            else router.push(`/login?role=employer&redirect=/freelancers`);
                          })
                          .catch(() => router.push(`/login?role=employer&redirect=/freelancers`));
                      }}
                    />
                  ))}
                </div>
                <ListPagination
                  page={page}
                  totalPages={totalPages}
                  total={total}
                  itemLabel="freelancers"
                  loading={loading}
                  onPageChange={handlePageChange}
                />
              </>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No freelancers match your filters</h3>
                <p className="text-gray-400 text-sm mb-6">Try adjusting or clearing your filters to see more results.</p>
                <button onClick={clearAll} className="bg-green-600 text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-green-700 transition-colors">
                  Clear All Filters
                </button>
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
            <div className="overflow-y-auto flex-1">
              <div className="px-5 py-4 border-b border-gray-50">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Freelancer Name</p>
                <form onSubmit={(e) => { applyName(e); setShowMobileFilter(false); }}>
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                    <input type="text" value={nameInput} onChange={(e) => setNameInput(e.target.value)}
                      placeholder="e.g. Arjun Mehta"
                      className="w-full pl-9 pr-9 py-2.5 text-sm text-gray-700 placeholder-gray-400 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-400 transition-colors"
                    />
                    {nameInput && (
                      <button type="button" onClick={clearName}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    )}
                  </div>
                </form>
              </div>
              <div className="px-5 py-4 border-b border-gray-50">
                <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Skill / Job Title</p>
                <FreelancerSearchInput
                  value={searchInput}
                  onChange={setSearchInput}
                  onSubmit={() => {
                    applySearch();
                    setShowMobileFilter(false);
                  }}
                  onClear={clearSearch}
                />
              </div>
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Availability</h3>
                <label className="flex items-center gap-3 cursor-pointer group py-1">
                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${availableOnly ? "bg-green-600 border-green-600" : "border-gray-300"}`}>
                    {availableOnly && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                  </div>
                  <span className={`text-sm ${availableOnly ? "text-gray-900 font-medium" : "text-gray-600"}`}>Available Now Only</span>
                  <input type="checkbox" checked={availableOnly} onChange={() => setAvailableOnly((v) => !v)} className="sr-only" />
                </label>
              </div>
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Category</h3>
                <div className="space-y-0.5">
                  {CATEGORIES.map((cat) => {
                    const checked = selectedCategories.includes(cat);
                    const count = filterMeta.categoryCounts?.[cat];
                    return (
                      <label key={cat} className="flex items-center justify-between gap-3 cursor-pointer py-2">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${checked ? "bg-green-600 border-green-600" : "border-gray-300"}`}>
                            {checked && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                          </div>
                          <span className={`text-sm ${checked ? "text-gray-900 font-medium" : "text-gray-600"}`}>{cat}</span>
                        </div>
                        <span className="text-xs text-gray-400">{count}</span>
                        <input type="checkbox" checked={checked} onChange={() => toggleCategory(cat)} className="sr-only" />
                      </label>
                    );
                  })}
                </div>
              </div>
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Hourly Rate</h3>
                <div className="space-y-1">
                  {RATE_RANGES.map((range, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer py-2">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${selectedRate === idx ? "border-green-600 bg-green-600" : "border-gray-300"}`}>
                        {selectedRate === idx && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      <span className={`text-sm ${selectedRate === idx ? "text-gray-900 font-medium" : "text-gray-600"}`}>{range.label}</span>
                      <input type="radio" name="rate-mobile" checked={selectedRate === idx} onChange={() => setSelectedRate(selectedRate === idx ? null : idx)} className="sr-only" />
                    </label>
                  ))}
                </div>
              </div>
              <div className="px-5 py-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Experience Level</h3>
                <div className="space-y-0.5">
                  {EXPERIENCE_LEVELS.map((lvl) => {
                    const checked = selectedExperience.includes(lvl);
                    const count = filterMeta.experienceCounts?.[lvl];
                    return (
                      <label key={lvl} className="flex items-center justify-between gap-3 cursor-pointer py-2">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${checked ? "bg-green-600 border-green-600" : "border-gray-300"}`}>
                            {checked && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                          </div>
                          <span className={`text-sm ${checked ? "text-gray-900 font-medium" : "text-gray-600"}`}>{lvl}</span>
                        </div>
                        <span className="text-xs text-gray-400">{count}</span>
                        <input type="checkbox" checked={checked} onChange={() => toggleExperience(lvl)} className="sr-only" />
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="px-5 py-4 border-t border-gray-100 shrink-0">
              <button
                onClick={() => setShowMobileFilter(false)}
                className="w-full py-3 bg-green-600 text-white rounded-xl font-semibold text-sm hover:bg-green-700 transition-colors"
              >
                Show {total} Freelancers
              </button>
            </div>
          </div>
        </div>
      )}

      {hireTarget && (
        <HireMeModal freelancer={hireTarget} onClose={() => setHireTarget(null)} />
      )}
    </div>
  );
}

export default function FreelancersPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="text-gray-400">Loading...</div></div>}>
      <FreelancersContent />
    </Suspense>
  );
}
