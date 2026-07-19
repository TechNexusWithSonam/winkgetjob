"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { resolveMediaUrl } from "@/lib/mediaUrl";
import { initialsFromName, avatarColorForName } from "@/lib/messages/utils";
import ProfileAvatar from "@/app/components/ProfileAvatar";

// ── Interfaces ─────────────────────────────────────────────────────────────────

interface ProfileStats {
  jobsDone: number; repeatClients: number; onTimeRate: number; avgRating: number;
  jobSuccessRate: number; onTimeDelivery: number; clientSatisfaction: number; budgetAdherence: number;
}

interface PortfolioItem { id: string; title: string; description: string; thumbnailUrl: string | null; }
interface EducationItem { id: string; degree: string; institution: string; location: string; startDate: string; endDate: string; current: boolean; gpa: string; }
interface WorkExperienceItem { id: string; title: string; company: string; location: string; startDate: string; endDate: string; current: boolean; description: string; bullets: string[]; }
interface CertificationItem { id: string; name: string; issuer: string; date: string; url: string; }

interface Profile {
  id: string; name: string; title: string; location: string;
  memberSince: string; responseTime: string; rating: number; totalReviews: number;
  hourlyRate: number; availability: string; isTopRated: boolean; bio: string;
  skills: string[]; stats: ProfileStats;
  portfolio: PortfolioItem[];
  education: EducationItem[];
  workExperience: WorkExperienceItem[];
  certifications: CertificationItem[];
  achievements: string[];
  website?: string; linkedin?: string; github?: string;
  earningsSummary: { totalEarned: number; thisMonth: number; availableBalance: number; inEscrow: number; };
  languages: string[];
  avatarUrl?: string | null;
  bannerUrl?: string | null;
}

interface Review {
  id: string; reviewer: string; reviewerRole: string; reviewerInitials: string; reviewerColor: string;
  rating: number; feedback: string; date: string; tags: string[];
}

interface ReviewSummary { averageRating: number; totalReviews: number; distribution: Record<string, number>; }

interface Job {
  id: string; title: string; clientName: string; clientInitials: string; clientBg: string;
  budget: string; budgetType: string; deadline: string; status: "active" | "completed" | "cancelled";
}

interface Proposal {
  id: string; jobTitle: string; clientName: string; clientInitials: string; clientBg: string;
  bidAmount: string; budgetType: string; submittedOn: string; tagLabel: string; tag: string;
}

interface NavBadges { myJobs: number; proposals: number; reviews: number; workTracking: number; messages: number; }

// ── Decorative thumbnail styles for portfolio items ────────────────────────────

const PORTFOLIO_STYLES = [
  { gradient: "from-blue-500 to-indigo-600", symbol: "🛒" },
  { gradient: "from-emerald-500 to-teal-600", symbol: "🏥" },
  { gradient: "from-orange-400 to-rose-500", symbol: "📊" },
  { gradient: "from-purple-500 to-pink-600", symbol: "🛵" },
];

// ── Helpers ────────────────────────────────────────────────────────────────────

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

function formatRate(n: string): string {
  const num = parseInt(n, 10);
  return isNaN(num) ? "" : `₹${num.toLocaleString("en-IN")}/hr`;
}

function fmt(n: number): string { return `₹${n.toLocaleString("en-IN")}`; }

function availabilityLabel(a: string): string {
  if (a === "full-time") return "Available for work";
  if (a === "part-time") return "Part-time Availability";
  if (a === "weekends") return "Weekends Only";
  return "Not Available";
}

// ── Sub-components ─────────────────────────────────────────────────────────────

function StarRating({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-5 h-5" : "w-4 h-4";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`${cls} ${i <= rating ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function SuccessRing({ value, label, color }: { value: number; label: string; color: string }) {
  const size = 80, stroke = 8;
  const r = (size - stroke) / 2;
  const circ = r * 2 * Math.PI;
  const offset = circ - (value / 100) * circ;
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} stroke="#f3f4f6" strokeWidth={stroke} fill="none" />
          <circle cx={size / 2} cy={size / 2} r={r} stroke={color} strokeWidth={stroke} fill="none"
            strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={offset} />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-extrabold text-gray-800">{value}%</span>
      </div>
      <p className="text-xs text-gray-500 text-center font-medium leading-tight">{label}</p>
    </div>
  );
}

// ── Edit Profile Modal ────────────────────────────────────────────────────────

type Avail = "full-time" | "part-time" | "weekends" | "not-available";

