"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import AnimatedCounter from "../components/AnimatedCounter";
import ListPagination from "../components/ListPagination";

interface BlogPost {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  authorEmoji: string;
  authorImage?: string;
  coverImage?: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
  bg: string;
  accent: string;
  badge: string;
}

interface CategoryMeta {
  name: string;
  slug: string;
  count: number;
}

const PAGE_SIZE = 6;

// Curated royalty-free Unsplash imagery, used whenever a post has no cover image of its own.
const CATEGORY_IMAGES: Record<string, string[]> = {
  "Freelancing Tips": [
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80",
  ],
  "Hiring Guides": [
    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=900&q=80",
  ],
  "Success Stories": [
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80",
  ],
  "Product Updates": [
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=80",
  ],
  "Industry Insights": [
    "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
  ],
  default: [
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80",
  ],
};

const NEWSLETTER_IMAGE =
  "https://images.unsplash.com/photo-1487611459768-bd414656ea10?auto=format&fit=crop&w=1000&q=80";

function coverImageFor(post: BlogPost): string {
  if (post.coverImage) return post.coverImage;
  const pool = CATEGORY_IMAGES[post.category] ?? CATEGORY_IMAGES.default;
  return pool[post.id % pool.length];
}

function matchesSearch(post: BlogPost, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  return (
    post.title.toLowerCase().includes(q) ||
    post.excerpt.toLowerCase().includes(q) ||
    post.author.toLowerCase().includes(q) ||
    post.category.toLowerCase().includes(q) ||
    post.tags?.some((t) => t.toLowerCase().includes(q))
  );
}

function parsedDate(post: BlogPost): number {
  const t = Date.parse(post.date);
  return Number.isNaN(t) ? 0 : t;
}

function AuthorBadge({ post, size = "sm" }: { post: BlogPost; size?: "sm" | "md" }) {
  const dim = size === "md" ? "w-9 h-9 text-lg" : "w-7 h-7 text-base";
  return post.authorImage ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={post.authorImage} alt={post.author} className={`${dim} rounded-full object-cover shadow-sm shrink-0`} />
  ) : (
    <div className={`${dim} rounded-full bg-green-50 flex items-center justify-center shrink-0`}>{post.authorEmoji}</div>
  );
}

function PostCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <article
      className="group bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fade-in-up flex flex-col"
      style={{ animationDelay: `${Math.min(index, 6) * 60}ms` }}
    >
      <div className="relative h-48 w-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={coverImageFor(post)}
          alt={post.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <span className={`absolute top-3 left-3 inline-block text-xs font-semibold px-2.5 py-1 rounded-full shadow-sm ${post.badge}`}>
          {post.category}
        </span>
      </div>
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-bold text-gray-900 text-base leading-snug mb-2 line-clamp-2 group-hover:text-green-600 transition-colors">
          {post.title}
        </h3>
        <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {post.tags.slice(0, 3).map((tag) => (
              <span key={tag} className="text-[11px] font-medium text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-full">
                #{tag}
              </span>
            ))}
          </div>
        )}
        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-2 min-w-0">
            <AuthorBadge post={post} />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-700 truncate">{post.author}</p>
              <p className="text-xs text-gray-400">{post.date}</p>
            </div>
          </div>
          <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-lg shrink-0 flex items-center gap-1">
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {post.readTime}
          </span>
        </div>
      </div>
    </article>
  );
}

function CardSkeleton() {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm animate-pulse">
      <div className="h-48 bg-gray-100" />
      <div className="p-5 space-y-3">
        <div className="h-4 bg-gray-100 rounded w-20" />
        <div className="h-5 bg-gray-100 rounded w-full" />
        <div className="h-4 bg-gray-100 rounded w-3/4" />
        <div className="h-4 bg-gray-100 rounded w-1/2" />
        <div className="h-8 bg-gray-100 rounded w-full mt-4" />
      </div>
    </div>
  );
}

