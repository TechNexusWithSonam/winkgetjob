import type { Metadata } from "next";
import HowItWorksClient from "./HowItWorksClient";

export const metadata: Metadata = {
  title: "How It Works | WinkGetJob",
  description:
    "See exactly how hiring and freelancing works on WinkGetJob — step-by-step flows for employers posting jobs and freelancers finding work.",
};

export default function HowItWorksPage() {
  return <HowItWorksClient />;
}
