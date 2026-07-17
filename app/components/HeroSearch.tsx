"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Mode = "talent" | "jobs";

export default function HeroSearch() {
  const [mode, setMode] = useState<Mode>("talent");
  const [query, setQuery] = useState("");
  const [experience, setExperience] = useState("");
  const [location, setLocation] = useState("");
  const router = useRouter();

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("search", query.trim());
    if (experience) params.set("experience", experience);

    if (mode === "jobs") {
      if (location) params.set("location", location);
      router.push(`/jobs?${params.toString()}`);
      return;
    }

    if (location && location !== "Remote") params.set("location", location);
    if (location === "Remote") params.set("available", "true");
    router.push(`/freelancers?${params.toString()}`);
  }

  return (
    <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-lg shadow-gray-100 border border-gray-100 p-2 mb-6 sm:mb-8">
      <div className="flex items-center gap-1 px-2 pt-2 mb-1">
        {([
          { key: "talent", label: "Find Talent" },
          { key: "jobs", label: "Find Work" },
        ] as { key: Mode; label: string }[]).map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setMode(tab.key)}
            className={`text-xs sm:text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors ${
              mode === tab.key ? "bg-green-600 text-white" : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="flex items-center gap-3 flex-1 px-4 py-3 bg-gray-50 rounded-xl">
          <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={mode === "jobs" ? "Job title or keyword..." : "Job title or skill..."}
            className="bg-transparent w-full text-sm text-gray-700 placeholder-gray-400 outline-none"
          />
        </div>

        <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl sm:min-w-[160px]">
          <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <select
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
            className="bg-transparent text-sm outline-none cursor-pointer w-full text-gray-600"
          >
            <option value="" disabled>Experience Level</option>
            <option value="Entry">Entry Level</option>
            <option value="Mid">Mid Level</option>
            <option value="Senior">Senior Level</option>
            <option value="Expert">Expert</option>
          </select>
        </div>

        <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl sm:min-w-[130px]">
          <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="bg-transparent text-sm outline-none cursor-pointer w-full text-gray-600"
          >
            <option value="" disabled>Location</option>
            <option value="Remote">Remote</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Hyderabad">Hyderabad</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors whitespace-nowrap flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          Search
        </button>
      </div>
    </form>
  );
}
