import type { Metadata } from "next";
import ReportClient from "./ReportClient";

export const metadata: Metadata = {
  title: "Report a Job or User | WinkGetJob",
  description:
    "Report a suspicious job posting or user on WinkGetJob — our Trust & Safety team reviews every report.",
};

export default function ReportPage() {
  return <ReportClient />;
}
