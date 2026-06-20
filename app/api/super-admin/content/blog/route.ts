import { NextRequest, NextResponse } from "next/server";
import { proxySA } from "@/lib/proxy";
import { getBlogPosts, getBlogCategories, addBlogPost, MockBlogPost } from "@/lib/mock-content";

export async function GET(req: NextRequest) {
  const res = await proxySA(req, "/api/super-admin/content/blog");
  if (res.status === 200) return res;
  const category = new URL(req.url).searchParams.get("category") ?? undefined;
  return NextResponse.json({ data: getBlogPosts(category), categories: getBlogCategories() });
}

export async function POST(req: NextRequest) {
  const res = await proxySA(req, "/api/super-admin/content/blog");
  if (res.status === 200 || res.status === 201) return res;
  const body = await req.json().catch(() => ({})) as Partial<MockBlogPost>;
  if (!body.category?.trim() || !body.title?.trim() || !body.excerpt?.trim() || !body.author?.trim()) {
    return NextResponse.json({ error: "category, title, excerpt, author are required" }, { status: 400 });
  }
  const post = addBlogPost({
    category: body.category, title: body.title, excerpt: body.excerpt,
    author: body.author, authorRole: body.authorRole ?? "",
    authorEmoji: body.authorEmoji ?? "✍️",
    authorImage: body.authorImage, coverImage: body.coverImage,
    date: body.date ?? new Date().toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }),
    readTime: body.readTime ?? "5 min read",
    featured: body.featured ?? false,
    tags: body.tags ?? [],
    bg: body.bg ?? "bg-gray-50", accent: body.accent ?? "text-gray-600",
    badge: body.badge ?? "bg-gray-100 text-gray-700",
  });
  return NextResponse.json({ data: post }, { status: 201 });
}
