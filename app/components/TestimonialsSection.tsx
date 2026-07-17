"use client";

import { useState, useEffect } from "react";
import AutoScrollCarousel from "./AutoScrollCarousel";

interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar_url: string | null;
  rating: number;
}

function StarRow({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i <= Math.round(rating) ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor" viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialsSectionSkeleton() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="h-4 bg-gray-200 rounded-full w-28 mx-auto mb-3 animate-pulse" />
          <div className="h-9 bg-gray-200 rounded w-96 max-w-full mx-auto animate-pulse" />
        </div>
        <div className="flex gap-5 sm:gap-6 px-4 sm:px-6 overflow-hidden">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl p-6 w-80 sm:w-96 shrink-0 h-44 animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

export default function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/public/testimonials")
      .then((r) => r.json())
      .then((res) => { if (res.success && res.data) setTestimonials(res.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <TestimonialsSectionSkeleton />;
  if (testimonials.length === 0) return null;

  return (
    <section className="py-16 sm:py-24 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Loved by clients and freelancers</h2>
        </div>
      </div>
      <AutoScrollCarousel
        wrapperClassName="relative overflow-hidden"
        trackClassName="flex gap-5 sm:gap-6 px-4 sm:px-6"
        fadeClassName="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-gray-50 to-transparent"
        scrollAriaLabel="Client and freelancer testimonials"
        speed={36}
      >
        {testimonials.map(({ id, name, role, quote, avatar_url, rating }) => (
          <div
            key={id}
            className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300 w-80 sm:w-96 shrink-0"
          >
            <StarRow rating={rating} />
            <p className="text-sm text-gray-600 leading-relaxed my-4">&ldquo;{quote}&rdquo;</p>
            <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
              {avatar_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatar_url} alt={name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-sm shrink-0" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-xs font-bold text-green-600 shrink-0">
                  {name.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{name}</p>
                <p className="text-xs text-gray-500 truncate">{role}</p>
              </div>
            </div>
          </div>
        ))}
      </AutoScrollCarousel>
    </section>
  );
}
