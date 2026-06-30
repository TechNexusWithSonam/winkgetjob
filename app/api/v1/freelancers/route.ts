import { NextRequest, NextResponse } from "next/server";
import { proxyPublic } from "@/lib/proxy";

const MOCK_FREELANCERS = [
  { id: "fl-001", name: "Arjun Mehta", role: "Full Stack Developer", initials: "AM", avatarColor: "bg-gradient-to-br from-blue-500 to-indigo-600", rating: 4.8, reviews: 47, rate: 1200, category: "Web Development", skills: ["React", "TypeScript", "Node.js", "Tailwind CSS", "PostgreSQL"], available: true, location: "Bangalore, India", experience: "Senior", bio: "5+ years building scalable SaaS products. Delivered 30+ projects with 100% client satisfaction.", completedJobs: 34, successRate: 98 },
  { id: "fl-002", name: "Priya Nair", role: "UI/UX Designer", initials: "PN", avatarColor: "bg-gradient-to-br from-pink-500 to-rose-600", rating: 4.9, reviews: 63, rate: 1000, category: "UI/UX Design", skills: ["Figma", "UI Design", "Prototyping", "Design Systems", "Adobe XD"], available: true, location: "Pune, India", experience: "Senior", bio: "Product designer with a passion for clean, user-centric interfaces. Ex-Zomato design team.", completedJobs: 51, successRate: 99 },
  { id: "fl-003", name: "Karan Verma", role: "Backend Developer", initials: "KV", avatarColor: "bg-gradient-to-br from-emerald-500 to-teal-600", rating: 4.7, reviews: 29, rate: 1500, category: "Web Development", skills: ["Node.js", "PostgreSQL", "AWS", "Docker", "Redis"], available: false, location: "Delhi, India", experience: "Senior", bio: "Backend specialist with fintech expertise. Built high-availability APIs handling millions of daily transactions.", completedJobs: 22, successRate: 95 },
  { id: "fl-004", name: "Sneha Iyer", role: "React Developer", initials: "SI", avatarColor: "bg-gradient-to-br from-violet-500 to-purple-600", rating: 5.0, reviews: 82, rate: 1400, category: "Web Development", skills: ["React", "Next.js", "TypeScript", "GraphQL", "Tailwind CSS"], available: true, location: "Chennai, India", experience: "Expert", bio: "Senior frontend engineer specialising in high-performance React apps. Open source contributor.", completedJobs: 67, successRate: 100 },
  { id: "fl-005", name: "Rahul Gupta", role: "Digital Marketer", initials: "RG", avatarColor: "bg-gradient-to-br from-amber-500 to-orange-600", rating: 4.5, reviews: 38, rate: 800, category: "Digital Marketing", skills: ["SEO", "Google Ads", "Meta Ads", "Content Strategy", "Analytics"], available: true, location: "Mumbai, India", experience: "Mid", bio: "Growth marketer with 4 years of experience scaling D2C brands from 0 to 1M monthly visitors.", completedJobs: 29, successRate: 93 },
  { id: "fl-006", name: "Meera Pillai", role: "Python & ML Engineer", initials: "MP", avatarColor: "bg-gradient-to-br from-cyan-500 to-blue-600", rating: 4.9, reviews: 41, rate: 1800, category: "Data Science", skills: ["Python", "TensorFlow", "PyTorch", "scikit-learn", "MLflow"], available: true, location: "Hyderabad, India", experience: "Expert", bio: "ML engineer specialising in NLP and computer vision. 6 years in AI research and production ML pipelines.", completedJobs: 18, successRate: 100 },
  { id: "fl-007", name: "Vikram Singh", role: "DevOps Engineer", initials: "VS", avatarColor: "bg-gradient-to-br from-green-500 to-emerald-600", rating: 4.8, reviews: 54, rate: 1600, category: "Web Development", skills: ["AWS", "Docker", "Kubernetes", "Terraform", "CI/CD", "Jenkins"], available: true, location: "Bangalore, India", experience: "Senior", bio: "DevOps specialist with 7 years managing cloud infrastructure for startups and enterprises.", completedJobs: 43, successRate: 97 },
  { id: "fl-008", name: "Anjali Rao", role: "Content Writer", initials: "AR", avatarColor: "bg-gradient-to-br from-rose-500 to-pink-600", rating: 4.6, reviews: 22, rate: 500, category: "Content Writing", skills: ["Technical Writing", "Copywriting", "SEO Writing", "API Documentation", "Blog Content"], available: true, location: "Kolkata, India", experience: "Mid", bio: "Technical writer and content strategist. Specialise in SaaS documentation, developer guides, and long-form content.", completedJobs: 37, successRate: 96 },
  { id: "fl-009", name: "Rohan Sharma", role: "Mobile App Developer", initials: "RS", avatarColor: "bg-gradient-to-br from-indigo-500 to-violet-600", rating: 4.7, reviews: 33, rate: 1300, category: "Mobile App Dev", skills: ["React Native", "Flutter", "iOS", "Android", "Firebase"], available: false, location: "Pune, India", experience: "Senior", bio: "Cross-platform mobile developer with 5 years experience shipping apps with 1M+ downloads.", completedJobs: 25, successRate: 96 },
  { id: "fl-010", name: "Divya Krishnan", role: "Graphic Designer", initials: "DK", avatarColor: "bg-gradient-to-br from-yellow-500 to-amber-600", rating: 4.8, reviews: 56, rate: 700, category: "Graphic Design", skills: ["Illustrator", "Photoshop", "Branding", "Logo Design", "Social Media Graphics"], available: true, location: "Chennai, India", experience: "Mid", bio: "Creative graphic designer specialising in brand identity and digital illustration. 200+ satisfied clients.", completedJobs: 89, successRate: 99 },
  { id: "fl-011", name: "Aditya Kulkarni", role: "Video Editor", initials: "AK", avatarColor: "bg-gradient-to-br from-teal-500 to-cyan-600", rating: 4.5, reviews: 19, rate: 900, category: "Video Editing", skills: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Motion Graphics", "Color Grading"], available: true, location: "Mumbai, India", experience: "Mid", bio: "Video editor with expertise in YouTube content, ads, and short-form reels. Quick turnaround guaranteed.", completedJobs: 61, successRate: 94 },
  { id: "fl-012", name: "Kavita Menon", role: "SEO Specialist", initials: "KM", avatarColor: "bg-gradient-to-br from-purple-500 to-violet-600", rating: 4.6, reviews: 27, rate: 750, category: "SEO & SEM", skills: ["Technical SEO", "Keyword Research", "Link Building", "Google Analytics", "Search Console"], available: true, location: "Delhi, India", experience: "Senior", bio: "SEO strategist with 6 years experience ranking competitive keywords. Driven 300% organic growth for SaaS clients.", completedJobs: 44, successRate: 97 },
];

export async function GET(req: NextRequest) {
  const backendRes = await proxyPublic(req, "/api/v1/freelancers");
  if (backendRes.status === 200) return backendRes;

  const { searchParams } = new URL(req.url);
  const nameQ = (searchParams.get("name") ?? "").toLowerCase().trim();
  const searchQ = (searchParams.get("search") ?? "").toLowerCase().trim();
  const categoryQ = searchParams.get("category") ?? "";
  const experienceQ = searchParams.get("experience") ?? "";
  const rateMin = Number(searchParams.get("rateMin") ?? 0);
  const rateMax = Number(searchParams.get("rateMax") ?? Infinity);
  const availableOnly = searchParams.get("available") === "true";
  const sortBy = searchParams.get("sortBy") ?? "rating";

  let result = MOCK_FREELANCERS.filter((f) => {
    if (nameQ && !f.name.toLowerCase().includes(nameQ)) return false;
    if (searchQ && !f.role.toLowerCase().includes(searchQ) && !f.skills.some((s) => s.toLowerCase().includes(searchQ))) return false;
    if (categoryQ && !categoryQ.split(",").includes(f.category)) return false;
    if (experienceQ && !experienceQ.split(",").includes(f.experience)) return false;
    if (availableOnly && !f.available) return false;
    if (f.rate < rateMin || f.rate > rateMax) return false;
    return true;
  });

  if (sortBy === "rate-low") result = [...result].sort((a, b) => a.rate - b.rate);
  else if (sortBy === "rate-high") result = [...result].sort((a, b) => b.rate - a.rate);
  else if (sortBy === "jobs") result = [...result].sort((a, b) => b.completedJobs - a.completedJobs);
  else result = [...result].sort((a, b) => b.rating - a.rating);

  const categoryCounts = Object.fromEntries(
    [...new Set(MOCK_FREELANCERS.map((f) => f.category))].map((cat) => [cat, MOCK_FREELANCERS.filter((f) => f.category === cat).length])
  );
  const experienceCounts = Object.fromEntries(
    ["Entry", "Mid", "Senior", "Expert"].map((lvl) => [lvl, MOCK_FREELANCERS.filter((f) => f.experience === lvl).length])
  );

  return NextResponse.json({
    success: true,
    data: result,
    pagination: { total: result.length, page: 1, limit: result.length, totalPages: 1 },
    filterMeta: { categoryCounts, experienceCounts },
  });
}
