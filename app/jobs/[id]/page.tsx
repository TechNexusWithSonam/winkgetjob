"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import ApplyModal from "../../components/ApplyModal";
import { formatBudgetRange } from "@/lib/formatBudget";
import JobApplyActions from "../../components/JobApplyActions";
import AutoScrollCarousel from "../../components/AutoScrollCarousel";
import { useSeekerAppliedJobs } from "@/lib/hooks/useSeekerAppliedJobs";
import { useSeekerSavedJobs } from "@/lib/hooks/useSeekerSavedJobs";
import ProfileAvatar from "../../components/ProfileAvatar";
import { resolveMediaUrl } from "@/lib/mediaUrl";
import SeekerEmployerReviewCTA from "../../components/reviews/SeekerEmployerReviewCTA";
import ReviewList from "../../components/reviews/ReviewList";
import RichTextView from "../../components/RichTextView";
import { fetchSeekerSkills } from "@/lib/seekerSkills";

function looksLikeHtml(value: string) {
  return /<[a-z][\s\S]*>/i.test(value);
}

type JobType = "Hourly" | "Weekly" | "Monthly" | "Fixed";
type WorkMode = "Remote" | "On-site" | "Hybrid";
type ExperienceLevel = "Entry" | "Mid" | "Senior" | "Expert";

interface EmployerSummary {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  logoUrl?: string | null;
  avgRating: number;
  totalReviews: number;
  totalJobsPosted: number;
  activeJobs: number;
  hireRate: number;
  isVerified: boolean;
  memberSince?: string | null;
  industry?: string;
  companySize?: string;
  location?: string;
  website?: string;
  category?: string;
  subCategory?: string;
  companyType?: string;
  about?: string;
}

interface FAQItem { q: string; a: string; }

interface Job {
  id: string;
  employerId?: string;
  employer?: EmployerSummary;
  postingType: "job" | "task";
  title: string;
  company: string;
  location: string;
  area: string;
  department: string;
  jobRole: string;
  description: string;
  fullDescription: string;
  responsibilities: string[];
  responsibilitiesHtml: string | null;
  requirements: string[];
  budget: number;
  budgetMax?: number | null;
  budgetType: JobType;
  salaryType: string;
  workMode: WorkMode | string;
  jobType: string;
  employmentType: string;
  shift: string;
  education: string;
  gender: string;
  jobVacancy: number;
  vacanciesFilled: number;
  experience: string;
  rating: number;
  reviewCount: number;
  skills: string[];
  postedAt: string;
  duration: string;
  initials: string;
  avatarColor: string;
  companyLogoUrl?: string | null;
  isVerified?: boolean;
  isFeatured?: boolean;
  applicants: number;
  deadline: string;
  perks: string[];
  faqs: { q: string; a: string }[];
}

interface JobReview {
  id?: string;
  reviewerName: string;
  rating: number;
  feedback: string;
  jobTitle?: string;
  date?: string;
}

interface RelatedJob {
  id: string;
  title: string;
  company: string;
  budget: number;
  budgetType: JobType;
  workMode: WorkMode;
  experience: ExperienceLevel;
  skills: string[];
  initials: string;
  avatarColor: string;
  companyLogoUrl?: string | null;
  location?: string;
}

const AVATAR_BG: Record<string, string> = {
  blue: "bg-blue-500",
  green: "bg-green-500",
  purple: "bg-purple-500",
  orange: "bg-orange-500",
  pink: "bg-pink-500",
  teal: "bg-teal-500",
  red: "bg-red-500",
  indigo: "bg-indigo-500",
};

function resolveAvatarClass(color: string) {
  if (!color) return "bg-gray-500";
  if (color.startsWith("bg-")) return color;
  return AVATAR_BG[color] || "bg-gray-500";
}

const CAROUSEL_TRACK = "flex gap-3 sm:gap-4";

