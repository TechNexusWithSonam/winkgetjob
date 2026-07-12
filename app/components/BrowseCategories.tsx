"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  image_url: string | null;
  color: string;
  bg_color: string;
  text_color: string;
  freelancer_count: number;
}

const COLOR_MAP: Record<string, { bg: string; text: string }> = {
  blue: { bg: "bg-blue-50", text: "text-blue-600" },
  purple: { bg: "bg-purple-50", text: "text-purple-600" },
  green: { bg: "bg-green-50", text: "text-green-600" },
  orange: { bg: "bg-orange-50", text: "text-orange-600" },
  teal: { bg: "bg-teal-50", text: "text-teal-600" },
  pink: { bg: "bg-pink-50", text: "text-pink-600" },
  yellow: { bg: "bg-yellow-50", text: "text-yellow-600" },
  indigo: { bg: "bg-indigo-50", text: "text-indigo-600" },
  cyan: { bg: "bg-cyan-50", text: "text-cyan-600" },
  red: { bg: "bg-red-50", text: "text-red-600" },
};

function classesFor(cat: Category) {
  const fallback = COLOR_MAP[cat.color] ?? COLOR_MAP.blue;
  return {
    bg: cat.bg_color || fallback.bg,
    text: cat.text_color || fallback.text,
  };
}

export function BrowseCategoriesSkeleton() {
  return (
    <section className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <div className="h-8 bg-gray-200 rounded w-64 mx-auto mb-3 animate-pulse" />
          <div className="h-5 bg-gray-200 rounded w-96 max-w-full mx-auto animate-pulse" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 h-32 animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function BrowseCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/public/categories")
      .then((r) => r.json())
      .then((res) => { if (res.success && res.data) setCategories(res.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <BrowseCategoriesSkeleton />;
  if (categories.length === 0) return null;

  return (
    <section className="py-12 sm:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">Browse by Category</h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto">
            Find skilled professionals across every domain — from tech to creative.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((cat) => {
            const { bg } = classesFor(cat);
            return (
              <Link
                key={cat.id}
                href={`/freelancers?category=${cat.slug}`}
                className="group bg-white border border-gray-100 rounded-2xl p-4 sm:p-6 hover:shadow-lg hover:border-green-200 hover:-translate-y-1 transition-all duration-200"
              >
                <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl ${bg} flex items-center justify-center text-xl sm:text-2xl mb-3 sm:mb-4 overflow-hidden`}>
                  {cat.image_url ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={cat.image_url} alt="" className="w-full h-full object-cover" />
                  ) : (
                    cat.icon
                  )}
                </div>
                <h3 className="font-semibold text-gray-800 text-xs sm:text-sm mb-1 group-hover:text-green-700 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-600">{cat.freelancer_count.toLocaleString()}+ freelancers</p>
              </Link>
            );
          })}
        </div>
        <div className="text-center mt-6 sm:mt-8">
          <Link href="/hire-talent" className="text-green-600 font-semibold text-sm border border-green-200 px-6 py-3 rounded-xl hover:bg-green-50 transition-colors inline-block">
            View All Categories →
          </Link>
        </div>
      </div>
    </section>
  );
}
