import Link from "next/link";
import Navbar from "../components/Navbar";
import AnimatedCounter from "../components/AnimatedCounter";
import TeamSection from "../components/TeamSection";
import TestimonialsSection from "../components/TestimonialsSection";

const stats = [
  { value: 50, suffix: "K+", label: "Registered professionals" },
  { value: 12, suffix: "K+", label: "Projects completed" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
  { value: 40, prefix: "₹", suffix: "Cr+", label: "Paid out to freelancers" },
];

const values = [
  { icon: "🤝", title: "Trust First", desc: "Every interaction on WinkGetJob is backed by escrow protection, verified profiles, and transparent reviews.", color: "from-green-50 to-emerald-50 text-green-600" },
  { icon: "⚡", title: "Move Fast", desc: "We build tools that let you find work or hire talent in hours, not weeks.", color: "from-amber-50 to-orange-50 text-amber-600" },
  { icon: "🌍", title: "Opportunity for All", desc: "We believe geography shouldn't limit ambition. Anyone in India can access world-class work.", color: "from-blue-50 to-cyan-50 text-blue-600" },
  { icon: "🔒", title: "Safe & Secure", desc: "Your money and data are protected at every step with industry-standard security.", color: "from-purple-50 to-violet-50 text-purple-600" },
  { icon: "❤️", title: "People First", desc: "Behind every project is a person — we design our platform around real needs, not just metrics.", color: "from-rose-50 to-pink-50 text-rose-600" },
  { icon: "🚀", title: "Relentless Growth", desc: "We're never done improving — for our freelancers, our clients, and the platform itself.", color: "from-teal-50 to-emerald-50 text-teal-600" },
];

const achievements = [
  { icon: "🏆", title: "Best Fintech-Enabled Startup, 2024", desc: "Recognised by StartupIndia for innovation in gig-economy payments." },
  { icon: "📰", title: "Featured in YourStory, Forbes India & ET", desc: "Our journey has been covered by India's leading business publications." },
  { icon: "🛡️", title: "ISO 27001 Certified", desc: "Bank-grade security and data protection across our entire platform." },
  { icon: "⭐", title: "4.9 / 5 Average Rating", desc: "Consistently rated among the highest freelance platforms in India." },
];

const milestones = [
  { year: "2022", event: "WinkGetJob founded in Bengaluru with a vision to democratise freelance work in India." },
  { year: "2023", event: "Reached 10,000 registered users and launched escrow payment protection." },
  { year: "2024", event: "Expanded to 28 states, crossed ₹10 Cr in total payouts, raised Seed funding." },
  { year: "2025", event: "Launched enterprise hiring, mobile app, and skills verification system." },
  { year: "2026", event: "50,000+ professionals. Building the future of work in India." },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gray-950 pt-16 pb-28 sm:pt-24 sm:pb-40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&q=80"
          alt="Team collaborating in a modern office"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-gray-950/70 via-gray-950/80 to-gray-950" />
        <div className="pointer-events-none absolute -top-24 -right-16 w-[28rem] h-[28rem] bg-green-500/20 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm ring-1 ring-white/20 text-green-300 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse shrink-0" />
            Our story
          </div>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
            Building India&apos;s most trusted
            <br />
            <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">freelance platform</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
            WinkGetJob was born from a simple belief — that talent should have no boundaries. We connect skilled professionals with companies across India, making quality work accessible to everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="bg-green-600 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-green-500 hover:-translate-y-0.5 transition-all duration-200 text-sm shadow-lg shadow-green-900/40">
              Join WinkGetJob
            </Link>
            <Link href="/jobs" className="bg-white/10 backdrop-blur-sm ring-1 ring-white/20 text-white font-semibold px-7 py-3.5 rounded-xl hover:bg-white/20 hover:-translate-y-0.5 transition-all duration-200 text-sm">
              Explore Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* ── Floating stats card ── */}
      <section className="relative px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto -mt-16 sm:-mt-20 relative z-10">
          <div className="bg-white rounded-3xl shadow-2xl shadow-gray-900/10 ring-1 ring-black/5 grid grid-cols-2 md:grid-cols-4 divide-y divide-x sm:divide-y-0 divide-gray-100">
            {stats.map(({ value, prefix, suffix, label }) => (
              <div key={label} className="text-center p-6 sm:p-8 hover:bg-gray-50/60 transition-colors rounded-3xl">
                <p className="text-2xl sm:text-4xl font-extrabold text-green-600 mb-1">
                  <AnimatedCounter value={value} prefix={prefix} suffix={suffix} />
                </p>
                <p className="text-xs sm:text-sm text-gray-500 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Our Story ── */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="pointer-events-none absolute -top-6 -left-6 w-40 h-40 bg-green-100 rounded-full blur-2xl" />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80"
                alt="WinkGetJob founding team working together"
                className="relative w-full h-[420px] object-cover rounded-[2rem] shadow-xl ring-1 ring-black/5"
              />
              <div className="absolute -bottom-6 -right-4 sm:-right-8 bg-white rounded-2xl shadow-2xl shadow-gray-900/10 ring-1 ring-black/5 px-5 py-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-green-100 flex items-center justify-center text-lg shrink-0">🌱</div>
                <div>
                  <p className="text-sm font-bold text-gray-900 leading-none">Since 2022</p>
                  <p className="text-xs text-gray-500 mt-1">Founded in Bengaluru</p>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Our Story</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Empowering every Indian professional to work on their own terms
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We started WinkGetJob because we saw talented people struggling to find work that matched their skills — and businesses struggling to find reliable talent. We believed technology could bridge that gap.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Today, we&apos;re proud to be the platform where thousands of freelancers build sustainable careers and businesses find the expertise they need to grow — all with the protection of our secure payment system.
              </p>
              <Link href="/register" className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-green-700 hover:-translate-y-0.5 transition-all duration-200 shadow-lg shadow-green-900/10">
                Join WinkGetJob →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Mission & Vision ── */}
      <section className="py-16 sm:py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">What Drives Us</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Mission &amp; Vision</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            <div className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 h-80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=900&q=80"
                alt="Freelancer focused at work"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/90 via-green-900/40 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center text-2xl mb-4">🎯</div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">Our Mission</h3>
                <p className="text-green-50 text-sm leading-relaxed">
                  To give every skilled Indian professional access to meaningful work, and every business access to trusted talent — with zero friction and zero risk.
                </p>
              </div>
            </div>
            <div className="group relative rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 h-80">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&q=80"
                alt="City skyline representing future growth"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/90 via-gray-950/40 to-transparent" />
              <div className="absolute inset-0 p-8 flex flex-col justify-end">
                <div className="w-12 h-12 rounded-xl bg-white/15 backdrop-blur-sm flex items-center justify-center text-2xl mb-4">🔭</div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white mb-2">Our Vision</h3>
                <p className="text-gray-100 text-sm leading-relaxed">
                  To become the default way India works — a future where geography, background, and connections no longer decide who gets opportunity.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Our Values</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">What we stand for</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
            {values.map(({ icon, title, desc, color }) => (
              <div
                key={title}
                className="group bg-white border border-gray-100 rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-xl hover:-translate-y-1 hover:border-green-100 transition-all duration-300"
              >
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300`}>
                  {icon}
                </div>
                <p className="font-bold text-gray-900 text-base mb-2">{title}</p>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-16 sm:py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Our Journey</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">How we got here</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 sm:left-1/2 sm:-translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-green-300 via-green-200 to-transparent" />
            <div className="space-y-10 sm:space-y-14">
              {milestones.map(({ year, event }, i) => {
                const isLast = i === milestones.length - 1;
                const alignRight = i % 2 === 1;
                return (
                  <div
                    key={year}
                    className={`relative flex items-start gap-6 sm:gap-0 ${alignRight ? "sm:flex-row-reverse" : "sm:flex-row"}`}
                  >
                    <div
                      className={`hidden sm:block sm:w-1/2 ${alignRight ? "sm:pl-10 text-left" : "sm:pr-10 text-right"}`}
                    >
                      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 inline-block text-left">
                        <p className="text-xs font-semibold text-green-600 mb-1">{year}</p>
                        <p className="text-sm text-gray-700 leading-relaxed">{event}</p>
                      </div>
                    </div>

                    <div
                      className={`absolute left-6 sm:left-1/2 sm:-translate-x-1/2 w-12 h-12 rounded-full flex items-center justify-center shrink-0 z-10 text-xs font-extrabold ring-4 ring-gray-50 ${
                        isLast ? "bg-green-600 text-white" : "bg-white border-2 border-green-300 text-green-700"
                      }`}
                    >
                      {year.slice(2)}
                    </div>

                    <div className="sm:hidden pl-16 w-full">
                      <div className="bg-white rounded-2xl border border-gray-100 p-5 shadow-sm">
                        <p className="text-xs font-semibold text-green-600 mb-1">{year}</p>
                        <p className="text-sm text-gray-700 leading-relaxed">{event}</p>
                      </div>
                    </div>

                    <div className="hidden sm:block sm:w-1/2" />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Achievements ── */}
      <section className="py-16 sm:py-24 bg-gradient-to-br from-gray-950 via-gray-900 to-green-950 relative overflow-hidden">
        <div className="pointer-events-none absolute -top-24 -left-16 w-[28rem] h-[28rem] bg-green-500/10 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-16 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-12 sm:mb-16">
            <p className="text-xs font-semibold text-green-400 uppercase tracking-widest mb-3">Recognition</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Key achievements</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {achievements.map(({ icon, title, desc }) => (
              <div
                key={title}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="text-3xl mb-4 block">{icon}</span>
                <p className="font-bold text-white text-sm mb-2 leading-snug">{title}</p>
                <p className="text-xs text-gray-400 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <TeamSection />

      {/* ── Testimonials ── */}
      <TestimonialsSection />

      {/* ── CTA ── */}
      <section className="relative py-16 sm:py-24 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&q=80"
          alt="Freelancer at work"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-green-700/95 to-emerald-800/90" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Ready to get started?</h2>
          <p className="text-green-100 mb-8 text-base sm:text-lg">Join 50,000+ professionals already using WinkGetJob.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/jobs" className="bg-white text-green-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-green-50 hover:-translate-y-0.5 transition-all duration-200 text-sm shadow-lg">
              Find Work
            </Link>
            <Link href="/hire-talent" className="bg-green-500/90 backdrop-blur-sm text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-green-400 hover:-translate-y-0.5 transition-all duration-200 text-sm border border-green-400/60">
              Hire Talent
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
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
