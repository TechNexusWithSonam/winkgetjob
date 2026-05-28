"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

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

interface CategoryMeta { name: string; slug: string; count: number; }

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categoryMeta, setCategoryMeta] = useState<CategoryMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (activeCategory !== "All") params.set("category", activeCategory);
    fetch(`/api/v1/blog/posts?${params}`)
      .then((r) => r.json())
      .then((res) => {
        if (res.success) {
          setPosts(res.data);
          setCategoryMeta(res.categories);
        }
      })
      .finally(() => setLoading(false));
  }, [activeCategory]);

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

  const categories = categoryMeta.map((c) => c.name);
  const featured = activeCategory === "All" ? posts.find((p) => p.featured) : undefined;
  const rest = posts.filter((p) => !p.featured || activeCategory !== "All");

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />


      {/* Hero */}
      <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-16 border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            ✍️ WinkGetJob Blog
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Insights for freelancers & employers</h1>
          <p className="text-gray-500">Tips, guides, product updates, and real stories from the WinkGetJob community.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === cat
                  ? "bg-green-600 text-white shadow-sm"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured post */}
        {activeCategory === "All" && featured && (
          <div className={`${featured.bg} rounded-3xl border border-gray-100 p-8 md:p-10 mb-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center`}>
            <div>
              <span className={`inline-block text-xs font-semibold px-3 py-1.5 rounded-full mb-4 ${featured.badge}`}>
                ⭐ Featured · {featured.category}
              </span>
              <h2 className="text-2xl font-extrabold text-gray-900 mb-4 leading-tight">{featured.title}</h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{featured.excerpt}</p>
              <div className="flex items-center gap-3 mb-6">
                {featured.authorImage
                  ? <img src={featured.authorImage} alt={featured.author} className="w-9 h-9 rounded-full object-cover shadow-sm" />
                  : <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-lg shadow-sm">{featured.authorEmoji}</div>
                }
                <div>
                  <p className="text-sm font-semibold text-gray-800">{featured.author}</p>
                  <p className="text-xs text-gray-500">{featured.date} · {featured.readTime}</p>
                </div>
              </div>
              <button className="bg-green-600 text-white text-sm font-semibold px-6 py-2.5 rounded-xl hover:bg-green-700 transition-colors">
                Read Article →
              </button>
            </div>
            <div className="hidden md:flex items-center justify-center">
              {featured.coverImage
                ? <img src={featured.coverImage} alt={featured.title} className="w-full h-52 object-cover rounded-3xl shadow-sm" />
                : <div className="w-48 h-48 rounded-3xl bg-white/60 backdrop-blur flex items-center justify-center text-8xl shadow-sm">📝</div>
              }
            </div>
          </div>
        )}

        {/* Post grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm animate-pulse">
                <div className="h-36 bg-gray-100" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-100 rounded w-24" />
                  <div className="h-5 bg-gray-100 rounded w-full" />
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-4 bg-gray-100 rounded w-1/2" />
                </div>
              </div>
            ))
          ) : rest.length === 0 ? (
            <div className="col-span-3 text-center py-16 text-gray-400">No posts found.</div>
          ) : (
            rest.map((post) => (
              <article key={post.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
                {post.coverImage
                  ? <img src={post.coverImage} alt={post.title} className="h-36 w-full object-cover" />
                  : (
                    <div className={`${post.bg} h-36 flex items-center justify-center text-5xl`}>
                      {post.category === "Freelancing Tips" ? "💡" :
                       post.category === "Hiring Guides" ? "🎯" :
                       post.category === "Success Stories" ? "🏆" :
                       post.category === "Product Updates" ? "🚀" :
                       post.category === "Industry Insights" ? "📊" : "✍️"}
                    </div>
                  )
                }
                <div className="p-5">
                  <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${post.badge}`}>
                    {post.category}
                  </span>
                  <h3 className="font-bold text-gray-900 text-base leading-snug mb-2 group-hover:text-green-600 transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4 line-clamp-3">{post.excerpt}</p>
                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      {post.authorImage
                        ? <img src={post.authorImage} alt={post.author} className="w-7 h-7 rounded-full object-cover" />
                        : <span className="text-base">{post.authorEmoji}</span>
                      }
                      <div>
                        <p className="text-xs font-semibold text-gray-700">{post.author}</p>
                        <p className="text-xs text-gray-400">{post.date}</p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">{post.readTime}</span>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Newsletter */}
        <div className="mt-16 bg-gradient-to-br from-green-600 to-emerald-700 rounded-3xl p-10 text-center text-white">
          <h3 className="text-2xl font-extrabold mb-2">Stay in the loop</h3>
          <p className="text-green-100 mb-6 text-sm">Get the latest articles delivered to your inbox every week.</p>
          {newsletterStatus === "success" ? (
            <p className="text-green-100 font-semibold text-sm">You&apos;re subscribed! Check your inbox.</p>
          ) : (
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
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
            <p className="text-red-300 text-xs mt-2">Something went wrong. Please try again.</p>
          )}
          <p className="text-green-200 text-xs mt-3">No spam. Unsubscribe anytime.</p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-14 mt-16">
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
