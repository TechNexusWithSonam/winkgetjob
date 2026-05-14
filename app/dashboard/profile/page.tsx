"use client";

import { useState } from "react";
import Link from "next/link";

// ── Data ──────────────────────────────────────────────────────────────────────

const SKILLS = [
  "React", "Next.js", "TypeScript", "Node.js", "GraphQL",
  "PostgreSQL", "Tailwind CSS", "Redux", "Docker", "AWS",
  "REST API", "MongoDB", "Jest", "CI/CD", "Python",
];

const PORTFOLIO = [
  {
    title: "ShopNow E-commerce",
    description: "Full-stack e-commerce platform with real-time inventory, Razorpay integration, and admin dashboard.",
    tags: ["Next.js", "Node.js", "PostgreSQL"],
    gradient: "from-blue-500 to-indigo-600",
    symbol: "🛒",
  },
  {
    title: "MediTrack Healthcare",
    description: "Patient management SaaS with appointment scheduling, HIPAA-compliant data, and SMS notifications.",
    tags: ["React", "Django", "AWS"],
    gradient: "from-emerald-500 to-teal-600",
    symbol: "🏥",
  },
  {
    title: "FinPulse Dashboard",
    description: "Real-time financial analytics dashboard with charts, custom reports, and multi-currency support.",
    tags: ["TypeScript", "GraphQL", "D3.js"],
    gradient: "from-orange-400 to-rose-500",
    symbol: "📊",
  },
  {
    title: "DelivZap App",
    description: "Cross-platform food delivery app with live tracking, push notifications, and driver assignment.",
    tags: ["React Native", "Firebase", "Redux"],
    gradient: "from-purple-500 to-pink-600",
    symbol: "🛵",
  },
];

const REVIEWS = [
  {
    name: "Priya Mehta",
    company: "TechNova Solutions",
    rating: 5,
    text: "Rahul delivered the e-commerce project ahead of schedule with exceptional code quality. His attention to detail and proactive communication made the whole process smooth. Highly recommend!",
    date: "March 2026",
    initials: "PM",
    avatarColor: "bg-pink-500",
  },
  {
    name: "Arjun Kapoor",
    company: "DataStream Labs",
    rating: 5,
    text: "Outstanding backend work. The Django API Rahul built is well-documented, secure, and handles edge cases perfectly. Already hired him for a second project.",
    date: "February 2026",
    initials: "AK",
    avatarColor: "bg-blue-500",
  },
  {
    name: "Sunita Rao",
    company: "EduTech Pvt Ltd",
    rating: 4,
    text: "Great developer with strong React skills. Finished all tasks on time and was always available for queries. The UI he built looks exactly like our design mockups.",
    date: "January 2026",
    initials: "SR",
    avatarColor: "bg-purple-500",
  },
];

const STATS = [
  { label: "Jobs Done", value: "42" },
  { label: "Repeat Clients", value: "28" },
  { label: "On-time Rate", value: "96%" },
  { label: "Avg Rating", value: "4.9" },
];

// ── Sub-components ─────────────────────────────────────────────────────────────

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-5 h-5" : "w-4 h-4";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`${cls} ${i <= rating ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function SuccessRing({ value, label, color }: { value: number; label: string; color: string }) {
  const size = 80;
  const stroke = 8;
  const r = (size - stroke) / 2;
  const circ = r * 2 * Math.PI;
  const offset = circ - (value / 100) * circ;

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} stroke="#f3f4f6" strokeWidth={stroke} fill="none" />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            stroke={color}
            strokeWidth={stroke}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={offset}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-gray-800 rotate-0">
          {value}%
        </span>
      </div>
      <p className="text-xs text-gray-500 text-center font-medium leading-tight">{label}</p>
    </div>
  );
}

// ── Job history data ──────────────────────────────────────────────────────────

