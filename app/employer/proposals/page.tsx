"use client";

import { useState } from "react";
import Link from "next/link";

type MainTab = "received" | "sent";
type ReceivedStatus = "new" | "shortlisted" | "accepted" | "rejected";
type SentStatus = "pending" | "accepted" | "declined";

interface ReceivedProposal {
  id: number;
  freelancer: string;
  freelancerInitials: string;
  freelancerBg: string;
  freelancerTitle: string;
  freelancerRating: number;
  freelancerReviews: number;
  freelancerLocation: string;
  jobTitle: string;
  jobId: number;
  bidAmount: string;
  budgetType: string;
  jobBudget: string;
  availability: string;
  submittedOn: string;
  coverLetterPreview: string;
  skills: string[];
  status: ReceivedStatus;
  tag: string;
  tagLabel: string;
}

interface SentInvitation {
  id: number;
  freelancer: string;
  freelancerInitials: string;
  freelancerBg: string;
  freelancerTitle: string;
  freelancerRating: number;
  freelancerReviews: number;
  jobTitle: string;
  jobId: number;
  sentOn: string;
  offeredBudget: string;
  message: string;
  status: SentStatus;
  tag: string;
  tagLabel: string;
}

const RECEIVED: ReceivedProposal[] = [
  {
    id: 1,
    freelancer: "Rahul Sharma",
    freelancerInitials: "RS",
    freelancerBg: "bg-green-100 text-green-700",
    freelancerTitle: "Senior React Developer",
    freelancerRating: 4.9,
    freelancerReviews: 42,
    freelancerLocation: "Pune, India",
    jobTitle: "Build a React E-Commerce Dashboard",
    jobId: 1,
    bidAmount: "₹42,000",
    budgetType: "Fixed",
    jobBudget: "₹45,000",
    availability: "Immediately",
    submittedOn: "May 14, 2026",
    coverLetterPreview:
      "I have 5+ years of React experience and have built 3 large-scale e-commerce dashboards. I'm confident I can deliver this within the deadline. My last project for FinTech Corp achieved a 40% improvement in page load time...",
    skills: ["React", "TypeScript", "Redux", "Tailwind CSS", "Next.js"],
    status: "new",
    tag: "bg-blue-100 text-blue-700",
    tagLabel: "New",
  },
  {
    id: 2,
    freelancer: "Priya Nair",
    freelancerInitials: "PN",
    freelancerBg: "bg-purple-100 text-purple-700",
    freelancerTitle: "Full Stack Developer",
    freelancerRating: 4.7,
    freelancerReviews: 28,
    freelancerLocation: "Bangalore, India",
    jobTitle: "Build a React E-Commerce Dashboard",
    jobId: 1,
    bidAmount: "₹38,000",
    budgetType: "Fixed",
    jobBudget: "₹45,000",
    availability: "1 week",
    submittedOn: "May 13, 2026",
    coverLetterPreview:
      "Hi, I specialise in React and have delivered 10+ dashboard projects. I would love to work on your e-commerce platform. My portfolio includes a real-time analytics dashboard for a logistics startup...",
    skills: ["React", "Node.js", "MongoDB", "Chart.js"],
    status: "shortlisted",
    tag: "bg-amber-100 text-amber-700",
    tagLabel: "Shortlisted",
  },
  {
    id: 3,
    freelancer: "Aakash Verma",
    freelancerInitials: "AV",
    freelancerBg: "bg-cyan-100 text-cyan-700",
    freelancerTitle: "MERN Stack Developer",
    freelancerRating: 4.5,
    freelancerReviews: 17,
    freelancerLocation: "Delhi, India",
    jobTitle: "Node.js REST API for Mobile App",
    jobId: 2,
    bidAmount: "₹26,000",
    budgetType: "Fixed",
    jobBudget: "₹28,000",
    availability: "Immediately",
    submittedOn: "May 12, 2026",
    coverLetterPreview:
      "I've built REST APIs for 5 mobile apps using Node.js, Express and MongoDB with JWT authentication and real-time features via WebSockets...",
    skills: ["Node.js", "Express", "MongoDB", "JWT", "WebSockets"],
    status: "new",
    tag: "bg-blue-100 text-blue-700",
    tagLabel: "New",
  },
  {
    id: 4,
    freelancer: "Sneha Kulkarni",
    freelancerInitials: "SK",
    freelancerBg: "bg-rose-100 text-rose-700",
    freelancerTitle: "Backend Engineer",
    freelancerRating: 4.8,
    freelancerReviews: 35,
    freelancerLocation: "Mumbai, India",
    jobTitle: "Node.js REST API for Mobile App",
    jobId: 2,
    bidAmount: "₹28,000",
    budgetType: "Fixed",
    jobBudget: "₹28,000",
    availability: "2 weeks",
    submittedOn: "May 11, 2026",
    coverLetterPreview:
      "I have extensive experience designing scalable REST APIs for mobile applications. My last API handled 50K concurrent users with 99.9% uptime...",
    skills: ["Node.js", "PostgreSQL", "Redis", "Docker", "AWS"],
    status: "accepted",
    tag: "bg-green-100 text-green-700",
    tagLabel: "Accepted",
  },
  {
    id: 5,
    freelancer: "Dev Patel",
    freelancerInitials: "DP",
    freelancerBg: "bg-orange-100 text-orange-700",
    freelancerTitle: "WordPress & PHP Developer",
    freelancerRating: 4.2,
    freelancerReviews: 11,
    freelancerLocation: "Ahmedabad, India",
    jobTitle: "WordPress Landing Page",
    jobId: 3,
    bidAmount: "₹12,000",
    budgetType: "Fixed",
    jobBudget: "₹15,000",
    availability: "Immediately",
    submittedOn: "May 9, 2026",
    coverLetterPreview:
      "I have built 30+ WordPress sites with custom themes and WooCommerce integration. I can deliver pixel-perfect results within your timeline...",
    skills: ["WordPress", "PHP", "CSS", "WooCommerce"],
    status: "rejected",
    tag: "bg-red-100 text-red-600",
    tagLabel: "Rejected",
  },
];

