import { NextRequest, NextResponse } from "next/server";
import { proxyUser } from "@/lib/proxy";

type Ctx = { params: Promise<{ id: string }> };

const MOCK_DETAIL: Record<string, object> = {
  "app-001": {
    id: "app-001",
    status: "pending",
    jobTitle: "React Developer for SaaS Dashboard",
    jobId: "job-101",
    jobDescription: "We are looking for an experienced React developer to build a modern SaaS analytics dashboard. The project involves creating interactive charts, real-time data tables, and a responsive UI following our design system. You will work closely with our product team to deliver a high-quality product.",
    jobBudget: "₹80,000 – ₹1,20,000",
    budgetType: "Fixed",
    jobSkills: ["React", "TypeScript", "Tailwind CSS", "REST APIs", "Chart.js"],
    jobLocation: "Remote",
    jobPostedOn: "12 Jun 2026",
    deadline: "30 Jun 2026",
    client: {
      name: "TechVision Pvt. Ltd.",
      initials: "TV",
      color: "bg-gradient-to-br from-blue-500 to-indigo-600",
      rating: 4.8,
      totalHires: 23,
      memberSince: "Jan 2022",
      location: "Bangalore, India",
    },
    bidAmount: "₹95,000",
    availability: "Full-time",
    coverLetter: "Dear Hiring Manager,\n\nI am excited to apply for the React Developer position. With over 5 years of experience building scalable React applications, I am confident I can deliver an outstanding SaaS dashboard for your product.\n\nI have worked on similar analytics dashboards at my previous role at Infosys, where I built real-time data visualisation tools using React, TypeScript, and Chart.js. I am familiar with your tech stack and can start immediately.\n\nMy approach would be to:\n1. Set up the project architecture with best practices\n2. Build reusable components for charts and tables\n3. Integrate REST APIs for live data\n4. Ensure mobile responsiveness throughout\n\nI look forward to discussing this opportunity further.\n\nBest regards,\nRahul Sharma",
    submittedOn: "13 Jun 2026",
    competingBids: 14,
    timeline: [
      { label: "Application Submitted", date: "13 Jun 2026, 10:42 AM", done: true },
      { label: "Under Review", date: "14 Jun 2026, 9:00 AM", done: true },
      { label: "Client Viewing", date: "15 Jun 2026", done: false },
      { label: "Decision Expected", date: "20 Jun 2026", done: false },
    ],
  },
  "app-002": {
    id: "app-002",
    status: "accepted",
    jobTitle: "Node.js Backend Engineer",
    jobId: "job-102",
    jobDescription: "Join our team to build high-performance backend services for our fintech platform. You will design RESTful APIs, manage PostgreSQL databases, and integrate third-party payment gateways. The role requires deep knowledge of Node.js, Express, and cloud deployments.",
    jobBudget: "₹1,50,000 – ₹2,00,000",
    budgetType: "Monthly",
    jobSkills: ["Node.js", "Express", "PostgreSQL", "AWS", "Docker"],
    jobLocation: "Remote / Hybrid (Pune)",
    jobPostedOn: "05 Jun 2026",
    deadline: "25 Jun 2026",
    client: {
      name: "FinEdge Technologies",
      initials: "FE",
      color: "bg-gradient-to-br from-emerald-500 to-teal-600",
      rating: 4.9,
      totalHires: 41,
      memberSince: "Mar 2020",
      location: "Pune, India",
    },
    bidAmount: "₹1,80,000/mo",
    availability: "Full-time",
    coverLetter: "Dear Team,\n\nI am writing to apply for the Node.js Backend Engineer role. I have 6 years of backend development experience, primarily with Node.js, Express, and PostgreSQL.\n\nAt my current role, I built a payment reconciliation system handling 50,000+ daily transactions with 99.99% uptime. I have extensive experience with AWS (EC2, RDS, Lambda) and Docker containerisation.\n\nI am particularly excited about the fintech space and believe my experience aligns perfectly with your requirements. I can bring proven patterns for high-availability systems to your platform.\n\nLooking forward to working with your team!\n\nBest,\nRahul Sharma",
    submittedOn: "06 Jun 2026",
    competingBids: 8,
    acceptedMessage: "Congratulations! Your application has been shortlisted. The client has sent you a message — please check your inbox to schedule an interview.",
    timeline: [
      { label: "Application Submitted", date: "06 Jun 2026, 2:15 PM", done: true },
      { label: "Under Review", date: "08 Jun 2026", done: true },
      { label: "Application Accepted", date: "11 Jun 2026, 11:30 AM", done: true },
      { label: "Interview Scheduled", date: "18 Jun 2026, 3:00 PM", done: false },
    ],
  },
  "app-003": {
    id: "app-003",
    status: "rejected",
    jobTitle: "UI/UX Designer for Mobile App",
    jobId: "job-103",
    jobDescription: "We need a talented UI/UX designer to redesign our mobile app (iOS & Android). Deliverables include user research, wireframes, high-fidelity mockups, and a design system. Experience with Figma and mobile design patterns is essential.",
    jobBudget: "₹60,000 – ₹90,000",
    budgetType: "Fixed",
    jobSkills: ["Figma", "UI Design", "UX Research", "Prototyping", "Design Systems"],
    jobLocation: "Remote",
    jobPostedOn: "01 Jun 2026",
    deadline: "15 Jun 2026",
    client: {
      name: "AppNova Solutions",
      initials: "AN",
      color: "bg-gradient-to-br from-violet-500 to-purple-600",
      rating: 4.5,
      totalHires: 12,
      memberSince: "Sep 2023",
      location: "Mumbai, India",
    },
    bidAmount: "₹75,000",
    availability: "Part-time",
    coverLetter: "Hello,\n\nI would love to take on the UI/UX design challenge for your mobile app. I have redesigned 15+ mobile apps across e-commerce, fintech, and healthcare sectors.\n\nMy process starts with thorough user research and competitive analysis, followed by wireframes for feedback, and then polished high-fidelity designs in Figma with a well-documented design system.\n\nI am confident I can deliver work that significantly improves user engagement and retention for your app.\n\nThank you for considering my application.\n\nWarm regards,\nRahul Sharma",
    submittedOn: "02 Jun 2026",
    competingBids: 31,
    rejectionReason: "The client selected a candidate with more experience in healthcare app design specifically. Thank you for applying.",
    timeline: [
      { label: "Application Submitted", date: "02 Jun 2026, 8:00 AM", done: true },
      { label: "Under Review", date: "04 Jun 2026", done: true },
      { label: "Not Selected", date: "10 Jun 2026", done: true },
    ],
  },
};

export async function GET(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const backendRes = await proxyUser(req, `/api/user/applications/${id}`);
  if (backendRes.status === 200) return backendRes;

  const detail = MOCK_DETAIL[id] ?? MOCK_DETAIL["app-001"];
  return NextResponse.json({ success: true, data: { ...detail, id } });
}
