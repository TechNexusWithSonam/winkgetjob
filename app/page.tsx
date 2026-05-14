import Link from "next/link";

const categories = [
  { name: "Web Development", slug: "web-development", icon: "💻", count: "12,400+ freelancers", bg: "bg-blue-50", text: "text-blue-600" },
  { name: "UI/UX Design", slug: "ui-ux-design", icon: "🎨", count: "8,200+ freelancers", bg: "bg-purple-50", text: "text-purple-600" },
  { name: "Digital Marketing", slug: "digital-marketing", icon: "📈", count: "6,800+ freelancers", bg: "bg-orange-50", text: "text-orange-600" },
  { name: "Content Writing", slug: "content-writing", icon: "✍️", count: "9,100+ freelancers", bg: "bg-pink-50", text: "text-pink-600" },
  { name: "Mobile App Dev", slug: "mobile-app-dev", icon: "📱", count: "5,600+ freelancers", bg: "bg-green-50", text: "text-green-600" },
  { name: "Data Science", slug: "data-science", icon: "📊", count: "4,300+ freelancers", bg: "bg-cyan-50", text: "text-cyan-600" },
  { name: "Video Editing", slug: "video-editing", icon: "🎬", count: "3,700+ freelancers", bg: "bg-red-50", text: "text-red-600" },
  { name: "SEO & SEM", slug: "seo-sem", icon: "🔍", count: "5,200+ freelancers", bg: "bg-yellow-50", text: "text-yellow-600" },
];

const features = [
  {
    icon: "🔒",
    title: "Escrow Payment Security",
    desc: "Your payment is held safely in escrow until work is completed and approved by you.",
  },
  {
    icon: "⚡",
    title: "Flexible Hiring Models",
    desc: "Hire hourly, weekly, or on fixed-price contracts — whatever fits your project best.",
  },
  {
    icon: "📊",
    title: "Real-time Progress Tracking",
    desc: "Track milestones, deliverables, and time logs from a single unified dashboard.",
  },
  {
    icon: "⭐",
    title: "Ratings & Reviews",
    desc: "Make confident decisions with verified reviews and ratings from real clients.",
  },
];

