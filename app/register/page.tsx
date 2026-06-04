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

const BRAND = "#534AB7";
const BRAND_SHADOW = "rgba(83,74,183,0.12)";
const CTA = "#f39c12";
const CTA_HOVER = "#e08e0b";

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "11px 13px",
  fontSize: "14px",
  border: "1px solid rgba(255,255,255,0.85)",
  borderRadius: "8px",
  background: "rgba(255,255,255,0.8)",
  color: "#111",
  outline: "none",
  fontFamily: "inherit",
};

function Field({ label, required, hint, children }: {
  label: string; required?: boolean; hint?: string; children: React.ReactNode;
}) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <label style={{ display: "block", fontSize: "13px", fontWeight: 500, color: "#444", marginBottom: "6px" }}>
        {label} {required && <span style={{ color: "#e74c3c" }}>*</span>}
      </label>
      {children}
      {hint && <p style={{ fontSize: "11px", color: "#c0c0c0", marginTop: "4px" }}>{hint}</p>}
    </div>
  );
}

function PrimaryBtn({ children, onClick, type = "button", disabled }: {
  children: React.ReactNode; onClick?: () => void; type?: "button" | "submit"; disabled?: boolean;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "100%", padding: "12px", border: "none", borderRadius: "8px",
        background: disabled ? "#f8c97a" : hovered ? CTA_HOVER : CTA,
        color: "#fff", fontSize: "14px", fontWeight: 600, fontFamily: "inherit",
        cursor: disabled ? "not-allowed" : "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: "6px",
        marginTop: "6px", transition: "background 0.15s",
      }}
    >
      {children}
    </button>
  );
}

function BackBtn({ onClick }: { onClick: () => void }) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      type="button"
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: "100%", padding: "11px", borderRadius: "8px", fontSize: "13px",
        fontFamily: "inherit", cursor: "pointer", marginTop: "8px",
        background: hovered ? "rgba(255,255,255,0.7)" : "rgba(255,255,255,0.5)",
        color: hovered ? "#333" : "#777",
        border: hovered ? "1px solid #aaa" : "1px solid rgba(255,255,255,0.85)",
        transition: "all 0.15s",
      }}
    >
      ← Back
    </button>
  );
}

function FocusableInput(props: React.InputHTMLAttributes<HTMLInputElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <input
      {...props}
      onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
      onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
      style={{
        ...inputStyle,
        borderColor: focused ? BRAND : "rgba(255,255,255,0.85)",
        boxShadow: focused ? `0 0 0 3px ${BRAND_SHADOW}` : "none",
        transition: "border-color 0.15s, box-shadow 0.15s",
        ...props.style,
      }}
    />
  );
}

function FocusableSelect(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ position: "relative" }}>
      <select
        {...props}
        onFocus={(e) => { setFocused(true); props.onFocus?.(e); }}
        onBlur={(e) => { setFocused(false); props.onBlur?.(e); }}
        style={{
          ...inputStyle,
          appearance: "none",
          borderColor: focused ? BRAND : "rgba(255,255,255,0.85)",
          boxShadow: focused ? `0 0 0 3px ${BRAND_SHADOW}` : "none",
          transition: "border-color 0.15s, box-shadow 0.15s",
          paddingRight: "32px",
        }}
      />
      <span style={{
        pointerEvents: "none", position: "absolute", right: "13px", top: "50%",
        transform: "translateY(-50%)", borderLeft: "4px solid transparent",
        borderRight: "4px solid transparent", borderTop: "5px solid #aaa",
      }} />
    </div>
  );
}

