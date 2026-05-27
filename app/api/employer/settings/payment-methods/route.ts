import { NextRequest } from "next/server";
import { paymentMethods } from "@/lib/employer/data";

export async function GET() {
  return Response.json(paymentMethods);
}

export async function POST(req: NextRequest) {
  const body = await req.json() as {
    type: "UPI" | "Card" | "NetBanking" | "Wallet";
    label: string;
    detail: string;
  };

  const { type, label, detail } = body;

  if (!type || !label?.trim() || !detail?.trim()) {
    return Response.json({ success: false, message: "type, label, and detail are required." }, { status: 400 });
  }

  const newMethod = {
    id: String(Date.now()),
    type,
    label,
    detail,
    isDefault: paymentMethods.length === 0,
  };

  paymentMethods.push(newMethod);
  return Response.json(paymentMethods, { status: 201 });
}

export async function PUT(req: NextRequest) {
  const { id } = await req.json() as { id: string };
  paymentMethods.forEach((m) => { m.isDefault = m.id === id; });
  return Response.json(paymentMethods);
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json() as { id: string };
  const idx = paymentMethods.findIndex((m) => m.id === id);
  if (idx === -1) return Response.json({ error: "Not found" }, { status: 404 });
  paymentMethods.splice(idx, 1);
  if (paymentMethods.length > 0 && !paymentMethods.some((m) => m.isDefault)) {
    paymentMethods[0].isDefault = true;
  }
  return Response.json(paymentMethods);
}
