import { NextResponse } from "next/server";
import { userSettings } from "@/lib/user/data";

export async function GET() {
  return NextResponse.json(userSettings);
}
