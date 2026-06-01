import { NextRequest } from "next/server";
import { proxySA } from "@/lib/proxy";
export const GET    = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxySA(req, `/api/super-admin/content/categories/${p.id}`));
export const PUT    = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxySA(req, `/api/super-admin/content/categories/${p.id}`));
export const DELETE = (req: NextRequest, { params }: { params: Promise<{ id: string }> }) =>
  params.then(p => proxySA(req, `/api/super-admin/content/categories/${p.id}`));
