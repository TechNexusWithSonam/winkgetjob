import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    stats: { activeJobs: 0, totalEarnings: 0, pendingProposals: 0, completedJobs: 0 },
    activeJobs: [],
    recentProposals: [],
    earningsChart: [],
    navBadges: { myJobs: 0, proposals: 0, reviews: 0, workTracking: 0, messages: 0 },
  });
}
