"use client";

import { useState, useEffect } from "react";
import AnimatedCounter from "./AnimatedCounter";

interface AboutStat {
  id: string;
  label: string;
  value: number;
  prefix: string;
  suffix: string;
}

function AboutStatsSkeleton() {
  return (
    <section className="relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto -mt-16 sm:-mt-20 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl shadow-gray-900/10 ring-1 ring-black/5 grid grid-cols-2 md:grid-cols-4 divide-y divide-x sm:divide-y-0 divide-gray-100">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="text-center p-6 sm:p-8">
              <div className="h-8 sm:h-10 bg-gray-200 rounded w-16 mx-auto mb-2 animate-pulse" />
              <div className="h-3 bg-gray-100 rounded w-24 mx-auto animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function AboutStatsSection() {
  const [stats, setStats] = useState<AboutStat[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/public/about-stats")
      .then((r) => r.json())
      .then((res) => { if (res.success && res.data) setStats(res.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <AboutStatsSkeleton />;
  if (stats.length === 0) return null;

  return (
    <section className="relative px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto -mt-16 sm:-mt-20 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl shadow-gray-900/10 ring-1 ring-black/5 grid grid-cols-2 md:grid-cols-4 divide-y divide-x sm:divide-y-0 divide-gray-100">
          {stats.map(({ id, value, prefix, suffix, label }) => (
            <div key={id} className="text-center p-6 sm:p-8 hover:bg-gray-50/60 transition-colors rounded-3xl">
              <p className="text-2xl sm:text-4xl font-extrabold text-green-600 mb-1">
                <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
              </p>
              <p className="text-xs sm:text-sm text-gray-500 font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
