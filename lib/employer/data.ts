// In-memory employer data store — reset on hot-reload; replace with DB later

export interface EmployerJob {
  id: string;
  title: string;
  category: string;
  budget: string;
  type: "Hourly" | "Monthly" | "Fixed Price";
  experience: string;
  workMode: string;
  applications: number;
  newApplications: number;
  postedAt: string;
  deadline: string;
  status: "Active" | "Paused" | "Closed";
  skills: string[];
  hires: number;
  // Extended fields from post-job form
  description?: string;
  department?: string;
  jobRole?: string;
  salaryMin?: number;
  salaryMax?: number;
  salaryType?: "Monthly" | "Annual" | "Hourly";
  jobType?: "Office" | "Field" | "Hybrid";
  employmentType?: "Full Time" | "Part Time" | "Contract" | "Internship";
  shift?: "Day" | "Night" | "Rotational" | "Flexible";
  education?: string;
  gender?: "Any" | "Male" | "Female";
  faqs?: { q: string; a: string }[];
}

export interface EmployerApplication {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  role: string;
  rating: number;
  reviews: number;
  proposed: string;
  experience: string;
  jobTitle: string;
  jobId: string;
  excerpt: string;
  submittedAt: string;
  status: "Pending" | "Shortlisted" | "Accepted" | "Rejected";
  skills: string[];
  completionRate: number;
}

export interface ReceivedProposal {
  id: string;
  freelancer: string;
  freelancerInitials: string;
  freelancerBg: string;
  freelancerTitle: string;
  freelancerRating: number;
  freelancerReviews: number;
  freelancerLocation: string;
  jobId: string;
  jobTitle: string;
  bidAmount: string;
  budgetType: string;
  jobBudget: string;
  availability: string;
  submittedOn: string;
  coverLetterPreview: string;
  skills: string[];
  status: "new" | "shortlisted" | "accepted" | "rejected";
}

export interface SentInvitation {
  id: string;
  freelancer: string;
  freelancerInitials: string;
  freelancerBg: string;
  freelancerTitle: string;
  freelancerRating: number;
  freelancerReviews: number;
  jobId: string;
  jobTitle: string;
  sentOn: string;
  offeredBudget: string;
  message: string;
  status: "pending" | "accepted" | "declined";
}

export interface EscrowContract {
  id: string;
  jobTitle: string;
  freelancer: { name: string; initials: string; color: string };
  totalAmount: number;
  releasedAmount: number;
  milestone: string;
  dueDate: string;
  status: "Held" | "Pending Release" | "Released" | "Disputed";
  progress: number;
}

export interface EscrowTransaction {
  id: string;
  description: string;
  amount: number;
  type: "Funded" | "Released" | "Refunded" | "Fee";
  date: string;
  ref: string;
}

export interface ChatMessage {
  id: string;
  text: string;
  time: string;
  fromMe: boolean;
}

export interface Conversation {
  id: string;
  name: string;
  initials: string;
  avatarColor: string;
  role: string;
  jobTitle: string;
  lastMessage: string;
  lastTime: string;
  unread: number;
  online: boolean;
  messages: ChatMessage[];
}

export interface PendingReview {
  id: string;
  projectTitle: string;
  freelancer: string;
  freelancerRole: string;
  freelancerInitials: string;
  freelancerColor: string;
  completedAt: string;
  budget: string;
  deadline: string;
}

export interface ReceivedReview {
  id: string;
  projectTitle: string;
  reviewer: string;
  reviewerRole: string;
  reviewerInitials: string;
  reviewerColor: string;
  rating: number;
  feedback: string;
  date: string;
  tags: string[];
}

export interface EmployerSettings {
  company: {
    name: string; website: string; industry: string;
    companySize: string; description: string; location: string; founded: string;
    logoUrl: string; bannerUrl: string;
  };
  account: { email: string; phone: string };
  notifications: Record<string, boolean>;
  billing: {
    billingName: string; gstin: string; billingAddress: string;
    billingCity: string; billingPin: string;
  };
}

