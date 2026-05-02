import Link from "next/link";

const LAST_UPDATED = "May 2, 2026";

const sections = [
  {
    id: "information-we-collect",
    title: "1. Information We Collect",
    content: [
      {
        subtitle: "Account Information",
        text: "When you register on WinkGetJob, we collect your name, email address, phone number, and password. Employers additionally provide company name, industry, and company size. Job seekers may provide skills, professional bio, and portfolio details.",
      },
      {
        subtitle: "Usage Data",
        text: "We automatically collect information about how you interact with our platform — pages visited, features used, search queries, time spent, and device/browser information including IP address.",
      },
      {
        subtitle: "Communications",
        text: "We store messages exchanged between job seekers and employers on our platform, as well as any support tickets or feedback you submit to us.",
      },
      {
        subtitle: "Payment Information",
        text: "Payment details (card numbers, bank accounts) are processed directly by our PCI-DSS-compliant payment partners and are never stored on our servers. We only retain transaction identifiers and amounts.",
      },
    ],
  },
  {
    id: "how-we-use",
    title: "2. How We Use Your Information",
    items: [
      "Provide, operate, and improve the WinkGetJob platform and services",
      "Match job seekers with relevant job postings and employers with suitable talent",
      "Process payments and maintain escrow services",
      "Send transactional emails (job alerts, application updates, payment confirmations)",
      "Send promotional communications — you may opt out at any time",
      "Prevent fraud, abuse, and unauthorized access",
      "Comply with applicable legal obligations",
      "Analyze usage trends to improve our product experience",
    ],
  },
  {
    id: "sharing",
    title: "3. How We Share Your Information",
    content: [
      {
        subtitle: "With Other Users",
        text: "Job seekers' public profiles (name, skills, bio, ratings) are visible to employers. Employers' company profiles and job postings are visible to job seekers. Private contact details are only shared after both parties agree to engage.",
      },
      {
        subtitle: "Service Providers",
        text: "We share data with trusted third-party vendors (cloud hosting, payment processors, email delivery, analytics) who are contractually bound to protect your data and use it only for the services they provide to us.",
      },
      {
        subtitle: "Legal Requirements",
        text: "We may disclose your information if required by law, court order, or government authority, or when we believe disclosure is necessary to protect our rights, your safety, or the safety of others.",
      },
      {
        subtitle: "Business Transfers",
        text: "In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction. We will notify you before your data becomes subject to a different privacy policy.",
      },
    ],
  },
  {
    id: "cookies",
    title: "4. Cookies & Tracking",
    content: [
      {
        subtitle: "Essential Cookies",
        text: "Required for the platform to function — authentication sessions, security tokens, and user preferences. These cannot be disabled.",
      },
      {
        subtitle: "Analytics Cookies",
        text: "Help us understand how users interact with our platform. We use anonymised analytics data to improve features and fix issues.",
      },
      {
        subtitle: "Marketing Cookies",
        text: "Used to show relevant advertisements and measure campaign effectiveness. You can opt out via your browser settings or our cookie preference center.",
      },
    ],
  },
  {
    id: "data-retention",
    title: "5. Data Retention",
    text: "We retain your account data for as long as your account is active or as needed to provide services. If you delete your account, we will delete or anonymise your personal data within 30 days, except where we are required to retain it for legal or financial compliance purposes (typically up to 7 years for transaction records).",
  },
  {
    id: "your-rights",
    title: "6. Your Rights",
    items: [
      "Access — request a copy of the personal data we hold about you",
      "Correction — request that we correct inaccurate or incomplete data",
      "Deletion — request deletion of your personal data ('right to be forgotten')",
      "Portability — receive your data in a machine-readable format",
      "Objection — object to processing based on legitimate interests",
      "Restriction — request that we limit how we use your data",
      "Withdraw consent — for any processing based solely on your consent",
    ],
  },
  {
    id: "security",
    title: "7. Data Security",
    text: "We implement industry-standard security measures including TLS encryption in transit, AES-256 encryption at rest, regular security audits, and access controls. Despite our best efforts, no system is 100% secure. Please use a strong, unique password and enable two-factor authentication when available.",
  },
  {
    id: "children",
    title: "8. Children's Privacy",
    text: "WinkGetJob is not intended for users under 18 years of age. We do not knowingly collect personal information from children. If we become aware that a child has provided us with personal data, we will delete it promptly.",
  },
  {
    id: "changes",
    title: "9. Changes to This Policy",
    text: "We may update this Privacy Policy from time to time. We will notify you of material changes by email or a prominent notice on our platform at least 7 days before the change takes effect. Your continued use of WinkGetJob after the effective date constitutes your acceptance of the revised policy.",
  },
  {
    id: "contact",
    title: "10. Contact Us",
    text: "For privacy-related questions, requests, or complaints, contact our Data Protection Officer at privacy@winkgetjob.com or write to us at WinkGetJob Technologies Pvt. Ltd., Bengaluru, Karnataka, India.",
  },
];

export default function PrivacyPolicyPage() {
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
            🔒 Your privacy matters
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-gray-500 text-base">
            Last updated: <span className="font-semibold text-gray-700">{LAST_UPDATED}</span>
          </p>
          <p className="text-gray-600 mt-4 leading-relaxed max-w-xl mx-auto">
            This policy explains what data we collect, how we use it, and the rights you have over your information when using WinkGetJob.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Sidebar TOC */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Contents</p>
              <nav className="space-y-1">
                {sections.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="block text-sm text-gray-500 hover:text-green-600 hover:font-medium py-1 transition-colors"
                  >
                    {s.title}
                  </a>
                ))}
              </nav>
              <div className="mt-8 p-4 bg-green-50 border border-green-100 rounded-2xl">
                <p className="text-sm font-semibold text-green-800 mb-1">Questions?</p>
                <p className="text-xs text-green-700 mb-3">Our support team is here to help.</p>
                <Link href="/support" className="text-xs font-semibold text-green-600 hover:underline">
                  Contact Support →
                </Link>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="lg:col-span-3 space-y-12">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">
                  {s.title}
                </h2>

                {"text" in s && s.text && (
                  <p className="text-gray-600 leading-relaxed text-sm">{s.text}</p>
                )}

                {"items" in s && s.items && (
                  <ul className="space-y-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600">
                        <span className="mt-1 w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {"content" in s && s.content && (
                  <div className="space-y-5">
                    {s.content.map((block) => (
                      <div key={block.subtitle} className="bg-gray-50 rounded-2xl p-5 border border-gray-100">
                        <p className="text-sm font-semibold text-gray-800 mb-1.5">{block.subtitle}</p>
                        <p className="text-sm text-gray-600 leading-relaxed">{block.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ))}

            {/* Footer note */}
            <div className="bg-green-50 border border-green-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="text-3xl">🤝</div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">We respect your privacy</p>
                <p className="text-sm text-gray-600 mt-0.5">
                  We&apos;re committed to transparent data practices. If you have any questions, reach out at{" "}
                  <a href="mailto:privacy@winkgetjob.com" className="text-green-600 hover:underline font-medium">
                    privacy@winkgetjob.com
                  </a>
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-100 bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© 2026 WinkGetJob Technologies Pvt. Ltd.</p>
          <div className="flex items-center gap-6">
            <Link href="/terms-of-service" className="text-sm text-gray-500 hover:text-green-600 transition-colors">Terms of Service</Link>
            <Link href="/privacy-policy" className="text-sm text-green-600 font-medium">Privacy Policy</Link>
            <Link href="/support" className="text-sm text-gray-500 hover:text-green-600 transition-colors">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
