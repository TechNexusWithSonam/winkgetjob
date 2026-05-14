"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

type JobType = "Hourly" | "Weekly" | "Monthly" | "Fixed";
type WorkMode = "Remote" | "On-site" | "Hybrid";
type ExperienceLevel = "Entry" | "Mid" | "Senior" | "Expert";
type SortOption = "latest" | "budget-high" | "budget-low" | "rating";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  budget: number;
  budgetType: JobType;
  workMode: WorkMode;
  experience: ExperienceLevel;
  rating: number;
  reviewCount: number;
  skills: string[];
  postedAt: string;
  duration: string;
  initials: string;
  avatarColor: string;
  isVerified?: boolean;
  isFeatured?: boolean;
}

const JOBS: Job[] = [
  {
    id: 1,
    title: "Senior React Developer for E-commerce Platform",
    company: "TechNova Solutions",
    location: "Mumbai",
    description:
      "Looking for an experienced React developer to build a high-performance e-commerce frontend. You'll work with Next.js, TypeScript, and a modern design system. Must have experience with state management and performance optimization.",
    budget: 3500,
    budgetType: "Hourly",
    workMode: "Remote",
    experience: "Senior",
    rating: 4.8,
    reviewCount: 47,
    skills: ["React", "Next.js", "TypeScript", "Redux", "Tailwind"],
    postedAt: "2 hours ago",
    duration: "3 months",
    initials: "TN",
    avatarColor: "bg-blue-500",
    isVerified: true,
    isFeatured: true,
  },
  {
    id: 2,
    title: "Full Stack Developer — MERN Stack",
    company: "StartupHub India",
    location: "Bangalore",
    description:
      "We need a full-stack developer to build a SaaS dashboard from scratch. Experience with MongoDB, Express, React, and Node.js required. Knowledge of AWS deployment is a strong plus.",
    budget: 2000,
    budgetType: "Weekly",
    workMode: "Hybrid",
    experience: "Mid",
    rating: 4.5,
    reviewCount: 23,
    skills: ["MongoDB", "Express", "React", "Node.js", "AWS"],
    postedAt: "5 hours ago",
    duration: "6 months",
    initials: "SH",
    avatarColor: "bg-purple-500",
    isVerified: true,
  },
  {
    id: 3,
    title: "WordPress Developer for Business Website",
    company: "Creative Works",
    location: "Delhi",
    description:
      "Need a WordPress developer to build a modern business website with custom theme development, WooCommerce integration, and basic SEO optimization. Must deliver within 4 weeks.",
    budget: 800,
    budgetType: "Fixed",
    workMode: "On-site",
    experience: "Entry",
    rating: 4.2,
    reviewCount: 11,
    skills: ["WordPress", "PHP", "WooCommerce", "CSS"],
    postedAt: "1 day ago",
    duration: "1 month",
    initials: "CW",
    avatarColor: "bg-orange-500",
  },
  {
    id: 4,
    title: "Python Backend Developer — Django REST API",
    company: "DataStream Labs",
    location: "Hyderabad",
    description:
      "Building a REST API for a fintech application. Must have expertise in Django, PostgreSQL, and experience with financial data processing. Security-first mindset and clean code practices required.",
    budget: 4500,
    budgetType: "Monthly",
    workMode: "Remote",
    experience: "Expert",
    rating: 4.9,
    reviewCount: 82,
    skills: ["Python", "Django", "PostgreSQL", "REST API", "Docker"],
    postedAt: "3 hours ago",
    duration: "12 months",
    initials: "DL",
    avatarColor: "bg-cyan-600",
    isVerified: true,
    isFeatured: true,
  },
  {
    id: 5,
    title: "Vue.js Frontend Developer for EdTech Platform",
    company: "EduTech Pvt Ltd",
    location: "Pune",
    description:
      "Looking for a Vue.js developer to build interactive learning modules for our online education platform. Experience with Nuxt.js and Vuex state management is preferred.",
    budget: 1800,
    budgetType: "Hourly",
    workMode: "Remote",
    experience: "Mid",
    rating: 4.3,
    reviewCount: 19,
    skills: ["Vue.js", "Nuxt.js", "Vuex", "Sass", "Jest"],
    postedAt: "8 hours ago",
    duration: "4 months",
    initials: "ET",
    avatarColor: "bg-green-600",
  },
  {
    id: 6,
    title: "React Native Developer — Food Delivery App",
    company: "Appify Studio",
    location: "Chennai",
    description:
      "Develop a cross-platform mobile application for a food delivery service. Strong knowledge of React Native, Redux, and integration with payment and mapping APIs required.",
    budget: 3000,
    budgetType: "Monthly",
    workMode: "Hybrid",
    experience: "Senior",
    rating: 4.7,
    reviewCount: 36,
    skills: ["React Native", "Redux", "Firebase", "iOS", "Android"],
    postedAt: "12 hours ago",
    duration: "8 months",
    initials: "AS",
    avatarColor: "bg-red-500",
    isVerified: true,
  },
  {
    id: 7,
    title: "Junior Web Developer — HTML/CSS/JS",
    company: "WebCraft Agency",
    location: "Jaipur",
    description:
      "Entry-level position for building responsive landing pages and email templates. Basic knowledge of HTML, CSS, and JavaScript is sufficient. We will provide mentorship and training.",
    budget: 500,
    budgetType: "Hourly",
    workMode: "On-site",
    experience: "Entry",
    rating: 4.0,
    reviewCount: 7,
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    postedAt: "2 days ago",
    duration: "Ongoing",
    initials: "WC",
    avatarColor: "bg-yellow-500",
  },
  {
    id: 8,
    title: "DevOps Engineer — AWS & Kubernetes",
    company: "CloudBase Technologies",
    location: "Bangalore",
    description:
      "Seeking a DevOps engineer to manage CI/CD pipelines, Kubernetes clusters, and AWS infrastructure. Experience with Terraform and observability tools like Prometheus and Grafana is essential.",
    budget: 5000,
    budgetType: "Monthly",
    workMode: "Remote",
    experience: "Expert",
    rating: 4.9,
    reviewCount: 64,
    skills: ["AWS", "Kubernetes", "Terraform", "Docker", "Prometheus"],
    postedAt: "6 hours ago",
    duration: "Long-term",
    initials: "CB",
    avatarColor: "bg-indigo-600",
    isVerified: true,
    isFeatured: true,
  },
  {
    id: 9,
    title: "TypeScript Developer for SaaS Product",
    company: "Nexus Labs",
    location: "Mumbai",
    description:
      "Join our team to build a next-gen SaaS application using TypeScript and modern frameworks. You'll own core features and collaborate closely with designers and backend engineers.",
    budget: 2800,
    budgetType: "Weekly",
    workMode: "Remote",
    experience: "Senior",
    rating: 4.6,
    reviewCount: 29,
    skills: ["TypeScript", "React", "Node.js", "GraphQL", "Prisma"],
    postedAt: "1 day ago",
    duration: "6 months",
    initials: "NL",
    avatarColor: "bg-pink-500",
    isVerified: true,
  },
  {
    id: 10,
    title: "PHP Laravel Developer — Retail Platform",
    company: "Retail Solutions Co.",
    location: "Ahmedabad",
    description:
      "Build and maintain e-commerce features for a growing retail platform. Knowledge of Laravel, MySQL, and payment gateway integration (Razorpay / Stripe) is required.",
    budget: 1200,
    budgetType: "Hourly",
    workMode: "Hybrid",
    experience: "Mid",
    rating: 4.1,
    reviewCount: 15,
    skills: ["PHP", "Laravel", "MySQL", "REST API", "Blade"],
    postedAt: "3 days ago",
    duration: "Ongoing",
    initials: "RS",
    avatarColor: "bg-teal-500",
  },
];

