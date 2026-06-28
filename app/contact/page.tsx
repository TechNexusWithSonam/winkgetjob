"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

const contactInfo = [
  {
    icon: "📧",
    title: "Email Us",
    detail: "hello@winkgetjob.com",
    sub: "We reply within 4 business hours",
    bg: "bg-green-50",
    border: "border-green-100",
    accent: "text-green-600",
  },
  {
    icon: "📞",
    title: "Call Us",
    detail: "+91 80-4567-8910",
    sub: "Mon–Fri, 9 AM – 9 PM IST",
    bg: "bg-blue-50",
    border: "border-blue-100",
    accent: "text-blue-600",
  },
  {
    icon: "📍",
    title: "Visit Us",
    detail: "Bengaluru, Karnataka",
    sub: "91Springboard, Koramangala",
    bg: "bg-purple-50",
    border: "border-purple-100",
    accent: "text-purple-600",
  },
  {
    icon: "💬",
    title: "Live Chat",
    detail: "Start a conversation",
    sub: "Available on weekdays",
    bg: "bg-orange-50",
    border: "border-orange-100",
    accent: "text-orange-600",
  },
];

const DEPARTMENT_API: Record<string, string> = {
  general: "General",
  support: "Technical Support",
  billing: "Billing",
  partnerships: "Partnerships",
  press: "Press",
  careers: "Careers",
};

const departments = [
  { value: "", label: "Select a department…" },
  { value: "general", label: "General Enquiry" },
  { value: "support", label: "Technical Support" },
  { value: "billing", label: "Billing & Payments" },
  { value: "partnerships", label: "Partnerships" },
  { value: "press", label: "Press & Media" },
  { value: "careers", label: "Careers" },
];

function normalizePhone(value: string) {
  return value.replace(/\D/g, "").slice(0, 10);
}

type Form = {
  name: string;
  email: string;
  phone: string;
  department: string;
  subject: string;
  message: string;
};

export default function ContactPage() {
  const [form, setForm] = useState<Form>({
    name: "", email: "", phone: "", department: "", subject: "", message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "phone" ? normalizePhone(value) : value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    if (form.phone && form.phone.length !== 10) {
      setError("Phone must be a 10-digit number.");
      setLoading(false);
      return;
    }
    const department = DEPARTMENT_API[form.department];
    if (!department) {
      setError("Please select a department.");
      setLoading(false);
      return;
    }
    try {
      const res = await fetch("/api/v1/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, department, phone: form.phone || undefined }),
      });
      const data = await res.json();
      if (data.success) {
        setTicketId(data.data?.ticketId ?? "");
        setSubmitted(true);
      } else {
        setError(data.error?.message || "Failed to send message. Please try again.");
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-8 sm:py-16 border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            We&apos;re here to help
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Get in Touch</h1>
          <p className="text-gray-500 text-base max-w-lg mx-auto">
            Have a question, partnership idea, or just want to say hello? We&apos;d love to hear from you.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
        {/* Contact cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10 sm:mb-16">
          {contactInfo.map(({ icon, title, detail, sub, bg, border, accent }) => (
            <div key={title} className={`${bg} border ${border} rounded-2xl p-5 flex flex-col gap-2`}>
              <span className="text-2xl">{icon}</span>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{title}</p>
              <p className={`font-bold text-sm ${accent}`}>{detail}</p>
              <p className="text-xs text-gray-400">{sub}</p>
            </div>
          ))}
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-2xl font-extrabold text-gray-900 mb-3">Let&apos;s talk</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                Whether you&apos;re a freelancer looking for help, an employer with a hiring question, or a company interested in partnering with us — we&apos;re happy to chat.
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-lg shrink-0">🤝</div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Partnerships</p>
                  <p className="text-sm text-gray-500 mt-0.5">Interested in integrating or co-marketing with WinkGetJob? Write to <a href="mailto:partners@winkgetjob.com" className="text-green-600 hover:underline">partners@winkgetjob.com</a></p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-lg shrink-0">📰</div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Press & Media</p>
                  <p className="text-sm text-gray-500 mt-0.5">For interviews, press kits, or media inquiries write to <a href="mailto:press@winkgetjob.com" className="text-green-600 hover:underline">press@winkgetjob.com</a></p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-lg shrink-0">💼</div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">Careers</p>
                  <p className="text-sm text-gray-500 mt-0.5">Passionate about the future of work? Check our openings at <a href="mailto:careers@winkgetjob.com" className="text-green-600 hover:underline">careers@winkgetjob.com</a></p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
              <p className="font-semibold text-gray-800 text-sm mb-1">Need technical support?</p>
              <p className="text-sm text-gray-500 mb-3">Visit our Support Centre for faster help with account or payment issues.</p>
              <Link href="/support" className="text-sm font-semibold text-green-600 hover:underline">
                Go to Support Centre →
              </Link>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-green-50 border border-green-200 rounded-3xl p-6 sm:p-12 text-center h-full flex flex-col items-center justify-center gap-4">
                <div className="text-5xl">🎉</div>
                <h3 className="text-xl font-bold text-gray-900">Message sent!</h3>
                <p className="text-gray-500 text-sm max-w-sm">
                  Thanks for reaching out, <span className="font-semibold">{form.name}</span>. We&apos;ll get back to you at <span className="font-semibold">{form.email}</span> within 4 business hours.
                </p>
                {ticketId && (
                  <p className="text-xs text-gray-400 bg-white border border-gray-200 rounded-lg px-3 py-1.5">
                    Ticket ID: <span className="font-mono font-semibold text-gray-600">{ticketId}</span>
                  </p>
                )}
                <button
                  onClick={() => { setSubmitted(false); setTicketId(""); setForm({ name: "", email: "", phone: "", department: "", subject: "", message: "" }); }}
                  className="mt-2 text-sm font-semibold text-green-600 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-3xl shadow-sm p-8 space-y-5">
                <h3 className="text-lg font-bold text-gray-900">Send us a message</h3>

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
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone <span className="text-gray-400 font-normal">(optional)</span></label>
                    <input
                      type="tel" name="phone" value={form.phone}
                      onChange={handleChange} placeholder="10-digit mobile number"
                      maxLength={10} inputMode="numeric"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Department</label>
                    <select
                      name="department" value={form.department} onChange={handleChange} required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition appearance-none"
                    >
                      {departments.map((d) => (
                        <option key={d.value} value={d.value} disabled={d.value === ""}>{d.label}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
                  <input
                    type="text" name="subject" required value={form.subject}
                    onChange={handleChange} placeholder="How can we help you?"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
                  <textarea
                    name="message" rows={5} required value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your enquiry…"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition resize-none"
                  />
                  <p className="text-right text-xs text-gray-400 mt-1">{form.message.length} / 1000</p>
                </div>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all shadow-sm shadow-green-200 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending…" : "Send Message"}
                </button>

                <p className="text-center text-xs text-gray-400">
                  We typically respond within <span className="font-semibold text-gray-600">4 business hours</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-400 py-14 mt-8">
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
