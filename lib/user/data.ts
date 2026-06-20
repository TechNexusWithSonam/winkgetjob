// In-memory user (freelancer) data store — replace with DB queries later

export interface UserJob {
  id: string;
  title: string;
  clientId: string;
  clientName: string;
  clientInitials: string;
  clientBg: string;
  category: string;
  budget: string;
  budgetType: "Fixed" | "Hourly" | "Weekly" | "Monthly";
  deadline: string;
  daysLeft: number;
  progress: number;
  status: "active" | "completed" | "cancelled";
  milestoneDone: number;
  milestoneTotal: number;
  tagLabel: string;
  canLeaveReview: boolean;
}

export interface UserProposal {
  id: string;
  jobId: string;
  jobTitle: string;
  clientId: string;
  clientName: string;
  clientInitials: string;
  clientBg: string;
  bidAmount: string;
  budgetType: string;
  jobBudget: string;
  competingBids: number;
  coverLetterPreview: string;
  submittedOn: string;
  deadline: string;
  status: "pending" | "accepted" | "rejected" | "withdrawn";
  tagLabel: string;
  tag: string;
}

export interface EarningsTransaction {
  id: string;
  ref: string;
  type: "credit" | "withdrawal" | "fee";
  label: string;
  client: string;
  amount: string;
  amountRaw: number;
  date: string;
  status: string;
  statusColor: string;
}

export interface EarningsChartPoint {
  month: string;
  amount: number;
}