export interface EmployerProfile {
  company: {
    name: string; initials: string; category: string; subCategory: string;
    type: string; size: string; founded: string; headOffice: string;
    website: string; followers: number; about: string;
  };
  services: string[];
  socialLinks: Array<{ name: string; label: string; url: string; bg: string; hover: string; followers: string }>;
  achievements: Array<{ title: string; org: string; year: string; icon: string; color: string; badge: string }>;
  keyPersons: Array<{ name: string; role: string; initials: string; color: string; linkedin: string }>;
  posts: Array<{ id: string; date: string; content: string; likes: number; comments: number; tag: string; tagColor: string }>;
  hiringDepartments: Array<{ dept: string; icon: string; roles: string[]; count: number; active: boolean }>;
  metrics: Array<{ label: string; value: string; icon: string }>;
  employerRatings: Array<{ label: string; value: number }>;
}

// ── Jobs ──────────────────────────────────────────────────────────────────────
const _defaultJobs: EmployerJob[] = [
  { id: "1", title: "Senior Frontend Developer", category: "Web Development", budget: "₹2,500–₹3,500/hr", type: "Hourly", experience: "Senior", workMode: "Remote", applications: 12, newApplications: 3, postedAt: "2 days ago", deadline: "15 May 2026", status: "Active", skills: ["React", "TypeScript", "Next.js"], hires: 0 },
  { id: "2", title: "Product Designer (UI/UX)", category: "UI/UX Design", budget: "₹80,000/mo", type: "Monthly", experience: "Mid Level", workMode: "Hybrid", applications: 8, newApplications: 1, postedAt: "1 week ago", deadline: "20 May 2026", status: "Active", skills: ["Figma", "Prototyping", "Design Systems"], hires: 0 },
  { id: "3", title: "Technical Content Writer", category: "Content Writing", budget: "₹800/hr", type: "Hourly", experience: "Entry Level", workMode: "Remote", applications: 5, newApplications: 0, postedAt: "3 days ago", deadline: "10 May 2026", status: "Paused", skills: ["Technical Writing", "SEO", "WordPress"], hires: 0 },
  { id: "4", title: "DevOps & Cloud Engineer", category: "DevOps & Cloud", budget: "₹1,20,000/mo", type: "Monthly", experience: "Expert", workMode: "Remote", applications: 3, newApplications: 2, postedAt: "1 day ago", deadline: "30 May 2026", status: "Active", skills: ["AWS", "Kubernetes", "Terraform", "Docker"], hires: 0 },
  { id: "5", title: "Backend API Developer (Django)", category: "Web Development", budget: "₹75,000", type: "Fixed Price", experience: "Mid Level", workMode: "Remote", applications: 11, newApplications: 0, postedAt: "3 weeks ago", deadline: "1 Apr 2026", status: "Closed", skills: ["Python", "Django", "PostgreSQL", "REST API"], hires: 1 },
];
// Singleton survives Next.js hot-reloads in dev so posted jobs aren't lost on navigation
const _g = global as typeof global & { _employerJobs?: EmployerJob[] };
if (!_g._employerJobs) _g._employerJobs = _defaultJobs;
export const employerJobs: EmployerJob[] = _g._employerJobs;

