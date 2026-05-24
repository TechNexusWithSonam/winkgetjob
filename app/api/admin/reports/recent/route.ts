export function GET() {
  const items = [
    {
      report_id: "dispute_summary",
      label: "Dispute Summary",
      generated_by_name: "Karan Kapoor",
      generated_by_role: "Moderator",
      generated_at: "2026-05-19T10:00:00Z",
      display_date: "19 May 2026",
    },
    {
      report_id: "transaction_overview",
      label: "Transaction Overview",
      generated_by_name: "Rohan Verma",
      generated_by_role: "Finance",
      generated_at: "2026-05-18T14:30:00Z",
      display_date: "18 May 2026",
    },
    {
      report_id: "user_growth",
      label: "User Growth",
      generated_by_name: "Priya Mehta",
      generated_by_role: "Admin",
      generated_at: "2026-05-17T09:15:00Z",
      display_date: "17 May 2026",
    },
  ];

  return Response.json({ items });
}
