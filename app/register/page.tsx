"use client";

import { useState } from "react";
import Link from "next/link";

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

export default function RegisterPage() {
  const [role, setRole] = useState<Role>("seeker");
  const [step, setStep] = useState<Step>(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [seeker, setSeeker] = useState<SeekerForm>({
    fullName: "", email: "", phone: "", password: "", confirm: "", skills: "", bio: "",
  });
  const [employer, setEmployer] = useState<EmployerForm>({
    companyName: "", contactName: "", email: "", phone: "",
    password: "", confirm: "", industry: "", companySize: "",
  });

  function handleSeekerChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setSeeker((prev) => ({ ...prev, [name]: value }));
  }

  function handleEmployerChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setEmployer((prev) => ({ ...prev, [name]: value }));
  }

  function handleNext(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStep(2);
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (role === "employer" && !employer.companySize) {
      setError("Please select a company size.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const endpoint =
        role === "seeker"
          ? "/api/v1/auth/register/seeker"
          : "/api/v1/auth/register/employer";
      const body = role === "seeker" ? seeker : employer;
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      let data: { success: boolean; error?: { message: string } } | null = null;
      try { data = await res.json(); } catch { /* non-JSON response */ }
      if (data?.success) {
        window.location.href = role === "employer" ? "/employer" : "/dashboard";
      } else {
        setError(data?.error?.message || `Registration failed (${res.status}). Please try again.`);
        // stay on step 2 so the error block is visible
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
    passwordValue.length === 0 ? 0
    : passwordValue.length < 6 ? 1
    : passwordValue.length < 10 ? 2
    : 3;
  const strengthLabel = ["", "Weak", "Fair", "Strong"][passwordStrength];
  const strengthColor = ["", "bg-red-400", "bg-yellow-400", "bg-green-500"][passwordStrength];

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
              Wink<span className="text-green-600">GetJob</span>
            </span>
          </Link>
          <p className="text-sm text-gray-500">
            Already have an account?{" "}
            <Link href="/login" className="text-green-600 font-semibold hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </header>

      {/* Main */}
      <div className="flex flex-1 items-center justify-center py-12 px-4">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 rounded-3xl overflow-hidden shadow-2xl">
          {/* Left panel */}
          <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-green-600 to-emerald-700 p-12 text-white">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center mb-8">
                <span className="text-2xl font-extrabold">W</span>
              </div>
              <h2 className="text-3xl font-extrabold leading-tight mb-4">
                {role === "seeker" ? "Find your dream job" : "Hire top talent"}
              </h2>
              <p className="text-green-100 text-base leading-relaxed">
                {role === "seeker"
                  ? "Join 50,000+ freelancers earning on India's leading hiring platform."
                  : "Post jobs and connect with verified professionals instantly."}
              </p>
            </div>

            {/* Progress steps */}
            <div className="space-y-6">
              {[
                { n: 1, label: role === "seeker" ? "Your details" : "Company info" },
                { n: 2, label: role === "seeker" ? "Skills & bio" : "Preferences" },
              ].map(({ n, label }) => (
                <div key={n} className="flex items-center gap-4">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold shrink-0 ${
                      step >= n ? "bg-white text-green-700" : "bg-white/20 text-white"
                    }`}
                  >
                    {step > n ? "✓" : n}
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${step >= n ? "text-white" : "text-green-300"}`}>
                      Step {n}
                    </p>
                    <p className={`text-xs ${step >= n ? "text-green-100" : "text-green-400"}`}>
                      {label}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-green-200 text-xs">
              Free to join · No credit card required
            </p>
          </div>

          {/* Right panel — form */}
          <div className="bg-white p-8 sm:p-12 flex flex-col justify-center">
            <div className="mb-6">
              <h1 className="text-2xl font-extrabold text-gray-900">Create account</h1>
              <p className="text-gray-500 text-sm mt-1">
                Step {step} of 2 —{" "}
                {step === 1
                  ? role === "seeker" ? "Your details" : "Company info"
                  : role === "seeker" ? "Skills & bio" : "Preferences"}
              </p>
            </div>

            {/* Role toggle (only on step 1) */}
            {step === 1 && (
              <div className="flex rounded-xl bg-gray-100 p-1 mb-8">
                {(["seeker", "employer"] as Role[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => setRole(r)}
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

            {/* ── SEEKER ── */}
            {role === "seeker" && step === 1 && (
              <form onSubmit={handleNext} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name</label>
                    <input
                      type="text" name="fullName" required value={seeker.fullName}
                      onChange={handleSeekerChange} placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone number</label>
                    <input
                      type="tel" name="phone" required value={seeker.phone}
                      onChange={handleSeekerChange} placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                  <input
                    type="email" name="email" required value={seeker.email}
                    onChange={handleSeekerChange} placeholder="you@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"} name="password" required
                      value={seeker.password} onChange={handleSeekerChange}
                      placeholder="Min. 8 characters"
                      className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                    <button type="button" onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm">
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                  {passwordValue.length > 0 && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-gray-200">
                        <div className={`h-full rounded-full transition-all ${strengthColor}`}
                          style={{ width: `${(passwordStrength / 3) * 100}%` }} />
                      </div>
                      <span className="text-xs text-gray-500 font-medium w-10">{strengthLabel}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm password</label>
                  <div className="relative">
                    <input
                      type={showConfirm ? "text" : "password"} name="confirm" required
                      value={seeker.confirm} onChange={handleSeekerChange}
                      placeholder="Re-enter your password"
                      className={`w-full px-4 py-3 pr-12 rounded-xl border bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition ${
                        seeker.confirm.length > 0
                          ? passwordsMatch ? "border-green-400 focus:ring-green-500" : "border-red-400 focus:ring-red-400"
                          : "border-gray-200 focus:ring-green-500"
                      }`}
                    />
                    <button type="button" onClick={() => setShowConfirm((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm">
                      {showConfirm ? "🙈" : "👁️"}
                    </button>
                  </div>
                  {seeker.confirm.length > 0 && !passwordsMatch && (
                    <p className="text-xs text-red-500 mt-1.5">Passwords do not match</p>
                  )}
                </div>

                <button type="submit"
                  className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all shadow-sm shadow-green-200">
                  Continue →
                </button>
              </form>
            )}

            {role === "seeker" && step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Top skills <span className="text-gray-400 font-normal">(comma separated)</span>
                  </label>
                  <input
                    type="text" name="skills" value={seeker.skills}
                    onChange={handleSeekerChange}
                    placeholder="React, Node.js, Figma, Python…"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    Professional bio <span className="text-gray-400 font-normal">(optional)</span>
                  </label>
                  <textarea
                    name="bio" rows={4} value={seeker.bio}
                    onChange={handleSeekerChange}
                    placeholder="Tell employers about yourself, your experience, and what you're looking for…"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                  />
                </div>

                <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 text-sm text-green-800">
                  🎉 You&apos;re almost there! Create your profile and start applying to jobs immediately.
                </div>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
                )}

                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(1)}
                    className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
                    ← Back
                  </button>
                  <button type="submit" disabled={loading}
                    className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all shadow-sm shadow-green-200 disabled:opacity-60">
                    {loading ? "Creating…" : "Create account"}
                  </button>
                </div>
              </form>
            )}

            {/* ── EMPLOYER ── */}
            {role === "employer" && step === 1 && (
              <form onSubmit={handleNext} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Company name</label>
                    <input
                      type="text" name="companyName" required value={employer.companyName}
                      onChange={handleEmployerChange} placeholder="Acme Corp"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Your name</label>
                    <input
                      type="text" name="contactName" required value={employer.contactName}
                      onChange={handleEmployerChange} placeholder="Jane Smith"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Work email</label>
                    <input
                      type="email" name="email" required value={employer.email}
                      onChange={handleEmployerChange} placeholder="you@company.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone</label>
                    <input
                      type="tel" name="phone" value={employer.phone}
                      onChange={handleEmployerChange} placeholder="+91 98765 43210"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Password</label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"} name="password" required
                      value={employer.password} onChange={handleEmployerChange}
                      placeholder="Min. 8 characters"
                      className="w-full px-4 py-3 pr-12 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                    <button type="button" onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm">
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                  {passwordValue.length > 0 && (
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex-1 h-1.5 rounded-full bg-gray-200">
                        <div className={`h-full rounded-full transition-all ${strengthColor}`}
                          style={{ width: `${(passwordStrength / 3) * 100}%` }} />
                      </div>
                      <span className="text-xs text-gray-500 font-medium w-10">{strengthLabel}</span>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Confirm password</label>
                  <div className="relative">
                    <input
                      type={showConfirm ? "text" : "password"} name="confirm" required
                      value={employer.confirm} onChange={handleEmployerChange}
                      placeholder="Re-enter your password"
                      className={`w-full px-4 py-3 pr-12 rounded-xl border bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:border-transparent transition ${
                        employer.confirm.length > 0
                          ? passwordsMatch ? "border-green-400 focus:ring-green-500" : "border-red-400 focus:ring-red-400"
                          : "border-gray-200 focus:ring-green-500"
                      }`}
                    />
                    <button type="button" onClick={() => setShowConfirm((v) => !v)}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-sm">
                      {showConfirm ? "🙈" : "👁️"}
                    </button>
                  </div>
                  {employer.confirm.length > 0 && !passwordsMatch && (
                    <p className="text-xs text-red-500 mt-1.5">Passwords do not match</p>
                  )}
                </div>

                <button type="submit"
                  className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all shadow-sm shadow-green-200">
                  Continue →
                </button>
              </form>
            )}

            {role === "employer" && step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Industry</label>
                  <select
                    name="industry" required value={employer.industry}
                    onChange={handleEmployerChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition appearance-none"
                  >
                    <option value="">Select your industry</option>
                    {INDUSTRIES.map((i) => (
                      <option key={i} value={i}>{i}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Company size</label>
                  <div className="grid grid-cols-5 gap-2">
                    {COMPANY_SIZES.map((s) => (
                      <button
                        key={s} type="button"
                        onClick={() => setEmployer((prev) => ({ ...prev, companySize: s }))}
                        className={`py-2.5 rounded-xl border text-xs font-semibold transition ${
                          employer.companySize === s
                            ? "border-green-500 bg-green-50 text-green-700"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5">Number of employees</p>
                </div>

                <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 text-sm text-green-800">
                  🚀 Ready to post your first job? Create your account and start hiring in minutes.
                </div>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
                )}

                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(1)}
                    className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition">
                    ← Back
                  </button>
                  <button type="submit" disabled={loading}
                    className="flex-1 py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all shadow-sm shadow-green-200 disabled:opacity-60">
                    {loading ? "Creating…" : "Create account"}
                  </button>
                </div>
              </form>
            )}

            {/* Divider + social — only on step 1 */}
            {step === 1 && (
              <>
                <div className="flex items-center gap-3 my-6">
                  <hr className="flex-1 border-gray-200" />
                  <span className="text-xs text-gray-400 font-medium">or sign up with</span>
                  <hr className="flex-1 border-gray-200" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Google
                  </button>
                  <button className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-gray-200 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#0A66C2">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                    LinkedIn
                  </button>
                </div>
              </>
            )}

            <p className="text-center text-sm text-gray-500 mt-6">
              Already have an account?{" "}
              <Link href="/login" className="text-green-600 font-semibold hover:underline">
                Sign in
              </Link>
            </p>

            <p className="text-center text-xs text-gray-400 mt-3">
              By creating an account you agree to our{" "}
              <Link href="/terms-of-service" className="underline hover:text-gray-600">Terms of Service</Link>{" "}
              and{" "}
              <Link href="/privacy-policy" className="underline hover:text-gray-600">Privacy Policy</Link>.
            </p>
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