const SENT: SentInvitation[] = [
  {
    id: 1,
    freelancer: "Karan Mehta",
    freelancerInitials: "KM",
    freelancerBg: "bg-indigo-100 text-indigo-700",
    freelancerTitle: "Senior UI/UX Designer",
    freelancerRating: 4.9,
    freelancerReviews: 64,
    jobTitle: "UI/UX Redesign for Dashboard",
    jobId: 4,
    sentOn: "May 15, 2026",
    offeredBudget: "₹50,000",
    message:
      "Hi Karan, we reviewed your portfolio and think you'd be a great fit for our dashboard redesign project. We'd love to discuss the scope with you.",
    status: "pending",
    tag: "bg-amber-100 text-amber-700",
    tagLabel: "Awaiting Response",
  },
  {
    id: 2,
    freelancer: "Meera Joshi",
    freelancerInitials: "MJ",
    freelancerBg: "bg-teal-100 text-teal-700",
    freelancerTitle: "React & Next.js Developer",
    freelancerRating: 4.8,
    freelancerReviews: 39,
    jobTitle: "Build a React E-Commerce Dashboard",
    jobId: 1,
    sentOn: "May 10, 2026",
    offeredBudget: "₹45,000",
    message:
      "Hi Meera, your work on the RetailX project caught our eye. We are building a similar e-commerce dashboard and would like to invite you to submit a proposal.",
    status: "accepted",
    tag: "bg-green-100 text-green-700",
    tagLabel: "Accepted",
  },
  {
    id: 3,
    freelancer: "Arjun Das",
    freelancerInitials: "AD",
    freelancerBg: "bg-slate-100 text-slate-700",
    freelancerTitle: "Python & Django Developer",
    freelancerRating: 4.6,
    freelancerReviews: 22,
    jobTitle: "Python Data Pipeline",
    jobId: 5,
    sentOn: "May 5, 2026",
    offeredBudget: "₹35,000",
    message:
      "Hi Arjun, we are looking for a Python developer to build an ETL pipeline. Based on your profile we think you would be a great fit.",
    status: "declined",
    tag: "bg-red-100 text-red-600",
    tagLabel: "Declined",
  },
];

const RECEIVED_STATUS_TABS: { key: ReceivedStatus; label: string }[] = [
  { key: "new", label: "New" },
  { key: "shortlisted", label: "Shortlisted" },
  { key: "accepted", label: "Accepted" },
  { key: "rejected", label: "Rejected" },
];