const steps = [
  { step: "01", title: "Post a Job", desc: "Describe your project, set your budget, and let top freelancers come to you.", icon: "📝" },
  { step: "02", title: "Review Proposals", desc: "Get matched with verified freelancers — review profiles, portfolios, and ratings.", icon: "🔍" },
  { step: "03", title: "Hire & Collaborate", desc: "Start working with your chosen freelancer under full payment protection.", icon: "🤝" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* ── Navbar ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
                <span className="text-white font-extrabold text-sm">W</span>
              </div>
              <span className="text-xl font-extrabold text-gray-900">
                Wink<span className="text-green-600">GetJob</span>
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <Link href="/jobs" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Find Work</Link>
              <Link href="/hire-talent" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Hire Talent</Link>
              <Link href="/about" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">About Us</Link>
              <Link href="/blog" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Blog</Link>
              <Link href="/contact" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Contact</Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors px-3 py-2">
                Sign In
              </Link>
              <Link href="/register" className="text-sm font-semibold bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">
                Post a Job
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-green-50 via-white to-emerald-50 pt-16 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                Trusted by 50,000+ businesses across India
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
                Find the right
                <span className="text-green-600 block">freelancer</span>
                for your job
              </h1>

              <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-md">
                Hire hourly, weekly, or long-term professionals — fast and hassle-free.
                Connect with top talent across 200+ skills.
              </p>

              {/* Search Bar */}
              <div className="bg-white rounded-2xl shadow-lg shadow-gray-100 border border-gray-100 p-2 mb-8">
                <div className="flex flex-col sm:flex-row gap-2">
                  <div className="flex items-center gap-3 flex-1 px-4 py-3 bg-gray-50 rounded-xl">
                    <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Job title or skill..."
                      className="bg-transparent w-full text-sm text-gray-700 placeholder-gray-400 outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl min-w-[155px]">
                    <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <select className="bg-transparent text-sm text-gray-600 outline-none cursor-pointer w-full">
                      <option>Experience Level</option>
                      <option>Entry Level</option>
                      <option>Mid Level</option>
                      <option>Senior Level</option>
                      <option>Expert</option>
                    </select>
                  </div>

                  <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 rounded-xl min-w-[140px]">
                    <svg className="w-4 h-4 text-gray-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <select className="bg-transparent text-sm text-gray-600 outline-none cursor-pointer w-full">
                      <option>Location</option>
                      <option>Remote</option>
                      <option>Mumbai</option>
                      <option>Delhi</option>
                      <option>Bangalore</option>
                      <option>Hyderabad</option>
                    </select>
                  </div>

                  <Link href="/jobs" className="bg-green-600 hover:bg-green-700 text-white font-semibold text-sm px-6 py-3 rounded-xl transition-colors whitespace-nowrap flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Search Jobs
                  </Link>
                </div>
              </div>

              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-gray-400">Popular:</span>
                {["React Developer", "UI Designer", "Content Writer", "SEO Expert"].map((tag) => (
                  <button
                    key={tag}
                    className="text-sm text-green-700 bg-green-50 hover:bg-green-100 px-3 py-1 rounded-full transition-colors"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Right — floating cards */}
            <div className="relative hidden lg:block">
              <div className="relative w-full h-[500px] bg-gradient-to-br from-green-100 to-emerald-50 rounded-3xl overflow-hidden">
                {/* Decorative blobs */}
                <div className="absolute top-8 right-8 w-24 h-24 bg-green-200 rounded-full opacity-40"></div>
                <div className="absolute bottom-12 left-8 w-14 h-14 bg-emerald-300 rounded-full opacity-30"></div>
                <div className="absolute top-1/2 right-1/3 w-8 h-8 bg-green-400 rounded-full opacity-20"></div>

                {/* Person + laptop SVG */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg viewBox="0 0 300 280" className="w-72 h-72" fill="none">
                    <rect x="40" y="200" width="220" height="12" rx="6" fill="#d1fae5" />
                    <rect x="80" y="150" width="140" height="8" rx="4" fill="#6ee7b7" />
                    <rect x="90" y="80" width="120" height="75" rx="8" fill="#065f46" />
                    <rect x="100" y="95" width="80" height="4" rx="2" fill="#34d399" />
                    <rect x="100" y="107" width="60" height="4" rx="2" fill="#6ee7b7" opacity="0.7" />
                    <rect x="100" y="119" width="70" height="4" rx="2" fill="#6ee7b7" opacity="0.5" />
                    <rect x="100" y="131" width="50" height="4" rx="2" fill="#6ee7b7" opacity="0.3" />
                    <circle cx="195" cy="97" r="5" fill="#4ade80" />
                    <rect x="130" y="180" width="40" height="25" rx="6" fill="#059669" />
                    <circle cx="150" cy="165" r="18" fill="#fbbf24" />
                    <path d="M132 158 Q150 145 168 158 Q165 148 150 144 Q135 148 132 158Z" fill="#92400e" />
                    <circle cx="144" cy="163" r="2" fill="#92400e" />
                    <circle cx="156" cy="163" r="2" fill="#92400e" />
                    <path d="M145 170 Q150 174 155 170" stroke="#92400e" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M130 188 L110 195 L108 202" stroke="#059669" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M170 188 L190 195 L192 202" stroke="#059669" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
                    <ellipse cx="110" cy="204" rx="8" ry="6" fill="#fbbf24" />
                    <ellipse cx="192" cy="204" rx="8" ry="6" fill="#fbbf24" />
                  </svg>
                </div>
              </div>

              {/* Freelancer profile card */}
              <div className="absolute -left-8 top-10 bg-white rounded-2xl shadow-xl p-4 w-54 border border-gray-50">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-bold text-sm shrink-0">
                    AS
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Ayesha Siddiqui</p>
                    <p className="text-xs text-gray-400">React Developer</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 mb-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-xs text-gray-400 ml-1">5.0 (128)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-600 font-bold text-sm">₹2,500/hr</span>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                    Available
                  </span>
                </div>
              </div>

              {/* Job matched card */}
              <div className="absolute -right-6 bottom-16 bg-white rounded-2xl shadow-xl p-4 w-48 border border-gray-50">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Job Matched!</p>
                    <p className="text-xs text-gray-400">2 min ago</p>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mb-2">UI Designer needed for mobile app</p>
                <div className="flex items-center gap-1.5">
                  <div className="flex -space-x-1.5">
                    {["bg-blue-400", "bg-green-400", "bg-purple-400"].map((c, i) => (
                      <div key={i} className={`w-5 h-5 rounded-full ${c} border-2 border-white`}></div>
                    ))}
                  </div>
                  <span className="text-xs text-gray-400">+8 proposals</span>
                </div>
              </div>

              {/* Success rate badge */}
              <div className="absolute -right-4 top-8 bg-white rounded-2xl shadow-xl p-3 border border-gray-50 text-center">
                <p className="text-2xl font-extrabold text-gray-900 leading-none">98%</p>
                <p className="text-xs text-gray-400 mt-0.5">Success Rate</p>
              </div>
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-16 flex gap-10 flex-wrap">
            {[
              { value: "50K+", label: "Freelancers" },
              { value: "200+", label: "Skills Listed" },
              { value: "₹0", label: "Posting Fee" },
              { value: "4.9★", label: "Avg. Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-extrabold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-400 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trusted By ── */}
      <section className="py-10 border-y border-gray-100 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">
            Trusted by leading companies
          </p>
          <div className="flex items-center justify-center gap-10 flex-wrap">
            {["Infosys", "Wipro", "Razorpay", "PhonePe", "Zomato", "Swiggy", "Meesho"].map((company) => (
              <span
                key={company}
                className="text-lg font-extrabold text-gray-300 tracking-tight hover:text-gray-500 transition-colors cursor-pointer select-none"
              >
                {company}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-3">Browse by Category</h2>
            <p className="text-gray-400 text-lg max-w-xl mx-auto">
              Find skilled professionals across every domain — from tech to creative.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={`/freelancers?category=${cat.slug}`}
                className="group bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-lg hover:border-green-200 hover:-translate-y-1 transition-all duration-200"
              >
                <div className={`w-12 h-12 rounded-xl ${cat.bg} flex items-center justify-center text-2xl mb-4`}>
                  {cat.icon}
                </div>
                <h3 className="font-semibold text-gray-800 text-sm mb-1 group-hover:text-green-700 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-gray-400">{cat.count}</p>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/hire-talent" className="text-green-600 font-semibold text-sm border border-green-200 px-6 py-3 rounded-xl hover:bg-green-50 transition-colors inline-block">
              View All Categories →
            </Link>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white mb-3">Why Choose WinkGetJob?</h2>
            <p className="text-green-100 text-lg max-w-xl mx-auto">
              Built for India&apos;s growing gig economy — protecting and empowering both clients and freelancers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((feat) => (
              <div
                key={feat.title}
                className="bg-white/10 border border-white/20 rounded-2xl p-6 hover:bg-white/20 transition-all duration-200"
              >
                <div className="text-3xl mb-4">{feat.icon}</div>
                <h3 className="text-white font-semibold text-base mb-2">{feat.title}</h3>
                <p className="text-green-100 text-sm leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-3">How It Works</h2>
            <p className="text-gray-400 text-lg">Get started in minutes</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            {steps.map((s, idx) => (
              <div key={s.step} className="relative text-center">
                {idx < 2 && (
                  <div className="hidden md:block absolute top-10 left-3/4 w-1/2 h-0.5 bg-gradient-to-r from-green-200 to-transparent z-0"></div>
                )}
                <div className="relative z-10">
                  <div className="w-20 h-20 mx-auto bg-green-50 border-2 border-green-200 rounded-2xl flex items-center justify-center text-3xl mb-4">
                    {s.icon}
                  </div>
                  <span className="inline-block bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-full mb-3">
                    {s.step}
                  </span>
                  <h3 className="font-bold text-lg text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed max-w-xs mx-auto">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            {/* For clients */}
            <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-3xl p-10 text-white relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">🚀</div>
                <h3 className="text-2xl font-extrabold mb-3">Start Hiring Today</h3>
                <p className="text-green-100 mb-6 text-sm leading-relaxed max-w-xs">
                  Post your first job for free and connect with India&apos;s top freelancers in minutes.
                </p>
                <ul className="space-y-2 mb-8">
                  {["Free to post jobs", "Verified freelancers only", "Pay only when satisfied"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <svg className="w-4 h-4 text-green-200 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/employer/post-job" className="bg-white text-green-700 font-bold px-6 py-3 rounded-xl hover:bg-green-50 transition-colors text-sm inline-block">
                  Post a Job — It&apos;s Free
                </Link>
              </div>
            </div>

            {/* For freelancers */}
            <div className="bg-white/5 border border-white/10 rounded-3xl p-10 text-white relative overflow-hidden">
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/5 rounded-full"></div>
              <div className="relative z-10">
                <div className="text-4xl mb-4">💼</div>
                <h3 className="text-2xl font-extrabold mb-3">Find Work Now</h3>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed max-w-xs">
                  Join 50,000+ freelancers earning on their own terms. Build your profile and get hired today.
                </p>
                <ul className="space-y-2 mb-8">
                  {["Build your portfolio", "Set your own rates", "Get paid on time, every time"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                      <svg className="w-4 h-4 text-green-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href="/register" className="bg-green-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-green-500 transition-colors text-sm inline-block">
                  Create Free Account
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-gray-950 text-gray-400 py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
            <div className="col-span-2 md:col-span-1">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
                  <span className="text-white font-extrabold text-sm">W</span>
                </div>
                <span className="text-lg font-extrabold text-white">
                  Wink<span className="text-green-500">GetJob</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed">
                India&apos;s leading freelance hiring platform — connecting talent with opportunity.
              </p>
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
            <p>© 2026 WinkGetJob. All rights reserved.</p>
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
