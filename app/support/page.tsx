"use client";

import { useState } from "react";
import Link from "next/link";
import FaqsSection from "../components/FaqsSection";

const contactOptions = [
  {
    icon: "💬",
    title: "Live Chat",
    desc: "Get instant help from our support team. Available Mon–Fri, 9 AM – 9 PM IST.",
    action: "Start Chat",
    color: "bg-green-600 hover:bg-green-700 text-white",
    available: true,
  },
  {
    icon: "📧",
    title: "Email Support",
    desc: "Send us a detailed message and we'll respond within 4 business hours.",
    action: "Send Email",
    color: "bg-white border border-gray-200 hover:bg-gray-50 text-gray-800",
    available: true,
  },
  {
    icon: "📞",
    title: "Phone Support",
    desc: "Talk to a support specialist directly. Available for Pro plan users.",
    action: "+91 1800-XXX-XXXX",
    color: "bg-white border border-gray-200 hover:bg-gray-50 text-gray-800",
    available: false,
  },
];

type TicketForm = {
  name: string;
  email: string;
  role: "seeker" | "employer" | "";
  subject: string;
  category: string;
  message: string;
};

const TICKET_CATEGORIES = [
  "Account & Login",
  "Payments & Billing",
  "Job Posting",
  "Proposals & Applications",
  "Dispute Resolution",
  "Technical Issue",
  "Other",
];

export default function SupportPage() {
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState<TicketForm>({
    name: "", email: "", role: "", subject: "", category: "", message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
              <span className="text-white font-extrabold text-sm">W</span>
            </div>
            <span className="text-xl font-extrabold text-gray-900">
              Wink<span className="text-green-600">GetJob</span>
            </span>
          </Link>
          <div className="flex items-center gap-3">
            <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors px-3 py-2">
              Sign In
            </Link>
            <Link href="/register" className="text-sm font-semibold bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-16 border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Support team online
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">How can we help?</h1>
          <p className="text-gray-600 leading-relaxed mb-8">
            Search our knowledge base, browse FAQs, or contact our team directly.
          </p>
          {/* Search */}
          <div className="relative max-w-lg mx-auto">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search for answers… e.g. 'reset password', 'refund'"
              className="w-full pl-11 pr-4 py-3.5 rounded-2xl border border-gray-200 bg-white shadow-sm text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* Contact options */}
        <section>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-8 text-center">Contact Us</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {contactOptions.map((opt) => (
              <div key={opt.title} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 flex flex-col items-start gap-4 hover:shadow-md transition-shadow">
                <div className="text-3xl">{opt.icon}</div>
                <div>
                  <p className="font-bold text-gray-900 text-base">{opt.title}</p>
                  <p className="text-sm text-gray-500 mt-1">{opt.desc}</p>
                </div>
                <button
                  className={`mt-auto px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${opt.color} ${!opt.available ? "opacity-60 cursor-not-allowed" : ""}`}
                  disabled={!opt.available}
                >
                  {opt.action}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-extrabold text-gray-900">Frequently Asked Questions</h2>
            {search && (
              <button onClick={() => setSearch("")} className="text-sm text-green-600 font-medium hover:underline">
                Clear search
              </button>
            )}
          </div>

          <FaqsSection variant="support" search={search} />
        </section>

        {/* Support ticket form */}
        <section>
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-extrabold text-gray-900 mb-2">Submit a Support Ticket</h2>
              <p className="text-gray-500 text-sm">Can&apos;t find what you&apos;re looking for? Send us a message and we&apos;ll get back to you within 4 hours.</p>
            </div>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-3xl p-10 text-center">
                <div className="text-5xl mb-4">✅</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Ticket submitted!</h3>
                <p className="text-gray-600 text-sm mb-6">
                  We&apos;ve received your message and will respond to <span className="font-semibold">{form.email}</span> within 4 business hours.
                </p>
                <p className="text-xs text-gray-400 mb-6">Reference ID: #WGJ-{Math.floor(Math.random() * 90000) + 10000}</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", role: "", subject: "", category: "", message: "" }); }}
                  className="text-sm font-semibold text-green-600 hover:underline"
                >
                  Submit another ticket
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-3xl shadow-sm p-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name</label>
                    <input
                      type="text" name="name" required value={form.name}
                      onChange={handleChange} placeholder="John Doe"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address</label>
                    <input
                      type="email" name="email" required value={form.email}
                      onChange={handleChange} placeholder="you@example.com"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Account type</label>
                    <select
                      name="role" value={form.role} onChange={handleChange} required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition appearance-none"
                    >
                      <option value="">Select…</option>
                      <option value="seeker">Job Seeker</option>
                      <option value="employer">Employer</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Category</label>
                    <select
                      name="category" value={form.category} onChange={handleChange} required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition appearance-none"
                    >
                      <option value="">Select a category…</option>
                      {TICKET_CATEGORIES.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                  <input
                    type="text" name="subject" required value={form.subject}
                    onChange={handleChange} placeholder="Brief summary of your issue"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                  <textarea
                    name="message" rows={5} required value={form.message}
                    onChange={handleChange}
                    placeholder="Please describe your issue in detail. Include any relevant IDs, error messages, or screenshots."
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                  />
                  <p className="text-xs text-gray-400 mt-1.5 text-right">{form.message.length} / 1000</p>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all shadow-sm shadow-green-200"
                >
                  Submit Ticket
                </button>

                <p className="text-center text-xs text-gray-400">
                  Typical response time: <span className="font-semibold text-gray-600">under 4 hours</span> · Mon–Fri 9 AM – 9 PM IST
                </p>
              </form>
            )}
          </div>
        </section>

        {/* Quick links */}
        <section className="border-t border-gray-100 pt-16">
          <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Other helpful links</h2>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms of Service", href: "/terms-of-service" },
              { label: "Browse Jobs", href: "/jobs" },
              { label: "Register as Job Seeker", href: "/register" },
              { label: "Register as Employer", href: "/register" },
            ].map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="px-4 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:border-green-400 hover:text-green-700 hover:bg-green-50 transition-colors"
              >
                {label}
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© 2026 WinkGetJob Technologies Pvt. Ltd.</p>
          <div className="flex items-center gap-6">
            <Link href="/terms-of-service" className="text-sm text-gray-500 hover:text-green-600 transition-colors">Terms of Service</Link>
            <Link href="/privacy-policy" className="text-sm text-gray-500 hover:text-green-600 transition-colors">Privacy Policy</Link>
            <Link href="/support" className="text-sm text-green-600 font-medium">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