const SENT_STATUS_TABS: { key: SentStatus; label: string }[] = [
  { key: "pending", label: "Awaiting" },
  { key: "accepted", label: "Accepted" },
  { key: "declined", label: "Declined" },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function ReceivedTab() {
  const [statusTab, setStatusTab] = useState<ReceivedStatus>("new");
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [statuses, setStatuses] = useState<Record<number, ReceivedStatus>>(
    Object.fromEntries(RECEIVED.map((p) => [p.id, p.status]))
  );

  const filtered = RECEIVED.filter((p) => statuses[p.id] === statusTab);
  const counts = Object.fromEntries(
    RECEIVED_STATUS_TABS.map((t) => [t.key, RECEIVED.filter((p) => statuses[p.id] === t.key).length])
  ) as Record<ReceivedStatus, number>;

  function updateStatus(id: number, s: ReceivedStatus) {
    setStatuses((prev) => ({ ...prev, [id]: s }));
  }

  return (
    <div className="space-y-5">
      {/* Summary cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {RECEIVED_STATUS_TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setStatusTab(t.key)}
            className={`p-4 rounded-2xl border text-left transition-all ${statusTab === t.key ? "border-green-300 bg-green-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}
          >
            <p className={`text-2xl font-extrabold ${statusTab === t.key ? "text-green-700" : "text-slate-800"}`}>
              {counts[t.key]}
            </p>
            <p className={`text-xs font-medium mt-0.5 ${statusTab === t.key ? "text-green-600" : "text-slate-500"}`}>
              {t.label}
            </p>
          </button>
        ))}
      </div>

      {/* Status tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {RECEIVED_STATUS_TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setStatusTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${statusTab === t.key ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            {t.label}
            {counts[t.key] > 0 && (
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-bold ${statusTab === t.key ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-500"}`}>
                {counts[t.key]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <p className="text-4xl mb-3">📭</p>
          <p className="font-semibold text-slate-700">No {RECEIVED_STATUS_TABS.find((t) => t.key === statusTab)?.label.toLowerCase()} proposals</p>
          <p className="text-sm text-slate-400 mt-1">Proposals will appear here when freelancers apply to your jobs.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((p) => {
            const expanded = expandedId === p.id;
            const currentStatus = statuses[p.id];
            return (
              <div key={p.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    {/* Avatar */}
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold shrink-0 ${p.freelancerBg}`}>
                      {p.freelancerInitials}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-0.5">
                            <h3 className="font-bold text-slate-900 text-base">{p.freelancer}</h3>
                            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${p.tag}`}>
                              {p.tagLabel}
                            </span>
                          </div>
                          <p className="text-sm text-slate-500">{p.freelancerTitle} · {p.freelancerLocation}</p>
                          <div className="flex items-center gap-1.5 mt-1">
                            <StarRating rating={p.freelancerRating} />
                            <span className="text-xs font-semibold text-slate-600">{p.freelancerRating}</span>
                            <span className="text-xs text-slate-400">({p.freelancerReviews} reviews)</span>
                          </div>
                        </div>

                        {/* Bid amount */}
                        <div className="text-right shrink-0">
                          <p className="text-lg font-extrabold text-slate-900">{p.bidAmount}</p>
                          <p className="text-xs text-slate-400">{p.budgetType} · Budget: {p.jobBudget}</p>
                        </div>
                      </div>

                      {/* Job & meta */}
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                        <span>
                          Applied to:{" "}
                          <span className="text-slate-600 font-medium">{p.jobTitle}</span>
                        </span>
                        <span>·</span>
                        <span>Available: <span className="text-slate-600 font-medium">{p.availability}</span></span>
                        <span>·</span>
                        <span>Submitted {p.submittedOn}</span>
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {p.skills.map((skill) => (
                          <span key={skill} className="bg-slate-50 text-slate-600 border border-slate-200 text-xs font-medium px-2.5 py-1 rounded-lg">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Cover letter expand */}
                  {expanded && (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Cover Letter</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{p.coverLetterPreview}</p>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                    <button
                      onClick={() => setExpandedId(expanded ? null : p.id)}
                      className="text-xs font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      {expanded ? "Hide" : "View"} Cover Letter
                    </button>
                    <Link
                      href="/freelancers"
                      className="text-xs font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      View Profile
                    </Link>
                    <Link
                      href="/employer/messages"
                      className="text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      Message
                    </Link>

                    {currentStatus === "new" && (
                      <>
                        <button
                          onClick={() => updateStatus(p.id, "shortlisted")}
                          className="text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Shortlist
                        </button>
                        <button
                          onClick={() => updateStatus(p.id, "accepted")}
                          className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateStatus(p.id, "rejected")}
                          className="text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {currentStatus === "shortlisted" && (
                      <>
                        <button
                          onClick={() => updateStatus(p.id, "accepted")}
                          className="text-xs font-semibold text-white bg-green-600 hover:bg-green-700 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Accept
                        </button>
                        <button
                          onClick={() => updateStatus(p.id, "rejected")}
                          className="text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Reject
                        </button>
                      </>
                    )}
                    {currentStatus === "accepted" && (
                      <Link
                        href="/employer/jobs"
                        className="text-xs font-semibold text-green-600 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        View Contract →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SentTab() {
  const [statusTab, setStatusTab] = useState<SentStatus>("pending");
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const filtered = SENT.filter((s) => s.status === statusTab);
  const counts = Object.fromEntries(
    SENT_STATUS_TABS.map((t) => [t.key, SENT.filter((s) => s.status === t.key).length])
  ) as Record<SentStatus, number>;

  return (
    <div className="space-y-5">
      {/* Summary */}
      <div className="grid grid-cols-3 gap-3">
        {SENT_STATUS_TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setStatusTab(t.key)}
            className={`p-4 rounded-2xl border text-left transition-all ${statusTab === t.key ? "border-green-300 bg-green-50" : "border-slate-200 bg-white hover:bg-slate-50"}`}
          >
            <p className={`text-2xl font-extrabold ${statusTab === t.key ? "text-green-700" : "text-slate-800"}`}>
              {counts[t.key]}
            </p>
            <p className={`text-xs font-medium mt-0.5 ${statusTab === t.key ? "text-green-600" : "text-slate-500"}`}>
              {t.label}
            </p>
          </button>
        ))}
      </div>

      {/* Status tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        {SENT_STATUS_TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setStatusTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${statusTab === t.key ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
          >
            {t.label}
            {counts[t.key] > 0 && (
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full font-bold ${statusTab === t.key ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-500"}`}>
                {counts[t.key]}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-2xl border border-slate-100">
          <p className="text-4xl mb-3">📤</p>
          <p className="font-semibold text-slate-700">No {SENT_STATUS_TABS.find((t) => t.key === statusTab)?.label.toLowerCase()} invitations</p>
          <p className="text-sm text-slate-400 mt-1">Invite freelancers directly from the <Link href="/freelancers" className="text-green-600 hover:underline">Find Talent</Link> page.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((s) => {
            const expanded = expandedId === s.id;
            return (
              <div key={s.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-5">
                  <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold shrink-0 ${s.freelancerBg}`}>
                      {s.freelancerInitials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-0.5">
                            <h3 className="font-bold text-slate-900 text-base">{s.freelancer}</h3>
                            <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${s.tag}`}>
                              {s.tagLabel}
                            </span>
                          </div>
                          <p className="text-sm text-slate-500">{s.freelancerTitle}</p>
                          <div className="flex items-center gap-1.5 mt-1">
                            <StarRating rating={s.freelancerRating} />
                            <span className="text-xs font-semibold text-slate-600">{s.freelancerRating}</span>
                            <span className="text-xs text-slate-400">({s.freelancerReviews} reviews)</span>
                          </div>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="text-lg font-extrabold text-slate-900">{s.offeredBudget}</p>
                          <p className="text-xs text-slate-400">Offered budget</p>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
                        <span>
                          For job:{" "}
                          <span className="text-slate-600 font-medium">{s.jobTitle}</span>
                        </span>
                        <span>·</span>
                        <span>Sent {s.sentOn}</span>
                      </div>
                    </div>
                  </div>

                  {expanded && (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wide mb-2">Your Invitation Message</p>
                      <p className="text-sm text-slate-600 leading-relaxed">{s.message}</p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-slate-100">
                    <button
                      onClick={() => setExpandedId(expanded ? null : s.id)}
                      className="text-xs font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      {expanded ? "Hide" : "View"} Message
                    </button>
                    <Link
                      href="/freelancers"
                      className="text-xs font-semibold text-slate-500 bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      View Profile
                    </Link>
                    {s.status === "pending" && (
                      <>
                        <Link
                          href="/employer/messages"
                          className="text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          Follow Up
                        </Link>
                        <button className="text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors">
                          Cancel Invite
                        </button>
                      </>
                    )}
                    {s.status === "accepted" && (
                      <Link
                        href="/employer/jobs"
                        className="text-xs font-semibold text-green-600 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors"
                      >
                        View Contract →
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function EmployerProposalsPage() {
  const [mainTab, setMainTab] = useState<MainTab>("received");

  const totalNew = RECEIVED.filter((p) => p.status === "new").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Proposals</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Review applications from freelancers and manage your sent invitations
          </p>
        </div>
        <Link
          href="/freelancers"
          className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
          </svg>
          Invite Freelancer
        </Link>
      </div>

      {/* Main tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
        <button
          onClick={() => setMainTab("received")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${mainTab === "received" ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 13l-7 7-7-7m14-8l-7 7-7-7" />
          </svg>
          Received
          {totalNew > 0 && (
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${mainTab === "received" ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-500"}`}>
              {totalNew} new
            </span>
          )}
        </button>
        <button
          onClick={() => setMainTab("sent")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${mainTab === "sent" ? "bg-white text-green-600 shadow-sm" : "text-slate-500 hover:text-slate-700"}`}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 11l7-7 7 7M5 19l7-7 7 7" />
          </svg>
          Sent Invitations
          <span className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${mainTab === "sent" ? "bg-green-100 text-green-700" : "bg-slate-200 text-slate-500"}`}>
            {SENT.length}
          </span>
        </button>
      </div>

      {mainTab === "received" ? <ReceivedTab /> : <SentTab />}
    </div>
  );
}
