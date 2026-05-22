import { NextRequest, NextResponse } from "next/server";
import { BLOG_POSTS } from "@/app/lib/data";

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const category = p.get("category") || "All";
  const featured = p.get("featured");
  const search = p.get("search") || "";

  let posts = [...BLOG_POSTS];

  if (category && category !== "All") {
    posts = posts.filter((post) => post.category === category);
  }
  if (featured === "true") {
    posts = posts.filter((post) => post.featured);
  }
  if (search) {
    const q = search.toLowerCase();
    posts = posts.filter(
      (post) =>
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
    );
  }

  const allCategories = [
    { name: "All", slug: "all", count: BLOG_POSTS.length },
    ...Array.from(new Set(BLOG_POSTS.map((p) => p.category))).map((name) => ({
      name,
      slug: name.toLowerCase().replace(/ /g, "-"),
      count: BLOG_POSTS.filter((p) => p.category === name).length,
    })),
  ];

  return NextResponse.json({ success: true, data: posts, categories: allCategories });
}
