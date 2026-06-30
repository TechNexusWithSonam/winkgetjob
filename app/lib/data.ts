// Central data store — all mock data lives here.
// API routes import from this file; pages never import directly.

export type JobType = "Hourly" | "Weekly" | "Monthly" | "Fixed";
export type WorkMode = "Remote" | "On-site" | "Hybrid";
export type ExperienceLevel = "Entry" | "Mid" | "Senior" | "Expert";
export type FreelancerCategory =
  | "Web Development" | "UI/UX Design" | "Digital Marketing" | "Content Writing"
  | "Mobile App Dev" | "Data Science" | "Video Editing" | "SEO & SEM" | "Graphic Design";

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  description: string;
  budget: number;
  budgetType: JobType;
  workMode: WorkMode;
  experience: ExperienceLevel;
  rating: number;
  reviewCount: number;
  skills: string[];
  postedAt: string;
  duration: string;
  initials: string;
  avatarColor: string;
  isVerified?: boolean;
  isFeatured?: boolean;
}

export interface Freelancer {
  id: number;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  rating: number;
  reviews: number;
  rate: number;
  category: FreelancerCategory;
  skills: string[];
  available: boolean;
  location: string;
  experience: ExperienceLevel;
  bio: string;
  completedJobs: number;
  successRate: number;
}

