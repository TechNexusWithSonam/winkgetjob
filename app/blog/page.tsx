"use client";

import { useState } from "react";
import Link from "next/link";

const categories = ["All", "Freelancing Tips", "Hiring Guides", "Product Updates", "Industry Insights", "Success Stories"];

const posts = [
  {
    id: 1,
    category: "Freelancing Tips",
    title: "How to Write a Proposal That Actually Gets Hired",
    excerpt: "Most proposals are ignored within seconds. Learn the exact structure that gets employers to say yes — with real examples from top-rated freelancers on WinkGetJob.",
    author: "Priya Sharma",
    authorRole: "CEO, WinkGetJob",
    authorEmoji: "👩‍💼",
    date: "Apr 28, 2026",
    readTime: "6 min read",
    featured: true,
    tags: ["proposals", "getting hired", "tips"],
    bg: "bg-green-50",
    accent: "text-green-600",
    badge: "bg-green-100 text-green-700",
  },
  {
    id: 2,
    category: "Hiring Guides",
    title: "The Complete Guide to Hiring a Freelance Developer in India",
    excerpt: "From writing the job description to releasing the final payment — everything employers need to know before posting their first tech project.",
    author: "Arjun Mehta",
    authorRole: "CTO, WinkGetJob",
    authorEmoji: "👨‍💻",
    date: "Apr 22, 2026",
    readTime: "9 min read",
    featured: false,
    tags: ["hiring", "developers", "guide"],
    bg: "bg-blue-50",
    accent: "text-blue-600",
    badge: "bg-blue-100 text-blue-700",
  },
  {
    id: 3,
    category: "Success Stories",
    title: "From ₹15K/month Job to ₹2L/month Freelancer — Rohit's Story",
    excerpt: "Rohit Verma quit his 9-to-5 in Pune two years ago. Today he earns more than his former manager. Here's exactly how he did it.",
    author: "Sneha Patel",
    authorRole: "Head of Product",
    authorEmoji: "👩‍🎨",
    date: "Apr 18, 2026",
    readTime: "5 min read",
    featured: false,
    tags: ["success story", "freelancer", "income"],
    bg: "bg-purple-50",
    accent: "text-purple-600",
    badge: "bg-purple-100 text-purple-700",
  },
  {
    id: 4,
    category: "Product Updates",
    title: "Introducing Smart Matching — AI-Powered Job Recommendations",
    excerpt: "We've rebuilt our recommendation engine from the ground up. Here's what changed, why it matters, and how to make the most of it.",
    author: "Kavya Nair",
    authorRole: "Head of Engineering",
    authorEmoji: "👩‍🔬",
    date: "Apr 14, 2026",
    readTime: "4 min read",
    featured: false,
    tags: ["product", "AI", "new feature"],
    bg: "bg-cyan-50",
    accent: "text-cyan-600",
    badge: "bg-cyan-100 text-cyan-700",
  },
  {
    id: 5,
    category: "Industry Insights",
    title: "The State of Freelancing in India 2026 — Key Trends",
    excerpt: "We surveyed 5,000 freelancers and 1,200 employers. Here are the most surprising findings about how India works in 2026.",
    author: "Rohan Das",
    authorRole: "Head of Growth",
    authorEmoji: "👨‍📈",
    date: "Apr 8, 2026",
    readTime: "12 min read",
    featured: false,
    tags: ["industry", "trends", "report"],
    bg: "bg-orange-50",
    accent: "text-orange-600",
    badge: "bg-orange-100 text-orange-700",
  },
  {
    id: 6,
    category: "Freelancing Tips",
    title: "Setting Your Rate as a Freelancer — Stop Undercharging",
    excerpt: "Most new freelancers charge too little out of fear. Here's a data-backed framework to price your work confidently and get clients who respect it.",
    author: "Priya Sharma",
    authorRole: "CEO, WinkGetJob",
    authorEmoji: "👩‍💼",
    date: "Apr 2, 2026",
    readTime: "7 min read",
    featured: false,
    tags: ["pricing", "rates", "freelancing"],
    bg: "bg-rose-50",
    accent: "text-rose-600",
    badge: "bg-rose-100 text-rose-700",
  },
];

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? posts
    : posts.filter((p) => p.category === activeCategory);

  const featured = posts.find((p) => p.featured);
  const rest = filtered.filter((p) => !p.featured || activeCategory !== "All");

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
                <span className="text-white font-extrabold text-sm">W</span>
              </div>
              <span className="text-xl font-extrabold text-gray-900">
                Wink<span className="text-green-600">GetJob</span>
              </span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/jobs" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Find Work</Link>
              <Link href="/register" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Hire Talent</Link>
              <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">About Us</Link>
              <Link href="/blog" className="text-sm font-semibold text-green-600 transition-colors">Blog</Link>
              <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Contact</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors px-3 py-2">Sign In</Link>
              <Link href="/register" className="text-sm font-semibold bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">Post a Job</Link>
            </div>
          </div>
        </div>
      </header>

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
                <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-lg shadow-sm">
                  {featured.authorEmoji}
                </div>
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
              <div className="w-48 h-48 rounded-3xl bg-white/60 backdrop-blur flex items-center justify-center text-8xl shadow-sm">
                📝
              </div>
            </div>
          </div>
        )}

        {/* Post grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((post) => (
            <article key={post.id} className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow group">
              <div className={`${post.bg} h-36 flex items-center justify-center text-5xl`}>
                {post.category === "Freelancing Tips" ? "💡" :
                 post.category === "Hiring Guides" ? "🎯" :
                 post.category === "Success Stories" ? "🏆" :
                 post.category === "Product Updates" ? "🚀" :
                 post.category === "Industry Insights" ? "📊" : "✍️"}
              </div>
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
                    <span className="text-base">{post.authorEmoji}</span>
                    <div>
                      <p className="text-xs font-semibold text-gray-700">{post.author}</p>
                      <p className="text-xs text-gray-400">{post.date}</p>
                    </div>
                  </div>
                  <span className="text-xs text-gray-400 bg-gray-50 px-2 py-1 rounded-lg">{post.readTime}</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-16 bg-gradient-to-br from-green-600 to-emerald-700 rounded-3xl p-10 text-center text-white">
          <h3 className="text-2xl font-extrabold mb-2">Stay in the loop</h3>
          <p className="text-green-100 mb-6 text-sm">Get the latest articles delivered to your inbox every week.</p>
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button className="bg-white text-green-700 font-semibold text-sm px-6 py-3 rounded-xl hover:bg-green-50 transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </div>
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
