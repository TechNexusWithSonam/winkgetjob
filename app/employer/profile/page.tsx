"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

interface CompanyProfile {
  name: string;
  initials: string;
  category: string;
  subCategory: string;
  type: string;
  size: string;
  founded: string;
  headOffice: string;
  website: string;
  followers: number;
  about: string;
  services: string[];
}

const DEFAULT_COMPANY: CompanyProfile = {
  name: "", initials: "TV", category: "", subCategory: "", type: "Pvt Ltd",
  size: "", founded: "", headOffice: "", website: "", followers: 0, about: "", services: [],
};

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    label: "in",
    url: "#",
    bg: "bg-blue-700",
    hover: "hover:bg-blue-800",
    followers: "3.2K",
  },
  {
    name: "Twitter / X",
    label: "𝕏",
    url: "#",
    bg: "bg-slate-900",
    hover: "hover:bg-black",
    followers: "1.8K",
  },
  {
    name: "Instagram",
    label: "▣",
    url: "#",
    bg: "bg-gradient-to-br from-purple-500 to-pink-500",
    hover: "hover:opacity-90",
    followers: "920",
  },
  {
    name: "YouTube",
    label: "▶",
    url: "#",
    bg: "bg-red-600",
    hover: "hover:bg-red-700",
    followers: "480",
  },
];

const ACHIEVEMENTS = [
  {
    title: "Best B2B SaaS Startup",
    org: "Nasscom Awards",
    year: "2024",
    icon: "🏆",
    color: "from-amber-50 to-yellow-50 border-amber-200",
    badge: "bg-amber-100 text-amber-700",
  },
  {
    title: "Top 50 Startups to Watch",
    org: "Economic Times",
    year: "2023",
    icon: "🌟",
    color: "from-blue-50 to-indigo-50 border-blue-200",
    badge: "bg-blue-100 text-blue-700",
  },
  {
    title: "ISO 27001 Certified",
    org: "Bureau Veritas",
    year: "2022",
    icon: "🛡️",
    color: "from-green-50 to-emerald-50 border-green-200",
    badge: "bg-green-100 text-green-700",
  },
  {
    title: "1 Lakh+ Active Users",
    org: "Internal Milestone",
    year: "2025",
    icon: "🎯",
    color: "from-purple-50 to-violet-50 border-purple-200",
    badge: "bg-purple-100 text-purple-700",
  },
];

const KEY_PERSONS = [
  {
    name: "Arjun Mehta",
    role: "Founder & CEO",
    initials: "AM",
    color: "from-indigo-500 to-blue-600",
    linkedin: "#",
  },
  {
    name: "Priya Sharma",
    role: "Chief Technology Officer",
    initials: "PS",
    color: "from-purple-500 to-violet-600",
    linkedin: "#",
  },
  {
    name: "Vikram Nair",
    role: "Head of Product",
    initials: "VN",
    color: "from-teal-500 to-cyan-600",
    linkedin: "#",
  },
  {
    name: "Divya Patel",
    role: "VP Engineering",
    initials: "DP",
    color: "from-rose-500 to-pink-600",
    linkedin: "#",
  },
];

const POSTS = [
  {
    id: 1,
    date: "April 28, 2026",
    content:
      "🚀 We're excited to announce the launch of TechVision CRM 3.0 — now with AI-powered insights and deeper Zoho integration! Check out the release notes on our website.",
    likes: 48,
    comments: 12,
    tag: "Product Update",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    id: 2,
    date: "April 15, 2026",
    content:
      "We're hiring! Looking for talented React & Node.js developers to join our growing team. If you love building scalable SaaS products, apply via WinkGetJob — link in bio.",
    likes: 74,
    comments: 23,
    tag: "Hiring",
    tagColor: "bg-green-100 text-green-700",
  },
  {
    id: 3,
    date: "March 30, 2026",
    content:
      "Proud to cross the ₹10 Cr ARR milestone! 🎉 Thank you to our incredible team and the 500+ businesses that trust TechVision every day.",
    likes: 132,
    comments: 41,
    tag: "Milestone",
    tagColor: "bg-amber-100 text-amber-700",
  },
];

