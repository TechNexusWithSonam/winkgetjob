"use client";

import { useState, useEffect } from "react";

interface Company {
  id: string;
  name: string;
  logo_url: string | null;
  website_url: string | null;
}

const BADGE_COLORS = [
  "bg-gradient-to-br from-blue-500 to-indigo-600",
  "bg-gradient-to-br from-emerald-500 to-teal-600",
  "bg-gradient-to-br from-purple-500 to-violet-600",
  "bg-gradient-to-br from-amber-500 to-orange-600",
  "bg-gradient-to-br from-rose-500 to-pink-600",
  "bg-gradient-to-br from-cyan-500 to-blue-600",
  "bg-gradient-to-br from-green-500 to-emerald-600",
];

export function TrustedCompaniesSkeleton() {
  return (
    <section className="py-14 sm:py-20 bg-gradient-to-b from-gray-50 via-gray-50 to-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <div className="h-7 bg-gray-200 rounded-full w-56 mx-auto mb-5 animate-pulse" />
          <div className="h-8 bg-gray-200 rounded w-80 mx-auto mb-3 animate-pulse" />
          <div className="h-5 bg-gray-200 rounded w-96 max-w-full mx-auto animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-5">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="bg-white border border-gray-100 rounded-2xl px-4 py-6 h-28 animate-pulse" />
          ))}
        </div>
      </div>
    </section>
  );
}

function CompanyLogo({ company, index }: { company: Company; index: number }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (company.logo_url && !imgFailed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={company.logo_url}
        alt={company.name}
        className="w-12 h-12 rounded-xl object-contain group-hover:scale-110 transition-transform duration-300"
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <div
      className={`w-12 h-12 rounded-xl ${BADGE_COLORS[index % BADGE_COLORS.length]} flex items-center justify-center text-white font-extrabold text-sm shadow-sm group-hover:scale-110 transition-transform duration-300`}
    >
      {company.name.slice(0, 2).toUpperCase()}
    </div>
  );
}

export default function TrustedCompanies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/public/companies")
      .then((r) => r.json())
      .then((res) => { if (res.success && res.data) setCompanies(res.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <TrustedCompaniesSkeleton />;
  if (companies.length === 0) return null;

  return (
    <section className="py-14 sm:py-20 bg-gradient-to-b from-gray-50 via-gray-50 to-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 bg-white border border-gray-200 shadow-sm text-xs sm:text-sm font-semibold text-gray-600 px-4 py-2 rounded-full mb-5">
            <svg className="w-4 h-4 text-green-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Trusted by leading companies
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-gray-900 mb-3">
            Powering hiring for India&apos;s top brands
          </h2>
          <p className="text-gray-500 text-sm sm:text-base max-w-xl mx-auto">
            Join 50,000+ businesses who hire verified freelance talent through WinkGetJob every day.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-5">
          {companies.map((company, i) => {
            const card = (
              <div className="group flex flex-col items-center justify-center gap-3 bg-white border border-gray-100 rounded-2xl px-4 py-6 shadow-sm hover:shadow-lg hover:border-green-200 hover:-translate-y-1 transition-all duration-300 h-full">
                <CompanyLogo company={company} index={i} />
                <span className="text-sm font-bold text-gray-700 group-hover:text-gray-900 transition-colors text-center leading-tight">
                  {company.name}
                </span>
              </div>
            );
            return company.website_url ? (
              <a key={company.id} href={company.website_url} target="_blank" rel="noopener noreferrer">
                {card}
              </a>
            ) : (
              <div key={company.id}>{card}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