// ── Applications ──────────────────────────────────────────────────────────────
export const employerApplications: EmployerApplication[] = [
  { id: "1", name: "Ayesha Siddiqui", initials: "AS", avatarColor: "bg-purple-500", role: "React Developer", rating: 4.8, reviews: 42, proposed: "₹3,000/hr", experience: "Senior", jobTitle: "Senior Frontend Developer", jobId: "1", excerpt: "I have 6 years of experience building production React apps. I've delivered 30+ projects on similar platforms and specialize in performance optimization and scalable architecture.", submittedAt: "2 hours ago", status: "Pending", skills: ["React", "TypeScript", "Next.js", "GraphQL"], completionRate: 98 },
  { id: "2", name: "Vikram Nair", initials: "VN", avatarColor: "bg-blue-500", role: "Full Stack Engineer", rating: 4.6, reviews: 28, proposed: "₹2,200/hr", experience: "Mid Level", jobTitle: "Senior Frontend Developer", jobId: "1", excerpt: "MERN stack developer with 4 years experience. I've built 3 SaaS products from scratch and am comfortable with both frontend and backend architecture.", submittedAt: "5 hours ago", status: "Pending", skills: ["React", "Node.js", "MongoDB"], completionRate: 95 },
  { id: "3", name: "Pooja Desai", initials: "PD", avatarColor: "bg-pink-500", role: "UI/UX Designer", rating: 4.9, reviews: 67, proposed: "₹80,000/mo", experience: "Senior", jobTitle: "Product Designer (UI/UX)", jobId: "2", excerpt: "Top-rated designer with expertise in Figma, design systems, and user research. Previously worked with 2 funded startups improving conversion by 40%.", submittedAt: "1 day ago", status: "Shortlisted", skills: ["Figma", "Prototyping", "Design Systems", "User Research"], completionRate: 100 },
  { id: "4", name: "Arjun Kapoor", initials: "AK", avatarColor: "bg-cyan-600", role: "DevOps Engineer", rating: 4.7, reviews: 33, proposed: "₹1,10,000/mo", experience: "Expert", jobTitle: "DevOps & Cloud Engineer", jobId: "4", excerpt: "AWS certified engineer with deep Kubernetes and Terraform expertise. Managed infra for 2 startups scaling to 1M+ users. Available from next week.", submittedAt: "3 hours ago", status: "Pending", skills: ["AWS", "Kubernetes", "Terraform", "Docker", "CI/CD"], completionRate: 97 },
  { id: "5", name: "Meera Rao", initials: "MR", avatarColor: "bg-rose-500", role: "Content Strategist", rating: 4.5, reviews: 19, proposed: "₹700/hr", experience: "Mid Level", jobTitle: "Technical Content Writer", jobId: "3", excerpt: "SEO-focused writer with 5 years in tech blogging and documentation. Fluent in turning complex technical concepts into clear, readable content.", submittedAt: "2 days ago", status: "Rejected", skills: ["Technical Writing", "SEO", "WordPress"], completionRate: 90 },
  { id: "6", name: "Rohan Menon", initials: "RM", avatarColor: "bg-green-600", role: "React Developer", rating: 4.4, reviews: 11, proposed: "₹2,800/hr", experience: "Mid Level", jobTitle: "Senior Frontend Developer", jobId: "1", excerpt: "3 years working with React and Redux. Built dashboards and admin panels for fintech clients. Open to long-term engagement.", submittedAt: "1 day ago", status: "Accepted", skills: ["React", "Redux", "CSS", "Webpack"], completionRate: 93 },
];

