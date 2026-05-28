import { NextRequest } from "next/server";
import { BLOG_POSTS } from "@/app/lib/data";
import { addAuditEntry, nextBlogId } from "@/lib/super-admin/data";

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const category = p.get("category");
  const featured = p.get("featured");
  const search = p.get("search") || "";
  const page = Math.max(1, Number(p.get("page") ?? 1));
  const limit = Math.max(1, Number(p.get("limit") ?? 20));

  let posts = [...BLOG_POSTS];
  if (category && category !== "All") posts = posts.filter((post) => post.category === category);
  if (featured === "true") posts = posts.filter((post) => post.featured);
  if (search) {
    const q = search.toLowerCase();
    posts = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  const total = posts.length;
  const paged = posts.slice((page - 1) * limit, page * limit);

  const categories = [
    { name: "All", count: BLOG_POSTS.length },
    ...Array.from(new Set(BLOG_POSTS.map((p) => p.category))).map((name) => ({
      name,
      count: BLOG_POSTS.filter((p) => p.category === name).length,
    })),
  ];

  return Response.json({ success: true, data: paged, total, page, limit, categories });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { category, title, excerpt, author, authorRole, authorEmoji, date, readTime, featured, tags, bg, accent, badge } = body as {
    category: string; title: string; excerpt: string;
    author: string; authorRole: string; authorEmoji: string;
    date: string; readTime: string; featured?: boolean;
    tags?: string[]; bg?: string; accent?: string; badge?: string;
  };

  if (!category?.trim() || !title?.trim() || !excerpt?.trim() || !author?.trim()) {
    return Response.json({ error: { code: "VALIDATION_ERROR", message: "category, title, excerpt, and author are required", status: 400 } }, { status: 400 });
  }

  const fresh = {
    id: nextBlogId(),
    category: category.trim(),
    title: title.trim(),
    excerpt: excerpt.trim(),
    author: author.trim(),
    authorRole: authorRole?.trim() || "",
    authorEmoji: authorEmoji?.trim() || "✍️",
    date: date?.trim() || new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    readTime: readTime?.trim() || "5 min read",
    featured: featured ?? false,
    tags: tags ?? [],
    bg: bg?.trim() || "bg-gray-50",
    accent: accent?.trim() || "text-gray-600",
    badge: badge?.trim() || "bg-gray-100 text-gray-700",
  };

  if (fresh.featured) {
    BLOG_POSTS.forEach((p) => { p.featured = false; });
  }
  BLOG_POSTS.unshift(fresh);

  addAuditEntry({
    timestamp: new Date().toISOString(),
    actor_name: "Super Admin", actor_role: "Super Admin", actor_id: "ADM-001",
    action: "Published blog post", target: title.trim(),
    category: "Settings", severity: "Info", ip_address: "192.168.1.1", detail: null,
  });

  return Response.json({ success: true, data: fresh }, { status: 201 });
}