export default function RegisterPage() {
  const [role, setRole] = useState<Role>("seeker");
  const [step, setStep] = useState<Step>(1);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [success, setSuccess] = useState(false);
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

  function handleEmployerChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setEmployer((prev) => ({ ...prev, [name]: value }));
  }

  function handleNext(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStep(2);
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    if (role === "employer" && !employer.companySize) {
      setError("Please select a company size.");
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
  const strengthColors = ["", "#f87171", "#fbbf24", "#22c55e"];

  const stepLabel = step === 1
    ? (role === "seeker" ? "Step 1 of 2 — Account Setup" : "Step 1 of 2 — Company Info")
    : (role === "seeker" ? "Step 2 of 2 — Skills & Bio" : "Step 2 of 2 — Preferences");

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #ede9f7 0%, #f5eef8 40%, #fce8e8 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "2rem 1.5rem", fontFamily: "'Inter', sans-serif", color: "#111",
    }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>

        {/* Logo */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: "24px" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none" }}>
            <div style={{
              width: "46px", height: "46px", background: BRAND, borderRadius: "12px",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="white" strokeLinejoin="round" />
              </svg>
            </div>
            <span style={{ fontSize: "19px", fontWeight: 800, color: "#111", letterSpacing: "-0.3px" }}>
              Wink<span style={{ color: BRAND }}>GetJob</span>
            </span>
          </Link>
        </div>

        {/* Progress bar */}
        {!success && (
          <div style={{ display: "flex", gap: "6px", marginBottom: "28px" }}>
            {[1, 2].map((n) => (
              <div key={n} style={{
                flex: 1, height: "3px", borderRadius: "99px",
                background: step >= n ? BRAND : "#e8e8e8",
                transition: "background 0.3s",
              }} />
            ))}
          </div>
        )}

        {/* Success */}
        {success && (
          <div style={{ textAlign: "center", padding: "20px 0" }}>
            <div style={{
              width: "56px", height: "56px", background: "#f0fae8", borderRadius: "50%",
              display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px",
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B6D11" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h1 style={{ fontSize: "22px", fontWeight: 700, marginBottom: "8px", letterSpacing: "-0.3px" }}>You&apos;re all set!</h1>
            <p style={{ fontSize: "14px", color: "#999", marginBottom: "28px" }}>
              Account created successfully.<br />Welcome to WinkGetJob!
            </p>
            <PrimaryBtn onClick={() => window.location.href = role === "employer" ? "/employer" : "/dashboard"}>
              Go to dashboard →
            </PrimaryBtn>
          </div>
        )}

        {/* Step header */}
        {!success && (
          <div style={{ textAlign: "center", marginBottom: "24px" }}>
            <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#111", marginBottom: "5px", letterSpacing: "-0.3px" }}>
              {step === 1 ? "Create your account" : role === "seeker" ? "Your profile" : "Company details"}
            </h1>
            <p style={{ fontSize: "13px", color: "#999" }}>{stepLabel}</p>
          </div>
        )}

        {/* Role toggle — step 1 only */}
        {!success && step === 1 && (
          <div style={{
            display: "flex", background: "rgba(255,255,255,0.5)", borderRadius: "10px",
            padding: "4px", marginBottom: "22px", border: "1px solid rgba(255,255,255,0.85)",
          }}>
            {(["seeker", "employer"] as Role[]).map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                style={{
                  flex: 1, padding: "9px 0", borderRadius: "7px", border: "none",
                  fontSize: "13px", fontWeight: 600, fontFamily: "inherit", cursor: "pointer",
                  background: role === r ? "#fff" : "transparent",
                  color: role === r ? BRAND : "#888",
                  boxShadow: role === r ? "0 1px 4px rgba(0,0,0,0.08)" : "none",
                  transition: "all 0.15s",
                }}
              >
                {r === "seeker" ? "Job Seeker" : "Employer"}
              </button>
            ))}
          </div>
        )}

        {/* ── SEEKER STEP 1 ── */}
        {!success && role === "seeker" && step === 1 && (
          <form onSubmit={handleNext}>
            <Field label="Full name" required>
              <FocusableInput type="text" name="fullName" required value={seeker.fullName}
                onChange={handleSeekerChange} placeholder="Enter your full name" />
            </Field>
            <Field label="Email address" required>
              <FocusableInput type="email" name="email" required value={seeker.email}
                onChange={handleSeekerChange} placeholder="name@example.com" />
            </Field>
            <Field label="Phone number" required>
              <FocusableInput type="tel" name="phone" required value={seeker.phone}
                onChange={handleSeekerChange} placeholder="+91 00000 00000" />
            </Field>
            <Field label="Password" required hint="Min. 8 characters with letters, numbers & symbols">
              <div style={{ position: "relative" }}>
                <FocusableInput type={showPassword ? "text" : "password"} name="password" required
                  value={seeker.password} onChange={handleSeekerChange} placeholder="••••••••"
                  style={{ paddingRight: "40px" }} />
                <button type="button" onClick={() => setShowPassword((v) => !v)}
                  style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "#aaa" }}>
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
              {passwordValue.length > 0 && (
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" }}>
                  <div style={{ flex: 1, height: "3px", borderRadius: "99px", background: "#e8e8e8" }}>
                    <div style={{ height: "100%", borderRadius: "99px", background: strengthColors[passwordStrength], width: `${(passwordStrength / 3) * 100}%`, transition: "width 0.3s" }} />
                  </div>
                  <span style={{ fontSize: "11px", color: "#999", width: "32px" }}>{strengthLabel}</span>
                </div>
              )}
            </Field>
            <Field label="Confirm password" required>
              <div style={{ position: "relative" }}>
                <FocusableInput type={showConfirm ? "text" : "password"} name="confirm" required
                  value={seeker.confirm} onChange={handleSeekerChange} placeholder="Re-enter your password"
                  style={{ paddingRight: "40px", borderColor: seeker.confirm.length > 0 ? (passwordsMatch ? "#86efac" : "#fca5a5") : undefined }} />
                <button type="button" onClick={() => setShowConfirm((v) => !v)}
                  style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "#aaa" }}>
                  {showConfirm ? "🙈" : "👁️"}
                </button>
              </div>
              {seeker.confirm.length > 0 && !passwordsMatch && (
                <p style={{ fontSize: "11px", color: "#e74c3c", marginTop: "4px" }}>Passwords do not match</p>
              )}
            </Field>
            <PrimaryBtn type="submit">Continue &nbsp;→</PrimaryBtn>
            <p style={{ fontSize: "12px", color: "#aaa", textAlign: "center", marginTop: "16px" }}>
              Already have an account? <Link href="/login" style={{ color: BRAND, fontWeight: 500, textDecoration: "none" }}>Log in</Link>
            </p>
          </form>
        )}

        {/* ── SEEKER STEP 2 ── */}
        {!success && role === "seeker" && step === 2 && (
          <form onSubmit={handleSubmit}>
            <Field label="Top skills" required>
              <FocusableInput type="text" name="skills" value={seeker.skills}
                onChange={handleSeekerChange} placeholder="React, Node.js, Figma, Python…" />
            </Field>
            <Field label="Professional bio">
              <textarea
                name="bio" rows={4} value={seeker.bio} onChange={handleSeekerChange}
                placeholder="Tell employers about yourself, your experience, and what you're looking for…"
                style={{ ...inputStyle, resize: "none", fontFamily: "inherit" }}
              />
            </Field>
            {error && (
              <p style={{ fontSize: "13px", color: "#e74c3c", background: "rgba(255,255,255,0.6)", border: "1px solid #fca5a5", borderRadius: "8px", padding: "10px 12px", marginBottom: "14px" }}>
                {error}
              </p>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "10px" }}>
              <BackBtn onClick={() => setStep(1)} />
              <PrimaryBtn type="submit" disabled={loading}>
                {loading ? "Creating…" : "Create account"}
              </PrimaryBtn>
            </div>
            <p style={{ fontSize: "12px", color: "#aaa", textAlign: "center", marginTop: "16px" }}>
              By signing up you agree to our{" "}
              <Link href="/terms-of-service" style={{ color: BRAND, fontWeight: 500, textDecoration: "none" }}>Terms</Link>{" "}
              &amp; <Link href="/privacy-policy" style={{ color: BRAND, fontWeight: 500, textDecoration: "none" }}>Privacy Policy</Link>
            </p>
          </form>
        )}

        {/* ── EMPLOYER STEP 1 ── */}
        {!success && role === "employer" && step === 1 && (
          <form onSubmit={handleNext}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <Field label="Company name" required>
                <FocusableInput type="text" name="companyName" required value={employer.companyName}
                  onChange={handleEmployerChange} placeholder="Acme Corp" />
              </Field>
              <Field label="Your name" required>
                <FocusableInput type="text" name="contactName" required value={employer.contactName}
                  onChange={handleEmployerChange} placeholder="Jane Smith" />
              </Field>
            </div>
            <Field label="Work email" required>
              <FocusableInput type="email" name="email" required value={employer.email}
                onChange={handleEmployerChange} placeholder="you@company.com" />
            </Field>
            <Field label="Phone number">
              <FocusableInput type="tel" name="phone" value={employer.phone}
                onChange={handleEmployerChange} placeholder="+91 98765 43210" />
            </Field>
            <Field label="Password" required hint="Min. 8 characters with letters, numbers & symbols">
              <div style={{ position: "relative" }}>
                <FocusableInput type={showPassword ? "text" : "password"} name="password" required
                  value={employer.password} onChange={handleEmployerChange} placeholder="••••••••"
                  style={{ paddingRight: "40px" }} />
                <button type="button" onClick={() => setShowPassword((v) => !v)}
                  style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "#aaa" }}>
                  {showPassword ? "🙈" : "👁️"}
                </button>
              </div>
              {passwordValue.length > 0 && (
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" }}>
                  <div style={{ flex: 1, height: "3px", borderRadius: "99px", background: "#e8e8e8" }}>
                    <div style={{ height: "100%", borderRadius: "99px", background: strengthColors[passwordStrength], width: `${(passwordStrength / 3) * 100}%`, transition: "width 0.3s" }} />
                  </div>
                  <span style={{ fontSize: "11px", color: "#999", width: "32px" }}>{strengthLabel}</span>
                </div>
              )}
            </Field>
            <Field label="Confirm password" required>
              <div style={{ position: "relative" }}>
                <FocusableInput type={showConfirm ? "text" : "password"} name="confirm" required
                  value={employer.confirm} onChange={handleEmployerChange} placeholder="Re-enter your password"
                  style={{ paddingRight: "40px", borderColor: employer.confirm.length > 0 ? (passwordsMatch ? "#86efac" : "#fca5a5") : undefined }} />
                <button type="button" onClick={() => setShowConfirm((v) => !v)}
                  style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "#aaa" }}>
                  {showConfirm ? "🙈" : "👁️"}
                </button>
              </div>
              {employer.confirm.length > 0 && !passwordsMatch && (
                <p style={{ fontSize: "11px", color: "#e74c3c", marginTop: "4px" }}>Passwords do not match</p>
              )}
            </Field>
            <PrimaryBtn type="submit">Continue &nbsp;→</PrimaryBtn>
            <p style={{ fontSize: "12px", color: "#aaa", textAlign: "center", marginTop: "16px" }}>
              Already have an account? <Link href="/login" style={{ color: BRAND, fontWeight: 500, textDecoration: "none" }}>Log in</Link>
            </p>
          </form>
        )}

        {/* ── EMPLOYER STEP 2 ── */}
        {!success && role === "employer" && step === 2 && (
          <form onSubmit={handleSubmit}>
            <Field label="Industry" required>
              <FocusableSelect name="industry" required value={employer.industry} onChange={handleEmployerChange}>
                <option value="">Select your industry</option>
                {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
              </FocusableSelect>
            </Field>
            <Field label="Company size" required hint="Number of employees">
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "4px" }}>
                {COMPANY_SIZES.map((s) => (
                  <button
                    key={s} type="button"
                    onClick={() => setEmployer((prev) => ({ ...prev, companySize: s }))}
                    style={{
                      padding: "8px 14px", borderRadius: "8px", fontSize: "12px", fontWeight: 600,
                      fontFamily: "inherit", cursor: "pointer", transition: "all 0.15s",
                      background: employer.companySize === s ? "rgba(83,74,183,0.1)" : "rgba(255,255,255,0.6)",
                      border: `1px solid ${employer.companySize === s ? BRAND : "rgba(255,255,255,0.85)"}`,
                      color: employer.companySize === s ? BRAND : "#666",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </Field>
            {error && (
              <p style={{ fontSize: "13px", color: "#e74c3c", background: "rgba(255,255,255,0.6)", border: "1px solid #fca5a5", borderRadius: "8px", padding: "10px 12px", marginBottom: "14px" }}>
                {error}
              </p>
            )}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "10px" }}>
              <BackBtn onClick={() => setStep(1)} />
              <PrimaryBtn type="submit" disabled={loading}>
                {loading ? "Creating…" : "Create account"}
              </PrimaryBtn>
            </div>
            <p style={{ fontSize: "12px", color: "#aaa", textAlign: "center", marginTop: "16px" }}>
              By signing up you agree to our{" "}
              <Link href="/terms-of-service" style={{ color: BRAND, fontWeight: 500, textDecoration: "none" }}>Terms</Link>{" "}
              &amp; <Link href="/privacy-policy" style={{ color: BRAND, fontWeight: 500, textDecoration: "none" }}>Privacy Policy</Link>
            </p>
          </form>
        )}

        {/* Social login — step 1 only */}
        {!success && step === 1 && (
          <>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", margin: "20px 0 16px", color: "#bbb", fontSize: "11px", fontWeight: 500, letterSpacing: "0.06em", textTransform: "uppercase" }}>
              <span style={{ flex: 1, height: "1px", background: "#ebebeb", display: "block" }} />
              or sign up with
              <span style={{ flex: 1, height: "1px", background: "#ebebeb", display: "block" }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
              {[
                {
                  label: "Google",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                  ),
                },
                {
                  label: "LinkedIn",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#0A66C2">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.79M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
                    </svg>
                  ),
                },
              ].map(({ label, icon }) => (
                <button key={label} type="button" style={{
                  display: "flex", alignItems: "center", justifyContent: "center", gap: "8px",
                  padding: "10px 12px", border: "1px solid rgba(255,255,255,0.85)", borderRadius: "8px",
                  background: "rgba(255,255,255,0.8)", fontSize: "13px", fontWeight: 500,
                  fontFamily: "inherit", color: "#333", cursor: "pointer",
                }}>
                  {icon} {label}
                </button>
              ))}
            </div>
          </>
        )}

      </div>
    </div>
  );
}
