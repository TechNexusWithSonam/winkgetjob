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
    dueDate: "30 Jun 2026",
    status: "Held",
    progress: 33,
  },
  {
    id: "c-002",
    jobTitle: "Node.js API Integration",
    freelancer: { name: "Priya Nair", initials: "PN", color: "bg-gradient-to-br from-pink-500 to-rose-600" },
    totalAmount: 45000,
    releasedAmount: 40000,
    milestone: "Final Review",
    dueDate: "25 Jun 2026",
    status: "Pending Release",
    progress: 89,
  },
  {
    id: "c-003",
    jobTitle: "UI/UX Design System",
    freelancer: { name: "Karan Verma", initials: "KV", color: "bg-gradient-to-br from-emerald-500 to-teal-600" },
    totalAmount: 30000,
    releasedAmount: 30000,
    milestone: "Completed",
    dueDate: "10 Jun 2026",
    status: "Released",
    progress: 100,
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
