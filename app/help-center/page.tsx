import type { Metadata } from "next";
import HelpCenterClient from "./HelpCenterClient";

export const metadata: Metadata = {
  title: "Help Center / FAQ | WinkGetJob",
  description:
    "Find answers on getting started, hiring, freelancing, jobs, your account, payments, and safety — or reach our support team directly.",
};

export default function HelpCenterPage() {
  return <HelpCenterClient />;
}
