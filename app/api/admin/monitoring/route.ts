import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    services: [],
    operationalCount: 0,
    totalCount: 0,
    txnMetrics: [
      { label: "Transactions Today", value: "₹0", sub: "0 transactions" },
      { label: "Avg Transaction", value: "₹0", sub: "across all contracts" },
      { label: "Failed Payments", value: "0", sub: "0% failure rate" },
      { label: "Flagged Today", value: "0", sub: "pending review" },
    ],
    userEvents: [],
    jobCategories: [],
    registrationTrend: [],
  });
}
