// ── Companies ─────────────────────────────────────────────────────────────────

export interface MockCompany {
  id: number;
  name: string;
}

export const mockCompanies: MockCompany[] = [
  { id: 1,  name: "Razorpay" },
  { id: 2,  name: "Flipkart" },
  { id: 3,  name: "Swiggy" },
  { id: 4,  name: "Zomato" },
  { id: 5,  name: "PhonePe" },
  { id: 6,  name: "BYJU'S" },
  { id: 7,  name: "Ola" },
  { id: 8,  name: "Meesho" },
  { id: 9,  name: "Nykaa" },
  { id: 10, name: "Zepto" },
  { id: 11, name: "Paytm" },
  { id: 12, name: "Infosys" },
];

let companyIdSeq = 100;

export function getCompanies() { return [...mockCompanies]; }

export function addCompany(name: string): MockCompany {
  const c = { id: ++companyIdSeq, name };
  mockCompanies.push(c);
  return c;
}

export function updateCompany(id: number, name: string): MockCompany | null {
  const c = mockCompanies.find((x) => x.id === id);
  if (!c) return null;
  c.name = name;
  return c;
}

export function deleteCompany(id: number): boolean {
  const idx = mockCompanies.findIndex((x) => x.id === id);
  if (idx === -1) return false;
  mockCompanies.splice(idx, 1);
  return true;
}

// ── Categories ────────────────────────────────────────────────────────────────

export interface MockCategory {
  name: string;
  slug: string;
  icon: string;
  count: string;
  bg: string;
  text: string;
}

export const mockCategories: MockCategory[] = [
  { name: "Web Development",    slug: "web-development",    icon: "💻", count: "12,400+ freelancers", bg: "bg-blue-50",    text: "text-blue-600"   },
  { name: "Mobile Apps",        slug: "mobile-apps",        icon: "📱", count: "8,200+ freelancers",  bg: "bg-purple-50",  text: "text-purple-600" },
  { name: "Graphic Design",     slug: "graphic-design",     icon: "🎨", count: "9,700+ freelancers",  bg: "bg-pink-50",    text: "text-pink-600"   },
  { name: "Content Writing",    slug: "content-writing",    icon: "✍️", count: "6,500+ freelancers",  bg: "bg-green-50",   text: "text-green-600"  },
  { name: "Digital Marketing",  slug: "digital-marketing",  icon: "📣", count: "7,300+ freelancers",  bg: "bg-orange-50",  text: "text-orange-600" },
  { name: "Data Science",       slug: "data-science",       icon: "📊", count: "5,100+ freelancers",  bg: "bg-cyan-50",    text: "text-cyan-600"   },
  { name: "Video & Animation",  slug: "video-animation",    icon: "🎬", count: "4,800+ freelancers",  bg: "bg-red-50",     text: "text-red-600"    },
  { name: "Accounting",         slug: "accounting",         icon: "💰", count: "3,600+ freelancers",  bg: "bg-emerald-50", text: "text-emerald-600" },
];

export function getCategories() { return [...mockCategories]; }

export function addCategory(cat: MockCategory) {
  mockCategories.push(cat);
  return cat;
}

export function updateCategory(slug: string, data: Partial<MockCategory>): MockCategory | null {
  const c = mockCategories.find((x) => x.slug === slug);
  if (!c) return null;
  Object.assign(c, data);
  return c;
}

export function deleteCategory(slug: string): boolean {
  const idx = mockCategories.findIndex((x) => x.slug === slug);
  if (idx === -1) return false;
  mockCategories.splice(idx, 1);
  return true;
}

// ── Blog Posts ────────────────────────────────────────────────────────────────

export interface MockBlogPost {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  authorEmoji: string;
  authorImage?: string;
  coverImage?: string;
  date: string;
  readTime: string;
  featured: boolean;
  tags: string[];
  bg: string;
  accent: string;
  badge: string;
}

