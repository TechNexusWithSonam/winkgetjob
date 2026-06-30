import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

export const MOCK_CONVERSATIONS = [
  { id: "conv-001", name: "Arjun Mehta", initials: "AM", avatarColor: "bg-gradient-to-br from-blue-500 to-indigo-600", role: "Full Stack Developer", jobTitle: "React Dashboard Development", lastMessage: "I will push the latest build by tonight.", lastTime: "2h ago", unread: 2, online: true },
  { id: "conv-002", name: "Priya Nair", initials: "PN", avatarColor: "bg-gradient-to-br from-pink-500 to-rose-600", role: "UI/UX & Frontend Developer", jobTitle: "Node.js API Integration", lastMessage: "The final review PR is ready for your check.", lastTime: "Yesterday", unread: 1, online: false },
  { id: "conv-003", name: "Karan Verma", initials: "KV", avatarColor: "bg-gradient-to-br from-emerald-500 to-teal-600", role: "React & Node.js Developer", jobTitle: "UI/UX Design System", lastMessage: "Great working with you! Feel free to reach out.", lastTime: "10 Jun", unread: 0, online: false },
];

export async function GET(req: NextRequest) {
  const backendRes = await proxyEmployer(req, "/api/employer/messages");
  if (backendRes.status === 200) return backendRes;
  return NextResponse.json({ data: MOCK_CONVERSATIONS });
}

export async function POST(req: NextRequest) {
  return proxyEmployer(req, "/api/employer/messages");
}
