"use client";

import { useState } from "react";

type Tab = "profile" | "account" | "notifications" | "privacy" | "billing";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "profile", label: "Profile", icon: "👤" },
  { id: "account", label: "Account", icon: "⚙️" },
  { id: "notifications", label: "Notifications", icon: "🔔" },
  { id: "privacy", label: "Privacy", icon: "🔒" },
  { id: "billing", label: "Billing", icon: "💳" },
];

type Toggle = { label: string; sub: string; key: string };

const NOTIFICATION_TOGGLES: Toggle[] = [
  { label: "New job alerts", sub: "Get notified when a matching job is posted", key: "jobAlerts" },
  { label: "Proposal updates", sub: "When an employer views or responds to your proposal", key: "proposalUpdates" },
  { label: "Payment notifications", sub: "When funds are credited or withdrawn", key: "payments" },
  { label: "New messages", sub: "When you receive a message from an employer", key: "messages" },
  { label: "Job reminders", sub: "Deadline reminders for active projects", key: "reminders" },
  { label: "Platform updates", sub: "Product news and feature announcements", key: "platform" },
  { label: "Marketing emails", sub: "Tips, success stories, and promotional offers", key: "marketing" },
];

const PRIVACY_TOGGLES: Toggle[] = [
  { label: "Profile visibility", sub: "Make your profile visible to employers", key: "profileVisible" },
  { label: "Show online status", sub: "Let employers see when you're online", key: "onlineStatus" },
  { label: "Show earnings badge", sub: "Display your total earnings on your profile", key: "earningsBadge" },
  { label: "Two-factor authentication", sub: "Add an extra layer of security to your account", key: "twoFactor" },
  { label: "Login activity alerts", sub: "Get notified of new logins to your account", key: "loginAlerts" },
];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "Rahul Sharma",
    email: "rahul.sharma@email.com",
    phone: "+91 98765 43210",
    title: "Full-Stack React & Node.js Developer",
    bio: "5+ years building scalable web apps for startups and enterprises. Passionate about clean code, great UX, and fast delivery.",
    skills: "React, Next.js, Node.js, TypeScript, MongoDB, PostgreSQL",
    hourlyRate: "1200",
    location: "Bengaluru, Karnataka",
    website: "https://rahulsharma.dev",
    linkedin: "linkedin.com/in/rahulsharma",
    github: "github.com/rahulsharma",
    availability: "full-time",
    experience: "5-7",
  });

  const [toggles, setToggles] = useState<Record<string, boolean>>({
    jobAlerts: true, proposalUpdates: true, payments: true, messages: true,
    reminders: true, platform: false, marketing: false,
    profileVisible: true, onlineStatus: true, earningsBadge: false,
    twoFactor: false, loginAlerts: true,
  });

  const [account, setAccount] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });

  function handleProfileChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  }

  const inputClass = "w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1.5";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-gray-900">Settings</h1>
        <p className="text-sm text-gray-500 mt-0.5">Manage your account preferences and profile</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar tabs */}
        <div className="lg:col-span-1">
          <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm p-2 space-y-0.5">
            {TABS.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
                  activeTab === t.id ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50"
                }`}
              >
                <span>{t.icon}</span>
                {t.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSave}>

            {/* ── PROFILE ── */}
            {activeTab === "profile" && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
                <h2 className="font-bold text-gray-900 text-lg">Public Profile</h2>

                {/* Avatar */}
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-extrabold text-xl shadow-sm">
                    RS
                  </div>
                  <div>
                    <button type="button" className="text-sm font-semibold text-green-600 hover:underline">Upload photo</button>
                    <p className="text-xs text-gray-400 mt-0.5">JPG, PNG or GIF · Max 2MB</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full name</label>
                    <input type="text" name="fullName" value={profile.fullName} onChange={handleProfileChange} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Professional title</label>
                    <input type="text" name="title" value={profile.title} onChange={handleProfileChange} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Location</label>
                    <input type="text" name="location" value={profile.location} onChange={handleProfileChange} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Hourly rate (₹/hr)</label>
                    <input type="number" name="hourlyRate" value={profile.hourlyRate} onChange={handleProfileChange} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Availability</label>
                    <select name="availability" value={profile.availability} onChange={handleProfileChange} className={`${inputClass} appearance-none`}>
                      <option value="full-time">Full-time</option>
                      <option value="part-time">Part-time</option>
                      <option value="weekends">Weekends only</option>
                      <option value="not-available">Not available</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Years of experience</label>
                    <select name="experience" value={profile.experience} onChange={handleProfileChange} className={`${inputClass} appearance-none`}>
                      <option value="0-1">0–1 years</option>
                      <option value="1-3">1–3 years</option>
                      <option value="3-5">3–5 years</option>
                      <option value="5-7">5–7 years</option>
                      <option value="7+">7+ years</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className={labelClass}>Bio</label>
                  <textarea name="bio" rows={4} value={profile.bio} onChange={handleProfileChange} className={`${inputClass} resize-none`} />
                </div>
                <div>
                  <label className={labelClass}>Skills <span className="text-gray-400 font-normal">(comma separated)</span></label>
                  <input type="text" name="skills" value={profile.skills} onChange={handleProfileChange} className={inputClass} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className={labelClass}>Website</label>
                    <input type="url" name="website" value={profile.website} onChange={handleProfileChange} placeholder="https://" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>LinkedIn</label>
                    <input type="text" name="linkedin" value={profile.linkedin} onChange={handleProfileChange} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>GitHub</label>
                    <input type="text" name="github" value={profile.github} onChange={handleProfileChange} className={inputClass} />
                  </div>
                </div>
              </div>
            )}

            {/* ── ACCOUNT ── */}
            {activeTab === "account" && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
                <h2 className="font-bold text-gray-900 text-lg">Account Details</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Email address</label>
                    <input type="email" name="email" value={profile.email} onChange={handleProfileChange} className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Phone number</label>
                    <input type="tel" name="phone" value={profile.phone} onChange={handleProfileChange} className={inputClass} />
                  </div>
                </div>

                <hr className="border-gray-100" />
                <h3 className="font-semibold text-gray-800">Change Password</h3>
                <div className="space-y-4">
                  <div>
                    <label className={labelClass}>Current password</label>
                    <input type="password" value={account.currentPassword} onChange={(e) => setAccount((p) => ({ ...p, currentPassword: e.target.value }))} placeholder="Enter current password" className={inputClass} />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>New password</label>
                      <input type="password" value={account.newPassword} onChange={(e) => setAccount((p) => ({ ...p, newPassword: e.target.value }))} placeholder="Min. 8 characters" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Confirm new password</label>
                      <input type="password" value={account.confirmPassword} onChange={(e) => setAccount((p) => ({ ...p, confirmPassword: e.target.value }))} placeholder="Re-enter password" className={inputClass} />
                    </div>
                  </div>
                </div>

                <hr className="border-gray-100" />
                <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                  <h3 className="font-semibold text-red-700 mb-1">Danger Zone</h3>
                  <p className="text-sm text-red-500 mb-3">Permanently delete your account and all associated data. This action cannot be undone.</p>
                  <button type="button" className="text-sm font-semibold text-red-600 border border-red-200 bg-white hover:bg-red-50 px-4 py-2 rounded-xl transition-colors">
                    Delete Account
                  </button>
                </div>
              </div>
            )}

            {/* ── NOTIFICATIONS ── */}
            {activeTab === "notifications" && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-2">
                <h2 className="font-bold text-gray-900 text-lg mb-4">Notification Preferences</h2>
                {NOTIFICATION_TOGGLES.map((t) => (
                  <div key={t.key} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{t.label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{t.sub}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setToggles((prev) => ({ ...prev, [t.key]: !prev[t.key] }))}
                      className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${toggles[t.key] ? "bg-green-600" : "bg-gray-200"}`}
                    >
                      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${toggles[t.key] ? "translate-x-5" : "translate-x-0"}`} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* ── PRIVACY ── */}
            {activeTab === "privacy" && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-2">
                <h2 className="font-bold text-gray-900 text-lg mb-4">Privacy & Security</h2>
                {PRIVACY_TOGGLES.map((t) => (
                  <div key={t.key} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{t.label}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{t.sub}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setToggles((prev) => ({ ...prev, [t.key]: !prev[t.key] }))}
                      className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${toggles[t.key] ? "bg-green-600" : "bg-gray-200"}`}
                    >
                      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${toggles[t.key] ? "translate-x-5" : "translate-x-0"}`} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* ── BILLING ── */}
            {activeTab === "billing" && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
                <h2 className="font-bold text-gray-900 text-lg">Billing & Payouts</h2>

                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Linked Bank Account</h3>
                  <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-2xl p-4">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🏦</span>
                      <div>
                        <p className="font-semibold text-gray-900 text-sm">ICICI Bank</p>
                        <p className="text-xs text-gray-400">Account ending in ****4321 · Rahul Sharma</p>
                      </div>
                    </div>
                    <span className="text-xs font-semibold bg-green-100 text-green-700 px-2.5 py-1 rounded-full">Primary</span>
                  </div>
                  <button type="button" className="mt-3 text-sm font-semibold text-green-600 hover:underline">+ Add bank account</button>
                </div>

                <hr className="border-gray-100" />
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">UPI ID</h3>
                  <div className="flex gap-3">
                    <input type="text" defaultValue="rahul.sharma@icici" className={`${inputClass} flex-1`} />
                    <button type="button" className="px-4 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition whitespace-nowrap">Verify</button>
                  </div>
                </div>

                <hr className="border-gray-100" />
                <div>
                  <h3 className="text-sm font-semibold text-gray-700 mb-3">Current Plan</h3>
                  <div className="bg-green-50 border border-green-100 rounded-2xl p-4 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-green-800">Free Plan</p>
                      <p className="text-xs text-green-600 mt-0.5">10% platform fee · Basic features</p>
                    </div>
                    <button type="button" className="text-sm font-semibold bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition">
                      Upgrade to Pro
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Save button */}
            {activeTab !== "billing" && (
              <div className="flex items-center justify-end gap-3 mt-5">
                {saved && (
                  <span className="text-sm text-green-600 font-medium flex items-center gap-1.5">
                    ✓ Changes saved
                  </span>
                )}
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all"
                >
                  Save Changes
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}
