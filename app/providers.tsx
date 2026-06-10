"use client";

import type { ReactNode } from "react";
import { WorkTrackingProvider } from "@/lib/workTracking/WorkTrackingProvider";

export default function Providers({ children }: { children: ReactNode }) {
  return <WorkTrackingProvider>{children}</WorkTrackingProvider>;
}
