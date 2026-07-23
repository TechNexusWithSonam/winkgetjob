"use client";

import { useEffect, useState } from "react";

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  icon: string;
  show_on_support: boolean;
  show_on_contact: boolean;
}

const CATEGORY_COLORS = [
  "bg-green-50 text-green-700",
  "bg-blue-50 text-blue-700",
  "bg-amber-50 text-amber-700",
  "bg-purple-50 text-purple-700",
  "bg-pink-50 text-pink-700",
  "bg-teal-50 text-teal-700",
];

function SupportFaqsSkeleton() {
  return (
    <div className="space-y-10">
      {Array.from({ length: 2 }).map((_, i) => (
        <div key={i}>
          <div className="h-9 w-40 bg-gray-100 rounded-xl animate-pulse mb-5" />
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

function ContactFaqsSkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="h-14 bg-white border border-gray-100 rounded-2xl animate-pulse" />
      ))}
    </div>
  );
}

export default function FaqsSection({ variant, search = "" }: { variant: "support" | "contact"; search?: string }) {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    fetch("/api/v1/public/faqs")
      .then((r) => r.json())
      .then((res) => { if (res.success && res.data) setFaqs(res.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (variant === "support") {
    if (loading) return <SupportFaqsSkeleton />;

    const items = faqs.filter((f) => f.show_on_support);
    if (items.length === 0) return null;

    const categoryOrder: string[] = [];
    const groups = new Map<string, FaqItem[]>();
    for (const f of items) {
      const cat = f.category.trim() || "General";
      if (!groups.has(cat)) { groups.set(cat, []); categoryOrder.push(cat); }
      groups.get(cat)!.push(f);
    }
    const categories = categoryOrder.map((cat, i) => ({
      category: cat,
      icon: groups.get(cat)![0].icon || "❓",
      color: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
      questions: groups.get(cat)!,
    }));

    const filtered = categories
      .map((cat) => ({
        ...cat,
        questions: cat.questions.filter(
          (q) =>
            search.trim() === "" ||
            q.question.toLowerCase().includes(search.toLowerCase()) ||
            q.answer.toLowerCase().includes(search.toLowerCase())
        ),
      }))
      .filter((cat) => cat.questions.length > 0);

    if (filtered.length === 0) {
      return (
        <div className="text-center py-16 text-gray-500">
          <p className="text-4xl mb-4">🔍</p>
          <p className="font-semibold text-gray-700">No results for &quot;{search}&quot;</p>
          <p className="text-sm mt-1">Try a different search term or contact our support team.</p>
        </div>
      );
    }

    return (
      <div className="space-y-10">
        {filtered.map((cat) => (
          <div key={cat.category}>
            <div className="flex items-center gap-3 mb-5">
              <span className={`text-lg px-3 py-1.5 rounded-xl font-medium ${cat.color}`}>{cat.icon}</span>
              <h3 className="text-lg font-bold text-gray-900">{cat.category}</h3>
            </div>
            <div className="space-y-2">
              {cat.questions.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div key={faq.id} className={`rounded-2xl border transition-all ${isOpen ? "border-green-200 bg-green-50" : "border-gray-100 bg-white hover:border-gray-200"}`}>
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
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
        ))}
      </div>
    );
  }

  // variant === "contact"
  if (loading) return <ContactFaqsSkeleton />;

  const items = faqs.filter((f) => f.show_on_contact);
  if (items.length === 0) return null;

  return (
    <div className="space-y-3">
      {items.map((faq, i) => {
        const open = openIndex === i;
        return (
          <div key={faq.id} className={`bg-white border rounded-2xl overflow-hidden transition-colors ${open ? "border-green-200 shadow-sm" : "border-gray-100"}`}>
            <button
              type="button"
              onClick={() => setOpenIndex(open ? null : i)}
              aria-expanded={open}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
            >
              <span className="font-semibold text-gray-900 text-sm">{faq.question}</span>
              <span className={`shrink-0 w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 transition-transform duration-300 ${open ? "rotate-180 bg-green-50 text-green-600" : ""}`}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>
            <div className={`grid transition-all duration-300 ease-in-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
              <div className="overflow-hidden">
                <p className="px-5 pb-4 text-sm text-gray-500 leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
