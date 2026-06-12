"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Navbar from "@/app/components/Navbar";
import HireMeModal from "@/app/components/HireMeModal";

interface Freelancer {
  id: string | number;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  rating: number;
  reviews: number;
  rate: number;
  category: string;
  skills: string[];
  available: boolean;
  location: string;
  experience: string;
  bio: string;
  completedJobs: number;
  successRate: number;
  responseTime?: string;
  languages?: string[];
  education?: string;
  portfolio?: { title: string; desc: string; tag: string; color: string }[];
  testimonials?: { name: string; company: string; text: string; rating: number; initials: string; color: string }[];
}

interface SessionUser { id: string; fullName: string; role: "seeker" | "employer"; }

interface RelatedTalent {
  id: string | number;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  rating: number;
  reviews: number;
  rate: number;
  skills: string[];
  available: boolean;
  location: string;
  experience: string;
  bio?: string;
  completedJobs?: number;
  successRate?: number;
}

function mapRelatedFromApi(raw: Record<string, unknown>): RelatedTalent {
  return {
    id: String(raw.id),
    name: String(raw.name || ""),
    role: String(raw.role || ""),
    initials: String(raw.initials || "??"),
    avatarColor: resolveAvatarClass(String(raw.avatarColor || "blue")),
    rating: Number(raw.rating) || 0,
    reviews: Number(raw.reviews ?? raw.reviewCount) || 0,
    rate: Number(raw.rate ?? raw.hourlyRate) || 0,
    skills: Array.isArray(raw.skills) ? (raw.skills as string[]) : [],
    available: Boolean(raw.available),
    location: String(raw.location || ""),
    experience: String(raw.experience || ""),
    bio: String(raw.bio || ""),
    completedJobs: Number(raw.completedJobs) || 0,
    successRate: Number(raw.successRate) || 0,
  };
}