export interface PendingReview {
  id: string;
  projectTitle: string;
  employer: string;
  employerInitials: string;
  employerColor: string;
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

export interface TrackedMilestone {
  id: string;
  title: string;
  due: string;
  done: boolean;
  current: boolean;
}

export interface TrackedJob {
  id: string;
  title: string;
  clientName: string;
  clientInitials: string;
  clientColor: string;
  budgetType: "Hourly" | "Weekly" | "Monthly" | "Fixed";
  status: "In Progress" | "Under Review" | "Overdue" | "Completed";
  startDate: string;
  deadline: string;
  budget: string;
  progress: number;
  hoursLogged: number;
  hoursTotal: number;
  daysLeft: number;
  isOverdue: boolean;
  milestones: TrackedMilestone[];
  category: string;
  urgency: "low" | "medium" | "high";
}

export interface WorkNotification {
  id: string;
  message: string;
  type: "info" | "warning" | "success";
  isRead: boolean;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: "me" | "them";
  text: string;
  time: string;
}

export interface UserConversation {
  id: string;
  name: string;
  initials: string;
  bg: string;
  role: string;
  jobTitle: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: ChatMessage[];
}

export interface UserSettings {
  profile: {
    fullName: string; email: string; phone: string; title: string; bio: string;
    skills: string; hourlyRate: string; location: string; website: string;
    linkedin: string; github: string; availability: string; experience: string;
    photoUrl: string; bannerUrl: string;
  };
  notifications: Record<string, boolean>;
  privacy: Record<string, boolean>;
}

// ── Jobs ──────────────────────────────────────────────────────────────────────
export const userJobs: UserJob[] = [
  { id: "1", title: "Build a React E-Commerce Dashboard", clientId: "c1", clientName: "TechVentures Pvt. Ltd.", clientInitials: "TV", clientBg: "bg-blue-100 text-blue-700", category: "Web Development", budget: "₹45,000", budgetType: "Fixed", deadline: "May 18, 2026", daysLeft: 16, progress: 65, status: "active", milestoneDone: 2, milestoneTotal: 4, tagLabel: "In Progress", canLeaveReview: false },
  { id: "2", title: "Node.js REST API for Mobile App", clientId: "c2", clientName: "StartupLab India", clientInitials: "SL", clientBg: "bg-purple-100 text-purple-700", category: "Backend Development", budget: "₹28,000", budgetType: "Fixed", deadline: "May 25, 2026", daysLeft: 23, progress: 30, status: "active", milestoneDone: 1, milestoneTotal: 3, tagLabel: "In Review", canLeaveReview: false },
  { id: "3", title: "UI/UX Redesign for SaaS Platform", clientId: "c3", clientName: "CloudSoft Solutions", clientInitials: "CS", clientBg: "bg-cyan-100 text-cyan-700", category: "UI/UX Design", budget: "₹1,200/hr", budgetType: "Hourly", deadline: "Jun 5, 2026", daysLeft: 34, progress: 10, status: "active", milestoneDone: 0, milestoneTotal: 5, tagLabel: "Just Started", canLeaveReview: false },
  { id: "4", title: "Next.js Portfolio Website", clientId: "c4", clientName: "Arun Mehta", clientInitials: "AM", clientBg: "bg-green-100 text-green-700", category: "Web Development", budget: "₹12,000", budgetType: "Fixed", deadline: "Mar 10, 2026", daysLeft: 0, progress: 100, status: "completed", milestoneDone: 3, milestoneTotal: 3, tagLabel: "Completed", canLeaveReview: true },
  { id: "5", title: "Python Data Analytics Dashboard", clientId: "c5", clientName: "FinAnalytics Co.", clientInitials: "FA", clientBg: "bg-orange-100 text-orange-700", category: "Data Science", budget: "₹55,000", budgetType: "Fixed", deadline: "Feb 28, 2026", daysLeft: 0, progress: 100, status: "completed", milestoneDone: 4, milestoneTotal: 4, tagLabel: "Completed", canLeaveReview: false },
  { id: "6", title: "Mobile App UI in Flutter", clientId: "c6", clientName: "AppWorks Studio", clientInitials: "AW", clientBg: "bg-rose-100 text-rose-700", category: "Mobile Development", budget: "₹35,000", budgetType: "Fixed", deadline: "Apr 5, 2026", daysLeft: 0, progress: 40, status: "cancelled", milestoneDone: 1, milestoneTotal: 3, tagLabel: "Cancelled", canLeaveReview: false },
];

// ── Proposals ─────────────────────────────────────────────────────────────────
export const userProposals: UserProposal[] = [
  { id: "PRO-001", jobId: "j1", jobTitle: "Full-Stack Developer for FinTech Startup", clientId: "e1", clientName: "MoneyMind Technologies", clientInitials: "MM", clientBg: "bg-green-100 text-green-700", bidAmount: "₹75,000", budgetType: "Fixed", jobBudget: "₹60,000 – ₹90,000", competingBids: 8, coverLetterPreview: "Hi, I'm a full-stack developer with 5 years of experience in React and Node.js. I have worked on multiple fintech projects including payment gateways and...", submittedOn: "Apr 30, 2026", deadline: "May 10, 2026", status: "pending", tagLabel: "Under Review", tag: "bg-amber-100 text-amber-700" },
  { id: "PRO-002", jobId: "j2", jobTitle: "React Native Developer for EdTech App", clientId: "e2", clientName: "LearnSphere India", clientInitials: "LS", clientBg: "bg-blue-100 text-blue-700", bidAmount: "₹48,000", budgetType: "Fixed", jobBudget: "₹40,000 – ₹60,000", competingBids: 12, coverLetterPreview: "I have built 3 EdTech apps using React Native, including a live classroom platform with WebRTC. I can start immediately and deliver...", submittedOn: "Apr 27, 2026", deadline: "May 8, 2026", status: "pending", tagLabel: "Pending", tag: "bg-amber-100 text-amber-700" },
  { id: "PRO-003", jobId: "j3", jobTitle: "Node.js REST API for Mobile App", clientId: "e3", clientName: "StartupLab India", clientInitials: "SL", clientBg: "bg-purple-100 text-purple-700", bidAmount: "₹28,000", budgetType: "Fixed", jobBudget: "₹25,000 – ₹35,000", competingBids: 6, coverLetterPreview: "I can build a robust Node.js + Express API with JWT auth, rate limiting, and full documentation...", submittedOn: "Apr 20, 2026", deadline: "—", status: "accepted", tagLabel: "Accepted", tag: "bg-green-100 text-green-700" },
  { id: "PRO-004", jobId: "j4", jobTitle: "UI/UX Redesign for SaaS Platform", clientId: "e4", clientName: "CloudSoft Solutions", clientInitials: "CS", clientBg: "bg-cyan-100 text-cyan-700", bidAmount: "₹1,200/hr", budgetType: "Hourly", jobBudget: "₹1,000 – ₹1,500/hr", competingBids: 4, coverLetterPreview: "I specialise in SaaS UI redesigns using Figma and Tailwind. My previous work with CloudBase SaaS increased their conversion by 34%...", submittedOn: "Apr 18, 2026", deadline: "—", status: "accepted", tagLabel: "Accepted", tag: "bg-green-100 text-green-700" },
  { id: "PRO-005", jobId: "j5", jobTitle: "WordPress Website for Restaurant Chain", clientId: "e5", clientName: "Spice Route Foods", clientInitials: "SR", clientBg: "bg-orange-100 text-orange-700", bidAmount: "₹18,000", budgetType: "Fixed", jobBudget: "₹10,000 – ₹20,000", competingBids: 22, coverLetterPreview: "I have built 20+ WordPress sites with custom themes, WooCommerce, and SEO optimisation...", submittedOn: "Apr 10, 2026", deadline: "—", status: "rejected", tagLabel: "Not Selected", tag: "bg-red-100 text-red-600" },
  { id: "PRO-006", jobId: "j6", jobTitle: "Python Web Scraper for Price Monitoring", clientId: "e6", clientName: "RetailPulse Analytics", clientInitials: "RP", clientBg: "bg-rose-100 text-rose-700", bidAmount: "₹9,500", budgetType: "Fixed", jobBudget: "₹8,000 – ₹12,000", competingBids: 14, coverLetterPreview: "I build production-grade Python scrapers using Playwright and BeautifulSoup with anti-bot bypass strategies...", submittedOn: "Apr 5, 2026", deadline: "—", status: "withdrawn", tagLabel: "Withdrawn", tag: "bg-gray-100 text-gray-500" },
];

// ── Earnings ──────────────────────────────────────────────────────────────────
export const earningsChart: EarningsChartPoint[] = [
  { month: "Nov", amount: 8500 },
  { month: "Dec", amount: 14000 },
  { month: "Jan", amount: 11000 },
  { month: "Feb", amount: 22000 },
  { month: "Mar", amount: 19500 },
  { month: "Apr", amount: 18000 },
];

export const earningsSummary = {
  totalEarned: 124500,
  thisMonth: 18000,
  availableBalance: 12400,
  inEscrow: 45000,
};

export const earningsTransactions: EarningsTransaction[] = [
  { id: "1", ref: "TXN-001", type: "credit", label: "Payment released — React Dashboard", client: "TechVentures Pvt. Ltd.", amount: "+₹22,500", amountRaw: 22500, date: "Apr 28, 2026", status: "Completed", statusColor: "bg-green-100 text-green-700" },
  { id: "2", ref: "TXN-002", type: "withdrawal", label: "Bank withdrawal", client: "ICICI Bank ****4321", amount: "−₹20,000", amountRaw: -20000, date: "Apr 25, 2026", status: "Processed", statusColor: "bg-blue-100 text-blue-700" },
  { id: "3", ref: "TXN-003", type: "credit", label: "Milestone payment — API Project", client: "StartupLab India", amount: "+₹9,500", amountRaw: 9500, date: "Apr 20, 2026", status: "Completed", statusColor: "bg-green-100 text-green-700" },
  { id: "4", ref: "TXN-004", type: "fee", label: "Platform service fee", client: "WinkGetJob", amount: "−₹950", amountRaw: -950, date: "Apr 20, 2026", status: "Deducted", statusColor: "bg-gray-100 text-gray-500" },
  { id: "5", ref: "TXN-005", type: "credit", label: "Payment released — Portfolio Site", client: "Arun Mehta", amount: "+₹12,000", amountRaw: 12000, date: "Apr 12, 2026", status: "Completed", statusColor: "bg-green-100 text-green-700" },
  { id: "6", ref: "TXN-006", type: "credit", label: "Hourly payment — SaaS UI Design", client: "CloudSoft Solutions", amount: "+₹8,400", amountRaw: 8400, date: "Apr 7, 2026", status: "Completed", statusColor: "bg-green-100 text-green-700" },
  { id: "7", ref: "TXN-007", type: "withdrawal", label: "Bank withdrawal", client: "ICICI Bank ****4321", amount: "−₹15,000", amountRaw: -15000, date: "Mar 30, 2026", status: "Processed", statusColor: "bg-blue-100 text-blue-700" },
  { id: "8", ref: "TXN-008", type: "credit", label: "Milestone 2 — Data Dashboard", client: "FinAnalytics Co.", amount: "+₹27,500", amountRaw: 27500, date: "Mar 22, 2026", status: "Completed", statusColor: "bg-green-100 text-green-700" },
];

// ── Reviews ───────────────────────────────────────────────────────────────────
export const pendingReviews: PendingReview[] = [
  { id: "1", projectTitle: "E-commerce React Application", employer: "TechVision Pvt Ltd", employerInitials: "TV", employerColor: "from-blue-500 to-indigo-600", completedAt: "April 28, 2026", budget: "₹45,000", deadline: "7 days left" },
  { id: "2", projectTitle: "Admin Dashboard UI", employer: "FinEdge Solutions", employerInitials: "FE", employerColor: "from-emerald-500 to-teal-600", completedAt: "April 22, 2026", budget: "₹28,000", deadline: "2 days left" },
  { id: "3", projectTitle: "REST API Integration", employer: "CloudNest Technologies", employerInitials: "CN", employerColor: "from-purple-500 to-violet-600", completedAt: "April 18, 2026", budget: "₹18,500", deadline: "14 days left" },
];

export const receivedReviews: ReceivedReview[] = [
  { id: "1", projectTitle: "React Dashboard", reviewer: "Vikram Nair", reviewerRole: "Product Manager, TechVentures", reviewerInitials: "VN", reviewerColor: "bg-blue-500", rating: 5, feedback: "Rahul delivered exceptional work. Code quality was top-notch, communication was proactive, and he finished 3 days ahead of schedule. Would hire again without hesitation.", date: "March 30, 2026", tags: ["Clean Code", "On Time", "Proactive Communication"] },
  { id: "2", projectTitle: "Node.js REST API", reviewer: "Sneha Reddy", reviewerRole: "CTO, StartupLab India", reviewerInitials: "SR", reviewerColor: "bg-purple-500", rating: 5, feedback: "Outstanding developer. The API architecture was clean and well-documented. Handled all edge cases professionally.", date: "March 12, 2026", tags: ["Great Documentation", "Technical Excellence"] },
  { id: "3", projectTitle: "SaaS UI Redesign", reviewer: "Arjun Mehta", reviewerRole: "CEO, CloudSoft", reviewerInitials: "AM", reviewerColor: "bg-cyan-500", rating: 4, feedback: "Solid work on the redesign. A few revisions were needed but Rahul handled feedback well and final delivery was great.", date: "February 20, 2026", tags: ["Good Listener", "Quality Work"] },
];

// ── Work Tracking ─────────────────────────────────────────────────────────────
export const trackedJobs: TrackedJob[] = [
  {
    id: "1", title: "E-commerce React Dashboard", clientName: "TechVision Pvt Ltd", clientInitials: "TV", clientColor: "from-blue-500 to-indigo-600",
    budgetType: "Weekly", status: "In Progress", startDate: "Apr 14, 2026", deadline: "May 18, 2026", budget: "₹45,000",
    progress: 65, hoursLogged: 48, hoursTotal: 80, daysLeft: 16, isOverdue: false, category: "Web Development", urgency: "medium",
    milestones: [
      { id: "1", title: "Project Setup & Architecture", due: "Apr 18, 2026", done: true, current: false },
      { id: "2", title: "Core Dashboard Components", due: "Apr 28, 2026", done: true, current: false },
      { id: "3", title: "Data Integration & Charts", due: "May 8, 2026", done: false, current: true },
      { id: "4", title: "Testing & Final Delivery", due: "May 18, 2026", done: false, current: false },
    ],
  },
  {
    id: "2", title: "Node.js REST API", clientName: "StartupLab India", clientInitials: "SL", clientColor: "from-purple-500 to-violet-600",
    budgetType: "Hourly", status: "In Progress", startDate: "Apr 20, 2026", deadline: "May 25, 2026", budget: "₹1,200/hr",
    progress: 30, hoursLogged: 24, hoursTotal: 60, daysLeft: 23, isOverdue: false, category: "Backend Development", urgency: "low",
    milestones: [
      { id: "1", title: "API Design & Auth", due: "Apr 28, 2026", done: true, current: false },
      { id: "2", title: "Core Endpoints", due: "May 10, 2026", done: false, current: true },
      { id: "3", title: "Testing & Documentation", due: "May 25, 2026", done: false, current: false },
    ],
  },
  {
    id: "3", title: "Django REST API — Fintech", clientName: "DataStream Labs", clientInitials: "DL", clientColor: "from-cyan-500 to-blue-600",
    budgetType: "Fixed", status: "Overdue", startDate: "Apr 1, 2026", deadline: "Apr 30, 2026", budget: "₹60,000",
    progress: 80, hoursLogged: 72, hoursTotal: 80, daysLeft: -2, isOverdue: true, category: "Backend Development", urgency: "high",
    milestones: [
      { id: "1", title: "Database Schema", due: "Apr 8, 2026", done: true, current: false },
      { id: "2", title: "Core API Endpoints", due: "Apr 18, 2026", done: true, current: false },
      { id: "3", title: "Payment Integration", due: "Apr 25, 2026", done: false, current: true },
      { id: "4", title: "Security & Deploy", due: "Apr 30, 2026", done: false, current: false },
    ],
  },
];

export const workNotifications: WorkNotification[] = [
  { id: "1", message: "Django REST API is 2 days overdue. Request an extension or contact your client.", type: "warning", isRead: false, createdAt: "2026-05-02T08:00:00Z" },
  { id: "2", message: "Milestone 3 for E-commerce Dashboard is due in 6 days.", type: "info", isRead: false, createdAt: "2026-05-02T09:00:00Z" },
  { id: "3", message: "₹9,500 payment received for API Project milestone.", type: "success", isRead: true, createdAt: "2026-05-01T10:00:00Z" },
];

// ── Messages ──────────────────────────────────────────────────────────────────
export const userConversations: UserConversation[] = [
  {
    id: "1", name: "Vikram Nair", initials: "VN", bg: "bg-blue-100 text-blue-700", role: "TechVentures Pvt. Ltd.", jobTitle: "E-commerce React Dashboard",
    lastMessage: "Can you share the updated wireframes?", time: "2m ago", unread: 3, online: true,
    messages: [
      { id: "1", sender: "them", text: "Hi Rahul, hope you're doing well!", time: "10:00 AM" },
      { id: "2", sender: "me", text: "Hi Vikram! Yes, all good. How can I help?", time: "10:02 AM" },
      { id: "3", sender: "them", text: "I wanted to check in on the dashboard project. How's progress?", time: "10:05 AM" },
      { id: "4", sender: "me", text: "Going well! I've completed the charts and stats components. Working on the filters now.", time: "10:07 AM" },
      { id: "5", sender: "them", text: "Can you share the updated wireframes?", time: "10:30 AM" },
    ],
  },
  {
    id: "2", name: "Sneha Reddy", initials: "SR", bg: "bg-purple-100 text-purple-700", role: "StartupLab India", jobTitle: "Node.js REST API",
    lastMessage: "The API is working perfectly now 🎉", time: "1h ago", unread: 0, online: true,
    messages: [
      { id: "1", sender: "them", text: "Rahul, I tested the endpoints you deployed last night.", time: "9:00 AM" },
      { id: "2", sender: "them", text: "The API is working perfectly now 🎉", time: "9:01 AM" },
      { id: "3", sender: "me", text: "Amazing! Let me know if you need any adjustments.", time: "9:45 AM" },
    ],
  },
  {
    id: "3", name: "Meera Joshi", initials: "MJ", bg: "bg-rose-100 text-rose-700", role: "CloudSoft Solutions", jobTitle: "SaaS UI Redesign",
    lastMessage: "Looking forward to the updated screens!", time: "3h ago", unread: 1, online: false,
    messages: [
      { id: "1", sender: "me", text: "Hi Meera, just finished the new dashboard layout. Will share the Figma link shortly.", time: "8:00 AM" },
      { id: "2", sender: "them", text: "Looking forward to the updated screens!", time: "8:30 AM" },
    ],
  },
  {
    id: "4", name: "Ravi Kumar", initials: "RK", bg: "bg-green-100 text-green-700", role: "FinAnalytics Co.", jobTitle: "Python Data Analytics",
    lastMessage: "Great work on the data pipeline!", time: "Yesterday", unread: 0, online: false,
    messages: [
      { id: "1", sender: "them", text: "Rahul, the data pipeline is running flawlessly.", time: "Yesterday 4:00 PM" },
      { id: "2", sender: "them", text: "Great work on the data pipeline!", time: "Yesterday 4:01 PM" },
      { id: "3", sender: "me", text: "Thank you Ravi! Glad it's working well.", time: "Yesterday 5:00 PM" },
    ],
  },
  {
    id: "5", name: "Arjun Shah", initials: "AS", bg: "bg-amber-100 text-amber-700", role: "DataStream Labs", jobTitle: "Django REST API",
    lastMessage: "Please share the deployment docs.", time: "Yesterday", unread: 1, online: true,
    messages: [
      { id: "1", sender: "them", text: "Hi Rahul, when can you deliver the payment integration?", time: "Yesterday 2:00 PM" },
      { id: "2", sender: "me", text: "I need 2 more days. Will update you by tomorrow.", time: "Yesterday 2:30 PM" },
      { id: "3", sender: "them", text: "Please share the deployment docs.", time: "Yesterday 3:00 PM" },
    ],
  },
];

// ── Settings ──────────────────────────────────────────────────────────────────
export const userSettings: UserSettings = {
  profile: {
    fullName: "Rahul Sharma", email: "rahul.sharma@email.com", phone: "+91 98765 43210",
    title: "Full-Stack React & Node.js Developer",
    bio: "5+ years building scalable web apps for startups and enterprises. Passionate about clean code, great UX, and fast delivery.",
    skills: "React, Next.js, Node.js, TypeScript, MongoDB, PostgreSQL",
    hourlyRate: "1200", location: "Bengaluru, Karnataka",
    website: "https://rahulsharma.dev", linkedin: "linkedin.com/in/rahulsharma",
    github: "github.com/rahulsharma", availability: "full-time", experience: "5-7",
    photoUrl: "", bannerUrl: "",
  },
  notifications: {
    jobAlerts: true, proposalUpdates: true, payments: true, messages: true,
    reminders: true, platform: false, marketing: false,
  },
  privacy: {
    profileVisible: true, onlineStatus: true, earningsBadge: false, twoFactor: false, loginAlerts: true,
  },
};

// ── Profile ───────────────────────────────────────────────────────────────────
export const userProfile = {
  id: "u1", name: "Rahul Sharma", initials: "RS", title: "Full-Stack React & Node.js Developer",
  location: "Bengaluru, Karnataka", memberSince: "Jan 2023", responseTime: "within 2 hours",
  rating: 4.9, totalReviews: 47, hourlyRate: "₹1,200/hr", availability: "full-time", isTopRated: true,
  bio: "5+ years building scalable web apps for startups and enterprises. Passionate about clean code, great UX, and fast delivery.",
  skills: ["React", "Next.js", "Node.js", "TypeScript", "Python", "MongoDB", "PostgreSQL", "AWS", "Docker", "GraphQL"],
  stats: { jobsDone: 42, repeatClients: 28, onTimeRate: 96, avgRating: 4.9, jobSuccessRate: 95, onTimeDelivery: 96, clientSatisfaction: 98, budgetAdherence: 88 },
  portfolio: [
    { id: "1", title: "E-commerce Platform", description: "Full-stack MERN app with payment gateway integration and admin panel.", thumbnailUrl: null },
    { id: "2", title: "SaaS Analytics Dashboard", description: "React + D3.js dashboard with real-time data visualization for 50k+ users.", thumbnailUrl: null },
    { id: "3", title: "Fintech Mobile App", description: "React Native app with biometric auth, UPI payments, and portfolio tracking.", thumbnailUrl: null },
    { id: "4", title: "AI Content Platform", description: "Next.js + Python backend with OpenAI integration for content generation.", thumbnailUrl: null },
  ],
  earningsSummary: { totalEarned: 124500, thisMonth: 18000, availableBalance: 12400, inEscrow: 45000 },
  languages: ["English (Fluent)", "Hindi (Native)", "Kannada (Basic)"],
  certifications: [
    { name: "AWS Certified Solutions Architect", issuer: "Amazon Web Services", year: "2024" },
    { name: "Meta React Developer Certificate", issuer: "Meta / Coursera", year: "2023" },
    { name: "Google Professional Cloud Developer", issuer: "Google Cloud", year: "2022" },
  ],
  education: [
    { degree: "B.Tech Computer Science", institution: "NITK Surathkal", year: "2020" },
  ],
};
