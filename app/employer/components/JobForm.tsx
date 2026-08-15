"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import RichTextEditor from "./RichTextEditor";

type JobType = "Office" | "Field" | "Hybrid";
type EmploymentType = "Full Time" | "Part Time" | "Contract" | "Internship";
type ShiftType = "Day" | "Night" | "Rotational" | "Flexible";
type GenderPref = "Any" | "Male" | "Female";
type ExperienceLevel = "Fresher" | "0-1 Years" | "1-2 Years" | "2-5 Years" | "5-10 Years" | "10+ Years";
type PostingType = "job" | "task";

const EXPERIENCE_OPTIONS: ExperienceLevel[] = [
  "Fresher", "0-1 Years", "1-2 Years", "2-5 Years", "5-10 Years", "10+ Years",
];

function parseExperienceLevel(value: string | undefined): ExperienceLevel {
  if (!value) return "Fresher";
  if (EXPERIENCE_OPTIONS.includes(value as ExperienceLevel)) return value as ExperienceLevel;
  const legacy: Record<string, ExperienceLevel> = {
    Entry: "Fresher",
    Mid: "2-5 Years",
    Senior: "5-10 Years",
    Expert: "10+ Years",
  };
  return legacy[value] || "Fresher";
}
type FAQItem = { q: string; a: string };

const DEPARTMENTS = [
  "Engineering", "Design", "Marketing", "Sales", "Finance",
  "HR", "Operations", "Customer Support", "Legal", "Product",
  "Data Science", "Other",
];

const EDUCATION_OPTIONS = [
  "Any", "10th Pass", "12th Pass", "Diploma", "ITI",
  "B.Tech / B.E.", "B.Sc", "BCA", "B.Com", "BBA / BMS",
  "M.Tech / M.E.", "MCA", "MBA / PGDM", "M.Sc", "PhD",
];

const DURATION_OPTIONS = [
  "1–3 days", "3–5 days", "1–2 weeks",
  "Less than 1 month", "1–3 months", "3–6 months", "6+ months", "Ongoing",
];

const SUGGESTED_SKILLS = [
  "React", "Next.js", "TypeScript", "Node.js", "Python",
  "Java", "PHP", "Laravel", "MongoDB", "PostgreSQL",
  "AWS", "Docker", "Figma", "UI/UX", "Excel",
  "Communication", "Leadership", "Sales", "Marketing", "SEO",
];

interface Company { name: string; initials: string; location: string; }
interface Category { id: string; name: string; slug: string; }

type JobStatus = "Active" | "Closed";

interface JobFormProps {
  mode: "create" | "edit";
  jobId?: string;
}

function buildRequestBody(state: {
  postingType: PostingType;
  title: string;
  category: string;
  department: string;
  jobRole: string;
  description: string;
  responsibilities: string;
  salaryMin: string;
  salaryMax: string;
  salaryType: "Monthly" | "Annual" | "Hourly" | "Project Wise";
  jobType: JobType;
  employmentType: EmploymentType;
  shift: ShiftType;
  experience: ExperienceLevel;
  education: string;
  gender: GenderPref;
  skills: string[];
  area: string;
  faqs: FAQItem[];
  duration: string;
  jobVacancy: string;
  deadline: string;
  deliverables: string[];
}) {
  const budgetTypeMap: Record<string, string> = {
    Monthly: "Monthly",
    Annual: "Fixed",
    Hourly: "Hourly",
    "Project Wise": "Project",
  };
  const isTask = state.postingType === "task";
  return {
    postingType: state.postingType,
    title: state.title,
    category: state.category,
    department: state.department,
    jobRole: state.jobRole,
    area: state.area,
    location: state.area,
    budget: Number(state.salaryMin),
    salaryMin: Number(state.salaryMin),
    salaryMax: state.salaryMax ? Number(state.salaryMax) : undefined,
    budgetType: budgetTypeMap[state.salaryType] ?? "Fixed",
    salaryType: state.salaryType,
    jobType: state.jobType,
    workMode: state.jobType,
    employmentType: isTask ? "" : state.employmentType,
    shift: isTask ? "" : state.shift,
    experience: state.experience,
    education: isTask ? "" : state.education,
    gender: isTask ? "Any" : state.gender,
    skills: state.skills,
    description: state.description,
    responsibilities: state.responsibilities,
    duration: state.duration,
    jobVacancy: Number(state.jobVacancy),
    faqs: state.faqs.filter((f) => f.q.trim()),
    deadline: state.deadline || undefined,
    perks: isTask ? state.deliverables : [],
  };
}

