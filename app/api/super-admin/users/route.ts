import { NextRequest } from "next/server";
import { proxySA } from "@/lib/proxy";

export async function GET(req: NextRequest) {
  return proxySA(req, "/api/super-admin/users");
}

export async function DELETE(req: NextRequest) {
  return proxySA(req, "/api/super-admin/users", "DELETE");
}