export default function BlogPageClient() {
  const [allPosts, setAllPosts] = useState<BlogPost[]>([]);
  const [categoryMeta, setCategoryMeta] = useState<CategoryMeta[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchInput, setSearchInput] = useState("");
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    fetch("/api/v1/blog/posts")
      .then((r) => r.json())
      .then((res) => {
        if (res.success) {
          setAllPosts(res.data);
          setCategoryMeta(res.categories);
        }
      })
      .finally(() => setLoading(false));
  }, []);

  function selectCategory(cat: string) {
    setActiveCategory(cat);
    setPage(1);
  }

  function toggleTag(tag: string) {
    setActiveTag((prev) => (prev === tag ? null : tag));
    setPage(1);
  }

  async function handleNewsletterSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterStatus("loading");
    try {
      const res = await fetch("/api/v1/blog/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await res.json();
      setNewsletterStatus(data.success ? "success" : "error");
    } catch {
      setNewsletterStatus("error");
    }
  }

  const categories = useMemo(() => {
    const names = categoryMeta.map((c) => c.name);
    return names.includes("All") ? names : ["All", ...names];
  }, [categoryMeta]);

  const popularTags = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of allPosts) {
      for (const tag of post.tags ?? []) {
        counts.set(tag, (counts.get(tag) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 12)
      .map(([tag]) => tag);
  }, [allPosts]);

  const featured = useMemo(
    () => allPosts.find((p) => p.featured) ?? allPosts[0],
    [allPosts],
  );

  const noFiltersActive = activeCategory === "All" && !activeTag && !search.trim();

  const filtered = useMemo(() => {
    return allPosts.filter((p) => {
      if (noFiltersActive && featured && p.id === featured.id) return false;
      if (activeCategory !== "All" && p.category !== activeCategory) return false;
      if (activeTag && !p.tags?.includes(activeTag)) return false;
      if (!matchesSearch(p, search)) return false;
      return true;
    });
  }, [allPosts, activeCategory, activeTag, search, noFiltersActive, featured]);

  const trending = useMemo(() => {
    return allPosts.filter((p) => !featured || p.id !== featured.id).slice(0, 4);
  }, [allPosts, featured]);

  const recent = useMemo(() => {
    return [...allPosts].sort((a, b) => parsedDate(b) - parsedDate(a)).slice(0, 5);
  }, [allPosts]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSearch(searchInput);
    setPage(1);
  }

  function clearFilters() {
    setActiveCategory("All");
    setActiveTag(null);
    setSearch("");
    setSearchInput("");
    setPage(1);
  }

  const anyFilterActive = activeCategory !== "All" || !!activeTag || !!search.trim();

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-green-900 to-emerald-800 text-white">
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 bg-green-500/20 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur text-green-200 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 ring-1 ring-white/10">
              ✍️ WinkGetJob Blog
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5 leading-tight">
              Insights, stories &amp; guides for the future of work
            </h1>
            <p className="text-green-100/80 text-base sm:text-lg leading-relaxed mb-8">
              Tips, playbooks, product updates, and real stories from the WinkGetJob freelancer &amp; employer community.
            </p>

            <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 max-w-lg">
              <div className="relative flex-1">
                <svg className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
                </svg>
                <input
                  type="search"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="Search articles, guides, topics…"
                  aria-label="Search blog articles"
                  className="w-full pl-11 pr-4 py-3.5 rounded-2xl text-sm text-gray-900 placeholder-gray-400 bg-white shadow-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
              <button
                type="submit"
                className="bg-green-500 hover:bg-green-400 text-emerald-950 font-semibold text-sm px-6 py-3.5 rounded-2xl transition-colors shadow-lg shrink-0"
              >
                Search
              </button>
            </form>

            <div className="flex items-center gap-8 mt-10">
              <div>
                <p className="text-2xl font-extrabold">
                  <AnimatedCounter value={allPosts.length || 40} suffix="+" />
                </p>
                <p className="text-xs text-green-200/70 mt-0.5">Articles</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold">
                  <AnimatedCounter value={categoryMeta.filter((c) => c.name !== "All").length || 5} />
                </p>
                <p className="text-xs text-green-200/70 mt-0.5">Categories</p>
              </div>
              <div>
                <p className="text-2xl font-extrabold">
                  <AnimatedCounter value={25} suffix="k+" />
                </p>
                <p className="text-xs text-green-200/70 mt-0.5">Monthly readers</p>
              </div>
            </div>
          </div>

          {/* Featured article */}
          <div className="mt-12">
            {loading ? (
              <div className="bg-white/5 backdrop-blur rounded-3xl ring-1 ring-white/10 p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 animate-pulse">
                <div className="h-64 bg-white/10 rounded-2xl" />
                <div className="space-y-4 py-2">
                  <div className="h-4 bg-white/10 rounded w-24" />
                  <div className="h-7 bg-white/10 rounded w-full" />
                  <div className="h-4 bg-white/10 rounded w-3/4" />
                  <div className="h-4 bg-white/10 rounded w-1/2" />
                </div>
              </div>
            ) : featured ? (
              <div className="bg-white/5 backdrop-blur rounded-3xl ring-1 ring-white/10 p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="relative h-56 md:h-72 rounded-2xl overflow-hidden shadow-2xl order-1 md:order-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={coverImageFor(featured)} alt={featured.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="order-2 md:order-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 bg-green-400/20 text-green-200 ring-1 ring-green-400/30">
                    ⭐ Featured · {featured.category}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold mb-4 leading-tight text-white">{featured.title}</h2>
                  <p className="text-green-100/80 text-sm leading-relaxed mb-6 line-clamp-3">{featured.excerpt}</p>
                  <div className="flex items-center gap-3 mb-7">
                    <AuthorBadge post={featured} size="md" />
                    <div>
                      <p className="text-sm font-semibold text-white">{featured.author}</p>
                      <p className="text-xs text-green-200/70">
                        {featured.date} · {featured.readTime}
                      </p>
                    </div>
                  </div>
                  <button className="bg-green-500 hover:bg-green-400 text-emerald-950 text-sm font-semibold px-6 py-2.5 rounded-xl transition-colors">
                    Read Article →
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Filter toolbar */}
      <div className="sticky top-16 z-30 bg-white/95 backdrop-blur border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => selectCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all shrink-0 ${
                  activeCategory === cat
                    ? "bg-green-600 text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {(popularTags.length > 0 || anyFilterActive) && (
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {popularTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
                    activeTag === tag
                      ? "bg-emerald-600 border-emerald-600 text-white"
                      : "bg-white border-gray-200 text-gray-500 hover:border-green-300 hover:text-green-600"
                  }`}
                >
                  #{tag}
                </button>
              ))}
              {anyFilterActive && (
                <button
                  onClick={clearFilters}
                  className="text-xs font-semibold px-3 py-1.5 rounded-full text-red-500 hover:bg-red-50 transition-colors ml-1"
                >
                  Clear filters ✕
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main grid */}
        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-bold text-gray-900">
              {search.trim() ? "Search Results" : activeCategory !== "All" ? activeCategory : "Latest Articles"}
            </h2>
            {!loading && <p className="text-xs text-gray-400">{filtered.length} article{filtered.length === 1 ? "" : "s"}</p>}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {loading ? (
              Array.from({ length: 6 }).map((_, i) => <CardSkeleton key={i} />)
            ) : paginated.length === 0 ? (
              <div className="col-span-2 text-center py-16 px-6 bg-white rounded-2xl border border-gray-100">
                <p className="text-3xl mb-3">🔍</p>
                <p className="text-gray-500 font-medium mb-1">No articles found</p>
                <p className="text-gray-400 text-sm mb-4">Try a different search term or clear your filters.</p>
                <button onClick={clearFilters} className="text-sm font-semibold text-green-600 hover:text-green-700">
                  Clear all filters
                </button>
              </div>
            ) : (
              paginated.map((post, i) => <PostCard key={post.id} post={post} index={i} />)
            )}
          </div>

          {!loading && (
            <ListPagination
              page={page}
              totalPages={totalPages}
              total={filtered.length}
              itemLabel="articles"
              onPageChange={(p) => {
                setPage(p);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
          )}
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-8">
          {/* Trending */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-1.5">
              🔥 Trending Now
            </h3>
            <div className="space-y-1">
              {loading
                ? Array.from({ length: 4 }).map((_, i) => (
                    <div key={i} className="flex items-center gap-3 py-2.5 animate-pulse">
                      <div className="w-6 h-6 rounded-full bg-gray-100 shrink-0" />
                      <div className="w-12 h-12 rounded-lg bg-gray-100 shrink-0" />
                      <div className="flex-1 space-y-2">
                        <div className="h-3 bg-gray-100 rounded w-full" />
                        <div className="h-3 bg-gray-100 rounded w-2/3" />
                      </div>
                    </div>
                  ))
                : trending.map((post, i) => (
                    <div key={post.id} className="flex items-center gap-3 py-2.5 group cursor-pointer -mx-2 px-2 rounded-xl hover:bg-gray-50 transition-colors">
                      <span className="w-6 h-6 rounded-full bg-green-50 text-green-700 text-xs font-bold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={coverImageFor(post)} alt={post.title} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2 group-hover:text-green-600 transition-colors">
                          {post.title}
                        </p>
                        <p className="text-xs text-gray-400 mt-0.5">{post.readTime}</p>
                      </div>
                    </div>
                  ))}
            </div>
          </div>

          {/* Recent */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-1.5">
              🕒 Recent Posts
            </h3>
            <div className="space-y-4">
              {loading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <div key={i} className="space-y-2 animate-pulse">
                      <div className="h-3 bg-gray-100 rounded w-full" />
                      <div className="h-3 bg-gray-100 rounded w-1/3" />
                    </div>
                  ))
                : recent.map((post) => (
                    <div key={post.id} className="group cursor-pointer border-b border-gray-50 last:border-0 pb-3.5 last:pb-0">
                      <p className="text-sm font-medium text-gray-700 leading-snug line-clamp-2 group-hover:text-green-600 transition-colors">
                        {post.title}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">{post.date} · {post.readTime}</p>
                    </div>
                  ))}
            </div>
          </div>

          {/* Tag cloud */}
          {popularTags.length > 0 && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
              <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-1.5">
                🏷️ Popular Tags
              </h3>
              <div className="flex flex-wrap gap-2">
                {popularTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`text-xs font-medium px-3 py-1.5 rounded-full border transition-colors ${
                      activeTag === tag
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "bg-gray-50 border-gray-100 text-gray-500 hover:border-green-300 hover:text-green-600"
                    }`}
                  >
                    #{tag}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Mini newsletter CTA */}
          <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-6 text-white">
            <h3 className="text-sm font-bold mb-2">📬 Weekly Insights</h3>
            <p className="text-green-100 text-xs leading-relaxed mb-4">
              Get our best articles delivered straight to your inbox, every week.
            </p>
            <a
              href="#newsletter"
              className="inline-flex items-center justify-center w-full bg-white text-green-700 text-xs font-semibold px-4 py-2.5 rounded-xl hover:bg-green-50 transition-colors"
            >
              Subscribe now
            </a>
          </div>
        </aside>
      </div>

      {/* Newsletter */}
      <section id="newsletter" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-2 items-stretch">
          <div className="p-10 md:p-12 text-white flex flex-col justify-center">
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">Stay in the loop</h3>
            <p className="text-green-100 mb-7 text-sm leading-relaxed">
              Join thousands of freelancers and employers getting weekly tips, guides, and product updates from WinkGetJob — straight to your inbox.
            </p>
            {newsletterStatus === "success" ? (
              <p className="text-green-100 font-semibold text-sm">You&apos;re subscribed! Check your inbox. 🎉</p>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  aria-label="Email address"
                  className="flex-1 px-4 py-3 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
                  required
                />
                <button
                  type="submit"
                  disabled={newsletterStatus === "loading"}
                  className="bg-white text-green-700 font-semibold text-sm px-6 py-3 rounded-xl hover:bg-green-50 transition-colors whitespace-nowrap disabled:opacity-60"
                >
                  {newsletterStatus === "loading" ? "Subscribing…" : "Subscribe"}
                </button>
              </form>
            )}
            {newsletterStatus === "error" && (
              <p className="text-red-100 text-xs mt-2">Something went wrong. Please try again.</p>
            )}
            <p className="text-green-200 text-xs mt-3">No spam. Unsubscribe anytime.</p>
          </div>
          <div className="relative hidden md:block min-h-[16rem]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={NEWSLETTER_IMAGE} alt="Person reading articles on a laptop" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-emerald-700/60" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="rounded-3xl bg-gray-950 text-white p-10 md:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl font-extrabold mb-2">Ready to put these ideas to work?</h3>
            <p className="text-gray-400 text-sm max-w-md">
              Whether you&apos;re looking for your next gig or your next great hire, WinkGetJob makes it simple.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/jobs"
              className="text-center bg-green-600 text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-green-700 transition-colors"
            >
              Find Work
            </Link>
            <Link
              href="/hire-talent"
              className="text-center bg-white/10 text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-white/20 transition-colors ring-1 ring-white/10"
            >
              Hire Talent
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <Link href="/" className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
                  <span className="text-white font-extrabold text-sm">W</span>
                </div>
                <span className="text-lg font-extrabold text-white">Wink<span className="text-green-500">GetJob</span></span>
              </Link>
              <p className="text-sm leading-relaxed">India&apos;s leading freelance hiring platform — connecting talent with opportunity.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">For Clients</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/jobs" className="hover:text-green-400 transition-colors">Browse Freelancers</Link></li>
                <li><Link href="/register" className="hover:text-green-400 transition-colors">Post a Job</Link></li>
                <li><Link href="/employer" className="hover:text-green-400 transition-colors">Employer Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">For Freelancers</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/jobs" className="hover:text-green-400 transition-colors">Find Work</Link></li>
                <li><Link href="/register" className="hover:text-green-400 transition-colors">Create Profile</Link></li>
                <li><Link href="/dashboard" className="hover:text-green-400 transition-colors">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/about" className="hover:text-green-400 transition-colors">About Us</Link></li>
                <li><Link href="/blog" className="hover:text-green-400 transition-colors">Blog</Link></li>
                <li><Link href="/contact" className="hover:text-green-400 transition-colors">Contact</Link></li>
                <li><Link href="/support" className="hover:text-green-400 transition-colors">Support</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <p>© 2026 WinkGetJob Technologies Pvt. Ltd. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link href="/privacy-policy" className="hover:text-green-400 transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-service" className="hover:text-green-400 transition-colors">Terms of Service</Link>
              <Link href="/support" className="hover:text-green-400 transition-colors">Support</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
