import Link from "next/link";

const cards = [
  {
    eyebrow: "For Employers",
    title: "I want to hire a freelancer",
    description: "Find skilled professionals, compare profiles, and hire with confidence.",
    benefits: ["Verified freelancers", "Secure payments", "200+ skill categories"],
    primary:   { label: "Browse Freelancers", href: "/freelancers" },
    secondary: { label: "Post a Job",         href: "/employer/post-job" },
    cardBg:      "bg-gradient-to-br from-[#f0fdf4] via-white to-white",
    cardHoverBg: "hover:from-[#d1fae5] hover:via-[#f0fdf4] hover:to-white",
    glow:        "bg-green-400/18",
    iconBg:      "bg-green-100 group-hover:bg-green-200",
    iconColor:   "text-green-600",
    eyebrowColor:"text-green-600",
    dot:         "bg-green-500",
    checkColor:  "text-green-500",
    primaryBtn:  "bg-green-600 hover:bg-green-700 shadow-sm shadow-green-300/60 text-white",
    secondaryBtn:"border border-green-200 text-green-700 hover:bg-green-50",
    borderHover: "hover:border-green-200",
    shadowHover: "hover:shadow-green-900/8",
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a4 4 0 00-5.356-3.712M9 20H4v-2a4 4 0 015.356-3.712M15 7a4 4 0 11-8 0 4 4 0 018 0zm6 3a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    eyebrow: "For Freelancers",
    title: "I want to find work",
    description: "Discover relevant jobs, showcase your skills, and get paid securely.",
    benefits: ["Free profile", "Relevant job matching", "On-time payments"],
    primary:   { label: "Browse Jobs",          href: "/jobs" },
    secondary: { label: "Create Free Profile",  href: "/register" },
    cardBg:      "bg-gradient-to-br from-[#f1f5f9] via-white to-white",
    cardHoverBg: "hover:from-[#dde4ef] hover:via-[#f1f5f9] hover:to-white",
    glow:        "bg-slate-400/18",
    iconBg:      "bg-slate-100 group-hover:bg-slate-200",
    iconColor:   "text-slate-700",
    eyebrowColor:"text-slate-500",
    dot:         "bg-slate-400",
    checkColor:  "text-slate-400",
    primaryBtn:  "bg-gray-900 hover:bg-gray-800 shadow-sm shadow-gray-900/15 text-white",
    secondaryBtn:"border border-gray-200 text-gray-700 hover:bg-gray-50",
    borderHover: "hover:border-slate-300",
    shadowHover: "hover:shadow-slate-900/8",
    icon: (
      <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7h-3V5a2 2 0 00-2-2H9a2 2 0 00-2 2v2H4a1 1 0 00-1 1v10a2 2 0 002 2h14a2 2 0 002-2V8a1 1 0 00-1-1zM9 5h6v2H9V5z" />
      </svg>
    ),
  },
] as const;

/* Tiny check SVG — used inline in benefits */
function Check({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 10 10" fill="none">
      <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function DiscoverPaths() {
  return (
    <section className="relative py-8 sm:py-11 overflow-hidden bg-[#f8f9fb]">
      {/* Background glows */}
      <div className="pointer-events-none absolute -top-16 -left-16 w-60 h-60 bg-green-300/12 rounded-full blur-[72px]" />
      <div className="pointer-events-none absolute -bottom-16 -right-16 w-56 h-56 bg-slate-300/16 rounded-full blur-[64px]" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── Section heading ── */}
        <div className="text-center mb-6">
          <span className="inline-block text-[10px] font-bold tracking-[0.22em] text-green-600 uppercase mb-2">
            Let&apos;s get started
          </span>
          <h2 className="text-[22px] sm:text-[28px] font-extrabold text-gray-900 tracking-tight leading-tight mb-1">
            Where would you like to start?
          </h2>
          <p className="text-gray-500 text-[13px] sm:text-sm">
            Whether you&apos;re hiring talent or looking for your next opportunity, start here.
          </p>
        </div>

        {/* ── Cards ── */}
        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6 items-stretch">
          {cards.map((c) => (
            <div
              key={c.eyebrow}
              className={[
                "group relative flex flex-col rounded-[20px] border border-gray-100/80",
                "p-5 sm:p-6",
                "transition-all duration-[220ms] ease-out",
                "hover:-translate-y-[3px] hover:shadow-xl",
                c.shadowHover, c.borderHover, c.cardBg, c.cardHoverBg,
              ].join(" ")}
            >
              {/* Radial glow blob — top-right */}
              <div className={`pointer-events-none absolute top-0 right-0 w-32 h-32 rounded-full blur-2xl opacity-70 ${c.glow}`} />

              {/* Icon */}
              <div className={[
                "relative w-10 h-10 rounded-[14px] flex items-center justify-center mb-3",
                "transition-all duration-[220ms] group-hover:scale-105",
                c.iconBg, c.iconColor,
              ].join(" ")}>
                {c.icon}
              </div>

              {/* Eyebrow */}
              <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] uppercase mb-1.5 ${c.eyebrowColor}`}>
                <span className={`w-1 h-1 rounded-full ${c.dot}`} />
                {c.eyebrow}
              </span>

              {/* Title */}
              <h3 className="text-[17px] sm:text-[19px] font-extrabold text-gray-900 leading-snug mb-1.5">
                {c.title}
              </h3>

              {/* Description */}
              <p className="text-[13px] text-gray-500 leading-relaxed mb-3">
                {c.description}
              </p>

              {/* Benefits — horizontal wrapping row */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 mb-5">
                {c.benefits.map((b) => (
                  <span key={b} className={`inline-flex items-center gap-1 text-[12px] font-medium text-gray-500 ${c.checkColor}`}>
                    <Check className={`w-[9px] h-[9px] shrink-0 ${c.checkColor}`} />
                    {b}
                  </span>
                ))}
              </div>

              {/* CTAs — pushed to bottom */}
              <div className="mt-auto flex flex-wrap gap-2">
                <Link
                  href={c.primary.href}
                  className={`group/btn inline-flex items-center gap-1.5 text-[13px] font-semibold px-4 py-[9px] rounded-[10px] transition-all duration-200 ${c.primaryBtn}`}
                >
                  {c.primary.label}
                  <svg
                    className="w-3 h-3 transition-transform duration-200 group-hover/btn:translate-x-[3px]"
                    fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth={2.2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
                  </svg>
                </Link>
                <Link
                  href={c.secondary.href}
                  className={`inline-flex items-center text-[13px] font-semibold px-4 py-[9px] rounded-[10px] transition-all duration-200 ${c.secondaryBtn}`}
                >
                  {c.secondary.label}
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
