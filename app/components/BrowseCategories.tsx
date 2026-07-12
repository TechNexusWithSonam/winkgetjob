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

const FALLBACK_IMAGES: Record<string, string> = {
  "web-development": "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&q=80",
  "ui-ux-design": "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&q=80",
  "mobile-development": "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&q=80",
  "data-engineering": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
  "cloud-devops": "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
  "digital-marketing": "https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=400&q=80",
  "content-writing": "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&q=80",
  "finance-accounting": "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80",
};

const DEFAULT_FALLBACK_IMAGE = "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80";

function imageFor(cat: Category) {
  return cat.image_url || FALLBACK_IMAGES[cat.slug] || DEFAULT_FALLBACK_IMAGE;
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
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/freelancers?category=${cat.slug}`}
              className="group bg-white border border-gray-100 rounded-2xl overflow-hidden hover:shadow-lg hover:border-green-200 hover:-translate-y-1 transition-all duration-200"
            >
              <div className="w-full h-28 sm:h-36 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={imageFor(cat)} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
              </div>
              <div className="p-4 sm:p-6">
                <h3 className="font-semibold text-gray-800 text-xs sm:text-sm mb-1 group-hover:text-green-700 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-600">{cat.freelancer_count.toLocaleString()}+ freelancers</p>
              </div>
            </Link>
          ))}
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
