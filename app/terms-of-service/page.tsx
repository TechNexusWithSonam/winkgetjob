import Link from "next/link";

const LAST_UPDATED = "May 2, 2026";
const EFFECTIVE_DATE = "May 2, 2026";

const sections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    text: 'By accessing or using WinkGetJob ("the Platform"), you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any part of these terms, you must not use the Platform. These Terms constitute a legally binding agreement between you and WinkGetJob Technologies Pvt. Ltd.',
  },
  {
    id: "eligibility",
    title: "2. Eligibility",
    items: [
      "You must be at least 18 years of age to use WinkGetJob",
      "You must have the legal capacity to enter into a binding agreement",
      "You must not be barred from using the Platform under applicable laws",
      "Employers must be duly registered business entities or authorized representatives",
      "You may only maintain one active account unless expressly authorized by us",
    ],
  },
  {
    id: "accounts",
    title: "3. Account Registration & Security",
    content: [
      {
        subtitle: "Registration",
        text: "You agree to provide accurate, current, and complete information during registration and to keep your profile information up to date. Providing false information may result in immediate account termination.",
      },
      {
        subtitle: "Account Security",
        text: "You are responsible for maintaining the confidentiality of your login credentials and for all activity that occurs under your account. Notify us immediately at security@winkgetjob.com if you suspect unauthorized access.",
      },
      {
        subtitle: "Account Types",
        text: "WinkGetJob offers two account types — Job Seeker and Employer. Each type has distinct permissions and obligations as described in these Terms. Misrepresenting your account type is a breach of these Terms.",
      },
    ],
  },
  {
    id: "job-seekers",
    title: "4. Job Seeker Terms",
    content: [
      {
        subtitle: "Profile & Representations",
        text: "You represent that all information in your profile — skills, experience, qualifications, and portfolio — is accurate and truthful. Misrepresentation may result in removal from the Platform and legal liability.",
      },
      {
        subtitle: "Proposals & Applications",
        text: "By submitting a proposal or application, you agree to be available and capable of fulfilling the described work within the agreed timeline. You may not submit proposals for work you do not intend to complete.",
      },
      {
        subtitle: "Service Delivery",
        text: "Once a contract is accepted, you must deliver work that meets the agreed specifications, timeline, and quality standards. Failure to deliver without legitimate cause may result in account suspension and forfeiture of payment.",
      },
      {
        subtitle: "Non-Circumvention",
        text: "You may not attempt to move work relationships outside the Platform to avoid service fees for 24 months after a connection is made through WinkGetJob. Violating this policy results in a penalty equal to the estimated project value.",
      },
    ],
  },
  {
    id: "employers",
    title: "5. Employer Terms",
    content: [
      {
        subtitle: "Job Postings",
        text: "All job postings must be genuine opportunities with accurate descriptions, budgets, and requirements. You may not post misleading, discriminatory, or illegal job listings. We reserve the right to remove any posting without notice.",
      },
      {
        subtitle: "Payment Obligations",
        text: "Employers must fund escrow before a project begins. Funds in escrow are released to the freelancer upon satisfactory completion of milestones or the full project, as agreed. Withholding payment without valid reason is a breach of these Terms.",
      },
      {
        subtitle: "Hiring Practices",
        text: "You must comply with all applicable employment and labour laws. WinkGetJob freelancers are independent contractors, not employees. You are responsible for any tax or compliance obligations arising from your engagement with them.",
      },
      {
        subtitle: "Confidentiality",
        text: "Any confidential information shared with a freelancer during a project is your responsibility to protect through appropriate agreements (NDAs). WinkGetJob is not liable for disclosure of confidential information by third parties.",
      },
    ],
  },
  {
    id: "payments",
    title: "6. Payments, Fees & Escrow",
    content: [
      {
        subtitle: "Service Fees",
        text: "WinkGetJob charges a platform service fee on completed transactions. Current fee structures are published on our Pricing page and may be updated with 30 days' notice. Fees are non-refundable once a transaction is complete.",
      },
      {
        subtitle: "Escrow",
        text: "All project payments are held in escrow by WinkGetJob until the employer approves the deliverable or a dispute is resolved. Escrow funds are not accessible to either party during an open dispute.",
      },
      {
        subtitle: "Disputes & Refunds",
        text: "If a dispute arises, both parties may initiate our Dispute Resolution process. WinkGetJob's decision on disputes is final within the scope of our policies. Refunds are issued according to the outcome of the dispute process.",
      },
      {
        subtitle: "Taxes",
        text: "You are solely responsible for determining, collecting, withholding, reporting, and remitting any applicable taxes. WinkGetJob may deduct applicable withholding taxes as required by Indian tax law.",
      },
    ],
  },
  {
    id: "prohibited",
    title: "7. Prohibited Conduct",
    items: [
      "Posting false, misleading, or fraudulent content",
      "Impersonating another person, company, or entity",
      "Circumventing platform payment systems or fees",
      "Harassing, threatening, or abusing other users",
      "Uploading malware, viruses, or harmful code",
      "Scraping, crawling, or data-mining platform content without written consent",
      "Creating multiple accounts or using others' accounts",
      "Violating any applicable law, regulation, or third-party rights",
      "Engaging in any activity that interferes with platform integrity or security",
    ],
  },
  {
    id: "intellectual-property",
    title: "8. Intellectual Property",
    content: [
      {
        subtitle: "Platform IP",
        text: "All WinkGetJob platform content, trademarks, logos, design, and software are owned by WinkGetJob Technologies Pvt. Ltd. You may not reproduce, distribute, or create derivative works without express written permission.",
      },
      {
        subtitle: "User Content",
        text: "You retain ownership of content you post. By posting, you grant WinkGetJob a non-exclusive, royalty-free licence to display, store, and process your content for platform operation and improvement purposes.",
      },
      {
        subtitle: "Deliverables",
        text: "Intellectual property rights in project deliverables transfer to the employer upon full payment, unless otherwise agreed in the project contract. Until payment is received in full, all IP remains with the freelancer.",
      },
    ],
  },
  {
    id: "disclaimers",
    title: "9. Disclaimers & Limitation of Liability",
    content: [
      {
        subtitle: "Platform 'As Is'",
        text: 'WinkGetJob is provided "as is" without warranties of any kind, express or implied. We do not warrant uninterrupted service, accuracy of listings, or the conduct of any user.',
      },
      {
        subtitle: "Limitation of Liability",
        text: "To the maximum extent permitted by law, WinkGetJob's total liability for any claim arising from use of the Platform shall not exceed the fees paid by you in the 3 months prior to the claim.",
      },
      {
        subtitle: "Indemnification",
        text: "You agree to indemnify and hold WinkGetJob harmless from any claims, damages, or costs arising from your use of the Platform, violation of these Terms, or infringement of third-party rights.",
      },
    ],
  },
  {
    id: "termination",
    title: "10. Termination",
    text: "We may suspend or terminate your account at any time for breach of these Terms, illegal conduct, or any behaviour harmful to the Platform or its users. You may delete your account at any time through account settings. Upon termination, your right to use the Platform ceases immediately. Ongoing contracts and payment obligations survive termination.",
  },
  {
    id: "governing-law",
    title: "11. Governing Law & Disputes",
    text: "These Terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in Bengaluru, Karnataka. We encourage resolving disputes through our internal Dispute Resolution process before pursuing legal action.",
  },
  {
    id: "changes",
    title: "12. Changes to Terms",
    text: "We may update these Terms at any time. We will provide at least 7 days' notice of material changes by email or platform notification. Continued use after the effective date constitutes acceptance. If you disagree with changes, you must stop using WinkGetJob before the effective date.",
  },
  {
    id: "contact",
    title: "13. Contact",
    text: "For questions about these Terms, contact our legal team at legal@winkgetjob.com or write to WinkGetJob Technologies Pvt. Ltd., Bengaluru, Karnataka – 560001, India.",
  },
];