// ── Received Proposals ────────────────────────────────────────────────────────
export const receivedProposals: ReceivedProposal[] = [
  { id: "1", freelancer: "Rahul Sharma", freelancerInitials: "RS", freelancerBg: "bg-green-100 text-green-700", freelancerTitle: "Senior React Developer", freelancerRating: 4.9, freelancerReviews: 42, freelancerLocation: "Pune, India", jobId: "1", jobTitle: "Build a React E-Commerce Dashboard", bidAmount: "₹42,000", budgetType: "Fixed", jobBudget: "₹45,000", availability: "Immediately", submittedOn: "May 14, 2026", coverLetterPreview: "I have 5+ years of React experience and have built 3 large-scale e-commerce dashboards. I'm confident I can deliver this within the deadline. My last project for FinTech Corp achieved a 40% improvement in page load time...", skills: ["React", "TypeScript", "Redux", "Tailwind CSS", "Next.js"], status: "new" },
  { id: "2", freelancer: "Priya Nair", freelancerInitials: "PN", freelancerBg: "bg-purple-100 text-purple-700", freelancerTitle: "Full Stack Developer", freelancerRating: 4.7, freelancerReviews: 28, freelancerLocation: "Bangalore, India", jobId: "1", jobTitle: "Build a React E-Commerce Dashboard", bidAmount: "₹38,000", budgetType: "Fixed", jobBudget: "₹45,000", availability: "1 week", submittedOn: "May 13, 2026", coverLetterPreview: "Hi, I specialise in React and have delivered 10+ dashboard projects. I would love to work on your e-commerce platform. My portfolio includes a real-time analytics dashboard for a logistics startup...", skills: ["React", "Node.js", "MongoDB", "Chart.js"], status: "shortlisted" },
  { id: "3", freelancer: "Aakash Verma", freelancerInitials: "AV", freelancerBg: "bg-cyan-100 text-cyan-700", freelancerTitle: "MERN Stack Developer", freelancerRating: 4.5, freelancerReviews: 17, freelancerLocation: "Delhi, India", jobId: "2", jobTitle: "Node.js REST API for Mobile App", bidAmount: "₹26,000", budgetType: "Fixed", jobBudget: "₹28,000", availability: "Immediately", submittedOn: "May 12, 2026", coverLetterPreview: "I've built REST APIs for 5 mobile apps using Node.js, Express and MongoDB with JWT authentication and real-time features via WebSockets...", skills: ["Node.js", "Express", "MongoDB", "JWT", "WebSockets"], status: "new" },
  { id: "4", freelancer: "Sneha Kulkarni", freelancerInitials: "SK", freelancerBg: "bg-rose-100 text-rose-700", freelancerTitle: "Backend Engineer", freelancerRating: 4.8, freelancerReviews: 35, freelancerLocation: "Mumbai, India", jobId: "2", jobTitle: "Node.js REST API for Mobile App", bidAmount: "₹28,000", budgetType: "Fixed", jobBudget: "₹28,000", availability: "2 weeks", submittedOn: "May 11, 2026", coverLetterPreview: "I have extensive experience designing scalable REST APIs for mobile applications. My last API handled 50K concurrent users with 99.9% uptime...", skills: ["Node.js", "PostgreSQL", "Redis", "Docker", "AWS"], status: "accepted" },
  { id: "5", freelancer: "Dev Patel", freelancerInitials: "DP", freelancerBg: "bg-orange-100 text-orange-700", freelancerTitle: "WordPress & PHP Developer", freelancerRating: 4.2, freelancerReviews: 11, freelancerLocation: "Ahmedabad, India", jobId: "3", jobTitle: "WordPress Landing Page", bidAmount: "₹12,000", budgetType: "Fixed", jobBudget: "₹15,000", availability: "Immediately", submittedOn: "May 9, 2026", coverLetterPreview: "I have built 30+ WordPress sites with custom themes and WooCommerce integration. I can deliver pixel-perfect results within your timeline...", skills: ["WordPress", "PHP", "CSS", "WooCommerce"], status: "rejected" },
];

// ── Sent Invitations ──────────────────────────────────────────────────────────
export const sentInvitations: SentInvitation[] = [
  { id: "1", freelancer: "Karan Mehta", freelancerInitials: "KM", freelancerBg: "bg-indigo-100 text-indigo-700", freelancerTitle: "Senior UI/UX Designer", freelancerRating: 4.9, freelancerReviews: 64, jobId: "4", jobTitle: "UI/UX Redesign for Dashboard", sentOn: "May 15, 2026", offeredBudget: "₹50,000", message: "Hi Karan, we reviewed your portfolio and think you'd be a great fit for our dashboard redesign project. We'd love to discuss the scope with you.", status: "pending" },
  { id: "2", freelancer: "Meera Joshi", freelancerInitials: "MJ", freelancerBg: "bg-teal-100 text-teal-700", freelancerTitle: "React & Next.js Developer", freelancerRating: 4.8, freelancerReviews: 39, jobId: "1", jobTitle: "Build a React E-Commerce Dashboard", sentOn: "May 10, 2026", offeredBudget: "₹45,000", message: "Hi Meera, your work on the RetailX project caught our eye. We are building a similar e-commerce dashboard and would like to invite you to submit a proposal.", status: "accepted" },
  { id: "3", freelancer: "Arjun Das", freelancerInitials: "AD", freelancerBg: "bg-slate-100 text-slate-700", freelancerTitle: "Python & Django Developer", freelancerRating: 4.6, freelancerReviews: 22, jobId: "5", jobTitle: "Python Data Pipeline", sentOn: "May 5, 2026", offeredBudget: "₹35,000", message: "Hi Arjun, we are looking for a Python developer to build an ETL pipeline. Based on your profile we think you would be a great fit.", status: "declined" },
];

