import Link from "next/link";
import Navbar from "./components/Navbar";
import HeroSearch from "./components/HeroSearch";
import HeroImageSlider from "./components/HeroImageSlider";
import TopRatedFreelancers from "./components/TopRatedFreelancers";
import TrustedCompanies from "./components/TrustedCompanies";
import BrowseCategories from "./components/BrowseCategories";
import DiscoverPaths from "./components/DiscoverPaths";
import { getPublicStats } from "./lib/data";

const features = [
  {
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80",
    title: "Escrow Payment Security",
    desc: "Your payment is held safely in escrow until work is completed and approved by you.",
  },
  {
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&q=80",
    title: "Flexible Hiring Models",
    desc: "Hire hourly, weekly, or on fixed-price contracts — whatever fits your project best.",
  },
  {
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80",
    title: "Real-time Progress Tracking",
    desc: "Track milestones, deliverables, and time logs from a single unified dashboard.",
  },
  {
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80",
    title: "Ratings & Reviews",
    desc: "Make confident decisions with verified reviews and ratings from real clients.",
  },
];

const steps = [
  {
    step: "01",
    title: "Post a Job",
    desc: "Describe your project, set your budget, and let top freelancers come to you.",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&q=80",
  },
  {
    step: "02",
    title: "Review Proposals",
    desc: "Get matched with verified freelancers — review profiles, portfolios, and ratings.",
    image: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=600&q=80",
  },
  {
    step: "03",
    title: "Hire & Collaborate",
    desc: "Start working with your chosen freelancer under full payment protection.",
    image: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80",
  },
];

