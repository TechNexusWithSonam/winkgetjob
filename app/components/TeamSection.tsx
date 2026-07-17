"use client";

import { useState, useEffect } from "react";

interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo_url: string | null;
}

function TeamSectionSkeleton() {
  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="h-4 bg-gray-200 rounded-full w-24 mx-auto mb-3 animate-pulse" />
          <div className="h-9 bg-gray-200 rounded w-96 max-w-full mx-auto animate-pulse" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i}>
              <div className="w-full aspect-square rounded-2xl bg-gray-200 animate-pulse mb-4" />
              <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2 animate-pulse" />
              <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function TeamSection() {
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/v1/public/team")
      .then((r) => r.json())
      .then((res) => { if (res.success && res.data) setTeam(res.data); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <TeamSectionSkeleton />;
  if (team.length === 0) return null;

  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">The Team</p>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Meet the people behind WinkGetJob</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6">
          {team.map(({ id, name, role, bio, photo_url }) => (
            <div key={id} className="group text-center">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-4 shadow-sm ring-1 ring-black/5 group-hover:shadow-xl transition-shadow duration-300 bg-gray-100">
                {photo_url ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={photo_url}
                    alt={name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-2xl font-extrabold text-gray-400">
                    {name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                {bio && (
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-950/85 via-gray-950/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                    <p className="text-white text-[11px] leading-snug text-left">{bio}</p>
                  </div>
                )}
              </div>
              <p className="font-semibold text-gray-900 text-sm">{name}</p>
              <p className="text-xs font-medium text-green-600 mt-0.5">{role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