function formatPostedAt(value: string) {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  const diff = Date.now() - d.getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins} min ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs} hour${hrs > 1 ? "s" : ""} ago`;
  const days = Math.floor(hrs / 24);
  if (days < 30) return `${days} day${days > 1 ? "s" : ""} ago`;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function formatDeadline(value: string | null | undefined) {
  if (!value) return "Not specified";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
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

function GlanceCard({ icon, label, value, emphasize, accent = "green" }: { icon: string; label: string; value?: string | number | null; emphasize?: boolean; accent?: "green" | "purple" }) {
  if (value == null || value === "") return null;
  const border = accent === "purple" ? "border-purple-200 bg-purple-50/60" : "border-green-200 bg-green-50/60";
  const text = accent === "purple" ? "text-purple-700" : "text-green-700";
  return (
    <div className={`flex items-start gap-2.5 rounded-xl border p-3 min-w-0 ${emphasize ? border : "border-gray-100 bg-gray-50/60"}`}>
      <span className="text-lg leading-none shrink-0" aria-hidden>{icon}</span>
      <div className="min-w-0">
        <p className="text-[11px] text-gray-400 leading-none mb-1">{label}</p>
        <p className={`text-sm font-bold leading-tight break-words ${emphasize ? text : "text-gray-900"}`}>{value}</p>
      </div>
    </div>
  );
}

function budgetSuffix(job: { salaryType?: string; budgetType?: JobType | string }) {
  const st = (job.salaryType || "").toLowerCase();
  if (st.includes("project")) return "project";
  if (st.includes("hourly")) return "hr";
  if (st.includes("monthly")) return "mo";
  if (st.includes("annual")) return "yr";
  return budgetLabel(job.budgetType || "Fixed");
}

function mapJobFromApi(raw: Record<string, unknown>): Job {
  const employer = (raw.employer || {}) as Record<string, unknown>;
  const company = (raw.company as string) || (employer.name as string) || "";
  const avatarKey = (raw.avatarColor as string) || (employer.avatarColor as string) || "blue";

  const rawFaqs = Array.isArray(raw.faqs) ? (raw.faqs as Record<string, unknown>[]) : [];

  return {
    id: String(raw.id),
    employerId: (employer.id as string) || (raw.companyId as string),
    postingType: raw.postingType === "task" ? "task" : "job",
    title: String(raw.title || ""),
    company,
    location: (raw.location as string) || (raw.area as string) || (employer.location as string) || "Remote",
    area: String(raw.area || raw.location || ""),
    department: String(raw.department || raw.category || ""),
    jobRole: String(raw.jobRole || ""),
    description: String(raw.description || ""),
    fullDescription: String(raw.description || raw.fullDescription || ""),
    responsibilities: Array.isArray(raw.responsibilities) ? (raw.responsibilities as string[]) : [],
    responsibilitiesHtml: null,
    requirements: Array.isArray(raw.requirements) ? (raw.requirements as string[]) : [],
    faqs: rawFaqs.map((f) => ({ q: String(f.q || f.question || ""), a: String(f.a || f.answer || "") })).filter((f) => f.q),
    budget: Number(raw.budget) || 0,
    budgetMax: raw.salaryMax != null ? Number(raw.salaryMax) : raw.budgetMax != null ? Number(raw.budgetMax) : null,
    budgetType: (raw.budgetType as JobType) || "Fixed",
    salaryType: String(raw.salaryType || raw.budgetType || ""),
    workMode: String(raw.workMode || raw.jobType || "Remote"),
    jobType: String(raw.jobType || raw.workMode || ""),
    employmentType: String(raw.employmentType || ""),
    shift: String(raw.shift || ""),
    education: String(raw.education || ""),
    gender: String(raw.gender || ""),
    jobVacancy: Number(raw.jobVacancy) || 1,
    vacanciesFilled: Number(raw.vacanciesFilled) || 0,
    experience: String(raw.experience || ""),
    rating: Number(raw.rating ?? employer.avgRating) || 0,
    reviewCount: Number(raw.reviewCount ?? employer.totalReviews) || 0,
    skills: Array.isArray(raw.skills) ? (raw.skills as string[]) : [],
    postedAt: formatPostedAt(String(raw.postedAt || "")),
    duration: String(raw.duration || "Not specified"),
    initials: String(raw.initials || employer.initials || "??"),
    avatarColor: resolveAvatarClass(avatarKey),
    companyLogoUrl: resolveMediaUrl(
      (raw.companyLogoUrl as string) || (employer.logoUrl as string) || null,
    ) || null,
    isVerified: Boolean(raw.isVerified ?? employer.isVerified),
    isFeatured: Boolean(raw.isFeatured),
    applicants: Number(raw.applicants) || 0,
    deadline: formatDeadline(raw.deadline as string | null),
    perks: Array.isArray(raw.perks) ? (raw.perks as string[]) : [],
    employer: employer.id
      ? {
          id: String(employer.id),
          name: company,
          initials: String(raw.initials || employer.initials || "??"),
          avatarColor: resolveAvatarClass(avatarKey),
          logoUrl: resolveMediaUrl((employer.logoUrl as string) || (raw.companyLogoUrl as string) || null) || null,
          avgRating: Number(raw.rating ?? employer.avgRating) || 0,
          totalReviews: Number(raw.reviewCount ?? employer.totalReviews) || 0,
          totalJobsPosted: Number(employer.totalJobsPosted) || 0,
          activeJobs: Number(employer.activeJobs) || 0,
          hireRate: Number(employer.hireRate) || 0,
          isVerified: Boolean(raw.isVerified ?? employer.isVerified),
          memberSince: (employer.memberSince as string) || null,
          industry: String(employer.industry || ""),
          companySize: String(employer.companySize || ""),
          location: String(employer.location || raw.location || ""),
          website: String(employer.website || ""),
          category: String(employer.category || ""),
          subCategory: String(employer.subCategory || ""),
          companyType: String(employer.companyType || ""),
          about: String(employer.about || ""),
        }
      : undefined,
  };
}

function formatMemberSince(value: string | null | undefined) {
  if (!value) return "—";
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

function mapRelatedFromApi(raw: Record<string, unknown>): RelatedJob {
  return {
    id: String(raw.id),
    title: String(raw.title || ""),
    company: String(raw.company || raw.companyName || ""),
    budget: Number(raw.budget) || 0,
    budgetType: (raw.budgetType as JobType) || "Fixed",
    workMode: (raw.workMode as WorkMode) || "Remote",
    experience: (raw.experience as ExperienceLevel) || "Entry",
    skills: Array.isArray(raw.skills) ? (raw.skills as string[]) : [],
    initials: String(raw.initials || "??"),
    avatarColor: resolveAvatarClass(String(raw.avatarColor || "blue")),
    companyLogoUrl: resolveMediaUrl((raw.companyLogoUrl as string) || null) || null,
    location: String(raw.location || ""),
  };
}

const JOB_TYPE_COLORS: Record<string, string> = {
  Hourly: "bg-blue-100 text-blue-700",
  Weekly: "bg-purple-100 text-purple-700",
  Monthly: "bg-orange-100 text-orange-700",
  Fixed: "bg-gray-100 text-gray-600",
};

const WORK_MODE_COLORS: Record<string, string> = {
  Remote: "bg-green-100 text-green-700",
  "On-site": "bg-yellow-100 text-yellow-700",
  Hybrid: "bg-cyan-100 text-cyan-700",
  Office: "bg-yellow-100 text-yellow-700",
  Field: "bg-orange-100 text-orange-700",
};

function budgetLabel(type: string) {
  return type === "Fixed" || type === "Fixed Price" ? "project" : type.toLowerCase();
}

function StarRating({ rating, light }: { rating: number; light?: boolean }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-4 h-4 ${i <= Math.floor(rating) ? "text-yellow-400" : light ? "text-white/25" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function RelatedEmployerCard({ employer }: { employer: RelatedEmployer }) {
  return (
    <Link
      href={`/employers/${employer.id}`}
      className="snap-start shrink-0 w-[min(78vw,280px)] sm:w-[300px] bg-white border border-gray-100 rounded-2xl p-4 hover:border-green-200 hover:shadow-md transition-all group"
    >
      <div className="flex items-start gap-3">
        <div className={`w-11 h-11 rounded-xl ${employer.avatarColor} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
          {employer.initials}
        </div>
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