// ── Escrow Contracts ──────────────────────────────────────────────────────────
export const escrowContracts: EscrowContract[] = [
  { id: "1", jobTitle: "E-commerce React App", freelancer: { name: "Rahul Sharma", initials: "RS", color: "bg-green-600" }, totalAmount: 145000, releasedAmount: 45000, milestone: "Milestone 3: Checkout & Payments", dueDate: "8 May 2026", status: "Held", progress: 65 },
  { id: "2", jobTitle: "Backend API (Django)", freelancer: { name: "Priya Mehta", initials: "PM", color: "bg-indigo-500" }, totalAmount: 75000, releasedAmount: 0, milestone: "Milestone 1: Core API Setup", dueDate: "17 May 2026", status: "Held", progress: 30 },
  { id: "3", jobTitle: "Mobile App (React Native)", freelancer: { name: "Sanjay Joshi", initials: "SJ", color: "bg-orange-500" }, totalAmount: 120000, releasedAmount: 85000, milestone: "Final Milestone: App Store Release", dueDate: "5 May 2026", status: "Pending Release", progress: 88 },
];

// ── Transactions ──────────────────────────────────────────────────────────────
export const escrowTransactions: EscrowTransaction[] = [
  { id: "1", description: "Escrow funded — E-commerce React App", amount: 145000, type: "Funded", date: "28 Apr 2026", ref: "TXN-2026-0481" },
  { id: "2", description: "Milestone released — Rahul Sharma", amount: 45000, type: "Released", date: "22 Apr 2026", ref: "TXN-2026-0399" },
  { id: "3", description: "Escrow funded — Backend API (Django)", amount: 75000, type: "Funded", date: "20 Apr 2026", ref: "TXN-2026-0371" },
  { id: "4", description: "Platform fee", amount: 2250, type: "Fee", date: "22 Apr 2026", ref: "FEE-2026-0088" },
  { id: "5", description: "Escrow funded — Mobile App", amount: 120000, type: "Funded", date: "10 Apr 2026", ref: "TXN-2026-0290" },
  { id: "6", description: "Milestone released — Sanjay Joshi", amount: 85000, type: "Released", date: "15 Apr 2026", ref: "TXN-2026-0322" },
  { id: "7", description: "Platform fee", amount: 4250, type: "Fee", date: "15 Apr 2026", ref: "FEE-2026-0071" },
];

