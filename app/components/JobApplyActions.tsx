"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ApplyModal, { type ApplyJobInfo } from "./ApplyModal";
import { checkSeekerCanApply } from "@/lib/seekerSkills";

interface JobApplyActionsProps {
  job: ApplyJobInfo;
  isSeeker: boolean;
  hasApplied?: boolean;
  onApplied?: (jobId: string) => void;
  size?: "sm" | "md";
  layout?: "inline" | "stacked";
  hideViewLink?: boolean;
}

export default function JobApplyActions({
  job,
  isSeeker,
  hasApplied = false,
  onApplied,
  size = "sm",
  layout = "inline",
  hideViewLink = false,
}: JobApplyActionsProps) {
  const router = useRouter();
  const [showApply, setShowApply] = useState(false);
  const [applyError, setApplyError] = useState<string | null>(null);

  const btnClass =
    size === "sm"
      ? "text-xs font-semibold px-4 py-2 rounded-xl transition-colors"
      : "text-sm font-bold px-5 py-2.5 rounded-xl transition-all";

  async function openApply(e: React.MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    setApplyError(null);
    try {
      const meRes = await fetch("/api/v1/auth/me", { credentials: "include", cache: "no-store" });
      const data = meRes.ok ? await meRes.json() : null;
      if (!(data?.success && data.user?.role === "seeker")) {
        router.push(`/login?redirect=/jobs/${job.id}`);
        return;
      }
      const skillsCheck = await checkSeekerCanApply();
      if (!skillsCheck.ok) {
        setApplyError(skillsCheck.message);
        setShowApply(true);
        return;
      }
      setShowApply(true);
    } catch {
      router.push(`/login?redirect=/jobs/${job.id}`);
    }
  }

  if (!isSeeker) {
    if (hideViewLink) return null;
    return (
      <Link href={`/jobs/${job.id}`} className={`${btnClass} border border-gray-200 text-gray-700 hover:bg-gray-50`}>
        View Details
      </Link>
    );
  }

  const wrapClass = layout === "stacked" ? "flex flex-col gap-2 w-full" : "flex items-center gap-2";

  return (
    <>
      <div className={wrapClass} onClick={(e) => e.stopPropagation()}>
        {hasApplied ? (
          <button
            type="button"
            disabled
            aria-disabled
            className={`${btnClass} bg-gray-100 text-gray-500 border border-gray-200 cursor-default`}
          >
            Applied
          </button>
        ) : (
          <button type="button" onClick={openApply} className={`${btnClass} bg-green-600 hover:bg-green-700 text-white`}>
            Apply
          </button>
        )}
        {!hideViewLink && (
          <Link href={`/jobs/${job.id}`} className={`${btnClass} border border-gray-200 text-gray-700 hover:bg-gray-50 text-center`}>
            View Details
          </Link>
        )}
      </div>
      {applyError && !showApply && (
        <p className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">{applyError}</p>
      )}
      {showApply && (
        <ApplyModal
          job={job}
          onClose={() => { setShowApply(false); setApplyError(null); }}
          onSuccess={() => onApplied?.(job.id)}
        />
      )}
    </>
  );
}
