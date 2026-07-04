"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { FreelancerCard, type Freelancer } from "../components/FreelancerCarousel";

const CATEGORIES = [
  { slug: "web-development", name: "Web Development", icon: "💻", count: "12,400+", color: "bg-blue-50 text-blue-600 border-blue-100", hoverBorder: "hover:border-blue-300", skills: ["React", "Next.js", "Node.js", "PHP"] },
  { slug: "ui-ux-design", name: "UI/UX Design", icon: "🎨", count: "8,200+", color: "bg-purple-50 text-purple-600 border-purple-100", hoverBorder: "hover:border-purple-300", skills: ["Figma", "Adobe XD", "Webflow"] },
  { slug: "digital-marketing", name: "Digital Marketing", icon: "📈", count: "6,800+", color: "bg-orange-50 text-orange-600 border-orange-100", hoverBorder: "hover:border-orange-300", skills: ["SEO", "Google Ads", "Meta Ads"] },
  { slug: "content-writing", name: "Content Writing", icon: "✍️", count: "9,100+", color: "bg-pink-50 text-pink-600 border-pink-100", hoverBorder: "hover:border-pink-300", skills: ["Copywriting", "Blogging", "SEO Writing"] },
  { slug: "mobile-app-dev", name: "Mobile App Dev", icon: "📱", count: "5,600+", color: "bg-green-50 text-green-600 border-green-100", hoverBorder: "hover:border-green-300", skills: ["React Native", "Flutter", "iOS", "Android"] },
  { slug: "data-science", name: "Data Science", icon: "📊", count: "4,300+", color: "bg-cyan-50 text-cyan-600 border-cyan-100", hoverBorder: "hover:border-cyan-300", skills: ["Python", "ML", "TensorFlow", "SQL"] },
  { slug: "video-editing", name: "Video Editing", icon: "🎬", count: "3,700+", color: "bg-red-50 text-red-600 border-red-100", hoverBorder: "hover:border-red-300", skills: ["Premiere Pro", "After Effects", "DaVinci"] },
  { slug: "seo-sem", name: "SEO & SEM", icon: "🔍", count: "5,200+", color: "bg-yellow-50 text-yellow-600 border-yellow-100", hoverBorder: "hover:border-yellow-300", skills: ["Google Analytics", "SEMrush", "Ahrefs"] },
];

const HOW_IT_WORKS = [
  { step: "01", icon: "🔍", title: "Browse by Category", desc: "Explore thousands of verified freelancers across 50+ skill categories." },
  { step: "02", icon: "👤", title: "View Profiles", desc: "Check portfolios, ratings, reviews, and rates to find the perfect match." },
  { step: "03", icon: "💬", title: "Send Hire Request", desc: "Click 'Hire Me' to send a request — the freelancer gets notified instantly." },
  { step: "04", icon: "🔒", title: "Fund Escrow & Start", desc: "Secure your payment in escrow and kick off the project with confidence." },
];

