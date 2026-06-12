"use client";

import Link from "next/link";

// ── Data ───────────────────────────────────────────────────────────────────────

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Employer Posts a Job",
    desc: "The employer creates a job listing with clear requirements, milestones, and a defined budget. Freelancers submit proposals.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    color: "from-blue-500 to-indigo-600",
    bg: "bg-blue-50",
    border: "border-blue-100",
    dot: "bg-blue-500",
  },
  {
    step: "02",
    title: "Employer Funds Escrow",
    desc: "Before work begins, the employer deposits the agreed amount into our secure escrow vault. Funds are locked — not accessible to anyone until conditions are met.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
    color: "from-violet-500 to-purple-600",
    bg: "bg-violet-50",
    border: "border-violet-100",
    dot: "bg-violet-500",
  },
  {
    step: "03",
    title: "Freelancer Starts Work",
    desc: "With payment secured in escrow, the freelancer works confidently knowing they will be paid. Progress is tracked via milestones on the platform.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    color: "from-emerald-500 to-teal-600",
    bg: "bg-emerald-50",
    border: "border-emerald-100",
    dot: "bg-emerald-500",
  },
  {
    step: "04",
    title: "Work Delivered & Reviewed",
    desc: "The freelancer submits completed work. The employer reviews deliverables against the agreed scope within a 5-day review window.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    color: "from-amber-500 to-orange-500",
    bg: "bg-amber-50",
    border: "border-amber-100",
    dot: "bg-amber-500",
  },
  {
    step: "05",
    title: "Payment Released",
    desc: "Once the employer approves the work, funds are instantly released to the freelancer's wallet. Both parties can then leave verified reviews.",
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: "from-green-500 to-emerald-600",
    bg: "bg-green-50",
    border: "border-green-100",
    dot: "bg-green-500",
  },
];

const TRUST_BADGES = [
  { label: "SSL Encrypted", icon: "🔒" },
  { label: "RBI Compliant", icon: "🏦" },
  { label: "256-bit Security", icon: "🛡️" },
  { label: "PCI DSS Certified", icon: "✅" },
  { label: "24/7 Monitoring", icon: "👁️" },
];

