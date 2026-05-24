import { NextRequest, NextResponse } from "next/server";
import { userProfile } from "@/lib/user/data";

export async function GET() {
  return NextResponse.json(userProfile);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  Object.assign(userProfile, body);
  return NextResponse.json(userProfile);
}
