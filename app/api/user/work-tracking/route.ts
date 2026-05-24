import { NextResponse } from "next/server";
import { trackedJobs, workNotifications } from "@/lib/user/data";

export async function GET() {
  const active = trackedJobs.filter((j) => !j.isOverdue && j.status !== "Completed");
  const overdue = trackedJobs.filter((j) => j.isOverdue);
  const totalHours = trackedJobs.reduce((s, j) => s + j.hoursLogged, 0);
  const avgProgress = trackedJobs.length > 0 ? Math.round(trackedJobs.reduce((s, j) => s + j.progress, 0) / trackedJobs.length) : 0;

  return NextResponse.json({
    stats: {
      activeJobs: active.length,
      overdueJobs: overdue.length,
      totalHoursLogged: totalHours,
      avgProgress,
    },
    jobs: trackedJobs.map((j) => {
      const currentMilestone = j.milestones.find((m) => m.current);
      return {
        id: j.id,
        title: j.title,
        clientName: j.clientName,
        clientInitials: j.clientInitials,
        clientColor: j.clientColor,
        deadline: j.deadline,
        progressPercent: j.progress,
        isOverdue: j.isOverdue,
        budgetType: j.budgetType,
        budget: j.budget,
        hoursLogged: j.hoursLogged,
        hoursTotal: j.hoursTotal,
        daysLeft: j.daysLeft,
        status: j.status,
        category: j.category,
        urgency: j.urgency,
        milestones: j.milestones,
        currentMilestone: currentMilestone
          ? { id: currentMilestone.id, title: currentMilestone.title, dueDate: currentMilestone.due }
          : null,
      };
    }),
    notifications: workNotifications,
  });
}
