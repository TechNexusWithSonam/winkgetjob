import { NextRequest } from "next/server";
import { proxyEmployer } from "@/lib/proxy";
export const PUT = (req: NextRequest, { params }: { params: Promise<{ deptId: string }> }) =>
  params.then((p) => proxyEmployer(req, `/api/employer/profile/me/hiring-departments/${p.deptId}`));
export const DELETE = (req: NextRequest, { params }: { params: Promise<{ deptId: string }> }) =>
  params.then((p) => proxyEmployer(req, `/api/employer/profile/me/hiring-departments/${p.deptId}`));