const JOB_HISTORY = [
  { id: 1, title: "E-commerce React Frontend", company: "TechNova Solutions", initials: "TN", color: "bg-blue-500", budget: "₹45,000", type: "Fixed", status: "Completed", date: "March 2026", rating: 5 },
  { id: 2, title: "SaaS Dashboard — Node.js API", company: "DataStream Labs", initials: "DL", color: "bg-cyan-600", budget: "₹3,200/wk", type: "Weekly", status: "Completed", date: "Jan 2026", rating: 5 },
  { id: 3, title: "Mobile App UI (React Native)", company: "EduTech Pvt Ltd", initials: "ET", color: "bg-green-600", budget: "₹2,800/wk", type: "Weekly", status: "Active", date: "Apr 2026", rating: 0 },
  { id: 4, title: "Admin Panel — TypeScript", company: "StartupHub India", initials: "SH", color: "bg-purple-500", budget: "₹2,500/hr", type: "Hourly", status: "Active", date: "May 2026", rating: 0 },
  { id: 5, title: "Portfolio Website Revamp", company: "Creative Works", initials: "CW", color: "bg-orange-500", budget: "₹12,000", type: "Fixed", status: "Completed", date: "Nov 2025", rating: 4 },
  { id: 6, title: "GraphQL API Integration", company: "Nexus Labs", initials: "NL", color: "bg-pink-500", budget: "₹3,500/hr", type: "Hourly", status: "Proposal", date: "May 2026", rating: 0 },
  { id: 7, title: "CMS Development (Next.js)", company: "MediaHouse Co.", initials: "MH", color: "bg-teal-600", budget: "₹55,000", type: "Fixed", status: "Proposal", date: "May 2026", rating: 0 },
];

const EARNINGS = {
  total: "₹3,24,000",
  thisMonth: "₹42,500",
  pending: "₹18,800",
  inEscrow: "₹36,000",
};

