"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  PencilIcon, ClipboardListIcon, SearchIcon, HandshakeIcon, BarChartIcon,
  CheckCircleIcon, StarIcon, IdCardIcon, EnvelopeIcon, LaptopCodeIcon,
  CreditCardIcon, LockIcon, ShieldCheckIcon, ZapIcon, type IconComponent,
} from "../components/Icon";

type FlowKey = "clients" | "freelancers";

interface Step {
  title: string;
  desc: string;
  Icon: IconComponent;
}

const CLIENT_STEPS: Step[] = [
  { title: "Register", desc: "Create a free employer account in under 2 minutes — no credit card required.", Icon: PencilIcon },
  { title: "Post a Job", desc: "Describe your project, set a budget and timeline, and publish your listing to reach thousands of freelancers.", Icon: ClipboardListIcon },
  { title: "Find Freelancers", desc: "Browse verified profiles or review incoming proposals — filter by skill, rate, and experience level.", Icon: SearchIcon },
  { title: "Hire", desc: "Send a hire request and fund escrow to secure your payment before work begins.", Icon: HandshakeIcon },
  { title: "Manage Work", desc: "Track milestones, message your freelancer, and monitor progress from a single dashboard.", Icon: BarChartIcon },
  { title: "Complete", desc: "Approve the final deliverables and release payment from escrow to your freelancer.", Icon: CheckCircleIcon },
  { title: "Review", desc: "Rate your experience and help other employers find great talent.", Icon: StarIcon },
];

const FREELANCER_STEPS: Step[] = [
  { title: "Register", desc: "Sign up for free as a job seeker — it only takes a couple of minutes.", Icon: PencilIcon },
  { title: "Profile", desc: "Add your skills, experience, portfolio, and a professional bio to stand out.", Icon: IdCardIcon },
  { title: "Find Jobs", desc: "Search and filter open listings that match your skills, budget, and availability.", Icon: SearchIcon },
  { title: "Apply", desc: "Submit a tailored proposal highlighting your relevant experience and rate.", Icon: EnvelopeIcon },
  { title: "Get Hired", desc: "Once a client accepts your proposal, the contract moves straight to your Active Jobs.", Icon: HandshakeIcon },
  { title: "Work", desc: "Deliver quality work, log milestones or hours, and stay in touch through built-in messaging.", Icon: LaptopCodeIcon },
  { title: "Payment", desc: "Payment is released from escrow within 24–48 hours of approval — safely and on time.", Icon: CreditCardIcon },
  { title: "Review", desc: "Rate your client and build your reputation for future opportunities.", Icon: StarIcon },
];

const FLOWS: Record<FlowKey, { label: string; steps: Step[]; cta: { label: string; href: string }; color: string }> = {
  clients: {
    label: "For Clients",
    steps: CLIENT_STEPS,
    cta: { label: "Post a Job", href: "/register" },
    color: "green",
  },
  freelancers: {
    label: "For Freelancers",
    steps: FREELANCER_STEPS,
    cta: { label: "Find Work", href: "/jobs" },
    color: "blue",
  },
};

function StepCard({ step, index, accent }: { step: Step; index: number; accent: "green" | "blue" }) {
  const ring = accent === "green" ? "border-green-100 hover:border-green-300" : "border-blue-100 hover:border-blue-300";
  const badge = accent === "green" ? "bg-green-600" : "bg-blue-600";
  return (
    <div className={`relative bg-white rounded-2xl border ${ring} shadow-sm hover:shadow-md transition-all p-6 flex flex-col gap-3`}>
      <div className="flex items-center justify-between">
        <step.Icon className="w-7 h-7 text-gray-700" />
        <span className={`w-7 h-7 rounded-full ${badge} text-white text-xs font-bold flex items-center justify-center shrink-0`}>
          {index + 1}
        </span>
      </div>
      <h3 className="text-base font-bold text-gray-900">{step.title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
    </div>
  );
}

function HowItWorksContent() {
  const searchParams = useSearchParams();
  const initial: FlowKey = searchParams.get("for") === "freelancers" ? "freelancers" : "clients";
  const [flow, setFlow] = useState<FlowKey>(initial);
  const active = FLOWS[flow];
  const accent: "green" | "blue" = flow === "clients" ? "green" : "blue";

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-14 sm:py-20 border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <ZapIcon className="w-3.5 h-3.5" /> Simple, transparent, secure
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">How WinkGetJob Works</h1>
          <p className="text-gray-600 leading-relaxed max-w-xl mx-auto">
            Whether you&apos;re hiring talent or looking for your next project, here&apos;s exactly what to expect —
            from sign-up to getting paid, every step is protected by escrow.
          </p>
        </div>
      </div>

      {/* Tab toggle */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-7 relative z-10">
        <div className="flex justify-center">
          <div className="inline-flex bg-white border border-gray-200 rounded-2xl shadow-md p-1.5 gap-1">
            {(Object.keys(FLOWS) as FlowKey[]).map((key) => {
              const isActive = flow === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFlow(key)}
                  className={`px-5 sm:px-7 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                    isActive
                      ? key === "clients"
                        ? "bg-green-600 text-white shadow-sm"
                        : "bg-blue-600 text-white shadow-sm"
                      : "text-gray-500 hover:text-gray-800"
                  }`}
                >
                  {FLOWS[key].label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Steps */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-2">
          {flow === "clients" ? "Hiring, from job post to done" : "From sign-up to getting paid"}
        </h2>
        <p className="text-gray-500 text-center max-w-lg mx-auto mb-10 sm:mb-12 text-sm">
          {flow === "clients"
            ? "Seven steps to finding and hiring the right freelancer for your project."
            : "Eight steps to landing your next project and getting paid safely."}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {active.steps.map((step, i) => (
            <StepCard key={step.title} step={step} index={i} accent={accent} />
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href={active.cta.href}
            className={`inline-flex items-center gap-2 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-sm shadow-sm ${
              accent === "green" ? "bg-green-600 hover:bg-green-700 shadow-green-200" : "bg-blue-600 hover:bg-blue-700 shadow-blue-200"
            }`}
          >
            {active.cta.label}
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
          </Link>
          <Link
            href="/help-center"
            className="inline-flex items-center gap-2 text-gray-700 font-semibold px-8 py-3.5 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors text-sm"
          >
            Have questions? Visit Help Center
          </Link>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-gray-50 border-t border-gray-100 py-14">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="w-11 h-11 rounded-xl bg-green-50 text-green-700 flex items-center justify-center mx-auto mb-2">
              <LockIcon className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-gray-900 text-sm mb-1">Escrow-protected payments</h3>
            <p className="text-xs text-gray-500 leading-relaxed">Funds are held securely until work is approved on both sides.</p>
          </div>
          <div>
            <div className="w-11 h-11 rounded-xl bg-green-50 text-green-700 flex items-center justify-center mx-auto mb-2">
              <CheckCircleIcon className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-gray-900 text-sm mb-1">Verified profiles</h3>
            <p className="text-xs text-gray-500 leading-relaxed">Email, phone, and company verification build trust across the platform.</p>
          </div>
          <div>
            <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center mx-auto mb-2">
              <ShieldCheckIcon className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-gray-900 text-sm mb-1">Dispute resolution</h3>
            <p className="text-xs text-gray-500 leading-relaxed">Our Trust &amp; Safety team reviews every dispute and report fairly.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function HowItWorksClient() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <HowItWorksContent />
    </Suspense>
  );
}
