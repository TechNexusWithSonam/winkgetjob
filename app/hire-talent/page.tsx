import Link from "next/link";

const CATEGORIES = [
  { slug: "web-development", name: "Web Development", icon: "💻", count: "12,400+", color: "bg-blue-50 text-blue-600 border-blue-100", hoverBorder: "hover:border-blue-300", skills: ["React", "Next.js", "Node.js", "PHP"] },
  { slug: "ui-ux-design", name: "UI/UX Design", icon: "🎨", count: "8,200+", color: "bg-purple-50 text-purple-600 border-purple-100", hoverBorder: "hover:border-purple-300", skills: ["Figma", "Adobe XD", "Webflow"] },
  { slug: "digital-marketing", name: "Digital Marketing", icon: "📈", count: "6,800+", color: "bg-orange-50 text-orange-600 border-orange-100", hoverBorder: "hover:border-orange-300", skills: ["SEO", "Google Ads", "Meta Ads"] },
  { slug: "content-writing", name: "Content Writing", icon: "✍️", count: "9,100+", color: "bg-pink-50 text-pink-600 border-pink-100", hoverBorder: "hover:border-pink-300", skills: ["Copywriting", "Blogging", "SEO Writing"] },
  { slug: "mobile-app-dev", name: "Mobile App Dev", icon: "📱", count: "5,600+", color: "bg-green-50 text-green-600 border-green-100", hoverBorder: "hover:border-green-300", skills: ["React Native", "Flutter", "iOS", "Android"] },
  { slug: "data-science", name: "Data Science", icon: "📊", count: "4,300+", color: "bg-cyan-50 text-cyan-600 border-cyan-100", hoverBorder: "hover:border-cyan-300", skills: ["Python", "ML", "TensorFlow", "SQL"] },
  { slug: "video-editing", name: "Video Editing", icon: "🎬", count: "3,700+", color: "bg-red-50 text-red-600 border-red-100", hoverBorder: "hover:border-red-300", skills: ["Premiere Pro", "After Effects", "DaVinci"] },
  { slug: "seo-sem", name: "SEO & SEM", icon: "🔍", count: "5,200+", color: "bg-yellow-50 text-yellow-600 border-yellow-100", hoverBorder: "hover:border-yellow-300", skills: ["Google Analytics", "SEMrush", "Ahrefs"] },
  { slug: "graphic-design", name: "Graphic Design", icon: "🖌️", count: "7,500+", color: "bg-indigo-50 text-indigo-600 border-indigo-100", hoverBorder: "hover:border-indigo-300", skills: ["Illustrator", "Photoshop", "Canva"] },
  { slug: "finance-accounting", name: "Finance & Accounting", icon: "💰", count: "3,200+", color: "bg-emerald-50 text-emerald-600 border-emerald-100", hoverBorder: "hover:border-emerald-300", skills: ["Tally", "Excel", "GST", "Audit"] },
  { slug: "hr-recruitment", name: "HR & Recruitment", icon: "👥", count: "2,800+", color: "bg-rose-50 text-rose-600 border-rose-100", hoverBorder: "hover:border-rose-300", skills: ["Talent Acquisition", "HRIS", "Payroll"] },
  { slug: "customer-support", name: "Customer Support", icon: "🎧", count: "4,100+", color: "bg-teal-50 text-teal-600 border-teal-100", hoverBorder: "hover:border-teal-300", skills: ["Zendesk", "Freshdesk", "CRM"] },
];

const FEATURED_FREELANCERS = [
  { id: 1, name: "Ayesha Siddiqui", role: "Senior React Developer", initials: "AS", avatarColor: "bg-gradient-to-br from-purple-400 to-purple-600", rating: 5.0, reviews: 128, rate: 2500, category: "Web Development", skills: ["React", "Next.js", "TypeScript"], available: true, location: "Mumbai" },
  { id: 2, name: "Rahul Mehta", role: "UI/UX Designer", initials: "RM", avatarColor: "bg-gradient-to-br from-blue-400 to-blue-600", rating: 4.9, reviews: 94, rate: 1800, category: "UI/UX Design", skills: ["Figma", "Adobe XD", "Prototyping"], available: true, location: "Bangalore" },
  { id: 3, name: "Priya Sharma", role: "Full Stack Developer", initials: "PS", avatarColor: "bg-gradient-to-br from-emerald-400 to-emerald-600", rating: 4.8, reviews: 76, rate: 2200, category: "Web Development", skills: ["Node.js", "React", "MongoDB"], available: false, location: "Delhi" },
  { id: 4, name: "Vikram Nair", role: "Data Scientist", initials: "VN", avatarColor: "bg-gradient-to-br from-cyan-500 to-cyan-700", rating: 4.9, reviews: 61, rate: 3000, category: "Data Science", skills: ["Python", "TensorFlow", "SQL"], available: true, location: "Hyderabad" },
];

