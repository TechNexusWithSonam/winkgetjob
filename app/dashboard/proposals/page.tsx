"use client";

import { useState } from "react";
import Link from "next/link";

type Tab = "pending" | "accepted" | "rejected" | "withdrawn";

const PROPOSALS = [
  {
    id: 1,
    jobTitle: "Full-Stack Developer for FinTech Startup",
    client: "MoneyMind Technologies",
    clientInitials: "MM",
    clientBg: "bg-green-100 text-green-700",
    bidAmount: "₹75,000",
    budgetType: "Fixed",
    submittedOn: "Apr 30, 2026",
    deadline: "May 10, 2026",
    status: "pending",
    coverLetterPreview: "Hi, I'm a full-stack developer with 5 years of experience in React and Node.js. I have worked on multiple fintech projects including payment gateways and...",
    jobBudget: "₹60,000 – ₹90,000",
    competingBids: 8,
    tag: "bg-amber-100 text-amber-700",
    tagLabel: "Under Review",
  },
  {
    id: 2,
    jobTitle: "React Native Developer for EdTech App",
    client: "LearnSphere India",
    clientInitials: "LS",
    clientBg: "bg-blue-100 text-blue-700",
    bidAmount: "₹48,000",
    budgetType: "Fixed",
    submittedOn: "Apr 27, 2026",
    deadline: "May 8, 2026",
    status: "pending",
    coverLetterPreview: "I have built 3 EdTech apps using React Native, including a live classroom platform with WebRTC. I can start immediately and deliver...",
    jobBudget: "₹40,000 – ₹60,000",
    competingBids: 12,
    tag: "bg-amber-100 text-amber-700",
    tagLabel: "Pending",
  },
  {
    id: 3,
    jobTitle: "Node.js REST API for Mobile App",
    client: "StartupLab India",
    clientInitials: "SL",
    clientBg: "bg-purple-100 text-purple-700",
    bidAmount: "₹28,000",
    budgetType: "Fixed",
    submittedOn: "Apr 20, 2026",
    deadline: "—",
    status: "accepted",
    coverLetterPreview: "I can build a robust Node.js + Express API with JWT auth, rate limiting, and full documentation...",
    jobBudget: "₹25,000 – ₹35,000",
    competingBids: 6,
    tag: "bg-green-100 text-green-700",
    tagLabel: "Accepted",
  },
  {
    id: 4,
    jobTitle: "UI/UX Redesign for SaaS Platform",
    client: "CloudSoft Solutions",
    clientInitials: "CS",
    clientBg: "bg-cyan-100 text-cyan-700",
    bidAmount: "₹1,200/hr",
    budgetType: "Hourly",
    submittedOn: "Apr 18, 2026",
    deadline: "—",
    status: "accepted",
    coverLetterPreview: "I specialise in SaaS UI redesigns using Figma and Tailwind. My previous work with CloudBase SaaS increased their conversion by 34%...",
    jobBudget: "₹1,000 – ₹1,500/hr",
    competingBids: 4,
    tag: "bg-green-100 text-green-700",
    tagLabel: "Accepted",
  },
  {
    id: 5,
    jobTitle: "WordPress Website for Restaurant Chain",
    client: "Spice Route Foods",
    clientInitials: "SR",
    clientBg: "bg-orange-100 text-orange-700",
    bidAmount: "₹18,000",
    budgetType: "Fixed",
    submittedOn: "Apr 10, 2026",
    deadline: "—",
    status: "rejected",
    coverLetterPreview: "I have built 20+ WordPress sites with custom themes, WooCommerce, and SEO optimisation...",
    jobBudget: "₹10,000 – ₹20,000",
    competingBids: 22,
    tag: "bg-red-100 text-red-600",
    tagLabel: "Not Selected",
  },
  {
    id: 6,
    jobTitle: "Python Web Scraper for Price Monitoring",
    client: "RetailPulse Analytics",
    clientInitials: "RP",
    clientBg: "bg-rose-100 text-rose-700",
    bidAmount: "₹9,500",
    budgetType: "Fixed",
    submittedOn: "Apr 5, 2026",
    deadline: "—",
    status: "withdrawn",
    coverLetterPreview: "I build production-grade Python scrapers using Playwright and BeautifulSoup with anti-bot bypass strategies...",
    jobBudget: "₹8,000 – ₹12,000",
    competingBids: 14,
    tag: "bg-gray-100 text-gray-500",
    tagLabel: "Withdrawn",
  },
];

