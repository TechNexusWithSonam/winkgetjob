import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CreditCardIcon, ChatBubbleIcon } from "../components/Icon";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy | WinkGetJob",
  description:
    "How cancellations, refunds, and disputes work on WinkGetJob — eligibility, non-refundable cases, the request process, and processing timelines.",
};

const LAST_UPDATED = "May 2, 2026";

const sections = [
  {
    id: "cancellation",
    title: "1. Cancellation Policy",
    content: [
      {
        subtitle: "Client Cancellation",
        text: "Clients may cancel a contract before work has started for a full refund of any funded escrow. Once work has begun, cancelling requires either mutual agreement with the freelancer on the amount payable for work completed, or a dispute review if no agreement is reached.",
      },
      {
        subtitle: "Freelancer Cancellation",
        text: "Freelancers may withdraw from a contract before submitting deliverables. Any unspent escrow is returned to the client. Repeated cancellations after accepting work may affect your account standing and visibility in search results.",
      },
      {
        subtitle: "Job Posting Cancellation",
        text: "Employers can close or cancel an open job posting at any time before hiring a freelancer, at no cost — no proposals are locked in until a hire request is accepted.",
      },
    ],
  },
  {
    id: "eligibility",
    title: "2. Refund Eligibility",
    items: [
      "Work was not delivered by the agreed deadline and the freelancer is unresponsive.",
      "Delivered work does not match the agreed scope or requirements described in the job post or proposal.",
      "A contract is cancelled by mutual agreement before any billable work has been completed.",
      "You were charged in error (duplicate payment, incorrect amount, or a platform billing issue).",
      "An escrow-funded milestone is cancelled before the freelancer starts work on it.",
    ],
  },
  {
    id: "non-refundable",
    title: "3. Partial & Non-Refundable Cases",
    content: [
      {
        subtitle: "Partial Refunds",
        text: "When a freelancer has completed part of the agreed scope, refunds are typically prorated to the unfinished portion — determined either by mutual agreement or, if disputed, by our resolution team's review of delivered work against the agreed scope.",
      },
      {
        subtitle: "Non-Refundable Amounts",
        text: "WinkGetJob's platform service fee is non-refundable once a transaction has been processed, except where the transaction itself is reversed due to a platform error. Work that was delivered as agreed and approved by the client is not eligible for refund after approval.",
      },
    ],
  },
  {
    id: "disputes",
    title: "4. Disputes",
    text: "If a client and freelancer cannot agree on a refund or the quality/completeness of delivered work, either party can raise a dispute from the contract page. Escrow funds are frozen for the duration of the dispute. Our team reviews messages, deliverables, and the agreed scope, and issues a resolution — releasing funds to the freelancer, refunding the client, or splitting the payment — typically within 3–5 business days.",
  },
  {
    id: "request-process",
    title: "5. Refund Request Process",
    items: [
      "Go to Dashboard → Active Jobs or Payments → the relevant contract, and select \"Request Refund\" or \"Raise a Dispute.\"",
      "Describe the issue and attach any supporting evidence — messages, screenshots, or files relevant to the disagreement.",
      "If eligible for an uncontested refund (e.g. duplicate charge, cancellation before work started), it's processed automatically.",
      "If the freelancer disputes the request, our Trust & Safety team steps in to review both sides before issuing a decision.",
      "You'll be notified by email and in-app notification at each stage of the process.",
    ],
  },
  {
    id: "timeline",
    title: "6. Processing Timeline",
    items: [
      "Uncontested refunds (duplicate charges, pre-work cancellations): 3–5 business days to your original payment method.",
      "Disputed refunds: 3–5 business days for our team to review and issue a decision, after which the refund follows the standard 3–5 business day processing window.",
      "Escrow releases to freelancers: 24–48 hours after client approval, or automatically after 7 days if the client doesn't respond.",
      "Bank/card processing times vary by provider and may add a few additional days before funds appear in your account.",
    ],
  },
];

export default function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-white font-sans">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-green-50 via-white to-emerald-50 py-16 border-b border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
            <CreditCardIcon className="w-3.5 h-3.5" /> Fair and transparent
          </div>
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Refund &amp; Cancellation Policy</h1>
          <p className="text-gray-500 text-base">
            Last updated: <span className="font-semibold text-gray-700">{LAST_UPDATED}</span>
          </p>
          <p className="text-gray-600 mt-4 leading-relaxed max-w-xl mx-auto">
            How cancellations, refunds, and payment disputes work for both clients and freelancers on WinkGetJob.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Contents</p>
              <nav className="space-y-1">
                {sections.map((s) => (
                  <a key={s.id} href={`#${s.id}`} className="block text-sm text-gray-500 hover:text-green-600 hover:font-medium py-1 transition-colors">
                    {s.title}
                  </a>
                ))}
              </nav>
              <div className="mt-8 p-4 bg-green-50 border border-green-100 rounded-2xl">
                <p className="text-sm font-semibold text-green-800 mb-1">Need a refund?</p>
                <p className="text-xs text-green-700 mb-3">Our support team can help you get started.</p>
                <Link href="/support" className="text-xs font-semibold text-green-600 hover:underline">
                  Contact Support →
                </Link>
              </div>
            </div>
          </aside>

          <main className="lg:col-span-3 space-y-12">
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <h2 className="text-xl font-bold text-gray-900 mb-4 pb-3 border-b border-gray-100">{s.title}</h2>

                {"text" in s && s.text && (
                  <p className="text-gray-600 leading-relaxed text-sm">{s.text}</p>
                )}

                {"items" in s && s.items && (
                  <ul className="space-y-2">
                    {s.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600 leading-relaxed">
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

            <div className="bg-green-50 border border-green-100 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="w-11 h-11 rounded-xl bg-white text-green-700 border border-green-200 flex items-center justify-center shrink-0">
                <ChatBubbleIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-semibold text-gray-900 text-sm">Have a payment issue?</p>
                <p className="text-sm text-gray-600 mt-0.5">
                  Raise a dispute directly from your contract, or reach our support team at{" "}
                  <a href="mailto:support@winkgetjob.com" className="text-green-600 hover:underline font-medium">
                    support@winkgetjob.com
                  </a>
                </p>
              </div>
            </div>
          </main>
        </div>
      </div>

      <Footer />
    </div>
  );
}