export default function TermsOfServicePage() {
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
      <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-8 sm:py-16 border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            📋 Legal agreement
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Terms of Service</h1>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-sm text-gray-500">
            <span>Last updated: <span className="font-semibold text-gray-700">{LAST_UPDATED}</span></span>
            <span className="w-1 h-1 rounded-full bg-gray-300" />
            <span>Effective: <span className="font-semibold text-gray-700">{EFFECTIVE_DATE}</span></span>
          </div>
          <p className="text-gray-600 mt-4 leading-relaxed max-w-xl mx-auto">
            Please read these terms carefully before using WinkGetJob. They govern your use of our platform as a job seeker or employer.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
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
              <div className="mt-8 p-4 bg-amber-50 border border-amber-100 rounded-2xl">
                <p className="text-sm font-semibold text-amber-800 mb-1">Need clarification?</p>
                <p className="text-xs text-amber-700 mb-3">Our support team can answer questions about these terms.</p>
                <Link href="/support" className="text-xs font-semibold text-amber-700 hover:underline">
                  Contact Support →
                </Link>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <main className="lg:col-span-3 space-y-12">
            {/* Alert */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
              <span className="text-xl shrink-0">⚠️</span>
              <p className="text-sm text-amber-800">
                <span className="font-semibold">Important:</span> By using WinkGetJob, you agree to these Terms of Service. If you do not agree, please discontinue use immediately.
              </p>
            </div>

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
                  <div className="space-y-4">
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
              <div className="text-3xl">⚖️</div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Questions about these Terms?</p>
                <p className="text-sm text-gray-600 mt-0.5">
                  Contact our legal team at{" "}
                  <a href="mailto:legal@winkgetjob.com" className="text-green-600 hover:underline font-medium">
                    legal@winkgetjob.com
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
            <Link href="/terms-of-service" className="text-sm text-green-600 font-medium">Terms of Service</Link>
            <Link href="/privacy-policy" className="text-sm text-gray-500 hover:text-green-600 transition-colors">Privacy Policy</Link>
            <Link href="/support" className="text-sm text-gray-500 hover:text-green-600 transition-colors">Support</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
