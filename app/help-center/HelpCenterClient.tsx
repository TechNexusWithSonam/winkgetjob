"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  BookOpenIcon, RocketIcon, BriefcaseIcon, LaptopCodeIcon, ClipboardListIcon,
  UserIcon, CreditCardIcon, ShieldCheckIcon, QuestionMarkCircleIcon, SearchIcon,
  type IconComponent,
} from "../components/Icon";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  icon: string;
  show_on_support: boolean;
}

const CATEGORY_ORDER = ["Getting Started", "Clients", "Freelancers", "Jobs", "Account", "Payments", "Safety", "General"];

const CATEGORY_META: Record<string, { Icon: IconComponent; color: string }> = {
  "Getting Started": { Icon: RocketIcon, color: "bg-green-50 text-green-700 border-green-100" },
  Clients:           { Icon: BriefcaseIcon, color: "bg-amber-50 text-amber-700 border-amber-100" },
  Freelancers:       { Icon: LaptopCodeIcon, color: "bg-blue-50 text-blue-700 border-blue-100" },
  Jobs:              { Icon: ClipboardListIcon, color: "bg-purple-50 text-purple-700 border-purple-100" },
  Account:           { Icon: UserIcon, color: "bg-pink-50 text-pink-700 border-pink-100" },
  Payments:          { Icon: CreditCardIcon, color: "bg-teal-50 text-teal-700 border-teal-100" },
  Safety:            { Icon: ShieldCheckIcon, color: "bg-red-50 text-red-700 border-red-100" },
  General:           { Icon: QuestionMarkCircleIcon, color: "bg-gray-50 text-gray-700 border-gray-100" },
};

// The Faq collection's `category` field is free text managed by admins; older
// entries predate this page's fixed category set, so fold them into it here
// rather than requiring a data migration.
function normaliseCategory(raw: string): string {
  const cat = (raw || "").trim();
  if (!cat) return "General";
  if (CATEGORY_ORDER.includes(cat)) return cat;
  if (cat === "Account & Profile") return "Account";
  if (cat === "Payments & Escrow") return "Payments";
  if (cat === "Disputes & Refunds") return "Payments";
  return "General";
}

function Skeleton() {
  return (
    <div className="space-y-10">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i}>
          <div className="h-9 w-44 bg-gray-100 rounded-xl animate-pulse mb-5" />
          <div className="space-y-2">
            {Array.from({ length: 3 }).map((_, j) => (
              <div key={j} className="h-14 bg-gray-50 rounded-2xl animate-pulse" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HelpCenterClient() {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/v1/public/faqs")
      .then((r) => r.json())
      .then((res) => {
        if (res.success && res.data) setFaqs(res.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const grouped = useMemo(() => {
    const items = faqs.filter((f) => f.show_on_support);
    const byCategory = new Map<string, FaqItem[]>();
    for (const item of items) {
      const cat = normaliseCategory(item.category);
      if (!byCategory.has(cat)) byCategory.set(cat, []);
      byCategory.get(cat)!.push(item);
    }
    return CATEGORY_ORDER.filter((c) => byCategory.has(c)).map((cat) => ({
      category: cat,
      items: byCategory.get(cat)!,
    }));
  }, [faqs]);

  const availableCategories = grouped.map((g) => g.category);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return grouped
      .filter((g) => activeCategory === "All" || g.category === activeCategory)
      .map((g) => ({
        ...g,
        items: g.items.filter(
          (item) =>
            term === "" ||
            item.question.toLowerCase().includes(term) ||
            item.answer.toLowerCase().includes(term)
        ),
      }))
      .filter((g) => g.items.length > 0);
  }, [grouped, activeCategory, search]);

  const totalResults = filtered.reduce((sum, g) => sum + g.items.length, 0);

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-14 sm:py-20 border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <BookOpenIcon className="w-3.5 h-3.5" /> Help Center
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4">How can we help?</h1>
          <p className="text-gray-600 leading-relaxed mb-8 max-w-xl mx-auto">
            Search our knowledge base or browse by topic — getting started, hiring, freelancing, jobs, your account, payments, and safety.
          </p>
          <div className="relative max-w-lg mx-auto">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for answers… e.g. 'escrow', 'reset password'"
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-white shadow-sm text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Category filter chips */}
        {!loading && availableCategories.length > 0 && (
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            <button
              type="button"
              onClick={() => setActiveCategory("All")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                activeCategory === "All"
                  ? "bg-gray-900 text-white border-gray-900"
                  : "bg-white text-gray-600 border-gray-200 hover:border-gray-300"
              }`}
            >
              All Topics
            </button>
            {availableCategories.map((cat) => {
              const meta = CATEGORY_META[cat] ?? CATEGORY_META.General;
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border transition-colors ${
                    isActive ? "bg-green-600 text-white border-green-600" : `${meta.color} hover:opacity-80`
                  }`}
                >
                  <meta.Icon className="w-4 h-4" />
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Results */}
        {loading ? (
          <Skeleton />
        ) : totalResults === 0 ? (
          <div className="text-center py-16 text-gray-500">
            <SearchIcon className="w-10 h-10 mx-auto mb-4 text-gray-300" />
            <p className="font-semibold text-gray-700">
              {search ? `No results for "${search}"` : "No FAQs available in this category yet."}
            </p>
            <p className="text-sm mt-1">Try a different search term or contact our support team below.</p>
          </div>
        ) : (
          <div className="space-y-10">
            {filtered.map((group) => {
              const meta = CATEGORY_META[group.category] ?? CATEGORY_META.General;
              return (
                <div key={group.category}>
                  <div className="flex items-center gap-3 mb-5">
                    <span className={`p-2 rounded-xl border ${meta.color}`}><meta.Icon className="w-5 h-5" /></span>
                    <h2 className="text-lg font-bold text-gray-900">{group.category}</h2>
                  </div>
                  <div className="space-y-2">
                    {group.items.map((faq) => {
                      const isOpen = openId === faq.id;
                      return (
                        <div
                          key={faq.id}
                          className={`rounded-2xl border transition-all ${isOpen ? "border-green-200 bg-green-50" : "border-gray-100 bg-white hover:border-gray-200"}`}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenId(isOpen ? null : faq.id)}
                            aria-expanded={isOpen}
                            className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                          >
                            <span className={`text-sm font-semibold ${isOpen ? "text-green-700" : "text-gray-800"}`}>{faq.question}</span>
                            <span className={`text-lg shrink-0 transition-transform duration-200 ${isOpen ? "rotate-45 text-green-600" : "text-gray-400"}`}>+</span>
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5">
                              <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Contact / Support CTA */}
        <div className="mt-16 bg-gradient-to-br from-green-600 to-emerald-700 rounded-3xl p-8 sm:p-10 text-center text-white">
          <h2 className="text-xl sm:text-2xl font-extrabold mb-2">Still need help?</h2>
          <p className="text-green-50 text-sm mb-6 max-w-md mx-auto">
            Can&apos;t find the answer you&apos;re looking for? Our support team typically responds within 4 business hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/support"
              className="bg-white text-green-700 font-semibold px-6 py-3 rounded-xl hover:bg-green-50 transition-colors text-sm"
            >
              Contact Support
            </Link>
            <Link
              href="/trust-safety"
              className="bg-white/10 border border-white/30 text-white font-semibold px-6 py-3 rounded-xl hover:bg-white/20 transition-colors text-sm"
            >
              Trust &amp; Safety
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
