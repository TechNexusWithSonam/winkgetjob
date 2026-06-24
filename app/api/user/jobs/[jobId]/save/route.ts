import { NextRequest } from "next/server";
import { proxyUser } from "@/lib/proxy";

export const POST = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then(({ jobId }) => proxyUser(req, `/api/user/jobs/${jobId}/save`));

export const DELETE = (req: NextRequest, { params }: { params: Promise<{ jobId: string }> }) =>
  params.then(({ jobId }) => proxyUser(req, `/api/user/jobs/${jobId}/save`, "DELETE"));
