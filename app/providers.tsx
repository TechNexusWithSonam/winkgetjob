"use client";

import type { ReactNode } from "react";
import { WorkTrackingProvider } from "@/lib/workTracking/WorkTrackingProvider";
import { EmployerShortlistProvider } from "@/lib/hooks/useEmployerShortlist";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <WorkTrackingProvider>
      <EmployerShortlistProvider>{children}</EmployerShortlistProvider>
    </WorkTrackingProvider>
  );
}
