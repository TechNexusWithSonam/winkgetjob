"use client";

import { useState } from "react";
import Link from "next/link";
import { normalizePhoneInput } from "@/lib/formatBudget";

type Role = "seeker" | "employer";
type Step = 1 | 2;

interface SeekerForm {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  confirm: string;
  skills: string;
  bio: string;
}

interface EmployerForm {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  password: string;
  confirm: string;
  industry: string;
  companySize: string;
}

const COMPANY_SIZES = ["1–10", "11–50", "51–200", "201–500", "500+"];
const INDUSTRIES = [
  "Technology", "Finance", "Healthcare", "Education", "E-commerce",
  "Marketing", "Media & Entertainment", "Consulting", "Manufacturing", "Other",
];

function parseSkillsInput(value: string): string[] {
  return value.split(",").map((s) => s.trim()).filter(Boolean);
}

export default function RegisterPage() {
  const [role, setRole] = useState<Role>("seeker");
  const [step, setStep] = useState<Step>(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [checkingStep1, setCheckingStep1] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; phone?: string }>({});

  const [seeker, setSeeker] = useState<SeekerForm>({
    fullName: "", email: "", phone: "", password: "", confirm: "", skills: "", bio: "",
  });
  const [employer, setEmployer] = useState<EmployerForm>({
    companyName: "", contactName: "", email: "", phone: "",
    password: "", confirm: "", industry: "", companySize: "",
  });

  function handleSeekerChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    const nextValue = name === "phone" ? normalizePhoneInput(value) : value;
    setSeeker((prev) => ({ ...prev, [name]: nextValue }));
    if (name === "email" || name === "phone") {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleEmployerChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    const nextValue = name === "phone" ? normalizePhoneInput(value) : value;
    setEmployer((prev) => ({ ...prev, [name]: nextValue }));
    if (name === "email" || name === "phone") {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  async function handleNext(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});
    setError("");
    setCheckingStep1(true);
    try {
      const email = role === "seeker" ? seeker.email : employer.email;
      const phone = role === "seeker" ? seeker.phone : employer.phone;
      const res = await fetch("/api/v1/auth/check-availability", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone }),
      });
      let data: {
        success?: boolean;
        data?: { available?: boolean; emailError?: string | null; phoneError?: string | null };
      } | null = null;
      try { data = await res.json(); } catch { /* non-JSON */ }

      const emailError = data?.data?.emailError || undefined;
      const phoneError = data?.data?.phoneError || undefined;

      if (emailError || phoneError) {
        setFieldErrors({ email: emailError, phone: phoneError });
        return;
      }

      if (!data?.success || !data?.data?.available) {
        setError("Unable to verify email and phone. Please try again.");
        return;
      }

      setStep(2);
    } catch {
      setError("Network error — please check your connection and try again.");
    } finally {
      setCheckingStep1(false);
    }
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (role === "employer" && !employer.companySize) {
      setError("Please select a company size.");
      return;
    }
    if (role === "seeker" && parseSkillsInput(seeker.skills).length === 0) {
      setError("Please enter at least one skill (comma-separated).");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const endpoint =
        role === "seeker" ? "/api/v1/auth/register/seeker" : "/api/v1/auth/register/employer";
      const body = role === "seeker" ? seeker : employer;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      let data: { success: boolean; error?: { message: string } } | null = null;
      try { data = await res.json(); } catch { /* non-JSON */ }
      if (data?.success) {
        setSuccess(true);
      } else {
        setError(data?.error?.message || `Registration failed (${res.status}). Please try again.`);
      }
    } catch {
      setError("Network error — please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  const passwordsMatch =
    role === "seeker"
      ? seeker.password === seeker.confirm && seeker.confirm.length > 0
      : employer.password === employer.confirm && employer.confirm.length > 0;

  const passwordValue = role === "seeker" ? seeker.password : employer.password;
  const passwordStrength =
    passwordValue.length === 0 ? 0 : passwordValue.length < 6 ? 1 : passwordValue.length < 10 ? 2 : 3;
  const strengthLabel = ["", "Weak", "Fair", "Strong"][passwordStrength];
  const strengthColors = ["", "bg-red-400", "bg-yellow-400", "bg-green-500"];

  const stepLabel = step === 1
    ? (role === "seeker" ? "Step 1 of 2 — Account Setup" : "Step 1 of 2 — Company Info")
    : (role === "seeker" ? "Step 2 of 2 — Skills & Bio" : "Step 2 of 2 — Preferences");

  const seekerSkillsValid = parseSkillsInput(seeker.skills).length > 0;

  const inputCls = "w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition";

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      {/* Navbar */}
      <header className="bg-white border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
              <span className="text-white font-extrabold text-sm">W</span>
            </div>
            <span className="text-xl font-extrabold text-gray-900">
              Wink<span className="text-green-600">Get Job</span>
            </span>
          </Link>
          <p className="text-sm text-gray-500 hidden sm:block">
            Already have an account?{" "}
            <Link href="/login" className="text-green-600 font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </header>
      <div className="flex flex-1 items-center justify-center py-12 px-4">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl">
          <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-green-600 to-emerald-700 p-12 text-white">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-8">
                <span className="text-2xl font-extrabold">W</span>
              </div>
              <h2 className="text-3xl font-extrabold leading-tight mb-4">
                Join WinkGet Job<br />today
              </h2>
              <p className="text-green-100 text-base leading-relaxed">
                India&apos;s leading freelance hiring platform. Create your account and start finding opportunities or top talent.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { icon: "🚀", text: "Get hired faster with smart matching" },
                { icon: "🔒", text: "Escrow payment protection" },
                { icon: "⭐", text: "Verified ratings & reviews" },
              ].map(({ icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <span className="text-xl">{icon}</span>
                  <span className="text-green-50 text-sm font-medium">{text}</span>
                </div>
              ))}
            </div>

            <p className="text-green-200 text-xs">
              Trusted by 50,000+ professionals across India
            </p>
          </div>

          {/* Right panel — form */}
          <div className="bg-white p-8 sm:p-12 flex flex-col justify-center">

            {/* Success state */}
            {success ? (
              <div className="text-center py-6">
                <div className="w-14 h-14 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-5">
                  <svg className="w-7 h-7 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h1 className="text-2xl font-extrabold text-gray-900 mb-2">You&apos;re all set!</h1>
                <p className="text-gray-500 text-sm mb-8">
                  Account created successfully.<br />Welcome to WinkGetJob!
                </p>
                <button
                  onClick={() => window.location.href = role === "employer" ? "/employer" : "/dashboard"}
                  className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition shadow-sm shadow-green-200"
                >
                  Go to dashboard →
                </button>
              </div>
            ) : (
              <>
                {/* Header */}
                <h1 className="text-2xl font-extrabold text-gray-900 mb-1">
                  {step === 1 ? "Create your account" : role === "seeker" ? "Your profile" : "Company details"}
                </h1>
                <p className="text-gray-500 text-sm mb-6">{stepLabel}</p>

                {/* Progress bar */}
                <div className="flex gap-1.5 mb-7">
                  {[1, 2].map((n) => (
                    <div key={n} className={`flex-1 h-1 rounded-full transition-all duration-300 ${step >= n ? "bg-green-600" : "bg-gray-200"}`} />
                  ))}
                </div>

                {/* Role toggle — step 1 only */}
                {step === 1 && (
                  <div className="flex rounded-xl bg-gray-100 p-1 mb-7">
                    {(["seeker", "employer"] as Role[]).map((r) => (
                      <button
                        key={r}
                        onClick={() => { setRole(r); setFieldErrors({}); setError(""); }}
                        className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                          role === r
                            ? "bg-white text-green-600 shadow-sm"
                            : "text-gray-500 hover:text-gray-700"
                        }`}
                      >
                        {r === "seeker" ? "Job Seeker" : "Employer"}
                      </button>
                    ))}
                  </div>
                )}

                {/* ── SEEKER STEP 1 ── */}
                {role === "seeker" && step === 1 && (
                  <form onSubmit={handleNext} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name <span className="text-red-500">*</span></label>
                      <input type="text" name="fullName" required value={seeker.fullName} onChange={handleSeekerChange} placeholder="Enter your full name" className={inputCls} />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address <span className="text-red-500">*</span></label>
                      <input type="email" name="email" required value={seeker.email} onChange={handleSeekerChange} placeholder="name@example.com" className={`${inputCls} ${fieldErrors.email ? "border-red-300 focus:ring-red-400" : ""}`} />
                      {fieldErrors.email && <p className="text-xs text-red-500 mt-1">{fieldErrors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone number <span className="text-red-500">*</span></label>
                      <input type="tel" name="phone" required value={seeker.phone} onChange={handleSeekerChange} placeholder="10-digit mobile number" maxLength={10} className={`${inputCls} ${fieldErrors.phone ? "border-red-300 focus:ring-red-400" : ""}`} />
                      {fieldErrors.phone && <p className="text-xs text-red-500 mt-1">{fieldErrors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Password <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <input type={showPassword ? "text" : "password"} name="password" required value={seeker.password} onChange={handleSeekerChange} placeholder="••••••••" className={`${inputCls} pr-12`} />
                        <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm" aria-label="Toggle password visibility">
                          {showPassword ? "🙈" : "👁️"}
                        </button>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Min. 8 characters with letters, numbers & symbols</p>
                      {passwordValue.length > 0 && (
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex-1 h-1 rounded-full bg-gray-200">
                            <div className={`h-full rounded-full transition-all duration-300 ${strengthColors[passwordStrength]}`} style={{ width: `${(passwordStrength / 3) * 100}%` }} />
                          </div>
                          <span className="text-xs text-gray-400 w-8">{strengthLabel}</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm password <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <input
                          type={showConfirm ? "text" : "password"} name="confirm" required value={seeker.confirm}
                          onChange={handleSeekerChange} placeholder="Re-enter your password"
                          className={`${inputCls} pr-12 ${seeker.confirm.length > 0 ? (passwordsMatch ? "border-green-300 focus:ring-green-500" : "border-red-300 focus:ring-red-400") : ""}`}
                        />
                        <button type="button" onClick={() => setShowConfirm((v) => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm" aria-label="Toggle confirm visibility">
                          {showConfirm ? "🙈" : "👁️"}
                        </button>
                      </div>
                      {seeker.confirm.length > 0 && !passwordsMatch && (
                        <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                      )}
                    </div>
                    {error && (
                      <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
                    )}
                    <button type="submit" disabled={checkingStep1} className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition shadow-sm shadow-green-200 disabled:opacity-60 disabled:cursor-not-allowed">
                      {checkingStep1 ? "Checking…" : "Continue →"}
                    </button>
                    <p className="text-center text-sm text-gray-500">
                      Already have an account?{" "}
                      <Link href="/login" className="text-green-600 font-semibold hover:underline">
                        Login instead
                      </Link>
                    </p>
                  </form>
                )}

                {/* ── SEEKER STEP 2 ── */}
                {role === "seeker" && step === 2 && (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Top skills <span className="text-red-500">*</span></label>
                      <input type="text" name="skills" required value={seeker.skills} onChange={handleSeekerChange} placeholder="React, Node.js, Figma, Python…" className={inputCls} />
                      {!seekerSkillsValid && seeker.skills.length > 0 && (
                        <p className="text-xs text-amber-600 mt-1">Enter at least one skill separated by commas.</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Professional bio</label>
                      <textarea name="bio" rows={4} value={seeker.bio} onChange={handleSeekerChange}
                        placeholder="Tell employers about yourself, your experience, and what you're looking for…"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                      />
                    </div>
                    {error && (
                      <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
                    )}
                    <div className="grid grid-cols-3 gap-3 pt-1">
                      <button type="button" onClick={() => setStep(1)} className="py-3 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                        ← Back
                      </button>
                      <button type="submit" disabled={loading || !seekerSkillsValid} className="col-span-2 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition shadow-sm shadow-green-200 disabled:opacity-60 disabled:cursor-not-allowed">
                        {loading ? "Creating…" : "Create account"}
                      </button>
                    </div>
                    <p className="text-center text-xs text-gray-400 mt-2">
                      By signing up you agree to our{" "}
                      <Link href="/terms-of-service" className="text-green-600 font-medium hover:underline">Terms</Link>{" "}
                      &amp; <Link href="/privacy-policy" className="text-green-600 font-medium hover:underline">Privacy Policy</Link>
                    </p>
                  </form>
                )}

                {/* ── EMPLOYER STEP 1 ── */}
                {role === "employer" && step === 1 && (
                  <form onSubmit={handleNext} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Company name <span className="text-red-500">*</span></label>
                        <input type="text" name="companyName" required value={employer.companyName} onChange={handleEmployerChange} placeholder="Acme Corp" className={inputCls} />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Your name <span className="text-red-500">*</span></label>
                        <input type="text" name="contactName" required value={employer.contactName} onChange={handleEmployerChange} placeholder="Jane Smith" className={inputCls} />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Work email <span className="text-red-500">*</span></label>
                      <input type="email" name="email" required value={employer.email} onChange={handleEmployerChange} placeholder="you@company.com" className={`${inputCls} ${fieldErrors.email ? "border-red-300 focus:ring-red-400" : ""}`} />
                      {fieldErrors.email && <p className="text-xs text-red-500 mt-1">{fieldErrors.email}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone number</label>
                      <input type="tel" name="phone" value={employer.phone} onChange={handleEmployerChange} placeholder="10-digit mobile number" maxLength={10} className={`${inputCls} ${fieldErrors.phone ? "border-red-300 focus:ring-red-400" : ""}`} />
                      {fieldErrors.phone && <p className="text-xs text-red-500 mt-1">{fieldErrors.phone}</p>}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Password <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <input type={showPassword ? "text" : "password"} name="password" required value={employer.password} onChange={handleEmployerChange} placeholder="••••••••" className={`${inputCls} pr-12`} />
                        <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm" aria-label="Toggle password visibility">
                          {showPassword ? "🙈" : "👁️"}
                        </button>
                      </div>
                      <p className="text-xs text-gray-400 mt-1">Min. 8 characters with letters, numbers & symbols</p>
                      {passwordValue.length > 0 && (
                        <div className="flex items-center gap-2 mt-2">
                          <div className="flex-1 h-1 rounded-full bg-gray-200">
                            <div className={`h-full rounded-full transition-all duration-300 ${strengthColors[passwordStrength]}`} style={{ width: `${(passwordStrength / 3) * 100}%` }} />
                          </div>
                          <span className="text-xs text-gray-400 w-8">{strengthLabel}</span>
                        </div>
                      )}
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm password <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <input
                          type={showConfirm ? "text" : "password"} name="confirm" required value={employer.confirm}
                          onChange={handleEmployerChange} placeholder="Re-enter your password"
                          className={`${inputCls} pr-12 ${employer.confirm.length > 0 ? (passwordsMatch ? "border-green-300 focus:ring-green-500" : "border-red-300 focus:ring-red-400") : ""}`}
                        />
                        <button type="button" onClick={() => setShowConfirm((v) => !v)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm" aria-label="Toggle confirm visibility">
                          {showConfirm ? "🙈" : "👁️"}
                        </button>
                      </div>
                      {employer.confirm.length > 0 && !passwordsMatch && (
                        <p className="text-xs text-red-500 mt-1">Passwords do not match</p>
                      )}
                    </div>
                    {error && (
                      <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
                    )}
                    <button type="submit" disabled={checkingStep1} className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition shadow-sm shadow-green-200 disabled:opacity-60 disabled:cursor-not-allowed">
                      {checkingStep1 ? "Checking…" : "Continue →"}
                    </button>
                    <p className="text-center text-sm text-gray-500">
                      Already have an account?{" "}
                      <Link href="/login" className="text-green-600 font-semibold hover:underline">
                        Login instead
                      </Link>
                    </p>
                  </form>
                )}

                {/* ── EMPLOYER STEP 2 ── */}
                {role === "employer" && step === 2 && (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Industry <span className="text-red-500">*</span></label>
                      <div className="relative">
                        <select name="industry" required value={employer.industry} onChange={handleEmployerChange}
                          className="w-full appearance-none px-4 py-3 pr-10 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                        >
                          <option value="">Select your industry</option>
                          {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
                        </select>
                        <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 border-l-4 border-r-4 border-l-transparent border-r-transparent border-t-[5px] border-t-gray-400" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Company size <span className="text-red-500">*</span></label>
                      <p className="text-xs text-gray-400 mb-2">Number of employees</p>
                      <div className="flex flex-wrap gap-2">
                        {COMPANY_SIZES.map((s) => (
                          <button
                            key={s} type="button"
                            onClick={() => setEmployer((prev) => ({ ...prev, companySize: s }))}
                            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                              employer.companySize === s
                                ? "bg-green-50 border-green-500 text-green-700"
                                : "bg-gray-50 border-gray-200 text-gray-600 hover:border-gray-300"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>
                    {error && (
                      <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
                    )}
                    <div className="grid grid-cols-3 gap-3">
                      <button type="button" onClick={() => setStep(1)} className="py-3 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 transition">
                        ← Back
                      </button>
                      <button type="submit" disabled={loading} className="col-span-2 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition shadow-sm shadow-green-200 disabled:opacity-60 disabled:cursor-not-allowed">
                        {loading ? "Creating…" : "Create account"}
                      </button>
                    </div>
                    <p className="text-center text-xs text-gray-400">
                      By signing up you agree to our{" "}
                      <Link href="/terms-of-service" className="text-green-600 font-medium hover:underline">Terms</Link>{" "}
                      &amp; <Link href="/privacy-policy" className="text-green-600 font-medium hover:underline">Privacy Policy</Link>
                    </p>
                  </form>
                )}

                {/* Social login — step 1 only */}
                {step === 1 && (
                  <>
                    <div className="flex items-center gap-3 my-6">
                      <hr className="flex-1 border-gray-200" />
                      <span className="text-xs text-gray-400 font-medium">or sign up with</span>
                      <hr className="flex-1 border-gray-200" />
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      <a
                        href={`/api/v1/auth/google?role=${role}`}
                        className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                        </svg>
                        Continue with Google
                      </a>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">© 2026 WinkGetJob Technologies Pvt. Ltd.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="text-xs text-gray-500 hover:text-green-600 transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-xs text-gray-500 hover:text-green-600 transition-colors">Terms of Service</Link>
            <Link href="/support" className="text-xs text-gray-500 hover:text-green-600 transition-colors">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