// ── Conversations ─────────────────────────────────────────────────────────────
export const conversations: Conversation[] = [
  { id: "1", name: "Rahul Sharma", initials: "RS", avatarColor: "bg-green-600", role: "React Developer", jobTitle: "E-commerce React App", lastMessage: "I'll have the checkout flow ready by Friday.", lastTime: "10:42 AM", unread: 2, online: true, messages: [{ id: "1", text: "Hi Rahul, how's the checkout flow coming along?", time: "10:00 AM", fromMe: true }, { id: "2", text: "Going well! I've finished the cart logic and am working on the payment integration now.", time: "10:15 AM", fromMe: false }, { id: "3", text: "Great! Will the Razorpay integration be done by EOD?", time: "10:30 AM", fromMe: true }, { id: "4", text: "Yes, should be done by 5 PM. I'll share the demo link once it's up.", time: "10:38 AM", fromMe: false }, { id: "5", text: "I'll have the checkout flow ready by Friday.", time: "10:42 AM", fromMe: false }] },
  { id: "2", name: "Priya Mehta", initials: "PM", avatarColor: "bg-indigo-500", role: "Python Developer", jobTitle: "Backend API (Django)", lastMessage: "Sent you the API docs. Please review when you get a chance.", lastTime: "Yesterday", unread: 1, online: false, messages: [{ id: "1", text: "Priya, can you share the API documentation for the user endpoints?", time: "Yesterday 3:00 PM", fromMe: true }, { id: "2", text: "Sure! Let me compile that and send it over.", time: "Yesterday 3:15 PM", fromMe: false }, { id: "3", text: "Sent you the API docs. Please review when you get a chance.", time: "Yesterday 4:00 PM", fromMe: false }] },
  { id: "3", name: "Pooja Desai", initials: "PD", avatarColor: "bg-pink-500", role: "UI/UX Designer", jobTitle: "Product Designer (UI/UX)", lastMessage: "The new Figma frames are ready for review.", lastTime: "Mon", unread: 0, online: true, messages: [{ id: "1", text: "Pooja, we need to revise the onboarding flow based on the latest feedback.", time: "Mon 11:00 AM", fromMe: true }, { id: "2", text: "Got it. I'll create 2 variants — one minimal and one with illustrations.", time: "Mon 11:20 AM", fromMe: false }, { id: "3", text: "Perfect. Can you have them ready by Wednesday?", time: "Mon 11:25 AM", fromMe: true }, { id: "4", text: "The new Figma frames are ready for review.", time: "Mon 2:00 PM", fromMe: false }] },
  { id: "4", name: "Arjun Kapoor", initials: "AK", avatarColor: "bg-cyan-600", role: "DevOps Engineer", jobTitle: "DevOps & Cloud Engineer", lastMessage: "The Kubernetes cluster is up and running.", lastTime: "Sun", unread: 0, online: false, messages: [{ id: "1", text: "Arjun, what's the status of the staging environment?", time: "Sun 9:00 AM", fromMe: true }, { id: "2", text: "Setting up the EKS cluster now. Should be live in an hour.", time: "Sun 9:15 AM", fromMe: false }, { id: "3", text: "The Kubernetes cluster is up and running.", time: "Sun 10:10 AM", fromMe: false }] },
];

// ── Reviews ───────────────────────────────────────────────────────────────────
export const pendingReviews: PendingReview[] = [
  { id: "1", projectTitle: "E-commerce React Application", freelancer: "Rahul Sharma", freelancerRole: "Senior React Developer", freelancerInitials: "RS", freelancerColor: "from-green-500 to-emerald-600", completedAt: "April 28, 2026", budget: "₹45,000", deadline: "7 days left" },
  { id: "2", projectTitle: "Mobile App — React Native", freelancer: "Sanjay Joshi", freelancerRole: "React Native Developer", freelancerInitials: "SJ", freelancerColor: "from-orange-400 to-red-500", completedAt: "April 22, 2026", budget: "₹85,000", deadline: "3 days left" },
];

export const receivedReviews: ReceivedReview[] = [
  { id: "1", projectTitle: "Brand Identity & Logo Design", reviewer: "Nisha Kapoor", reviewerRole: "Graphic Designer", reviewerInitials: "NK", reviewerColor: "bg-pink-500", rating: 5, feedback: "TechVision is an absolute pleasure to work with. Requirements were crystal clear, feedback was prompt, and payments were released on time. This is how a professional client relationship should look.", date: "April 10, 2026", tags: ["Clear Requirements", "On-time Payment", "Professional"] },
  { id: "2", projectTitle: "SEO & Content Strategy", reviewer: "Deepak Sharma", reviewerRole: "SEO Specialist", reviewerInitials: "DS", reviewerColor: "bg-blue-500", rating: 4, feedback: "Great communication throughout the entire project. They respected timelines, gave constructive feedback, and the escrow system gave me complete confidence. Would work again.", date: "March 28, 2026", tags: ["Good Communication", "Fair Expectations"] },
  { id: "3", projectTitle: "CRM Integration (Salesforce)", reviewer: "Aishwarya Patel", reviewerRole: "Full Stack Developer", reviewerInitials: "AP", reviewerColor: "bg-indigo-500", rating: 5, feedback: "Professional team, clear brief, and fair budget. There were a few revision requests mid-project but they were reasonable. Would recommend as an employer.", date: "March 5, 2026", tags: ["Reasonable Revisions", "Fair Budget", "Responsive"] },
];