interface RelatedEmployer {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  industry: string;
  category: string;
  location: string;
  avgRating: number;
  reviewCount: number;
  activeJobs: number;
  about: string;
}

function mapRelatedEmployer(raw: Record<string, unknown>): RelatedEmployer {
  return {
    id: String(raw.id),
    name: String(raw.name || ""),
    initials: String(raw.initials || "??"),
    avatarColor: resolveAvatarClass(String(raw.avatarColor || "blue")),
    industry: String(raw.industry || ""),
    category: String(raw.category || ""),
    location: String(raw.location || ""),
    avgRating: Number(raw.avgRating) || 0,
    reviewCount: Number(raw.reviewCount) || 0,
    activeJobs: Number(raw.activeJobs) || 0,
    about: String(raw.about || ""),
  };
}

function RelatedJobCard({
  job,
  isSeeker,
  hasApplied,
  onApplied,
}: {
  job: RelatedJob;
  isSeeker: boolean;
  hasApplied: boolean;
  onApplied: (jobId: string) => void;
}) {
  return (
    <div className="relative snap-start shrink-0 w-[min(78vw,280px)] sm:w-[300px] max-w-full bg-white border border-gray-100 rounded-2xl p-4 hover:border-green-200 hover:shadow-md transition-all group overflow-hidden cursor-pointer">
      <Link
        href={`/jobs/${job.id}`}
        className="absolute inset-0 z-0 rounded-2xl"
        aria-label={`View job: ${job.title}`}
      />
      <div className="relative z-[1] pointer-events-none min-w-0">
        <div className="flex items-start gap-3">
          <ProfileAvatar
            avatarUrl={job.companyLogoUrl}
            initials={job.initials}
            avatarColor={job.avatarColor}
            className="w-11 h-11 rounded-xl shrink-0"
            textClassName="text-xs font-bold"
          />
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-gray-900 group-hover:text-green-700 line-clamp-2 leading-snug">{job.title}</h3>
            <p className="text-xs text-gray-500 mt-0.5 truncate">{job.company}</p>
          </div>
        </div>
        <p className="text-sm font-extrabold text-gray-900 mt-3">
          ₹{job.budget.toLocaleString()}
          <span className="text-xs font-normal text-gray-400">/{budgetSuffix(job)}</span>
        </p>
        <div className="flex items-center gap-2 mt-2 flex-wrap">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${JOB_TYPE_COLORS[job.budgetType] || "bg-gray-100 text-gray-600"}`}>{job.budgetType}</span>
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${WORK_MODE_COLORS[job.workMode] || "bg-gray-100 text-gray-600"}`}>{job.workMode}</span>
        </div>
        {job.skills.length > 0 && (
          <div className="flex gap-1.5 mt-2 flex-wrap">
            {job.skills.slice(0, 3).map((s) => (
              <span key={s} className="text-xs bg-gray-50 text-gray-600 px-2 py-0.5 rounded-md border border-gray-100">{s}</span>
            ))}
          </div>
        )}
      </div>
      {isSeeker && (
        <div className="relative z-[2] mt-3 pt-3 border-t border-gray-50 pointer-events-auto">
          <JobApplyActions
            job={{ id: job.id, title: job.title, company: job.company, budget: job.budget, budgetType: job.budgetType }}
            isSeeker
            hasApplied={hasApplied}
            onApplied={onApplied}
            layout="stacked"
            hideViewLink
          />
        </div>
      )}
    </div>
  );
}