const TAB_LABELS: Record<Tab, string> = {
  pending: "Pending",
  accepted: "Accepted",
  rejected: "Not Selected",
  withdrawn: "Withdrawn",
};

export default function ProposalsPage() {
  const [tab, setTab] = useState<Tab>("pending");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered = PROPOSALS.filter((p) => p.status === tab);
  const counts: Record<Tab, number> = {
    pending: PROPOSALS.filter((p) => p.status === "pending").length,
    accepted: PROPOSALS.filter((p) => p.status === "accepted").length,
    rejected: PROPOSALS.filter((p) => p.status === "rejected").length,
    withdrawn: PROPOSALS.filter((p) => p.status === "withdrawn").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Proposals</h1>
          <p className="text-sm text-gray-500 mt-0.5">All proposals you&apos;ve submitted to employers</p>
        </div>
        <Link href="/jobs" className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">
          + Submit New Proposal
        </Link>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {(["pending", "accepted", "rejected", "withdrawn"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`p-4 rounded-2xl border text-left transition-all ${tab === t ? "border-green-300 bg-green-50" : "border-gray-100 bg-white hover:bg-gray-50"}`}
          >
            <p className={`text-2xl font-extrabold ${tab === t ? "text-green-700" : "text-gray-800"}`}>{counts[t]}</p>
            <p className={`text-xs font-medium mt-0.5 ${tab === t ? "text-green-600" : "text-gray-500"}`}>{TAB_LABELS[t]}</p>
          </button>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {(["pending", "accepted", "rejected", "withdrawn"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${tab === t ? "bg-white text-green-600 shadow-sm" : "text-gray-500 hover:text-gray-700"}`}
          >
            {TAB_LABELS[t]}
            {counts[t] > 0 && (
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-bold ${tab === t ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-500"}`}>
                {counts[t]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Proposals list */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-gray-100">
          <p className="text-4xl mb-3">📄</p>
          <p className="font-semibold text-gray-700">No {TAB_LABELS[tab].toLowerCase()} proposals</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((p) => {
            const expanded = expandedId === p.id;
            return (
              <div key={p.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="flex items-start gap-4 flex-1 min-w-0">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${p.clientBg}`}>
                        {p.clientInitials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <h3 className="font-bold text-gray-900 text-base leading-snug">{p.jobTitle}</h3>
                          <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${p.tag}`}>{p.tagLabel}</span>
                        </div>
                        <p className="text-sm text-gray-500 mb-2">{p.client}</p>
                        <div className="flex flex-wrap gap-3 text-xs text-gray-400">
                          <span>Job budget: <span className="text-gray-600 font-medium">{p.jobBudget}</span></span>
                          <span>·</span>
                          <span>Your bid: <span className="text-green-600 font-semibold">{p.bidAmount}</span></span>
                          <span>·</span>
                          <span>{p.competingBids} competing bids</span>
                          <span>·</span>
                          <span>Submitted {p.submittedOn}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => setExpandedId(expanded ? null : p.id)}
                        className="text-xs font-semibold text-gray-500 bg-gray-50 hover:bg-gray-100 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        {expanded ? "Hide" : "View"} Cover Letter
                      </button>
                      {p.status === "pending" && (
                        <button className="text-xs font-semibold text-red-500 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">
                          Withdraw
                        </button>
                      )}
                      {p.status === "accepted" && (
                        <Link href="/dashboard/jobs" className="text-xs font-semibold text-green-600 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors">
                          Go to Job →
                        </Link>
                      )}
                    </div>
                  </div>

                  {expanded && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">Cover Letter</p>
                      <p className="text-sm text-gray-600 leading-relaxed">{p.coverLetterPreview}</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
