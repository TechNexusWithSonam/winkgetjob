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

interface Employer {
  id: number;
  name: string;
  initials: string;
  avatarColor: string;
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
  isVerified?: boolean;
  about: string;
  skills: string[];
  reviews: EmployerReview[];
}

const EMPLOYERS: Employer[] = [
  {
    id: 1,
    name: "TechNova Solutions",
    initials: "TN",
    avatarColor: "bg-blue-500",
    tagline: "Building next-gen e-commerce technology",
    location: "Mumbai, India",
    memberSince: "Jan 2023",
    website: "technovasolutions.in",
    industry: "E-Commerce & Retail Tech",
    companySize: "11–50 employees",
    totalSpent: "₹8,40,000",
    totalJobs: 34,
    activeJobs: 4,
    avgRating: 4.8,
    totalReviews: 47,
    hireRate: "91%",
    isVerified: true,
    about:
      "TechNova Solutions is a Mumbai-based product company building scalable e-commerce and retail technology. We partner with top freelancers to ship dashboards, APIs, and mobile experiences that power our platform serving millions of customers.",
    skills: ["React", "Next.js", "TypeScript", "Node.js", "AWS", "PostgreSQL"],
    reviews: [
      {
        freelancer: "Priya Sharma",
        initials: "PS",
        rating: 5,
        comment: "Excellent client! Clear requirements, prompt payments, and very professional communication throughout.",
        project: "React Admin Dashboard",
        date: "Mar 2026",
      },
      {
        freelancer: "Rahul Verma",
        initials: "RV",
        rating: 5,
        comment: "Great experience. They know exactly what they want and respect the freelancer's time.",
        project: "API Integration Module",
        date: "Feb 2026",
      },
      {
        freelancer: "Ankit Joshi",
        initials: "AJ",
        rating: 4,
        comment: "Good client overall. Milestones were well-defined. Minor scope changes but handled professionally.",
        project: "Mobile App Backend",
        date: "Jan 2026",
      },
    ],
  },
  {
    id: 2,
    name: "StartupHub India",
    initials: "SH",
    avatarColor: "bg-purple-500",
    tagline: "Connecting founders, investors & mentors",
    location: "Bangalore, India",
    memberSince: "Jun 2023",
    website: "startuphubindia.com",
    industry: "SaaS & Startup Ecosystem",
    companySize: "2–10 employees",
    totalSpent: "₹2,10,000",
    totalJobs: 12,
    activeJobs: 2,
    avgRating: 4.5,
    totalReviews: 23,
    hireRate: "78%",
    isVerified: true,
    about:
      "StartupHub India is a fast-growing startup ecosystem platform. We build and launch tech products for founders and work with skilled freelancers to move fast without compromising quality.",
    skills: ["MERN Stack", "React", "Node.js", "MongoDB", "AWS", "Docker"],
    reviews: [
      {
        freelancer: "Sneha Patel",
        initials: "SP",
        rating: 5,
        comment: "Very collaborative team. Gave me creative freedom and were always available for quick syncs.",
        project: "SaaS Dashboard",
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
    name: "Creative Works",
    initials: "CW",
    avatarColor: "bg-orange-500",
    tagline: "Design & branding for modern businesses",
    location: "Delhi, India",
    memberSince: "Mar 2024",
    website: "creativeworks.in",
    industry: "Design & Branding Agency",
    companySize: "2–10 employees",
    totalSpent: "₹95,000",
    totalJobs: 8,
    activeJobs: 1,
    avgRating: 4.2,
    totalReviews: 11,
    hireRate: "70%",
    about:
      "Creative Works is a design and branding agency in Delhi serving mid-size businesses. We hire skilled freelance developers to build websites and digital experiences for our clients.",
    skills: ["WordPress", "PHP", "WooCommerce", "CSS", "SEO"],
    reviews: [
      {
        freelancer: "Vikram Das",
        initials: "VD",
        rating: 4,
        comment: "Good client. Clear about deliverables and paid on time. Would work again.",
        project: "Business Website",
        date: "Apr 2026",
      },
      {
        freelancer: "Tanvi Shah",
        initials: "TS",
        rating: 4,
        comment: "Decent experience. They had a clear vision and were responsive to questions.",
        project: "E-commerce Store",
        date: "Feb 2026",
      },
    ],
  },
  {
    id: 4,
    name: "DataStream Labs",
    initials: "DL",
    avatarColor: "bg-cyan-600",
    tagline: "Next-gen financial data infrastructure",
    location: "Hyderabad, India",
    memberSince: "Aug 2022",
    website: "datastreamlabs.io",
    industry: "FinTech & Data Engineering",
    companySize: "11–50 employees",
    totalSpent: "₹14,20,000",
    totalJobs: 58,
    activeJobs: 6,
    avgRating: 4.9,
    totalReviews: 82,
    hireRate: "96%",
    isVerified: true,
    about:
      "DataStream Labs builds financial data infrastructure for investment firms and banks across India. We regularly engage expert freelancers in Python, data engineering, and backend development.",
    skills: ["Python", "Django", "PostgreSQL", "Docker", "Kubernetes", "AWS"],
    reviews: [
      {
        freelancer: "Nisha Gupta",
        initials: "NG",
        rating: 5,
        comment: "Exceptional client. Very technical, knows what they want, and provides excellent feedback.",
        project: "Financial Data API",
        date: "Mar 2026",
      },
      {
        freelancer: "Arjun Reddy",
        initials: "AR",
        rating: 5,
        comment: "Best client experience I've had. Detailed specs, fast approvals, and generous with bonuses.",
        project: "Data Pipeline Automation",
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

export default function PublicEmployerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const employer = EMPLOYERS.find((e) => e.id === Number(id));

  if (!employer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <p className="text-5xl mb-4">🔍</p>
          <h1 className="text-xl font-bold text-gray-900 mb-2">Employer Not Found</h1>
          <p className="text-gray-500 text-sm mb-6">This employer profile may not exist.</p>
          <Link href="/jobs" className="bg-green-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors text-sm">
            Browse Jobs
          </Link>
        </div>
      </div>
    );
  }

  const ratingColor = employer.avgRating >= 4.5 ? "text-green-600" : employer.avgRating >= 3.5 ? "text-amber-600" : "text-red-500";

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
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
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors px-3 py-2">Sign In</Link>
              <Link href="/register" className="text-sm font-semibold bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">Post a Job</Link>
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
            <span className="text-gray-700 font-medium truncate max-w-xs">{employer.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {/* Hero */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="h-24 bg-gradient-to-r from-green-500 to-emerald-600" />
          <div className="px-6 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-8 mb-5">
              <div className={`w-16 h-16 rounded-2xl border-4 border-white shadow-md flex items-center justify-center text-lg font-bold text-white shrink-0 ${employer.avatarColor}`}>
                {employer.initials}
              </div>
              <Link
                href={`/jobs?company=${encodeURIComponent(employer.name)}`}
                className="text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl transition-colors shadow-sm shrink-0"
              >
                View Open Jobs
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h1 className="text-xl font-extrabold text-gray-900">{employer.name}</h1>
              {employer.isVerified && (
                <span className="inline-flex items-center gap-1 text-xs text-blue-600 font-medium">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Verified Employer
                </span>
              )}
            </div>
            <p className="text-sm text-gray-500 mt-0.5">{employer.tagline}</p>
            <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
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

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Stats */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-4">Employer Stats</h3>
              <div className="space-y-3">
                {[
                  { label: "Total Spent", value: employer.totalSpent, icon: "💰" },
                  { label: "Jobs Posted", value: employer.totalJobs, icon: "📋" },
                  { label: "Active Jobs", value: employer.activeJobs, icon: "🟢" },
                  { label: "Hire Rate", value: employer.hireRate, icon: "📊" },
                ].map((stat) => (
                  <div key={stat.label} className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 flex items-center gap-1.5">
                      <span>{stat.icon}</span>{stat.label}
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

            {/* Rating */}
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
    </div>
  );
}
