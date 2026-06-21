import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export const POST = (req: NextRequest, { params }: { params: Promise<{ freelancerId: string }> }) =>
  params.then(({ freelancerId }) => proxyEmployer(req, `/api/employer/shortlist/${freelancerId}`, "POST"));

export const DELETE = (req: NextRequest, { params }: { params: Promise<{ freelancerId: string }> }) =>
  params.then(({ freelancerId }) => proxyEmployer(req, `/api/employer/shortlist/${freelancerId}`, "DELETE"));
