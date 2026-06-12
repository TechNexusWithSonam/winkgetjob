"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { EmployerPlan, PaymentMethod, EmployerInvoice } from "@/lib/employer/data";

type Tab = "company" | "account" | "notifications" | "billing";

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <button onClick={onChange}
      className={`relative rounded-full transition-colors shrink-0 ${checked ? "bg-green-500" : "bg-slate-200"}`}
      style={{ height: "22px", width: "40px" }}>
      <span className={`absolute top-0.5 left-0.5 bg-white rounded-full shadow transition-transform ${checked ? "translate-x-[18px]" : "translate-x-0"}`}
        style={{ width: "18px", height: "18px" }} />
    </button>
  );
}

function SectionCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50"><h3 className="font-bold text-slate-800">{title}</h3></div>
      <div className="px-6 py-5">{children}</div>
    </div>
  );
}

function Field({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-1.5">{label}</label>
      {children}
      {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
    </div>
  );
}

function Skeleton({ className }: { className: string }) {
  return <div className={`animate-pulse bg-slate-100 rounded-xl ${className}`} />;
}

const inputCls = "w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all";

export default function SettingsPage() {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("company");
  const [saved, setSaved] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  // ── Company ──────────────────────────────────────────────────────────────
  const [companyName, setCompanyName] = useState("");
  const [website, setWebsite] = useState("");
  const [industry, setIndustry] = useState("Information Technology");
  const [companySize, setCompanySize] = useState("11–50");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [founded, setFounded] = useState("");
  const [logoUrl, setLogoUrl] = useState("");
  const [bannerUrl, setBannerUrl] = useState("");
  const [uploading, setUploading] = useState<"logo" | "banner" | null>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);

  // ── Account ───────────────────────────────────────────────────────────────
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [showPwd, setShowPwd] = useState({ current: false, new: false, confirm: false });
  const [pwdMsg, setPwdMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pwdLoading, setPwdLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);

  // ── Notifications ─────────────────────────────────────────────────────────
  const [notifs, setNotifs] = useState({
    newApplication: true, applicationUpdate: true, messages: true, contractMilestone: true,
    paymentRelease: true, jobExpiry: false, weeklyReport: true, platformUpdates: false,
  });

  // ── Billing ───────────────────────────────────────────────────────────────
  const [billingName, setBillingName] = useState("");
  const [gstin, setGstin] = useState("");
  const [billingAddress, setBillingAddress] = useState("");
  const [billingCity, setBillingCity] = useState("");
  const [billingPin, setBillingPin] = useState("");
  const [plan, setPlan] = useState<EmployerPlan | null>(null);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [invoices, setInvoices] = useState<EmployerInvoice[]>([]);
  const [billingLoading, setBillingLoading] = useState(true);

  function applySettingsPayload(d: Record<string, unknown>) {
    const c = (d.company ?? {}) as Record<string, string>;
    const a = (d.account ?? {}) as Record<string, string>;
    const n = (d.notifications ?? {}) as Record<string, boolean>;
    const b = (d.billing ?? {}) as Record<string, string>;
        setCompanyName(c.name ?? "");
        setWebsite(c.website ?? "");
        setIndustry(c.industry ?? "Information Technology");
        setCompanySize(c.companySize ?? "11–50");
        setDescription(c.description ?? "");
        setLocation(c.location ?? "");
        setFounded(c.founded ?? "");
        setLogoUrl(c.logoUrl ?? "");
        setBannerUrl(c.bannerUrl ?? "");
        setEmail(a.email ?? "");
        setPhone(a.phone ?? "");
        setNotifs((prev) => ({ ...prev, ...n }));
        setBillingName(b.billingName ?? "");
        setGstin(b.gstin ?? "");
        setBillingAddress(b.billingAddress ?? "");
        setBillingCity(b.billingCity ?? "");
        setBillingPin(b.billingPin ?? "");
  }

  // ── Load settings ─────────────────────────────────────────────────────────
  useEffect(() => {
    fetch("/api/employer/settings", { credentials: "include", cache: "no-store" })
      .then(async (r) => {
        const d = await r.json().catch(() => ({}));
        if (!r.ok) {
          const msg =
            (d as { message?: string }).message ||
            (d as { error?: { message?: string } }).error?.message ||
            "Could not load settings.";
          setSaveError(msg);
          if (r.status === 401) {
            router.push("/login?redirect=/employer/settings");
          }
          return;
        }
        applySettingsPayload(d as Record<string, unknown>);
      })
      .catch(() => setSaveError("Could not load settings. Is the backend running on port 5000?"))
      .finally(() => setLoading(false));
  }, [router]);

  // ── Load billing extras ───────────────────────────────────────────────────
  useEffect(() => {
    Promise.all([
      fetch("/api/employer/settings/plan", { credentials: "include" }).then((r) => r.json()),
      fetch("/api/employer/settings/payment-methods", { credentials: "include" }).then((r) => r.json()),
      fetch("/api/employer/settings/invoices", { credentials: "include" }).then((r) => r.json()),
    ])
      .then(([p, pm, inv]) => {
        setPlan(p?.data ?? p);
        setPaymentMethods(Array.isArray(pm) ? pm : pm?.data ?? []);
        setInvoices(Array.isArray(inv) ? inv : inv?.data ?? []);
      })
      .catch(() => {})
      .finally(() => setBillingLoading(false));
  }, []);

  function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>, type: "logo" | "banner") {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(type);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = reader.result as string;
      try {
        const res = await fetch(`/api/employer/settings/${type}`, {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dataUrl }),
        });
        if (res.ok) {
          const data = await res.json();
          if (type === "logo") setLogoUrl(data.logoUrl);
          else setBannerUrl(data.bannerUrl);
        }
      } finally {
        setUploading(null);
        e.target.value = "";
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleSave() {
    setSaving(true);
    setSaveError("");
    const body = {
      company: { name: companyName, website, industry, companySize, description, location, founded, logoUrl, bannerUrl },
      account: { email, phone },
      notifications: notifs,
      billing: { billingName, gstin, billingAddress, billingCity, billingPin },
    };
    try {
      const res = await fetch("/api/employer/settings", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setSaveError((data as { message?: string }).message || "Failed to save settings. Please try again.");
        return;
      }
      applySettingsPayload(data as Record<string, unknown>);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      setSaveError("Failed to save settings. Check your connection and try again.");
    } finally {
      setSaving(false);
    }
  }

  async function handleChangePassword() {
    if (!currentPwd || !newPwd || !confirmPwd) {
      setPwdMsg({ ok: false, text: "All password fields are required." });
      return;
    }
    if (newPwd !== confirmPwd) {
      setPwdMsg({ ok: false, text: "New passwords do not match." });
      return;
    }
    setPwdLoading(true);
    setPwdMsg(null);
    try {
      const res = await fetch("/api/employer/settings/password", {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword: currentPwd, newPassword: newPwd }),
      });
      const data = await res.json() as { success: boolean; message: string };
      setPwdMsg({ ok: data.success, text: data.message });
      if (data.success) { setCurrentPwd(""); setNewPwd(""); setConfirmPwd(""); }
    } catch {
      setPwdMsg({ ok: false, text: "Something went wrong. Try again." });
    } finally {
      setPwdLoading(false);
    }
  }

  async function handleDeleteAccount() {
    if (!deleteConfirm) { setDeleteConfirm(true); return; }
    await fetch("/api/employer/account", { method: "DELETE" }).catch(() => {});
    // In production: redirect to logout/home
    setDeleteConfirm(false);
    alert("Account deleted (demo — no actual data removed).");
  }

  async function handleSetDefaultPayment(id: string) {
    const res = await fetch("/api/employer/settings/payment-methods", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) setPaymentMethods(await res.json());
  }

  async function handleDeletePayment(id: string) {
    const res = await fetch("/api/employer/settings/payment-methods", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    if (res.ok) setPaymentMethods(await res.json());
  }

  const TABS: { id: Tab; label: string; iconD: string }[] = [
    { id: "company", label: "Company Profile", iconD: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" },
    { id: "account", label: "Account", iconD: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" },
    { id: "notifications", label: "Notifications", iconD: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" },
    { id: "billing", label: "Billing", iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
  ];

  const EyeOff = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>;
  const EyeOn = () => <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zM2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>;

  return (
    <div className="max-w-[900px] space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Settings</h1>
          <p className="text-sm text-slate-400 mt-0.5">Manage your company profile and account preferences</p>
        </div>
        <div className="flex flex-col items-end gap-1">
          {saveError && <p className="text-xs text-red-600 font-medium">{saveError}</p>}
          <button onClick={handleSave} disabled={saving}
            className={`inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-lg transition-all shadow-sm disabled:opacity-60 ${saved ? "bg-green-100 text-green-700 border border-green-200" : "bg-green-600 hover:bg-green-700 text-white"}`}>
            {saved ? (
              <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>Saved!</>
            ) : saving ? (
              <>Saving…</>
            ) : (
              <><svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>Save Changes</>
            )}
          </button>
        </div>
      </div>

      <div className="flex gap-1 bg-white border border-slate-200 rounded-xl p-1.5 shadow-sm overflow-x-auto">
        {TABS.map((t) => (
          <button key={t.id} onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all whitespace-nowrap ${tab === t.id ? "bg-slate-900 text-white shadow-sm" : "text-slate-500 hover:text-slate-800 hover:bg-slate-50"}`}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={t.iconD} /></svg>
            {t.label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-4">{[...Array(2)].map((_, i) => <Skeleton key={i} className="h-48" />)}</div>
      ) : (
        <>
          {/* ── COMPANY TAB ──────────────────────────────────────────────────── */}
          {tab === "company" && (
            <div className="space-y-5">
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50"><h3 className="font-bold text-slate-800">Company Identity</h3></div>
                <div className="px-6 py-5">
                  {/* Banner */}
                  <div className="relative h-36 rounded-xl overflow-hidden mb-6 -mx-6 -mt-5">
                    <div className="w-full h-full bg-gradient-to-r from-blue-500 to-indigo-600">
                      {bannerUrl && <img src={bannerUrl} alt="Company banner" className="w-full h-full object-cover" />}
                    </div>
                    <button type="button" onClick={() => bannerInputRef.current?.click()} disabled={uploading === "banner"}
                      className="absolute top-3 right-3 flex items-center gap-1.5 text-xs font-semibold text-white bg-black/40 hover:bg-black/60 disabled:opacity-60 px-3 py-1.5 rounded-lg transition-colors backdrop-blur-sm">
                      {uploading === "banner" ? (
                        <><svg className="w-3.5 h-3.5 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>Uploading…</>
                      ) : (
                        <><svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>Change Banner</>
                      )}
                    </button>
                    <input ref={bannerInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, "banner")} />
                  </div>

                  {/* Logo */}
                  <div className="flex items-center gap-5 mb-6 pb-6 border-b border-slate-100">
                    <div className="relative shrink-0">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-extrabold text-2xl shadow-md">
                        {logoUrl ? <img src={logoUrl} alt="Company logo" className="w-full h-full object-cover" />
                          : (companyName ? companyName.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase() : "TV")}
                      </div>
                      {uploading === "logo" && (
                        <div className="absolute inset-0 rounded-2xl bg-black/40 flex items-center justify-center">
                          <svg className="w-5 h-5 text-white animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
                        </div>
                      )}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800 mb-1">Company Logo</p>
                      <p className="text-xs text-slate-400 mb-3">PNG, JPG up to 2 MB. Recommended 400×400px.</p>
                      <div className="flex gap-2">
                        <button type="button" onClick={() => logoInputRef.current?.click()} disabled={uploading === "logo"} className="text-xs font-semibold text-slate-700 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 disabled:opacity-60 transition-colors">
                          {uploading === "logo" ? "Uploading…" : "Upload Logo"}
                        </button>
                        {logoUrl && <button type="button" onClick={() => setLogoUrl("")} className="text-xs font-semibold text-red-500 hover:text-red-700 transition-colors">Remove</button>}
                      </div>
                      <input ref={logoInputRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, "logo")} />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <Field label="Company Name"><input className={inputCls} value={companyName} onChange={(e) => setCompanyName(e.target.value)} /></Field>
                    <Field label="Website"><input className={inputCls} value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="https://example.com" /></Field>
                    <Field label="Industry">
                      <select className={inputCls} value={industry} onChange={(e) => setIndustry(e.target.value)}>
                        {["Information Technology", "E-commerce", "Fintech", "Healthcare", "EdTech", "SaaS", "Media & Entertainment", "Other"].map((i) => <option key={i}>{i}</option>)}
                      </select>
                    </Field>
                    <Field label="Company Size">
                      <select className={inputCls} value={companySize} onChange={(e) => setCompanySize(e.target.value)}>
                        {["1–10", "11–50", "51–200", "201–500", "500+"].map((s) => <option key={s}>{s}</option>)}
                      </select>
                    </Field>
                    <Field label="Location"><input className={inputCls} value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, State" /></Field>
                    <Field label="Founded Year"><input className={inputCls} value={founded} onChange={(e) => setFounded(e.target.value)} placeholder="e.g. 2019" /></Field>
                    <div className="sm:col-span-2">
                      <Field label="Company Description" hint="Shown on your public profile. Min 100 characters recommended.">
                        <textarea className={inputCls + " resize-none"} rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
                      </Field>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ── ACCOUNT TAB ───────────────────────────────────────────────────── */}
          {tab === "account" && (
            <div className="space-y-5">
              <SectionCard title="Contact Information">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Email Address"><input className={inputCls} type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
                  <Field label="Phone Number"><input className={inputCls} type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></Field>
                </div>
              </SectionCard>

              <SectionCard title="Change Password">
                <div className="space-y-4 max-w-sm">
                  {(["current", "new", "confirm"] as const).map((key) => {
                    const labels = { current: "Current Password", new: "New Password", confirm: "Confirm New Password" };
                    const vals = { current: currentPwd, new: newPwd, confirm: confirmPwd };
                    const setters = { current: setCurrentPwd, new: setNewPwd, confirm: setConfirmPwd };
                    return (
                      <Field key={key} label={labels[key]}>
                        <div className="relative">
                          <input className={inputCls + " pr-10"} type={showPwd[key] ? "text" : "password"} value={vals[key]} onChange={(e) => setters[key](e.target.value)} placeholder="••••••••" />
                          <button type="button" onClick={() => setShowPwd((p) => ({ ...p, [key]: !p[key] }))} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                            {showPwd[key] ? <EyeOff /> : <EyeOn />}
                          </button>
                        </div>
                      </Field>
                    );
                  })}
                  {pwdMsg && (
                    <p className={`text-xs font-semibold ${pwdMsg.ok ? "text-green-600" : "text-red-500"}`}>{pwdMsg.text}</p>
                  )}
                  <button onClick={handleChangePassword} disabled={pwdLoading}
                    className="text-sm font-semibold bg-slate-900 hover:bg-slate-800 disabled:opacity-60 text-white px-5 py-2.5 rounded-lg transition-colors flex items-center gap-2">
                    {pwdLoading && <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>}
                    Update Password
                  </button>
                </div>
              </SectionCard>

              <SectionCard title="Danger Zone">
                <div className="flex items-center justify-between p-4 border border-red-200 bg-red-50 rounded-xl">
                  <div>
                    <p className="text-sm font-bold text-red-800">Delete Account</p>
                    <p className="text-xs text-red-600 mt-0.5">
                      {deleteConfirm ? "Are you sure? This action cannot be undone." : "Permanently delete your employer account and all data."}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {deleteConfirm && (
                      <button onClick={() => setDeleteConfirm(false)} className="text-xs font-bold text-slate-500 hover:text-slate-700 border border-slate-200 px-3 py-2 rounded-lg transition-colors">Cancel</button>
                    )}
                    <button onClick={handleDeleteAccount}
                      className={`text-xs font-bold border px-4 py-2 rounded-lg transition-colors ${deleteConfirm ? "bg-red-600 text-white border-red-600 hover:bg-red-700" : "text-red-600 border-red-300 hover:bg-red-100"}`}>
                      {deleteConfirm ? "Yes, Delete" : "Delete Account"}
                    </button>
                  </div>
                </div>
              </SectionCard>
            </div>
          )}

          {/* ── NOTIFICATIONS TAB ─────────────────────────────────────────────── */}
          {tab === "notifications" && (
            <div className="space-y-5">
              <SectionCard title="Recruiting Notifications">
                <div className="space-y-4">
                  {([
                    { key: "newApplication", label: "New Application", desc: "Notify when a freelancer applies to your job" },
                    { key: "applicationUpdate", label: "Application Status Update", desc: "Notify when an application status changes" },
                    { key: "messages", label: "New Messages", desc: "Notify when you receive a new message" },
                    { key: "jobExpiry", label: "Job Expiry Reminders", desc: "Remind when a job post is about to expire" },
                  ] as const).map(({ key, label, desc }) => (
                    <div key={key} className="flex items-center justify-between py-2">
                      <div><p className="text-sm font-semibold text-slate-800">{label}</p><p className="text-xs text-slate-400 mt-0.5">{desc}</p></div>
                      <Toggle checked={notifs[key]} onChange={() => setNotifs((p) => ({ ...p, [key]: !p[key] }))} />
                    </div>
                  ))}
                </div>
              </SectionCard>
              <SectionCard title="Finance Notifications">
                <div className="space-y-4">
                  {([
                    { key: "contractMilestone", label: "Contract Milestones", desc: "Notify when a milestone is marked complete" },
                    { key: "paymentRelease", label: "Payment Requests", desc: "Notify when a freelancer requests payment release" },
                  ] as const).map(({ key, label, desc }) => (
                    <div key={key} className="flex items-center justify-between py-2">
                      <div><p className="text-sm font-semibold text-slate-800">{label}</p><p className="text-xs text-slate-400 mt-0.5">{desc}</p></div>
                      <Toggle checked={notifs[key]} onChange={() => setNotifs((p) => ({ ...p, [key]: !p[key] }))} />
                    </div>
                  ))}
                </div>
              </SectionCard>
              <SectionCard title="Platform Notifications">
                <div className="space-y-4">
                  {([
                    { key: "weeklyReport", label: "Weekly Hiring Report", desc: "Summary of your hiring activity every Monday" },
                    { key: "platformUpdates", label: "Platform Updates & Offers", desc: "News about new features, plans, and promotions" },
                  ] as const).map(({ key, label, desc }) => (
                    <div key={key} className="flex items-center justify-between py-2">
                      <div><p className="text-sm font-semibold text-slate-800">{label}</p><p className="text-xs text-slate-400 mt-0.5">{desc}</p></div>
                      <Toggle checked={notifs[key]} onChange={() => setNotifs((p) => ({ ...p, [key]: !p[key] }))} />
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          )}

          {/* ── BILLING TAB ───────────────────────────────────────────────────── */}
          {tab === "billing" && (
            <div className="space-y-5">
              {/* Current Plan */}
              {billingLoading ? <Skeleton className="h-40" /> : plan && (
                <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 text-white">
                  <div className="flex items-start justify-between flex-wrap gap-4">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Current Plan</p>
                      <p className="text-2xl font-extrabold">{plan.name}</p>
                      <p className="text-sm text-slate-300 mt-1">{plan.price} · Renews on {plan.renewsOn}</p>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${plan.status === "Active" ? "bg-green-500 text-white" : "bg-red-500 text-white"}`}>{plan.status}</span>
                      <button className="text-xs font-semibold text-slate-300 hover:text-white transition-colors">Upgrade Plan →</button>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-5">
                    {[
                      { label: "Job Posts", val: plan.features.jobPosts },
                      { label: "Active Jobs", val: plan.features.activeJobs },
                      { label: "Featured Listings", val: plan.features.featuredListings },
                    ].map((item) => (
                      <div key={item.label} className="bg-white/10 rounded-lg p-3 text-center">
                        <p className="text-sm font-bold text-white">{item.val}</p>
                        <p className="text-xs text-slate-400 mt-0.5">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Billing Info */}
              <SectionCard title="Billing Information">
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field label="Billing Name"><input className={inputCls} value={billingName} onChange={(e) => setBillingName(e.target.value)} /></Field>
                  <Field label="GSTIN" hint="Optional — required for GST invoice"><input className={inputCls} value={gstin} onChange={(e) => setGstin(e.target.value)} placeholder="e.g. 29AABCT1234A1Z5" /></Field>
                  <div className="sm:col-span-2"><Field label="Billing Address"><input className={inputCls} value={billingAddress} onChange={(e) => setBillingAddress(e.target.value)} /></Field></div>
                  <Field label="City"><input className={inputCls} value={billingCity} onChange={(e) => setBillingCity(e.target.value)} /></Field>
                  <Field label="PIN Code"><input className={inputCls} value={billingPin} onChange={(e) => setBillingPin(e.target.value)} placeholder="6-digit PIN" /></Field>
                </div>
              </SectionCard>

              {/* Payment Methods */}
              {billingLoading ? <Skeleton className="h-28" /> : (
                <SectionCard title="Payment Methods">
                  <div className="space-y-3">
                    {paymentMethods.map((m) => (
                      <div key={m.id} className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 border rounded-xl ${m.isDefault ? "border-green-200 bg-green-50" : "border-slate-200 bg-white"}`}>
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white border border-slate-200 rounded-lg flex items-center justify-center text-sm font-bold text-slate-700">{m.type}</div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">{m.type} — {m.detail}</p>
                            <p className="text-xs text-slate-400">{m.isDefault ? "Default payment method" : "Saved method"}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {m.isDefault ? (
                            <span className="text-xs font-bold text-green-700 bg-green-100 px-2.5 py-1 rounded-full">Default</span>
                          ) : (
                            <button onClick={() => handleSetDefaultPayment(m.id)} className="text-xs font-semibold text-slate-500 hover:text-slate-700 border border-slate-200 px-3 py-1.5 rounded-lg transition-colors">Set Default</button>
                          )}
                          <button onClick={() => handleDeletePayment(m.id)} className="text-xs font-semibold text-red-500 hover:text-red-700 transition-colors px-2 py-1.5">Remove</button>
                        </div>
                      </div>
                    ))}
                    {paymentMethods.length === 0 && (
                      <p className="text-sm text-slate-400 text-center py-4">No payment methods added yet.</p>
                    )}
                    <button className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-slate-300 rounded-xl text-sm font-semibold text-slate-500 hover:border-slate-400 hover:text-slate-700 transition-colors">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                      Add Payment Method
                    </button>
                  </div>
                </SectionCard>
              )}

              {/* Invoice History */}
              {billingLoading ? <Skeleton className="h-40" /> : (
                <SectionCard title="Invoice History">
                  {invoices.length === 0 ? (
                    <p className="text-sm text-slate-400 text-center py-4">No invoices yet.</p>
                  ) : (
                    <div className="space-y-2">
                      {invoices.map((inv) => (
                        <div key={inv.id} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                          <div><p className="text-sm font-semibold text-slate-800">{inv.month}</p><p className="text-xs text-slate-400">{inv.plan} Plan</p></div>
                          <div className="flex items-center gap-3">
                            <span className="text-sm font-bold text-slate-900">{inv.amount}</span>
                            <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${inv.status === "Paid" ? "text-green-700 bg-green-100" : inv.status === "Pending" ? "text-amber-700 bg-amber-100" : "text-red-700 bg-red-100"}`}>{inv.status}</span>
                            <button className="text-xs font-semibold text-slate-500 hover:text-slate-700 border border-slate-200 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1">
                              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                              PDF
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </SectionCard>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