function RelatedTalentCard({ talent }: { talent: RelatedTalent }) {
  return (
    <Link
      href={`/freelancers/${talent.id}`}
      className="snap-start shrink-0 w-[min(82vw,300px)] sm:w-[300px] bg-white border border-gray-100 rounded-2xl p-4 hover:border-green-200 hover:shadow-md transition-all group flex flex-col"
    >
      <div className="flex items-start gap-3">
        <div className={`w-12 h-12 rounded-xl ${talent.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
          {talent.initials}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold text-gray-900 group-hover:text-green-700 transition-colors truncate">{talent.name}</h3>
          <p className="text-xs text-gray-500 mt-0.5 truncate">{talent.role}</p>
        </div>
        <span className={`text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${talent.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
          {talent.available ? "Available" : "Busy"}
        </span>
      </div>

      <div className="flex items-center gap-1.5 mt-3 flex-wrap">
        <StarRating rating={talent.rating} />
        <span className="text-xs font-semibold text-gray-700">{talent.rating}</span>
        <span className="text-xs text-gray-400">({talent.reviews})</span>
        <span className="text-xs text-gray-300">·</span>
        <span className="text-xs text-gray-400 truncate">{talent.location}</span>
      </div>

      {talent.bio && (
        <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">{talent.bio}</p>
      )}

      {talent.skills.length > 0 && (
        <div className="flex gap-1.5 mt-2.5 flex-wrap">
          {talent.skills.slice(0, 3).map((s) => (
            <span key={s} className="text-[11px] bg-gray-50 text-gray-600 border border-gray-100 px-2 py-0.5 rounded-md">{s}</span>
          ))}
        </div>
      )}

      <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between gap-2">
        <p className="text-sm font-extrabold text-gray-900">
          ₹{talent.rate.toLocaleString()}
          <span className="text-xs font-normal text-gray-400">/hr</span>
        </p>
        <span className="text-xs font-semibold text-green-600 group-hover:text-green-700">View →</span>
      </div>
    </Link>
  );
}

function RelatedTalentCarousel({ children }: { children: React.ReactNode }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState, children]);

  const scroll = (dir: "left" | "right") => {
    scrollRef.current?.scrollBy({ left: dir === "left" ? -320 : 320, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {canScrollLeft && (
        <button
          type="button"
          onClick={() => scroll("left")}
          aria-label="Scroll related talent left"
          className="hidden sm:flex absolute -left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center rounded-full bg-white border border-gray-200 shadow-md text-gray-600 hover:bg-gray-50 hover:text-green-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        </button>
      )}
      {canScrollRight && (
        <button
          type="button"
          onClick={() => scroll("right")}
          aria-label="Scroll related talent right"
          className="hidden sm:flex absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 items-center justify-center rounded-full bg-white border border-gray-200 shadow-md text-gray-600 hover:bg-gray-50 hover:text-green-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
        </button>
      )}
      <div
        ref={scrollRef}
        className="flex gap-3 sm:gap-4 overflow-x-auto overscroll-x-contain pb-2 snap-x snap-mandatory touch-pan-x [scrollbar-width:thin] [-webkit-overflow-scrolling:touch] scroll-smooth"
      >
        {children}
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-gray-50 to-transparent sm:hidden" aria-hidden />
    </div>
  );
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

const CATEGORY_SLUGS: Record<string, string> = {
  "Web Development": "web-development",
  "UI/UX Design": "ui-ux-design",
  "Digital Marketing": "digital-marketing",
  "Content Writing": "content-writing",
  "Mobile App Dev": "mobile-app-dev",
  "Data Science": "data-science",
  "Video Editing": "video-editing",
  "SEO & SEM": "seo-sem",
  "Graphic Design": "graphic-design",
};

function resolveAvatarClass(color: string) {
  if (!color) return "bg-gray-500";
  if (color.startsWith("bg-")) return color;
  return AVATAR_BG[color] || "bg-gray-500";
}

function BreadcrumbChevron() {
  return (
    <svg className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  );
}

const FREELANCERS: Freelancer[] = [
  {
    id: 1,
    name: "Ayesha Siddiqui",
    role: "Senior React Developer",
    initials: "AS",
    avatarColor: "bg-gradient-to-br from-purple-400 to-purple-600",
    rating: 5.0,
    reviews: 128,
    rate: 2500,
    category: "Web Development",
    skills: ["React", "Next.js", "TypeScript", "Redux", "Tailwind CSS", "Node.js", "REST APIs", "GraphQL"],
    available: true,
    location: "Mumbai, India",
    experience: "Senior",
    bio: "I'm a senior React developer with 5+ years of experience building production-grade web applications for startups and enterprises. I specialize in Next.js, TypeScript, and performance optimization.\n\nI've worked with companies across fintech, e-commerce, and SaaS, delivering clean, maintainable code and exceptional user experiences. My philosophy: write code that future developers will thank you for.",
    completedJobs: 87,
    successRate: 100,
    responseTime: "< 2 hours",
    languages: ["English", "Hindi", "Urdu"],
    education: "B.Tech Computer Science, IIT Bombay (2018)",
    portfolio: [
      { title: "E-commerce Platform Redesign", desc: "Complete frontend rebuild with Next.js 14, improved LCP by 60%", tag: "Next.js", color: "bg-blue-50 text-blue-700" },
      { title: "SaaS Dashboard", desc: "Real-time analytics dashboard with complex data visualizations", tag: "React + D3", color: "bg-purple-50 text-purple-700" },
      { title: "Mobile Banking App", desc: "React Native app with biometric auth, 50K+ downloads", tag: "React Native", color: "bg-green-50 text-green-700" },
    ],
    testimonials: [
      { name: "Rohit Kapoor", company: "TechNova Solutions", text: "Ayesha delivered exactly what we needed — on time and above expectations. The code quality is exceptional.", rating: 5, initials: "RK", color: "bg-blue-500" },
      { name: "Priya Menon", company: "FinEdge Pvt Ltd", text: "Best React developer I've hired. She understood our requirements immediately and suggested improvements we hadn't even thought of.", rating: 5, initials: "PM", color: "bg-purple-500" },
    ],
  },
  {
    id: 2,
    name: "Rahul Mehta",
    role: "UI/UX Designer",
    initials: "RM",
    avatarColor: "bg-gradient-to-br from-blue-400 to-blue-600",
    rating: 4.9,
    reviews: 94,
    rate: 1800,
    category: "UI/UX Design",
    skills: ["Figma", "Adobe XD", "Prototyping", "User Research", "Wireframing", "Design Systems", "Usability Testing"],
    available: true,
    location: "Bangalore, India",
    experience: "Senior",
    bio: "Product designer with 6 years of experience creating intuitive digital experiences for B2B and B2C products. I combine design thinking with data-driven insights to craft interfaces that users love.\n\nI've designed products used by millions of people across India and Southeast Asia. From early-stage startups to funded scale-ups, I help teams build products that convert.",
    completedJobs: 63,
    successRate: 98,
    responseTime: "< 4 hours",
    languages: ["English", "Hindi", "Gujarati"],
    education: "B.Des Interaction Design, NID Ahmedabad (2019)",
    portfolio: [
      { title: "FinTech App Redesign", desc: "Increased user retention by 40% through UX overhaul and onboarding redesign", tag: "Figma", color: "bg-blue-50 text-blue-700" },
      { title: "E-learning Platform", desc: "End-to-end design for an online learning platform serving 200K students", tag: "UX Research", color: "bg-indigo-50 text-indigo-700" },
      { title: "B2B SaaS Dashboard", desc: "Complex data visualization and workflow management system design", tag: "Design System", color: "bg-purple-50 text-purple-700" },
    ],
    testimonials: [
      { name: "Anjali Verma", company: "EduTech India", text: "Rahul's designs transformed our product. User engagement increased by 60% after he redesigned the onboarding flow.", rating: 5, initials: "AV", color: "bg-green-500" },
      { name: "Suresh Iyer", company: "PayFin Corp", text: "Incredibly thoughtful designer. He asked the right questions before any pixel was placed. Highly recommend.", rating: 5, initials: "SI", color: "bg-orange-500" },
    ],
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Full Stack Developer",
    initials: "PS",
    avatarColor: "bg-gradient-to-br from-emerald-400 to-emerald-600",
    rating: 4.8,
    reviews: 76,
    rate: 2200,
    category: "Web Development",
    skills: ["Node.js", "React", "MongoDB", "AWS", "Express.js", "TypeScript", "Docker", "Redis"],
    available: false,
    location: "Delhi, India",
    experience: "Senior",
    bio: "Full-stack developer specializing in MERN stack. I love building scalable APIs and clean frontend architectures. 4 years of experience delivering robust, production-ready applications.\n\nCurrently busy with a long-term client but open for new projects starting next month.",
    completedJobs: 52,
    successRate: 97,
    responseTime: "< 6 hours",
    languages: ["English", "Hindi"],
    education: "B.Tech IT, Delhi Technological University (2020)",
    portfolio: [
      { title: "Real-time Collaboration Tool", desc: "Built from scratch with WebSockets, used by 5K+ teams daily", tag: "Node.js + React", color: "bg-emerald-50 text-emerald-700" },
      { title: "Multi-tenant SaaS Platform", desc: "Scalable architecture serving 20+ enterprise clients", tag: "MERN Stack", color: "bg-green-50 text-green-700" },
      { title: "Logistics Management System", desc: "Order tracking and route optimization for last-mile delivery", tag: "AWS + MongoDB", color: "bg-teal-50 text-teal-700" },
    ],
    testimonials: [
      { name: "Manish Bhatt", company: "LogiFlow Pvt Ltd", text: "Priya built our entire backend from scratch in 3 months. The code is clean, well-documented, and handles our load perfectly.", rating: 5, initials: "MB", color: "bg-emerald-500" },
      { name: "Deepa Nair", company: "Collab.io", text: "She took ownership like a founding engineer. Proactive, communicative, and technically brilliant.", rating: 5, initials: "DN", color: "bg-teal-500" },
    ],
  },
  {
    id: 4,
    name: "Vikram Nair",
    role: "Data Scientist",
    initials: "VN",
    avatarColor: "bg-gradient-to-br from-cyan-500 to-cyan-700",
    rating: 4.9,
    reviews: 61,
    rate: 3000,
    category: "Data Science",
    skills: ["Python", "TensorFlow", "SQL", "Pandas", "Scikit-learn", "PyTorch", "Tableau", "Spark"],
    available: true,
    location: "Hyderabad, India",
    experience: "Expert",
    bio: "Data scientist with 8 years in ML and analytics across fintech, healthcare, and e-commerce. I help businesses turn raw data into actionable insights and production ML systems.\n\nI've built recommendation engines, fraud detection systems, and demand forecasting models that have generated measurable business impact for my clients.",
    completedJobs: 44,
    successRate: 99,
    responseTime: "< 3 hours",
    languages: ["English", "Hindi", "Malayalam"],
    education: "M.Tech Data Science, IIT Hyderabad (2016)",
    portfolio: [
      { title: "Fraud Detection System", desc: "ML model with 99.2% accuracy deployed at a major Indian bank", tag: "TensorFlow", color: "bg-cyan-50 text-cyan-700" },
      { title: "Demand Forecasting Engine", desc: "Reduced inventory waste by 32% for a leading e-commerce company", tag: "Python + Spark", color: "bg-blue-50 text-blue-700" },
      { title: "Customer Churn Prediction", desc: "Reduced churn by 28% for a telecom company through proactive intervention", tag: "Scikit-learn", color: "bg-indigo-50 text-indigo-700" },
    ],
    testimonials: [
      { name: "Kiran Rao", company: "SecureBank Ltd", text: "Vikram's fraud detection model is saving us crores every month. He delivered an enterprise-grade solution on time and within budget.", rating: 5, initials: "KR", color: "bg-cyan-600" },
      { name: "Nidhi Sharma", company: "ShopFast India", text: "His forecasting engine transformed our supply chain. We immediately saw a 32% reduction in overstock.", rating: 5, initials: "NS", color: "bg-blue-500" },
    ],
  },
];

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const sz = size === "md" ? "w-5 h-5" : "w-4 h-4";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`${sz} ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function FreelancerProfilePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [showHireModal, setShowHireModal] = useState(false);
  const [saved, setSaved] = useState(false);
  const [freelancer, setFreelancer] = useState<Freelancer | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [sessionUser, setSessionUser] = useState<SessionUser | null>(null);
  const [relatedTalent, setRelatedTalent] = useState<RelatedTalent[]>([]);
  const [loadingRelated, setLoadingRelated] = useState(true);

  useEffect(() => {
    // Auth check
    fetch("/api/v1/auth/me")
      .then((r) => r.ok ? r.json() : null)
      .then((d) => { if (d?.success) setSessionUser(d.user); })
      .catch(() => {});
    // Profile load: try local rich data first, fall back to API
    const local = FREELANCERS.find((f) => f.id === Number(id)) ?? null;
    if (local) {
      setFreelancer(local);
      setLoadingProfile(false);
    } else {
      fetch(`/api/v1/freelancers/${id}`)
        .then((r) => r.json())
        .then((res) => {
          if (res.success && res.data) {
            setFreelancer({
              ...res.data,
              id: res.data.id ?? id,
              rate: res.data.rate ?? res.data.hourlyRate ?? 0,
              reviews: res.data.reviews ?? res.data.reviewCount ?? 0,
              avatarColor: resolveAvatarClass(res.data.avatarColor || ""),
            });
          }
          else setNotFound(true);
        })
        .catch(() => setNotFound(true))
        .finally(() => setLoadingProfile(false));
    }
  }, [id]);

  useEffect(() => {
    if (!id || loadingProfile || !freelancer) return;

    const mockFallback = () =>
      FREELANCERS.filter((f) => String(f.id) !== String(id))
        .slice(0, 8)
        .map((f) => ({
          id: f.id,
          name: f.name,
          role: f.role,
          initials: f.initials,
          avatarColor: f.avatarColor,
          rating: f.rating,
          reviews: f.reviews,
          rate: f.rate,
          skills: f.skills,
          available: f.available,
          location: f.location,
          experience: f.experience,
          bio: f.bio,
          completedJobs: f.completedJobs,
          successRate: f.successRate,
        }));

    setLoadingRelated(true);

    fetch(`/api/v1/freelancers/${encodeURIComponent(id)}/related`, { cache: "no-store" })
      .then(async (r) => {
        const res = await r.json().catch(() => ({}));
        if (res.success && Array.isArray(res.data) && res.data.length > 0) {
          setRelatedTalent(res.data.map((item: Record<string, unknown>) => mapRelatedFromApi(item)));
        } else {
          setRelatedTalent(mockFallback());
        }
      })
      .catch(() => setRelatedTalent(mockFallback()))
      .finally(() => setLoadingRelated(false));
  }, [id, freelancer, loadingProfile]);

  if (loadingProfile) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-green-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound || !freelancer) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">👤</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Profile Not Found</h1>
          <p className="text-gray-500 mb-6">This freelancer profile may no longer be active.</p>
          <Link href="/freelancers" className="bg-green-600 text-white font-semibold px-6 py-3 rounded-xl hover:bg-green-700 transition-colors">
            Browse Freelancers
          </Link>
        </div>
      </div>
    );
  }

  const categorySlug = freelancer.category ? CATEGORY_SLUGS[freelancer.category] : null;

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-28 lg:pb-0">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3">
          <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-400 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-green-600 transition-colors shrink-0">Home</Link>
            <BreadcrumbChevron />
            <Link href="/hire-talent" className="hover:text-green-600 transition-colors shrink-0">Hire Talent</Link>
            <BreadcrumbChevron />
            <Link href="/freelancers" className="hover:text-green-600 transition-colors shrink-0">Freelancers</Link>
            {freelancer.category && (
              <>
                <BreadcrumbChevron />
                <Link
                  href={categorySlug ? `/freelancers?category=${categorySlug}` : "/freelancers"}
                  className="hover:text-green-600 transition-colors shrink-0"
                >
                  {freelancer.category}
                </Link>
              </>
            )}
            <BreadcrumbChevron />
            <span className="text-gray-700 font-medium truncate">{freelancer.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-8 items-start">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4 sm:space-y-6 min-w-0">
            {/* Profile Header */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <div className="flex items-start gap-3 sm:gap-5">
                <div className={`w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl ${freelancer.avatarColor} flex items-center justify-center text-white font-bold text-lg sm:text-xl shrink-0`}>
                  {freelancer.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h1 className="text-xl sm:text-2xl font-extrabold text-gray-900 leading-tight truncate">{freelancer.name}</h1>
                      <p className="text-gray-500 text-sm sm:text-base mt-0.5 truncate">{freelancer.role}</p>
                    </div>
                    <span className={`text-[11px] sm:text-xs font-semibold px-2 sm:px-3 py-1 sm:py-1.5 rounded-full shrink-0 ${freelancer.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {freelancer.available ? "Available" : "Currently Busy"}
                    </span>
                  </div>

                  <div className="flex items-center gap-x-2.5 gap-y-1 mt-2 sm:mt-3 flex-wrap">
                    <div className="flex items-center gap-1">
                      <StarRating rating={freelancer.rating} size="md" />
                      <span className="text-sm font-bold text-gray-900">{freelancer.rating}</span>
                      <span className="text-xs sm:text-sm text-gray-400">({freelancer.reviews} reviews)</span>
                    </div>
                    <span className="text-xs sm:text-sm text-gray-400 flex items-center gap-0.5">
                      <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {freelancer.location}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-50">
                    <div>
                      <p className="text-[11px] sm:text-xs text-gray-400">Jobs Done</p>
                      <p className="font-extrabold text-gray-900 text-sm sm:text-lg">{freelancer.completedJobs}</p>
                    </div>
                    <div>
                      <p className="text-[11px] sm:text-xs text-gray-400">Success</p>
                      <p className="font-extrabold text-gray-900 text-sm sm:text-lg">{freelancer.successRate}%</p>
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] sm:text-xs text-gray-400">Response</p>
                      <p className="font-extrabold text-gray-900 text-xs sm:text-base leading-snug">{freelancer.responseTime ?? "< 24 hrs"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">About</h2>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{freelancer.bio}</p>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {freelancer.skills.map((s) => (
                  <span key={s} className="bg-green-50 text-green-700 border border-green-200 text-sm font-medium px-3 py-1.5 rounded-xl">
                    {s}
                  </span>
                ))}
              </div>
            </div>

            {/* Portfolio */}
            {freelancer.portfolio && freelancer.portfolio.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">Portfolio Highlights</h2>
              <div className="space-y-3">
                {freelancer.portfolio.map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-4 bg-gray-50 rounded-xl border border-gray-100 hover:border-green-200 hover:bg-green-50/30 transition-colors">
                    <div className="w-10 h-10 bg-white rounded-xl border border-gray-200 flex items-center justify-center text-lg shrink-0">
                      💼
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-gray-900 text-sm">{item.title}</h3>
                        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full shrink-0 ${item.color}`}>{item.tag}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            )}

            {/* Testimonials */}
            {freelancer.testimonials && freelancer.testimonials.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">Client Reviews</h2>
              <div className="space-y-4">
                {freelancer.testimonials.map((t, i) => (
                  <div key={i} className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="flex items-start gap-3 mb-3">
                      <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                        {t.initials}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                        <p className="text-xs text-gray-400">{t.company}</p>
                      </div>
                      <div className="ml-auto">
                        <StarRating rating={t.rating} />
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                  </div>
                ))}
              </div>
            </div>
            )}

          </div>

          {/* Sidebar — sticky on desktop */}
          <div className="space-y-4 sm:space-y-5 lg:sticky lg:top-24 lg:self-start shrink-0">
            {/* Hire CTA — desktop only; mobile uses sticky bar */}
            <div className="hidden lg:block bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="text-center mb-5">
                <p className="text-3xl font-extrabold text-gray-900">
                  ₹{(freelancer.rate ?? 0).toLocaleString()}
                  <span className="text-base font-normal text-gray-400">/hr</span>
                </p>
                <div className={`inline-flex items-center gap-1.5 mt-2 text-xs font-semibold px-3 py-1.5 rounded-full ${freelancer.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${freelancer.available ? "bg-green-500 animate-pulse" : "bg-gray-400"}`}></span>
                  {freelancer.available ? "Available for new projects" : "Currently unavailable"}
                </div>
              </div>

              {!sessionUser ? (
                <button
                  onClick={() => router.push(`/login?redirect=/freelancers/${id}`)}
                  className="w-full py-3.5 rounded-xl text-sm font-bold bg-green-600 text-white hover:bg-green-700 active:scale-[0.99] transition-all shadow-md shadow-green-200 mb-3"
                >
                  Sign In to Hire
                </button>
              ) : sessionUser.role === "seeker" ? (
                <div className="w-full py-3.5 rounded-xl text-sm font-semibold bg-amber-50 text-amber-700 border border-amber-200 text-center mb-3">
                  Only employers can hire freelancers
                </div>
              ) : (
                <button
                  onClick={() => setShowHireModal(true)}
                  disabled={!freelancer.available}
                  className={`w-full py-3.5 rounded-xl text-sm font-bold transition-all shadow-md mb-3 ${
                    freelancer.available
                      ? "bg-green-600 text-white hover:bg-green-700 active:scale-[0.99] shadow-green-200"
                      : "bg-gray-100 text-gray-400 cursor-not-allowed"
                  }`}
                >
                  {freelancer.available ? "Hire Me" : "Currently Unavailable"}
                </button>
              )}

              <button
                className="w-full py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-all mb-3 flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Send Message
              </button>

              <button
                onClick={() => setSaved((v) => !v)}
                className={`w-full py-2.5 rounded-xl border text-sm font-medium transition-all flex items-center justify-center gap-2 ${
                  saved ? "border-green-300 bg-green-50 text-green-700" : "border-gray-100 text-gray-500 hover:bg-gray-50"
                }`}
              >
                <svg className="w-4 h-4" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                {saved ? "Saved to Shortlist" : "Save to Shortlist"}
              </button>

              <div className="mt-5 pt-5 border-t border-gray-50 space-y-2.5">
                {[
                  { label: "Experience", value: freelancer.experience + " Level" },
                  { label: "Category", value: freelancer.category },
                  { label: "Location", value: freelancer.location },
                  { label: "Response", value: freelancer.responseTime ?? "< 24 hrs" },
                  { label: "Languages", value: freelancer.languages ? freelancer.languages.slice(0, 2).join(", ") : "English" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">{item.label}</span>
                    <span className="font-medium text-gray-700 text-right max-w-[55%] truncate">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-3">Education</h3>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{freelancer.education ?? "Not specified"}</p>
              </div>
            </div>

            {/* Share */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-3">Share Profile</h3>
              <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-row">
                {["LinkedIn", "WhatsApp", "Copy Link"].map((s) => (
                  <button key={s} className="flex-1 py-2.5 sm:py-2 rounded-xl border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Related Talent — full width row at page end */}
          <section className="lg:col-span-3 mt-2 sm:mt-4 bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-1 sm:mb-4">
              <div>
                <h2 className="font-bold text-gray-900 text-base sm:text-lg">Related Talent</h2>
                <p className="text-xs sm:text-sm text-gray-400 mt-0.5">
                  {freelancer.role ? `Similar to ${freelancer.role}` : "Freelancers you may also like"}
                </p>
              </div>
              <Link
                href={categorySlug ? `/freelancers?category=${categorySlug}` : "/freelancers"}
                className="text-xs sm:text-sm font-semibold text-green-600 hover:text-green-700 shrink-0"
              >
                View all →
              </Link>
            </div>

            {loadingRelated ? (
              <div className="flex gap-3 sm:gap-4 overflow-hidden">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="shrink-0 w-[min(82vw,300px)] sm:w-[300px] h-44 rounded-2xl bg-gray-100 animate-pulse" />
                ))}
              </div>
            ) : relatedTalent.length > 0 ? (
              <>
                <p className="text-[11px] text-gray-400 mb-3 sm:hidden">Swipe to browse related talent →</p>
                <RelatedTalentCarousel>
                  {relatedTalent.map((talent) => (
                    <RelatedTalentCard key={String(talent.id)} talent={talent} />
                  ))}
                </RelatedTalentCarousel>
              </>
            ) : (
              <p className="text-sm text-gray-500 py-6 text-center">No related talent found right now.</p>
            )}
          </section>
        </div>
      </div>

      {/* Mobile sticky hire bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-white border-t border-gray-100 shadow-xl px-3 sm:px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center gap-2 sm:gap-3">
        <div className="flex-1 min-w-0 pl-1">
          <p className="text-[11px] sm:text-xs text-gray-400">Hourly Rate</p>
          <p className="text-sm sm:text-base font-extrabold text-gray-900 truncate">
            ₹{(freelancer.rate ?? 0).toLocaleString()}
            <span className="text-xs sm:text-sm font-normal text-gray-400">/hr</span>
          </p>
        </div>
        <button
          onClick={() => setSaved((v) => !v)}
          aria-label={saved ? "Remove from shortlist" : "Save to shortlist"}
          className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl border flex items-center justify-center shrink-0 transition-all ${saved ? "border-green-300 bg-green-50 text-green-700" : "border-gray-200 text-gray-600 hover:bg-gray-50"}`}
        >
          <svg className="w-4 h-4 sm:w-5 sm:h-5" fill={saved ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
          </svg>
        </button>
        {!sessionUser ? (
          <button onClick={() => router.push(`/login?redirect=/freelancers/${id}`)} className="px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold shrink-0 bg-green-600 text-white hover:bg-green-700 shadow-md shadow-green-200 transition-all">
            Sign In to Hire
          </button>
        ) : sessionUser.role === "seeker" ? (
          <span className="px-3 sm:px-4 py-2.5 rounded-xl text-[11px] sm:text-xs font-semibold shrink-0 bg-amber-50 text-amber-700 border border-amber-200">
            Employers Only
          </span>
        ) : (
          <button
            onClick={() => freelancer.available && setShowHireModal(true)}
            disabled={!freelancer.available}
            className={`px-4 sm:px-5 py-2.5 rounded-xl text-sm font-bold shrink-0 transition-all ${freelancer.available ? "bg-green-600 text-white hover:bg-green-700 shadow-md shadow-green-200" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
          >
            {freelancer.available ? "Hire Me" : "Unavailable"}
          </button>
        )}
      </div>

      {showHireModal && (
        <HireMeModal
          freelancer={{
            id: String(freelancer.id),
            name: freelancer.name,
            role: freelancer.role,
            initials: freelancer.initials,
            avatarColor: freelancer.avatarColor,
            rating: freelancer.rating,
            reviews: freelancer.reviews,
            rate: freelancer.rate ?? 0,
            responseTime: freelancer.responseTime,
          }}
          onClose={() => setShowHireModal(false)}
        />
      )}
    </div>
  );
}
