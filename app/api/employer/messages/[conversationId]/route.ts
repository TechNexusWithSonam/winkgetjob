import { NextRequest, NextResponse } from "next/server";
import { proxyEmployer } from "@/lib/proxy";

const MOCK_MESSAGES: Record<string, object[]> = {
  "conv-001": [
    { id: "m1", text: "Hi! I have reviewed the requirements. I can start immediately.", time: "19 Jun, 10:02 AM", fromMe: false },
    { id: "m2", text: "Great, please share your portfolio links and we can finalise the contract.", time: "19 Jun, 10:15 AM", fromMe: true },
    { id: "m3", text: "Sure, sending over my GitHub and live project links now.", time: "19 Jun, 10:18 AM", fromMe: false },
    { id: "m4", text: "Milestone 1 is complete. I have pushed the code to the staging branch.", time: "22 Jun, 3:45 PM", fromMe: false },
    { id: "m5", text: "Looks good! I will review it today and release the milestone payment.", time: "22 Jun, 4:10 PM", fromMe: true },
    { id: "m6", text: "I will push the latest build by tonight.", time: "23 Jun, 11:00 AM", fromMe: false },
  ],
  "conv-002": [
    { id: "m1", text: "Hello! Just wanted to confirm the scope for the final milestone.", time: "20 Jun, 9:00 AM", fromMe: false },
    { id: "m2", text: "The final milestone covers API testing and documentation.", time: "20 Jun, 9:30 AM", fromMe: true },
    { id: "m3", text: "Understood. I will have it done by Friday.", time: "20 Jun, 9:35 AM", fromMe: false },
    { id: "m4", text: "The final review PR is ready for your check.", time: "22 Jun, 5:00 PM", fromMe: false },
  ],
  "conv-003": [
    { id: "m1", text: "The design system is now fully documented and all components are Figma-ready.", time: "10 Jun, 2:00 PM", fromMe: false },
    { id: "m2", text: "Excellent work! Payment has been released. Pleasure working with you.", time: "10 Jun, 3:00 PM", fromMe: true },
    { id: "m3", text: "Great working with you! Feel free to reach out.", time: "10 Jun, 3:05 PM", fromMe: false },
  ],
};

type Ctx = { params: Promise<{ conversationId: string }> };

export async function GET(req: NextRequest, { params }: Ctx) {
  const { conversationId } = await params;
  const backendRes = await proxyEmployer(req, `/api/employer/messages/${conversationId}`);
  if (backendRes.status === 200) return backendRes;
  const messages = MOCK_MESSAGES[conversationId] ?? [];
  return NextResponse.json({ messages });
}

export async function POST(req: NextRequest, { params }: Ctx) {
  const { conversationId } = await params;
  const backendRes = await proxyEmployer(req, `/api/employer/messages/${conversationId}`);
  if (backendRes.status === 200 || backendRes.status === 201) return backendRes;
  const body = await req.json().catch(() => ({}));
  return NextResponse.json({ success: true, message: { id: `m-${Date.now()}`, text: body.text ?? "", time: "Just now", fromMe: true } });
}

export async function PATCH(req: NextRequest, { params }: Ctx) {
  const { conversationId } = await params;
  return proxyEmployer(req, `/api/employer/messages/${conversationId}/read`);
}
