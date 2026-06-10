"use client";

import { useParams } from "next/navigation";
import JobForm from "../../../components/JobForm";

export default function EditJobPage() {
  const params = useParams();
  const jobId = params.jobId as string;
  return <JobForm mode="edit" jobId={jobId} />;
}