export interface BlogPost {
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

export interface HomeCategory {
  name: string;
  slug: string;
  icon: string;
  count: string;
  bg: string;
  text: string;
}

export interface TrustedCompany {
  id: number;
  name: string;
}

export interface PublicStats {
  totalFreelancers: number;
  totalProjects: number;
  totalPaidOut: number;
  satisfactionRate: number;
  avgRating: number;
  categoriesCount: number;
}

// ── Jobs ─────────────────────────────────────────────────────────────────────

export const JOBS: Job[] = [
  {
    id: 1,
    title: "Senior React Developer for E-commerce Platform",
    company: "TechNova Solutions",
    location: "Mumbai",
    description: "Looking for an experienced React developer to build a high-performance e-commerce frontend. You'll work with Next.js, TypeScript, and a modern design system. Must have experience with state management and performance optimization.",
    budget: 3500, budgetType: "Hourly", workMode: "Remote", experience: "Senior",
    rating: 4.8, reviewCount: 47,
    skills: ["React", "Next.js", "TypeScript", "Redux", "Tailwind"],
    postedAt: "2 hours ago", duration: "3 months",
    initials: "TN", avatarColor: "bg-blue-500", isVerified: true, isFeatured: true,
  },
  {
    id: 2,
    title: "Full Stack Developer — MERN Stack",
    company: "StartupHub India",
    location: "Bangalore",
    description: "We need a full-stack developer to build a SaaS dashboard from scratch. Experience with MongoDB, Express, React, and Node.js required. Knowledge of AWS deployment is a strong plus.",
    budget: 2000, budgetType: "Weekly", workMode: "Hybrid", experience: "Mid",
    rating: 4.5, reviewCount: 23,
    skills: ["MongoDB", "Express", "React", "Node.js", "AWS"],
    postedAt: "5 hours ago", duration: "6 months",
    initials: "SH", avatarColor: "bg-purple-500", isVerified: true,
  },
  {
    id: 3,
    title: "WordPress Developer for Business Website",
    company: "Creative Works",
    location: "Delhi",
    description: "Need a WordPress developer to build a modern business website with custom theme development, WooCommerce integration, and basic SEO optimization. Must deliver within 4 weeks.",
    budget: 800, budgetType: "Fixed", workMode: "On-site", experience: "Entry",
    rating: 4.2, reviewCount: 11,
    skills: ["WordPress", "PHP", "WooCommerce", "CSS"],
    postedAt: "1 day ago", duration: "1 month",
    initials: "CW", avatarColor: "bg-orange-500",
  },
  {
    id: 4,
    title: "Python Backend Developer — Django REST API",
    company: "DataStream Labs",
    location: "Hyderabad",
    description: "Building a REST API for a fintech application. Must have expertise in Django, PostgreSQL, and experience with financial data processing. Security-first mindset and clean code practices required.",
    budget: 4500, budgetType: "Monthly", workMode: "Remote", experience: "Expert",
    rating: 4.9, reviewCount: 82,
    skills: ["Python", "Django", "PostgreSQL", "REST API", "Docker"],
    postedAt: "3 hours ago", duration: "12 months",
    initials: "DL", avatarColor: "bg-cyan-600", isVerified: true, isFeatured: true,
  },
  {
    id: 5,
    title: "Vue.js Frontend Developer for EdTech Platform",
    company: "EduTech Pvt Ltd",
    location: "Pune",
    description: "Looking for a Vue.js developer to build interactive learning modules for our online education platform. Experience with Nuxt.js and Vuex state management is preferred.",
    budget: 1800, budgetType: "Hourly", workMode: "Remote", experience: "Mid",
    rating: 4.3, reviewCount: 19,
    skills: ["Vue.js", "Nuxt.js", "Vuex", "Sass", "Jest"],
    postedAt: "8 hours ago", duration: "4 months",
    initials: "ET", avatarColor: "bg-green-600",
  },
  {
    id: 6,
    title: "React Native Developer — Food Delivery App",
    company: "Appify Studio",
    location: "Chennai",
    description: "Develop a cross-platform mobile application for a food delivery service. Strong knowledge of React Native, Redux, and integration with payment and mapping APIs required.",
    budget: 3000, budgetType: "Monthly", workMode: "Hybrid", experience: "Senior",
    rating: 4.7, reviewCount: 36,
    skills: ["React Native", "Redux", "Firebase", "iOS", "Android"],
    postedAt: "12 hours ago", duration: "8 months",
    initials: "AS", avatarColor: "bg-red-500", isVerified: true,
  },
  {
    id: 7,
    title: "Junior Web Developer — HTML/CSS/JS",
    company: "WebCraft Agency",
    location: "Jaipur",
    description: "Entry-level position for building responsive landing pages and email templates. Basic knowledge of HTML, CSS, and JavaScript is sufficient. We will provide mentorship and training.",
    budget: 500, budgetType: "Hourly", workMode: "On-site", experience: "Entry",
    rating: 4.0, reviewCount: 7,
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    postedAt: "2 days ago", duration: "Ongoing",
    initials: "WC", avatarColor: "bg-yellow-500",
  },
  {
    id: 8,
    title: "DevOps Engineer — AWS & Kubernetes",
    company: "CloudBase Technologies",
    location: "Bangalore",
    description: "Seeking a DevOps engineer to manage CI/CD pipelines, Kubernetes clusters, and AWS infrastructure. Experience with Terraform and observability tools like Prometheus and Grafana is essential.",
    budget: 5000, budgetType: "Monthly", workMode: "Remote", experience: "Expert",
    rating: 4.9, reviewCount: 64,
    skills: ["AWS", "Kubernetes", "Terraform", "Docker", "Prometheus"],
    postedAt: "6 hours ago", duration: "Long-term",
    initials: "CB", avatarColor: "bg-indigo-600", isVerified: true, isFeatured: true,
  },
  {
    id: 9,
    title: "TypeScript Developer for SaaS Product",
    company: "Nexus Labs",
    location: "Mumbai",
    description: "Join our team to build a next-gen SaaS application using TypeScript and modern frameworks. You'll own core features and collaborate closely with designers and backend engineers.",
    budget: 2800, budgetType: "Weekly", workMode: "Remote", experience: "Senior",
    rating: 4.6, reviewCount: 29,
    skills: ["TypeScript", "React", "Node.js", "GraphQL", "Prisma"],
    postedAt: "1 day ago", duration: "6 months",
    initials: "NL", avatarColor: "bg-pink-500", isVerified: true,
  },
  {
    id: 10,
    title: "PHP Laravel Developer — Retail Platform",
    company: "Retail Solutions Co.",
    location: "Ahmedabad",
    description: "Build and maintain e-commerce features for a growing retail platform. Knowledge of Laravel, MySQL, and payment gateway integration (Razorpay / Stripe) is required.",
    budget: 1200, budgetType: "Hourly", workMode: "Hybrid", experience: "Mid",
    rating: 4.1, reviewCount: 15,
    skills: ["PHP", "Laravel", "MySQL", "REST API", "Blade"],
    postedAt: "3 days ago", duration: "Ongoing",
    initials: "RS", avatarColor: "bg-teal-500",
  },
];

// ── Freelancers ───────────────────────────────────────────────────────────────

export const FREELANCERS: Freelancer[] = [
  { id: 1, name: "Ayesha Siddiqui", role: "Senior React Developer", initials: "AS", avatarColor: "bg-gradient-to-br from-purple-400 to-purple-600", rating: 5.0, reviews: 128, rate: 2500, category: "Web Development", skills: ["React", "Next.js", "TypeScript", "Redux"], available: true, location: "Mumbai", experience: "Senior", bio: "5+ years building production React apps for startups and enterprises. Specializing in Next.js, TypeScript, and performance optimization.", completedJobs: 87, successRate: 100 },
  { id: 2, name: "Rahul Mehta2dsgdgg", role: "UI/UX Designer", initials: "RM", avatarColor: "bg-gradient-to-br from-blue-400 to-blue-600", rating: 4.9, reviews: 94, rate: 1800, category: "UI/UX Design", skills: ["Figma", "Adobe XD", "Prototyping", "User Research"], available: true, location: "Bangalore", experience: "Senior", bio: "Product designer with 6 years of experience creating intuitive digital experiences for B2B and B2C products.", completedJobs: 63, successRate: 98 },
  { id: 3, name: "Priya Sharma", role: "Full Stack Developer", initials: "PS", avatarColor: "bg-gradient-to-br from-emerald-400 to-emerald-600", rating: 4.8, reviews: 76, rate: 2200, category: "Web Development", skills: ["Node.js", "React", "MongoDB", "AWS"], available: false, location: "Delhi", experience: "Senior", bio: "Full-stack developer specializing in MERN stack. Love building scalable APIs and clean frontend architectures.", completedJobs: 52, successRate: 97 },
  { id: 4, name: "Vikram Nair", role: "Data Scientist", initials: "VN", avatarColor: "bg-gradient-to-br from-cyan-500 to-cyan-700", rating: 4.9, reviews: 61, rate: 3000, category: "Data Science", skills: ["Python", "TensorFlow", "SQL", "Pandas"], available: true, location: "Hyderabad", experience: "Expert", bio: "Data scientist with 8 years in ML and analytics. Experience in fintech, healthcare, and e-commerce domains.", completedJobs: 44, successRate: 99 },
  { id: 5, name: "Sneha Kapoor", role: "Content Strategist", initials: "SK", avatarColor: "bg-gradient-to-br from-pink-400 to-pink-600", rating: 4.7, reviews: 89, rate: 800, category: "Content Writing", skills: ["Copywriting", "SEO Writing", "Content Strategy", "Blogging"], available: true, location: "Pune", experience: "Mid", bio: "Content strategist helping SaaS and e-commerce brands grow organic traffic through strategic content.", completedJobs: 114, successRate: 96 },
  { id: 6, name: "Arjun Patel", role: "React Native Developer", initials: "AP", avatarColor: "bg-gradient-to-br from-orange-400 to-orange-600", rating: 4.8, reviews: 53, rate: 2000, category: "Mobile App Dev", skills: ["React Native", "iOS", "Android", "Firebase"], available: true, location: "Ahmedabad", experience: "Mid", bio: "Mobile developer with 4 years building cross-platform apps. Published 12+ apps on Play Store and App Store.", completedJobs: 38, successRate: 98 },
  { id: 7, name: "Meera Iyer", role: "Digital Marketing Specialist", initials: "MI", avatarColor: "bg-gradient-to-br from-yellow-500 to-orange-500", rating: 4.6, reviews: 71, rate: 1200, category: "Digital Marketing", skills: ["Google Ads", "Meta Ads", "Analytics", "Email Marketing"], available: false, location: "Chennai", experience: "Mid", bio: "Performance marketer with expertise in paid ads and growth hacking. Managed ₹2Cr+ in ad spend.", completedJobs: 56, successRate: 95 },
  { id: 8, name: "Kabir Singh", role: "DevOps Engineer", initials: "KS", avatarColor: "bg-gradient-to-br from-indigo-500 to-indigo-700", rating: 4.9, reviews: 47, rate: 3500, category: "Web Development", skills: ["AWS", "Kubernetes", "Docker", "Terraform"], available: true, location: "Bangalore", experience: "Expert", bio: "DevOps architect with 7 years in cloud infrastructure. AWS certified with Kubernetes and Terraform expertise.", completedJobs: 31, successRate: 100 },
  { id: 9, name: "Divya Reddy", role: "Graphic Designer", initials: "DR", avatarColor: "bg-gradient-to-br from-rose-400 to-rose-600", rating: 4.7, reviews: 102, rate: 900, category: "Graphic Design", skills: ["Illustrator", "Photoshop", "Branding", "Logo Design"], available: true, location: "Hyderabad", experience: "Mid", bio: "Brand designer creating impactful visual identities for 50+ companies. Specialist in logo design and brand guidelines.", completedJobs: 97, successRate: 97 },
  { id: 10, name: "Sanjay Kumar", role: "SEO Specialist", initials: "SK2", avatarColor: "bg-gradient-to-br from-teal-500 to-teal-700", rating: 4.5, reviews: 66, rate: 1000, category: "SEO & SEM", skills: ["On-page SEO", "Link Building", "Ahrefs", "Technical SEO"], available: true, location: "Jaipur", experience: "Mid", bio: "SEO expert helping businesses rank on page 1 for competitive keywords. 5 years of white-hat SEO experience.", completedJobs: 73, successRate: 93 },
  { id: 11, name: "Riya Desai", role: "Video Editor", initials: "RD", avatarColor: "bg-gradient-to-br from-red-400 to-red-600", rating: 4.8, reviews: 58, rate: 1100, category: "Video Editing", skills: ["Premiere Pro", "After Effects", "Color Grading", "Motion Graphics"], available: false, location: "Mumbai", experience: "Mid", bio: "Video editor specializing in brand videos, YouTube content, and social media reels. 200+ projects delivered.", completedJobs: 89, successRate: 98 },
  { id: 12, name: "Aditya Joshi.....", role: "Junior React Developer", initials: "AJ", avatarColor: "bg-gradient-to-br from-lime-500 to-green-600", rating: 4.3, reviews: 22, rate: 700, category: "Web Development", skills: ["React", "JavaScript", "CSS", "Bootstrap"], available: true, location: "Nagpur", experience: "Entry", bio: "Passionate junior developer with 1 year of experience in React and JavaScript. Quick learner and detail-oriented.", completedJobs: 18, successRate: 91 },
];

// ── Blog Posts ────────────────────────────────────────────────────────────────

export const BLOG_POSTS: BlogPost[] = [
  { id: 1, category: "Freelancing Tips", title: "How to Write a Proposal That Actually Gets Hired", excerpt: "Most proposals are ignored within seconds. Learn the exact structure that gets employers to say yes — with real examples from top-rated freelancers on WinkGetJob.", author: "Priya Sharma", authorRole: "CEO, WinkGetJob", authorEmoji: "👩‍💼", date: "Apr 28, 2026", readTime: "6 min read", featured: true, tags: ["proposals", "getting hired", "tips"], bg: "bg-green-50", accent: "text-green-600", badge: "bg-green-100 text-green-700" },
  { id: 2, category: "Hiring Guides", title: "The Complete Guide to Hiring a Freelance Developer in India", excerpt: "From writing the job description to releasing the final payment — everything employers need to know before posting their first tech project.", author: "Arjun Mehta", authorRole: "CTO, WinkGetJob", authorEmoji: "👨‍💻", date: "Apr 22, 2026", readTime: "9 min read", featured: false, tags: ["hiring", "developers", "guide"], bg: "bg-blue-50", accent: "text-blue-600", badge: "bg-blue-100 text-blue-700" },
  { id: 3, category: "Success Stories", title: "From ₹15K/month Job to ₹2L/month Freelancer — Rohit's Story", excerpt: "Rohit Verma quit his 9-to-5 in Pune two years ago. Today he earns more than his former manager. Here's exactly how he did it.", author: "Sneha Patel", authorRole: "Head of Product", authorEmoji: "👩‍🎨", date: "Apr 18, 2026", readTime: "5 min read", featured: false, tags: ["success story", "freelancer", "income"], bg: "bg-purple-50", accent: "text-purple-600", badge: "bg-purple-100 text-purple-700" },
  { id: 4, category: "Product Updates", title: "Introducing Smart Matching — AI-Powered Job Recommendations", excerpt: "We've rebuilt our recommendation engine from the ground up. Here's what changed, why it matters, and how to make the most of it.", author: "Kavya Nair", authorRole: "Head of Engineering", authorEmoji: "👩‍🔬", date: "Apr 14, 2026", readTime: "4 min read", featured: false, tags: ["product", "AI", "new feature"], bg: "bg-cyan-50", accent: "text-cyan-600", badge: "bg-cyan-100 text-cyan-700" },
  { id: 5, category: "Industry Insights", title: "The State of Freelancing in India 2026 — Key Trends", excerpt: "We surveyed 5,000 freelancers and 1,200 employers. Here are the most surprising findings about how India works in 2026.", author: "Rohan Das", authorRole: "Head of Growth", authorEmoji: "👨‍📈", date: "Apr 8, 2026", readTime: "12 min read", featured: false, tags: ["industry", "trends", "report"], bg: "bg-orange-50", accent: "text-orange-600", badge: "bg-orange-100 text-orange-700" },
  { id: 6, category: "Freelancing Tips", title: "Setting Your Rate as a Freelancer — Stop Undercharging", excerpt: "Most new freelancers charge too little out of fear. Here's a data-backed framework to price your work confidently and get clients who respect it.", author: "Priya Sharma", authorRole: "CEO, WinkGetJob", authorEmoji: "👩‍💼", date: "Apr 2, 2026", readTime: "7 min read", featured: false, tags: ["pricing", "rates", "freelancing"], bg: "bg-rose-50", accent: "text-rose-600", badge: "bg-rose-100 text-rose-700" },
];

// ── Trusted companies ─────────────────────────────────────────────────────────

export const TRUSTED_COMPANIES: TrustedCompany[] = [
  { id: 1, name: "Infosys" },
  { id: 2, name: "Wipro" },
  { id: 3, name: "Razorpay" },
  { id: 4, name: "PhonePe" },
  { id: 5, name: "Zomato" },
  { id: 6, name: "Swiggy" },
  { id: 7, name: "Meesho" },
];

export function getTrustedCompanies(): TrustedCompany[] {
  return TRUSTED_COMPANIES;
}

// ── Homepage categories ───────────────────────────────────────────────────────

export const HOME_CATEGORIES: HomeCategory[] = [
  { name: "Web Development", slug: "web-development", icon: "💻", count: "12,400+ freelancers", bg: "bg-blue-50", text: "text-blue-600" },
  { name: "UI/UX Design", slug: "ui-ux-design", icon: "🎨", count: "8,200+ freelancers", bg: "bg-purple-50", text: "text-purple-600" },
  { name: "Digital Marketing", slug: "digital-marketing", icon: "📈", count: "6,800+ freelancers", bg: "bg-orange-50", text: "text-orange-600" },
  { name: "Content Writing", slug: "content-writing", icon: "✍️", count: "9,100+ freelancers", bg: "bg-pink-50", text: "text-pink-600" },
  { name: "Mobile App Dev", slug: "mobile-app-dev", icon: "📱", count: "5,600+ freelancers", bg: "bg-green-50", text: "text-green-600" },
  { name: "Data Science", slug: "data-science", icon: "📊", count: "4,300+ freelancers", bg: "bg-cyan-50", text: "text-cyan-600" },
  { name: "Video Editing", slug: "video-editing", icon: "🎬", count: "3,700+ freelancers", bg: "bg-red-50", text: "text-red-600" },
  { name: "SEO & SEM", slug: "seo-sem", icon: "🔍", count: "5,200+ freelancers", bg: "bg-yellow-50", text: "text-yellow-600" },
];

// ── Server-side helpers (used by server components / API routes directly) ─────

export function getPublicStats(): PublicStats {
  return {
    totalFreelancers: FREELANCERS.length,
    totalProjects: 14800,
    totalPaidOut: 400000000,
    satisfactionRate: 98,
    avgRating: 4.9,
    categoriesCount: 200,
  };
}

export function getFeaturedFreelancers(limit = 6): Freelancer[] {
  return FREELANCERS.filter((f) => f.available).slice(0, limit);
}

export function getTopRatedFreelancers(limit = 6): Freelancer[] {
  return [...FREELANCERS]
    .sort((a, b) => b.rating - a.rating || b.reviews - a.reviews)
    .slice(0, limit);
}

export function getJobFilterMeta() {
  return {
    experienceCounts: Object.fromEntries(
      (["Entry", "Mid", "Senior", "Expert"] as ExperienceLevel[]).map((lvl) => [
        lvl, JOBS.filter((j) => j.experience === lvl).length,
      ])
    ),
    jobTypeCounts: Object.fromEntries(
      (["Hourly", "Weekly", "Monthly", "Fixed"] as JobType[]).map((t) => [
        t, JOBS.filter((j) => j.budgetType === t).length,
      ])
    ),
    workModeCounts: Object.fromEntries(
      (["Remote", "On-site", "Hybrid"] as WorkMode[]).map((m) => [
        m, JOBS.filter((j) => j.workMode === m).length,
      ])
    ),
  };
}

export function getFreelancerFilterMeta() {
  const ALL_CATS: FreelancerCategory[] = [
    "Web Development", "UI/UX Design", "Digital Marketing", "Content Writing",
    "Mobile App Dev", "Data Science", "Video Editing", "SEO & SEM", "Graphic Design",
  ];
  return {
    categoryCounts: Object.fromEntries(
      ALL_CATS.map((cat) => [cat, FREELANCERS.filter((f) => f.category === cat).length])
    ),
    experienceCounts: Object.fromEntries(
      (["Entry", "Mid", "Senior", "Expert"] as ExperienceLevel[]).map((lvl) => [
        lvl, FREELANCERS.filter((f) => f.experience === lvl).length,
      ])
    ),
  };
}
