import { NextResponse } from "next/server";

export async function POST() {
  const res = NextResponse.json({ success: true });
  const clear = { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" as const, maxAge: 0, path: "/" };
  res.cookies.set("user-token", "", clear);
  res.cookies.set("employer-token", "", clear);
  res.cookies.set("employer-refresh-token", "", clear);
  res.cookies.set("user-refresh-token", "", clear);
  res.cookies.set("user-session", "", clear);
  res.cookies.set("user-profile", "", clear);
  return res;
}
