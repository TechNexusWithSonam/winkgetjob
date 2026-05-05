import Link from "next/link";

const stats = [
  { value: "50K+", label: "Registered professionals" },
  { value: "12K+", label: "Projects completed" },
  { value: "98%", label: "Client satisfaction" },
  { value: "₹40Cr+", label: "Paid out to freelancers" },
];

const values = [
  { icon: "🤝", title: "Trust First", desc: "Every interaction on WinkGetJob is backed by escrow protection, verified profiles, and transparent reviews." },
  { icon: "⚡", title: "Move Fast", desc: "We build tools that let you find work or hire talent in hours, not weeks." },
  { icon: "🌍", title: "Opportunity for All", desc: "We believe geography shouldn't limit ambition. Anyone in India can access world-class work." },
  { icon: "🔒", title: "Safe & Secure", desc: "Your money and data are protected at every step with industry-standard security." },
];

const team = [
  { name: "Priya Sharma", role: "CEO & Co-Founder", emoji: "👩‍💼", bg: "bg-green-100", text: "text-green-700" },
  { name: "Arjun Mehta", role: "CTO & Co-Founder", emoji: "👨‍💻", bg: "bg-blue-100", text: "text-blue-700" },
  { name: "Sneha Patel", role: "Head of Product", emoji: "👩‍🎨", bg: "bg-purple-100", text: "text-purple-700" },
  { name: "Rohan Das", role: "Head of Growth", emoji: "👨‍📈", bg: "bg-orange-100", text: "text-orange-700" },
  { name: "Kavya Nair", role: "Head of Engineering", emoji: "👩‍🔬", bg: "bg-cyan-100", text: "text-cyan-700" },
  { name: "Vikram Singh", role: "Head of Operations", emoji: "👨‍⚙️", bg: "bg-rose-100", text: "text-rose-700" },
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
              <Link href="/about" className="text-sm font-medium text-green-600 font-semibold transition-colors">About Us</Link>
              <Link href="/blog" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Blog</Link>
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
      <section className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-20 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Our story
          </div>
          <h1 className="text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
            Building India&apos;s most trusted<br />
            <span className="text-green-600">freelance platform</span>
          </h1>
          <p className="text-gray-600 text-lg leading-relaxed max-w-2xl mx-auto">
            WinkGetJob was born from a simple belief — that talent should have no boundaries. We connect skilled professionals with companies across India, making quality work accessible to everyone.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ value, label }) => (
              <div key={label} className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-100">
                <p className="text-4xl font-extrabold text-green-600 mb-1">{value}</p>
                <p className="text-sm text-gray-500 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Our Mission</p>
              <h2 className="text-3xl font-extrabold text-gray-900 mb-6 leading-tight">
                Empowering every Indian professional to work on their own terms
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                We started WinkGetJob because we saw talented people struggling to find work that matched their skills — and businesses struggling to find reliable talent. We believed technology could bridge that gap.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                Today, we're proud to be the platform where thousands of freelancers build sustainable careers and businesses find the expertise they need to grow — all with the protection of our secure payment system.
              </p>
              <Link href="/register" className="inline-flex items-center gap-2 bg-green-600 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:bg-green-700 transition-colors">
                Join WinkGetJob →
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {values.map(({ icon, title, desc }) => (
                <div key={title} className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
                  <span className="text-2xl mb-3 block">{icon}</span>
                  <p className="font-bold text-gray-900 text-sm mb-1.5">{title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50 border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Our Journey</p>
            <h2 className="text-3xl font-extrabold text-gray-900">How we got here</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-px bg-green-200" />
            <div className="space-y-8">
              {milestones.map(({ year, event }, i) => (
                <div key={year} className="flex gap-6 items-start">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 z-10 text-xs font-extrabold ${i === milestones.length - 1 ? "bg-green-600 text-white" : "bg-white border-2 border-green-300 text-green-700"}`}>
                    {year.slice(2)}
                  </div>
                  <div className="bg-white rounded-2xl border border-gray-100 p-5 flex-1 shadow-sm">
                    <p className="text-xs font-semibold text-green-600 mb-1">{year}</p>
                    <p className="text-sm text-gray-700 leading-relaxed">{event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">The Team</p>
            <h2 className="text-3xl font-extrabold text-gray-900">Meet the people behind WinkGetJob</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5">
            {team.map(({ name, role, emoji, bg, text }) => (
              <div key={name} className="text-center">
                <div className={`w-16 h-16 rounded-2xl ${bg} flex items-center justify-center text-3xl mx-auto mb-3`}>
                  {emoji}
                </div>
                <p className="font-semibold text-gray-900 text-sm">{name}</p>
                <p className={`text-xs font-medium mt-0.5 ${text}`}>{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-green-600 to-emerald-700 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold mb-4">Ready to get started?</h2>
          <p className="text-green-100 mb-8">Join 50,000+ professionals already using WinkGetJob.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="bg-white text-green-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-green-50 transition-colors text-sm">
              Find Work
            </Link>
            <Link href="/register" className="bg-green-500 text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-green-400 transition-colors text-sm border border-green-400">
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
