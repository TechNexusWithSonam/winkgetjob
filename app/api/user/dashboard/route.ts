import { NextResponse } from "next/server";
import { userJobs, userProposals, pendingReviews, trackedJobs, userConversations, earningsChart, earningsSummary } from "@/lib/user/data";

export async function GET() {
  const activeJobs = userJobs.filter((j) => j.status === "active");
  const pendingProposals = userProposals.filter((p) => p.status === "pending");
  const completedJobs = userJobs.filter((j) => j.status === "completed");
  const overdueJobs = trackedJobs.filter((j) => j.isOverdue);
  const totalUnread = userConversations.reduce((s, c) => s + c.unread, 0);

  return NextResponse.json({
    stats: {
      activeJobs: activeJobs.length,
      totalEarnings: earningsSummary.totalEarned,
      pendingProposals: pendingProposals.length,
      completedJobs: completedJobs.length,
    },
    activeJobs: activeJobs.map((j) => ({
      id: j.id,
      title: j.title,
      clientName: j.clientName,
      category: j.category,
      budget: j.budget,
      budgetType: j.budgetType,
      deadline: j.deadline,
      progressPercent: j.progress,
      milestoneDone: j.milestoneDone,
      milestoneTotal: j.milestoneTotal,
      daysLeft: j.daysLeft,
    })),
    recentProposals: userProposals.slice(0, 3).map((p) => ({
      id: p.id,
      jobTitle: p.jobTitle,
      clientName: p.clientName,
      bidAmount: p.bidAmount,
      status: p.status,
      submittedAt: p.submittedOn,
    })),
    earningsChart: earningsChart.map((e) => ({ period: e.month, amount: e.amount })),
    navBadges: {
      myJobs: activeJobs.length,
      proposals: pendingProposals.length,
      reviews: pendingReviews.length,
      workTracking: overdueJobs.length,
      messages: totalUnread,
    },
  });
}