const BUDGET_RANGES = [
  { label: "Under ₹1,000", min: 0, max: 999 },
  { label: "₹1,000 – ₹2,500", min: 1000, max: 2500 },
  { label: "₹2,500 – ₹5,000", min: 2501, max: 5000 },
  { label: "₹5,000+", min: 5001, max: Infinity },
];

const EXPERIENCE_LEVELS: ExperienceLevel[] = ["Entry", "Mid", "Senior", "Expert"];
const JOB_TYPES: JobType[] = ["Hourly", "Weekly", "Monthly", "Fixed"];
const WORK_MODES: WorkMode[] = ["Remote", "On-site", "Hybrid"];

const JOB_TYPE_COLORS: Record<JobType, string> = {
  Hourly: "bg-blue-100 text-blue-700",
  Weekly: "bg-purple-100 text-purple-700",
  Monthly: "bg-orange-100 text-orange-700",
  Fixed: "bg-gray-100 text-gray-600",
};

const WORK_MODE_COLORS: Record<WorkMode, string> = {
  Remote: "bg-green-100 text-green-700",
  "On-site": "bg-yellow-100 text-yellow-700",
  Hybrid: "bg-cyan-100 text-cyan-700",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : i - 0.5 <= rating ? "text-yellow-300" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function CheckboxItem({
  checked,
  onChange,
  label,
  count,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
  count?: number;
}) {
  return (
    <label className="flex items-center justify-between gap-3 cursor-pointer group py-1">
      <div className="flex items-center gap-2.5">
        <div
          className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${
            checked ? "bg-green-600 border-green-600" : "border-gray-300 group-hover:border-green-400"
          }`}
        >
          {checked && (
            <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          )}
        </div>
        <span className={`text-sm transition-colors ${checked ? "text-gray-900 font-medium" : "text-gray-600 group-hover:text-gray-800"}`}>
          {label}
        </span>
      </div>
      {count !== undefined && (
        <span className="text-xs text-gray-400">{count}</span>
      )}
      <input type="checkbox" checked={checked} onChange={onChange} className="sr-only" />
    </label>
  );
}

function JobCard({ job, saved, onToggleSave }: { job: Job; saved: boolean; onToggleSave: () => void }) {
  return (
    <div
      className={`bg-white rounded-2xl border transition-all duration-200 hover:shadow-md hover:border-green-200 group ${
        job.isFeatured ? "border-green-200 shadow-sm" : "border-gray-100"
      }`}
    >

      {job.isFeatured && (
        <div className="px-5 pt-3 pb-0">
          <span className="text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-200">
            ✦ Featured
          </span>
        </div>
      )}
      <div className="p-5">
        <div className="flex gap-4">
          {/* Avatar */}
          <div
            className={`w-12 h-12 rounded-xl ${job.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0 shadow-sm`}
          >
            {job.initials}
          </div>

          {/* Main content */}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-3 mb-1">
              <div className="min-w-0">
                <Link href={`/jobs/${job.id}`} className="font-semibold text-gray-900 text-base leading-snug group-hover:text-green-700 transition-colors truncate block hover:underline">
                  {job.title}
                </Link>
                <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                  <span className="text-sm text-gray-500">{job.company}</span>
                  {job.isVerified && (
                    <span className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium">
                      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </span>
                  )}
                  <span className="text-xs text-gray-400 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {job.location}
                  </span>
                </div>
              </div>

              {/* Right: budget + save */}
              <div className="text-right shrink-0">
                <p className="text-lg font-extrabold text-gray-900">
                  ₹{job.budget.toLocaleString()}
                  <span className="text-sm font-normal text-gray-400">/{job.budgetType === "Fixed" ? "project" : job.budgetType.toLowerCase()}</span>
                </p>
                <button
                  onClick={onToggleSave}
                  className={`mt-1 p-1.5 rounded-lg transition-colors ${
                    saved ? "text-green-600 bg-green-50" : "text-gray-300 hover:text-gray-500 hover:bg-gray-50"
                  }`}
                  title={saved ? "Saved" : "Save job"}
                >
                  <svg className="w-4 h-4" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-500 leading-relaxed mt-2 line-clamp-2">{job.description}</p>

            {/* Skills */}
            <div className="flex items-center gap-2 flex-wrap mt-3">
              {job.skills.slice(0, 4).map((skill) => (
                <span key={skill} className="text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2.5 py-1 rounded-lg font-medium">
                  {skill}
                </span>
              ))}
              {job.skills.length > 4 && (
                <span className="text-xs text-gray-400">+{job.skills.length - 4} more</span>
              )}
            </div>

            {/* Footer row */}
            <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
              <div className="flex items-center gap-3 flex-wrap">
                {/* Job type badge */}
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${JOB_TYPE_COLORS[job.budgetType]}`}>
                  {job.budgetType}
                </span>
                {/* Work mode badge */}
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${WORK_MODE_COLORS[job.workMode]}`}>
                  {job.workMode}
                </span>
                {/* Duration */}
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {job.duration}
                </span>
                {/* Rating */}
                <div className="flex items-center gap-1.5">
                  <StarRating rating={job.rating} />
                  <span className="text-xs text-gray-500 font-medium">{job.rating}</span>
                  <span className="text-xs text-gray-400">({job.reviewCount})</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-400">{job.postedAt}</span>
                <Link href={`/jobs/${job.id}`} className="bg-green-600 hover:bg-green-700 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors">
                  Apply Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function JobsPage() {
  const [selectedBudget, setSelectedBudget] = useState<number | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceLevel[]>([]);
  const [selectedJobTypes, setSelectedJobTypes] = useState<JobType[]>([]);
  const [selectedWorkModes, setSelectedWorkModes] = useState<WorkMode[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("latest");
  const [savedJobs, setSavedJobs] = useState<Set<number>>(new Set());

  function toggleExperience(level: ExperienceLevel) {
    setSelectedExperience((prev) =>
      prev.includes(level) ? prev.filter((x) => x !== level) : [...prev, level]
    );
  }
  function toggleJobType(type: JobType) {
    setSelectedJobTypes((prev) =>
      prev.includes(type) ? prev.filter((x) => x !== type) : [...prev, type]
    );
  }
  function toggleWorkMode(mode: WorkMode) {
    setSelectedWorkModes((prev) =>
      prev.includes(mode) ? prev.filter((x) => x !== mode) : [...prev, mode]
    );
  }
  function toggleSave(id: number) {
    setSavedJobs((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const filteredJobs = useMemo(() => {
    let jobs = [...JOBS];

    if (selectedBudget !== null) {
      const range = BUDGET_RANGES[selectedBudget];
      jobs = jobs.filter((j) => j.budget >= range.min && j.budget <= range.max);
    }
    if (selectedExperience.length > 0) {
      jobs = jobs.filter((j) => selectedExperience.includes(j.experience));
    }
    if (selectedJobTypes.length > 0) {
      jobs = jobs.filter((j) => selectedJobTypes.includes(j.budgetType));
    }
    if (selectedWorkModes.length > 0) {
      jobs = jobs.filter((j) => selectedWorkModes.includes(j.workMode));
    }

    switch (sortBy) {
      case "budget-high":
        jobs.sort((a, b) => b.budget - a.budget);
        break;
      case "budget-low":
        jobs.sort((a, b) => a.budget - b.budget);
        break;
      case "rating":
        jobs.sort((a, b) => b.rating - a.rating);
        break;
    }

    return jobs;
  }, [selectedBudget, selectedExperience, selectedJobTypes, selectedWorkModes, sortBy]);

  const activeFiltersCount =
    (selectedBudget !== null ? 1 : 0) +
    selectedExperience.length +
    selectedJobTypes.length +
    selectedWorkModes.length;

  function clearAll() {
    setSelectedBudget(null);
    setSelectedExperience([]);
    setSelectedJobTypes([]);
    setSelectedWorkModes([]);
  }

  // Per-filter job counts for the sidebar
  const expCounts = useMemo(
    () =>
      Object.fromEntries(
        EXPERIENCE_LEVELS.map((lvl) => [lvl, JOBS.filter((j) => j.experience === lvl).length])
      ),
    []
  );
  const typeCounts = useMemo(
    () =>
      Object.fromEntries(
        JOB_TYPES.map((t) => [t, JOBS.filter((j) => j.budgetType === t).length])
      ),
    []
  );
  const modeCounts = useMemo(
    () =>
      Object.fromEntries(
        WORK_MODES.map((m) => [m, JOBS.filter((j) => j.workMode === m).length])
      ),
    []
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
                <span className="text-white font-extrabold text-sm">W</span>
              </div>
              <span className="text-xl font-extrabold text-gray-900">
                Wink<span className="text-green-600">GetJob</span>
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              {["Find Work", "Hire Talent", "Enterprise", "How It Works"].map((link) => (
                <a key={link} href="#" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">
                  {link}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <button className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors px-3 py-2">
                Sign In
              </button>
              <button className="text-sm font-semibold bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">
                Post a Job
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Category Hero ── */}
      <div className="bg-gradient-to-r from-green-700 to-emerald-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-green-200 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="hover:text-white transition-colors cursor-pointer">Categories</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
            <span className="text-white font-medium">Web Development</span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold mb-2">Web Development Jobs</h1>
              <p className="text-green-100 text-sm">
                {filteredJobs.length} jobs found
                {activeFiltersCount > 0 && (
                  <span className="ml-2 text-green-200">
                    · {activeFiltersCount} filter{activeFiltersCount > 1 ? "s" : ""} applied
                  </span>
                )}
              </p>
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3">
              <span className="text-sm text-green-200 whitespace-nowrap">Sort by:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none bg-white/15 border border-white/30 text-white text-sm font-medium px-4 py-2.5 pr-9 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/40 cursor-pointer hover:bg-white/25 transition-colors"
                >
                  <option value="latest" className="text-gray-900 bg-white">Latest First</option>
                  <option value="budget-high" className="text-gray-900 bg-white">Budget: High to Low</option>
                  <option value="budget-low" className="text-gray-900 bg-white">Budget: Low to High</option>
                  <option value="rating" className="text-gray-900 bg-white">Highest Rated</option>
                </select>
                <svg
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white pointer-events-none"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
          </div>

          {/* Active filter chips */}
          {activeFiltersCount > 0 && (
            <div className="flex items-center gap-2 mt-4 flex-wrap">
              {selectedBudget !== null && (
                <span className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/30">
                  {BUDGET_RANGES[selectedBudget].label}
                  <button onClick={() => setSelectedBudget(null)} className="hover:text-green-200">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              )}
              {selectedExperience.map((lvl) => (
                <span key={lvl} className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/30">
                  {lvl}
                  <button onClick={() => toggleExperience(lvl)} className="hover:text-green-200">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ))}
              {selectedJobTypes.map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/30">
                  {t}
                  <button onClick={() => toggleJobType(t)} className="hover:text-green-200">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ))}
              {selectedWorkModes.map((m) => (
                <span key={m} className="inline-flex items-center gap-1.5 bg-white/20 text-white text-xs font-medium px-3 py-1.5 rounded-full border border-white/30">
                  {m}
                  <button onClick={() => toggleWorkMode(m)} className="hover:text-green-200">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ))}
              <button onClick={clearAll} className="text-xs text-green-200 hover:text-white underline transition-colors">
                Clear all
              </button>
            </div>
          )}
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6 items-start">
          {/* ── Sidebar ── */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-20">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900 text-sm">Filters</h2>
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearAll}
                    className="text-xs text-green-600 font-semibold hover:text-green-700 transition-colors flex items-center gap-1"
                  >
                    Clear all
                    <span className="bg-green-100 text-green-700 w-5 h-5 rounded-full inline-flex items-center justify-center font-bold">
                      {activeFiltersCount}
                    </span>
                  </button>
                )}
              </div>

              {/* Budget Range */}
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Budget Range</h3>
                <div className="space-y-1">
                  {BUDGET_RANGES.map((range, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer group py-1">
                      <div
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${
                          selectedBudget === idx
                            ? "border-green-600 bg-green-600"
                            : "border-gray-300 group-hover:border-green-400"
                        }`}
                      >
                        {selectedBudget === idx && (
                          <div className="w-1.5 h-1.5 bg-white rounded-full" />
                        )}
                      </div>
                      <span
                        className={`text-sm transition-colors ${
                          selectedBudget === idx ? "text-gray-900 font-medium" : "text-gray-600 group-hover:text-gray-800"
                        }`}
                      >
                        {range.label}
                      </span>
                      <input
                        type="radio"
                        name="budget"
                        checked={selectedBudget === idx}
                        onChange={() => setSelectedBudget(selectedBudget === idx ? null : idx)}
                        className="sr-only"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience Level */}
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Experience Level</h3>
                <div className="space-y-0.5">
                  {EXPERIENCE_LEVELS.map((lvl) => (
                    <CheckboxItem
                      key={lvl}
                      checked={selectedExperience.includes(lvl)}
                      onChange={() => toggleExperience(lvl)}
                      label={lvl}
                      count={expCounts[lvl]}
                    />
                  ))}
                </div>
              </div>

              {/* Job Type */}
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Job Type</h3>
                <div className="space-y-0.5">
                  {JOB_TYPES.map((t) => (
                    <CheckboxItem
                      key={t}
                      checked={selectedJobTypes.includes(t)}
                      onChange={() => toggleJobType(t)}
                      label={t}
                      count={typeCounts[t]}
                    />
                  ))}
                </div>
              </div>

              {/* Work Mode */}
              <div className="px-5 py-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Work Mode</h3>
                <div className="space-y-0.5">
                  {WORK_MODES.map((m) => (
                    <CheckboxItem
                      key={m}
                      checked={selectedWorkModes.includes(m)}
                      onChange={() => toggleWorkMode(m)}
                      label={m}
                      count={modeCounts[m]}
                    />
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* ── Job List ── */}
          <main className="flex-1 min-w-0">
            {filteredJobs.length > 0 ? (
              <div className="space-y-4">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    saved={savedJobs.has(job.id)}
                    onToggleSave={() => toggleSave(job.id)}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No jobs match your filters</h3>
                <p className="text-gray-400 text-sm mb-6">Try adjusting or clearing your filters to see more results.</p>
                <button
                  onClick={clearAll}
                  className="bg-green-600 text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-green-700 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-10 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-3">
                <div className="w-7 h-7 rounded-lg bg-green-600 flex items-center justify-center">
                  <span className="text-white font-extrabold text-xs">W</span>
                </div>
                <span className="text-base font-extrabold text-white">Wink<span className="text-green-500">GetJob</span></span>
              </Link>
              <p className="text-sm leading-relaxed">India&apos;s leading freelance hiring platform.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">For Clients</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/jobs" className="hover:text-green-400 transition-colors">Browse Jobs</Link></li>
                <li><Link href="/register" className="hover:text-green-400 transition-colors">Post a Job</Link></li>
                <li><Link href="/employer" className="hover:text-green-400 transition-colors">Employer Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">For Freelancers</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/jobs" className="hover:text-green-400 transition-colors">Find Work</Link></li>
                <li><Link href="/register" className="hover:text-green-400 transition-colors">Create Profile</Link></li>
                <li><Link href="/dashboard" className="hover:text-green-400 transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Legal & Help</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/support" className="hover:text-green-400 transition-colors">Support</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-green-400 transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms-of-service" className="hover:text-green-400 transition-colors">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>© 2026 WinkGetJob Technologies Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-5">
              <Link href="/privacy-policy" className="hover:text-green-400 transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-service" className="hover:text-green-400 transition-colors">Terms of Service</Link>
              <Link href="/support" className="hover:text-green-400 transition-colors">Support</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
