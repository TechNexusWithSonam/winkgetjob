"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

type MilestoneStatus = "completed" | "in-progress" | "upcoming";

interface Milestone {
  id: number;
  title: string;
  amount: string;
  dueDate: string;
  status: MilestoneStatus;
  deliverable?: string;
}

interface ActivityItem {
  id: number;
  type: "milestone" | "message" | "payment" | "revision" | "joined";
  text: string;
  time: string;
  icon: string;
  iconBg: string;
}

interface JobDetail {
  id: number;
  title: string;
  client: string;
  clientInitials: string;
  clientBg: string;
  clientRating: number;
  clientReviews: number;
  clientLocation: string;
  clientMemberSince: string;
  budget: string;
  budgetType: string;
  deadline: string;
  daysLeft: number;
  progress: number;
  status: "active" | "completed" | "cancelled";
  category: string;
  tagLabel: string;
  tagColor: string;
  description: string;
  milestones: Milestone[];
  activity: ActivityItem[];
  escrowAmount: string;
  escrowReleased: string;
  contractDate: string;
  skills: string[];
}

const JOB_DETAILS: JobDetail[] = [
  {
    id: 1,
    title: "Build a React E-Commerce Dashboard",
    client: "TechVentures Pvt. Ltd.",
    clientInitials: "TV",
    clientBg: "bg-blue-100 text-blue-700",
    clientRating: 4.8,
    clientReviews: 31,
    clientLocation: "Mumbai, India",
    clientMemberSince: "Jan 2024",
    budget: "₹45,000",
    budgetType: "Fixed",
    deadline: "May 18, 2026",
    daysLeft: 16,
    progress: 65,
    status: "active",
    category: "Web Development",
    tagLabel: "In Progress",
    tagColor: "bg-green-100 text-green-700",
    description:
      "Build a comprehensive React e-commerce dashboard with product management, order tracking, analytics charts, and role-based access control. The dashboard should be fully responsive and integrate with the existing REST API.",
    skills: ["React", "TypeScript", "Tailwind CSS", "Redux", "Chart.js"],
    escrowAmount: "₹45,000",
    escrowReleased: "₹18,000",
    contractDate: "Apr 2, 2026",
    milestones: [
      {
        id: 1,
        title: "UI Wireframes & Design System",
        amount: "₹8,000",
        dueDate: "Apr 10, 2026",
        status: "completed",
        deliverable: "Figma design file with all screens",
      },
      {
        id: 2,
        title: "Core Dashboard & Auth",
        amount: "₹10,000",
        dueDate: "Apr 24, 2026",
        status: "completed",
        deliverable: "Deployed staging link + source code",
      },
      {
        id: 3,
        title: "Product & Order Management",
        amount: "₹15,000",
        dueDate: "May 8, 2026",
        status: "in-progress",
        deliverable: "CRUD modules, API integration",
      },
      {
        id: 4,
        title: "Analytics & Final Delivery",
        amount: "₹12,000",
        dueDate: "May 18, 2026",
        status: "upcoming",
        deliverable: "Charts, reports, documentation",
      },
    ],
    activity: [
      {
        id: 1,
        type: "message",
        text: "Client sent feedback on Milestone 3 draft",
        time: "2 hours ago",
        icon: "💬",
        iconBg: "bg-blue-50",
      },
      {
        id: 2,
        type: "milestone",
        text: "Milestone 2 approved — ₹10,000 released",
        time: "Apr 25, 2026",
        icon: "✅",
        iconBg: "bg-green-50",
      },
      {
        id: 3,
        type: "payment",
        text: "Escrow payment of ₹8,000 released for Milestone 1",
        time: "Apr 11, 2026",
        icon: "💰",
        iconBg: "bg-emerald-50",
      },
      {
        id: 4,
        type: "joined",
        text: "Contract started — work began",
        time: "Apr 2, 2026",
        icon: "🤝",
        iconBg: "bg-gray-50",
      },
    ],
  },
  {
    id: 2,
    title: "Node.js REST API for Mobile App",
    client: "StartupLab India",
    clientInitials: "SL",
    clientBg: "bg-purple-100 text-purple-700",
    clientRating: 4.5,
    clientReviews: 14,
    clientLocation: "Bangalore, India",
    clientMemberSince: "Mar 2024",
    budget: "₹28,000",
    budgetType: "Fixed",
    deadline: "May 25, 2026",
    daysLeft: 23,
    progress: 30,
    status: "active",
    category: "Backend Development",
    tagLabel: "In Review",
    tagColor: "bg-amber-100 text-amber-700",
    description:
      "Design and build a scalable Node.js REST API with Express and MongoDB for a cross-platform mobile application. Includes user auth, push notifications, and real-time features via WebSockets.",
    skills: ["Node.js", "Express", "MongoDB", "JWT", "WebSockets"],
    escrowAmount: "₹28,000",
    escrowReleased: "₹8,000",
    contractDate: "Apr 20, 2026",
    milestones: [
      {
        id: 1,
        title: "API Architecture & Auth",
        amount: "₹8,000",
        dueDate: "Apr 30, 2026",
        status: "completed",
        deliverable: "Auth endpoints, DB schema, API docs",
      },
      {
        id: 2,
        title: "Core CRUD Endpoints",
        amount: "₹10,000",
        dueDate: "May 12, 2026",
        status: "in-progress",
        deliverable: "All CRUD APIs with tests",
      },
      {
        id: 3,
        title: "Real-time & Notifications",
        amount: "₹10,000",
        dueDate: "May 25, 2026",
        status: "upcoming",
        deliverable: "WebSocket integration, push notifications",
      },
    ],
    activity: [
      {
        id: 1,
        type: "revision",
        text: "Client requested changes to the user auth flow",
        time: "1 day ago",
        icon: "🔄",
        iconBg: "bg-amber-50",
      },
      {
        id: 2,
        type: "milestone",
        text: "Milestone 1 approved — ₹8,000 released",
        time: "May 1, 2026",
        icon: "✅",
        iconBg: "bg-green-50",
      },
      {
        id: 3,
        type: "joined",
        text: "Contract started — work began",
        time: "Apr 20, 2026",
        icon: "🤝",
        iconBg: "bg-gray-50",
      },
    ],
  },
  {
    id: 3,
    title: "UI/UX Redesign for SaaS Platform",
    client: "CloudSoft Solutions",
    clientInitials: "CS",
    clientBg: "bg-cyan-100 text-cyan-700",
    clientRating: 4.7,
    clientReviews: 22,
    clientLocation: "Pune, India",
    clientMemberSince: "Sep 2023",
    budget: "₹1,200/hr",
    budgetType: "Hourly",
    deadline: "Jun 5, 2026",
    daysLeft: 34,
    progress: 10,
    status: "active",
    category: "UI/UX Design",
    tagLabel: "Just Started",
    tagColor: "bg-blue-100 text-blue-700",
    description:
      "Complete UI/UX redesign of a B2B SaaS platform. Includes user research, information architecture, wireframes, high-fidelity prototypes, and final design handoff to the development team.",
    skills: ["Figma", "User Research", "Prototyping", "Design Systems", "Accessibility"],
    escrowAmount: "₹48,000",
    escrowReleased: "₹0",
    contractDate: "May 2, 2026",
    milestones: [
      {
        id: 1,
        title: "Research & Discovery",
        amount: "₹9,600",
        dueDate: "May 16, 2026",
        status: "in-progress",
        deliverable: "User interviews, competitive analysis report",
      },
      {
        id: 2,
        title: "Wireframes & IA",
        amount: "₹9,600",
        dueDate: "May 26, 2026",
        status: "upcoming",
        deliverable: "Low-fi wireframes for all screens",
      },
      {
        id: 3,
        title: "High-Fidelity Designs",
        amount: "₹19,200",
        dueDate: "Jun 1, 2026",
        status: "upcoming",
        deliverable: "Figma file with design system",
      },
      {
        id: 4,
        title: "Prototype & Handoff",
        amount: "₹9,600",
        dueDate: "Jun 5, 2026",
        status: "upcoming",
        deliverable: "Interactive prototype + dev handoff",
      },
      {
        id: 5,
        title: "Revisions & Sign-off",
        amount: "₹0",
        dueDate: "Jun 5, 2026",
        status: "upcoming",
        deliverable: "Final approved designs",
      },
    ],
    activity: [
      {
        id: 1,
        type: "joined",
        text: "Contract started — kickoff call completed",
        time: "May 2, 2026",
        icon: "🤝",
        iconBg: "bg-gray-50",
      },
    ],
  },
  {
    id: 4,
    title: "Next.js Portfolio Website",
    client: "Arun Mehta",
    clientInitials: "AM",
    clientBg: "bg-green-100 text-green-700",
    clientRating: 5.0,
    clientReviews: 3,
    clientLocation: "Delhi, India",
    clientMemberSince: "Dec 2025",
    budget: "₹12,000",
    budgetType: "Fixed",
    deadline: "Mar 10, 2026",
    daysLeft: 0,
    progress: 100,
    status: "completed",
    category: "Web Development",
    tagLabel: "Completed",
    tagColor: "bg-green-100 text-green-700",
    description:
      "Design and develop a personal portfolio website using Next.js and Tailwind CSS. Features include a project showcase, blog section, contact form, and optimized SEO.",
    skills: ["Next.js", "Tailwind CSS", "Framer Motion", "SEO"],
    escrowAmount: "₹12,000",
    escrowReleased: "₹12,000",
    contractDate: "Feb 15, 2026",
    milestones: [
      {
        id: 1,
        title: "Design & Wireframes",
        amount: "₹3,000",
        dueDate: "Feb 20, 2026",
        status: "completed",
        deliverable: "Design mockups in Figma",
      },
      {
        id: 2,
        title: "Development",
        amount: "₹7,000",
        dueDate: "Mar 5, 2026",
        status: "completed",
        deliverable: "Deployed Next.js site",
      },
      {
        id: 3,
        title: "Final Delivery",
        amount: "₹2,000",
        dueDate: "Mar 10, 2026",
        status: "completed",
        deliverable: "Source code + documentation",
      },
    ],
    activity: [
      {
        id: 1,
        type: "milestone",
        text: "Final payment released — project closed",
        time: "Mar 10, 2026",
        icon: "🎉",
        iconBg: "bg-green-50",
      },
      {
        id: 2,
        type: "milestone",
        text: "Client left a 5-star review",
        time: "Mar 10, 2026",
        icon: "⭐",
        iconBg: "bg-yellow-50",
      },
      {
        id: 3,
        type: "joined",
        text: "Contract started",
        time: "Feb 15, 2026",
        icon: "🤝",
        iconBg: "bg-gray-50",
      },
    ],
  },
  {
    id: 5,
    title: "Python Data Analytics Dashboard",
    client: "FinAnalytics Co.",
    clientInitials: "FA",
    clientBg: "bg-orange-100 text-orange-700",
    clientRating: 4.9,
    clientReviews: 58,
    clientLocation: "Chennai, India",
    clientMemberSince: "Jul 2022",
    budget: "₹55,000",
    budgetType: "Fixed",
    deadline: "Feb 28, 2026",
    daysLeft: 0,
    progress: 100,
    status: "completed",
    category: "Data Science",
    tagLabel: "Completed",
    tagColor: "bg-green-100 text-green-700",
    description:
      "Build a Python-based analytics dashboard using Streamlit and Plotly for financial data visualization. Integrates with PostgreSQL and provides real-time charting and export capabilities.",
    skills: ["Python", "Streamlit", "Plotly", "PostgreSQL", "Pandas"],
    escrowAmount: "₹55,000",
    escrowReleased: "₹55,000",
    contractDate: "Jan 10, 2026",
    milestones: [
      {
        id: 1,
        title: "Data Pipeline & DB Setup",
        amount: "₹12,000",
        dueDate: "Jan 22, 2026",
        status: "completed",
      },
      {
        id: 2,
        title: "Core Dashboard UI",
        amount: "₹18,000",
        dueDate: "Feb 5, 2026",
        status: "completed",
      },
      {
        id: 3,
        title: "Charts & Export",
        amount: "₹15,000",
        dueDate: "Feb 18, 2026",
        status: "completed",
      },
      {
        id: 4,
        title: "Testing & Deployment",
        amount: "₹10,000",
        dueDate: "Feb 28, 2026",
        status: "completed",
      },
    ],
    activity: [
      {
        id: 1,
        type: "milestone",
        text: "All milestones completed — full payment released",
        time: "Feb 28, 2026",
        icon: "🎉",
        iconBg: "bg-green-50",
      },
      {
        id: 2,
        type: "joined",
        text: "Contract started",
        time: "Jan 10, 2026",
        icon: "🤝",
        iconBg: "bg-gray-50",
      },
    ],
  },
  {
    id: 6,
    title: "Mobile App UI in Flutter",
    client: "AppWorks Studio",
    clientInitials: "AW",
    clientBg: "bg-rose-100 text-rose-700",
    clientRating: 3.8,
    clientReviews: 9,
    clientLocation: "Jaipur, India",
    clientMemberSince: "Aug 2024",
    budget: "₹35,000",
    budgetType: "Fixed",
    deadline: "Apr 5, 2026",
    daysLeft: 0,
    progress: 40,
    status: "cancelled",
    category: "Mobile Development",
    tagLabel: "Cancelled",
    tagColor: "bg-red-100 text-red-600",
    description:
      "Develop Flutter UI screens for a lifestyle mobile app. The scope was later reduced and the contract was cancelled by mutual agreement after Milestone 1.",
    skills: ["Flutter", "Dart", "Firebase", "Material Design"],
    escrowAmount: "₹35,000",
    escrowReleased: "₹10,000",
    contractDate: "Mar 1, 2026",
    milestones: [
      {
        id: 1,
        title: "Onboarding & Auth Screens",
        amount: "₹10,000",
        dueDate: "Mar 15, 2026",
        status: "completed",
        deliverable: "Flutter code for onboarding flows",
      },
      {
        id: 2,
        title: "Home & Feed Screens",
        amount: "₹12,000",
        dueDate: "Mar 26, 2026",
        status: "in-progress",
        deliverable: "Not delivered — contract cancelled",
      },
      {
        id: 3,
        title: "Profile & Settings",
        amount: "₹13,000",
        dueDate: "Apr 5, 2026",
        status: "upcoming",
      },
    ],
    activity: [
      {
        id: 1,
        type: "revision",
        text: "Contract cancelled by mutual agreement",
        time: "Apr 6, 2026",
        icon: "❌",
        iconBg: "bg-red-50",
      },
      {
        id: 2,
        type: "payment",
        text: "Partial payment of ₹10,000 released for Milestone 1",
        time: "Mar 16, 2026",
        icon: "💰",
        iconBg: "bg-emerald-50",
      },
      {
        id: 3,
        type: "joined",
        text: "Contract started",
        time: "Mar 1, 2026",
        icon: "🤝",
        iconBg: "bg-gray-50",
      },
    ],
  },
];

