"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";

/* ── Icons ─────────────────────────────────────────────────────────── */

function Icon({ path, className = "w-5 h-5" }: { path: string; className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d={path} />
    </svg>
  );
}

const ICONS = {
  mail: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  phone:
    "M3 5a2 2 0 012-2h2.28a1 1 0 01.98.8l1.06 4.24a1 1 0 01-.5 1.11l-1.6.8a11.05 11.05 0 006.06 6.06l.8-1.6a1 1 0 011.11-.5l4.24 1.06a1 1 0 01.8.98V19a2 2 0 01-2 2h-1C8.72 21 3 15.28 3 8V5z",
  pin: "M17.66 17.66L13.41 21.9a2 2 0 01-2.83 0l-4.24-4.24a8 8 0 1111.32 0zM12 11a2 2 0 100-4 2 2 0 000 4z",
  chat: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.86 9.86 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  clock: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
  check: "M5 13l4 4L19 7",
  chevron: "M19 9l-7 7-7-7",
  send: "M14 5l7 7m0 0l-7 7m7-7H3",
  building: "M3 21h18M5 21V5a2 2 0 012-2h10a2 2 0 012 2v16M9 9h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1M9 21v-4a1 1 0 011-1h4a1 1 0 011 1v4",
  shield: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  users: "M17 20h5v-2a4 4 0 00-3-3.87M9 20H4v-2a4 4 0 013-3.87m5-2.13a4 4 0 100-8 4 4 0 000 8zm6 0a4 4 0 10-3.2-6.4",
  star: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.446a1 1 0 00-.364 1.118l1.287 3.959c.299.921-.755 1.688-1.539 1.118l-3.368-2.446a1 1 0 00-1.176 0l-3.368 2.446c-.783.57-1.838-.197-1.539-1.118l1.287-3.959a1 1 0 00-.364-1.118L2.063 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.958z",
  arrowUpRight: "M7 17L17 7M17 7H8m9 0v9",
};

function TwitterIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.9 2H22l-7.6 8.7L23.3 22h-7l-5.5-6.7L4.5 22H1.4l8.1-9.3L1 2h7.2l5 6.1L18.9 2zm-1.2 18h1.7L7.4 4H5.6l12.1 16z" />
    </svg>
  );
}
function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M4.98 3.5C4.98 4.88 3.87 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.24 8.24h4.5V23h-4.5V8.24zM8.5 8.24h4.32v2.02h.06c.6-1.14 2.07-2.34 4.26-2.34 4.56 0 5.4 3 5.4 6.9V23h-4.5v-6.9c0-1.65-.03-3.77-2.3-3.77-2.3 0-2.65 1.8-2.65 3.65V23h-4.5V8.24z" />
    </svg>
  );
}
function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 12a10 10 0 10-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0022 12z" />
    </svg>
  );
}
function YoutubeIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.4 3.5 12 3.5 12 3.5s-7.4 0-9.4.6A3 3 0 00.5 6.2 31 31 0 000 12a31 31 0 00.5 5.8 3 3 0 002.1 2.1c2 .6 9.4.6 9.4.6s7.4 0 9.4-.6a3 3 0 002.1-2.1A31 31 0 0024 12a31 31 0 00-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  );
}

/* ── Data ──────────────────────────────────────────────────────────── */

const CONTACT_CHANNELS = [
  {
    icon: ICONS.mail,
    title: "Email Us",
    detail: "hello@winkgetjob.com",
    sub: "We reply within 4 business hours",
    href: "mailto:hello@winkgetjob.com",
    accent: "from-green-500 to-emerald-600",
  },
  {
    icon: ICONS.phone,
    title: "Call Us",
    detail: "+91 80-4567-8910",
    sub: "Mon–Fri, 9 AM – 9 PM IST",
    href: "tel:+918045678910",
    accent: "from-blue-500 to-cyan-600",
  },
  {
    icon: ICONS.chat,
    title: "WhatsApp",
    detail: "+91 98765 43210",
    sub: "Fastest way to reach us",
    href: "https://wa.me/919876543210?text=Hi%20WinkGetJob%2C%20I%20have%20a%20question.",
    accent: "from-emerald-500 to-teal-600",
  },
  {
    icon: ICONS.pin,
    title: "Visit Us",
    detail: "Koramangala, Bengaluru",
    sub: "91Springboard, Karnataka",
    href: "#map",
    accent: "from-purple-500 to-fuchsia-600",
  },
];