export interface EmployerPlan {
  name: string;
  price: string;
  renewsOn: string;
  status: "Active" | "Expired" | "Cancelled";
  features: { jobPosts: string; activeJobs: string; featuredListings: string };
}

export interface PaymentMethod {
  id: string;
  type: "UPI" | "Card" | "NetBanking" | "Wallet";
  label: string;
  detail: string;
  isDefault: boolean;
}

export interface EmployerInvoice {
  id: string;
  month: string;
  amount: string;
  plan: string;
  status: "Paid" | "Pending" | "Failed";
}

// ── Settings ──────────────────────────────────────────────────────────────────
export const employerSettings: EmployerSettings = {
  company: { name: "TechVision Pvt Ltd", website: "https://techvision.in", industry: "Information Technology", companySize: "11–50", description: "We build cutting-edge SaaS products for the Indian market. Our team of 35+ engineers and designers is passionate about creating world-class digital experiences.", location: "Bengaluru, Karnataka", founded: "2019", logoUrl: "", bannerUrl: "" },
  account: { email: "hr@techvision.in", phone: "+91 98765 43210" },
  notifications: { newApplication: true, applicationUpdate: true, messages: true, contractMilestone: true, paymentRelease: true, jobExpiry: false, weeklyReport: true, platformUpdates: false },
  billing: { billingName: "TechVision Pvt Ltd", gstin: "29AABCT1234A1Z5", billingAddress: "42, Outer Ring Road, Marathahalli", billingCity: "Bengaluru", billingPin: "560037" },
};

export const employerPlan: EmployerPlan = {
  name: "Business Plan",
  price: "₹4,999/month",
  renewsOn: "1 Jun 2026",
  status: "Active",
  features: { jobPosts: "Unlimited", activeJobs: "25", featuredListings: "5/mo" },
};

export const paymentMethods: PaymentMethod[] = [
  { id: "1", type: "UPI", label: "UPI", detail: "hr@techvision", isDefault: true },
];

export const employerInvoices: EmployerInvoice[] = [
  { id: "1", month: "April 2026", amount: "₹5,749", plan: "Business", status: "Paid" },
  { id: "2", month: "March 2026", amount: "₹5,749", plan: "Business", status: "Paid" },
  { id: "3", month: "February 2026", amount: "₹5,749", plan: "Business", status: "Paid" },
];