const MILESTONE_STATUS_STYLES: Record<MilestoneStatus, { dot: string; label: string; labelColor: string }> = {
  completed: { dot: "bg-green-500", label: "Completed", labelColor: "text-green-700 bg-green-100" },
  "in-progress": { dot: "bg-amber-400 animate-pulse", label: "In Progress", labelColor: "text-amber-700 bg-amber-100" },
  upcoming: { dot: "bg-gray-300", label: "Upcoming", labelColor: "text-gray-500 bg-gray-100" },
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function SubmitWorkModal({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        <div className="bg-gradient-to-r from-green-600 to-emerald-600 px-6 py-5 text-white flex items-start justify-between">
          <div>
            <p className="text-green-200 text-xs font-medium mb-1">Submit Deliverables</p>
            <h2 className="font-bold text-base">Milestone Submission</h2>
          </div>
          <button onClick={onClose} className="text-green-200 hover:text-white mt-0.5">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4">
              <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-7 h-7 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Work Submitted!</h3>
              <p className="text-gray-500 text-sm mb-5">The client has been notified and will review your deliverables within 3 business days.</p>
              <button onClick={onClose} className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 transition">
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Deliverable Link or Description</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Paste a GitHub link, staging URL, or describe what you've completed..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1.5">Notes to Client (optional)</label>
                <textarea
                  rows={2}
                  placeholder="Any additional context or instructions..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                />
              </div>
              <button type="submit" className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-bold hover:bg-green-700 transition-all">
                Submit for Review
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DashboardJobDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [showSubmit, setShowSubmit] = useState(false);
  const job = JOB_DETAILS.find((j) => j.id === Number(id));

  if (!job) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <p className="text-5xl mb-4">🔍</p>
        <h1 className="text-xl font-bold text-gray-900 mb-2">Job Not Found</h1>
        <p className="text-gray-500 text-sm mb-6">This job may have been removed.</p>
        <Link href="/dashboard/jobs" className="bg-green-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors text-sm">
          Back to My Jobs
        </Link>
      </div>
    );
  }

  const completedMilestones = job.milestones.filter((m) => m.status === "completed").length;
  const totalMilestones = job.milestones.length;

  return (
    <div className="space-y-6">
      {/* Breadcrumb + header */}
      <div>
        <nav className="flex items-center gap-1.5 text-sm text-gray-400 mb-4">
          <Link href="/dashboard/jobs" className="hover:text-green-600 transition-colors flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            My Jobs
          </Link>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-gray-700 font-medium truncate max-w-xs">{job.title}</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-sm font-bold shrink-0 ${job.clientBg}`}>
              {job.clientInitials}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h1 className="text-xl font-extrabold text-gray-900">{job.title}</h1>
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${job.tagColor}`}>{job.tagLabel}</span>
              </div>
              <p className="text-sm text-gray-500">{job.client} · {job.category}</p>
            </div>
          </div>

          {job.status === "active" && (
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/dashboard/messages"
                className="text-sm font-semibold text-gray-700 bg-white border border-gray-200 hover:bg-gray-50 px-4 py-2 rounded-xl transition-colors"
              >
                Message Client
              </Link>
              <button
                onClick={() => setShowSubmit(true)}
                className="text-sm font-semibold text-white bg-green-600 hover:bg-green-700 px-4 py-2 rounded-xl transition-colors shadow-sm shadow-green-200"
              >
                Submit Work
              </button>
            </div>
          )}
          {job.status === "completed" && (
            <Link
              href="/dashboard/reviews"
              className="text-sm font-semibold text-amber-700 bg-amber-50 border border-amber-200 hover:bg-amber-100 px-4 py-2 rounded-xl transition-colors shrink-0"
            >
              Leave a Review
            </Link>
          )}
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Budget", value: job.budget, sub: job.budgetType },
          { label: "Deadline", value: job.deadline, sub: job.daysLeft > 0 ? `${job.daysLeft} days left` : job.status === "completed" ? "Delivered" : "Past due" },
          { label: "Milestones", value: `${completedMilestones}/${totalMilestones}`, sub: "completed" },
          { label: "Escrow Released", value: job.escrowReleased, sub: `of ${job.escrowAmount}` },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4">
            <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
            <p className="text-base font-extrabold text-gray-900">{stat.value}</p>
            <p className={`text-xs mt-0.5 ${stat.label === "Deadline" && job.daysLeft > 0 && job.daysLeft <= 7 ? "text-red-500 font-semibold" : "text-gray-400"}`}>
              {stat.sub}
            </p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Progress */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-bold text-gray-900">Overall Progress</h2>
              <span className="text-sm font-bold text-gray-700">{job.progress}%</span>
            </div>
            <div className="h-3 bg-gray-100 rounded-full overflow-hidden mb-2">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  job.status === "cancelled" ? "bg-red-400" : job.progress === 100 ? "bg-green-500" : "bg-green-400"
                }`}
                style={{ width: `${job.progress}%` }}
              />
            </div>
            <p className="text-xs text-gray-400">{completedMilestones} of {totalMilestones} milestones completed</p>
          </div>

          {/* Milestones */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-5">Milestones</h2>
            <div className="space-y-4">
              {job.milestones.map((m, idx) => {
                const s = MILESTONE_STATUS_STYLES[m.status];
                return (
                  <div key={m.id} className="relative pl-6">
                    {/* Timeline line */}
                    {idx < job.milestones.length - 1 && (
                      <div className="absolute left-[7px] top-5 bottom-0 w-px bg-gray-100" />
                    )}
                    {/* Dot */}
                    <div className={`absolute left-0 top-1.5 w-3.5 h-3.5 rounded-full border-2 border-white shadow-sm ${s.dot}`} />

                    <div className={`rounded-xl border p-4 transition-colors ${m.status === "in-progress" ? "border-amber-200 bg-amber-50/40" : m.status === "completed" ? "border-green-100 bg-green-50/30" : "border-gray-100 bg-gray-50/40"}`}>
                      <div className="flex items-start justify-between gap-3 flex-wrap">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <span className="text-sm font-bold text-gray-900">
                              Milestone {m.id}: {m.title}
                            </span>
                            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.labelColor}`}>{s.label}</span>
                          </div>
                          {m.deliverable && (
                            <p className="text-xs text-gray-500 mt-0.5">Deliverable: {m.deliverable}</p>
                          )}
                          <p className="text-xs text-gray-400 mt-1">Due {m.dueDate}</p>
                        </div>
                        <p className="text-sm font-extrabold text-gray-900 shrink-0">{m.amount}</p>
                      </div>

                      {m.status === "in-progress" && job.status === "active" && (
                        <div className="mt-3 pt-3 border-t border-amber-200/60 flex gap-2">
                          <button
                            onClick={() => setShowSubmit(true)}
                            className="text-xs font-semibold text-green-700 bg-green-100 hover:bg-green-200 px-3 py-1.5 rounded-lg transition-colors"
                          >
                            Submit Milestone
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Activity */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-5">Activity</h2>
            <div className="space-y-4">
              {job.activity.map((item) => (
                <div key={item.id} className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-base shrink-0 ${item.iconBg}`}>
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-700">{item.text}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Job Description */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h2 className="font-bold text-gray-900 mb-3">Job Description</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{job.description}</p>
            <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
              {job.skills.map((skill) => (
                <span key={skill} className="bg-green-50 text-green-700 border border-green-200 text-xs font-medium px-2.5 py-1 rounded-lg">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <div className="space-y-5">
          {/* Quick actions */}
          {job.status === "active" && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <h3 className="font-bold text-gray-900 text-sm mb-3">Quick Actions</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setShowSubmit(true)}
                  className="w-full flex items-center gap-2.5 py-2.5 px-3 rounded-xl text-sm font-semibold text-white bg-green-600 hover:bg-green-700 transition-colors"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Submit Work
                </button>
                <Link
                  href="/dashboard/messages"
                  className="w-full flex items-center gap-2.5 py-2.5 px-3 rounded-xl text-sm font-semibold text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Message Client
                </Link>
                <Link
                  href="/dashboard/work-tracking"
                  className="w-full flex items-center gap-2.5 py-2.5 px-3 rounded-xl text-sm font-semibold text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Track Work Hours
                </Link>
                <Link
                  href="/escrow"
                  className="w-full flex items-center gap-2.5 py-2.5 px-3 rounded-xl text-sm font-semibold text-gray-700 border border-gray-200 hover:bg-gray-50 transition-colors"
                >
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  View Escrow
                </Link>
              </div>
            </div>
          )}

          {/* Client Card */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-4">About the Employer</h3>
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${job.clientBg}`}>
                {job.clientInitials}
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{job.client}</p>
                <p className="text-xs text-gray-400">{job.clientLocation}</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 mb-3">
              <StarRating rating={job.clientRating} />
              <span className="text-xs font-semibold text-gray-700">{job.clientRating}</span>
              <span className="text-xs text-gray-400">({job.clientReviews} reviews)</span>
            </div>
            <div className="space-y-1.5 text-xs text-gray-500 mb-4">
              <div className="flex justify-between">
                <span>Member since</span>
                <span className="font-medium text-gray-700">{job.clientMemberSince}</span>
              </div>
              <div className="flex justify-between">
                <span>Contract started</span>
                <span className="font-medium text-gray-700">{job.contractDate}</span>
              </div>
            </div>
            <Link
              href={`/dashboard/employers/${job.id}`}
              className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-sm font-semibold text-green-700 border border-green-200 bg-green-50 hover:bg-green-100 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              View Employer Profile
            </Link>
          </div>

          {/* Escrow summary */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-bold text-gray-900 text-sm mb-4">Escrow Summary</h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Total in escrow</span>
                <span className="font-bold text-gray-900">{job.escrowAmount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Released to you</span>
                <span className="font-bold text-green-600">{job.escrowReleased}</span>
              </div>
            </div>
            <div className="mt-3 pt-3 border-t border-gray-100">
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500 rounded-full"
                  style={{
                    width: job.escrowAmount === "₹0" ? "0%" : `${Math.round((parseInt(job.escrowReleased.replace(/[₹,]/g, "")) / parseInt(job.escrowAmount.replace(/[₹,]/g, ""))) * 100)}%`,
                  }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1.5">
                {job.escrowAmount === job.escrowReleased ? "Fully paid out" : "Remaining released on milestone approval"}
              </p>
            </div>
          </div>
        </div>
      </div>

      {showSubmit && <SubmitWorkModal onClose={() => setShowSubmit(false)} />}
    </div>
  );
}
