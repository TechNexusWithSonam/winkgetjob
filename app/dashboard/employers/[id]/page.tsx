"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

interface EmployerReview {
  freelancer: string;
  initials: string;
  rating: number;
  comment: string;
  project: string;
  date: string;
}

interface EmployerProfile {
  id: number;
  name: string;
  initials: string;
  avatarBg: string;
  tagline: string;
  location: string;
  memberSince: string;
  website?: string;
  industry: string;
  companySize: string;
  totalSpent: string;
  totalJobs: number;
  activeJobs: number;
  avgRating: number;
  totalReviews: number;
  hireRate: string;
  about: string;
  skills: string[];
  reviews: EmployerReview[];
}

const EMPLOYER_PROFILES: EmployerProfile[] = [
  {
    id: 1,
    name: "TechVentures Pvt. Ltd.",
    initials: "TV",
    avatarBg: "bg-blue-100 text-blue-700",
    tagline: "Building the future of e-commerce technology",
    location: "Mumbai, India",
    memberSince: "Jan 2024",
    website: "techventures.in",
    industry: "E-Commerce & Retail Tech",
    companySize: "11–50 employees",
    totalSpent: "₹3,20,000",
    totalJobs: 18,
    activeJobs: 3,
    avgRating: 4.8,
    totalReviews: 31,
    hireRate: "89%",
    about:
      "TechVentures Pvt. Ltd. is a Mumbai-based product company focused on building scalable e-commerce and retail technology solutions. We work with talented freelancers to build dashboards, APIs, and mobile apps that power our platform.",
    skills: ["React", "Node.js", "TypeScript", "AWS", "PostgreSQL", "REST APIs"],
    reviews: [
      {
        freelancer: "Priya Sharma",
        initials: "PS",
        rating: 5,
        comment: "Excellent client! Clear requirements, prompt payments, and very professional communication throughout the project.",
        project: "React Admin Dashboard",
        date: "Mar 2026",
      },
      {
        freelancer: "Rahul Verma",
        initials: "RV",
        rating: 5,
        comment: "Great experience working with TechVentures. They know exactly what they want and respect the freelancer's time.",
        project: "API Integration Module",
        date: "Feb 2026",
      },
      {
        freelancer: "Ankit Joshi",
        initials: "AJ",
        rating: 4,
        comment: "Good client overall. Milestones were well-defined. Minor scope changes mid-project but handled professionally.",
        project: "Mobile App Backend",
        date: "Jan 2026",
      },
    ],
  },
  {
    id: 2,
    name: "StartupLab India",
    initials: "SL",
    avatarBg: "bg-purple-100 text-purple-700",
    tagline: "Empowering startups with cutting-edge tech",
    location: "Bangalore, India",
    memberSince: "Mar 2024",
    website: "startuplabindia.com",
    industry: "SaaS & Startup Ecosystem",
    companySize: "2–10 employees",
    totalSpent: "₹1,85,000",
    totalJobs: 11,
    activeJobs: 2,
    avgRating: 4.5,
    totalReviews: 14,
    hireRate: "76%",
    about:
      "StartupLab India is an early-stage startup studio based in Bangalore. We build and launch tech products for founders and partner with skilled freelancers to move fast without compromising quality.",
    skills: ["Node.js", "React Native", "MongoDB", "Firebase", "WebSockets"],
    reviews: [
      {
        freelancer: "Sneha Patel",
        initials: "SP",
        rating: 5,
        comment: "Very collaborative team. They gave me creative freedom and were always available for quick syncs.",
        project: "Mobile App REST API",
        date: "Apr 2026",
      },
      {
        freelancer: "Dev Malhotra",
        initials: "DM",
        rating: 4,
        comment: "Solid client. Requirements changed a couple of times but they were transparent about it.",
        project: "Auth & Notification Service",
        date: "Feb 2026",
      },
    ],
  },
  {
    id: 3,
    name: "CloudSoft Solutions",
    initials: "CS",
    avatarBg: "bg-cyan-100 text-cyan-700",
    tagline: "Enterprise SaaS for modern businesses",
    location: "Pune, India",
    memberSince: "Sep 2023",
    website: "cloudsoftsolutions.io",
    industry: "B2B SaaS",
    companySize: "51–200 employees",
    totalSpent: "₹7,40,000",
    totalJobs: 34,
    activeJobs: 5,
    avgRating: 4.7,
    totalReviews: 22,
    hireRate: "92%",
    about:
      "CloudSoft Solutions builds enterprise-grade SaaS products for HR, finance, and operations teams. We regularly engage top freelance designers and developers to help us ship faster.",
    skills: ["Figma", "UX Research", "Design Systems", "React", "Accessibility"],
    reviews: [
      {
        freelancer: "Meera Nair",
        initials: "MN",
        rating: 5,
        comment: "One of the best clients I've worked with. Detailed briefs, timely feedback, and fair pay.",
        project: "SaaS Platform Redesign",
        date: "Apr 2026",
      },
      {
        freelancer: "Karan Singh",
        initials: "KS",
        rating: 5,
        comment: "Professional, organized, and genuinely invested in quality. Would love to work with them again.",
        project: "Design System Creation",
        date: "Jan 2026",
      },
    ],
  },
  {
    id: 4,
    name: "Arun Mehta",
    initials: "AM",
    avatarBg: "bg-green-100 text-green-700",
    tagline: "Entrepreneur & content creator",
    location: "Delhi, India",
    memberSince: "Dec 2025",
    industry: "Personal Brand",
    companySize: "Individual",
    totalSpent: "₹12,000",
    totalJobs: 1,
    activeJobs: 0,
    avgRating: 5.0,
    totalReviews: 3,
    hireRate: "100%",
    about:
      "I'm an entrepreneur and content creator looking to build a strong online presence. I hired a freelancer to build my portfolio website and had a great experience.",
    skills: ["Next.js", "SEO", "Content Strategy"],
    reviews: [
      {
        freelancer: "Vikram Das",
        initials: "VD",
        rating: 5,
        comment: "Arun was a pleasure to work with. Very clear about what he wanted and paid on time.",
        project: "Portfolio Website",
        date: "Mar 2026",
      },
    ],
  },
  {
    id: 5,
    name: "FinAnalytics Co.",
    initials: "FA",
    avatarBg: "bg-orange-100 text-orange-700",
    tagline: "Data-driven financial intelligence",
    location: "Chennai, India",
    memberSince: "Jul 2022",
    website: "finanalytics.co",
    industry: "FinTech & Data Analytics",
    companySize: "11–50 employees",
    totalSpent: "₹12,50,000",
    totalJobs: 62,
    activeJobs: 4,
    avgRating: 4.9,
    totalReviews: 58,
    hireRate: "95%",
    about:
      "FinAnalytics Co. provides financial data analytics and reporting tools for investment firms and banks. We work with expert freelancers in Python, data engineering, and visualization.",
    skills: ["Python", "Pandas", "Streamlit", "PostgreSQL", "Plotly", "Machine Learning"],
    reviews: [
      {
        freelancer: "Nisha Gupta",
        initials: "NG",
        rating: 5,
        comment: "Exceptional client. Very technical, knows what they want, and provides excellent feedback.",
        project: "Analytics Dashboard",
        date: "Feb 2026",
      },
      {
        freelancer: "Arjun Reddy",
        initials: "AR",
        rating: 5,
        comment: "Best client experience I've had. Detailed specs, fast approvals, and generous with bonuses.",
        project: "Data Pipeline Automation",
        date: "Dec 2025",
      },
    ],
  },
  {
    id: 6,
    name: "AppWorks Studio",
    initials: "AW",
    avatarBg: "bg-rose-100 text-rose-700",
    tagline: "Mobile-first product studio",
    location: "Jaipur, India",
    memberSince: "Aug 2024",
    website: "appworksstudio.com",
    industry: "Mobile App Development",
    companySize: "2–10 employees",
    totalSpent: "₹95,000",
    totalJobs: 8,
    activeJobs: 1,
    avgRating: 3.8,
    totalReviews: 9,
    hireRate: "62%",
    about:
      "AppWorks Studio is a small mobile product studio building lifestyle and utility apps. We're growing and learning — we appreciate freelancers who can work with evolving requirements.",
    skills: ["Flutter", "React Native", "Firebase", "UI Design"],
    reviews: [
      {
        freelancer: "Tanvi Shah",
        initials: "TS",
        rating: 3,
        comment: "Scope changed multiple times. Communication could be better, but they did pay for completed work.",
        project: "Flutter UI Screens",
        date: "Apr 2026",
      },
      {
        freelancer: "Rohit Kumar",
        initials: "RK",
        rating: 4,
        comment: "Decent client. A bit disorganized but well-intentioned. Paid on time.",
        project: "App Onboarding Flow",
        date: "Jan 2026",
      },
    ],
  },
];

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