const HIRING_DEPARTMENTS = [
  {
    dept: "Engineering",
    icon: "💻",
    roles: ["Frontend Developer", "Backend Engineer", "DevOps", "QA Engineer"],
    count: 4,
    active: true,
  },
  {
    dept: "Design",
    icon: "🎨",
    roles: ["UI/UX Designer", "Graphic Designer"],
    count: 2,
    active: true,
  },
  {
    dept: "Marketing",
    icon: "📣",
    roles: ["Content Writer", "SEO Specialist"],
    count: 2,
    active: true,
  },
  {
    dept: "Sales",
    icon: "📊",
    roles: ["Business Development Manager"],
    count: 1,
    active: false,
  },
  {
    dept: "Finance",
    icon: "💰",
    roles: ["Accountant", "Financial Analyst"],
    count: 2,
    active: false,
  },
];

const PAST_JOBS = [
  {
    id: 1,
    title: "E-commerce React Application",
    freelancer: "Rahul Sharma",
    initials: "RS",
    color: "bg-green-600",
    budget: "₹45,000",
    duration: "3 months",
    completedAt: "March 2026",
    status: "Completed",
    ratingGiven: 5,
  },
  {
    id: 2,
    title: "Mobile App — React Native",
    freelancer: "Sanjay Joshi",
    initials: "SJ",
    color: "bg-orange-500",
    budget: "₹85,000",
    duration: "5 months",
    completedAt: "January 2026",
    status: "Completed",
    ratingGiven: 4,
  },
  {
    id: 3,
    title: "Brand Identity & Logo Design",
    freelancer: "Nisha Kapoor",
    initials: "NK",
    color: "bg-pink-500",
    budget: "₹12,000",
    duration: "3 weeks",
    completedAt: "December 2025",
    status: "Completed",
    ratingGiven: 5,
  },
  {
    id: 4,
    title: "SEO & Content Strategy",
    freelancer: "Deepak Sharma",
    initials: "DS",
    color: "bg-blue-500",
    budget: "₹18,000",
    duration: "2 months",
    completedAt: "November 2025",
    status: "Completed",
    ratingGiven: 4,
  },
  {
    id: 5,
    title: "CRM Integration (Salesforce)",
    freelancer: "Aishwarya Patel",
    initials: "AP",
    color: "bg-indigo-500",
    budget: "₹60,000",
    duration: "6 weeks",
    completedAt: "October 2025",
    status: "Completed",
    ratingGiven: 5,
  },
];

const FREELANCER_REVIEWS = [
  {
    name: "Rahul Sharma",
    role: "React Developer",
    initials: "RS",
    color: "bg-green-600",
    rating: 5,
    date: "March 2026",
    text: "TechVision is an absolute pleasure to work with. Requirements were crystal clear, feedback was prompt, and payments were released on time. This is how a professional client relationship should look.",
  },
  {
    name: "Sanjay Joshi",
    role: "React Native Developer",
    initials: "SJ",
    color: "bg-orange-500",
    rating: 5,
    date: "January 2026",
    text: "Great communication throughout the entire project. They respected timelines, gave constructive feedback, and the escrow system gave me complete confidence. Would work again.",
  },
  {
    name: "Nisha Kapoor",
    role: "Graphic Designer",
    initials: "NK",
    color: "bg-pink-500",
    rating: 4,
    date: "December 2025",
    text: "Professional team, clear brief, and fair budget. There were a few revision requests mid-project but they were reasonable. Would recommend as an employer.",
  },
];

const METRICS = [
  { label: "Jobs Posted", value: "18", icon: "📋" },
  { label: "Freelancers Hired", value: "14", icon: "👥" },
  { label: "Avg. Rating Given", value: "4.8★", icon: "⭐" },
  { label: "Total Spent", value: "₹8.4L", icon: "💰" },
];