// ── Profile ───────────────────────────────────────────────────────────────────
export const employerProfile: EmployerProfile = {
  company: { name: "TechVision Pvt Ltd", initials: "TV", category: "Software Products & SaaS", subCategory: "B2B Technology", type: "Pvt Ltd", size: "51–200", founded: "2019", headOffice: "Bangalore, Karnataka, India", website: "techvision.co.in", followers: 1284, about: "TechVision Pvt Ltd is a Bangalore-based product company building next-generation B2B SaaS tools for the Indian SME market. Founded in 2019, we serve 500+ businesses with our suite of ERP, CRM, and analytics solutions. We partner with talented freelancers for product development, design, and content — offering long-term engagements, competitive compensation, and a culture of creative freedom." },
  services: ["SaaS Development", "ERP Solutions", "CRM Integration", "Mobile App Development", "UI/UX Design", "Data Analytics", "Cloud Infrastructure", "API Development"],
  socialLinks: [
    { name: "LinkedIn", label: "in", url: "#", bg: "bg-blue-700", hover: "hover:bg-blue-800", followers: "3.2K" },
    { name: "Twitter / X", label: "𝕏", url: "#", bg: "bg-slate-900", hover: "hover:bg-black", followers: "1.8K" },
    { name: "Instagram", label: "▣", url: "#", bg: "bg-gradient-to-br from-purple-500 to-pink-500", hover: "hover:opacity-90", followers: "920" },
    { name: "YouTube", label: "▶", url: "#", bg: "bg-red-600", hover: "hover:bg-red-700", followers: "480" },
  ],
  achievements: [
    { title: "Best B2B SaaS Startup", org: "Nasscom Awards", year: "2024", icon: "🏆", color: "from-amber-50 to-yellow-50 border-amber-200", badge: "bg-amber-100 text-amber-700" },
    { title: "Top 50 Startups to Watch", org: "Economic Times", year: "2023", icon: "🌟", color: "from-blue-50 to-indigo-50 border-blue-200", badge: "bg-blue-100 text-blue-700" },
    { title: "ISO 27001 Certified", org: "Bureau Veritas", year: "2022", icon: "🛡️", color: "from-green-50 to-emerald-50 border-green-200", badge: "bg-green-100 text-green-700" },
    { title: "1 Lakh+ Active Users", org: "Internal Milestone", year: "2025", icon: "🎯", color: "from-purple-50 to-violet-50 border-purple-200", badge: "bg-purple-100 text-purple-700" },
  ],
  keyPersons: [
    { name: "Arjun Mehta", role: "Founder & CEO", initials: "AM", color: "from-indigo-500 to-blue-600", linkedin: "#" },
    { name: "Priya Sharma", role: "Chief Technology Officer", initials: "PS", color: "from-purple-500 to-violet-600", linkedin: "#" },
    { name: "Vikram Nair", role: "Head of Product", initials: "VN", color: "from-teal-500 to-cyan-600", linkedin: "#" },
    { name: "Divya Patel", role: "VP Engineering", initials: "DP", color: "from-rose-500 to-pink-600", linkedin: "#" },
  ],
  posts: [
    { id: "1", date: "April 28, 2026", content: "🚀 We're excited to announce the launch of TechVision CRM 3.0 — now with AI-powered insights and deeper Zoho integration! Check out the release notes on our website.", likes: 48, comments: 12, tag: "Product Update", tagColor: "bg-blue-100 text-blue-700" },
    { id: "2", date: "April 15, 2026", content: "We're hiring! Looking for talented React & Node.js developers to join our growing team. If you love building scalable SaaS products, apply via WinkGetJob — link in bio.", likes: 74, comments: 23, tag: "Hiring", tagColor: "bg-green-100 text-green-700" },
    { id: "3", date: "March 30, 2026", content: "Proud to cross the ₹10 Cr ARR milestone! 🎉 Thank you to our incredible team and the 500+ businesses that trust TechVision every day.", likes: 132, comments: 41, tag: "Milestone", tagColor: "bg-amber-100 text-amber-700" },
  ],
  hiringDepartments: [
    { dept: "Engineering", icon: "💻", roles: ["Frontend Developer", "Backend Engineer", "DevOps", "QA Engineer"], count: 4, active: true },
    { dept: "Design", icon: "🎨", roles: ["UI/UX Designer", "Graphic Designer"], count: 2, active: true },
    { dept: "Marketing", icon: "📣", roles: ["Content Writer", "SEO Specialist"], count: 2, active: true },
    { dept: "Sales", icon: "📊", roles: ["Business Development Manager"], count: 1, active: false },
    { dept: "Finance", icon: "💰", roles: ["Accountant", "Financial Analyst"], count: 2, active: false },
  ],
  metrics: [
    { label: "Jobs Posted", value: "18", icon: "📋" },
    { label: "Freelancers Hired", value: "14", icon: "👥" },
    { label: "Avg. Rating Given", value: "4.8★", icon: "⭐" },
    { label: "Total Spent", value: "₹8.4L", icon: "💰" },
  ],
  employerRatings: [
    { label: "Payment Timeliness", value: 4.9 },
    { label: "Clear Requirements", value: 4.7 },
    { label: "Communication", value: 4.8 },
    { label: "Fair Expectations", value: 4.6 },
    { label: "Overall Rating", value: 4.8 },
  ],
};