const OFFICE_HOURS = [
  { day: "Monday – Friday", time: "9:00 AM – 9:00 PM" },
  { day: "Saturday", time: "10:00 AM – 4:00 PM" },
  { day: "Sunday", time: "Closed" },
];

const SOCIAL_LINKS = [
  { label: "X (Twitter)", Icon: TwitterIcon, href: "#" },
  { label: "LinkedIn", Icon: LinkedInIcon, href: "#" },
  { label: "Instagram", Icon: InstagramIcon, href: "#" },
  { label: "Facebook", Icon: FacebookIcon, href: "#" },
  { label: "YouTube", Icon: YoutubeIcon, href: "#" },
];

const DEPARTMENT_CONTACTS = [
  { icon: ICONS.users, title: "Partnerships", desc: "Integrations & co-marketing", email: "partners@winkgetjob.com" },
  { icon: ICONS.building, title: "Press & Media", desc: "Interviews & press kits", email: "press@winkgetjob.com" },
  { icon: ICONS.shield, title: "Careers", desc: "Join the WinkGetJob team", email: "careers@winkgetjob.com" },
];

const SUPPORT_HIGHLIGHTS = [
  { icon: ICONS.clock, value: "< 4 hrs", label: "Average response time" },
  { icon: ICONS.star, value: "98%", label: "Customer satisfaction" },
  { icon: ICONS.users, value: "40+", label: "Dedicated support agents" },
  { icon: ICONS.shield, value: "24/7", label: "Priority issue monitoring" },
];