export default async function Home() {
  const stats = getPublicStats();
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative bg-gradient-to-br from-green-50 via-white to-emerald-50 pt-12 pb-20 sm:pt-20 sm:pb-28 overflow-hidden">
        {/* Decorative background */}
        <div className="pointer-events-none absolute -top-24 -right-16 w-[28rem] h-[28rem] bg-green-200/40 rounded-full blur-3xl"></div>
        <div className="pointer-events-none absolute -bottom-32 -left-20 w-96 h-96 bg-emerald-200/40 rounded-full blur-3xl"></div>
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{ backgroundImage: "radial-gradient(circle, #059669 1px, transparent 1px)", backgroundSize: "28px 28px" }}
        ></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 bg-white shadow-sm ring-1 ring-green-100 text-green-700 text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse shrink-0"></span>
                Trusted by 50,000+ businesses across India
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.08] tracking-tight mb-6">
                Find the right
                <span className="relative inline-block ml-2 sm:ml-3">
                  <span className="relative z-10 bg-gradient-to-r from-green-600 to-emerald-500 bg-clip-text text-transparent">
                    freelancer
                  </span>
                  <svg className="absolute left-0 -bottom-1 w-full h-3 text-green-300" viewBox="0 0 200 12" preserveAspectRatio="none" fill="none">
                    <path d="M2 9C40 2 160 2 198 9" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="block">for your job</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 mb-8 leading-relaxed max-w-md">
                Hire hourly, weekly, or long-term professionals — fast and hassle-free.
                Connect with top talent across 200+ skills.
              </p>

              {/* Search Bar */}
              <HeroSearch />

              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm text-gray-600">Popular:</span>
                {["React Developer", "UI Designer", "Content Writer", "SEO Expert"].map((tag) => (
                  <button
                    key={tag}
                    className="text-xs sm:text-sm text-green-700 bg-green-50 hover:bg-green-100 hover:shadow-sm hover:-translate-y-0.5 px-3 py-1 rounded-full transition-all duration-200"
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Right — hero image + floating cards (desktop only) */}
            <div className="relative hidden lg:block">
              <HeroImageSlider />

              {/* Freelancer profile card */}
              <div className="animate-float absolute -left-8 top-10 bg-white rounded-2xl shadow-2xl shadow-gray-900/10 ring-1 ring-black/5 p-4 w-56 hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 ring-2 ring-white shadow-sm flex items-center justify-center text-white font-bold text-sm shrink-0">
                    AS
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate">Ayesha Siddiqui</p>
                    <p className="text-xs text-gray-500">React Developer</p>
                  </div>
                </div>
                <div className="flex items-center gap-0.5 mb-3">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <svg key={i} className="w-3 h-3 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-xs text-gray-500 ml-1">5.0 (128)</span>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-green-600 font-bold text-sm">₹2,500/hr</span>
                  <span className="inline-flex items-center gap-1 text-xs bg-green-50 text-green-700 px-2 py-0.5 rounded-full font-medium">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full shrink-0"></span>
                    Available
                  </span>
                </div>
              </div>

              {/* Job matched card */}
              <div className="animate-float-delayed absolute -right-6 bottom-16 bg-white rounded-2xl shadow-2xl shadow-gray-900/10 ring-1 ring-black/5 p-4 w-52 hover:shadow-2xl hover:-translate-y-0.5 transition-all duration-300">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center shrink-0">
                    <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-gray-900">Job Matched!</p>
                    <p className="text-xs text-gray-500">2 min ago</p>
                  </div>
                </div>
                <p className="text-xs text-gray-600 mb-3 leading-relaxed">UI Designer needed for mobile app</p>
                <div className="flex items-center gap-1.5 pt-3 border-t border-gray-100">
                  <div className="flex -space-x-1.5">
                    {["bg-blue-400", "bg-green-400", "bg-purple-400"].map((c, i) => (
                      <div key={i} className={`w-5 h-5 rounded-full ${c} ring-2 ring-white`}></div>
                    ))}
                  </div>
                  <span className="text-xs text-gray-500">+8 proposals</span>
                </div>
              </div>

              {/* Success rate badge */}
              <div className="animate-float absolute -right-4 top-8 bg-white rounded-2xl shadow-2xl shadow-gray-900/10 ring-1 ring-black/5 px-4 py-3 flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                  <svg className="w-4 h-4 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <div>
                  <p className="text-xl font-extrabold text-gray-900 leading-none">98%</p>
                  <p className="text-xs text-gray-500 mt-0.5 whitespace-nowrap">Success Rate</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip — full width */}
      <section className="bg-white border-y border-gray-100 py-4 sm:py-5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 sm:grid-cols-4 sm:divide-x divide-gray-100 gap-y-4">
            {[
              { value: stats.totalFreelancers >= 1000 ? `${(stats.totalFreelancers / 1000).toFixed(1)}K+` : `${stats.totalFreelancers}+`, label: "Freelancers" },
              { value: `${stats.categoriesCount}+`, label: "Skills Listed" },
              { value: "₹0", label: "Posting Fee" },
              { value: `${stats.avgRating}★`, label: "Avg. Rating" },
            ].map((stat) => (
              <div key={stat.label} className="text-center sm:px-4">
                <p className="text-lg sm:text-xl font-extrabold text-gray-900">{stat.value}</p>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Discover: Hire or Find Work ── */}
      <DiscoverPaths />

      {/* ── Trusted By ── */}
      <TrustedCompanies />

      {/* ── Categories ── */}
      <BrowseCategories />

      {/* ── Top Rated Freelancers ── */}
      <TopRatedFreelancers />

      {/* ── Features ── */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-green-600 to-emerald-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">Why Choose WinkGetJob?</h2>
            <p className="text-white/90 text-base sm:text-lg max-w-xl mx-auto">
              Built for India&apos;s growing gig economy — protecting and empowering both clients and freelancers.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {features.map((feat) => (
              <div
                key={feat.title}
                className="bg-white/10 border border-white/20 rounded-2xl overflow-hidden hover:bg-white/20 transition-all duration-200"
              >
                <div className="h-32 sm:h-36 w-full bg-cover bg-center" style={{ backgroundImage: `url('${feat.image}')` }} />
                <div className="p-5 sm:p-6">
                  <h3 className="text-white font-semibold text-sm sm:text-base mb-2">{feat.title}</h3>
                  <p className="text-white/90 text-sm leading-relaxed">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-12 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3">How It Works</h2>
            <p className="text-gray-600 text-base sm:text-lg">Get started in minutes</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10">
            {steps.map((s, idx) => (
              <div key={s.step} className="relative text-center">
                {idx < 2 && (
                  <div className="hidden sm:block absolute top-12 left-3/4 w-1/2 h-0.5 bg-gradient-to-r from-green-200 to-transparent z-0"></div>
                )}
                <div className="relative z-10">
                  <div
                    className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full border-2 border-green-200 bg-cover bg-center mb-4"
                    style={{ backgroundImage: `url('${s.image}')` }}
                  />
                  <span className="inline-block bg-green-600 text-white text-xs font-bold px-2.5 py-1 rounded-full mb-3">
                    {s.step}
                  </span>
                  <h3 className="font-bold text-base sm:text-lg text-gray-900 mb-2">{s.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-12 sm:py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-4 sm:gap-6">
            {/* For clients */}
            <div className="rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1552664730-d307ca884978?w=1000&q=80')" }}>
              <div className="absolute inset-0 bg-gradient-to-br from-green-600/95 to-emerald-700/90"></div>
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/10 rounded-full"></div>
              <div className="relative z-10">
                <div className="text-3xl sm:text-4xl mb-4">🚀</div>
                <h3 className="text-xl sm:text-2xl font-extrabold mb-3">Start Hiring Today</h3>
                <p className="text-white/90 mb-6 text-sm leading-relaxed max-w-xs">
                  Post your first job for free and connect with India&apos;s top freelancers in minutes.
                </p>
                <ul className="space-y-2 mb-6 sm:mb-8">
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
            <div className="border border-white/10 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=1000&q=80')" }}>
              <div className="absolute inset-0 bg-gray-900/85"></div>
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-white/5 rounded-full"></div>
              <div className="relative z-10">
                <div className="text-3xl sm:text-4xl mb-4">💼</div>
                <h3 className="text-xl sm:text-2xl font-extrabold mb-3">Find Work Now</h3>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed max-w-xs">
                  Join 50,000+ freelancers earning on their own terms. Build your profile and get hired today.
                </p>
                <ul className="space-y-2 mb-6 sm:mb-8">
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
      <footer className="bg-gray-950 text-gray-400 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8 sm:mb-10">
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
                <li><Link href="/freelancers" className="hover:text-green-400 transition-colors">Browse Freelancers</Link></li>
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
            <div className="flex items-center gap-4 sm:gap-6 flex-wrap justify-center">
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
