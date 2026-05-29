"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

interface Freelancer {
  id: number;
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

function HireMeModal({ freelancer, onClose }: { freelancer: Freelancer; onClose: () => void }) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [projectType, setProjectType] = useState<"hourly" | "fixed">("hourly");
  const [budget, setBudget] = useState("");
  const [duration, setDuration] = useState("1 week");
  const [description, setDescription] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStep(3);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-5 text-white">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl ${freelancer.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                {freelancer.initials}
              </div>
              <div>
                <p className="text-slate-300 text-xs">Sending hire request to</p>
                <h2 className="font-bold text-base">{freelancer.name}</h2>
                <p className="text-slate-300 text-xs mt-0.5">{freelancer.role}</p>
              </div>
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        <div className="p-6">
          {step === 3 ? (
            <div className="text-center py-4">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Hire Request Sent!</h3>
              <p className="text-gray-500 text-sm mb-1">
                Your request has been sent to <span className="font-semibold text-gray-800">{freelancer.name}</span>.
              </p>
              <p className="text-gray-400 text-sm mb-6">Expected response time: <span className="font-medium text-gray-700">{freelancer.responseTime}</span></p>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-left mb-6">
                <p className="text-sm font-semibold text-gray-900 mb-2">What happens next?</p>
                <div className="space-y-2">
                  {[
                    `${freelancer.name} reviews your request and accepts`,
                    "A contract is created with agreed terms",
                    "You fund the escrow to start the project",
                    "Work begins — tracked and secured",
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-2 text-xs text-gray-600">
                      <span className="w-5 h-5 bg-green-100 text-green-700 rounded-full flex items-center justify-center font-bold shrink-0 text-xs">{i + 1}</span>
                      {step}
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button onClick={onClose} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
                  Close
                </button>
                <Link href="/employer" className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold text-center hover:bg-green-700 transition">
                  Go to Dashboard
                </Link>
              </div>
            </div>
          ) : step === 1 ? (
            <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Project Type</label>
                <div className="grid grid-cols-2 gap-3">
                  {(["hourly", "fixed"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setProjectType(type)}
                      className={`py-3 rounded-xl border text-sm font-semibold transition ${
                        projectType === type ? "border-green-500 bg-green-50 text-green-700" : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      {type === "hourly" ? "Hourly Rate" : "Fixed Price"}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  {projectType === "hourly" ? "Estimated Hours/Week" : "Total Budget (₹)"}
                </label>
                <div className="relative">
                  {projectType === "fixed" && <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-semibold text-sm">₹</span>}
                  <input
                    type="number"
                    required
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder={projectType === "hourly" ? "e.g. 20 hours/week" : "e.g. 50000"}
                    className={`w-full ${projectType === "fixed" ? "pl-8" : "pl-4"} pr-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition`}
                  />
                </div>
                {projectType === "hourly" && (
                  <p className="text-xs text-gray-400 mt-1.5">
                    Estimated cost: ₹{budget ? (Number(budget) * freelancer.rate).toLocaleString() : "0"}/week at ₹{freelancer.rate.toLocaleString()}/hr
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Project Duration</label>
                <div className="grid grid-cols-3 gap-2">
                  {["1 week", "2 weeks", "1 month", "3 months", "6 months", "Ongoing"].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setDuration(d)}
                      className={`py-2.5 rounded-xl border text-xs font-semibold transition ${
                        duration === d ? "border-green-500 bg-green-50 text-green-700" : "border-gray-200 text-gray-600 hover:border-gray-300"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all">
                Continue →
              </button>
            </form>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">
                  Project Description <span className="text-gray-400 font-normal">(required)</span>
                </label>
                <textarea
                  rows={6}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={`Tell ${freelancer.name} about your project — what you need, your timeline, any specific requirements, and how you'll measure success...`}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                />
              </div>

              <div className="bg-green-50 border border-green-100 rounded-xl p-3 flex items-start gap-2 text-xs text-green-700">
                <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{freelancer.name} typically responds within {freelancer.responseTime}. You won't be charged until they accept and a contract is created.</span>
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
                  ← Back
                </button>
                <button type="submit" className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all">
                  Send Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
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
          if (res.success && res.data) setFreelancer(res.data);
          else setNotFound(true);
        })
        .catch(() => setNotFound(true))
        .finally(() => setLoadingProfile(false));
    }
  }, [id]);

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

  const relatedFreelancers = FREELANCERS.filter((f) => f.id !== freelancer.id && f.category === freelancer.category).slice(0, 3);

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
            <Link href="/hire-talent" className="hover:text-green-600 transition-colors">Hire Talent</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <Link href="/freelancers" className="hover:text-green-600 transition-colors">{freelancer.category}</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-gray-700 font-medium">{freelancer.name}</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Profile Header */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                <div className="flex items-start gap-4 sm:block">
                  <div className={`w-20 h-20 rounded-2xl ${freelancer.avatarColor} flex items-center justify-center text-white font-bold text-xl shrink-0`}>
                    {freelancer.initials}
                  </div>
                  <div className="sm:hidden flex-1 min-w-0">
                    <h1 className="text-xl font-extrabold text-gray-900 leading-tight">{freelancer.name}</h1>
                    <p className="text-gray-500 text-sm mt-0.5">{freelancer.role}</p>
                    <span className={`inline-flex mt-2 text-xs font-semibold px-3 py-1.5 rounded-full ${freelancer.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {freelancer.available ? "Available" : "Currently Busy"}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="hidden sm:flex items-start justify-between gap-2">
                    <div>
                      <h1 className="text-2xl font-extrabold text-gray-900">{freelancer.name}</h1>
                      <p className="text-gray-500 text-base">{freelancer.role}</p>
                    </div>
                    <span className={`text-xs font-semibold px-3 py-1.5 rounded-full shrink-0 ${freelancer.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                      {freelancer.available ? "Available" : "Currently Busy"}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-4 mt-3 flex-wrap">
                    <div className="flex items-center gap-1.5">
                      <StarRating rating={freelancer.rating} size="md" />
                      <span className="font-bold text-gray-900">{freelancer.rating}</span>
                      <span className="text-sm text-gray-400">({freelancer.reviews} reviews)</span>
                    </div>
                    <span className="text-sm text-gray-400 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                      {freelancer.location}
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 sm:gap-4 mt-4 pt-4 border-t border-gray-50">
                    <div>
                      <p className="text-xs text-gray-400">Jobs Done</p>
                      <p className="font-extrabold text-gray-900 text-base sm:text-lg">{freelancer.completedJobs}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Success</p>
                      <p className="font-extrabold text-gray-900 text-base sm:text-lg">{freelancer.successRate}%</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-400">Response</p>
                      <p className="font-extrabold text-gray-900 text-sm sm:text-base">{freelancer.responseTime ?? "< 24 hrs"}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h2 className="font-bold text-gray-900 text-base mb-4">About</h2>
              <p className="text-gray-600 text-sm leading-relaxed whitespace-pre-line">{freelancer.bio}</p>
            </div>

            {/* Skills */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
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
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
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
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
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

            {/* Similar Freelancers */}
            {relatedFreelancers.length > 0 && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
                <h2 className="font-bold text-gray-900 text-base mb-4">Similar {freelancer.category} Freelancers</h2>
                <div className="space-y-3">
                  {relatedFreelancers.map((rf) => (
                    <Link key={rf.id} href={`/freelancers/${rf.id}`} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors group">
                      <div className={`w-10 h-10 rounded-xl ${rf.avatarColor} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                        {rf.initials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-gray-800 group-hover:text-green-700 transition-colors">{rf.name}</p>
                        <p className="text-xs text-gray-400">{rf.role} · ₹{rf.rate.toLocaleString()}/hr</p>
                      </div>
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full shrink-0 ${rf.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                        {rf.available ? "Available" : "Busy"}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            {/* Hire CTA */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sticky top-20">
              <div className="text-center mb-5">
                <p className="text-3xl font-extrabold text-gray-900">
                  ₹{freelancer.rate.toLocaleString()}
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
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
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
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-3">Share Profile</h3>
              <div className="flex gap-2">
                {["LinkedIn", "WhatsApp", "Copy Link"].map((s) => (
                  <button key={s} className="flex-1 py-2 rounded-xl border border-gray-200 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile sticky hire bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 lg:hidden bg-white border-t border-gray-100 shadow-xl px-4 py-3 flex items-center gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs text-gray-400">Hourly Rate</p>
          <p className="text-base font-extrabold text-gray-900">
            ₹{freelancer.rate.toLocaleString()}
            <span className="text-sm font-normal text-gray-400">/hr</span>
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
        {!sessionUser ? (
          <button onClick={() => router.push(`/login?redirect=/freelancers/${id}`)} className="px-5 py-2.5 rounded-xl text-sm font-bold shrink-0 bg-green-600 text-white hover:bg-green-700 shadow-md shadow-green-200 transition-all">
            Sign In to Hire
          </button>
        ) : sessionUser.role === "seeker" ? (
          <span className="px-4 py-2.5 rounded-xl text-xs font-semibold shrink-0 bg-amber-50 text-amber-700 border border-amber-200">
            Employers Only
          </span>
        ) : (
          <button
            onClick={() => freelancer.available && setShowHireModal(true)}
            disabled={!freelancer.available}
            className={`px-5 py-2.5 rounded-xl text-sm font-bold shrink-0 transition-all ${freelancer.available ? "bg-green-600 text-white hover:bg-green-700 shadow-md shadow-green-200" : "bg-gray-100 text-gray-400 cursor-not-allowed"}`}
          >
            {freelancer.available ? "Hire Me" : "Unavailable"}
          </button>
        )}
      </div>

      {showHireModal && (
        <HireMeModal
          freelancer={freelancer}
          onClose={() => setShowHireModal(false)}
        />
      )}
    </div>
  );
}