export default function EmployerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const employer = EMPLOYER_PROFILES.find((e) => e.id === Number(id));

  if (!employer) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Employer Not Found</h1>
        <p className="text-gray-500 text-sm mb-6">This employer profile may not exist.</p>
        <Link href="/dashboard/jobs" className="bg-green-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors text-sm">
          Back to My Jobs
        </Link>
      </div>
    );
  }

  const ratingColor = employer.avgRating >= 4.5 ? "text-green-600" : employer.avgRating >= 3.5 ? "text-amber-600" : "text-red-500";

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-1.5 text-sm text-gray-400">
        <Link href="/dashboard/jobs" className="hover:text-green-600 transition-colors flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          My Jobs
        </Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <Link href={`/dashboard/jobs/${id}`} className="hover:text-green-600 transition-colors">Job Detail</Link>
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
        <span className="text-gray-700 font-medium truncate max-w-xs">{employer.name}</span>
      </nav>

      {/* Hero card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="h-20 bg-gradient-to-r from-green-500 to-emerald-600" />
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-8 mb-5">
            <div className={`w-16 h-16 rounded-2xl border-4 border-white shadow-md flex items-center justify-center text-lg font-bold shrink-0 ${employer.avatarBg}`}>
              {employer.initials}
            </div>
            <Link
              href="/dashboard/messages"
              className="text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl transition-colors shadow-sm shrink-0"
            >
              Message Employer
            </Link>
          </div>
          <h1 className="text-xl font-extrabold text-gray-900">{employer.name}</h1>
          <p className="text-sm text-gray-500 mt-0.5">{employer.tagline}</p>
          <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {employer.location}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Member since {employer.memberSince}
            </span>
            {employer.website && (
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9" />
                </svg>
                {employer.website}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left */}
        <div className="lg:col-span-2 space-y-6">
          {/* About */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-3">About</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{employer.about}</p>
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
              {employer.skills.map((skill) => (
                <span key={skill} className="bg-green-50 text-green-700 border border-green-200 text-xs font-medium px-2.5 py-1 rounded-lg">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-bold text-gray-900">Freelancer Reviews</h2>
              <div className="flex items-center gap-1.5">
                <StarRating rating={employer.avgRating} size="md" />
                <span className={`text-sm font-bold ${ratingColor}`}>{employer.avgRating}</span>
                <span className="text-xs text-gray-400">({employer.totalReviews})</span>
              </div>
            </div>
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
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Stats */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-4">Employer Stats</h3>
            <div className="space-y-3">
              {[
                { label: "Total Spent", value: employer.totalSpent, icon: "💰" },
                { label: "Total Jobs Posted", value: employer.totalJobs, icon: "📋" },
                { label: "Active Jobs", value: employer.activeJobs, icon: "🟢" },
                { label: "Hire Rate", value: employer.hireRate, icon: "📊" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 flex items-center gap-1.5">
                    <span>{stat.icon}</span>
                    {stat.label}
                  </span>
                  <span className="text-sm font-bold text-gray-900">{stat.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Company Info */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-4">Company Info</h3>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-gray-500">Industry</span>
                <span className="font-medium text-gray-700 text-right max-w-[55%]">{employer.industry}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Company Size</span>
                <span className="font-medium text-gray-700">{employer.companySize}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Location</span>
                <span className="font-medium text-gray-700">{employer.location}</span>
              </div>
            </div>
          </div>

          {/* Rating breakdown */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-3">Overall Rating</h3>
            <div className="flex items-center gap-3">
              <span className={`text-3xl font-extrabold ${ratingColor}`}>{employer.avgRating}</span>
              <div>
                <StarRating rating={employer.avgRating} size="md" />
                <p className="text-xs text-gray-400 mt-1">{employer.totalReviews} reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