export default function JobDetailPage() {
  const router = useRouter();
  const { id } = useParams<{ id: string }>();
  const [job, setJob] = useState<Job | null>(null);
  const [relatedJobs, setRelatedJobs] = useState<RelatedJob[]>([]);
  const [employerJobs, setEmployerJobs] = useState<RelatedJob[]>([]);
  const [relatedEmployers, setRelatedEmployers] = useState<RelatedEmployer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showApply, setShowApply] = useState(false);
  const [userRole, setUserRole] = useState<"seeker" | "employer" | null>(null);
  const [employerReviews, setEmployerReviews] = useState<JobReview[]>([]);
  const [reviewVersion, setReviewVersion] = useState(0);
  const [seekerSkills, setSeekerSkills] = useState<string[] | null>(null);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);

  async function reloadJob() {
    if (!id) return;
    const jobRes = await fetch(`/api/v1/jobs/${id}`).then((r) => r.json());
    if (jobRes.success && jobRes.data) {
      setJob(mapJobFromApi(jobRes.data));
      const rawReviews = Array.isArray(jobRes.data.employerReviews) ? jobRes.data.employerReviews : [];
      setEmployerReviews(
        rawReviews.map((r: Record<string, unknown>) => ({
          id: r.id as string | undefined,
          reviewerName: String(r.reviewerName || "Freelancer"),
          rating: Number(r.rating) || 0,
          feedback: String(r.feedback || ""),
          jobTitle: r.jobTitle ? String(r.jobTitle) : undefined,
          date: r.date ? String(r.date) : undefined,
        })),
      );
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
    setError(null);

    Promise.all([
      fetch(`/api/v1/jobs/${id}`).then((r) => r.json()),
      fetch(`/api/v1/jobs/${id}/related`).then((r) => r.json()),
      fetch(`/api/v1/jobs/${id}/employer-jobs`).then((r) => r.json()),
      fetch(`/api/v1/jobs/${id}/related-employers`).then((r) => r.json()),
    ])
      .then(([jobRes, relatedRes, employerJobsRes, relatedEmployersRes]) => {
        if (jobRes.success && jobRes.data) {
          setJob(mapJobFromApi(jobRes.data));
          const rawReviews = Array.isArray(jobRes.data.employerReviews) ? jobRes.data.employerReviews : [];
          setEmployerReviews(
            rawReviews.map((r: Record<string, unknown>) => ({
              id: r.id as string | undefined,
              reviewerName: String(r.reviewerName || "Freelancer"),
              rating: Number(r.rating) || 0,
              feedback: String(r.feedback || ""),
              jobTitle: r.jobTitle ? String(r.jobTitle) : undefined,
              date: r.date ? String(r.date) : undefined,
            })),
          );
        } else {
          setJob(null);
          setError(jobRes.error?.message || "Job not found.");
        }
        if (relatedRes.success && Array.isArray(relatedRes.data)) {
          setRelatedJobs(relatedRes.data.map((r: Record<string, unknown>) => mapRelatedFromApi(r)));
        } else {
          setRelatedJobs([]);
        }
        if (employerJobsRes.success && Array.isArray(employerJobsRes.data)) {
          setEmployerJobs(employerJobsRes.data.map((r: Record<string, unknown>) => mapRelatedFromApi(r)));
        } else {
          setEmployerJobs([]);
        }
        if (relatedEmployersRes.success && Array.isArray(relatedEmployersRes.data)) {
          setRelatedEmployers(relatedEmployersRes.data.map((r: Record<string, unknown>) => mapRelatedEmployer(r)));
        } else {
          setRelatedEmployers([]);
        }
      })
      .catch(() => {
        setJob(null);
        setError("Could not load job details.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const isSeeker = userRole === "seeker";
  const isEmployer = userRole === "employer";
  const { hasApplied, markApplied } = useSeekerAppliedJobs(isSeeker);
  const { isSaved, toggleSave } = useSeekerSavedJobs(isSeeker);
  const jobApplied = job ? hasApplied(job.id) : false;
  const saved = job ? isSaved(job.id) : false;
  const aboutText = job ? (job.description || job.fullDescription) : "";
  const extraResponsibilities = job
    ? job.responsibilities.filter((r) => r.trim() && r.trim() !== aboutText.trim())
    : [];
  const salaryMaxDisplay = job?.budgetMax != null && job.budgetMax > 0
    ? `₹${Number(job.budgetMax).toLocaleString("en-IN")}`
    : null;

  useEffect(() => {
    if (!isSeeker) return;
    let active = true;
    fetchSeekerSkills().then((skills) => {
      if (active) setSeekerSkills(skills);
    });
    return () => {
      active = false;
    };
  }, [isSeeker]);

  const matchedSkills = job && seekerSkills
    ? job.skills.filter((s) => seekerSkills.some((ss) => ss.trim().toLowerCase() === s.trim().toLowerCase()))
    : [];
  const missingSkills = job && seekerSkills
    ? job.skills.filter((s) => !seekerSkills.some((ss) => ss.trim().toLowerCase() === s.trim().toLowerCase()))
    : [];
  const matchPercent = job && seekerSkills && job.skills.length > 0
    ? Math.round((matchedSkills.length / job.skills.length) * 100)
    : null;

  async function handleToggleSave() {
    if (!job) return;
    if (!isSeeker) {
      router.push(`/login?role=seeker&redirect=/jobs/${id}`);
      return;
    }
    await toggleSave(job.id);
  }

  const [copyLabel, setCopyLabel] = useState("Copy Link");

  function shareJob(platform?: "WhatsApp" | "LinkedIn" | "Copy Link") {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = job ? `Check out this job: ${job.title} at ${job.company}` : "Check out this job";

    if (!platform && typeof navigator !== "undefined" && navigator.share) {
      navigator.share({ title: job?.title || "Job Opening", text, url }).catch(() => {});
      return;
    }

    if (platform === "WhatsApp") {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${text}\n${url}`)}`, "_blank", "noopener,noreferrer");
    } else if (platform === "LinkedIn") {
      window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank", "noopener,noreferrer");
    } else {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(url).then(() => {
          setCopyLabel("Copied!");
          setTimeout(() => setCopyLabel("Copy Link"), 2000);
        });
      } else {
        const ta = document.createElement("textarea");
        ta.value = url;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
        setCopyLabel("Copied!");
        setTimeout(() => setCopyLabel("Copy Link"), 2000);
      }
    }
  }

  async function openApplyModal() {
    if (jobApplied) return;
    if (!isSeeker) return;
    try {
      const meRes = await fetch("/api/v1/auth/me", { credentials: "include", cache: "no-store" });
      const data = meRes.ok ? await meRes.json() : null;
      if (!(data?.success && data.user?.role === "seeker")) {
        router.push(`/login?redirect=/jobs/${id}`);
        return;
      }
      setShowApply(true);
    } catch {
      router.push(`/login?redirect=/jobs/${id}`);
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="animate-pulse space-y-6">
            <div className="h-8 bg-gray-200 rounded w-1/3" />
            <div className="h-48 bg-gray-200 rounded-2xl" />
            <div className="h-32 bg-gray-200 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 font-sans">
        <Navbar />
        <div className="flex items-center justify-center py-24">
          <div className="text-center">
            <div className="text-5xl mb-4">🔍</div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Job Not Found</h1>
            <p className="text-gray-500 mb-6">{error || "This job listing may have been removed or expired."}</p>
            <Link href="/jobs" className="bg-green-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-green-700 transition-colors">
              Browse All Jobs
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const salaryDisplay = formatBudgetRange(job.budget, job.budgetMax, `/${budgetSuffix(job)}`);
  const isTask = job.postingType === "task";
  const applyLabel = isTask ? "Apply for Task" : "Apply Now";

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-32 lg:pb-0">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
          <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-400">
            <Link href="/" className="hover:text-green-600 transition-colors shrink-0">Home</Link>
            <svg className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <Link href="/jobs" className="hover:text-green-600 transition-colors shrink-0">Find Work</Link>
            <svg className="w-3 h-3 sm:w-4 sm:h-4 shrink-0 hidden sm:block" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="hidden sm:inline text-gray-700 font-medium truncate min-w-0">{job.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        {/* HERO */}
        <div className="rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-4 sm:mb-6">
          <div className={`relative overflow-hidden px-4 sm:px-6 lg:px-7 pt-5 sm:pt-6 pb-6 sm:pb-7 text-white ${
            isTask
              ? "bg-gradient-to-br from-purple-800 via-purple-900 to-indigo-950"
              : "bg-gradient-to-br from-slate-900 via-slate-800 to-green-900"
          }`}>
            <div className="absolute inset-0 opacity-10" aria-hidden>
              <div className={`absolute -top-12 -left-12 w-56 h-56 rounded-full filter blur-3xl ${isTask ? "bg-fuchsia-400" : "bg-green-400"}`} />
              <div className={`absolute -bottom-12 -right-12 w-56 h-56 rounded-full filter blur-3xl ${isTask ? "bg-indigo-400" : "bg-blue-400"}`} />
            </div>

            <div className="relative flex items-center gap-2 mb-3 flex-wrap">
              <span className={`inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide px-3 py-1.5 rounded-full shadow-sm ${isTask ? "bg-purple-500 text-white" : "bg-blue-500 text-white"}`}>
                {isTask ? (
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg>
                ) : (
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                )}
                {isTask ? "Task" : "Job"}
              </span>
              {job.isFeatured && (
                <span className="inline-block text-xs font-semibold text-amber-200 bg-amber-400/15 px-2.5 py-1 rounded-full border border-amber-300/30">
                  ✦ Featured
                </span>
              )}
            </div>

            <div className="relative flex items-start gap-3 sm:gap-4">
              <ProfileAvatar
                avatarUrl={job.companyLogoUrl}
                initials={job.initials}
                avatarColor={job.avatarColor}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl shrink-0 ring-2 ring-white/20"
                textClassName="text-base sm:text-lg font-bold"
              />
              <div className="flex-1 min-w-0">
                <h1 className="text-xl sm:text-2xl font-extrabold text-white leading-snug break-words">{job.title}</h1>
                <div className="flex items-center gap-x-2.5 gap-y-1 mt-1.5 flex-wrap">
                  <span className="text-white/80 font-semibold text-sm sm:text-base">{job.company}</span>
                  {job.isVerified && (
                    <span className="inline-flex items-center gap-1 text-xs text-blue-300 font-medium">
                      <svg className="w-3.5 h-3.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </span>
                  )}
                  <span className="inline-flex items-center gap-1.5">
                    <StarRating rating={job.rating} light />
                    <span className="text-xs text-white/70 font-medium">{job.rating}</span>
                    <span className="text-xs text-white/50">({job.reviewCount} reviews)</span>
                  </span>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 mt-3 flex-wrap">
                  {job.location && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white/90 border border-white/10 backdrop-blur-sm">
                      <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {job.location}
                    </span>
                  )}
                  {(job.salaryType || job.budgetType) && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white/90 border border-white/10 backdrop-blur-sm">
                      {job.salaryType || job.budgetType}
                    </span>
                  )}
                  {job.jobType && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white/90 border border-white/10 backdrop-blur-sm">
                      {job.jobType}
                    </span>
                  )}
                  {!isTask && job.employmentType && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white/90 border border-white/10 backdrop-blur-sm">{job.employmentType}</span>
                  )}
                  {job.experience && (
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/10 text-white/90 border border-white/10 backdrop-blur-sm">{job.experience}</span>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 px-4 sm:px-6 lg:px-7 py-5">
            <div>
              <p className={`text-2xl sm:text-[1.75rem] font-extrabold leading-tight break-words ${isTask ? "text-purple-700" : "text-green-700"}`}>
                {salaryDisplay}
              </p>
              {isTask && job.deadline && job.deadline !== "Not specified" && (
                <p className="text-xs text-gray-400 mt-1">Deadline: {job.deadline}</p>
              )}
            </div>
            <div className="hidden lg:flex items-center gap-2.5 flex-wrap shrink-0">
              {isSeeker ? (
                jobApplied ? (
                  <span className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gray-100 text-gray-500 text-sm font-bold border border-gray-200">
                    Applied
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={openApplyModal}
                    className={`px-6 py-2.5 rounded-xl text-white text-sm font-bold active:scale-[0.99] transition-all shadow-md ${isTask ? "bg-purple-600 hover:bg-purple-700 shadow-purple-200" : "bg-green-600 hover:bg-green-700 shadow-green-200"}`}
                  >
                    {applyLabel}
                  </button>
                )
              ) : (
                <Link
                  href="/employer/post-job"
                  className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
                >
                  Post a Job instead
                </Link>
              )}
              {isSeeker && (
                <button
                  type="button"
                  onClick={() => void handleToggleSave()}
                  aria-label={saved ? "Remove saved job" : "Save job"}
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-all ${saved ? "border-green-300 bg-green-50 text-green-700" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
                >
                  <svg className="w-4 h-4" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </button>
              )}
              <button
                type="button"
                onClick={() => shareJob()}
                aria-label="Share job"
                className="w-11 h-11 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center shrink-0 transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-8 min-w-0">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6 min-w-0">
            {/* Job/Task at a Glance */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">{isTask ? "Task at a Glance" : "Job at a Glance"}</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3">
                <GlanceCard icon="💰" label={isTask ? "Budget" : "Salary"} value={salaryDisplay} emphasize accent={isTask ? "purple" : "green"} />
                {isTask && <GlanceCard icon="📅" label="Deadline" value={job.deadline} />}
                <GlanceCard icon="💼" label="Job Type" value={job.jobType || job.salaryType} />
                <GlanceCard icon="📍" label="Location" value={job.location} />
                <GlanceCard icon="⏱️" label={isTask ? "Est. Duration" : "Duration"} value={job.duration} />
                <GlanceCard icon="📈" label="Experience" value={job.experience} />
                <GlanceCard icon="🏠" label="Work Mode" value={job.workMode} />
                <GlanceCard icon="👥" label={isTask ? "People Needed" : "Vacancies"} value={`${job.vacanciesFilled} / ${job.jobVacancy}`} />
                <GlanceCard icon="📋" label="Applicants" value={`${job.applicants} applied`} />
                {!isTask && <GlanceCard icon="📅" label="Posted" value={job.postedAt} />}
              </div>
            </div>

            {/* About the Role / Task Description */}
            {aboutText && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 min-w-0">
                <h2 className="font-bold text-gray-900 text-base mb-4">{isTask ? "Task Description" : "About the Role"}</h2>
                {looksLikeHtml(aboutText) ? (
                  <RichTextView html={aboutText} />
                ) : (
                  <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line break-words [overflow-wrap:anywhere]">{aboutText}</p>
                )}
              </div>
            )}

            {extraResponsibilities.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
                <h2 className="font-bold text-gray-900 text-base mb-4">Key Responsibilities</h2>
                {extraResponsibilities.some((r) => looksLikeHtml(r)) ? (
                  <div className="space-y-3">
                    {extraResponsibilities.map((r, i) =>
                      looksLikeHtml(r) ? (
                        <RichTextView key={i} html={r} />
                      ) : (
                        <p key={i} className="text-gray-600 text-sm leading-relaxed whitespace-pre-line break-words [overflow-wrap:anywhere]">{r}</p>
                      ),
                    )}
                  </div>
                ) : (
                  <ul className="space-y-2.5">
                    {extraResponsibilities.map((r, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-gray-600 min-w-0">
                        <svg className="w-4 h-4 text-green-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="flex-1 min-w-0 break-words [overflow-wrap:anywhere]">{r}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {job.requirements.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
                <h2 className="font-bold text-gray-900 text-base mb-4">Requirements</h2>
                <ul className="space-y-2.5">
                  {job.requirements.map((r, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-gray-600 min-w-0">
                      <div className="w-1.5 h-1.5 bg-green-500 rounded-full shrink-0 mt-2" />
                      <span className="flex-1 min-w-0 break-words [overflow-wrap:anywhere]">{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Skills & Expertise */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 overflow-hidden">
              <h2 className="font-bold text-gray-900 text-base mb-3 sm:mb-4">Skills & Expertise</h2>
              <div className="relative -mx-4 sm:mx-0">
                <div className="flex gap-2 overflow-x-auto overscroll-x-contain pb-1 px-4 sm:px-0 sm:flex-wrap sm:overflow-visible touch-pan-x flex-nowrap sm:flex-wrap [scrollbar-width:thin]">
                  {job.skills.map((skill) => (
                    <span key={skill} className="shrink-0 sm:shrink bg-green-50 text-green-700 border border-green-200 text-sm font-medium px-3 py-1.5 rounded-xl whitespace-nowrap sm:whitespace-normal sm:break-words">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent sm:hidden" aria-hidden />
              </div>
              <p className="text-[11px] text-gray-400 mt-2 sm:hidden">Swipe to see all skills →</p>
            </div>

            {/* Your Profile Match — computed from the seeker's own saved skills, no fabricated data */}
            {isSeeker && job.skills.length > 0 && seekerSkills !== null && matchPercent !== null && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="font-bold text-gray-900 text-base">Your Profile Match</h2>
                  <span className="text-lg font-extrabold text-green-700">{matchPercent}%</span>
                </div>
                <div className="h-2.5 w-full bg-gray-100 rounded-full overflow-hidden mb-3">
                  <div
                    className="h-full bg-gradient-to-r from-green-500 to-green-600 rounded-full transition-all"
                    style={{ width: `${matchPercent}%` }}
                  />
                </div>
                <p className="text-sm text-gray-500 mb-3">
                  You match {matchedSkills.length} of {job.skills.length} required skill{job.skills.length === 1 ? "" : "s"}.
                </p>
                <div className="flex flex-wrap gap-2">
                  {matchedSkills.map((s) => (
                    <span key={s} className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-green-50 text-green-700 border border-green-200">
                      ✓ {s}
                    </span>
                  ))}
                  {missingSkills.map((s) => (
                    <span key={s} className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-lg bg-amber-50 text-amber-700 border border-amber-200">
                      ⚠ {s}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {job.perks.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
                <h2 className="font-bold text-gray-900 text-base mb-4">{isTask ? "Deliverables" : "Perks & Benefits"}</h2>
                <div className="flex flex-wrap gap-3">
                  {job.perks.map((perk) => (
                    <div key={perk} className="flex items-center gap-2 bg-gray-50 border border-gray-100 px-3 py-2 rounded-xl">
                      <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm text-gray-700 font-medium">{perk}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Additional Details — remaining fields not already covered above */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">Additional Details</h2>
              <div className="grid sm:grid-cols-2 gap-x-8">
                <DetailRow label="Department" value={job.department} />
                <DetailRow label="Salary Type" value={job.salaryType} />
                {salaryMaxDisplay && <DetailRow label="Salary Max" value={salaryMaxDisplay} />}
                {!isTask && <DetailRow label="Work Shift" value={job.shift} />}
                {!isTask && <DetailRow label="Education" value={job.education !== "Any" ? job.education : ""} />}
                {!isTask && <DetailRow label="Gender Preference" value={job.gender} />}
                <DetailRow label={isTask ? "Task Deadline" : "Application Deadline"} value={job.deadline} />
              </div>
              {/* Rendered full-width — this field can hold long free-form text */}
              <div className="pt-1">
                <DetailRow label="Job Role" value={job.jobRole} />
              </div>
            </div>

            {job.faqs.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
                <h2 className="font-bold text-gray-900 text-base mb-4">Frequently Asked Questions</h2>
                <div className="space-y-3">
                  {job.faqs.map((faq, i) => (
                    <details key={i} className="group border border-gray-100 rounded-xl overflow-hidden">
                      <summary className="flex items-center justify-between gap-3 px-4 py-3 cursor-pointer bg-gray-50/70 hover:bg-gray-100/60 transition-colors list-none">
                        <span className="text-sm font-semibold text-gray-800 flex-1">{faq.q}</span>
                        <svg className="w-4 h-4 text-gray-400 shrink-0 transition-transform group-open:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </summary>
                      <div className="px-4 py-3 border-t border-gray-100">
                        <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            )}

            <ReviewList
              title="Reviews from Freelancers"
              reviews={employerReviews}
              emptyMessage="No reviews for this job yet."
            />

            {employerJobs.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1 sm:mb-4">
                  <h2 className="font-bold text-gray-900 text-base">More Jobs by {job.company}</h2>
                  <Link href={`/employers/${job.employerId}`} className="text-xs font-semibold text-green-600 hover:text-green-700">
                    View employer →
                  </Link>
                </div>
                <AutoScrollCarousel
                  wrapperClassName="relative -mx-4 sm:-mx-6 overflow-hidden"
                  trackClassName={`${CAROUSEL_TRACK} px-4 sm:px-6`}
                  fadeClassName="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/80 to-transparent sm:hidden"
                  scrollAriaLabel="employer jobs"
                >
                  {employerJobs.map((rj) => (
                    <RelatedJobCard key={rj.id} job={rj} isSeeker={isSeeker} hasApplied={hasApplied(rj.id)} onApplied={markApplied} />
                  ))}
                </AutoScrollCarousel>
              </div>
            )}

            {relatedJobs.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1 sm:mb-4">
                  <h2 className="font-bold text-gray-900 text-base">Similar Jobs</h2>
                  <span className="text-xs text-gray-400">{relatedJobs.length} jobs</span>
                </div>
                <AutoScrollCarousel
                  wrapperClassName="relative -mx-4 sm:-mx-6 overflow-hidden"
                  trackClassName={`${CAROUSEL_TRACK} px-4 sm:px-6`}
                  fadeClassName="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/80 to-transparent sm:hidden"
                  scrollAriaLabel="related jobs"
                >
                  {relatedJobs.map((rj) => (
                    <RelatedJobCard key={rj.id} job={rj} isSeeker={isSeeker} hasApplied={hasApplied(rj.id)} onApplied={markApplied} />
                  ))}
                </AutoScrollCarousel>
              </div>
            )}

            {relatedEmployers.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1 sm:mb-4">
                  <h2 className="font-bold text-gray-900 text-base">Similar Employers</h2>
                  <span className="text-xs text-gray-400">Same industry or sector</span>
                </div>
                <AutoScrollCarousel
                  wrapperClassName="relative -mx-4 sm:-mx-6 overflow-hidden"
                  trackClassName={`${CAROUSEL_TRACK} px-4 sm:px-6`}
                  fadeClassName="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-white via-white/80 to-transparent sm:hidden"
                  scrollAriaLabel="similar employers"
                >
                  {relatedEmployers.map((emp) => (
                    <RelatedEmployerCard key={emp.id} employer={emp} />
                  ))}
                </AutoScrollCarousel>
              </div>
            )}
          </div>

          {/* Sidebar — sticky on desktop */}
          <div className="space-y-4 sm:space-y-5 lg:sticky lg:top-24 lg:self-start shrink-0 w-full">
            {/* Apply CTA — desktop only; mobile uses sticky bottom bar */}
            <div className="hidden lg:block bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="text-center mb-5">
                <p className="text-2xl font-extrabold text-gray-900">{salaryDisplay}</p>
                <p className="text-sm text-gray-400 mt-1">{isTask ? "Task deadline" : "Application deadline"}: {job.deadline}</p>
              </div>

              {isSeeker ? (
                jobApplied ? (
                  <button
                    type="button"
                    disabled
                    className="w-full py-3.5 rounded-xl bg-gray-100 text-gray-500 text-sm font-bold border border-gray-200 mb-3 cursor-default"
                  >
                    Applied
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={openApplyModal}
                    className={`w-full py-3.5 rounded-xl text-white text-sm font-bold active:scale-[0.99] transition-all shadow-md mb-3 ${isTask ? "bg-purple-600 hover:bg-purple-700 shadow-purple-200" : "bg-green-600 hover:bg-green-700 shadow-green-200"}`}
                  >
                    {applyLabel}
                  </button>
                )
              ) : (
                <div className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center">
                  <p className="text-sm font-medium text-amber-900">Employer accounts cannot apply to jobs.</p>
                  <Link href="/employer/post-job" className="mt-2 inline-block text-sm font-semibold text-green-700 hover:text-green-800">
                    Post a Job instead →
                  </Link>
                </div>
              )}

              <div className={`grid gap-2 ${isSeeker ? "grid-cols-2" : "grid-cols-1"}`}>
                {isSeeker && (
                  <button
                    type="button"
                    onClick={() => void handleToggleSave()}
                    className={`py-2.5 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-1.5 ${
                      saved ? "border-green-300 bg-green-50 text-green-700" : "border-gray-200 text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    <svg className="w-4 h-4 shrink-0" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                    {saved ? "Saved" : "Save Job"}
                  </button>
                )}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setShareMenuOpen((o) => !o)}
                    className="w-full py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all flex items-center justify-center gap-1.5"
                  >
                    <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                    Share
                  </button>
                  {shareMenuOpen && (
                    <>
                      <div className="fixed inset-0 z-10" onClick={() => setShareMenuOpen(false)} />
                      <div className="absolute right-0 z-20 mt-2 w-40 bg-white border border-gray-100 rounded-xl shadow-lg p-1.5">
                        {(["WhatsApp", "LinkedIn", "Copy Link"] as const).map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => {
                              shareJob(s);
                              if (s !== "Copy Link") setShareMenuOpen(false);
                            }}
                            className="w-full text-left px-3 py-2 text-xs font-medium text-gray-600 hover:bg-gray-50 rounded-lg transition-colors"
                          >
                            {s === "Copy Link" ? copyLabel : s}
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-50 space-y-2.5">
                {[
                  { icon: "📍", label: "Location", value: job.area || job.location },
                  { icon: "🏢", label: "Department", value: job.department },
                  { icon: "⏱", label: "Duration", value: job.duration },
                  { icon: "🕐", label: "Shift", value: isTask ? "" : job.shift },
                  { icon: "🎓", label: "Education", value: isTask || job.education === "Any" ? "" : job.education },
                  { icon: "👥", label: "Vacancies", value: `${job.vacanciesFilled} / ${job.jobVacancy} filled` },
                  { icon: "📋", label: "Applicants", value: `${job.applicants} applied` },
                  { icon: "📅", label: "Deadline", value: job.deadline },
                ].filter((item) => item.value).map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-3 text-sm">
                    <span className="text-gray-400 flex items-center gap-1.5 shrink-0">
                      <span>{item.icon}</span> {item.label}
                    </span>
                    <span className="font-medium text-gray-700 text-right truncate max-w-[60%]">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Employer Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h3 className="font-bold text-gray-900 text-sm mb-4">About the Employer</h3>
              <div className="flex items-center gap-3 mb-4">
                <ProfileAvatar
                  avatarUrl={job.employer?.logoUrl ?? job.companyLogoUrl}
                  initials={job.employer?.initials ?? job.initials}
                  avatarColor={job.employer?.avatarColor ?? job.avatarColor}
                  className="w-12 h-12 rounded-xl shrink-0"
                  textClassName="text-sm font-bold"
                />
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{job.company}</p>
                  {job.isVerified && (
                    <span className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      Verified
                    </span>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-1 mb-3">
                <StarRating rating={job.rating} />
                <span className="text-sm font-semibold text-gray-700 ml-1">{job.rating}</span>
                <span className="text-xs text-gray-400">({job.reviewCount} reviews)</span>
              </div>

              {isSeeker && job.employerId && (
                <div className="mb-4 pt-3 border-t border-gray-50">
                  <SeekerEmployerReviewCTA
                    key={reviewVersion}
                    employerId={job.employerId}
                    employerName={job.company}
                    jobId={job.id}
                    onReviewSubmitted={() => void reloadJob()}
                  />
                </div>
              )}

              {job.employer && (
                <div className="space-y-2 mb-4 text-xs border-t border-gray-50 pt-3">
                  {job.employer.industry && (
                    <div className="flex justify-between gap-2">
                      <span className="text-gray-400">Industry</span>
                      <span className="font-medium text-gray-700 text-right">{job.employer.industry}</span>
                    </div>
                  )}
                  {(job.employer.category || job.employer.subCategory) && (
                    <div className="flex justify-between gap-2">
                      <span className="text-gray-400">Sector</span>
                      <span className="font-medium text-gray-700 text-right">
                        {[job.employer.category, job.employer.subCategory].filter(Boolean).join(" · ")}
                      </span>
                    </div>
                  )}
                  {job.employer.companySize && (
                    <div className="flex justify-between gap-2">
                      <span className="text-gray-400">Company size</span>
                      <span className="font-medium text-gray-700">{job.employer.companySize}</span>
                    </div>
                  )}
                  {job.employer.location && (
                    <div className="flex justify-between gap-2">
                      <span className="text-gray-400">Head office</span>
                      <span className="font-medium text-gray-700">{job.employer.location}</span>
                    </div>
                  )}
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-400">Jobs posted</span>
                    <span className="font-medium text-gray-700">{job.employer.totalJobsPosted}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-400">Open jobs</span>
                    <span className="font-medium text-green-700">{job.employer.activeJobs}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-400">Hire rate</span>
                    <span className="font-medium text-gray-700">{job.employer.hireRate}%</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-gray-400">Member since</span>
                    <span className="font-medium text-gray-700">{formatMemberSince(job.employer.memberSince)}</span>
                  </div>
                  {job.employer.website && (
                    <div className="flex justify-between gap-2">
                      <span className="text-gray-400">Website</span>
                      <a
                        href={job.employer.website.startsWith("http") ? job.employer.website : `https://${job.employer.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-green-600 hover:underline truncate max-w-[55%]"
                      >
                        {job.employer.website.replace(/^https?:\/\//, "")}
                      </a>
                    </div>
                  )}
                </div>
              )}

              {job.employer?.about && (
                <p className="text-xs text-gray-500 leading-relaxed mb-4 line-clamp-3">{job.employer.about}</p>
              )}

              <Link href={`/employers/${job.employerId || job.employer?.id || job.id}`} className="w-full py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                View Employer Profile
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky apply bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-white border-t border-gray-100 shadow-xl px-3 sm:px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center gap-2 sm:gap-3">
        <div className="flex-1 min-w-0 pl-1 pr-1">
          <p className="text-[11px] sm:text-xs text-gray-400 truncate">Deadline: {job.deadline}</p>
          <p className="text-sm sm:text-base font-extrabold text-gray-900 leading-tight">
            {salaryDisplay}
          </p>
        </div>
        {isSeeker && (
        <button
          type="button"
          onClick={() => void handleToggleSave()}
          aria-label={saved ? "Remove saved job" : "Save job"}
          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center shrink-0 transition-all ${saved ? "border-green-300 bg-green-50 text-green-700" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
        )}
        <button
          onClick={() => shareJob()}
          aria-label="Share job"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 flex items-center justify-center shrink-0 transition-all"
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
        </button>
        {isSeeker ? (
          jobApplied ? (
            <button
              type="button"
              disabled
              className="bg-gray-100 text-gray-500 text-sm font-bold px-4 sm:px-5 py-2.5 rounded-xl border border-gray-200 shrink-0 cursor-default"
            >
              Applied
            </button>
          ) : (
            <button
              type="button"
              onClick={openApplyModal}
              className={`text-white text-sm font-bold px-4 sm:px-5 py-2.5 rounded-xl active:scale-[0.99] transition-all shrink-0 shadow-md ${isTask ? "bg-purple-600 hover:bg-purple-700 shadow-purple-200" : "bg-green-600 hover:bg-green-700 shadow-green-200"}`}
            >
              Apply
            </button>
          )
        ) : (
          <Link
            href="/employer/post-job"
            className="bg-gray-800 text-white text-sm font-bold px-3 sm:px-5 py-2.5 rounded-xl hover:bg-gray-900 active:scale-[0.99] transition-all shrink-0 whitespace-nowrap"
          >
            Post Job
          </Link>
        )}
      </div>

      {isSeeker && showApply && job && !jobApplied && (
        <ApplyModal
          job={{ id: job.id, title: job.title, company: job.company, budget: job.budget, budgetMax: job.budgetMax, budgetType: job.budgetType }}
          onClose={() => setShowApply(false)}
          onSuccess={() => markApplied(job.id)}
        />
      )}
    </div>
  );
}