// ── Hero Section ───────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white">
      {/* Background pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      {/* Glow blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Left copy */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold px-4 py-2 rounded-full mb-6">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
              Trusted by 50,000+ professionals
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
              Payments Protected.{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
                Always.
              </span>
            </h1>

            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
              WinkGetJob&apos;s escrow system ensures employers only pay for work they approve, and freelancers always get paid for work they deliver. Zero risk. Full transparency.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Link
                href="/register"
                className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-7 py-3.5 rounded-xl transition-all shadow-lg shadow-green-500/25 hover:shadow-green-400/30 hover:-translate-y-0.5"
              >
                Get Started Free
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href="#how-it-works"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold px-7 py-3.5 rounded-xl transition-all"
              >
                See How It Works
              </Link>
            </div>

            {/* Trust badges */}
            <div className="flex flex-wrap items-center gap-3 mt-8 justify-center lg:justify-start">
              {TRUST_BADGES.map((b) => (
                <span
                  key={b.label}
                  className="flex items-center gap-1.5 text-xs font-medium text-slate-400 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full"
                >
                  <span>{b.icon}</span>
                  {b.label}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Escrow vault illustration */}
          <div className="flex-1 flex justify-center lg:justify-end w-full max-w-md lg:max-w-none">
            <div className="relative w-full max-w-sm">
              {/* Main vault card */}
              <div className="bg-white/10 backdrop-blur border border-white/15 rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                      <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <span className="text-sm font-bold text-white">Escrow Vault</span>
                  </div>
                  <span className="text-xs bg-green-500/20 text-green-400 border border-green-500/30 px-2.5 py-1 rounded-full font-semibold">
                    ● Secured
                  </span>
                </div>

                <div className="space-y-3 mb-5">
                  {[
                    { label: "E-commerce React App", amount: "₹1,45,000", status: "Held", color: "text-violet-400" },
                    { label: "Backend API (Django)", amount: "₹75,000", status: "Held", color: "text-violet-400" },
                    { label: "Mobile App (React Native)", amount: "₹35,000", status: "Releasing", color: "text-amber-400" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center justify-between bg-white/5 rounded-xl px-4 py-3">
                      <div>
                        <p className="text-xs font-semibold text-white truncate max-w-[140px]">{item.label}</p>
                        <p className={`text-[10px] font-medium mt-0.5 ${item.color}`}>{item.status}</p>
                      </div>
                      <p className="text-sm font-extrabold text-white">{item.amount}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-white/10 pt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-400">Total in Escrow</span>
                  <span className="text-xl font-extrabold text-green-400">₹2,55,000</span>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 hidden sm:flex bg-green-500 text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-lg shadow-green-500/40 flex items-center gap-1.5">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
                100% Secure
              </div>
              <div className="absolute -bottom-4 -left-4 hidden sm:flex bg-white text-slate-800 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
                🔒 Funds Protected
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ── How It Works ───────────────────────────────────────────────────────────────

function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-12 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold text-green-600 bg-green-50 border border-green-100 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wider">
            How It Works
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Simple. Secure. Transparent.
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Our 5-step escrow process protects both employers and freelancers at every stage of the project lifecycle.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical connector line (desktop) */}
          <div className="hidden lg:block absolute left-1/2 top-8 bottom-8 w-px bg-gradient-to-b from-blue-200 via-violet-200 via-emerald-200 via-amber-200 to-green-200 -translate-x-1/2" />

          <div className="space-y-8 lg:space-y-0">
            {HOW_IT_WORKS.map((step, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div
                  key={step.step}
                  className={`relative flex flex-col lg:flex-row items-center gap-6 lg:gap-0 ${
                    isLeft ? "lg:flex-row" : "lg:flex-row-reverse"
                  }`}
                >
                  {/* Card */}
                  <div className={`w-full lg:w-[calc(50%-3rem)] ${isLeft ? "lg:pr-8 lg:text-right" : "lg:pl-8 lg:text-left"}`}>
                    <div className={`bg-white border ${step.border} rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow group`}>
                      <div className={`flex items-center gap-3 mb-3 ${isLeft ? "lg:flex-row-reverse" : ""}`}>
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${step.color} flex items-center justify-center text-white shadow-sm shrink-0`}>
                          {step.icon}
                        </div>
                        <div>
                          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Step {step.step}</span>
                          <h3 className="text-base font-extrabold text-gray-900">{step.title}</h3>
                        </div>
                      </div>
                      <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>

                  {/* Center dot */}
                  <div className="hidden lg:flex absolute left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white border-4 border-gray-100 shadow-md items-center justify-center z-10">
                    <div className={`w-5 h-5 rounded-full ${step.dot}`} />
                  </div>

                  {/* Spacer for opposite side */}
                  <div className="hidden lg:block w-[calc(50%-3rem)]" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Escrow Process Detail Cards ───────────────────────────────────────────────

const PROCESS_CARDS = [
  {
    phase: "Phase 1",
    title: "Employer Submits Payment",
    color: "border-t-blue-500",
    headerBg: "bg-blue-500",
    items: [
      { icon: "💳", text: "Pay via UPI, NEFT, IMPS, or Card" },
      { icon: "🔐", text: "Funds locked in a dedicated escrow vault" },
      { icon: "📧", text: "Instant confirmation email & receipt" },
      { icon: "📋", text: "Smart contract auto-generated for the project" },
    ],
    note: "Employer's funds are debited immediately and held securely. No one — not even WinkGetJob — can access them without both parties' consent.",
    noteColor: "bg-blue-50 border-blue-100 text-blue-700",
    amount: "₹1,45,000",
    amountLabel: "Deposited",
    amountColor: "text-blue-600",
  },
  {
    phase: "Phase 2",
    title: "Platform Securely Holds Payment",
    color: "border-t-violet-500",
    headerBg: "bg-violet-500",
    items: [
      { icon: "🏦", text: "Funds held in RBI-regulated escrow account" },
      { icon: "🛡️", text: "256-bit AES encryption on all transactions" },
      { icon: "📊", text: "Real-time balance visible to both parties" },
      { icon: "⏱️", text: "Milestone-based partial release supported" },
    ],
    note: "Our escrow infrastructure is audited quarterly by independent security firms. Your money is insured up to ₹10 Lakhs per transaction.",
    noteColor: "bg-violet-50 border-violet-100 text-violet-700",
    amount: "₹2,55,000",
    amountLabel: "Currently Held",
    amountColor: "text-violet-600",
  },
  {
    phase: "Phase 3",
    title: "Payment Released on Completion",
    color: "border-t-green-500",
    headerBg: "bg-green-500",
    items: [
      { icon: "✅", text: "Employer reviews & approves deliverables" },
      { icon: "⚡", text: "Instant transfer to freelancer's wallet" },
      { icon: "🧾", text: "Auto-generated invoice & tax receipt" },
      { icon: "⭐", text: "Both parties can leave verified reviews" },
    ],
    note: "If the employer doesn't respond within 5 days of delivery, funds are auto-released to the freelancer. No delays, no excuses.",
    noteColor: "bg-green-50 border-green-100 text-green-700",
    amount: "₹1,30,000",
    amountLabel: "Released This Month",
    amountColor: "text-green-600",
  },
];

function ProcessCardsSection() {
  return (
    <section className="py-12 sm:py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold text-violet-600 bg-violet-50 border border-violet-100 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wider">
            Escrow Lifecycle
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Every Rupee. Fully Accounted For.
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            From deposit to delivery — here&apos;s exactly what happens to your money at each phase.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROCESS_CARDS.map((card) => (
            <div
              key={card.phase}
              className={`bg-white rounded-2xl border border-gray-100 shadow-sm border-t-4 ${card.color} overflow-hidden hover:shadow-lg transition-shadow`}
            >
              <div className="px-6 pt-6 pb-4">
                <span className={`inline-block text-[10px] font-bold text-white ${card.headerBg} px-2.5 py-1 rounded-full mb-3 uppercase tracking-wider`}>
                  {card.phase}
                </span>
                <h3 className="text-lg font-extrabold text-gray-900 mb-4">{card.title}</h3>
                <div className="bg-gray-50 rounded-xl px-4 py-3 mb-5 flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-medium">{card.amountLabel}</span>
                  <span className={`text-xl font-extrabold ${card.amountColor}`}>{card.amount}</span>
                </div>
                <ul className="space-y-3">
                  {card.items.map((item) => (
                    <li key={item.text} className="flex items-start gap-3">
                      <span className="text-base shrink-0 mt-0.5">{item.icon}</span>
                      <span className="text-sm text-gray-600 leading-snug">{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className={`mx-4 mb-5 p-3.5 rounded-xl border text-xs leading-relaxed ${card.noteColor}`}>
                {card.note}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Dispute Resolution ─────────────────────────────────────────────────────────

const DISPUTE_STEPS = [
  {
    num: "1",
    title: "Raise a Dispute",
    desc: "Either party can raise a dispute within 14 days of delivery. Submit evidence — screenshots, files, chat logs.",
    icon: "🚨",
    color: "bg-red-100 text-red-600 border-red-200",
  },
  {
    num: "2",
    title: "Mediation Begins",
    desc: "A dedicated WinkGetJob mediator reviews all submitted evidence and contacts both parties within 24 hours.",
    icon: "🤝",
    color: "bg-amber-100 text-amber-600 border-amber-200",
  },
  {
    num: "3",
    title: "Resolution Proposed",
    desc: "The mediator proposes a fair resolution — full release, partial release, or full refund — based on evidence.",
    icon: "⚖️",
    color: "bg-blue-100 text-blue-600 border-blue-200",
  },
  {
    num: "4",
    title: "Funds Disbursed",
    desc: "Once both parties accept the resolution (or after 72 hrs), funds are disbursed as per the mediator's decision.",
    icon: "✅",
    color: "bg-green-100 text-green-600 border-green-200",
  },
];

const DISPUTE_STATS = [
  { value: "94%", label: "Disputes resolved in < 48 hrs" },
  { value: "₹0", label: "Cost to raise a dispute" },
  { value: "24/7", label: "Support availability" },
  { value: "100%", label: "Funds protected during dispute" },
];

function DisputeSection() {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start">
          <div className="flex-1">
            <span className="inline-block text-xs font-bold text-red-600 bg-red-50 border border-red-100 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wider">
              Dispute Resolution
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
              Disagreements Happen.{" "}
              <span className="text-red-500">We&apos;ve Got You.</span>
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-8">
              Our trained mediation team steps in whenever there&apos;s a disagreement. Funds stay locked in escrow until a fair resolution is reached — protecting both sides.
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8">
              {DISPUTE_STATS.map((s) => (
                <div key={s.label} className="bg-gray-50 border border-gray-100 rounded-2xl p-4 text-center">
                  <p className="text-2xl font-extrabold text-gray-900">{s.value}</p>
                  <p className="text-xs text-gray-400 mt-1 leading-snug">{s.label}</p>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 rounded-2xl">
              <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center shrink-0 text-lg">🆘</div>
              <div>
                <p className="text-sm font-bold text-gray-900">Need to raise a dispute?</p>
                <p className="text-xs text-gray-500 mt-0.5">
                  Contact our support team at{" "}
                  <span className="text-red-600 font-semibold">disputes@winkgetjob.com</span>
                </p>
              </div>
            </div>
          </div>
          <div className="flex-1 space-y-4">
            {DISPUTE_STEPS.map((step) => (
              <div
                key={step.num}
                className="flex items-start gap-4 p-5 bg-gray-50 border border-gray-100 rounded-2xl hover:border-gray-200 hover:shadow-sm transition-all"
              >
                <div className={`w-12 h-12 rounded-xl border flex items-center justify-center text-xl shrink-0 ${step.color}`}>
                  {step.icon}
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Step {step.num}</span>
                  <h4 className="text-sm font-extrabold text-gray-900 mb-1">{step.title}</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Pricing / Subscription Cards ─────────────────────────────────────────────────

const PLANS = [
  {
    name: "Starter",
    price: "Free",
    period: "",
    desc: "Perfect for individuals just getting started on the platform.",
    color: "border-gray-200",
    badge: "",
    badgeColor: "",
    btnClass: "border border-gray-300 text-gray-700 hover:bg-gray-50",
    features: [
      { text: "Up to 2 active escrow contracts", ok: true },
      { text: "Basic milestone tracking", ok: true },
      { text: "Email support (48 hr response)", ok: true },
      { text: "2.5% platform fee per transaction", ok: true },
      { text: "Priority dispute resolution", ok: false },
      { text: "Dedicated account manager", ok: false },
      { text: "Instant payment release", ok: false },
      { text: "Advanced analytics dashboard", ok: false },
    ],
    escrowLimit: "₹50,000",
    fee: "2.5%",
  },
  {
    name: "Professional",
    price: "₹999",
    period: "/ month",
    desc: "For growing freelancers and small businesses with regular projects.",
    color: "border-green-500",
    badge: "Most Popular",
    badgeColor: "bg-green-500 text-white",
    btnClass: "bg-green-600 text-white hover:bg-green-700 shadow-lg shadow-green-500/25",
    features: [
      { text: "Up to 10 active escrow contracts", ok: true },
      { text: "Advanced milestone tracking", ok: true },
      { text: "Priority email & chat support (4 hr)", ok: true },
      { text: "1.5% platform fee per transaction", ok: true },
      { text: "Priority dispute resolution", ok: true },
      { text: "Dedicated account manager", ok: false },
      { text: "Instant payment release", ok: false },
      { text: "Advanced analytics dashboard", ok: true },
    ],
    escrowLimit: "₹5,00,000",
    fee: "1.5%",
  },
  {
    name: "Enterprise",
    price: "₹4,999",
    period: "/ month",
    desc: "For agencies and companies managing large-scale freelance operations.",
    color: "border-indigo-500",
    badge: "Best Value",
    badgeColor: "bg-indigo-600 text-white",
    btnClass: "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-500/25",
    features: [
      { text: "Unlimited escrow contracts", ok: true },
      { text: "Custom milestone workflows", ok: true },
      { text: "24/7 phone, email & chat support", ok: true },
      { text: "0.8% platform fee per transaction", ok: true },
      { text: "Priority dispute resolution (< 12 hr)", ok: true },
      { text: "Dedicated account manager", ok: true },
      { text: "Instant payment release", ok: true },
      { text: "Advanced analytics dashboard", ok: true },
    ],
    escrowLimit: "Unlimited",
    fee: "0.8%",
  },
];

function PricingSection() {
  return (
    <section id="pricing" className="py-12 sm:py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wider">
            Pricing Plans
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Choose Your Protection Level
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            All plans include our core escrow protection. Upgrade for lower fees, higher limits, and premium support.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-white rounded-2xl border-2 ${plan.color} shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col`}
            >
              {plan.badge && (
                <div className={`absolute top-4 right-4 text-[10px] font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider ${plan.badgeColor}`}>
                  {plan.badge}
                </div>
              )}

              <div className="p-6 flex-1">
                <h3 className="text-lg font-extrabold text-gray-900 mb-1">{plan.name}</h3>
                <p className="text-xs text-gray-400 mb-4 leading-snug">{plan.desc}</p>

                <div className="flex items-end gap-1 mb-2">
                  <span className="text-4xl font-extrabold text-gray-900">{plan.price}</span>
                  {plan.period && <span className="text-sm text-gray-400 mb-1">{plan.period}</span>}
                </div>

                {/* Key stats */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-xs text-gray-400">Escrow Limit</p>
                    <p className="text-sm font-extrabold text-gray-800 mt-0.5">{plan.escrowLimit}</p>
                  </div>
                  <div className="bg-gray-50 rounded-xl p-3 text-center">
                    <p className="text-xs text-gray-400">Platform Fee</p>
                    <p className="text-sm font-extrabold text-gray-800 mt-0.5">{plan.fee}</p>
                  </div>
                </div>

                {/* Feature list */}
                <ul className="space-y-2.5 mb-6">
                  {plan.features.map((f) => (
                    <li key={f.text} className="flex items-start gap-2.5">
                      {f.ok ? (
                        <svg className="w-4 h-4 text-green-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      ) : (
                        <svg className="w-4 h-4 text-gray-200 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      )}
                      <span className={`text-sm leading-snug ${f.ok ? "text-gray-700" : "text-gray-300"}`}>{f.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="px-6 pb-6">
                <button className={`w-full py-3 rounded-xl text-sm font-bold transition-all ${plan.btnClass}`}>
                  {plan.price === "Free" ? "Get Started Free" : `Upgrade to ${plan.name}`}
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-xs text-gray-400 mt-6">
          All prices are exclusive of GST. Annual billing available at 20% discount. Cancel anytime.
        </p>
      </div>
    </section>
  );
}

// ── Trust & Security Section ───────────────────────────────────────────────────

const SECURITY_FEATURES = [
  {
    icon: "🔒",
    title: "256-bit SSL Encryption",
    desc: "Every transaction and data exchange is protected with bank-grade SSL encryption. Your data is never transmitted in plain text.",
    badge: "Verified",
    badgeColor: "bg-green-100 text-green-700",
  },
  {
    icon: "🏦",
    title: "RBI-Regulated Escrow",
    desc: "Our escrow accounts are maintained with RBI-licensed payment aggregators. Fully compliant with FEMA and Indian payment regulations.",
    badge: "Compliant",
    badgeColor: "bg-blue-100 text-blue-700",
  },
  {
    icon: "🛡️",
    title: "PCI DSS Certified",
    desc: "We are PCI DSS Level 1 certified — the highest standard for payment card data security. Your card details are never stored on our servers.",
    badge: "Certified",
    badgeColor: "bg-violet-100 text-violet-700",
  },
  {
    icon: "👁️",
    title: "24/7 Fraud Monitoring",
    desc: "Our AI-powered fraud detection system monitors every transaction in real time, flagging suspicious activity before it becomes a problem.",
    badge: "Active",
    badgeColor: "bg-amber-100 text-amber-700",
  },
  {
    icon: "🧑‍⚖️",
    title: "Independent Audits",
    desc: "Our financial systems are audited quarterly by Big 4 accounting firms. Audit reports are available to Enterprise customers on request.",
    badge: "Quarterly",
    badgeColor: "bg-indigo-100 text-indigo-700",
  },
  {
    icon: "💰",
    title: "Insured Funds",
    desc: "All escrow funds are insured up to ₹10 Lakhs per transaction through our banking partners. Your money is protected even in edge cases.",
    badge: "Up to ₹10L",
    badgeColor: "bg-emerald-100 text-emerald-700",
  },
];

const TESTIMONIALS = [
  {
    name: "Priya Mehta",
    role: "Founder, TechNova Solutions",
    initials: "PM",
    color: "bg-pink-500",
    text: "The escrow system gave me complete confidence to hire freelancers for large projects. I knew my money was safe until I approved the work. Absolutely brilliant.",
    rating: 5,
  },
  {
    name: "Rahul Sharma",
    role: "Senior React Developer",
    initials: "RS",
    color: "bg-green-600",
    text: "As a freelancer, knowing the payment is already locked in escrow before I start working is a game changer. No more chasing clients for payments.",
    rating: 5,
  },
  {
    name: "Vikram Nair",
    role: "VP Engineering, CloudNest",
    initials: "VN",
    color: "bg-indigo-500",
    text: "We manage 15+ freelancers simultaneously. The milestone-based escrow release and the analytics dashboard make it incredibly easy to track everything.",
    rating: 5,
  },
];

function TrustSection() {
  return (
    <section className="py-12 sm:py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Security Features */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold text-green-600 bg-green-50 border border-green-100 px-4 py-1.5 rounded-full mb-4 uppercase tracking-wider">
            Trust & Security
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">
            Built on a Foundation of Trust
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            We take security seriously. Here&apos;s every layer of protection we have in place for your money and data.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {SECURITY_FEATURES.map((f) => (
            <div
              key={f.title}
              className="group p-5 bg-gray-50 border border-gray-100 rounded-2xl hover:bg-white hover:border-gray-200 hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between mb-3">
                <span className="text-3xl">{f.icon}</span>
                <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${f.badgeColor}`}>{f.badge}</span>
              </div>
              <h4 className="text-sm font-extrabold text-gray-900 mb-2">{f.title}</h4>
              <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-10">
          <h3 className="text-2xl font-extrabold text-gray-900 mb-2">Trusted by Thousands</h3>
          <p className="text-gray-400 text-sm">Real experiences from employers and freelancers on WinkGetJob</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="bg-gray-50 border border-gray-100 rounded-2xl p-5 hover:shadow-md transition-shadow">
              {/* Stars */}
              <div className="flex items-center gap-0.5 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full ${t.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">{t.name}</p>
                  <p className="text-xs text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Footer CTA ─────────────────────────────────────────────────────────────────

const FOOTER_STATS = [
  { value: "50,000+", label: "Professionals" },
  { value: "₹120 Cr+", label: "Secured in Escrow" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "4.9★", label: "Average Rating" },
];

function FooterCTA() {
  return (
    <section className="py-12 sm:py-20 bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />
      <div className="absolute top-0 right-0 w-96 h-96 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-16">
          {FOOTER_STATS.map((s) => (
            <div key={s.label} className="text-center bg-white/5 border border-white/10 rounded-2xl py-5 px-4">
              <p className="text-2xl sm:text-3xl font-extrabold text-white">{s.value}</p>
              <p className="text-xs text-slate-400 mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        {/* CTA block */}
        <div className="text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
            Ready to Work with{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
              Zero Risk?
            </span>
          </h2>
          <p className="text-slate-300 text-lg max-w-xl mx-auto mb-8">
            Join 50,000+ professionals who trust WinkGetJob&apos;s escrow system to protect every project, every payment, every time.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-10">
            <Link
              href="/register"
              className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-400 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-green-500/25 hover:-translate-y-0.5"
            >
              Start for Free
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link
              href="/support"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/10 text-white font-semibold px-8 py-4 rounded-xl transition-all"
            >
              Talk to Sales
            </Link>
          </div>

          {/* Trust line */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
            {[
              "🔒 SSL Secured",
              "🏦 RBI Compliant",
              "✅ PCI DSS Certified",
              "🛡️ Funds Insured",
              "⚡ Instant Payouts",
            ].map((item) => (
              <span key={item} className="flex items-center gap-1.5">{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ── Page (Parts 1 + 2 — more sections in Part 3) ──────────────────────────────

export default function EscrowPage() {
  return (
    <main className="min-h-screen bg-gray-50 font-sans">
      <HeroSection />
      <HowItWorksSection />
      <ProcessCardsSection />
      <DisputeSection />

      <PricingSection />
      <TrustSection />
      <FooterCTA />
    </main>
  );
}
