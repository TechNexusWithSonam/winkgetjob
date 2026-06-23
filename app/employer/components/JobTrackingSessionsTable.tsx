"use client";

import { useCallback } from "react";
import TrackingSessionsTable from "@/app/components/TrackingSessionsTable";

interface JobTrackingSessionsTableProps {
  jobId: string;
  onSessionsChange?: () => void;
}

export type { TrackingSessionRow } from "@/app/components/TrackingSessionsTable";

export default function JobTrackingSessionsTable({ jobId, onSessionsChange }: JobTrackingSessionsTableProps) {
  const buildApiUrl = useCallback(
    (id: string, queryString: string) =>
      `/api/employer/jobs/${encodeURIComponent(id)}/tracking-sessions?${queryString}`,
    [],
  );

  return (
    <TrackingSessionsTable
      jobId={jobId}
      buildApiUrl={buildApiUrl}
      showFreelancerFilter
      showUserNameColumn
      allowApproveReject
      onSessionsChange={onSessionsChange}
    />
  );
}