function EditProfileModal({ profile, onClose, onSave }: { profile: Profile; onClose: () => void; onSave: (p: Partial<Profile>) => void }) {
  const [name, setName] = useState(profile.name);
  const [title, setTitle] = useState(profile.title);
  const [location, setLocation] = useState(profile.location);
  const [rate, setRate] = useState(String(profile.hourlyRate ?? ""));
  const [availability, setAvailability] = useState<Avail>((profile.availability || "full-time") as Avail);
  const [bio, setBio] = useState(profile.bio);
  const bioRef = useRef<HTMLTextAreaElement>(null);
  const [skillInput, setSkillInput] = useState("");
  const [skills, setSkills] = useState([...profile.skills]);
  const [languages, setLanguages] = useState(profile.languages.join(", "));
  const [website, setWebsite] = useState(profile.website ?? "");
  const [linkedin, setLinkedin] = useState(profile.linkedin ?? "");
  const [github, setGithub] = useState(profile.github ?? "");
  const [achievementInput, setAchievementInput] = useState("");
  const [achievements, setAchievements] = useState([...profile.achievements]);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  function addSkill() {
    const v = skillInput.trim();
    if (v && !skills.includes(v)) setSkills((prev) => [...prev, v]);
    setSkillInput("");
  }
  function removeSkill(s: string) { setSkills((prev) => prev.filter((x) => x !== s)); }

  function addAchievement() {
    const v = achievementInput.trim();
    if (v) setAchievements((prev) => [...prev, v]);
    setAchievementInput("");
  }
  function removeAchievement(i: number) { setAchievements((prev) => prev.filter((_, idx) => idx !== i)); }

  function insertBullet() {
    const el = bioRef.current;
    if (!el) return;
    const start = el.selectionStart ?? bio.length;
    const end = el.selectionEnd ?? start;
    const before = bio.slice(0, start);
    const after = bio.slice(end);
    const needsNewline = before.length > 0 && !before.endsWith("\n");
    const insertion = (needsNewline ? "\n" : "") + "• ";
    const next = before + insertion + after;
    setBio(next);
    const cursor = start + insertion.length;
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(cursor, cursor);
    });
  }

  async function handleSave() {
    setSaving(true);
    const updates = {
      name, title, location,
      hourlyRate: Math.max(0, Number(rate) || 0),
      availability, bio, skills,
      languages: languages.split(",").map((l) => l.trim()).filter(Boolean),
      website: website.trim(), linkedin: linkedin.trim(), github: github.trim(),
      achievements,
    };
    try {
      const res = await fetch("/api/user/profile", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (res.ok) {
        const updated = await res.json();
        setSaved(true);
        onSave(updated);
        setTimeout(onClose, 1200);
      }
    } catch {}
    setSaving(false);
  }

  const AVAILABILITY_OPTIONS = [
    { value: "full-time" as Avail, label: "Available", color: "border-green-500 bg-green-50 text-green-700" },
    { value: "part-time" as Avail, label: "Part-time", color: "border-yellow-500 bg-yellow-50 text-yellow-700" },
    { value: "weekends" as Avail, label: "Weekends Only", color: "border-blue-500 bg-blue-50 text-blue-700" },
    { value: "not-available" as Avail, label: "Not Available", color: "border-gray-400 bg-gray-50 text-gray-600" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full sm:max-w-2xl sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col">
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
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
              <input value={name} onChange={(e) => setName(e.target.value)} required
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Professional Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Senior React Developer"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, Country"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Hourly Rate (₹/hr)</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 font-semibold text-sm">₹</span>
                <input type="number" value={rate} onChange={(e) => setRate(e.target.value)}
                  className="w-full pl-7 pr-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              </div>
            </div>
          </div>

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

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Professional Bio</label>
            <div className="rounded-xl border border-gray-200 focus-within:ring-2 focus-within:ring-green-500 focus-within:border-transparent overflow-hidden">
              {/* Formatting toolbar */}
              <div className="flex items-center gap-1 px-2 py-1.5 bg-gray-50 border-b border-gray-200">
                <button
                  type="button"
                  onClick={insertBullet}
                  title="Insert bullet point"
                  className="flex items-center gap-1.5 text-xs font-medium text-gray-600 hover:text-gray-900 hover:bg-gray-200 px-2 py-1 rounded transition-colors"
                >
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                    <circle cx="1.5" cy="6" r="1.5" fill="currentColor" stroke="none" />
                    <circle cx="1.5" cy="12" r="1.5" fill="currentColor" stroke="none" />
                    <circle cx="1.5" cy="18" r="1.5" fill="currentColor" stroke="none" />
                  </svg>
                  Bullet list
                </button>
              </div>
              <textarea
                ref={bioRef}
                rows={5}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-4 py-3 bg-gray-50 text-sm focus:outline-none resize-none leading-relaxed"
              />
            </div>
            <p className="text-xs text-gray-400 mt-1">{bio.length}/800 characters</p>
          </div>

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

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Languages Spoken</label>
            <input value={languages} onChange={(e) => setLanguages(e.target.value)} placeholder="e.g. English, Hindi, Tamil"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Website</label>
              <input value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://…"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">LinkedIn</label>
              <input value={linkedin} onChange={(e) => setLinkedin(e.target.value)} placeholder="https://linkedin.com/in/…"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">GitHub</label>
              <input value={github} onChange={(e) => setGithub(e.target.value)} placeholder="https://github.com/…"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Achievements</label>
            <div className="flex gap-2 mb-2">
              <input value={achievementInput} onChange={(e) => setAchievementInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addAchievement(); }}}
                placeholder="e.g. Won 1st place at a national hackathon"
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              <button type="button" onClick={addAchievement} className="px-4 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition">Add</button>
            </div>
            <div className="space-y-1.5 max-h-32 overflow-y-auto">
              {achievements.map((a, i) => (
                <div key={i} className="flex items-center justify-between gap-2 text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
                  <span className="text-gray-700">{a}</span>
                  <button type="button" onClick={() => removeAchievement(i)} className="text-gray-400 hover:text-red-500 transition-colors shrink-0">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-gray-100 shrink-0">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 ${saved ? "bg-green-100 text-green-700" : "bg-green-600 text-white hover:bg-green-700 disabled:opacity-60"}`}>
            {saved ? (
              <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>Saved!</>
            ) : saving ? "Saving…" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Add Portfolio Modal ───────────────────────────────────────────────────────

function AddPortfolioModal({ onClose, onAdd }: { onClose: () => void; onAdd: (item: PortfolioItem) => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    if (!title.trim()) { setError("Title is required."); return; }
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/user/profile/portfolio", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), description: description.trim(), thumbnailUrl: thumbnailUrl.trim() || null }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error?.message || "Failed to add project.");
        setSaving(false);
        return;
      }
      onAdd({ id: data.portfolioId, title: title.trim(), description: description.trim(), thumbnailUrl: thumbnailUrl.trim() || null });
      onClose();
    } catch {
      setError("Failed to add project.");
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="font-bold text-gray-900 text-base">Add Portfolio Project</h2>
            <p className="text-xs text-gray-400 mt-0.5">Showcase your work to potential clients</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Project Title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. E-commerce Platform Redesign"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description</label>
            <textarea rows={4} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What did you build and what impact did it have?"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Thumbnail URL <span className="text-gray-400 font-normal">(optional)</span></label>
            <input value={thumbnailUrl} onChange={(e) => setThumbnailUrl(e.target.value)} placeholder="https://…"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>
          {error && <p className="text-xs font-semibold text-red-500">{error}</p>}
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-gray-100 shrink-0">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition bg-green-600 text-white hover:bg-green-700 disabled:opacity-60">
            {saving ? "Adding…" : "Add Project"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Add Education Modal ───────────────────────────────────────────────────────

function AddEducationModal({ item, onClose, onSave }: { item?: EducationItem; onClose: () => void; onSave: (item: EducationItem) => void }) {
  const isEdit = !!item;
  const [degree, setDegree] = useState(item?.degree ?? "");
  const [institution, setInstitution] = useState(item?.institution ?? "");
  const [location, setLocation] = useState(item?.location ?? "");
  const [startDate, setStartDate] = useState(item?.startDate ?? "");
  const [endDate, setEndDate] = useState(item?.endDate ?? "");
  const [current, setCurrent] = useState(item?.current ?? false);
  const [gpa, setGpa] = useState(item?.gpa ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    if (!degree.trim() || !institution.trim()) { setError("Degree and institution are required."); return; }
    setSaving(true);
    setError("");
    try {
      const res = await fetch(isEdit ? `/api/user/profile/education/${item!.id}` : "/api/user/profile/education", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ degree: degree.trim(), institution: institution.trim(), location, startDate, endDate, current, gpa }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error?.message || "Failed to save education."); setSaving(false); return; }
      onSave({ id: isEdit ? item!.id : data.eduId, degree: degree.trim(), institution: institution.trim(), location, startDate, endDate, current, gpa });
      onClose();
    } catch {
      setError("Failed to save education.");
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="font-bold text-gray-900 text-base">{isEdit ? "Edit Education" : "Add Education"}</h2>
            <p className="text-xs text-gray-400 mt-0.5">Shown on your resume and public profile</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Degree / Program</label>
            <input value={degree} onChange={(e) => setDegree(e.target.value)} placeholder="e.g. Bachelor of Computer Science"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Institution</label>
            <input value={institution} onChange={(e) => setInstitution(e.target.value)} placeholder="e.g. Northeastern University"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location</label>
              <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, Country"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">GPA <span className="text-gray-400 font-normal">(optional)</span></label>
              <input value={gpa} onChange={(e) => setGpa(e.target.value)} placeholder="e.g. 3.8/4.0"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Start Date</label>
              <input value={startDate} onChange={(e) => setStartDate(e.target.value)} placeholder="e.g. 09/2019"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">End Date</label>
              <input value={endDate} onChange={(e) => setEndDate(e.target.value)} placeholder="e.g. 07/2022" disabled={current}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:opacity-50" />
            </div>
          </div>
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input type="checkbox" checked={current} onChange={(e) => setCurrent(e.target.checked)} className="w-4 h-4 accent-green-600 rounded" />
            <span className="text-sm font-medium text-gray-700">I currently study here</span>
          </label>
          {error && <p className="text-xs font-semibold text-red-500">{error}</p>}
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-gray-100 shrink-0">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition bg-green-600 text-white hover:bg-green-700 disabled:opacity-60">
            {saving ? "Saving…" : isEdit ? "Save Changes" : "Add Education"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Add / Edit Work Experience Modal ──────────────────────────────────────────

function AddWorkExperienceModal({ item, onClose, onSave }: { item?: WorkExperienceItem; onClose: () => void; onSave: (item: WorkExperienceItem) => void }) {
  const isEdit = !!item;
  const [title, setTitle] = useState(item?.title ?? "");
  const [company, setCompany] = useState(item?.company ?? "");
  const [location, setLocation] = useState(item?.location ?? "");
  const [startDate, setStartDate] = useState(item?.startDate ?? "");
  const [endDate, setEndDate] = useState(item?.endDate ?? "");
  const [current, setCurrent] = useState(item?.current ?? false);
  const [description, setDescription] = useState(item?.description ?? "");
  const [bulletInput, setBulletInput] = useState("");
  const [bullets, setBullets] = useState<string[]>(item?.bullets ?? []);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  function addBullet() {
    const v = bulletInput.trim();
    if (v) setBullets((prev) => [...prev, v]);
    setBulletInput("");
  }
  function removeBullet(i: number) { setBullets((prev) => prev.filter((_, idx) => idx !== i)); }

  async function handleSave() {
    if (!title.trim() || !company.trim()) { setError("Job title and company are required."); return; }
    setSaving(true);
    setError("");
    try {
      const res = await fetch(isEdit ? `/api/user/profile/experience/${item!.id}` : "/api/user/profile/experience", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim(), company: company.trim(), location, startDate, endDate, current, description: description.trim(), bullets }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error?.message || "Failed to save work experience."); setSaving(false); return; }
      onSave({ id: isEdit ? item!.id : data.expId, title: title.trim(), company: company.trim(), location, startDate, endDate, current, description: description.trim(), bullets });
      onClose();
    } catch {
      setError("Failed to save work experience.");
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="font-bold text-gray-900 text-base">{isEdit ? "Edit Work Experience" : "Add Work Experience"}</h2>
            <p className="text-xs text-gray-400 mt-0.5">Shown on your resume and public profile</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Job Title</label>
              <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Software Intern"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Company</label>
              <input value={company} onChange={(e) => setCompany(e.target.value)} placeholder="e.g. Salesforce"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Location</label>
            <input value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, Country"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Start Date</label>
              <input value={startDate} onChange={(e) => setStartDate(e.target.value)} placeholder="e.g. 06/2021"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">End Date</label>
              <input value={endDate} onChange={(e) => setEndDate(e.target.value)} placeholder="e.g. 12/2021" disabled={current}
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent disabled:opacity-50" />
            </div>
          </div>
          <label className="flex items-center gap-2.5 cursor-pointer select-none">
            <input type="checkbox" checked={current} onChange={(e) => setCurrent(e.target.checked)} className="w-4 h-4 accent-green-600 rounded" />
            <span className="text-sm font-medium text-gray-700">I currently work here</span>
          </label>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Description <span className="text-gray-400 font-normal">(optional)</span></label>
            <textarea rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="One or two lines about the company or role"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Key Achievements</label>
            <div className="flex gap-2 mb-2">
              <input value={bulletInput} onChange={(e) => setBulletInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addBullet(); }}}
                placeholder="e.g. Resolved 20 assigned job requests"
                className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
              <button type="button" onClick={addBullet} className="px-4 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition">Add</button>
            </div>
            <div className="space-y-1.5 max-h-32 overflow-y-auto">
              {bullets.map((b, i) => (
                <div key={i} className="flex items-center justify-between gap-2 text-sm bg-gray-50 border border-gray-200 rounded-xl px-3 py-2">
                  <span className="text-gray-700">{b}</span>
                  <button type="button" onClick={() => removeBullet(i)} className="text-gray-400 hover:text-red-500 transition-colors shrink-0">
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" /></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
          {error && <p className="text-xs font-semibold text-red-500">{error}</p>}
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-gray-100 shrink-0">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition bg-green-600 text-white hover:bg-green-700 disabled:opacity-60">
            {saving ? "Saving…" : isEdit ? "Save Changes" : "Add Experience"}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Add / Edit Certification Modal ────────────────────────────────────────────

function AddCertificationModal({ item, onClose, onSave }: { item?: CertificationItem; onClose: () => void; onSave: (item: CertificationItem) => void }) {
  const isEdit = !!item;
  const [name, setName] = useState(item?.name ?? "");
  const [issuer, setIssuer] = useState(item?.issuer ?? "");
  const [date, setDate] = useState(item?.date ?? "");
  const [url, setUrl] = useState(item?.url ?? "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSave() {
    if (!name.trim()) { setError("Certification name is required."); return; }
    setSaving(true);
    setError("");
    try {
      const res = await fetch(isEdit ? `/api/user/profile/certifications/${item!.id}` : "/api/user/profile/certifications", {
        method: isEdit ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), issuer: issuer.trim(), date: date.trim(), url: url.trim() }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error?.message || "Failed to save certification."); setSaving(false); return; }
      onSave({ id: isEdit ? item!.id : data.certId, name: name.trim(), issuer: issuer.trim(), date: date.trim(), url: url.trim() });
      onClose();
    } catch {
      setError("Failed to save certification.");
      setSaving(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-3xl shadow-2xl max-h-[92vh] flex flex-col">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 shrink-0">
          <div>
            <h2 className="font-bold text-gray-900 text-base">{isEdit ? "Edit Certification" : "Add Certification"}</h2>
            <p className="text-xs text-gray-400 mt-0.5">Shown on your resume and public profile</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        <div className="overflow-y-auto flex-1 px-6 py-5 space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Certification Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. AWS Certified Developer"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Issuer</label>
              <input value={issuer} onChange={(e) => setIssuer(e.target.value)} placeholder="e.g. Amazon Web Services"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date</label>
              <input value={date} onChange={(e) => setDate(e.target.value)} placeholder="e.g. 2023"
                className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Credential URL <span className="text-gray-400 font-normal">(optional)</span></label>
            <input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
          </div>
          {error && <p className="text-xs font-semibold text-red-500">{error}</p>}
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-gray-100 shrink-0">
          <button type="button" onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
            Cancel
          </button>
          <button onClick={handleSave} disabled={saving}
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold transition bg-green-600 text-white hover:bg-green-700 disabled:opacity-60">
            {saving ? "Saving…" : isEdit ? "Save Changes" : "Add Certification"}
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
  const [showAddPortfolio, setShowAddPortfolio] = useState(false);
  const [educationModal, setEducationModal] = useState<"none" | "add" | EducationItem>("none");
  const [experienceModal, setExperienceModal] = useState<"none" | "add" | WorkExperienceItem>("none");
  const [certificationModal, setCertificationModal] = useState<"none" | "add" | CertificationItem>("none");
  const [removingPortfolioId, setRemovingPortfolioId] = useState<string | null>(null);
  const [removingEduId, setRemovingEduId] = useState<string | null>(null);
  const [removingExpId, setRemovingExpId] = useState<string | null>(null);
  const [removingCertId, setRemovingCertId] = useState<string | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [reviewSummary, setReviewSummary] = useState<ReviewSummary | null>(null);
  const [jobs, setJobs] = useState<Job[]>([]);
  const [proposals, setProposals] = useState<Proposal[]>([]);
  const [navBadges, setNavBadges] = useState<NavBadges | null>(null);
  const [loading, setLoading] = useState(true);
  const [bannerError, setBannerError] = useState(false);
  const [shareLabel, setShareLabel] = useState("Share");

  function shareProfile() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const text = profile ? `Check out ${profile.name}'s profile on WinkGetJob` : "Check out this profile on WinkGetJob";

    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({ title: profile?.name || "WinkGetJob Profile", text, url }).catch(() => {});
      return;
    }

    const showCopied = () => { setShareLabel("Copied!"); setTimeout(() => setShareLabel("Share"), 2000); };
    const copyViaTextarea = () => {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showCopied();
    };
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(url).then(showCopied).catch(copyViaTextarea);
    } else {
      copyViaTextarea();
    }
  }

  async function removePortfolioItem(portfolioId: string) {
    setRemovingPortfolioId(portfolioId);
    try {
      const res = await fetch(`/api/user/profile/portfolio/${portfolioId}`, { method: "DELETE" });
      if (res.ok) {
        setProfile((prev) => prev ? { ...prev, portfolio: prev.portfolio.filter((p) => p.id !== portfolioId) } : prev);
      }
    } catch {}
    setRemovingPortfolioId(null);
  }

  async function removeEducationItem(eduId: string) {
    setRemovingEduId(eduId);
    try {
      const res = await fetch(`/api/user/profile/education/${eduId}`, { method: "DELETE" });
      if (res.ok) {
        setProfile((prev) => prev ? { ...prev, education: prev.education.filter((e) => e.id !== eduId) } : prev);
      }
    } catch {}
    setRemovingEduId(null);
  }

  async function removeWorkExperienceItem(expId: string) {
    setRemovingExpId(expId);
    try {
      const res = await fetch(`/api/user/profile/experience/${expId}`, { method: "DELETE" });
      if (res.ok) {
        setProfile((prev) => prev ? { ...prev, workExperience: prev.workExperience.filter((w) => w.id !== expId) } : prev);
      }
    } catch {}
    setRemovingExpId(null);
  }

  async function removeCertificationItem(certId: string) {
    setRemovingCertId(certId);
    try {
      const res = await fetch(`/api/user/profile/certifications/${certId}`, { method: "DELETE" });
      if (res.ok) {
        setProfile((prev) => prev ? { ...prev, certifications: prev.certifications.filter((c) => c.id !== certId) } : prev);
      }
    } catch {}
    setRemovingCertId(null);
  }

  useEffect(() => {
    Promise.all([
      fetch("/api/user/profile").then((r) => r.json()),
      fetch("/api/user/reviews/received").then((r) => r.json()),
      fetch("/api/user/jobs").then((r) => r.json()),
      fetch("/api/user/proposals").then((r) => r.json()),
      fetch("/api/user/dashboard").then((r) => r.json()),
    ])
      .then(([prof, rev, jobsData, propsData, dash]) => {
        setProfile(prof);
        setReviews(
          (rev.data ?? []).map((r: Review & { reviewerName?: string }) => {
            const reviewerName = r.reviewer || r.reviewerName || "Employer";
            return {
              ...r,
              reviewer: reviewerName,
              reviewerInitials: r.reviewerInitials || initialsFromName(reviewerName),
              reviewerColor: r.reviewerColor || avatarColorForName(reviewerName),
              date: r.date
                ? new Date(r.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })
                : "",
            };
          }),
        );
        setReviewSummary(rev.summary ?? null);
        setJobs(jobsData.data ?? []);
        setProposals(propsData.data ?? []);
        setNavBadges(dash.navBadges ?? null);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 max-w-[900px]">
        <Skeleton className="h-[480px]" />
        <Skeleton className="h-40" />
        <Skeleton className="h-36" />
        <Skeleton className="h-80" />
      </div>
    );
  }

  if (!profile) return null;

  const initials = profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  const activeJobs = jobs.filter((j) => j.status === "active");
  const completedJobs = jobs.filter((j) => j.status === "completed");

  const shortcuts = [
    { label: "Resume", icon: "📄", href: "/dashboard/resume", color: "bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100", badge: 0, desc: "Auto-generated" },
    { label: "My Jobs", icon: "💼", href: "/dashboard/jobs", color: "bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100", badge: navBadges?.myJobs ?? 0, desc: `${navBadges?.myJobs ?? 0} active` },
    { label: "Proposals", icon: "📄", href: "/dashboard/proposals", color: "bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100", badge: navBadges?.proposals ?? 0, desc: `${navBadges?.proposals ?? 0} pending` },
    { label: "Earnings", icon: "💰", href: "/dashboard/earnings", color: "bg-green-50 text-green-700 border-green-200 hover:bg-green-100", badge: 0, desc: `₹${(profile.earningsSummary.totalEarned / 100000).toFixed(1)}L total` },
    { label: "Work Tracking", icon: "⏱", href: "/dashboard/work-tracking", color: "bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100", badge: navBadges?.workTracking ?? 0, desc: `${navBadges?.workTracking ?? 0} overdue` },
    { label: "Messages", icon: "💬", href: "/dashboard/messages", color: "bg-pink-50 text-pink-700 border-pink-200 hover:bg-pink-100", badge: navBadges?.messages ?? 0, desc: `${navBadges?.messages ?? 0} unread` },
    { label: "Reviews", icon: "⭐", href: "/dashboard/reviews", color: "bg-yellow-50 text-yellow-700 border-yellow-200 hover:bg-yellow-100", badge: navBadges?.reviews ?? 0, desc: `${navBadges?.reviews ?? 0} pending` },
  ];

  const statCards = [
    { label: "Jobs Done", value: String(profile.stats.jobsDone) },
    { label: "Repeat Clients", value: String(profile.stats.repeatClients) },
    { label: "On-time Rate", value: `${profile.stats.onTimeRate}%` },
    { label: "Avg Rating", value: String(profile.stats.avgRating) },
  ];

  const historyItems = historyTab === "active" ? activeJobs : historyTab === "completed" ? completedJobs : [];

  return (
    <div className="space-y-6 max-w-[900px]">
      {/* ── Profile Card ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Banner */}
        <div className="h-36 relative overflow-hidden bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500">
          {profile.bannerUrl && !bannerError ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={resolveMediaUrl(profile.bannerUrl)}
              alt="Cover"
              className="absolute inset-0 w-full h-full object-cover"
              onError={() => setBannerError(true)}
            />
          ) : (
            <div className="absolute inset-0 opacity-20"
              style={{ backgroundImage: "radial-gradient(circle at 25% 50%, white 1px, transparent 1px), radial-gradient(circle at 75% 20%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
          )}
        </div>

        <div className="px-6 pb-6 pt-2">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 mb-5">
            <div className="relative -mt-12 shrink-0 self-start">
              <ProfileAvatar
                avatarUrl={profile.avatarUrl}
                initials={initials}
                avatarColor="bg-gradient-to-br from-green-500 to-emerald-600"
                className="w-20 h-20 rounded-2xl ring-4 ring-white shadow-lg"
                textClassName="text-2xl font-extrabold"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <h1 className="text-xl font-extrabold text-gray-900">{profile.name}</h1>
                {profile.isTopRated && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full">
                    <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Top Rated
                  </span>
                )}
              </div>
              <p className="text-gray-500 text-sm mt-1">{profile.title}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-gray-400 flex-wrap">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  {profile.location}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Member since {profile.memberSince}
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Responds {profile.responseTime}
                </span>
              </div>
            </div>

            <div className="flex gap-2 shrink-0">
              <button onClick={() => setShowEdit(true)} className="text-sm font-semibold text-gray-700 border border-gray-200 px-4 py-2 rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                Edit Profile
              </button>
              <button onClick={shareProfile} className="text-sm font-semibold bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition-colors flex items-center gap-1.5">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                {shareLabel}
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3 flex-wrap mb-5">
            <div className="flex items-center gap-2">
              <StarRating rating={Math.round(profile.rating)} size="md" />
              <span className="font-extrabold text-gray-900">{profile.rating}</span>
              <span className="text-sm text-gray-400">({profile.totalReviews} reviews)</span>
            </div>
            <span className="w-px h-5 bg-gray-200" />
            <span className="text-sm font-semibold text-green-700 bg-green-50 px-3 py-1 rounded-full">{profile.hourlyRate ? formatRate(String(profile.hourlyRate)) : "Rate not set"}</span>
            <span className="text-sm text-gray-500">·</span>
            <span className="text-sm text-gray-500">{availabilityLabel(profile.availability)}</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            {statCards.map((s) => (
              <div key={s.label} className="bg-gray-50 rounded-xl px-4 py-3 text-center">
                <p className="text-xl font-extrabold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mb-5">
            <h3 className="text-sm font-bold text-gray-900 mb-2">About</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{profile.bio}</p>
          </div>

          <div className="mb-5">
            <h3 className="text-sm font-bold text-gray-900 mb-3">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span key={skill} className="text-sm font-medium text-gray-700 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-xl hover:border-green-200 hover:bg-green-50 hover:text-green-700 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-gray-900 mb-4">Performance</h3>
            <div className="flex items-center gap-8 flex-wrap">
              <SuccessRing value={profile.stats.jobSuccessRate} label="Job Success" color="#16a34a" />
              <SuccessRing value={profile.stats.onTimeDelivery} label="On-time Delivery" color="#2563eb" />
              <SuccessRing value={profile.stats.clientSatisfaction} label="Client Satisfaction" color="#7c3aed" />
              <SuccessRing value={profile.stats.budgetAdherence} label="Budget Adherence" color="#d97706" />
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
          {shortcuts.map((item) => (
            <Link key={item.label} href={item.href}
              className={`relative flex flex-col items-center text-center p-3 rounded-xl border transition-all ${item.color}`}>
              {item.badge > 0 && (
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
            { label: "Total Earned", value: fmt(profile.earningsSummary.totalEarned), icon: "💰", color: "text-gray-900" },
            { label: "This Month", value: fmt(profile.earningsSummary.thisMonth), icon: "📅", color: "text-green-700" },
            { label: "Available Balance", value: fmt(profile.earningsSummary.availableBalance), icon: "⏳", color: "text-orange-600" },
            { label: "In Escrow", value: fmt(profile.earningsSummary.inEscrow), icon: "🔒", color: "text-blue-700" },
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

        <div className="flex border-b border-gray-100">
          {([
            { key: "active", label: "Active", count: activeJobs.length },
            { key: "completed", label: "Completed", count: completedJobs.length },
            { key: "proposals", label: "Proposals", count: proposals.length },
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
          {historyTab !== "proposals" ? (
            historyItems.length > 0 ? historyItems.map((job) => (
              <div key={job.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/60 transition-colors">
                <div className={`w-10 h-10 rounded-xl ${job.clientBg} flex items-center justify-center font-bold text-xs shrink-0`}>
                  {job.clientInitials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{job.title}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{job.clientName} · {job.budgetType} · {job.deadline}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-sm font-bold text-gray-700">{job.budget}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                    job.status === "active" ? "bg-green-100 text-green-700" :
                    job.status === "completed" ? "bg-gray-100 text-gray-600" :
                    "bg-red-100 text-red-600"
                  }`}>
                    {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                  </span>
                </div>
              </div>
            )) : (
              <div className="px-6 py-10 text-center">
                <p className="text-gray-400 text-sm">No {historyTab} jobs at the moment.</p>
              </div>
            )
          ) : (
            proposals.length > 0 ? proposals.map((p) => (
              <div key={p.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50/60 transition-colors">
                <div className={`w-10 h-10 rounded-xl ${p.clientBg} flex items-center justify-center font-bold text-xs shrink-0`}>
                  {p.clientInitials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{p.jobTitle}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{p.clientName} · {p.budgetType} · {p.submittedOn}</p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-sm font-bold text-gray-700">{p.bidAmount}</span>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${p.tag}`}>{p.tagLabel}</span>
                </div>
              </div>
            )) : (
              <div className="px-6 py-10 text-center">
                <p className="text-gray-400 text-sm">No proposals at the moment.</p>
                <Link href="/jobs" className="inline-block mt-3 text-sm font-semibold text-green-600 hover:text-green-700">Browse Jobs →</Link>
              </div>
            )
          )}
        </div>
      </div>

      {/* ── Portfolio + Reviews Tabs ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-gray-100">
          {(["portfolio", "reviews"] as const).map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`flex-1 sm:flex-none sm:px-8 py-4 text-sm font-semibold transition-colors capitalize relative ${activeTab === tab ? "text-green-700" : "text-gray-500 hover:text-gray-700"}`}>
              {tab === "portfolio" ? "Portfolio" : `Reviews (${reviewSummary?.totalReviews ?? reviews.length})`}
              {activeTab === tab && <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full" />}
            </button>
          ))}
        </div>

        {activeTab === "portfolio" && (
          <div className="p-5">
            <div className="flex items-center justify-end mb-4">
              <button onClick={() => setShowAddPortfolio(true)}
                className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3.5 py-2 rounded-xl transition-colors flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                Add Project
              </button>
            </div>
            {profile.portfolio.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-gray-400 text-sm">No portfolio projects yet.</p>
                <p className="text-xs text-gray-400 mt-1">Add your best work to stand out to employers.</p>
              </div>
            ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              {profile.portfolio.map((project, i) => {
                const style = PORTFOLIO_STYLES[i % PORTFOLIO_STYLES.length];
                return (
                  <div key={project.id} className="group border border-gray-100 rounded-2xl overflow-hidden hover:shadow-md hover:border-gray-200 transition-all duration-200">
                    <div className={`h-36 relative overflow-hidden ${project.thumbnailUrl ? "" : `bg-gradient-to-br ${style.gradient} flex items-center justify-center`}`}>
                      {project.thumbnailUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={resolveMediaUrl(project.thumbnailUrl)} alt={project.title} className="absolute inset-0 w-full h-full object-cover" />
                      ) : (
                        <>
                          <div className="absolute inset-0 opacity-10"
                            style={{ backgroundImage: "repeating-linear-gradient(45deg, white 0, white 1px, transparent 0, transparent 50%)", backgroundSize: "20px 20px" }} />
                          <span className="text-5xl">{style.symbol}</span>
                        </>
                      )}
                      <button
                        onClick={() => removePortfolioItem(project.id)}
                        disabled={removingPortfolioId === project.id}
                        title="Remove project"
                        className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/40 hover:bg-black/60 disabled:opacity-60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                    <div className="p-4">
                      <h4 className="font-semibold text-gray-900 mb-1 group-hover:text-green-700 transition-colors">{project.title}</h4>
                      <p className="text-xs text-gray-400 leading-relaxed mb-3 line-clamp-2">{project.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            )}
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="divide-y divide-gray-50">
            {reviewSummary && (
              <div className="px-5 py-5 flex items-center gap-6">
                <div className="text-center">
                  <p className="text-4xl font-extrabold text-gray-900">{reviewSummary.averageRating.toFixed(1)}</p>
                  <StarRating rating={Math.round(reviewSummary.averageRating)} size="md" />
                  <p className="text-xs text-gray-400 mt-1">{reviewSummary.totalReviews} reviews</p>
                </div>
                <div className="flex-1 space-y-1.5">
                  {[5, 4, 3, 2, 1].map((star) => {
                    const count = reviewSummary.distribution[String(star)] ?? 0;
                    const pct = reviewSummary.totalReviews > 0 ? Math.round((count / reviewSummary.totalReviews) * 100) : 0;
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
            )}

            {reviews.map((review) => (
              <div key={review.id} className="px-5 py-5 hover:bg-gray-50/60 transition-colors">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full ${review.reviewerColor} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                    {review.reviewerInitials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{review.reviewer}</p>
                        <p className="text-xs text-gray-400">{review.reviewerRole}</p>
                      </div>
                      <span className="text-xs text-gray-400 shrink-0">{review.date}</span>
                    </div>
                    <div className="mb-2"><StarRating rating={review.rating} /></div>
                    <p className="text-sm text-gray-600 leading-relaxed">{review.feedback}</p>
                    {review.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {review.tags.map((tag) => (
                          <span key={tag} className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full">{tag}</span>
                        ))}
                      </div>
                    )}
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

      {/* ── Resume Details: Education / Experience / Certifications ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-1">
          <div>
            <h3 className="text-sm font-bold text-gray-900">Resume Details</h3>
            <p className="text-xs text-gray-400 mt-0.5">Powers your auto-generated resume — see it on the <Link href="/dashboard/resume" className="text-green-600 hover:underline font-medium">Resume page</Link>.</p>
          </div>
        </div>

        {/* Work Experience */}
        <div id="work-experience" className="mt-5 scroll-mt-24">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-gray-800">Work Experience</h4>
            <button onClick={() => setExperienceModal("add")}
              className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Add
            </button>
          </div>
          {profile.workExperience.length === 0 ? (
            <p className="text-sm text-gray-400 py-2">No work experience added yet.</p>
          ) : (
            <div className="space-y-3">
              {profile.workExperience.map((exp) => (
                <div key={exp.id} className="group flex items-start justify-between gap-3 border border-gray-100 rounded-xl px-4 py-3 hover:border-gray-200 transition-colors">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{exp.title}</p>
                    <p className="text-xs text-green-600 font-medium">{exp.company}{exp.location ? ` · ${exp.location}` : ""}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{[exp.startDate, exp.current ? "Present" : exp.endDate].filter(Boolean).join(" – ")}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setExperienceModal(exp)} className="text-gray-300 hover:text-green-600 transition-colors p-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </button>
                    <button
                      onClick={() => removeWorkExperienceItem(exp.id)}
                      disabled={removingExpId === exp.id}
                      className="text-gray-300 hover:text-red-500 disabled:opacity-50 transition-colors p-1"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Education */}
        <div id="education" className="mt-6 scroll-mt-24">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-gray-800">Education</h4>
            <button onClick={() => setEducationModal("add")}
              className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Add
            </button>
          </div>
          {profile.education.length === 0 ? (
            <p className="text-sm text-gray-400 py-2">No education added yet.</p>
          ) : (
            <div className="space-y-3">
              {profile.education.map((edu) => (
                <div key={edu.id} className="group flex items-start justify-between gap-3 border border-gray-100 rounded-xl px-4 py-3 hover:border-gray-200 transition-colors">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{edu.degree}</p>
                    <p className="text-xs text-green-600 font-medium">{edu.institution}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{[[edu.startDate, edu.current ? "Present" : edu.endDate].filter(Boolean).join(" – "), edu.location].filter(Boolean).join(" · ")}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setEducationModal(edu)} className="text-gray-300 hover:text-green-600 transition-colors p-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </button>
                    <button
                      onClick={() => removeEducationItem(edu.id)}
                      disabled={removingEduId === edu.id}
                      className="text-gray-300 hover:text-red-500 disabled:opacity-50 transition-colors p-1"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Certifications */}
        <div id="certifications" className="mt-6 scroll-mt-24">
          <div className="flex items-center justify-between mb-3">
            <h4 className="text-sm font-semibold text-gray-800">Certifications</h4>
            <button onClick={() => setCertificationModal("add")}
              className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Add
            </button>
          </div>
          {profile.certifications.length === 0 ? (
            <p className="text-sm text-gray-400 py-2">No certifications added yet.</p>
          ) : (
            <div className="space-y-3">
              {profile.certifications.map((cert) => (
                <div key={cert.id} className="group flex items-start justify-between gap-3 border border-gray-100 rounded-xl px-4 py-3 hover:border-gray-200 transition-colors">
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900">{cert.name}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{[cert.issuer, cert.date].filter(Boolean).join(" · ")}</p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button onClick={() => setCertificationModal(cert)} className="text-gray-300 hover:text-green-600 transition-colors p-1">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                    </button>
                    <button
                      onClick={() => removeCertificationItem(cert.id)}
                      disabled={removingCertId === cert.id}
                      className="text-gray-300 hover:text-red-500 disabled:opacity-50 transition-colors p-1"
                    >
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {showEdit && (
        <EditProfileModal
          profile={profile}
          onClose={() => setShowEdit(false)}
          onSave={(updated) => setProfile((prev) => (prev ? { ...prev, ...updated } : prev))}
        />
      )}

      {showAddPortfolio && (
        <AddPortfolioModal
          onClose={() => setShowAddPortfolio(false)}
          onAdd={(item) => setProfile((prev) => (prev ? { ...prev, portfolio: [...prev.portfolio, item] } : prev))}
        />
      )}

      {educationModal !== "none" && (
        <AddEducationModal
          item={typeof educationModal === "object" ? educationModal : undefined}
          onClose={() => setEducationModal("none")}
          onSave={(item) => setProfile((prev) => {
            if (!prev) return prev;
            const exists = prev.education.some((e) => e.id === item.id);
            return { ...prev, education: exists ? prev.education.map((e) => (e.id === item.id ? item : e)) : [...prev.education, item] };
          })}
        />
      )}

      {experienceModal !== "none" && (
        <AddWorkExperienceModal
          item={typeof experienceModal === "object" ? experienceModal : undefined}
          onClose={() => setExperienceModal("none")}
          onSave={(item) => setProfile((prev) => {
            if (!prev) return prev;
            const exists = prev.workExperience.some((w) => w.id === item.id);
            return { ...prev, workExperience: exists ? prev.workExperience.map((w) => (w.id === item.id ? item : w)) : [...prev.workExperience, item] };
          })}
        />
      )}

      {certificationModal !== "none" && (
        <AddCertificationModal
          item={typeof certificationModal === "object" ? certificationModal : undefined}
          onClose={() => setCertificationModal("none")}
          onSave={(item) => setProfile((prev) => {
            if (!prev) return prev;
            const exists = prev.certifications.some((c) => c.id === item.id);
            return { ...prev, certifications: exists ? prev.certifications.map((c) => (c.id === item.id ? item : c)) : [...prev.certifications, item] };
          })}
        />
      )}
    </div>
  );
}
