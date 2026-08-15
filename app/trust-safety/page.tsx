import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  ShieldCheckIcon, HandshakeIcon, LockIcon, NoSymbolIcon, CreditCardIcon,
  ScrollTextIcon, AlertTriangleIcon, type IconComponent,
} from "../components/Icon";

export const metadata: Metadata = {
  title: "Trust & Safety | WinkGetJob",
  description:
    "How WinkGetJob keeps hiring safe — safe hiring practices, account security, scam prevention, payment safety, community guidelines, and how to report suspicious activity.",
};

const PILLARS: { Icon: IconComponent; title: string; desc: string }[] = [
  { Icon: HandshakeIcon, title: "Safe Hiring", desc: "Escrow-backed contracts, verified profiles, and clear expectations before work begins." },
  { Icon: LockIcon, title: "Account Safety", desc: "Strong authentication, activity monitoring, and account recovery you control." },
  { Icon: NoSymbolIcon, title: "Scam Prevention", desc: "Active fraud detection and a zero-tolerance policy on off-platform payment requests." },
  { Icon: CreditCardIcon, title: "Payment Safety", desc: "All payments flow through escrow — funds are never released without your approval." },
];

const sections: {
  id: string; title: string; Icon: IconComponent; items?: string[]; text?: string;
}[] = [
  {
    id: "safe-hiring",
    title: "Safe Hiring Practices",
    Icon: HandshakeIcon,
    items: [
      "Fund escrow before work begins — freelancers are never paid until you approve deliverables, and employers can't withhold payment for approved work.",
      "Review verified badges, ratings, and past reviews before hiring or accepting a job.",
      "Keep all communication and payments on WinkGetJob — this is what keeps your contract covered by our protections.",
      "Define scope, deliverables, and milestones clearly in the job post or proposal before starting work.",
    ],
  },
  {
    id: "account-safety",
    title: "Profile & Account Safety",
    Icon: LockIcon,
    items: [
      "Use a strong, unique password and never share your login credentials with anyone, including people claiming to be WinkGetJob staff.",
      "Keep your registered email and phone number up to date — they're used to verify your identity and recover your account.",
      "Review your account activity periodically from Settings and report anything you don't recognise.",
      "We will never ask for your password over email, chat, or phone. Treat any such request as a scam attempt.",
    ],
  },
  {
    id: "scam-prevention",
    title: "Scam & Fraud Prevention",
    Icon: NoSymbolIcon,
    items: [
      "Be wary of any employer or freelancer who asks you to move communication or payment off-platform — this is the single most common scam pattern.",
      "Legitimate clients fund escrow through WinkGetJob; they never ask you to pay a fee to \"unlock\" a job or receive payment.",
      "Watch for job postings that seem too good to be true (unusually high pay for minimal work) or that request sensitive personal/financial documents upfront.",
      "If something feels off, pause the conversation and report it — our Trust & Safety team investigates every report.",
    ],
  },
  {
    id: "payment-safety",
    title: "Payment Safety",
    Icon: CreditCardIcon,
    items: [
      "All contract payments are held in escrow and released only when the employer approves the completed work or milestone.",
      "If an employer doesn't respond within 7 days of delivery, eligible milestones are auto-released to the freelancer.",
      "Disputed payments are frozen in escrow until our team reviews evidence from both sides and reaches a resolution.",
      "Service fees and payout timelines are always disclosed upfront — there are no hidden charges.",
    ],
  },
  {
    id: "community-guidelines",
    title: "Community Guidelines",
    Icon: ScrollTextIcon,
    items: [
      "Treat every employer and freelancer with professionalism and respect — harassment, discrimination, and abusive language are not tolerated.",
      "Represent your skills, experience, and company accurately. Fake profiles, plagiarised portfolios, and misleading job postings are removed on discovery.",
      "Honor agreed scope, timelines, and payment terms. Repeated no-shows or unpaid work damage the trust the whole community relies on.",
      "Keep reviews honest and constructive — they help everyone else on the platform make better decisions.",
    ],
  },
  {
    id: "reporting",
    title: "Reporting Suspicious Users or Jobs",
    Icon: AlertTriangleIcon,
    text: "If you encounter a suspicious job posting, a user asking you to bypass escrow, a fake profile, or any behavior that violates our Community Guidelines, report it immediately. Our Trust & Safety team reviews every report and takes action — from warnings to permanent suspension — depending on severity.",
  },
];

export default function TrustSafetyPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-14 sm:py-20 border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <ShieldCheckIcon className="w-3.5 h-3.5" /> Built on trust
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">Trust &amp; Safety</h1>
          <p className="text-gray-600 leading-relaxed max-w-xl mx-auto">
            WinkGetJob is built so employers and freelancers can work together with confidence.
            Here&apos;s how we protect your hiring, your account, and your payments.
          </p>
        </div>
      </div>

      {/* Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PILLARS.map((p) => (
            <div key={p.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center hover:shadow-md hover:border-green-200 transition-all">
              <div className="w-11 h-11 rounded-xl bg-green-50 text-green-700 flex items-center justify-center mx-auto mb-3">
                <p.Icon className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-gray-900 text-sm mb-1.5">{p.title}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Detailed sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">On this page</p>
              <nav className="space-y-1">
                {sections.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="block text-sm text-gray-500 hover:text-green-600 hover:font-medium py-1 transition-colors">
                    {s.title}
                  </a>
                ))}
              </nav>
              <div className="mt-8 p-4 bg-red-50 border border-red-100 rounded-2xl">
                <p className="text-sm font-semibold text-red-800 mb-1">Seen something suspicious?</p>
                <p className="text-xs text-red-700 mb-3">Report it — we review every case.</p>
                <Link href="/report" className="text-xs font-semibold text-red-600 hover:underline">
                  Report Job/User →
                </Link>
              </div>
            </div>
          </aside>

          <main className="lg:col-span-3 space-y-12">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <h2 className="flex items-center gap-2.5 text-xl font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">
                  <s.Icon className="w-5 h-5 text-green-600" /> {s.title}
                </h2>
                {"text" in s && s.text && (
                  <p className="text-gray-600 leading-relaxed text-sm">{s.text}</p>
                )}
                {"items" in s && s.items && (
                  <ul className="space-y-3">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600 leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* CTA */}
            <div className="bg-gray-950 rounded-3xl p-8 sm:p-10 text-center">
              <h2 className="text-xl sm:text-2xl font-extrabold text-white mb-2">Report a job or user</h2>
              <p className="text-gray-400 text-sm mb-6 max-w-md mx-auto">
                If you&apos;ve encountered a scam, fraud, harassment, or any activity that violates our guidelines, let us know.
              </p>
              <Link
                href="/report"
                className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-green-500 transition-colors text-sm"
              >
                Report Job / User
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </Link>
            </div>
          </main>
        </div>
      </section>

      <Footer />
    </div>
  );
}
