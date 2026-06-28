"use client";

import { useState, useEffect, useRef } from "react";
import { resolveMediaUrl } from "@/lib/mediaUrl";
import { normalizePhoneInput, isValidPhoneInput } from "@/lib/formatBudget";

type Tab = "profile" | "account" | "notifications" | "privacy" | "billing";

const TABS: { id: Tab; label: string; icon: string }[] = [
  { id: "profile", label: "Profile", icon: "👤" },
  { id: "account", label: "Account", icon: "⚙️" },
  { id: "notifications", label: "Notifications", icon: "🔔" },
  { id: "privacy", label: "Privacy", icon: "🔒" },
  { id: "billing", label: "Billing", icon: "💳" },
];

type Toggle = { label: string; sub: string; key: string };

const PRIVACY_TOGGLES: Toggle[] = [
  { label: "Profile visibility", sub: "Make your profile visible to employers", key: "profileVisible" },
  { label: "Show online status", sub: "Let employers see when you're online", key: "onlineStatus" },
  { label: "Show earnings badge", sub: "Display your total earnings on your profile", key: "earningsBadge" },
  { label: "Two-factor authentication", sub: "Add an extra layer of security to your account", key: "twoFactor" },
  { label: "Login activity alerts", sub: "Get notified of new logins to your account", key: "loginAlerts" },
];

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function isValidLink(url: string) {
  if (!url.trim()) return true;
  try {
    new URL(url.trim().startsWith("http") ? url : `https://${url}`);
    return true;
  } catch {
    return false;
  }
}