export const mockBlogPosts: MockBlogPost[] = [
  {
    id: 1,
    category: "Freelancing Tips",
    title: "10 Proven Ways to Land Your First Freelance Client in India",
    excerpt: "Breaking into freelancing can feel overwhelming. Here are ten actionable strategies that have helped thousands of Indian professionals get their first paid gig.",
    author: "Priya Sharma",
    authorRole: "Head of Community, WinkGetJob",
    authorEmoji: "👩‍💼",
    date: "May 12, 2026",
    readTime: "6 min read",
    featured: true,
    tags: ["freelancing", "beginners", "india"],
    bg: "bg-green-50", accent: "text-green-600", badge: "bg-green-100 text-green-700",
  },
  {
    id: 2,
    category: "Hiring Guides",
    title: "How to Write a Job Description That Attracts Top Talent",
    excerpt: "A great job description is your first filter. Learn how to write one that attracts qualified candidates while setting clear expectations from day one.",
    author: "Rahul Verma",
    authorRole: "Talent Acquisition Lead",
    authorEmoji: "👨‍💼",
    date: "May 8, 2026",
    readTime: "5 min read",
    featured: false,
    tags: ["hiring", "employers", "jd"],
    bg: "bg-blue-50", accent: "text-blue-600", badge: "bg-blue-100 text-blue-700",
  },
  {
    id: 3,
    category: "Success Stories",
    title: "From ₹15k/month to ₹2L/month: Kiran's Freelance Journey",
    excerpt: "Kiran Rao quit his BPO job with no savings and no plan. Two years later, he's a full-stack developer earning more than his former manager. Here's his story.",
    author: "WinkGetJob Editorial",
    authorRole: "Editorial Team",
    authorEmoji: "🏆",
    date: "Apr 28, 2026",
    readTime: "8 min read",
    featured: false,
    tags: ["success-story", "developer", "growth"],
    bg: "bg-amber-50", accent: "text-amber-600", badge: "bg-amber-100 text-amber-700",
  },
  {
    id: 4,
    category: "Product Updates",
    title: "Introducing Escrow 2.0 — Smarter Payments for Freelancers",
    excerpt: "We've rebuilt our payment protection system from the ground up. Faster releases, lower fees, and real-time dispute resolution — all inside WinkGetJob.",
    author: "Sonam Jaiswal",
    authorRole: "CEO, WinkGetJob",
    authorEmoji: "🚀",
    date: "Apr 20, 2026",
    readTime: "4 min read",
    featured: false,
    tags: ["product", "escrow", "payments"],
    bg: "bg-violet-50", accent: "text-violet-600", badge: "bg-violet-100 text-violet-700",
  },
  {
    id: 5,
    category: "Industry Insights",
    title: "The State of Freelancing in India 2026: Key Trends & Data",
    excerpt: "India now has over 15 million active freelancers. Our annual report breaks down which skills are in demand, what rates look like, and where the growth is.",
    author: "Data Team, WinkGetJob",
    authorRole: "Research & Insights",
    authorEmoji: "📊",
    date: "Apr 10, 2026",
    readTime: "10 min read",
    featured: false,
    tags: ["report", "trends", "india", "2026"],
    bg: "bg-cyan-50", accent: "text-cyan-600", badge: "bg-cyan-100 text-cyan-700",
  },
  {
    id: 6,
    category: "Freelancing Tips",
    title: "Setting Your Rates as a Freelancer: A Practical Guide",
    excerpt: "Undercharging is the #1 mistake new freelancers make. This guide shows you how to price your work competitively without underselling yourself.",
    author: "Anjali Krishnan",
    authorRole: "Senior Freelance Advisor",
    authorEmoji: "💡",
    date: "Mar 30, 2026",
    readTime: "7 min read",
    featured: false,
    tags: ["pricing", "rates", "tips"],
    bg: "bg-green-50", accent: "text-green-600", badge: "bg-green-100 text-green-700",
  },
];

let blogIdSeq = 200;

export function getBlogPosts(category?: string): MockBlogPost[] {
  if (!category || category === "All") return [...mockBlogPosts];
  return mockBlogPosts.filter((p) => p.category === category);
}

export function getBlogCategories() {
  const map = new Map<string, number>();
  mockBlogPosts.forEach((p) => map.set(p.category, (map.get(p.category) ?? 0) + 1));
  const cats = [{ name: "All", count: mockBlogPosts.length }];
  map.forEach((count, name) => cats.push({ name, count }));
  return cats;
}

export function addBlogPost(data: Omit<MockBlogPost, "id">): MockBlogPost {
  // Unfeature existing if new post is featured
  if (data.featured) {
    mockBlogPosts.forEach((p) => { p.featured = false; });
  }
  const post = { id: ++blogIdSeq, ...data };
  mockBlogPosts.unshift(post);
  return post;
}

export function updateBlogPost(id: number, data: Partial<MockBlogPost>): MockBlogPost | null {
  const p = mockBlogPosts.find((x) => x.id === id);
  if (!p) return null;
  if (data.featured) {
    mockBlogPosts.forEach((x) => { x.featured = false; });
  }
  Object.assign(p, data);
  return p;
}

export function deleteBlogPost(id: number): boolean {
  const idx = mockBlogPosts.findIndex((x) => x.id === id);
  if (idx === -1) return false;
  mockBlogPosts.splice(idx, 1);
  return true;
}
