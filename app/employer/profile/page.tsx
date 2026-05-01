"use client";

import { useState } from "react";

const PAST_JOBS = [
  {
    id: 1,
    title: "E-commerce React Application",
    freelancer: "Rahul Sharma",
    initials: "RS",
    color: "bg-green-600",
    budget: "₹45,000",
    duration: "3 months",
    completedAt: "March 2026",
    status: "Completed",
    ratingGiven: 5,
  },
  {
    id: 2,
    title: "Mobile App — React Native",
    freelancer: "Sanjay Joshi",
    initials: "SJ",
    color: "bg-orange-500",
    budget: "₹85,000",
    duration: "5 months",
    completedAt: "January 2026",
    status: "Completed",
    ratingGiven: 4,
  },
  {
    id: 3,
    title: "Brand Identity & Logo Design",
    freelancer: "Nisha Kapoor",
    initials: "NK",
    color: "bg-pink-500",
    budget: "₹12,000",
    duration: "3 weeks",
    completedAt: "December 2025",
    status: "Completed",
    ratingGiven: 5,
  },
  {
    id: 4,
    title: "SEO & Content Strategy",
    freelancer: "Deepak Sharma",
    initials: "DS",
    color: "bg-blue-500",
    budget: "₹18,000",
    duration: "2 months",
    completedAt: "November 2025",
    status: "Completed",
    ratingGiven: 4,
  },
  {
    id: 5,
    title: "CRM Integration (Salesforce)",
    freelancer: "Aishwarya Patel",
    initials: "AP",
    color: "bg-indigo-500",
    budget: "₹60,000",
    duration: "6 weeks",
    completedAt: "October 2025",
    status: "Completed",
    ratingGiven: 5,
  },
];

const FREELANCER_REVIEWS = [
  {
    name: "Rahul Sharma",
    role: "React Developer",
    initials: "RS",
    color: "bg-green-600",
    rating: 5,
    date: "March 2026",
    text: "TechVision is an absolute pleasure to work with. Requirements were crystal clear, feedback was prompt, and payments were released on time. This is how a professional client relationship should look.",
  },
  {
    name: "Sanjay Joshi",
    role: "React Native Developer",
    initials: "SJ",
    color: "bg-orange-500",
    rating: 5,
    date: "January 2026",
    text: "Great communication throughout the entire project. They respected timelines, gave constructive feedback, and the escrow system gave me complete confidence. Would work again.",
  },
  {
    name: "Nisha Kapoor",
    role: "Graphic Designer",
    initials: "NK",
    color: "bg-pink-500",
    rating: 4,
    date: "December 2025",
    text: "Professional team, clear brief, and fair budget. There were a few revision requests mid-project but they were reasonable. Would recommend as an employer.",
  },
];

const METRICS = [
  { label: "Jobs Posted", value: "18", icon: "📋" },
  { label: "Freelancers Hired", value: "14", icon: "👥" },
  { label: "Avg. Rating Given", value: "4.8★", icon: "⭐" },
  { label: "Total Spent", value: "₹8.4L", icon: "💰" },
];

const EMPLOYER_RATINGS = [
  { label: "Payment Timeliness", value: 4.9 },
  { label: "Clear Requirements", value: 4.7 },
  { label: "Communication", value: 4.8 },
  { label: "Fair Expectations", value: 4.6 },
  { label: "Overall Rating", value: 4.8 },
];

