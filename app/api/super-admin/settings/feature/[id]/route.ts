import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { mockSettings } from "@/lib/mock-settings";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const res = await proxySA(
    new NextRequest(req.url, { method: "PATCH", headers: req.headers, body: req.body }),
    `/api/super-admin/settings/feature/${id}`,
  );
  if (res.status === 200) return res;

  const body = await req.json().catch(() => ({})) as { enabled?: boolean };
  const feat = mockSettings.features.find((f) => f.id === id);
  if (!feat) return NextResponse.json({ error: "Feature not found" }, { status: 404 });

  feat.enabled = body.enabled ?? !feat.enabled;
  return NextResponse.json({ success: true, feature: feat });
}