const DASHBOARD_SHORTCUTS = [
  { label: "My Jobs", icon: "💼", href: "/dashboard/jobs", desc: "3 active", color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100", badge: 3 },
  { label: "Proposals", icon: "📄", href: "/dashboard/proposals", desc: "7 sent", color: "bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100", badge: 7 },
  { label: "Earnings", icon: "💰", href: "/dashboard/earnings", desc: "₹3.2L total", color: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100" },
  { label: "Work Tracking", icon: "⏱", href: "/dashboard/work-tracking", desc: "1 active timer", color: "bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100", badge: 1 },
  { label: "Messages", icon: "💬", href: "/dashboard/messages", desc: "5 unread", color: "bg-pink-50 text-pink-700 border-pink-200 hover:bg-pink-100", badge: 5 },
  { label: "Reviews", icon: "⭐", href: "/dashboard/reviews", desc: "3 pending", color: "bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100", badge: 3 },
];

// ── Edit Profile Modal ────────────────────────────────────────────────────────

function EditProfileModal({ onClose }: { onClose: () => void }) {
  const [name, setName] = useState("Rahul Sharma");
  const [role, setRole] = useState("Senior React Developer · Full Stack Engineer");
  const [location, setLocation] = useState("Mumbai, India");
  const [rate, setRate] = useState("2500");
  const [availability, setAvailability] = useState<"available" | "busy" | "limited">("available");
  const [bio, setBio] = useState("Full-stack developer with 5+ years of experience building scalable web applications and SaaS products. Specializing in React, Next.js, and Node.js with a strong focus on performance and clean architecture.");
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState([...SKILLS]);
  const [languages, setLanguages] = useState("English, Hindi");
  const [saved, setSaved] = useState(false);

  function addSkill() {
    const v = skillInput.trim();
    if (v && !skills.includes(v)) setSkills((prev) => [...prev, v]);
    setSkillInput("");
  }
  function removeSkill(s: string) {
    setSkills((prev) => prev.filter((x) => x !== s));
  }

  function handleSave() {
    setSaved(true);
    setTimeout(onClose, 1200);
  }

  const AVAILABILITY_OPTIONS = [
    { value: "available", label: "Available", color: "border-green-500 bg-green-50 text-green-700" },
    { value: "limited", label: "Limited Availability", color: "border-yellow-500 bg-yellow-50 text-yellow-700" },
    { value: "busy", label: "Not Available", color: "border-gray-400 bg-gray-50 text-gray-600" },
  ] as const;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full sm:max-w-2xl sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="font-bold text-gray-900 text-base">Edit Your Profile</h2>
            <p className="text-xs text-gray-400 mt-0.5">Your public profile is visible to all employers</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-5">
          {/* Name + Role */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Professional Title</label>
              <input value={role} onChange={(e) => setRole(e.target.value)} placeholder="e.g. Senior React Developer" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
          </div>

          {/* Location + Rate */}
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, Country" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Hourly Rate (₹/hr)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">₹</span>
                <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} className="w-full pl-7 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              </div>
            </div>
          </div>

          {/* Availability */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Availability Status</label>
            <div className="flex gap-2 flex-wrap">
              {AVAILABILITY_OPTIONS.map((opt) => (
                <button key={opt.value} type="button" onClick={() => setAvailability(opt.value)}
                  className={`px-4 py-2 rounded-xl border text-sm font-semibold transition ${availability === opt.value ? opt.color : "border-gray-200 text-gray-500 hover:border-gray-300"}`}>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Bio */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Professional Bio</label>
            <textarea rows={4} value={bio} onChange={(e) => setBio(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none leading-relaxed" />
            <p className="text-xs text-gray-400 mt-1">{bio.length}/800 characters</p>
          </div>

          {/* Skills */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Skills</label>
            <div className="flex gap-2 mb-2">
              <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addSkill(); }}}
                placeholder="Add skill and press Enter"
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              <button type="button" onClick={addSkill} className="px-4 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition">Add</button>
            </div>
            <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto">
              {skills.map((s) => (
                <span key={s} className="inline-flex items-center gap-1.5 text-xs font-medium bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full">
                  {s}
                  <button type="button" onClick={() => removeSkill(s)} className="text-green-400 hover:text-red-500 transition-colors">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </span>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Languages Spoken</label>
            <input value={languages} onChange={(e) => setLanguages(e.target.value)} placeholder="e.g. English, Hindi, Tamil" className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 px-6 py-4 border-t border-gray-100 shrink-0">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
            Cancel
          </button>
          <button onClick={handleSave}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 ${saved ? "bg-green-100 text-green-700" : "bg-green-600 text-white hover:bg-green-700"}`}>
            {saved ? (
              <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>Saved!</>
            ) : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"portfolio" | "reviews">("portfolio");
  const [historyTab, setHistoryTab] = useState<"active" | "completed" | "proposals">("active");
  const [showEdit, setShowEdit] = useState(false);

  return (
    <div className="space-y-6 max-w-[900px]">
      {/* ── Profile Card ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Cover */}
        <div className="h-36 bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 relative">
          <div className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 25% 50%, white 1px, transparent 1px), radial-gradient(circle at 75% 20%, white 1px, transparent 1px)",
              backgroundSize: "40px 40px",
            }}
          />
          {/* Edit cover button */}
          <button className="absolute top-3 right-3 bg-white/20 hover:bg-white/30 text-white text-xs font-medium px-3 py-1.5 rounded-lg backdrop-blur transition-colors flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            Edit
          </button>
        </div>

        {/* Profile info */}
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 mb-5">
            {/* Avatar */}
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg ring-4 ring-white">
                RS
              </div>
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-2 border-white" title="Online" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <h1 className="text-xl font-extrabold text-gray-900">Rahul Sharma</h1>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Top Rated
                </span>
              </div>
              <p className="text-gray-500 text-sm mt-1">Senior React Developer · Full Stack Engineer</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-gray-400 flex-wrap">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Mumbai, India
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Member since Jan 2022
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Responds in ~2 hrs
                </span>
              </div>
            </div>

            <div className="flex gap-2 shrink-0">
              <button onClick={() => setShowEdit(true)} className="text-sm font-semibold text-gray-700 border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                Edit Profile
              </button>
              <button className="text-sm font-semibold bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition-colors flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </button>
            </div>
          </div>

          {/* Rating + stats row */}
          <div className="flex items-center gap-3 flex-wrap mb-5">
            <div className="flex items-center gap-2">
              <StarRating rating={5} size="md" />
              <span className="font-extrabold text-gray-900">4.9</span>
              <span className="text-sm text-gray-400">(47 reviews)</span>
            </div>
            <span className="w-px h-5 bg-gray-200" />
            <span className="text-sm font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full">
              ₹2,500 / hr
            </span>
            <span className="text-sm text-gray-500">·</span>
            <span className="text-sm text-gray-500">Available for work</span>
          </div>

          {/* Stat pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            {STATS.map((s) => (
              <div key={s.label} className="bg-gray-50 rounded-xl px-4 py-3 text-center">
                <p className="text-xl font-extrabold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          {/* Bio */}
          <div className="mb-5">
            <h3 className="text-sm font-bold text-gray-900 mb-2">About</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Full-stack developer with 5+ years of experience building scalable web applications and SaaS products.
              Specializing in React, Next.js, and Node.js with a strong focus on performance and clean architecture.
              I&apos;ve worked with 40+ clients across fintech, healthtech, and e-commerce — delivering projects on time
              with thorough documentation and post-delivery support. I believe in transparent communication and
              writing code that&apos;s easy to maintain and extend.
            </p>
          </div>

          {/* Skills */}
          <div className="mb-5">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {SKILLS.map((skill) => (
                <span
                  key={skill}
                  className="text-sm font-medium text-gray-700 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-xl hover:border-green-200 hover:bg-green-50 hover:text-green-700 transition-colors cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Success metrics */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-4">Performance</h3>
            <div className="flex items-center gap-8 flex-wrap">
              <SuccessRing value={95} label="Job Success" color="#16a34a" />
              <SuccessRing value={96} label="On-time Delivery" color="#2563eb" />
              <SuccessRing value={98} label="Client Satisfaction" color="#7c3aed" />
              <SuccessRing value={88} label="Budget Adherence" color="#d97706" />
            </div>
          </div>
        </div>
      </div>

      {/* ── Dashboard Quick Access ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900 text-sm">Dashboard Quick Access</h2>
            <p className="text-xs text-gray-400 mt-0.5">Jump to any section of your account</p>
          </div>
          <Link href="/dashboard" className="text-xs font-semibold text-green-600 hover:text-green-700">Full Dashboard →</Link>
        </div>
        <div className="px-5 py-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {DASHBOARD_SHORTCUTS.map((item) => (
            <Link key={item.label} href={item.href}
              className={`relative flex flex-col items-center text-center p-3 rounded-xl border transition-all ${item.color}`}>
              {item.badge && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {item.badge}
                </span>
              )}
              <span className="text-xl mb-1.5">{item.icon}</span>
              <p className="text-xs font-bold leading-tight">{item.label}</p>
              <p className="text-[10px] mt-0.5 opacity-70 leading-tight">{item.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* ── Earnings Summary ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900 text-sm">Earnings Overview</h2>
            <p className="text-xs text-gray-400 mt-0.5">Your income summary across all projects</p>
          </div>
          <Link href="/dashboard/earnings" className="text-xs font-semibold text-green-600 hover:text-green-700">View Details →</Link>
        </div>
        <div className="px-6 py-5 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "Total Earned", value: EARNINGS.total, icon: "💰", color: "text-gray-900" },
            { label: "This Month", value: EARNINGS.thisMonth, icon: "📅", color: "text-green-700" },
            { label: "Pending Payment", value: EARNINGS.pending, icon: "⏳", color: "text-orange-600" },
            { label: "In Escrow", value: EARNINGS.inEscrow, icon: "🔒", color: "text-blue-700" },
          ].map((item) => (
            <div key={item.label} className="bg-gray-50 rounded-xl p-4 text-center border border-gray-100">
              <p className="text-xl mb-1">{item.icon}</p>
              <p className={`text-lg font-extrabold ${item.color}`}>{item.value}</p>
              <p className="text-xs text-gray-400 mt-0.5">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Job History ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-gray-900 text-sm">Job History</h2>
            <p className="text-xs text-gray-400 mt-0.5">All your contracts, proposals, and work history</p>
          </div>
          <Link href="/dashboard/jobs" className="text-xs font-semibold text-green-600 hover:text-green-700">Manage Jobs →</Link>
        </div>

        {/* History tabs */}
        <div className="flex border-b border-gray-100">
          {([
            { key: "active", label: "Active", count: JOB_HISTORY.filter(j => j.status === "Active").length },
            { key: "completed", label: "Completed", count: JOB_HISTORY.filter(j => j.status === "Completed").length },
            { key: "proposals", label: "Proposals", count: JOB_HISTORY.filter(j => j.status === "Proposal").length },
          ] as const).map((tab) => (
            <button key={tab.key} onClick={() => setHistoryTab(tab.key)}
              className={`px-5 py-3 text-sm font-semibold transition-colors relative flex items-center gap-1.5 ${historyTab === tab.key ? "text-green-700" : "text-gray-400 hover:text-gray-600"}`}>
              {tab.label}
              <span className={`text-xs font-bold px-1.5 py-0.5 rounded-full ${historyTab === tab.key ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                {tab.count}
              </span>
              {historyTab === tab.key && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full" />}
            </button>
          ))}
        </div>

        <div className="divide-y divide-gray-50">
          {JOB_HISTORY.filter((j) => {
            if (historyTab === "active") return j.status === "Active";
            if (historyTab === "completed") return j.status === "Completed";
            return j.status === "Proposal";
          }).map((job) => (
            <div key={job.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/60 transition-colors">
              <div className={`w-10 h-10 rounded-xl ${job.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                {job.initials}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-gray-800 text-sm truncate">{job.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{job.company} · {job.type} · {job.date}</p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-sm font-bold text-gray-700">{job.budget}</span>
                {job.status === "Completed" && job.rating > 0 && (
                  <div className="flex items-center gap-0.5">
                    {[1,2,3,4,5].map((i) => (
                      <svg key={i} className={`w-3.5 h-3.5 ${i <= job.rating ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                )}
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                  job.status === "Active" ? "bg-green-100 text-green-700" :
                  job.status === "Completed" ? "bg-gray-100 text-gray-600" :
                  "bg-blue-100 text-blue-700"
                }`}>
                  {job.status}
                </span>
              </div>
            </div>
          ))}
          {JOB_HISTORY.filter((j) => {
            if (historyTab === "active") return j.status === "Active";
            if (historyTab === "completed") return j.status === "Completed";
            return j.status === "Proposal";
          }).length === 0 && (
            <div className="px-6 py-10 text-center">
              <p className="text-gray-400 text-sm">No {historyTab} jobs at the moment.</p>
              {historyTab === "proposals" && (
                <Link href="/jobs" className="inline-block mt-3 text-sm font-semibold text-green-600 hover:text-green-700">Browse Jobs →</Link>
              )}
            </div>
          )}
        </div>
      </div>

      {/* ── Portfolio + Reviews Tabs ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Tabs */}
        <div className="flex border-b border-gray-100">
          {(["portfolio", "reviews"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 sm:flex-none sm:px-8 py-4 text-sm font-semibold transition-colors capitalize relative ${
                activeTab === tab
                  ? "text-green-700"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab === "portfolio" ? "Portfolio" : `Reviews (${REVIEWS.length})`}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Portfolio Tab */}
        {activeTab === "portfolio" && (
          <div className="p-5">
            <div className="grid sm:grid-cols-2 gap-4">
              {PORTFOLIO.map((project) => (
                <div
                  key={project.title}
                  className="group border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md hover:border-gray-200 transition-all duration-200"
                >
                  {/* Thumbnail */}
                  <div
                    className={`h-36 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 opacity-10"
                      style={{
                        backgroundImage: "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)",
                        backgroundSize: "20px 20px",
                      }}
                    />
                    <span className="text-5xl">{project.symbol}</span>
                  </div>
                  {/* Info */}
                  <div className="p-4">
                    <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-green-700 transition-colors">
                      {project.title}
                    </h4>
                    <p className="text-xs text-gray-400 leading-relaxed mb-3 line-clamp-2">{project.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1.5 flex-wrap">
                        {project.tags.map((tag) => (
                          <span key={tag} className="text-xs font-medium bg-gray-50 text-gray-500 border border-gray-100 px-2 py-0.5 rounded-lg">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button className="text-xs font-semibold text-green-600 hover:text-green-700 shrink-0 ml-2">
                        View →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center mt-4">
              <button className="text-sm font-semibold text-green-600 border border-green-200 px-5 py-2.5 rounded-xl hover:bg-green-50 transition-colors">
                View Full Portfolio
              </button>
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === "reviews" && (
          <div className="divide-y divide-gray-50">
            {/* Summary header */}
            <div className="px-5 py-5 flex items-center gap-6">
              <div className="text-center">
                <p className="text-4xl font-extrabold text-gray-900">4.9</p>
                <StarRating rating={5} size="md" />
                <p className="text-xs text-gray-400 mt-1">47 reviews</p>
              </div>
              <div className="flex-1 space-y-1.5">
                {[5, 4, 3, 2, 1].map((star) => {
                  const pct = star === 5 ? 83 : star === 4 ? 13 : star === 3 ? 3 : star === 2 ? 1 : 0;
                  return (
                    <div key={star} className="flex items-center gap-2">
                      <span className="text-xs text-gray-400 w-3">{star}</span>
                      <svg className="w-3 h-3 text-yellow-400 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="text-xs text-gray-400 w-6 text-right">{pct}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Review cards */}
            {REVIEWS.map((review, i) => (
              <div key={i} className="px-5 py-5 hover:bg-gray-50/60 transition-colors">
                <div className="flex items-start gap-3">
                  <div
                    className={`w-10 h-10 rounded-full ${review.avatarColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}
                  >
                    {review.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{review.name}</p>
                        <p className="text-xs text-gray-400">{review.company}</p>
                      </div>
                      <span className="text-xs text-gray-400 shrink-0">{review.date}</span>
                    </div>
                    <div className="mb-2">
                      <StarRating rating={review.rating} />
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{review.text}</p>
                  </div>
                </div>
              </div>
            ))}

            <div className="px-5 py-4 text-center">
              <button className="text-sm font-semibold text-green-600 hover:text-green-700 transition-colors">
                Load more reviews →
              </button>
            </div>
          </div>
        )}
      </div>

      {showEdit && <EditProfileModal onClose={() => setShowEdit(false)} />}
    </div>
  );
}
