import { NextRequest } from "next/server";
import { BLOG_POSTS, BlogPost } from "@/app/lib/data";
import { addAuditEntry } from "@/lib/super-admin/data";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_: Request, { params }: Ctx) {
  const { id } = await params;
  const post = BLOG_POSTS.find((p) => p.id === Number(id));
  if (!post) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Blog post not found", status: 404 } }, { status: 404 });
  }
  return Response.json({ success: true, data: post });
}

export async function PUT(req: NextRequest, { params }: Ctx) {
  const { id } = await params;
  const idx = BLOG_POSTS.findIndex((p) => p.id === Number(id));
  if (idx === -1) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Blog post not found", status: 404 } }, { status: 404 });
  }

  const body = await req.json() as Partial<Omit<BlogPost, "id">>;

  if (body.featured === true) {
    BLOG_POSTS.forEach((p, i) => { if (i !== idx) p.featured = false; });
  }

  Object.assign(BLOG_POSTS[idx], body);

  addAuditEntry({
    timestamp: new Date().toISOString(),
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Updated blog post", target: BLOG_POSTS[idx].title,
    category: "Settings", severity: "Info", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ success: true, data: BLOG_POSTS[idx] });
}

export async function DELETE(_: Request, { params }: Ctx) {
  const { id } = await params;
  const idx = BLOG_POSTS.findIndex((p) => p.id === Number(id));
  if (idx === -1) {
    return Response.json({ error: { code: "NOT_FOUND", message: "Blog post not found", status: 404 } }, { status: 404 });
  }

  const [removed] = BLOG_POSTS.splice(idx, 1);

  addAuditEntry({
    timestamp: new Date().toISOString(),
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Deleted blog post", target: removed.title,
    category: "Settings", severity: "Warning", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ success: true, data: removed });
}
