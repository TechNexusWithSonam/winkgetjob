import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

const MOCK_CONTRACTS = [
  {
    id: "c-001",
    jobTitle: "React Dashboard Development",
    freelancer: { name: "Arjun Mehta", initials: "AM", color: "bg-gradient-to-br from-blue-500 to-indigo-600" },
    totalAmount: 75000,
    releasedAmount: 25000,
    milestone: "Milestone 2 of 3",
    startDate: "5 Jun 2026",
    dueDate: "30 Jun 2026",
    status: "Held",
    progress: 33,
    conversationId: "conv-001",
    milestones: [
      { label: "Milestone 1 — UI Wireframes", amount: 25000, status: "Paid" },
      { label: "Milestone 2 — Frontend Build", amount: 30000, status: "Pending" },
      { label: "Milestone 3 — Final Delivery", amount: 20000, status: "Upcoming" },
    ],
    terms: "Fixed-price project. Each milestone released upon employer review and approval. 7-day revision window per milestone. Ownership transfers upon final payment.",
  },
  {
    id: "c-002",
    jobTitle: "Node.js API Integration",
    freelancer: { name: "Priya Nair", initials: "PN", color: "bg-gradient-to-br from-pink-500 to-rose-600" },
    totalAmount: 45000,
    releasedAmount: 40000,
    milestone: "Final Review",
    startDate: "1 Jun 2026",
    dueDate: "25 Jun 2026",
    status: "Pending Release",
    progress: 89,
    conversationId: "conv-002",
    milestones: [
      { label: "Phase 1 — API Design & Setup", amount: 20000, status: "Paid" },
      { label: "Phase 2 — Integration & Testing", amount: 20000, status: "Paid" },
      { label: "Phase 3 — Final Review", amount: 5000, status: "Pending" },
    ],
    terms: "Hourly-rate contract billed in monthly milestones. Final milestone held pending 3-day UAT sign-off. All code delivered via private GitHub repository.",
  },
  {
    id: "c-003",
    jobTitle: "UI/UX Design System",
    freelancer: { name: "Karan Verma", initials: "KV", color: "bg-gradient-to-br from-emerald-500 to-teal-600" },
    totalAmount: 30000,
    releasedAmount: 30000,
    milestone: "Completed",
    startDate: "20 May 2026",
    dueDate: "10 Jun 2026",
    status: "Released",
    progress: 100,
    conversationId: "conv-003",
    milestones: [
      { label: "Design Tokens & Guidelines", amount: 10000, status: "Paid" },
      { label: "Component Library (Figma)", amount: 12000, status: "Paid" },
      { label: "Handoff & Documentation", amount: 8000, status: "Paid" },
    ],
    terms: "Fixed-price design contract. All Figma source files and assets included. Unlimited revisions during the project; post-delivery changes billed separately.",
  },
];

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/payments");
  if (backendRes.status === 200) return backendRes;

  const totalEscrow = MOCK_CONTRACTS.filter((c) => c.status === "Held" || c.status === "Pending Release")
    .reduce((sum, c) => sum + (c.totalAmount - c.releasedAmount), 0);
  const pendingRelease = MOCK_CONTRACTS.filter((c) => c.status === "Pending Release")
    .reduce((sum, c) => sum + (c.totalAmount - c.releasedAmount), 0);
  const heldCount = MOCK_CONTRACTS.filter((c) => c.status === "Held").length;

  return NextResponse.json({
    data: {
      contracts: MOCK_CONTRACTS,
      summary: { totalEscrow, pendingRelease, heldCount },
    },
  });
}