const EMPLOYER_RATINGS = [
  { label: "Payment Timeliness", value: 4.9 },
  { label: "Clear Requirements", value: 4.7 },
  { label: "Communication", value: 4.8 },
  { label: "Fair Expectations", value: 4.6 },
  { label: "Overall Rating", value: 4.8 },
];

/* ── Sub-components ── */

function StarRow({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <svg
            key={i}
            className={`w-3.5 h-3.5 ${i <= Math.round(value) ? "text-yellow-400" : "text-slate-200"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${(value / 5) * 100}%` }} />
      </div>
      <span className="text-xs font-bold text-slate-700 w-6 text-right">{value}</span>
    </div>
  );
}

function Stars({ value, size = "sm" }: { value: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-5 h-5" : "w-3.5 h-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`${cls} ${i <= value ? "text-yellow-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

/* ── Edit Profile Modal ── */

function EditProfileModal({ onClose, company, onSave }: { onClose: () => void; company: CompanyProfile; onSave: (updated: CompanyProfile) => void; }) {
  const [name, setName] = useState(company.name);
  const [category, setCategory] = useState(company.category);
  const [size, setSize] = useState(company.size);
  const [location, setLocation] = useState(company.headOffice);
  const [website, setWebsite] = useState(company.website);
  const [about, setAbout] = useState(company.about);
  const [serviceInput, setServiceInput] = useState("");
  const [services, setServices] = useState([...company.services]);
  const [saved, setSaved] = useState(false);

  function addService() {
    const v = serviceInput.trim();
    if (v && !services.includes(v)) setServices((prev) => [...prev, v]);
    setServiceInput("");
  }
  function removeService(s: string) {
    setServices((prev) => prev.filter((x) => x !== s));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const updated: CompanyProfile = { ...company, name, category, size, headOffice: location, website, about, services };
    fetch("/api/employer/profile", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ company: updated, services }),
    }).catch(() => {});
    onSave(updated);
    setSaved(true);
    setTimeout(onClose, 1200);
  }

  const SIZES = ["1–10", "11–50", "51–200", "201–500", "500+"];
  const INDUSTRIES = ["Software Products & SaaS", "IT Services", "E-commerce", "Fintech", "Healthtech", "EdTech", "Marketing", "Consulting", "Manufacturing", "Other"];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full sm:max-w-2xl sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="font-bold text-gray-900 text-base">Edit Company Profile</h2>
            <p className="text-xs text-gray-400 mt-0.5">Changes are visible to freelancers browsing your profile</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors p-1">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
          {/* Company name + industry */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Company Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Industry / Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 appearance-none">
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
              </select>
            </div>
          </div>

          {/* Location + website */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Head Office Location</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, State, Country" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Website</label>
              <input value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="company.com" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
          </div>

          {/* Company size */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Company Size</label>
            <div className="flex gap-2 flex-wrap">
              {SIZES.map((s) => (
                <button key={s} type="button" onClick={() => setSize(s)}
                  className={`px-4 py-2 rounded-xl border text-sm font-semibold transition ${size === s ? "border-green-500 bg-green-50 text-green-700" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* About */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">About the Company</label>
            <textarea rows={5} value={about} onChange={(e) => setAbout(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none leading-relaxed" />
            <p className="text-xs text-gray-400 mt-1">{about.length}/1000 characters</p>
          </div>

          {/* Services */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Services Offered</label>
            <div className="flex gap-2 mb-2">
              <input value={serviceInput} onChange={(e) => setServiceInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addService(); }}}
                placeholder="Add a service and press Enter"
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              <button type="button" onClick={addService} className="px-4 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition">Add</button>
            </div>
            <div className="flex flex-wrap gap-2">
              {services.map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5 text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200">
                  {s}
                  <button type="button" onClick={() => removeService(s)} className="text-slate-400 hover:text-red-500 transition-colors">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </span>
              ))}
            </div>
          </div>
        </form>

        {/* Footer */}
        <div className="flex gap-3 px-6 py-4 border-t border-gray-100 shrink-0">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
            Cancel
          </button>
          <button
            onClick={(e) => handleSubmit(e as unknown as React.FormEvent)}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 ${saved ? "bg-green-100 text-green-700" : "bg-green-600 text-white hover:bg-green-700"}`}
          >
            {saved ? (
              <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>Saved!</>
            ) : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Main Page ── */

export default function EmployerProfilePage() {
  const [company, setCompany] = useState<CompanyProfile>(DEFAULT_COMPANY);
  const [logoUrl, setLogoUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [activeTab, setActiveTab] = useState<"jobs" | "reviews">("jobs");
  const [followed, setFollowed] = useState(false);
  const [postLikes, setPostLikes] = useState<Record<number, boolean>>({});
  const [showEdit, setShowEdit] = useState(false);
  const logoInputRef = useRef<HTMLInputElement | null>(null);
  const bannerInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    fetch("/api/employer/profile")
      .then((r) => r.json())
      .then((d) => {
        if (d.company) {
          setCompany({ ...d.company, services: d.services ?? [] });
        }
        if (d.logoUrl) setLogoUrl(d.logoUrl);
        if (d.bannerUrl) setBannerUrl(d.bannerUrl);
      })
      .catch(() => {});
  }, []);

  function handleFileUpload(file: File, type: "logo" | "banner") {
    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUrl = e.target?.result as string;
      const endpoint = type === "logo" ? "/api/employer/settings/logo" : "/api/employer/settings/banner";
      await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataUrl }),
      }).catch(() => {});
      if (type === "logo") setLogoUrl(dataUrl);
      else setBannerUrl(dataUrl);
    };
    reader.readAsDataURL(file);
  }

  function toggleLike(id: number) {
    setPostLikes((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const DASHBOARD_LINKS: { label: string; icon: string; href: string; desc: string; color: string; badge?: number }[] = [
    { label: "Post a Job", icon: "📋", href: "/employer/post-job", desc: "Create new listing", color: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100" },
    { label: "Applications", icon: "👥", href: "/employer/applications", desc: "Pending review", color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100" },
    { label: "My Jobs", icon: "💼", href: "/employer/jobs", desc: "Active listings", color: "bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100" },
    { label: "Payments", icon: "💳", href: "/employer/payments", desc: "Escrow & history", color: "bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100" },
    { label: "Messages", icon: "💬", href: "/employer/messages", desc: "Messages", color: "bg-pink-50 text-pink-700 border-pink-200 hover:bg-pink-100" },
    { label: "Reviews", icon: "⭐", href: "/employer/reviews", desc: "Reviews", color: "bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100" },
  ];

  return (
    <div className="space-y-5 max-w-[900px]">

      {/* ══ 0. DASHBOARD OVERVIEW STRIP ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900 text-sm">Dashboard Quick Access</h2>
            <p className="text-xs text-slate-400 mt-0.5">Manage all aspects of your employer account</p>
          </div>
          <Link href="/employer" className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
            Full Dashboard →
          </Link>
        </div>
        <div className="px-5 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {DASHBOARD_LINKS.map((link) => (
            <Link key={link.label} href={link.href}
              className={`relative flex flex-col items-center text-center p-3 rounded-xl border transition-all group ${link.color}`}>
              {link.badge ? (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {link.badge > 9 ? "9+" : link.badge}
                </span>
              ) : null}
              <span className="text-xl mb-1.5">{link.icon}</span>
              <p className="text-xs font-bold leading-tight">{link.label}</p>
              <p className="text-[10px] mt-0.5 opacity-70 leading-tight">{link.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* ══ 1. COMPANY HERO CARD ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">

        {/* Banner */}
        <div className="h-44 bg-gradient-to-r from-slate-800 via-slate-700 to-indigo-900 relative overflow-hidden">
          {bannerUrl ? (
            <img src={bannerUrl} alt="Banner" className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div
              className="absolute inset-0 opacity-[0.07]"
              style={{
                backgroundImage:
                  "linear-gradient(45deg,white 25%,transparent 25%),linear-gradient(-45deg,white 25%,transparent 25%),linear-gradient(45deg,transparent 75%,white 75%),linear-gradient(-45deg,transparent 75%,white 75%)",
                backgroundSize: "20px 20px",
                backgroundPosition: "0 0,0 10px,10px -10px,-10px 0px",
              }}
            />
          )}
          <input ref={bannerInputRef} type="file" accept="image/*" className="hidden"
            onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFileUpload(f, "banner"); e.target.value = ""; }}
          />
          <button onClick={() => bannerInputRef.current?.click()} className="absolute top-3 right-3 bg-white/15 hover:bg-white/25 text-white text-xs font-medium px-3 py-1.5 rounded-lg backdrop-blur transition-colors flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            Edit Banner
          </button>
        </div>

        <div className="px-6 pb-6">
          {/* Logo + name row */}
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 mb-5">

            {/* Logo */}
            <div className="relative shrink-0">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg ring-4 ring-white overflow-hidden">
                {logoUrl ? (
                  <img src={logoUrl} alt="Logo" className="w-full h-full object-cover" />
                ) : (
                  company.initials
                )}
              </div>
              <input ref={logoInputRef} type="file" accept="image/*" className="hidden"
                onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFileUpload(f, "logo"); e.target.value = ""; }}
              />
              <button onClick={() => logoInputRef.current?.click()} className="absolute -bottom-1 -right-1 w-6 h-6 bg-white border border-slate-200 rounded-full shadow flex items-center justify-center hover:bg-slate-50 transition-colors">
                <svg className="w-3.5 h-3.5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
              </button>
            </div>

            {/* Name + category */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-extrabold text-slate-900">{company.name}</h1>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Verified Employer
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-0.5 font-medium">
                {company.category} · {company.subCategory}
              </p>

              {/* Meta row */}
              <div className="flex items-center gap-3 mt-2 flex-wrap text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  {company.type}
                </span>
                <span className="text-slate-200">·</span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  {company.size} employees
                </span>
                <span className="text-slate-200">·</span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Founded {company.founded}
                </span>
                <span className="text-slate-200">·</span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {company.headOffice}
                </span>
                <span className="text-slate-200">·</span>
                <a href="#" className="flex items-center gap-1 text-green-600 hover:underline">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  {company.website}
                </a>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                onClick={() => setFollowed((f) => !f)}
                className={`text-sm font-semibold px-4 py-2 rounded-lg transition-colors flex items-center gap-1.5 ${
                  followed
                    ? "bg-green-600 text-white hover:bg-green-700"
                    : "border border-slate-200 text-slate-700 hover:bg-slate-50"
                }`}
              >
                {followed ? (
                  <>
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    Following
                  </>
                ) : (
                  <>
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Follow
                  </>
                )}
              </button>
              <button onClick={() => setShowEdit(true)} className="text-sm font-semibold text-slate-700 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                Edit Profile
              </button>
              <Link href="/employer/post-job" className="text-sm font-semibold bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
                Create Job
              </Link>
            </div>
          </div>

          {/* Followers count */}
          <p className="text-xs text-slate-400 mb-4">
            <span className="font-semibold text-slate-700">{(company.followers + (followed ? 1 : 0)).toLocaleString()}</span> followers
          </p>

          {/* About */}
          <div className="mb-5">
            <h3 className="text-sm font-bold text-slate-900 mb-1.5">About the Company</h3>
            <p className="text-sm text-slate-600 leading-relaxed">{company.about}</p>
          </div>

          {/* Services */}
          <div className="mb-5">
            <h3 className="text-sm font-bold text-slate-900 mb-2">Services</h3>
            <div className="flex flex-wrap gap-2">
              {company.services.map((s) => (
                <span key={s} className="text-xs font-medium bg-slate-100 text-slate-700 px-3 py-1 rounded-full border border-slate-200 hover:bg-slate-200 transition-colors cursor-default">
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Social Media */}
          <div className="mb-5">
            <h3 className="text-sm font-bold text-slate-900 mb-2">Social Media</h3>
            <div className="flex flex-wrap gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  className={`flex items-center gap-2 ${s.bg} ${s.hover} text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-opacity`}
                >
                  <span className="text-sm">{s.label}</span>
                  <span>{s.name}</span>
                  <span className="opacity-70 text-[10px] ml-0.5">{s.followers}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {METRICS.map((m) => (
              <div key={m.label} className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
                <p className="text-2xl mb-1">{m.icon}</p>
                <p className="text-lg font-extrabold text-slate-900">{m.value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ══ 2. KEY PERSONS ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Key Persons</h2>
            <p className="text-xs text-slate-400 mt-0.5">Leadership & management team</p>
          </div>
          <button className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Person
          </button>
        </div>
        <div className="px-6 py-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {KEY_PERSONS.map((p) => (
            <div key={p.name} className="flex flex-col items-center text-center gap-2 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
              <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.color} flex items-center justify-center text-white font-extrabold text-base shadow`}>
                {p.initials}
              </div>
              <div>
                <p className="text-sm font-bold text-slate-800">{p.name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{p.role}</p>
              </div>
              <a href={p.linkedin} className="flex items-center gap-1 text-[10px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-100 hover:bg-blue-100 transition-colors">
                <span className="font-bold">in</span> LinkedIn
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* ══ 3. ACHIEVEMENTS ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Achievements</h2>
            <p className="text-xs text-slate-400 mt-0.5">Awards, certifications & milestones</p>
          </div>
          <button className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add
          </button>
        </div>
        <div className="px-6 py-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ACHIEVEMENTS.map((a) => (
            <div key={a.title} className={`flex items-start gap-4 p-4 rounded-xl border bg-gradient-to-br ${a.color}`}>
              <div className="text-3xl shrink-0">{a.icon}</div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-slate-800">{a.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{a.org}</p>
                <span className={`inline-block mt-2 text-[10px] font-bold px-2 py-0.5 rounded-full ${a.badge}`}>
                  {a.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ 4. HIRING BY DEPARTMENT ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Hiring by Department</h2>
            <p className="text-xs text-slate-400 mt-0.5">Active departments currently recruiting freelancers</p>
          </div>
          <button className="text-xs font-semibold text-green-600 hover:text-green-700 flex items-center gap-1">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add Department
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {HIRING_DEPARTMENTS.map((d) => (
            <div key={d.dept} className="flex items-start gap-4 px-6 py-4 hover:bg-slate-50/60 transition-colors">
              <span className="text-2xl shrink-0 mt-0.5">{d.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <p className="text-sm font-bold text-slate-800">{d.dept}</p>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      d.active
                        ? "bg-green-100 text-green-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    {d.active ? "● Actively Hiring" : "Paused"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {d.roles.map((r) => (
                    <span key={r} className="text-xs bg-white border border-slate-200 text-slate-600 px-2.5 py-0.5 rounded-full">
                      {r}
                    </span>
                  ))}
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-lg font-extrabold text-slate-900">{d.count}</p>
                <p className="text-[10px] text-slate-400">open role{d.count !== 1 ? "s" : ""}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ 5. POSTS ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-slate-900">Posts</h2>
            <p className="text-xs text-slate-400 mt-0.5">Company updates & announcements</p>
          </div>
          <button className="text-sm font-semibold bg-green-600 text-white px-3.5 py-1.5 rounded-lg hover:bg-green-700 transition-colors flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Post
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {POSTS.map((post) => (
            <div key={post.id} className="px-6 py-5 hover:bg-slate-50/40 transition-colors">
              <div className="flex items-start gap-3">
                {/* Company avatar */}
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-extrabold text-xs shrink-0">
                  {company.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-bold text-slate-900">{company.name}</p>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${post.tagColor}`}>
                      {post.tag}
                    </span>
                    <span className="text-xs text-slate-400 ml-auto shrink-0">{post.date}</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{post.content}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                        postLikes[post.id] ? "text-red-500" : "text-slate-400 hover:text-red-400"
                      }`}
                    >
                      <svg className="w-4 h-4" fill={postLikes[post.id] ? "currentColor" : "none"} viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                      {post.likes + (postLikes[post.id] ? 1 : 0)}
                    </button>
                    <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      {post.comments}
                    </button>
                    <button className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors ml-auto">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                      </svg>
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ══ 6. EMPLOYER RATINGS ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">Employer Ratings</h2>
          <p className="text-xs text-slate-400 mt-0.5">How freelancers rate working with {company.name}</p>
        </div>
        <div className="px-6 py-5">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="text-center shrink-0">
              <p className="text-5xl font-extrabold text-slate-900">4.8</p>
              <div className="flex items-center gap-0.5 justify-center my-1.5">
                <Stars value={5} size="md" />
              </div>
              <p className="text-xs text-slate-400">Based on 14 reviews</p>
            </div>
            <div className="flex-1 min-w-[200px] space-y-2.5">
              {EMPLOYER_RATINGS.map((r) => (
                <div key={r.label} className="flex items-center gap-4">
                  <span className="text-xs text-slate-500 w-44 shrink-0">{r.label}</span>
                  <StarRow value={r.value} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ══ 7. CREATE JOB BANNER ══ */}
      <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-lg mb-1">Ready to hire your next freelancer?</h3>
          <p className="text-green-100 text-sm">Post a new job and get matched with verified talent in minutes.</p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Link href="/employer/jobs" className="text-sm font-semibold bg-white/15 border border-white/30 text-white px-4 py-2.5 rounded-xl hover:bg-white/25 transition-colors whitespace-nowrap">
            Manage Jobs
          </Link>
          <Link href="/employer/post-job" className="text-sm font-semibold bg-white text-green-700 px-5 py-2.5 rounded-xl hover:bg-green-50 transition-colors flex items-center gap-1.5 whitespace-nowrap">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
            Post a Job
          </Link>
        </div>
      </div>

      {/* ══ 8. PAST JOBS + REVIEWS TABS ══ */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-100">
          {(["jobs", "reviews"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 sm:flex-none sm:px-8 py-4 text-sm font-semibold capitalize relative transition-colors ${
                activeTab === tab ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {tab === "jobs"
                ? `Past Jobs (${PAST_JOBS.length})`
                : `Freelancer Reviews (${FREELANCER_REVIEWS.length})`}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Past Jobs */}
        {activeTab === "jobs" && (
          <div className="divide-y divide-slate-50">
            {PAST_JOBS.map((job) => (
              <div key={job.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/60 transition-colors">
                <div className={`w-9 h-9 rounded-xl ${job.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                  {job.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 text-sm truncate">{job.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {job.freelancer} · {job.duration} · {job.completedAt}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-sm font-bold text-slate-700">{job.budget}</span>
                  <Stars value={job.ratingGiven} />
                  <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">
                    {job.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reviews */}
        {activeTab === "reviews" && (
          <div className="divide-y divide-slate-50">
            {FREELANCER_REVIEWS.map((r, i) => (
              <div key={i} className="px-6 py-5 hover:bg-slate-50/60 transition-colors">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full ${r.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                    {r.initials}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div>
                        <span className="text-sm font-semibold text-slate-900">{r.name}</span>
                        <span className="text-xs text-slate-400 ml-2">{r.role}</span>
                      </div>
                      <span className="text-xs text-slate-400">{r.date}</span>
                    </div>
                    <div className="mb-2">
                      <Stars value={r.rating} />
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{r.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {showEdit && <EditProfileModal onClose={() => setShowEdit(false)} company={company} onSave={(updated) => setCompany(updated)} />}
    </div>
  );
}