const FAQS = [
  {
    q: "How quickly will I hear back after submitting the form?",
    a: "Our team reviews every message and typically responds within 4 business hours on weekdays. Urgent account or payment issues raised via WhatsApp or phone are prioritised and usually answered within minutes during business hours.",
  },
  {
    q: "Can I call instead of filling out the contact form?",
    a: "Absolutely — you can reach us directly at +91 80-4567-8910, Monday to Friday, 9 AM to 9 PM IST. For faster async help, WhatsApp is monitored throughout the day, including weekends.",
  },
  {
    q: "I have a technical or billing issue — should I use this form?",
    a: "For account, payment, or escrow issues you'll get faster help through our Support Centre, which routes tickets directly to the right specialist team. Use this form for general enquiries, partnerships, and feedback.",
  },
  {
    q: "Do you offer support in regional languages?",
    a: "Yes, our support team can assist in English, Hindi, and several regional languages. Mention your preferred language in the message field and we'll match you with the right teammate.",
  },
  {
    q: "Can I schedule a call with your team?",
    a: "For partnership or enterprise hiring discussions, select 'Partnerships' as the department and mention your preferred time — our team will follow up with a scheduling link.",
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

const DEPARTMENTS = [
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

type FieldName = keyof Form;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form: Form) {
  const errors: Partial<Record<FieldName, string>> = {};
  if (!form.name.trim() || form.name.trim().length < 2) errors.name = "Enter your full name.";
  if (!form.email.trim()) errors.email = "Email address is required.";
  else if (!EMAIL_RE.test(form.email.trim())) errors.email = "Enter a valid email address.";
  if (form.phone && form.phone.length !== 10) errors.phone = "Phone must be a 10-digit number.";
  if (!form.department) errors.department = "Please select a department.";
  if (!form.subject.trim() || form.subject.trim().length < 3) errors.subject = "Subject is too short.";
  if (!form.message.trim() || form.message.trim().length < 10) errors.message = "Please add a few more details.";
  else if (form.message.length > 1000) errors.message = "Message must be under 1000 characters.";
  return errors;
}

const inputBase =
  "w-full px-4 py-3 rounded-xl border bg-gray-50 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all";

export default function ContactPage() {
  const [form, setForm] = useState<Form>({
    name: "", email: "", phone: "", department: "", subject: "", message: "",
  });
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const errors = useMemo(() => validate(form), [form]);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "phone" ? normalizePhone(value) : value,
    }));
  }

  function handleBlur(e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setTouched((prev) => ({ ...prev, [e.target.name]: true }));
  }

  function fieldError(name: FieldName) {
    return touched[name] ? errors[name] : undefined;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, department: true, subject: true, message: true });
    setError("");

    if (Object.keys(errors).length > 0) return;

    setLoading(true);
    const department = DEPARTMENT_API[form.department];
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

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-gray-950">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&q=80"
          alt="WinkGetJob support team collaborating"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950/95 via-gray-950/80 to-emerald-950/70" />
        <div className="pointer-events-none absolute -top-24 -right-16 w-[28rem] h-[28rem] bg-green-500/20 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-20 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-28 sm:pt-24 sm:pb-36 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm ring-1 ring-white/20 text-green-300 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            We&apos;re here to help
          </div>
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-6 leading-[1.08] tracking-tight">
            Let&apos;s start a
            <span className="bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent"> conversation</span>
          </h1>
          <p className="text-gray-300 text-base sm:text-lg max-w-xl mx-auto leading-relaxed mb-10">
            Questions, partnership ideas, or just want to say hello? Our team typically replies within four business hours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a
              href="#contact-form"
              className="inline-flex items-center gap-2 bg-green-500 text-white text-sm font-semibold px-6 py-3.5 rounded-xl hover:bg-green-400 hover:-translate-y-0.5 transition-all shadow-lg shadow-green-900/40"
            >
              <Icon path={ICONS.send} className="w-4 h-4" />
              Send a message
            </a>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm ring-1 ring-white/20 text-white text-sm font-semibold px-6 py-3.5 rounded-xl hover:bg-white/20 hover:-translate-y-0.5 transition-all"
            >
              <Icon path={ICONS.chat} className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* ── Floating glass contact strip ── */}
      <div className="relative z-10 -mt-16 sm:-mt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CONTACT_CHANNELS.map(({ icon, title, detail, sub, href, accent }) => (
            <a
              key={title}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="group bg-white/90 backdrop-blur-xl border border-white/60 rounded-2xl p-5 shadow-xl shadow-gray-900/10 hover:-translate-y-1.5 hover:shadow-2xl transition-all duration-300"
            >
              <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center text-white mb-3 shadow-sm group-hover:scale-110 transition-transform`}>
                <Icon path={icon} className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">{title}</p>
              <p className="font-bold text-sm text-gray-900 truncate">{detail}</p>
              <p className="text-xs text-gray-400 mt-0.5">{sub}</p>
            </a>
          ))}
        </div>
      </div>

      {/* ── Main: info + form ── */}
      <section id="contact-form" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Left: info */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Get in Touch</p>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-3 leading-tight">Let&apos;s talk</h2>
              <p className="text-gray-500 text-sm leading-relaxed">
                Whether you&apos;re a freelancer looking for help, an employer with a hiring question, or a company interested in partnering with us — we&apos;re happy to chat.
              </p>
            </div>

            {/* Department contacts */}
            <div className="space-y-3">
              {DEPARTMENT_CONTACTS.map(({ icon, title, desc, email }) => (
                <a
                  key={title}
                  href={`mailto:${email}`}
                  className="flex items-start gap-4 p-3 -mx-3 rounded-xl hover:bg-gray-50 transition-colors group"
                >
                  <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600 shrink-0 group-hover:bg-green-100 transition-colors">
                    <Icon path={icon} className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-gray-900 text-sm">{title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{desc} — <span className="text-green-600 group-hover:underline">{email}</span></p>
                  </div>
                </a>
              ))}
            </div>

            {/* Business hours */}
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <Icon path={ICONS.clock} className="w-4 h-4 text-green-600" />
                <p className="font-semibold text-gray-800 text-sm">Business Hours</p>
              </div>
              <ul className="space-y-1.5">
                {OFFICE_HOURS.map(({ day, time }) => (
                  <li key={day} className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{day}</span>
                    <span className={`font-medium ${time === "Closed" ? "text-gray-400" : "text-gray-800"}`}>{time}</span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-gray-400 mt-3">All times in Indian Standard Time (IST)</p>
            </div>

            {/* Social */}
            <div>
              <p className="text-sm font-semibold text-gray-800 mb-3">Follow us</p>
              <div className="flex items-center gap-2">
                {SOCIAL_LINKS.map(({ label, Icon: SocialIcon, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-full bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-500 hover:bg-green-600 hover:text-white hover:border-green-600 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <SocialIcon />
                  </a>
                ))}
              </div>
            </div>

            {/* Support CTA */}
            <div className="bg-gradient-to-br from-green-600 to-emerald-700 rounded-2xl p-5 text-white shadow-lg shadow-green-900/10">
              <p className="font-semibold text-sm mb-1">Need technical support?</p>
              <p className="text-sm text-green-100 mb-3">Visit our Support Centre for faster help with account or payment issues.</p>
              <Link href="/support" className="inline-flex items-center gap-1 text-sm font-semibold text-white hover:gap-2 transition-all">
                Go to Support Centre
                <Icon path={ICONS.arrowUpRight} className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:col-span-3">
            {submitted ? (
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-3xl p-8 sm:p-14 text-center h-full flex flex-col items-center justify-center gap-4 min-h-[28rem]">
                <div className="w-16 h-16 rounded-full bg-green-600 flex items-center justify-center text-white shadow-lg shadow-green-200">
                  <Icon path={ICONS.check} className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Message sent!</h3>
                <p className="text-gray-500 text-sm max-w-sm">
                  Thanks for reaching out, <span className="font-semibold text-gray-700">{form.name}</span>. We&apos;ll get back to you at <span className="font-semibold text-gray-700">{form.email}</span> within 4 business hours.
                </p>
                {ticketId && (
                  <p className="text-xs text-gray-400 bg-white border border-gray-200 rounded-lg px-3 py-1.5">
                    Ticket ID: <span className="font-mono font-semibold text-gray-600">{ticketId}</span>
                  </p>
                )}
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setTicketId("");
                    setTouched({});
                    setForm({ name: "", email: "", phone: "", department: "", subject: "", message: "" });
                  }}
                  className="mt-2 text-sm font-semibold text-green-600 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white border border-gray-100 rounded-3xl shadow-xl shadow-gray-900/5 p-6 sm:p-8 space-y-5"
              >
                <div>
                  <h3 className="text-lg font-bold text-gray-900">Send us a message</h3>
                  <p className="text-xs text-gray-400 mt-1">Fields marked with * are required</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Full name *</label>
                    <input
                      type="text" name="name" value={form.name}
                      onChange={handleChange} onBlur={handleBlur} placeholder="John Doe"
                      className={`${inputBase} ${fieldError("name") ? "border-red-300 focus:ring-red-400" : "border-gray-200"}`}
                    />
                    {fieldError("name") && <p className="text-xs text-red-600 mt-1.5">{fieldError("name")}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Email address *</label>
                    <input
                      type="email" name="email" value={form.email}
                      onChange={handleChange} onBlur={handleBlur} placeholder="you@example.com"
                      className={`${inputBase} ${fieldError("email") ? "border-red-300 focus:ring-red-400" : "border-gray-200"}`}
                    />
                    {fieldError("email") && <p className="text-xs text-red-600 mt-1.5">{fieldError("email")}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone <span className="text-gray-400 font-normal">(optional)</span></label>
                    <input
                      type="tel" name="phone" value={form.phone}
                      onChange={handleChange} onBlur={handleBlur} placeholder="10-digit mobile number"
                      maxLength={10} inputMode="numeric"
                      className={`${inputBase} ${fieldError("phone") ? "border-red-300 focus:ring-red-400" : "border-gray-200"}`}
                    />
                    {fieldError("phone") && <p className="text-xs text-red-600 mt-1.5">{fieldError("phone")}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">Department *</label>
                    <select
                      name="department" value={form.department} onChange={handleChange} onBlur={handleBlur}
                      className={`${inputBase} ${fieldError("department") ? "border-red-300 focus:ring-red-400" : "border-gray-200"} text-gray-700 appearance-none`}
                    >
                      {DEPARTMENTS.map((d) => (
                        <option key={d.value} value={d.value} disabled={d.value === ""}>{d.label}</option>
                      ))}
                    </select>
                    {fieldError("department") && <p className="text-xs text-red-600 mt-1.5">{fieldError("department")}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject *</label>
                  <input
                    type="text" name="subject" value={form.subject}
                    onChange={handleChange} onBlur={handleBlur} placeholder="How can we help you?"
                    className={`${inputBase} ${fieldError("subject") ? "border-red-300 focus:ring-red-400" : "border-gray-200"}`}
                  />
                  {fieldError("subject") && <p className="text-xs text-red-600 mt-1.5">{fieldError("subject")}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                  <textarea
                    name="message" rows={5} value={form.message}
                    onChange={handleChange} onBlur={handleBlur}
                    placeholder="Tell us more about your enquiry…"
                    maxLength={1000}
                    className={`${inputBase} ${fieldError("message") ? "border-red-300 focus:ring-red-400" : "border-gray-200"} resize-none`}
                  />
                  <div className="flex items-center justify-between mt-1.5">
                    {fieldError("message") ? (
                      <p className="text-xs text-red-600">{fieldError("message")}</p>
                    ) : <span />}
                    <p className="text-xs text-gray-400">{form.message.length} / 1000</p>
                  </div>
                </div>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl px-4 py-3">{error}</p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-green-600 text-white text-sm font-semibold hover:bg-green-700 active:scale-[0.99] transition-all shadow-lg shadow-green-200 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {loading ? "Sending…" : (
                    <>
                      <Icon path={ICONS.send} className="w-4 h-4" />
                      Send Message
                    </>
                  )}
                </button>

                <p className="text-center text-xs text-gray-400">
                  We typically respond within <span className="font-semibold text-gray-600">4 business hours</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── Map ── */}
      <section id="map" className="py-16 sm:py-24 bg-gray-50 border-y border-gray-100 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Our Office</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Find us here</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
            <div className="lg:col-span-2 bg-white border border-gray-100 rounded-3xl shadow-sm p-6 sm:p-8 flex flex-col">
              <div className="relative rounded-2xl overflow-hidden h-40 mb-6">
                <img
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
                  alt="WinkGetJob office in Bengaluru"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
              <div className="w-11 h-11 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 mb-4">
                <Icon path={ICONS.pin} />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">WinkGetJob HQ</h3>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                91Springboard, 3rd Floor, 6th Block, Koramangala,<br />
                Bengaluru, Karnataka 560095, India
              </p>
              <a
                href="https://www.google.com/maps/search/?api=1&query=91Springboard+Koramangala+Bengaluru+Karnataka"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-semibold text-green-600 hover:gap-2 transition-all mt-auto"
              >
                Get directions
                <Icon path={ICONS.arrowUpRight} className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="lg:col-span-3 rounded-3xl overflow-hidden shadow-sm ring-1 ring-gray-100 min-h-[22rem]">
              <iframe
                title="WinkGetJob office location map"
                src="https://www.google.com/maps?q=91Springboard+Koramangala+Bengaluru+Karnataka&output=embed"
                className="w-full h-full min-h-[22rem] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Support highlights ── */}
      <section className="py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">Why Reach Out</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Support that shows up</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {SUPPORT_HIGHLIGHTS.map(({ icon, value, label }) => (
              <div
                key={label}
                className="text-center p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:border-green-200 hover:bg-green-50/50 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm ring-1 ring-gray-100 flex items-center justify-center text-green-600 mx-auto mb-4">
                  <Icon path={icon} />
                </div>
                <p className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-1">{value}</p>
                <p className="text-sm text-gray-500 font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-16 sm:py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold text-green-600 uppercase tracking-widest mb-3">FAQs</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">Common questions</h2>
          </div>
          <div className="space-y-3">
            {FAQS.map(({ q, a }, i) => {
              const open = openFaq === i;
              return (
                <div
                  key={q}
                  className={`bg-white border rounded-2xl overflow-hidden transition-colors ${open ? "border-green-200 shadow-sm" : "border-gray-100"}`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? null : i)}
                    aria-expanded={open}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                  >
                    <span className="font-semibold text-gray-900 text-sm">{q}</span>
                    <span className={`shrink-0 w-7 h-7 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 transition-transform duration-300 ${open ? "rotate-180 bg-green-50 text-green-600" : ""}`}>
                      <Icon path={ICONS.chevron} className="w-4 h-4" />
                    </span>
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-in-out ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 text-sm text-gray-500 leading-relaxed">{a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-16 sm:py-24 bg-gradient-to-br from-green-600 to-emerald-700 text-white overflow-hidden">
        <div className="pointer-events-none absolute -top-16 -right-16 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-16 w-72 h-72 bg-emerald-400/20 rounded-full blur-3xl" />
        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-extrabold mb-4">Still have questions?</h2>
          <p className="text-green-100 mb-8">Our Support Centre has detailed guides on payments, disputes, and your account.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/support" className="bg-white text-green-700 font-semibold px-8 py-3.5 rounded-xl hover:bg-green-50 hover:-translate-y-0.5 transition-all text-sm">
              Visit Support Centre
            </Link>
            <a href="mailto:hello@winkgetjob.com" className="bg-green-500/40 backdrop-blur-sm text-white font-semibold px-8 py-3.5 rounded-xl hover:bg-green-500/60 hover:-translate-y-0.5 transition-all text-sm border border-white/30">
              Email Us Directly
            </a>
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