function displayImageUrl(url: string) {
  return url ? resolveMediaUrl(url) : "";
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("profile");
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState({
    fullName: "", email: "", phone: "", title: "", bio: "",
    skills: "", hourlyRate: "", location: "", website: "",
    linkedin: "", github: "", availability: "full-time", experience: "5-7",
    photoUrl: "", bannerUrl: "",
  });
  const [uploading, setUploading] = useState<"photo" | "banner" | null>(null);
  const [uploadError, setUploadError] = useState("");
  const [uploadNote, setUploadNote] = useState("");
  const photoInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const [privacy, setPrivacy] = useState<Record<string, boolean>>({
    profileVisible: true, onlineStatus: true, earningsBadge: false, twoFactor: false, loginAlerts: true,
  });

  const [account, setAccount] = useState({ currentPassword: "", newPassword: "", confirmPassword: "" });
  const [pwdMsg, setPwdMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pwdLoading, setPwdLoading] = useState(false);

  // localStorage helpers — keys scoped to this project
  function lsGet(type: "photo" | "banner") {
    try { return localStorage.getItem(`wgj_${type}Url`) ?? ""; } catch { return ""; }
  }
  function lsSave(type: "photo" | "banner", url: string) {
    try { localStorage.setItem(`wgj_${type}Url`, url); } catch {}
  }
  function lsClear(type: "photo" | "banner") {
    try { localStorage.removeItem(`wgj_${type}Url`); } catch {}
  }
  function lsSaveProfile(p: typeof profile) {
    try { localStorage.setItem("wgj_profile", JSON.stringify(p)); } catch {}
  }
  function lsGetProfile(): Partial<typeof profile> {
    try { const s = localStorage.getItem("wgj_profile"); return s ? JSON.parse(s) : {}; } catch { return {}; }
  }
  function lsSaveNotifications(n: Record<string, boolean>) {
    try { localStorage.setItem("wgj_notifications", JSON.stringify(n)); } catch {}
  }
  function lsGetNotifications(): Record<string, boolean> {
    try { const s = localStorage.getItem("wgj_notifications"); return s ? JSON.parse(s) : {}; } catch { return {}; }
  }
  function lsSavePrivacy(p: Record<string, boolean>) {
    try { localStorage.setItem("wgj_privacy", JSON.stringify(p)); } catch {}
  }
  function lsGetPrivacy(): Record<string, boolean> {
    try { const s = localStorage.getItem("wgj_privacy"); return s ? JSON.parse(s) : {}; } catch { return {}; }
  }

  useEffect(() => {
    const lsProfile = lsGetProfile();
    const lsNotifs = lsGetNotifications();
    const lsPriv = lsGetPrivacy();

    fetch("/api/user/settings")
      .then((r) => r.json())
      .then((d) => {
        if (d.profile) {
          const rate = d.profile.hourlyRate;
          const skillsVal = Array.isArray(d.profile.skills)
            ? d.profile.skills.join(", ")
            : (d.profile.skills || "");
          setProfile((prev) => ({
            ...prev,
            ...lsProfile,
            ...d.profile,
            skills: skillsVal,
            // backend URL wins; fall back to localStorage so images survive refresh
            photoUrl:  displayImageUrl(d.profile.photoUrl || lsGet("photo")),
            bannerUrl: displayImageUrl(d.profile.bannerUrl || lsGet("banner")),
            hourlyRate: rate == null || rate === "" ? "" : String(Math.max(0, Number(rate) || 0)),
          }));
        } else {
          setProfile((prev) => ({
            ...prev,
            ...lsProfile,
            photoUrl:  lsProfile.photoUrl  || lsGet("photo"),
            bannerUrl: lsProfile.bannerUrl || lsGet("banner"),
          }));
        }
        if (d.notifications) {
          const n = d.notifications as { enabled?: boolean };
          setNotificationsEnabled(n.enabled !== false);
        }
        if (d.privacy) setPrivacy((prev) => ({ ...prev, ...d.privacy }));
      })
      .catch(() => {
        setProfile((prev) => ({
          ...prev,
          ...lsProfile,
          photoUrl:  lsProfile.photoUrl  || lsGet("photo"),
          bannerUrl: lsProfile.bannerUrl || lsGet("banner"),
        }));
        setNotificationsEnabled((lsNotifs as { enabled?: boolean }).enabled !== false);
        setPrivacy((prev) => ({ ...prev, ...lsPriv }));
      })
      .finally(() => setLoading(false));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function handleProfileChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    if (name === "phone") {
      setProfile((prev) => ({ ...prev, phone: normalizePhoneInput(value) }));
      setFieldErrors((prev) => ({ ...prev, phone: "" }));
      return;
    }
    if (name === "hourlyRate") {
      if (value === "") {
        setProfile((prev) => ({ ...prev, hourlyRate: "" }));
        return;
      }
      const n = Number(value);
      if (Number.isNaN(n) || n < 0) return;
    }
    setProfile((prev) => ({ ...prev, [name]: value }));
    setFieldErrors((prev) => ({ ...prev, [name]: "" }));
  }

  function validateProfileFields(): boolean {
    const errors: Record<string, string> = {};
    if (profile.phone.trim() && !isValidPhoneInput(profile.phone)) {
      errors.phone = "Phone must be exactly 10 digits.";
    }
    if (profile.email.trim() && !isValidEmail(profile.email)) {
      errors.email = "Enter a valid email address.";
    }
    if (!isValidLink(profile.website)) errors.website = "Enter a valid website URL.";
    if (profile.linkedin.trim() && !isValidLink(profile.linkedin)) errors.linkedin = "Enter a valid LinkedIn URL.";
    if (profile.github.trim() && !isValidLink(profile.github)) errors.github = "Enter a valid GitHub URL.";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>, type: "photo" | "banner") {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setUploadError("Please select a valid image file (JPG, PNG, GIF, WebP).");
      e.target.value = "";
      return;
    }
    const maxMB = type === "photo" ? 2 : 4;
    if (file.size > maxMB * 1024 * 1024) {
      setUploadError(`File must be under ${maxMB}MB.`);
      e.target.value = "";
      return;
    }

    setUploading(type);
    setUploadError("");
    setUploadNote("");

    // Read as base64 so we can persist in localStorage (survives page refresh)
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      lsSave(type, dataUrl);
      setProfile((prev) => ({ ...prev, [`${type}Url`]: dataUrl }));

      // Attempt backend sync in the background
      const fd = new FormData();
      fd.append(type, file);

      fetch(`/api/user/settings/${type}`, { method: "POST", credentials: "include", body: fd })
        .then(async (res) => {
          const data = await res.json().catch(() => ({}));
          if (res.ok) {
            // Backend gave us a persistent CDN URL — use it and replace the base64 in storage
            const backendUrl = (
              data[`${type}Url`] || data.avatarUrl || data.bannerUrl || data.url || data.picture
            ) as string | undefined;
            if (backendUrl) {
              const resolved = resolveMediaUrl(backendUrl);
              lsSave(type, resolved);
              setProfile((prev) => ({ ...prev, [`${type}Url`]: resolved }));
            }
            return;
          }
          const msg = ((data?.message ?? data?.error?.message ?? "") as string).toLowerCase();
          if (res.status === 401 && msg.includes("demo")) {
            setUploadError("Demo accounts cannot save images permanently. Sign in with a real account.");
          } else if (res.status === 401) {
            setUploadNote("Saved locally — will sync to server once backend authentication is ready.");
          } else if (res.status === 503) {
            setUploadNote("Saved locally — backend is currently unavailable.");
          } else {
            setUploadNote(`Saved locally — server sync failed (${res.status}).`);
          }
        })
        .catch(() => setUploadNote("Saved locally — could not reach the server."))
        .finally(() => { setUploading(null); e.target.value = ""; });
    };
    reader.onerror = () => {
      setUploadError("Could not read the file. Please try again.");
      setUploading(null);
      e.target.value = "";
    };
    reader.readAsDataURL(file);
  }

  function handleSave(e: React.FormEvent) {
    e.preventDefault();
    setSaveError("");
    if (activeTab === "profile" && profile.hourlyRate !== "" && Number(profile.hourlyRate) < 0) {
      setSaveError("Hourly rate cannot be negative.");
      return;
    }
    if ((activeTab === "profile" || activeTab === "account") && !validateProfileFields()) {
      setSaveError("Please fix the highlighted fields.");
      return;
    }
    let endpoint = "/api/user/settings/profile";
    let body: Record<string, unknown> = {
      fullName: profile.fullName,
      title: profile.title,
      bio: profile.bio,
      skills: profile.skills,
      hourlyRate: profile.hourlyRate,
      location: profile.location,
      website: profile.website,
      linkedin: profile.linkedin,
      github: profile.github,
      availability: profile.availability,
      experience: profile.experience,
      phone: profile.phone,
    };
    if (activeTab === "notifications") { endpoint = "/api/user/settings/notifications"; body = { enabled: notificationsEnabled }; }
    if (activeTab === "privacy") { endpoint = "/api/user/settings/privacy"; body = privacy; }
    if (activeTab === "account") {
      endpoint = "/api/user/account";
      body = { email: profile.email, phone: profile.phone };
    }

    fetch(endpoint, { method: "PUT", credentials: "include", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) })
      .then(async (r) => {
        const data = await r.json().catch(() => ({}));
        if (!r.ok) {
          setSaveError((data as { error?: { message?: string }; message?: string }).error?.message || (data as { message?: string }).message || "Failed to save changes.");
          return;
        }
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
      })
      .catch(() => setSaveError("Failed to save changes."));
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
        <div className="lg:col-span-1">
          <nav className="bg-white rounded-2xl border border-gray-100 shadow-sm p-2 space-y-0.5">
            {TABS.map((t) => (
              <button key={t.id} onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${activeTab === t.id ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50"}`}>
                <span>{t.icon}</span>{t.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="lg:col-span-3">
          {loading ? <Skeleton className="h-96" /> : (
            <form onSubmit={handleSave}>

              {activeTab === "profile" && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden space-y-6">
                  {/* Banner */}
                  <div className="relative h-36">
                    <div className="w-full h-full bg-gradient-to-r from-green-400 to-emerald-600 overflow-hidden">
                      {profile.bannerUrl && (
                        <img src={profile.bannerUrl} alt="Profile banner" className="w-full h-full object-cover" />
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => bannerInputRef.current?.click()}
                      disabled={uploading === "banner"}
                      className="absolute top-3 right-3 flex items-center gap-1.5 text-xs font-semibold text-white bg-black/40 hover:bg-black/60 disabled:opacity-60 px-3 py-1.5 rounded-lg transition-colors backdrop-blur-sm"
                    >
                      {uploading === "banner" ? (
                        <><svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>Uploading…</>
                      ) : (
                        <><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>Change Banner</>
                      )}
                    </button>
                    <input ref={bannerInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, "banner")} />
                  </div>
                  {uploadError && (
                    <p className="px-6 pt-3 text-xs font-semibold text-red-500 flex items-center gap-1.5">
                      <svg className="w-3.5 h-3.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      {uploadError}
                    </p>
                  )}
                  {uploadNote && (
                    <div className="mx-6 mt-3 flex items-start gap-2 text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
                      <svg className="w-3.5 h-3.5 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                      <span>{uploadNote}</span>
                      <button onClick={() => setUploadNote("")} className="ml-auto shrink-0 text-amber-500 hover:text-amber-700">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                  )}

                  <div className="px-6 pb-6 space-y-6">
                  <h2 className="font-bold text-gray-900 text-lg">Public Profile</h2>
                  {/* Profile photo */}
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center text-white font-extrabold text-xl shadow-sm shrink-0">
                        {profile.photoUrl
                          ? <img src={profile.photoUrl} alt="Profile" className="w-full h-full object-cover" />
                          : (profile.fullName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase() || "RS")}
                      </div>
                      {uploading === "photo" && (
                        <div className="absolute inset-0 rounded-2xl bg-black/40 flex items-center justify-center">
                          <svg className="w-5 h-5 text-white animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
                        </div>
                      )}
                    </div>
                    <div>
                      <button type="button" onClick={() => photoInputRef.current?.click()} disabled={uploading === "photo"} className="text-sm font-semibold text-green-600 hover:underline disabled:opacity-60">
                        {uploading === "photo" ? "Uploading…" : "Upload photo"}
                      </button>
                      <p className="text-xs text-gray-400 mt-0.5">JPG, PNG or WebP · Max 2MB (banner 4MB)</p>
                      {profile.photoUrl && (
                        <button type="button" onClick={() => { lsClear("photo"); setProfile((p) => ({ ...p, photoUrl: "" })); }} className="text-xs text-red-400 hover:underline mt-0.5 block">Remove photo</button>
                      )}
                      <input ref={photoInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, "photo")} />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div><label className={labelClass}>Full name</label><input type="text" name="fullName" value={profile.fullName} onChange={handleProfileChange} className={inputClass} /></div>
                    <div><label className={labelClass}>Professional title</label><input type="text" name="title" value={profile.title} onChange={handleProfileChange} className={inputClass} /></div>
                    <div><label className={labelClass}>Location</label><input type="text" name="location" value={profile.location} onChange={handleProfileChange} className={inputClass} /></div>
                    <div><label className={labelClass}>Hourly rate (₹/hr)</label><input type="number" name="hourlyRate" min={0} step={1} value={profile.hourlyRate} onChange={handleProfileChange} placeholder="0" className={inputClass} /></div>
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
                  <div><label className={labelClass}>Bio</label><textarea name="bio" rows={4} value={profile.bio} onChange={handleProfileChange} className={`${inputClass} resize-none`} /></div>
                  <div><label className={labelClass}>Skills <span className="text-gray-400 font-normal">(comma separated)</span></label><input type="text" name="skills" value={profile.skills} onChange={handleProfileChange} className={inputClass} /></div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className={labelClass}>Website</label>
                      <input type="url" name="website" value={profile.website} onChange={handleProfileChange} placeholder="https://" className={inputClass} />
                      {fieldErrors.website && <p className="text-xs text-red-500 mt-1">{fieldErrors.website}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>LinkedIn</label>
                      <input type="text" name="linkedin" value={profile.linkedin} onChange={handleProfileChange} className={inputClass} />
                      {fieldErrors.linkedin && <p className="text-xs text-red-500 mt-1">{fieldErrors.linkedin}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>GitHub</label>
                      <input type="text" name="github" value={profile.github} onChange={handleProfileChange} className={inputClass} />
                      {fieldErrors.github && <p className="text-xs text-red-500 mt-1">{fieldErrors.github}</p>}
                    </div>
                  </div>
                  </div>
                </div>
              )}

              {activeTab === "account" && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
                  <h2 className="font-bold text-gray-900 text-lg">Account Details</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Email address</label>
                      <input type="email" name="email" value={profile.email} onChange={handleProfileChange} className={inputClass} />
                      {fieldErrors.email && <p className="text-xs text-red-500 mt-1">{fieldErrors.email}</p>}
                    </div>
                    <div>
                      <label className={labelClass}>Phone number</label>
                      <input type="tel" name="phone" value={profile.phone} onChange={handleProfileChange} maxLength={10} inputMode="numeric" className={inputClass} />
                      {fieldErrors.phone && <p className="text-xs text-red-500 mt-1">{fieldErrors.phone}</p>}
                    </div>
                  </div>
                  <hr className="border-gray-100" />
                  <h3 className="font-semibold text-gray-800">Change Password</h3>
                  <div className="space-y-4">
                    <div><label className={labelClass}>Current password</label><input type="password" value={account.currentPassword} onChange={(e) => setAccount((p) => ({ ...p, currentPassword: e.target.value }))} placeholder="Enter current password" className={inputClass} /></div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div><label className={labelClass}>New password</label><input type="password" value={account.newPassword} onChange={(e) => setAccount((p) => ({ ...p, newPassword: e.target.value }))} placeholder="Min. 8 characters" className={inputClass} /></div>
                      <div><label className={labelClass}>Confirm new password</label><input type="password" value={account.confirmPassword} onChange={(e) => setAccount((p) => ({ ...p, confirmPassword: e.target.value }))} placeholder="Re-enter password" className={inputClass} /></div>
                    </div>
                    {pwdMsg && <p className={`text-xs font-semibold ${pwdMsg.ok ? "text-green-600" : "text-red-500"}`}>{pwdMsg.text}</p>}
                    <button type="button" disabled={pwdLoading} onClick={async () => {
                      if (!account.currentPassword || !account.newPassword) { setPwdMsg({ ok: false, text: "All fields are required." }); return; }
                      if (account.newPassword !== account.confirmPassword) { setPwdMsg({ ok: false, text: "Passwords do not match." }); return; }
                      setPwdLoading(true); setPwdMsg(null);
                      const res = await fetch("/api/user/settings/password", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ currentPassword: account.currentPassword, newPassword: account.newPassword }) }).then((r) => r.json()).catch(() => ({ passwordChanged: false }));
                      const ok = Boolean(res.passwordChanged || res.success);
                      setPwdMsg({ ok, text: ok ? "Password updated successfully." : (res.error?.message || res.message || "Failed to update password.") });
                      if (res.success) setAccount({ currentPassword: "", newPassword: "", confirmPassword: "" });
                      setPwdLoading(false);
                    }} className="text-sm font-semibold bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg transition-colors">{pwdLoading ? "Updating…" : "Update Password"}</button>
                  </div>
                  <hr className="border-gray-100" />
                  <div className="bg-red-50 border border-red-100 rounded-2xl p-5">
                    <h3 className="font-semibold text-red-700 mb-1">Danger Zone</h3>
                    <p className="text-sm text-red-500 mb-3">Permanently delete your account and all associated data. This action cannot be undone.</p>
                    <button type="button" onClick={async () => {
                      if (!confirm("Are you sure? This cannot be undone.")) return;
                      await fetch("/api/user/account", { method: "DELETE" }).catch(() => {});
                      alert("Account deleted (demo).");
                    }} className="text-sm font-semibold text-red-600 border border-red-200 bg-white hover:bg-red-50 px-4 py-2 rounded-xl transition-colors">Delete Account</button>
                  </div>
                </div>
              )}

              {activeTab === "notifications" && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-2">
                  <h2 className="font-bold text-gray-900 text-lg mb-4">Notification Preferences</h2>
                  <div className="flex items-center justify-between py-3">
                    <div>
                      <p className="text-sm font-medium text-gray-800">Notifications</p>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Receive alerts for messages, applications, and proposals
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setNotificationsEnabled((v) => !v)}
                      className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${notificationsEnabled ? "bg-green-600" : "bg-gray-200"}`}
                    >
                      <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${notificationsEnabled ? "translate-x-5" : "translate-x-0"}`} />
                    </button>
                  </div>
                </div>
              )}

              {activeTab === "privacy" && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-2">
                  <h2 className="font-bold text-gray-900 text-lg mb-4">Privacy & Security</h2>
                  {PRIVACY_TOGGLES.map((t) => (
                    <div key={t.key} className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0">
                      <div><p className="text-sm font-medium text-gray-800">{t.label}</p><p className="text-xs text-gray-400 mt-0.5">{t.sub}</p></div>
                      <button type="button" onClick={() => setPrivacy((prev) => ({ ...prev, [t.key]: !prev[t.key] }))}
                        className={`relative w-11 h-6 rounded-full transition-colors shrink-0 ${privacy[t.key] ? "bg-green-600" : "bg-gray-200"}`}>
                        <span className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow-sm transition-transform ${privacy[t.key] ? "translate-x-5" : "translate-x-0"}`} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "billing" && (
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
                  <h2 className="font-bold text-gray-900 text-lg">Billing & Payouts</h2>
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-3">Linked Bank Account</h3>
                    <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-2xl p-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">🏦</span>
                        <div><p className="font-semibold text-gray-900 text-sm">ICICI Bank</p><p className="text-xs text-gray-400">Account ending in ****4321 · Rahul Sharma</p></div>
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
                      <div><p className="font-bold text-green-800">Free Plan</p><p className="text-xs text-green-600 mt-0.5">10% platform fee · Basic features</p></div>
                      <button type="button" className="text-sm font-semibold bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition">Upgrade to Pro</button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab !== "billing" && (
                <div className="flex items-center justify-end gap-3 mt-5">
                  {saveError && <span className="text-sm text-red-500 font-medium">{saveError}</span>}
                  {saved && <span className="text-sm text-green-600 font-medium flex items-center gap-1.5">✓ Changes saved</span>}
                  <button type="submit" className="px-6 py-2.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all">Save Changes</button>
                </div>
              )}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