export default function JobForm({ mode, jobId }: JobFormProps) {
  const router = useRouter();
  const isEdit = mode === "edit";
  /* ── company (fetched from settings) ── */
  const [company, setCompany] = useState<Company>({ name: "", initials: "?", location: "India" });

  useEffect(() => {
    fetch("/api/employer/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.company?.name) {
          const name: string = d.company.name;
          const initials = name.split(" ").filter((w: string) => w.length > 1).slice(0, 2).map((w: string) => w[0]).join("").toUpperCase();
          setCompany({ name, initials, location: d.company.location ?? "India" });
        }
      })
      .catch(() => {});
  }, []);

  /* ── categories (fetched from admin-managed list) ── */
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    fetch("/api/v1/public/categories")
      .then((r) => r.json())
      .then((res) => { if (res.success && res.data) setCategories(res.data); })
      .catch(() => {});
  }, []);

  /* ── form state ── */
  const [postingType, setPostingType] = useState<PostingType>("job");
  const isTask = postingType === "task";
  const [title, setTitle] = useState("");
  const [area, setArea] = useState("");
  const [category, setCategory] = useState("");
  const [department, setDepartment] = useState("Engineering");
  const [jobRole, setJobRole] = useState("");
  const [description, setDescription] = useState("");
  const [responsibilities, setResponsibilities] = useState("");

  const [salaryMin, setSalaryMin] = useState("");
  const [salaryMax, setSalaryMax] = useState("");
  const [salaryType, setSalaryType] = useState<"Monthly" | "Annual" | "Hourly" | "Project Wise">("Monthly");
  const [jobType, setJobType] = useState<JobType>("Office");
  const [employmentType, setEmploymentType] = useState<EmploymentType>("Full Time");
  const [shift, setShift] = useState<ShiftType>("Day");

  const [experience, setExperience] = useState<ExperienceLevel>("Fresher");
  const [education, setEducation] = useState("Any");
  const [skills, setSkills] = useState<string[]>([]);
  const [customSkill, setCustomSkill] = useState("");
  const [gender, setGender] = useState<GenderPref>("Any");
  const [duration, setDuration] = useState("1–3 months");
  const [jobVacancy, setJobVacancy] = useState("1");
  const [deadline, setDeadline] = useState("");
  const [deliverables, setDeliverables] = useState<string[]>([]);
  const [customDeliverable, setCustomDeliverable] = useState("");

  const [faqs, setFaqs] = useState<FAQItem[]>([{ q: "", a: "" }]);
  const [jobStatus, setJobStatus] = useState<JobStatus>("Active");
  const [initialJobStatus, setInitialJobStatus] = useState<JobStatus>("Active");
  const [loadingJob, setLoadingJob] = useState(isEdit);
  const [loadError, setLoadError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  /* ── helpers ── */
  function toggleSkill(s: string) {
    setSkills((p) => (p.includes(s) ? p.filter((x) => x !== s) : [...p, s]));
  }
  function addCustomSkill() {
    const s = customSkill.trim();
    if (s && !skills.includes(s)) setSkills((p) => [...p, s]);
    setCustomSkill("");
  }
  function addDeliverable() {
    const d = customDeliverable.trim();
    if (d && !deliverables.includes(d)) setDeliverables((p) => [...p, d]);
    setCustomDeliverable("");
  }
  function removeDeliverable(d: string) {
    setDeliverables((p) => p.filter((x) => x !== d));
  }
  function addFAQ() { setFaqs((p) => [...p, { q: "", a: "" }]); }
  function removeFAQ(i: number) { setFaqs((p) => p.filter((_, idx) => idx !== i)); }
  function updateFAQ(i: number, field: "q" | "a", val: string) {
    setFaqs((p) => p.map((item, idx) => (idx === i ? { ...item, [field]: val } : item)));
  }

  useEffect(() => {
    if (!isEdit || !jobId) return;
    setLoadingJob(true);
    fetch(`/api/employer/jobs/${jobId}`)
      .then((r) => r.json())
      .then((res) => {
        const job = res.data;
        if (!job?.id) {
          setLoadError("Job not found.");
          return;
        }
        setPostingType(job.postingType === "task" ? "task" : "job");
        setTitle(job.title || "");
        setArea(job.area || job.location || "");
        setCategory(job.category || "");
        setDepartment(job.department || job.category || "Engineering");
        setJobRole(job.jobRole || "");
        setDescription(job.description || "");
        setResponsibilities(job.responsibilities?.length ? job.responsibilities.join("") : (job.description || ""));
        setSalaryMin(job.budgetAmount != null ? String(job.budgetAmount) : "");
        setSalaryMax(job.budgetMax != null ? String(job.budgetMax) : "");
        setSalaryType(job.salaryType || "Monthly");
        setJobType((job.jobType as JobType) || "Office");
        setEmploymentType((job.employmentType as EmploymentType) || "Full Time");
        setShift((job.shift as ShiftType) || "Day");
        setExperience(parseExperienceLevel(job.experience));
        setEducation(job.education || "Any");
        setGender((job.gender as GenderPref) || "Any");
        setSkills(job.skills || []);
        setDuration(job.duration || "1–3 months");
        setJobVacancy(job.jobVacancy != null ? String(job.jobVacancy) : "1");
        setDeadline(job.deadlineIso || "");
        setDeliverables(Array.isArray(job.perks) ? job.perks : []);
        setFaqs(job.faqs?.length ? job.faqs : [{ q: "", a: "" }]);
        const loadedStatus = job.status === "Closed" ? "Closed" : "Active";
        setJobStatus(loadedStatus);
        setInitialJobStatus(loadedStatus);
      })
      .catch(() => setLoadError("Failed to load job."))
      .finally(() => setLoadingJob(false));
  }, [isEdit, jobId]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    if (!salaryMin || Number(salaryMin) <= 0) {
      setSubmitError("Please enter a valid minimum salary / budget.");
      setSubmitting(false);
      return;
    }
    const vacancyNum = parseInt(jobVacancy, 10);
    if (!vacancyNum || vacancyNum < 1) {
      setSubmitError("Please enter job vacancy (minimum 1).");
      setSubmitting(false);
      return;
    }
    const body = buildRequestBody({
      postingType,
      title,
      category,
      department,
      jobRole,
      description,
      responsibilities,
      salaryMin,
      salaryMax,
      salaryType,
      jobType,
      employmentType,
      shift,
      experience,
      education,
      gender,
      skills,
      area,
      faqs,
      duration,
      jobVacancy,
      deadline,
      deliverables,
    });
    try {
      const url = isEdit ? `/api/employer/jobs/${jobId}` : "/api/employer/jobs";
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSubmitError((data as { message?: string }).message || (isEdit ? "Failed to update job." : "Failed to post job. Please try again."));
        return;
      }
      if (isEdit && jobStatus !== initialJobStatus) {
        await fetch(`/api/employer/jobs/${jobId}/status`, {
          method: "PATCH",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ status: jobStatus }),
        });
      }
      if (isEdit) {
        router.push("/employer/jobs");
        return;
      }
      setSubmitted(true);
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  /* ── checklist ── */
  const checks = [
    { label: isTask ? "Task title" : "Job title", done: title.length > 3 },
    { label: "Location / Area", done: area.length > 0 },
    { label: "Category selected", done: category.length > 0 },
    { label: isTask ? "Task description added" : "Job description added", done: description.trim().length > 0 },
    { label: isTask ? "Budget set" : "Salary set", done: !!salaryMin },
    { label: isTask ? "People needed set" : "Job vacancy set", done: !!jobVacancy && parseInt(jobVacancy, 10) >= 1 },
    ...(isTask ? [] : [{ label: "Job role defined", done: jobRole.length > 0 }]),
    { label: isTask ? "Task details (50+ chars)" : "Responsibilities (50+ chars)", done: responsibilities.replace(/<[^>]*>/g, "").length >= 50 },
    { label: "Skills added", done: skills.length > 0 },
    ...(isTask ? [{ label: "Deliverables added", done: deliverables.length > 0 }] : []),
  ];
  const pct = Math.round((checks.filter((c) => c.done).length / checks.length) * 100);

  /* ── success screen (create only) ── */
  if (!isEdit && submitted) {
    return (
      <div className="max-w-lg mx-auto mt-16 text-center">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">✅</div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">{isTask ? "Task Posted!" : "Job Posted!"}</h2>
          <p className="text-slate-500 mb-8">
            <strong className="text-slate-800">&ldquo;{title || (isTask ? "Untitled Task" : "Untitled Job")}&rdquo;</strong> is now live. {isTask ? "Freelancers can start submitting proposals right away." : "Candidates can start applying right away."}
          </p>
          <div className="flex gap-3 justify-center">
            <Link href="/employer" className="text-sm font-semibold text-slate-700 border border-slate-200 px-5 py-2.5 rounded-xl hover:bg-slate-50 transition-colors">
              Back to Dashboard
            </Link>
            <button
              onClick={() => { setSubmitted(false); setTitle(""); setArea(""); setCategory(""); setJobRole(""); setDescription(""); setSkills([]); setResponsibilities(""); setSalaryMin(""); setSalaryMax(""); setFaqs([{ q: "", a: "" }]); setDeadline(""); setDeliverables([]); setSubmitError(""); }}
              className="text-sm font-semibold bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors"
            >
              {isTask ? "Post Another Task" : "Post Another Job"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isEdit && loadingJob) {
    return (
      <div className="max-w-[1100px] space-y-4">
        <div className="h-8 w-48 bg-slate-100 rounded-lg animate-pulse" />
        <div className="h-[600px] bg-slate-100 rounded-2xl animate-pulse" />
      </div>
    );
  }

  if (isEdit && loadError) {
    return (
      <div className="max-w-lg mx-auto mt-16 text-center">
        <p className="text-slate-600 mb-4">{loadError}</p>
        <Link href="/employer/jobs" className="text-sm font-semibold text-green-600 hover:text-green-700">← Back to My Jobs</Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1100px]">
      {/* ── Header ── */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-slate-900">
              {isEdit ? (isTask ? "Edit Task" : "Edit Job") : (isTask ? "Post a Task" : "Post a Job")}
            </h1>
            {isEdit && (
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${isTask ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>
                {isTask ? "TASK" : "JOB"}
              </span>
            )}
          </div>
          <p className="text-sm text-slate-400 mt-0.5">
            {isEdit
              ? (isTask ? "Update task details and keep your listing accurate" : "Update job details and keep your listing accurate")
              : "Fill in all details to attract the right candidates"}
          </p>
        </div>
        <Link href={isEdit ? "/employer/jobs" : "/employer"} className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1.5 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>
      </div>

      <div className="grid lg:grid-cols-[1fr_300px] gap-6 items-start">
        {/* ════════════════ FORM ════════════════ */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* ── 0. Posting Type ── */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
              <h2 className="font-bold text-slate-800 text-sm">What are you posting?</h2>
              {isEdit && (
                <p className="text-xs text-slate-400 mt-0.5">Switching this updates which fields below apply — save to confirm the change.</p>
              )}
            </div>
            <div className="px-6 py-5 grid sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPostingType("job")}
                className={`text-left p-4 rounded-xl border-2 transition-all ${
                  postingType === "job" ? "border-green-500 bg-green-50/60" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center text-lg shrink-0">💼</span>
                  <span className="font-bold text-slate-900 text-sm">Job</span>
                  {postingType === "job" && (
                    <svg className="w-4 h-4 text-green-600 ml-auto shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  )}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">Looking for someone for an ongoing role or long-term project.</p>
              </button>
              <button
                type="button"
                onClick={() => setPostingType("task")}
                className={`text-left p-4 rounded-xl border-2 transition-all ${
                  postingType === "task" ? "border-green-500 bg-green-50/60" : "border-slate-200 hover:border-slate-300"
                }`}
              >
                <div className="flex items-center gap-2.5 mb-1.5">
                  <span className="w-9 h-9 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center text-lg shrink-0">✅</span>
                  <span className="font-bold text-slate-900 text-sm">Task</span>
                  {postingType === "task" && (
                    <svg className="w-4 h-4 text-green-600 ml-auto shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                  )}
                </div>
                <p className="text-xs text-slate-500 leading-relaxed">Need someone to complete a specific task or short-term assignment.</p>
              </button>
            </div>
          </div>

          {/* ── 1. Job Basics ── */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">1</div>
              <h2 className="font-bold text-slate-800 text-sm">{isTask ? "Task Basics" : "Job Basics"}</h2>
            </div>

            {/* Company logo strip */}
            <div className="px-6 pt-5 flex items-center gap-3 pb-4 border-b border-slate-100">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-extrabold text-base shadow shrink-0">
                {company.initials}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{company.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">Verified Employer · {company.location}</p>
              </div>
            </div>

            <div className="px-6 py-5 space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  {isTask ? "Task Title" : "Job Title"} <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={isTask ? "e.g. Build a React Landing Page" : "e.g. Senior React Developer"}
                  className="w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                  required
                />
              </div>

              {/* Area + Category + Department */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Area / Location <span className="text-red-400">*</span>
                  </label>
                  <div className="relative">
                    <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <input
                      type="text"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      placeholder="e.g. Bangalore, Karnataka"
                      className="w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                    Category <span className="text-red-400">*</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full text-sm text-slate-700 bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all cursor-pointer"
                    required
                  >
                    <option value="" disabled>
                      {categories.length ? "Select a category" : "Loading categories…"}
                    </option>
                    {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
                    {category && !categories.some((c) => c.name === category) && (
                      <option value={category}>{category}</option>
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Department</label>
                  <select
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full text-sm text-slate-700 bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all cursor-pointer"
                  >
                    {DEPARTMENTS.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>

              {/* Job Role */}
              {!isTask && (
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Job Role</label>
                  <input
                    type="text"
                    value={jobRole}
                    onChange={(e) => setJobRole(e.target.value)}
                    placeholder="e.g. Frontend Developer, Sales Executive, Content Writer"
                    className="w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                  />
                </div>
              )}

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  {isTask ? "Task Description" : "Job Description"} <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={isTask
                    ? "What needs to be completed, what should be delivered, and by when?"
                    : "Give candidates a short overview of the role, the team, and what success looks like."}
                  rows={4}
                  className="w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all resize-none leading-relaxed"
                  required
                />
                <p className="text-xs text-slate-400 mt-1.5">
                  {isTask
                    ? "A brief summary of the task — use the section below for detailed requirements and deliverables."
                    : "A brief summary of the role — use the Responsibilities section below for a detailed task list."}
                </p>
              </div>
            </div>
          </div>

          {/* ── 2. Compensation & Timeline ── */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">2</div>
              <h2 className="font-bold text-slate-800 text-sm">{isTask ? "Budget & Timeline" : "Compensation & Job Type"}</h2>
            </div>
            <div className="px-6 py-5 space-y-5">

              {/* Salary / Budget */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">{isTask ? "Budget (₹)" : "Salary (₹)"}</label>
                <div className="flex items-center gap-3 flex-wrap">
                  <div className="flex items-center gap-2 flex-1 min-w-[130px]">
                    <span className="text-slate-500 text-sm font-semibold shrink-0">₹</span>
                    <input
                      type="number"
                      min="0"
                      value={salaryMin}
                      onChange={(e) => { const v = e.target.value; if (v === "" || Number(v) >= 0) setSalaryMin(v); }}
                      placeholder="Min"
                      className="w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                    />
                  </div>
                  <span className="text-slate-400 text-sm shrink-0">to</span>
                  <div className="flex items-center gap-2 flex-1 min-w-[130px]">
                    <span className="text-slate-500 text-sm font-semibold shrink-0">₹</span>
                    <input
                      type="number"
                      min="0"
                      value={salaryMax}
                      onChange={(e) => { const v = e.target.value; if (v === "" || Number(v) >= 0) setSalaryMax(v); }}
                      placeholder="Max"
                      className="w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-xl px-3 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                    />
                  </div>
                  <div className="flex rounded-xl border border-slate-200 overflow-hidden shrink-0 flex-wrap">
                    {(isTask ? (["Project Wise", "Hourly"] as const) : (["Monthly", "Annual", "Hourly", "Project Wise"] as const)).map((t) => (
                      <button key={t} type="button" onClick={() => setSalaryType(t)}
                        className={`px-3 py-2 text-xs font-semibold transition-all ${salaryType === t ? "bg-green-600 text-white" : "bg-white text-slate-500 hover:bg-slate-50"}`}>
                        {t === "Project Wise" ? "Fixed" : t}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Job Vacancy */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  {isTask ? "People Needed" : "Job Vacancy"} <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min={1}
                  required
                  value={jobVacancy}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === "" || Number(v) >= 1) setJobVacancy(v);
                  }}
                  placeholder="e.g. 2"
                  className="w-full max-w-[200px] text-sm text-slate-800 bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                />
                <p className="text-xs text-slate-400 mt-1.5">
                  {isTask
                    ? "Number of freelancers needed. The task closes automatically once this many are accepted."
                    : "Number of positions to fill. Job closes automatically when this many applicants are accepted."}
                </p>
              </div>

              {/* Work Mode */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">{isTask ? "Work Mode" : "Job Type"}</label>
                <div className="flex gap-2 flex-wrap">
                  {([
                    { val: "Office", icon: "🏢" },
                    { val: "Field", icon: "🚗" },
                    { val: "Hybrid", icon: "🔄" },
                  ] as { val: JobType; icon: string }[]).map(({ val, icon }) => (
                    <button key={val} type="button" onClick={() => setJobType(val)}
                      className={`flex items-center gap-2 py-2.5 px-5 rounded-xl text-sm font-semibold border transition-all ${
                        jobType === val ? "bg-indigo-600 text-white border-indigo-600" : "bg-white text-slate-600 border-slate-200 hover:border-indigo-300"
                      }`}>
                      <span>{icon}</span>{val}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration + Deadline */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">{isTask ? "Estimated Duration" : "Project Duration"}</label>
                  <select
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    className="w-full text-sm text-slate-700 bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all cursor-pointer"
                  >
                    {DURATION_OPTIONS.map((d) => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">{isTask ? "Task Deadline" : "Application Deadline"}</label>
                  <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="w-full text-sm text-slate-700 bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all cursor-pointer"
                  />
                </div>
              </div>

              {/* Employment Type + Shift — job only */}
              {!isTask && (
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Employment Type</label>
                    <div className="grid grid-cols-2 gap-2">
                      {(["Full Time", "Part Time", "Contract", "Internship"] as const).map((opt) => (
                        <button key={opt} type="button" onClick={() => setEmploymentType(opt)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                            employmentType === opt ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-200 hover:border-blue-300"
                          }`}>
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Work Shift</label>
                    <div className="grid grid-cols-2 gap-2">
                      {([
                        { val: "Day", label: "☀️ Day" },
                        { val: "Night", label: "🌙 Night" },
                        { val: "Rotational", label: "🔁 Rotating" },
                        { val: "Flexible", label: "🕐 Flexible" },
                      ] as { val: ShiftType; label: string }[]).map(({ val, label }) => (
                        <button key={val} type="button" onClick={() => setShift(val)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                            shift === val ? "bg-amber-500 text-white border-amber-500" : "bg-white text-slate-600 border-slate-200 hover:border-amber-300"
                          }`}>
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── 3. Candidate Requirements ── */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">3</div>
              <h2 className="font-bold text-slate-800 text-sm">{isTask ? "Task Requirements" : "Candidate Requirements"}</h2>
            </div>
            <div className="px-6 py-5 space-y-5">

              {/* Experience */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Experience Required</label>
                <div className="flex flex-wrap gap-2">
                  {EXPERIENCE_OPTIONS.map((opt) => (
                    <button key={opt} type="button" onClick={() => setExperience(opt)}
                      className={`py-2 px-3.5 rounded-xl text-xs font-semibold border transition-all ${
                        experience === opt ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                      }`}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Education + Gender — job only */}
              {!isTask && (
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1.5">Education</label>
                    <select
                      value={education}
                      onChange={(e) => setEducation(e.target.value)}
                      className="w-full text-sm text-slate-700 bg-white border border-slate-200 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all cursor-pointer"
                    >
                      {EDUCATION_OPTIONS.map((e) => <option key={e}>{e}</option>)}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Gender Preference</label>
                    <div className="flex gap-2">
                      {(["Any", "Male", "Female"] as const).map((opt) => (
                        <button key={opt} type="button" onClick={() => setGender(opt)}
                          className={`flex-1 py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                            gender === opt ? "bg-purple-600 text-white border-purple-600" : "bg-white text-slate-600 border-slate-200 hover:border-purple-300"
                          }`}>
                          {opt === "Male" ? "♂ Male" : opt === "Female" ? "♀ Female" : "⚥ Any"}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Skills */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Required Skills</label>
                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3 p-3 bg-slate-50 rounded-xl border border-slate-100 min-h-[44px]">
                    {skills.map((skill) => (
                      <span key={skill} className="inline-flex items-center gap-1.5 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1.5 rounded-lg border border-green-200">
                        {skill}
                        <button type="button" onClick={() => toggleSkill(skill)} className="text-green-600 hover:text-green-800 transition-colors">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {SUGGESTED_SKILLS.filter((s) => !skills.includes(s)).map((skill) => (
                    <button key={skill} type="button" onClick={() => toggleSkill(skill)}
                      className="text-xs font-medium text-slate-600 bg-white border border-slate-200 hover:border-green-400 hover:text-green-700 hover:bg-green-50 px-2.5 py-1 rounded-lg transition-all">
                      + {skill}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustomSkill(); } }}
                    placeholder="Add a custom skill..."
                    className="flex-1 text-sm text-slate-800 bg-white border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                  />
                  <button type="button" onClick={addCustomSkill}
                    className="text-sm font-semibold text-white bg-slate-700 hover:bg-slate-800 px-4 py-2 rounded-xl transition-colors">
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ── 4. Responsibilities ── */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">4</div>
              <h2 className="font-bold text-slate-800 text-sm">{isTask ? "Task Details & Deliverables" : "Responsibilities"}</h2>
            </div>
            <div className="px-6 py-5">
              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                {isTask ? "Detailed Requirements" : "Responsibilities"}
              </label>
              <RichTextEditor
                value={responsibilities}
                onChange={setResponsibilities}
                placeholder={isTask
                  ? "• Build a responsive landing page from the provided design&#10;• Ensure mobile support across common breakpoints&#10;• Hand over clean, documented source code"
                  : "• Develop and maintain React-based web applications&#10;• Collaborate with designers to implement UI/UX&#10;• Write clean, scalable, and documented code&#10;• Participate in code reviews and agile ceremonies"}
              />
              <p className="text-xs text-slate-400 mt-1.5 flex items-center justify-between">
                <span>Use the toolbar to format text with bold, lists, and headings</span>
                <span>{responsibilities.replace(/<[^>]*>/g, "").length} chars</span>
              </p>

              {isTask && (
                <div className="mt-5 pt-5 border-t border-slate-100">
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Deliverables</label>
                  <p className="text-xs text-slate-400 mb-3">What should the freelancer hand over when the task is done?</p>
                  {deliverables.length > 0 && (
                    <div className="flex flex-wrap gap-2 mb-3 p-3 bg-slate-50 rounded-xl border border-slate-100 min-h-[44px]">
                      {deliverables.map((d) => (
                        <span key={d} className="inline-flex items-center gap-1.5 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1.5 rounded-lg border border-green-200">
                          ✓ {d}
                          <button type="button" onClick={() => removeDeliverable(d)} className="text-green-600 hover:text-green-800 transition-colors">
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={customDeliverable}
                      onChange={(e) => setCustomDeliverable(e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addDeliverable(); } }}
                      placeholder="e.g. Responsive landing page, Source code, Deployment-ready build"
                      className="flex-1 text-sm text-slate-800 bg-white border border-slate-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                    />
                    <button type="button" onClick={addDeliverable}
                      className="text-sm font-semibold text-white bg-slate-700 hover:bg-slate-800 px-4 py-2 rounded-xl transition-colors">
                      Add
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* ── 5. About Company ── */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">5</div>
              <h2 className="font-bold text-slate-800 text-sm">About Company</h2>
            </div>
            <div className="px-6 py-5 space-y-4">

              {/* Auto-fill notice */}
              <div className="flex items-center gap-3 p-3.5 bg-blue-50 border border-blue-100 rounded-xl">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-extrabold text-sm shadow shrink-0">
                  {company.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-blue-800">{company.name}</p>
                  <p className="text-[11px] text-blue-500 mt-0.5">Auto-filled from your company profile</p>
                </div>
                <Link href="/employer/profile" className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors shrink-0">
                  Edit →
                </Link>
              </div>

              {/* Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Company Name</label>
                <input
                  type="text"
                  readOnly
                  value={company.name}
                  className="w-full text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none cursor-default"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Address</label>
                <textarea
                  readOnly
                  value={company.location}
                  rows={2}
                  className="w-full text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none resize-none cursor-default leading-relaxed"
                />
              </div>

              {/* Posted By */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1">Posted By</label>
                <input
                  type="text"
                  readOnly
                  value={company.name}
                  className="w-full text-sm text-slate-800 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 outline-none cursor-default"
                />
              </div>
            </div>
          </div>

          {/* ── 6. FAQ ── */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">6</div>
                <h2 className="font-bold text-slate-800 text-sm">FAQ</h2>
              </div>
              <p className="text-xs text-slate-400">Candidates often ask these questions</p>
            </div>
            <div className="px-6 py-5 space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
                  {/* Question */}
                  <div className="flex items-start gap-3 px-4 py-3 bg-slate-50/70">
                    <span className="w-6 h-6 bg-green-100 text-green-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      Q{i + 1}
                    </span>
                    <input
                      type="text"
                      value={faq.q}
                      onChange={(e) => updateFAQ(i, "q", e.target.value)}
                      placeholder="e.g. Is this a work-from-home position?"
                      className="flex-1 text-sm text-slate-800 bg-transparent outline-none placeholder-slate-400"
                    />
                    {faqs.length > 1 && (
                      <button type="button" onClick={() => removeFAQ(i)}
                        className="text-slate-300 hover:text-red-400 transition-colors shrink-0">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    )}
                  </div>
                  {/* Answer */}
                  <div className="flex items-start gap-3 px-4 py-3 border-t border-slate-100">
                    <span className="w-6 h-6 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5">
                      A
                    </span>
                    <textarea
                      value={faq.a}
                      onChange={(e) => updateFAQ(i, "a", e.target.value)}
                      placeholder="Type your answer here..."
                      rows={2}
                      className="flex-1 text-sm text-slate-700 bg-transparent outline-none placeholder-slate-400 resize-none leading-relaxed"
                    />
                  </div>
                </div>
              ))}

              <button
                type="button"
                onClick={addFAQ}
                className="w-full py-3 border-2 border-dashed border-slate-200 rounded-xl text-sm font-semibold text-slate-400 hover:border-green-400 hover:text-green-600 transition-all flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                Add Another FAQ
              </button>
            </div>
          </div>

          {isEdit && (
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
                <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">7</div>
                <h2 className="font-bold text-slate-800 text-sm">{isTask ? "Task Status" : "Job Opening Status"}</h2>
              </div>
              <div className="px-6 py-5">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Opening Status</label>
                <div className="flex gap-2 flex-wrap">
                  {(["Active", "Closed"] as JobStatus[]).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setJobStatus(s)}
                      className={`py-2.5 px-5 rounded-xl text-sm font-semibold border transition-all ${
                        jobStatus === s
                          ? s === "Active" ? "bg-green-600 text-white border-green-600"
                            : "bg-slate-700 text-white border-slate-700"
                          : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <p className="text-xs text-slate-400 mt-2">
                  {isTask
                    ? "Active tasks appear on the public listings. Closed tasks are hidden from freelancers."
                    : "Active jobs appear on the public job list. Closed jobs are hidden from seekers."}
                </p>
              </div>
            </div>
          )}

          {/* Submit row */}
          {submitError && (
            <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{submitError}</p>
          )}
          <div className="flex gap-3 justify-end pb-8">
            <Link href={isEdit ? "/employer/jobs" : "/employer"}
              className="text-sm font-semibold text-slate-600 border border-slate-200 px-6 py-3 rounded-xl hover:bg-slate-50 transition-colors">
              Cancel
            </Link>
            <button type="submit" disabled={submitting}
              className="text-sm font-bold bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white px-8 py-3 rounded-xl transition-colors shadow-sm flex items-center gap-2">
              {submitting ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                  </svg>
                  {isEdit ? "Saving…" : "Publishing…"}
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                  {isEdit ? "Save Changes" : (isTask ? "Publish Task" : "Publish Job")}
                </>
              )}
            </button>
          </div>
        </form>

        {/* ════════════════ SIDEBAR ════════════════ */}
        <div className="sticky top-24 space-y-4">

          {/* Live Preview */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-100 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <h3 className="text-sm font-bold text-slate-700">Live Preview</h3>
            </div>
            <div className="p-4">
              <div className="border border-dashed border-slate-200 rounded-xl p-4 space-y-3">
                {/* Company */}
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-extrabold text-xs shrink-0">
                    {company.initials}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-700">{company.name}</p>
                    <p className="text-[10px] text-slate-400">{area || "Location not set"}</p>
                  </div>
                </div>

                {/* Posting type */}
                <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${isTask ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"}`}>
                  {isTask ? "TASK" : "JOB"}
                </span>

                {/* Title */}
                <p className={`font-bold text-sm leading-snug ${title ? "text-slate-900" : "text-slate-300 italic"}`}>
                  {title || (isTask ? "Your task title here" : "Your job title here")}
                </p>

                {/* Category + Dept + Role */}
                {(category || department || jobRole) && (
                  <p className="text-xs text-slate-500">{[category, department, jobRole].filter(Boolean).join(" · ")}</p>
                )}

                {/* Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {!isTask && <span className="text-[10px] font-bold bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">{employmentType}</span>}
                  <span className="text-[10px] font-bold bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-full">{jobType}</span>
                  {!isTask && <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">{shift} Shift</span>}
                  <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{experience}</span>
                  {isTask && deadline && (
                    <span className="text-[10px] font-bold bg-red-50 text-red-600 px-2 py-0.5 rounded-full">
                      Due {new Date(deadline).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
                    </span>
                  )}
                </div>

                {/* Salary */}
                {salaryMin && (
                  <p className="text-sm font-extrabold text-green-600">
                    ₹{Number(salaryMin).toLocaleString("en-IN")}
                    {salaryMax ? ` – ₹${Number(salaryMax).toLocaleString("en-IN")}` : "+"}
                    <span className="text-xs font-semibold text-slate-400 ml-1">
                      /{salaryType === "Monthly" ? "mo" : salaryType === "Annual" ? "yr" : salaryType === "Project Wise" ? "project" : "hr"}
                    </span>
                  </p>
                )}

                {/* Skills */}
                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-1">
                    {skills.slice(0, 4).map((s) => (
                      <span key={s} className="text-[10px] font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg">{s}</span>
                    ))}
                    {skills.length > 4 && <span className="text-[10px] text-slate-400">+{skills.length - 4} more</span>}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Completion tracker */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-bold text-slate-700">Completion</p>
              <span className="text-xs font-extrabold text-green-600">{pct}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
              <div className="h-full bg-green-500 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
            <div className="space-y-2">
              {checks.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 transition-all ${item.done ? "bg-green-500" : "bg-slate-100 border border-slate-200"}`}>
                    {item.done && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className={`text-xs transition-colors ${item.done ? "text-green-700 font-medium" : "text-slate-400"}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Tips */}
          <div className="bg-amber-50 rounded-2xl border border-amber-200 p-4">
            <p className="text-xs font-bold text-amber-800 mb-2">💡 Tips for better results</p>
            <ul className="space-y-1.5">
              {[
                "Be specific about the job role",
                "Set a realistic salary range",
                "List clear responsibilities",
                "Add FAQs candidates often ask",
                "Mention shift & gender openly",
              ].map((tip) => (
                <li key={tip} className="text-xs text-amber-700 flex items-start gap-1.5">
                  <span className="text-amber-500 mt-0.5 shrink-0">→</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
