import type { Metadata } from "next";
import BlogPageClient from "./BlogPageClient";

export const metadata: Metadata = {
  title: "Blog — Insights for Freelancers & Employers | WinkGetJob",
  description:
    "Tips, guides, product updates, and real stories from the WinkGetJob community — for freelancers finding work and employers hiring talent.",
  openGraph: {
    title: "WinkGetJob Blog — Insights for the Future of Work",
    description:
      "Tips, guides, product updates, and real stories from the WinkGetJob community.",
    type: "website",
  },
};

export default function BlogPage() {
  return <BlogPageClient />;
}