const HOW_IT_WORKS = [
  { step: "01", icon: "🔍", title: "Browse by Category", desc: "Explore thousands of verified freelancers across 50+ skill categories." },
  { step: "02", icon: "👤", title: "View Profiles", desc: "Check portfolios, ratings, reviews, and rates to find the perfect match." },
  { step: "03", icon: "💬", title: "Send Hire Request", desc: "Click 'Hire Me' to send a request — the freelancer gets notified instantly." },
  { step: "04", icon: "🔒", title: "Fund Escrow & Start", desc: "Secure your payment in escrow and kick off the project with confidence." },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

export default function HireTalentPage() {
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
              <span className="text-xl font-extrabold text-gray-900">Wink<span className="text-green-600">GetJob</span></span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/jobs" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Find Work</Link>
              <Link href="/hire-talent" className="text-sm font-medium text-green-600 font-semibold">Hire Talent</Link>
              <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">About Us</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors px-3 py-2">Sign In</Link>
              <Link href="/register" className="text-sm font-semibold bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">Post a Job</Link>
            </div>
          </div>
        </div>
      </header>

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
            <div className="bg-white rounded-2xl p-2 flex gap-2 max-w-lg">
              <div className="flex items-center gap-3 flex-1 px-4 py-3 bg-gray-50 rounded-xl">
                <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input type="text" placeholder="Search by skill or name..." className="bg-transparent w-full text-sm text-gray-700 placeholder-gray-400 outline-none" />
              </div>
              <Link href="/freelancers" className="bg-green-600 hover:bg-green-700 text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors whitespace-nowrap">
                Search
              </Link>
            </div>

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
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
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
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-2">Top Rated Freelancers</h2>
              <p className="text-gray-400">Handpicked professionals with outstanding reviews</p>
            </div>
            <Link href="/freelancers" className="hidden sm:inline-flex text-sm font-semibold text-green-600 border border-green-200 px-5 py-2.5 rounded-xl hover:bg-green-50 transition-colors items-center gap-1">
              Browse All →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {FEATURED_FREELANCERS.map((f) => (
              <Link
                key={f.id}
                href={`/freelancers/${f.id}`}
                className="bg-white rounded-2xl border border-gray-100 p-5 hover:shadow-lg hover:-translate-y-1 transition-all duration-200 group"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl ${f.avatarColor} flex items-center justify-center text-white font-bold text-sm`}>
                    {f.initials}
                  </div>
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${f.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
                    {f.available ? "Available" : "Busy"}
                  </span>
                </div>

                <h3 className="font-bold text-gray-900 text-sm group-hover:text-green-700 transition-colors">{f.name}</h3>
                <p className="text-xs text-gray-500 mb-3">{f.role}</p>

                <div className="flex items-center gap-1.5 mb-3">
                  <StarRating rating={f.rating} />
                  <span className="text-xs font-semibold text-gray-700">{f.rating}</span>
                  <span className="text-xs text-gray-400">({f.reviews})</span>
                </div>

                <div className="flex flex-wrap gap-1 mb-4">
                  {f.skills.slice(0, 2).map((s) => (
                    <span key={s} className="text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2 py-0.5 rounded-md">{s}</span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-50">
                  <div>
                    <span className="text-sm font-extrabold text-gray-900">₹{f.rate.toLocaleString()}</span>
                    <span className="text-xs text-gray-400">/hr</span>
                  </div>
                  <span className="text-xs text-green-600 font-semibold group-hover:underline">View Profile →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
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
