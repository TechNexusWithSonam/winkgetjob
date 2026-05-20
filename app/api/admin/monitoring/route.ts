import { systemServices, userEvents, jobCategories, registrationTrend } from "@/lib/admin/data";

export async function GET() {
  const operationalCount = systemServices.filter((s) => s.status === "operational").length;

  const txnMetrics = [
    { label: "Transactions Today", value: "₹22.4L", sub: "47 transactions" },
    { label: "Avg Transaction", value: "₹47,660", sub: "across all contracts" },
    { label: "Failed Payments", value: "3", sub: "0.9% failure rate" },
    { label: "Flagged Today", value: "2", sub: "pending review" },
  ];

  return Response.json({
    services: systemServices,
    operationalCount,
    totalCount: systemServices.length,
    txnMetrics,
    userEvents,
    jobCategories,
    registrationTrend,
  });
}