export default function HireTalentPage() {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const [topRatedFreelancers, setTopRatedFreelancers] = useState<Freelancer[]>([]);
  const [loadingFreelancers, setLoadingFreelancers] = useState(true);

  useEffect(() => {
    fetch("/api/v1/freelancers?sortBy=rating&limit=4")
      .then((r) => r.json())
      .then((res) => { if (res.success && res.data) setTopRatedFreelancers(res.data); })
      .catch(() => {})
      .finally(() => setLoadingFreelancers(false));
  }, []);

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("search", query.trim());
    router.push(`/freelancers?${params.toString()}`);
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-green-900 text-white pt-16 pb-20 overflow-hidden relative">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-20 w-64 h-64 bg-green-400 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-10 right-20 w-48 h-48 bg-blue-400 rounded-full filter blur-3xl"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-500/30 text-green-300 text-sm font-medium px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              50,000+ verified freelancers ready to hire
            </div>
            <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight mb-5">
              Hire top talent<br />
              <span className="text-green-400">across every skill</span>
            </h1>
            <p className="text-slate-300 text-lg mb-8 leading-relaxed">
              Browse verified freelancers by category, check portfolios and ratings, and hire directly. Payment secured through escrow until you're satisfied.
            </p>

            {/* Search */}
            <form onSubmit={handleSearch} className="bg-white rounded-2xl p-2 flex flex-col sm:flex-row gap-2 max-w-lg">
              <div className="flex items-center gap-3 flex-1 px-4 py-3 bg-gray-50 rounded-xl">
                <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by skill or name..."
                  className="bg-transparent w-full text-sm text-gray-700 placeholder-gray-400 outline-none"
                />
              </div>
              <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors whitespace-nowrap">
                Search
              </button>
            </form>

            <div className="flex items-center gap-2 mt-4 flex-wrap">
              <span className="text-sm text-slate-400">Popular:</span>
              {["React Developer", "UI Designer", "Python Dev", "Content Writer"].map((tag) => (
                <Link key={tag} href="/freelancers" className="text-sm text-green-300 bg-green-500/10 border border-green-500/20 hover:bg-green-500/20 px-3 py-1 rounded-full transition-colors">
                  {tag}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="border-b border-gray-100 bg-gray-50 py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-10 flex-wrap justify-center sm:justify-start">
            {[
              { value: "50K+", label: "Verified Freelancers" },
              { value: "200+", label: "Skill Categories" },
              { value: "4.9★", label: "Avg. Rating" },
              { value: "48h", label: "Avg. Response Time" },
              { value: "98%", label: "Satisfaction Rate" },
            ].map((s) => (
              <div key={s.label} className="text-center sm:text-left">
                <p className="text-xl font-extrabold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Browse by Category</h2>
              <p className="text-gray-400">Find the perfect freelancer for your project</p>
            </div>
            <Link href="/freelancers" className="hidden sm:inline-flex text-sm font-semibold text-green-600 border border-green-200 px-5 py-2.5 rounded-xl hover:bg-green-50 transition-colors items-center gap-1">
              View All Freelancers →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/freelancers?category=${cat.slug}`}
                className={`group bg-white border rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 ${cat.hoverBorder} border-gray-100`}
              >
                <div className={`w-12 h-12 rounded-xl ${cat.color} border flex items-center justify-center text-2xl mb-3`}>
                  {cat.icon}
                </div>
                <h3 className="font-bold text-gray-800 text-sm mb-1 group-hover:text-green-700 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-400 mb-3">{cat.count} freelancers</p>
                <div className="flex flex-wrap gap-1">
                  {cat.skills.slice(0, 2).map((s) => (
                    <span key={s} className="text-xs bg-gray-50 text-gray-500 px-2 py-0.5 rounded-md">{s}</span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Freelancers */}
      <section className="py-12 sm:py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Top Rated Freelancers</h2>
              <p className="text-gray-400">Handpicked professionals with outstanding reviews</p>
            </div>
            <Link href="/freelancers" className="hidden sm:inline-flex text-sm font-semibold text-green-600 border border-green-200 px-5 py-2.5 rounded-xl hover:bg-green-50 transition-colors items-center gap-1">
              Browse All →
            </Link>
          </div>

          {loadingFreelancers ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-64 bg-gray-100 rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : topRatedFreelancers.length === 0 ? (
            <p className="text-center text-gray-400 text-sm py-10">No freelancers to display at this time.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {topRatedFreelancers.map((f) => (
                <FreelancerCard key={f.id} freelancer={f} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-3">How Hiring Works</h2>
            <p className="text-gray-400 text-lg">Simple, secure, and fast</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {HOW_IT_WORKS.map((step, idx) => (
              <div key={step.step} className="relative text-center">
                {idx < 3 && (
                  <div className="hidden lg:block absolute top-10 left-3/4 w-1/2 h-0.5 bg-gradient-to-r from-green-200 to-transparent z-0" />
                )}
                <div className="relative z-10">
                  <div className="w-20 h-20 mx-auto bg-green-50 border-2 border-green-100 rounded-2xl flex items-center justify-center text-3xl mb-4">
                    {step.icon}
                  </div>
                  <span className="inline-block bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-full mb-3">{step.step}</span>
                  <h3 className="font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-green-600 to-emerald-600">
        <div className="max-w-3xl mx-auto px-4 text-center text-white">
          <h2 className="text-3xl font-extrabold mb-4">Ready to find your next hire?</h2>
          <p className="text-green-100 text-lg mb-8">Browse 50,000+ verified freelancers across every skill category.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/freelancers" className="bg-white text-green-700 font-bold px-8 py-4 rounded-xl hover:bg-green-50 transition-colors">
              Browse All Freelancers
            </Link>
            <Link href="/employer/post-job" className="bg-white/20 border border-white/40 text-white font-bold px-8 py-4 rounded-xl hover:bg-white/30 transition-colors">
              Post a Job Instead
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-green-600 flex items-center justify-center">
                <span className="text-white font-extrabold text-xs">W</span>
              </div>
              <span className="text-base font-extrabold text-white">Wink<span className="text-green-500">GetJob</span></span>
            </Link>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/privacy-policy" className="hover:text-green-400 transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-service" className="hover:text-green-400 transition-colors">Terms</Link>
              <Link href="/support" className="hover:text-green-400 transition-colors">Support</Link>
            </div>
            <p className="text-xs">© 2026 WinkGetJob Technologies Pvt. Ltd.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
