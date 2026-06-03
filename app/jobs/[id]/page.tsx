"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

type JobType = "Hourly" | "Weekly" | "Monthly" | "Fixed";
type WorkMode = "Remote" | "On-site" | "Hybrid";
type ExperienceLevel = "Entry" | "Mid" | "Senior" | "Expert";

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  fullDescription: string;
  responsibilities: string[];
  requirements: string[];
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
  applicants: number;
  deadline: string;
  perks: string[];
}

const JOBS: Job[] = [
  {
    id: 1,
    title: "Senior React Developer for E-commerce Platform",
    company: "TechNova Solutions",
    location: "Mumbai",
    description: "Looking for an experienced React developer to build a high-performance e-commerce frontend.",
    fullDescription: "We are TechNova Solutions, a leading e-commerce technology company based in Mumbai. We are looking for an experienced Senior React Developer to join our growing team and help us build a next-generation e-commerce platform that will serve millions of customers across India.\n\nYou will be the primary architect for our frontend codebase, collaborating closely with our design and backend teams. The ideal candidate is someone who is passionate about performance, clean code, and exceptional user experiences.",
    responsibilities: [
      "Architect and build high-performance React components for our e-commerce frontend",
      "Work with Next.js, TypeScript, and our internal design system",
      "Implement state management using Redux Toolkit",
      "Optimize for performance — Core Web Vitals, code splitting, lazy loading",
      "Collaborate with UI/UX designers to implement pixel-perfect designs",
      "Write unit and integration tests using Jest and React Testing Library",
      "Participate in code reviews and mentor junior developers",
    ],
    requirements: [
      "5+ years of experience with React.js",
      "Strong proficiency in TypeScript",
      "Experience with Next.js (App Router preferred)",
      "Knowledge of state management (Redux, Zustand, or Context API)",
      "Familiarity with REST APIs and GraphQL",
      "Experience with Tailwind CSS or similar utility-first frameworks",
      "Good understanding of web performance optimization",
    ],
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
    applicants: 24,
    deadline: "June 15, 2026",
    perks: ["Flexible hours", "Equity options", "Health insurance", "Learning budget"],
  },
  {
    id: 2,
    title: "Full Stack Developer — MERN Stack",
    company: "StartupHub India",
    location: "Bangalore",
    description: "We need a full-stack developer to build a SaaS dashboard from scratch.",
    fullDescription: "StartupHub India is a fast-growing startup ecosystem platform connecting founders, investors, and mentors. We are looking for a talented Full Stack Developer to build our next-generation SaaS dashboard from scratch.\n\nThis is a greenfield project — you'll have a lot of ownership and freedom to make architectural decisions. You'll work directly with the CTO and product team.",
    responsibilities: [
      "Design and implement RESTful APIs using Node.js and Express",
      "Build React frontend components for our SaaS dashboard",
      "Work with MongoDB for data modeling and queries",
      "Deploy and manage applications on AWS (EC2, S3, Lambda)",
      "Implement authentication and authorization (JWT, OAuth)",
      "Write comprehensive API documentation",
    ],
    requirements: [
      "3+ years experience with MERN stack",
      "Strong knowledge of MongoDB schema design",
      "Experience with AWS services (EC2, S3, RDS)",
      "Familiarity with Docker and CI/CD pipelines",
      "Good understanding of REST API design principles",
    ],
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
    applicants: 18,
    deadline: "June 20, 2026",
    perks: ["Remote-friendly", "Stock options", "Team retreats"],
  },
  {
    id: 3,
    title: "WordPress Developer for Business Website",
    company: "Creative Works",
    location: "Delhi",
    description: "Need a WordPress developer to build a modern business website.",
    fullDescription: "Creative Works is a design and branding agency in Delhi serving mid-size businesses. We need a skilled WordPress developer to build a modern, fast, and professional business website for one of our clients — a leading manufacturing company.",
    responsibilities: [
      "Develop a custom WordPress theme from scratch",
      "Integrate WooCommerce for product catalog",
      "Implement on-page SEO best practices",
      "Ensure mobile responsiveness across all devices",
      "Set up contact forms, newsletter integration, and analytics",
      "Deliver within 4 weeks with full documentation",
    ],
    requirements: [
      "2+ years WordPress development experience",
      "Proficiency in PHP, HTML, CSS, JavaScript",
      "Experience with WooCommerce",
      "Knowledge of SEO optimization",
      "Ability to deliver on tight deadlines",
    ],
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
    applicants: 9,
    deadline: "May 30, 2026",
    perks: ["Office in central Delhi", "Daily meals provided"],
  },
  {
    id: 4,
    title: "Python Backend Developer — Django REST API",
    company: "DataStream Labs",
    location: "Hyderabad",
    description: "Building a REST API for a fintech application.",
    fullDescription: "DataStream Labs is a fintech startup building the next generation of financial data infrastructure in India. We are looking for a Python Backend Developer to design and build a secure, scalable REST API for our core financial data processing platform.",
    responsibilities: [
      "Design and implement REST APIs using Django REST Framework",
      "Work with PostgreSQL for complex financial data models",
      "Implement security best practices for financial data handling",
      "Optimize database queries for high-throughput scenarios",
      "Write comprehensive test suites (unit, integration, load tests)",
      "Containerize services using Docker and deploy on AWS",
    ],
    requirements: [
      "5+ years Python development experience",
      "Deep expertise in Django and Django REST Framework",
      "Strong PostgreSQL knowledge including query optimization",
      "Experience with fintech or financial data systems preferred",
      "Security-first mindset and OWASP awareness",
      "Experience with Docker and Kubernetes",
    ],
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
    applicants: 41,
    deadline: "June 30, 2026",
    perks: ["Fully remote", "Competitive equity", "Annual bonus", "Health & wellness allowance"],
  },
];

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
        <svg key={i} className={`w-4 h-4 ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ApplyModal({ job, onClose }: { job: Job; onClose: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [coverLetter, setCoverLetter] = useState("");
  const [rate, setRate] = useState(String(job.budget));
  const [availability, setAvailability] = useState("Immediately");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStep(3);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-5 text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-green-200 text-xs font-medium mb-1">Applying to</p>
              <h2 className="font-bold text-base leading-snug">{job.title}</h2>
              <p className="text-green-100 text-sm mt-0.5">{job.company}</p>
            </div>
            <button onClick={onClose} className="text-green-200 hover:text-white transition-colors mt-0.5">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          {/* Step indicator */}
          {step < 3 && (
            <div className="flex items-center gap-2 mt-4">
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step >= s ? "bg-white text-green-700" : "bg-white/20 text-white"}`}>
                    {step > s ? "✓" : s}
                  </div>
                  <span className={`text-xs ${step >= s ? "text-white" : "text-green-300"}`}>
                    {s === 1 ? "Your Proposal" : "Rate & Availability"}
                  </span>
                  {s < 2 && <div className="w-8 h-0.5 bg-white/30" />}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Body */}
        <div className="p-6">
          {step === 3 ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Application Submitted!</h3>
              <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                Your proposal has been sent to <span className="font-medium text-gray-700">{job.company}</span>. They typically respond within 24–48 hours.
              </p>
              <div className="bg-green-50 border border-green-100 rounded-2xl p-4 text-left mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-4 h-4 text-green-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-sm font-semibold text-green-800">What happens next?</span>
                </div>
                <ul className="space-y-1 text-xs text-green-700">
                  <li>• The employer reviews your proposal</li>
                  <li>• You may be invited for a chat or interview</li>
                  <li>• If selected, a contract is created and escrow funded</li>
                </ul>
              </div>
              <div className="flex gap-3">
                <button onClick={onClose} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
                  Close
                </button>
                <Link href="/dashboard/proposals" className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold text-center hover:bg-green-700 transition">
                  View My Proposals
                </Link>
              </div>
            </div>
          ) : step === 1 ? (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Cover Letter <span className="text-gray-400 font-normal">(required)</span>
                </label>
                <textarea
                  rows={6}
                  required
                  value={coverLetter}
                  onChange={(e) => setCoverLetter(e.target.value)}
                  placeholder="Introduce yourself and explain why you're a great fit for this role. Mention relevant experience and what you can bring to the project..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                />
                <p className="text-xs text-gray-400 mt-1.5">{coverLetter.length}/1000 characters</p>
              </div>
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all"
              >
                Continue →
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Your Rate (₹/{job.budgetType === "Fixed" ? "project" : job.budgetType.toLowerCase()})
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold text-sm">₹</span>
                  <input
                    type="number"
                    required
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                    className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>
                <p className="text-xs text-gray-400 mt-1.5">Client's budget: ₹{job.budget.toLocaleString()}/{job.budgetType === "Fixed" ? "project" : job.budgetType.toLowerCase()}</p>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Availability</label>
                <div className="grid grid-cols-3 gap-2">
                  {["Immediately", "1 week", "2 weeks"].map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAvailability(opt)}
                      className={`py-2.5 rounded-xl border text-xs font-semibold transition ${
                        availability === opt
                          ? "border-green-500 bg-green-50 text-green-700"
                          : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-600 flex items-start gap-2">
                <svg className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Your profile and portfolio will be shared with the employer along with this proposal.</span>
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
                  ← Back
                </button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all">
                  Submit Application
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function JobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [showApply, setShowApply] = useState(false);
  const [saved, setSaved] = useState(false);
  const [userRole, setUserRole] = useState<"seeker" | "employer" | null>(null);

  useEffect(() => {
    fetch("/api/v1/auth/me", { credentials: "include", cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.success && data.user?.role) setUserRole(data.user.role);
        else setUserRole(null);
      })
      .catch(() => setUserRole(null));
  }, []);

  const canApply = userRole !== "employer";
  const job = JOBS.find((j) => j.id === Number(id));

  if (!job) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Job Not Found</h1>
          <p className="text-gray-500 mb-6">This job listing may have been removed or expired.</p>
          <Link href="/jobs" className="bg-green-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-green-700 transition-colors">
            Browse All Jobs
          </Link>
        </div>
      </div>
    );
  }

  const relatedJobs = JOBS.filter((j) => j.id !== job.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-24 lg:pb-0">
      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
                <span className="text-white font-extrabold text-sm">W</span>
              </div>
              <span className="text-xl font-extrabold text-gray-900">Wink<span className="text-green-600">GetJob</span></span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/jobs" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Find Work</Link>
              <Link href="/hire-talent" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Hire Talent</Link>
            </nav>
            <div className="flex items-center gap-2 sm:gap-3">
              <Link href="/login" className="hidden sm:block text-sm font-medium text-gray-700 hover:text-green-600 transition-colors px-3 py-2">Sign In</Link>
              <Link href="/register" className="text-sm font-semibold bg-green-600 text-white px-4 sm:px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors whitespace-nowrap">
                <span className="hidden sm:inline">Post a Job</span>
                <span className="sm:hidden">Post Job</span>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <nav className="flex items-center gap-2 text-sm text-gray-400">
            <Link href="/" className="hover:text-green-600 transition-colors">Home</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <Link href="/jobs" className="hover:text-green-600 transition-colors">Find Work</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-gray-700 font-medium truncate max-w-xs">{job.title}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              {job.isFeatured && (
                <span className="inline-block text-xs font-semibold text-green-700 bg-green-50 px-2.5 py-1 rounded-full border border-green-200 mb-4">
                  ✦ Featured
                </span>
              )}
              <div className="flex gap-4">
                <div className={`w-14 h-14 rounded-2xl ${job.avatarColor} flex items-center justify-center text-white font-bold text-base shrink-0`}>
                  {job.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <h1 className="text-xl font-extrabold text-gray-900 leading-snug">{job.title}</h1>
                  <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                    <span className="text-gray-600 font-medium text-sm">{job.company}</span>
                    {job.isVerified && (
                      <span className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium">
                        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Verified Employer
                      </span>
                    )}
                    <span className="text-xs text-gray-400 flex items-center gap-1">
                      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {job.location}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 mt-3 flex-wrap">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${JOB_TYPE_COLORS[job.budgetType]}`}>{job.budgetType}</span>
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${WORK_MODE_COLORS[job.workMode]}`}>{job.workMode}</span>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-gray-100 text-gray-600">{job.experience} Level</span>
                    <div className="flex items-center gap-1 ml-1">
                      <StarRating rating={job.rating} />
                      <span className="text-xs text-gray-500 font-medium">{job.rating}</span>
                      <span className="text-xs text-gray-400">({job.reviewCount} reviews)</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-50">
                <div>
                  <p className="text-xs text-gray-400 mb-1">Budget</p>
                  <p className="text-base font-extrabold text-gray-900">₹{job.budget.toLocaleString()}<span className="text-sm font-normal text-gray-400">/{job.budgetType === "Fixed" ? "project" : job.budgetType.toLowerCase()}</span></p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Duration</p>
                  <p className="text-base font-bold text-gray-900">{job.duration}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Applicants</p>
                  <p className="text-base font-bold text-gray-900">{job.applicants} applied</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 mb-1">Posted</p>
                  <p className="text-base font-bold text-gray-900">{job.postedAt}</p>
                </div>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">About This Job</h2>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{job.fullDescription}</p>
            </div>

            {/* Responsibilities */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">Responsibilities</h2>
              <ul className="space-y-2.5">
                {job.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                    <svg className="w-4 h-4 text-green-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                    </svg>
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            {/* Requirements */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">Requirements</h2>
              <ul className="space-y-2.5">
                {job.requirements.map((r, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full shrink-0 mt-2" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span key={skill} className="bg-green-50 text-green-700 border border-green-200 text-sm font-medium px-3 py-1.5 rounded-xl">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Perks */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">Perks & Benefits</h2>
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

            {/* Related Jobs */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">Similar Jobs</h2>
              <div className="space-y-3">
                {relatedJobs.map((rj) => (
                  <Link
                    key={rj.id}
                    href={`/jobs/${rj.id}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group"
                  >
                    <div className={`w-10 h-10 rounded-xl ${rj.avatarColor} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                      {rj.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 group-hover:text-green-700 transition-colors truncate">{rj.title}</p>
                      <p className="text-xs text-gray-400">{rj.company} · ₹{rj.budget.toLocaleString()}/{rj.budgetType === "Fixed" ? "project" : rj.budgetType.toLowerCase()}</p>
                    </div>
                    <svg className="w-4 h-4 text-gray-300 group-hover:text-green-500 transition-colors shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Apply CTA */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-20">
              <div className="text-center mb-5">
                <p className="text-2xl font-extrabold text-gray-900">
                  ₹{job.budget.toLocaleString()}
                  <span className="text-base font-normal text-gray-400">/{job.budgetType === "Fixed" ? "project" : job.budgetType.toLowerCase()}</span>
                </p>
                <p className="text-sm text-gray-400 mt-1">Application deadline: {job.deadline}</p>
              </div>

              {canApply ? (
                <button
                  onClick={() => setShowApply(true)}
                  className="w-full py-3.5 rounded-xl bg-green-600 text-white text-sm font-bold hover:bg-green-700 active:scale-[0.99] transition-all shadow-md shadow-green-200 mb-3"
                >
                  Apply Now
                </button>
              ) : (
                <div className="mb-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-center">
                  <p className="text-sm font-medium text-amber-900">Employer accounts cannot apply to jobs.</p>
                  <Link href="/employer/post-job" className="mt-2 inline-block text-sm font-semibold text-green-700 hover:text-green-800">
                    Post a Job instead →
                  </Link>
                </div>
              )}

              <button
                onClick={() => setSaved((v) => !v)}
                className={`w-full py-3 rounded-xl border text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                  saved ? "border-green-300 bg-green-50 text-green-700" : "border-gray-200 text-gray-700 hover:bg-gray-50"
                }`}
              >
                <svg className="w-4 h-4" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                {saved ? "Saved" : "Save Job"}
              </button>

              <div className="mt-4 pt-4 border-t border-gray-50 space-y-2.5">
                {[
                  { icon: "📍", label: "Location", value: job.location },
                  { icon: "⏱", label: "Duration", value: job.duration },
                  { icon: "👥", label: "Applicants", value: `${job.applicants} applied` },
                  { icon: "📅", label: "Deadline", value: job.deadline },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-sm">
                    <span className="text-gray-400 flex items-center gap-1.5">
                      <span>{item.icon}</span> {item.label}
                    </span>
                    <span className="font-medium text-gray-700">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Employer Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 text-sm mb-4">About the Employer</h3>
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl ${job.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                  {job.initials}
                </div>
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
              <Link href={`/employers/${job.id}`} className="w-full py-2.5 rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                View Employer Profile
              </Link>
            </div>

            {/* Share */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-3">Share This Job</h3>
              <div className="flex gap-2">
                {["WhatsApp", "LinkedIn", "Copy Link"].map((s) => (
                  <button key={s} className="flex-1 py-2 rounded-xl border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky apply bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-white border-t border-gray-100 shadow-xl px-4 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-400 truncate">Deadline: {job.deadline}</p>
          <p className="text-base font-extrabold text-gray-900">
            ₹{job.budget.toLocaleString()}
            <span className="text-sm font-normal text-gray-400">/{job.budgetType === "Fixed" ? "project" : job.budgetType.toLowerCase()}</span>
          </p>
        </div>
        <button
          onClick={() => setSaved((v) => !v)}
          className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-all ${saved ? "border-green-300 bg-green-50 text-green-700" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
        >
          <svg className="w-5 h-5" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
        {canApply ? (
          <button
            onClick={() => setShowApply(true)}
            className="bg-green-600 text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-green-700 active:scale-[0.99] transition-all shrink-0 shadow-md shadow-green-200"
          >
            Apply Now
          </button>
        ) : (
          <Link
            href="/employer/post-job"
            className="bg-gray-800 text-white text-sm font-bold px-5 py-2.5 rounded-xl hover:bg-gray-900 active:scale-[0.99] transition-all shrink-0"
          >
            Post a Job
          </Link>
        )}
      </div>

      {canApply && showApply && <ApplyModal job={job} onClose={() => setShowApply(false)} />}
    </div>
  );
}