function StarRow({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((i) => (
          <svg
            key={i}
            className={`w-3.5 h-3.5 ${i <= Math.round(value) ? "text-yellow-400" : "text-slate-200"}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
      <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
        <div className="h-full bg-yellow-400 rounded-full" style={{ width: `${(value / 5) * 100}%` }} />
      </div>
      <span className="text-xs font-bold text-slate-700 w-6 text-right">{value}</span>
    </div>
  );
}

export default function EmployerProfilePage() {
  const [activeTab, setActiveTab] = useState<"jobs" | "reviews">("jobs");

  return (
    <div className="space-y-6 max-w-[900px]">
      {/* ── Company Card ── */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Cover */}
        <div className="h-40 bg-gradient-to-r from-slate-800 via-slate-700 to-indigo-900 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "linear-gradient(45deg, white 25%, transparent 25%), linear-gradient(-45deg, white 25%, transparent 25%), linear-gradient(45deg, transparent 75%, white 75%), linear-gradient(-45deg, transparent 75%, white 75%)",
              backgroundSize: "20px 20px",
              backgroundPosition: "0 0, 0 10px, 10px -10px, -10px 0px",
            }}
          />
          <button className="absolute top-3 right-3 bg-white/15 hover:bg-white/25 text-white text-xs font-medium px-3 py-1.5 rounded-lg backdrop-blur transition-colors flex items-center gap-1.5">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
            Edit Cover
          </button>
        </div>

        {/* Company info */}
        <div className="px-6 pb-6">
          <div className="flex flex-col sm:flex-row sm:items-end gap-4 -mt-10 mb-5">
            {/* Logo */}
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-700 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg ring-4 ring-white">
                TV
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-extrabold text-slate-900">TechVision Pvt Ltd</h1>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Verified Employer
                </span>
              </div>
              <p className="text-sm text-slate-500 mt-1">Software Products & SaaS · B2B Technology</p>
              <div className="flex items-center gap-4 mt-2 flex-wrap text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Bangalore, India
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  51–200 employees
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  Member since Aug 2023
                </span>
                <span className="flex items-center gap-1">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                  techvision.co.in
                </span>
              </div>
            </div>

            <div className="flex gap-2 shrink-0">
              <button className="text-sm font-semibold text-slate-700 border border-slate-200 px-4 py-2 rounded-lg hover:bg-slate-50 transition-colors">
                Edit Profile
              </button>
              <button className="text-sm font-semibold bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                Preview
              </button>
            </div>
          </div>

          {/* About */}
          <div className="mb-5">
            <h3 className="text-sm font-bold text-slate-900 mb-2">About the Company</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              TechVision Pvt Ltd is a Bangalore-based product company building next-generation B2B SaaS tools
              for the Indian SME market. Founded in 2019, we serve 500+ businesses with our suite of ERP,
              CRM, and analytics solutions. We partner with talented freelancers for product development,
              design, and content — offering long-term engagements, competitive compensation, and a culture
              of creative freedom.
            </p>
          </div>

          {/* Metrics row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {METRICS.map((m) => (
              <div key={m.label} className="bg-slate-50 rounded-xl p-4 text-center border border-slate-100">
                <p className="text-2xl mb-1">{m.icon}</p>
                <p className="text-lg font-extrabold text-slate-900">{m.value}</p>
                <p className="text-xs text-slate-400 mt-0.5">{m.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Employer Ratings ── */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100">
          <h2 className="font-bold text-slate-900">Employer Ratings</h2>
          <p className="text-xs text-slate-400 mt-0.5">How freelancers rate working with TechVision</p>
        </div>
        <div className="px-6 py-5">
          <div className="flex items-center gap-6 flex-wrap">
            <div className="text-center shrink-0">
              <p className="text-5xl font-extrabold text-slate-900">4.8</p>
              <div className="flex items-center gap-0.5 justify-center my-1.5">
                {[1,2,3,4,5].map(i => (
                  <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-xs text-slate-400">Based on 14 reviews</p>
            </div>
            <div className="flex-1 min-w-[200px] space-y-2.5">
              {EMPLOYER_RATINGS.map((r) => (
                <div key={r.label} className="flex items-center gap-4">
                  <span className="text-xs text-slate-500 w-44 shrink-0">{r.label}</span>
                  <StarRow value={r.value} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Past Jobs + Reviews Tabs ── */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="flex border-b border-slate-100">
          {(["jobs", "reviews"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 sm:flex-none sm:px-8 py-4 text-sm font-semibold capitalize relative transition-colors ${
                activeTab === tab ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              {tab === "jobs" ? `Past Jobs (${PAST_JOBS.length})` : `Freelancer Reviews (${FREELANCER_REVIEWS.length})`}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-600 rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Past Jobs Tab */}
        {activeTab === "jobs" && (
          <div className="divide-y divide-slate-50">
            {PAST_JOBS.map((job) => (
              <div key={job.id} className="flex items-center gap-4 px-6 py-4 hover:bg-slate-50/60 transition-colors">
                <div className={`w-9 h-9 rounded-xl ${job.color} flex items-center justify-center text-white font-bold text-xs shrink-0`}>
                  {job.initials}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-slate-800 text-sm truncate">{job.title}</p>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {job.freelancer} · {job.duration} · {job.completedAt}
                  </p>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <span className="text-sm font-bold text-slate-700">{job.budget}</span>
                  <div className="flex items-center gap-0.5">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <svg
                        key={i}
                        className={`w-3.5 h-3.5 ${i <= job.ratingGiven ? "text-yellow-400" : "text-slate-200"}`}
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <span className="text-xs bg-green-100 text-green-700 font-semibold px-2 py-0.5 rounded-full">
                    {job.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === "reviews" && (
          <div className="divide-y divide-slate-50">
            {FREELANCER_REVIEWS.map((r, i) => (
              <div key={i} className="px-6 py-5 hover:bg-slate-50/60 transition-colors">
                <div className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full ${r.color} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
                    {r.initials}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div>
                        <span className="text-sm font-semibold text-slate-900">{r.name}</span>
                        <span className="text-xs text-slate-400 ml-2">{r.role}</span>
                      </div>
                      <span className="text-xs text-slate-400">{r.date}</span>
                    </div>
                    <div className="flex items-center gap-0.5 mb-2">
                      {[1,2,3,4,5].map(i => (
                        <svg key={i} className={`w-3.5 h-3.5 ${i <= r.rating ? "text-yellow-400" : "text-slate-200"}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{r.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
