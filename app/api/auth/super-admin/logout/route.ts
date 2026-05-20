import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ message: "Session terminated" });
  response.cookies.set("sa-session", "", { maxAge: 0, path: "/" });
  return response;
}
