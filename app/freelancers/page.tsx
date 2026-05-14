"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

type Category = "Web Development" | "UI/UX Design" | "Digital Marketing" | "Content Writing" | "Mobile App Dev" | "Data Science" | "Video Editing" | "SEO & SEM" | "Graphic Design";
type RateRange = { label: string; min: number; max: number };
type Availability = "Available" | "Busy";
type ExperienceLevel = "Entry" | "Mid" | "Senior" | "Expert";

interface Freelancer {
  id: number;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  rating: number;
  reviews: number;
  rate: number;
  category: Category;
  skills: string[];
  available: boolean;
  location: string;
  experience: ExperienceLevel;
  bio: string;
  completedJobs: number;
  successRate: number;
}

const FREELANCERS: Freelancer[] = [
  { id: 1, name: "Ayesha Siddiqui", role: "Senior React Developer", initials: "AS", avatarColor: "bg-gradient-to-br from-purple-400 to-purple-600", rating: 5.0, reviews: 128, rate: 2500, category: "Web Development", skills: ["React", "Next.js", "TypeScript", "Redux"], available: true, location: "Mumbai", experience: "Senior", bio: "5+ years building production React apps for startups and enterprises. Specializing in Next.js, TypeScript, and performance optimization.", completedJobs: 87, successRate: 100 },
  { id: 2, name: "Rahul Mehta", role: "UI/UX Designer", initials: "RM", avatarColor: "bg-gradient-to-br from-blue-400 to-blue-600", rating: 4.9, reviews: 94, rate: 1800, category: "UI/UX Design", skills: ["Figma", "Adobe XD", "Prototyping", "User Research"], available: true, location: "Bangalore", experience: "Senior", bio: "Product designer with 6 years of experience creating intuitive digital experiences for B2B and B2C products.", completedJobs: 63, successRate: 98 },
  { id: 3, name: "Priya Sharma", role: "Full Stack Developer", initials: "PS", avatarColor: "bg-gradient-to-br from-emerald-400 to-emerald-600", rating: 4.8, reviews: 76, rate: 2200, category: "Web Development", skills: ["Node.js", "React", "MongoDB", "AWS"], available: false, location: "Delhi", experience: "Senior", bio: "Full-stack developer specializing in MERN stack. Love building scalable APIs and clean frontend architectures.", completedJobs: 52, successRate: 97 },
  { id: 4, name: "Vikram Nair", role: "Data Scientist", initials: "VN", avatarColor: "bg-gradient-to-br from-cyan-500 to-cyan-700", rating: 4.9, reviews: 61, rate: 3000, category: "Data Science", skills: ["Python", "TensorFlow", "SQL", "Pandas"], available: true, location: "Hyderabad", experience: "Expert", bio: "Data scientist with 8 years in ML and analytics. Experience in fintech, healthcare, and e-commerce domains.", completedJobs: 44, successRate: 99 },
  { id: 5, name: "Sneha Kapoor", role: "Content Strategist", initials: "SK", avatarColor: "bg-gradient-to-br from-pink-400 to-pink-600", rating: 4.7, reviews: 89, rate: 800, category: "Content Writing", skills: ["Copywriting", "SEO Writing", "Content Strategy", "Blogging"], available: true, location: "Pune", experience: "Mid", bio: "Content strategist helping SaaS and e-commerce brands grow organic traffic through strategic content.", completedJobs: 114, successRate: 96 },
  { id: 6, name: "Arjun Patel", role: "React Native Developer", initials: "AP", avatarColor: "bg-gradient-to-br from-orange-400 to-orange-600", rating: 4.8, reviews: 53, rate: 2000, category: "Mobile App Dev", skills: ["React Native", "iOS", "Android", "Firebase"], available: true, location: "Ahmedabad", experience: "Mid", bio: "Mobile developer with 4 years building cross-platform apps. Published 12+ apps on Play Store and App Store.", completedJobs: 38, successRate: 98 },
  { id: 7, name: "Meera Iyer", role: "Digital Marketing Specialist", initials: "MI", avatarColor: "bg-gradient-to-br from-yellow-500 to-orange-500", rating: 4.6, reviews: 71, rate: 1200, category: "Digital Marketing", skills: ["Google Ads", "Meta Ads", "Analytics", "Email Marketing"], available: false, location: "Chennai", experience: "Mid", bio: "Performance marketer with expertise in paid ads and growth hacking. Managed ₹2Cr+ in ad spend.", completedJobs: 56, successRate: 95 },
  { id: 8, name: "Kabir Singh", role: "DevOps Engineer", initials: "KS", avatarColor: "bg-gradient-to-br from-indigo-500 to-indigo-700", rating: 4.9, reviews: 47, rate: 3500, category: "Web Development", skills: ["AWS", "Kubernetes", "Docker", "Terraform"], available: true, location: "Bangalore", experience: "Expert", bio: "DevOps architect with 7 years in cloud infrastructure. AWS certified with Kubernetes and Terraform expertise.", completedJobs: 31, successRate: 100 },
  { id: 9, name: "Divya Reddy", role: "Graphic Designer", initials: "DR", avatarColor: "bg-gradient-to-br from-rose-400 to-rose-600", rating: 4.7, reviews: 102, rate: 900, category: "Graphic Design" as Category, skills: ["Illustrator", "Photoshop", "Branding", "Logo Design"], available: true, location: "Hyderabad", experience: "Mid", bio: "Brand designer creating impactful visual identities for 50+ companies. Specialist in logo design and brand guidelines.", completedJobs: 97, successRate: 97 },
  { id: 10, name: "Sanjay Kumar", role: "SEO Specialist", initials: "SK", avatarColor: "bg-gradient-to-br from-teal-500 to-teal-700", rating: 4.5, reviews: 66, rate: 1000, category: "SEO & SEM", skills: ["On-page SEO", "Link Building", "Ahrefs", "Technical SEO"], available: true, location: "Jaipur", experience: "Mid", bio: "SEO expert helping businesses rank on page 1 for competitive keywords. 5 years of white-hat SEO experience.", completedJobs: 73, successRate: 93 },
  { id: 11, name: "Riya Desai", role: "Video Editor", initials: "RD", avatarColor: "bg-gradient-to-br from-red-400 to-red-600", rating: 4.8, reviews: 58, rate: 1100, category: "Video Editing", skills: ["Premiere Pro", "After Effects", "Color Grading", "Motion Graphics"], available: false, location: "Mumbai", experience: "Mid", bio: "Video editor specializing in brand videos, YouTube content, and social media reels. 200+ projects delivered.", completedJobs: 89, successRate: 98 },
  { id: 12, name: "Aditya Joshi", role: "Junior React Developer", initials: "AJ", avatarColor: "bg-gradient-to-br from-lime-500 to-green-600", rating: 4.3, reviews: 22, rate: 700, category: "Web Development", skills: ["React", "JavaScript", "CSS", "Bootstrap"], available: true, location: "Nagpur", experience: "Entry", bio: "Passionate junior developer with 1 year of experience in React and JavaScript. Quick learner and detail-oriented.", completedJobs: 18, successRate: 91 },
];

const RATE_RANGES: RateRange[] = [
  { label: "Under ₹1,000/hr", min: 0, max: 999 },
  { label: "₹1,000 – ₹2,000/hr", min: 1000, max: 2000 },
  { label: "₹2,000 – ₹3,500/hr", min: 2001, max: 3500 },
  { label: "₹3,500+/hr", min: 3501, max: Infinity },
];

const CATEGORIES: Category[] = ["Web Development", "UI/UX Design", "Digital Marketing", "Content Writing", "Mobile App Dev", "Data Science", "Video Editing", "SEO & SEM", "Graphic Design"];
const EXPERIENCE_LEVELS: ExperienceLevel[] = ["Entry", "Mid", "Senior", "Expert"];

const CATEGORY_SLUG_MAP: Record<string, Category> = {
  "web-development": "Web Development",
  "ui-ux-design": "UI/UX Design",
  "digital-marketing": "Digital Marketing",
  "content-writing": "Content Writing",
  "mobile-app-dev": "Mobile App Dev",
  "data-science": "Data Science",
  "video-editing": "Video Editing",
  "seo-sem": "SEO & SEM",
  "graphic-design": "Graphic Design",
};

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? "text-yellow-400" : "text-gray-200"}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function FreelancerCard({ freelancer }: { freelancer: Freelancer }) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 hover:shadow-md hover:border-green-200 transition-all duration-200 group p-5">
      <div className="flex gap-4">
        <div className={`w-14 h-14 rounded-2xl ${freelancer.avatarColor} flex items-center justify-center text-white font-bold text-base shrink-0`}>
          {freelancer.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-gray-900 text-base group-hover:text-green-700 transition-colors">{freelancer.name}</h3>
              <p className="text-sm text-gray-500">{freelancer.role}</p>
            </div>
            <span className={`text-xs font-semibold px-2.5 py-1 rounded-full shrink-0 ${freelancer.available ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>
              {freelancer.available ? "Available" : "Busy"}
            </span>
          </div>

          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <div className="flex items-center gap-1.5">
              <StarRating rating={freelancer.rating} />
              <span className="text-xs font-semibold text-gray-700">{freelancer.rating}</span>
              <span className="text-xs text-gray-400">({freelancer.reviews})</span>
            </div>
            <span className="text-xs text-gray-400 flex items-center gap-1">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
              {freelancer.location}
            </span>
            <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{freelancer.experience}</span>
          </div>

          <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed">{freelancer.bio}</p>

          <div className="flex items-center gap-2 flex-wrap mt-3">
            {freelancer.skills.slice(0, 4).map((s) => (
              <span key={s} className="text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2.5 py-1 rounded-lg">{s}</span>
            ))}
          </div>

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-50">
            <div className="flex items-center gap-4">
              <div>
                <span className="text-lg font-extrabold text-gray-900">₹{freelancer.rate.toLocaleString()}</span>
                <span className="text-sm text-gray-400">/hr</span>
              </div>
              <div className="text-xs text-gray-400">
                <span className="font-semibold text-gray-700">{freelancer.completedJobs}</span> jobs · <span className="font-semibold text-gray-700">{freelancer.successRate}%</span> success
              </div>
            </div>
            <div className="flex gap-2">
              <Link
                href={`/freelancers/${freelancer.id}`}
                className="text-sm font-semibold text-green-600 border border-green-200 px-4 py-2 rounded-xl hover:bg-green-50 transition-colors"
              >
                View Profile
              </Link>
              <Link
                href={`/freelancers/${freelancer.id}`}
                className="text-sm font-semibold bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition-colors"
              >
                Hire Me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FreelancersContent() {
  const searchParams = useSearchParams();
  const categorySlug = searchParams.get("category");
  const initialCategory = categorySlug ? CATEGORY_SLUG_MAP[categorySlug] : null;

  const [selectedCategories, setSelectedCategories] = useState<Category[]>(initialCategory ? [initialCategory] : []);
  const [selectedRate, setSelectedRate] = useState<number | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<ExperienceLevel[]>([]);
  const [availableOnly, setAvailableOnly] = useState(false);
  const [sortBy, setSortBy] = useState<"rating" | "rate-low" | "rate-high" | "jobs">("rating");

  function toggleCategory(cat: Category) {
    setSelectedCategories((prev) => prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]);
  }
  function toggleExperience(lvl: ExperienceLevel) {
    setSelectedExperience((prev) => prev.includes(lvl) ? prev.filter((e) => e !== lvl) : [...prev, lvl]);
  }

  const filtered = useMemo(() => {
    let list = [...FREELANCERS];
    if (selectedCategories.length > 0) list = list.filter((f) => selectedCategories.includes(f.category));
    if (selectedRate !== null) {
      const range = RATE_RANGES[selectedRate];
      list = list.filter((f) => f.rate >= range.min && f.rate <= range.max);
    }
    if (selectedExperience.length > 0) list = list.filter((f) => selectedExperience.includes(f.experience));
    if (availableOnly) list = list.filter((f) => f.available);
    switch (sortBy) {
      case "rate-low": list.sort((a, b) => a.rate - b.rate); break;
      case "rate-high": list.sort((a, b) => b.rate - a.rate); break;
      case "jobs": list.sort((a, b) => b.completedJobs - a.completedJobs); break;
      default: list.sort((a, b) => b.rating - a.rating); break;
    }
    return list;
  }, [selectedCategories, selectedRate, selectedExperience, availableOnly, sortBy]);

  const activeFiltersCount = selectedCategories.length + (selectedRate !== null ? 1 : 0) + selectedExperience.length + (availableOnly ? 1 : 0);

  function clearAll() {
    setSelectedCategories([]);
    setSelectedRate(null);
    setSelectedExperience([]);
    setAvailableOnly(false);
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
                <span className="text-white font-extrabold text-sm">W</span>
              </div>
              <span className="text-xl font-extrabold text-gray-900">Wink<span className="text-green-600">GetJob</span></span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/jobs" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Find Work</Link>
              <Link href="/hire-talent" className="text-sm font-medium text-gray-600 hover:text-green-600 transition-colors">Hire Talent</Link>
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors px-3 py-2">Sign In</Link>
              <Link href="/register" className="text-sm font-semibold bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors">Post a Job</Link>
            </div>
          </div>
        </div>
      </header>

      {/* Page Header */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="flex items-center gap-2 text-slate-400 text-sm mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <Link href="/hire-talent" className="hover:text-white transition-colors">Hire Talent</Link>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            <span className="text-white font-medium">{selectedCategories.length === 1 ? selectedCategories[0] : "All Freelancers"}</span>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-extrabold mb-1">{selectedCategories.length === 1 ? selectedCategories[0] : "Browse Freelancers"}</h1>
              <p className="text-slate-300 text-sm">
                {filtered.length} freelancers found
                {activeFiltersCount > 0 && <span className="ml-2 text-slate-400">· {activeFiltersCount} filter{activeFiltersCount > 1 ? "s" : ""} applied</span>}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-300 whitespace-nowrap">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="appearance-none bg-white/15 border border-white/30 text-white text-sm font-medium px-4 py-2.5 pr-9 rounded-xl focus:outline-none cursor-pointer hover:bg-white/25 transition-colors"
              >
                <option value="rating" className="text-gray-900 bg-white">Top Rated</option>
                <option value="rate-low" className="text-gray-900 bg-white">Rate: Low to High</option>
                <option value="rate-high" className="text-gray-900 bg-white">Rate: High to Low</option>
                <option value="jobs" className="text-gray-900 bg-white">Most Jobs Done</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-6 items-start">
          {/* Sidebar */}
          <aside className="hidden lg:block w-72 shrink-0 sticky top-20">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
                <h2 className="font-bold text-gray-900 text-sm">Filters</h2>
                {activeFiltersCount > 0 && (
                  <button onClick={clearAll} className="text-xs text-green-600 font-semibold hover:text-green-700 flex items-center gap-1">
                    Clear all
                    <span className="bg-green-100 text-green-700 w-5 h-5 rounded-full inline-flex items-center justify-center font-bold">{activeFiltersCount}</span>
                  </button>
                )}
              </div>

              {/* Availability */}
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Availability</h3>
                <label className="flex items-center gap-3 cursor-pointer group py-1">
                  <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${availableOnly ? "bg-green-600 border-green-600" : "border-gray-300 group-hover:border-green-400"}`}>
                    {availableOnly && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                  </div>
                  <span className={`text-sm ${availableOnly ? "text-gray-900 font-medium" : "text-gray-600"}`}>Available Now Only</span>
                  <input type="checkbox" checked={availableOnly} onChange={() => setAvailableOnly((v) => !v)} className="sr-only" />
                </label>
              </div>

              {/* Category */}
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Category</h3>
                <div className="space-y-0.5 max-h-52 overflow-y-auto">
                  {CATEGORIES.map((cat) => {
                    const checked = selectedCategories.includes(cat);
                    const count = FREELANCERS.filter((f) => f.category === cat).length;
                    return (
                      <label key={cat} className="flex items-center justify-between gap-3 cursor-pointer group py-1">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${checked ? "bg-green-600 border-green-600" : "border-gray-300 group-hover:border-green-400"}`}>
                            {checked && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                          </div>
                          <span className={`text-sm ${checked ? "text-gray-900 font-medium" : "text-gray-600"}`}>{cat}</span>
                        </div>
                        <span className="text-xs text-gray-400">{count}</span>
                        <input type="checkbox" checked={checked} onChange={() => toggleCategory(cat)} className="sr-only" />
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Rate */}
              <div className="px-5 py-4 border-b border-gray-50">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Hourly Rate</h3>
                <div className="space-y-1">
                  {RATE_RANGES.map((range, idx) => (
                    <label key={idx} className="flex items-center gap-3 cursor-pointer group py-1">
                      <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${selectedRate === idx ? "border-green-600 bg-green-600" : "border-gray-300 group-hover:border-green-400"}`}>
                        {selectedRate === idx && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                      </div>
                      <span className={`text-sm ${selectedRate === idx ? "text-gray-900 font-medium" : "text-gray-600"}`}>{range.label}</span>
                      <input type="radio" name="rate" checked={selectedRate === idx} onChange={() => setSelectedRate(selectedRate === idx ? null : idx)} className="sr-only" />
                    </label>
                  ))}
                </div>
              </div>

              {/* Experience */}
              <div className="px-5 py-4">
                <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">Experience Level</h3>
                <div className="space-y-0.5">
                  {EXPERIENCE_LEVELS.map((lvl) => {
                    const checked = selectedExperience.includes(lvl);
                    const count = FREELANCERS.filter((f) => f.experience === lvl).length;
                    return (
                      <label key={lvl} className="flex items-center justify-between gap-3 cursor-pointer group py-1">
                        <div className="flex items-center gap-2.5">
                          <div className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-colors shrink-0 ${checked ? "bg-green-600 border-green-600" : "border-gray-300 group-hover:border-green-400"}`}>
                            {checked && <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                          </div>
                          <span className={`text-sm ${checked ? "text-gray-900 font-medium" : "text-gray-600"}`}>{lvl}</span>
                        </div>
                        <span className="text-xs text-gray-400">{count}</span>
                        <input type="checkbox" checked={checked} onChange={() => toggleExperience(lvl)} className="sr-only" />
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Freelancer List */}
          <main className="flex-1 min-w-0">
            {filtered.length > 0 ? (
              <div className="space-y-4">
                {filtered.map((f) => (
                  <FreelancerCard key={f.id} freelancer={f} />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
                <div className="text-5xl mb-4">🔍</div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">No freelancers match your filters</h3>
                <p className="text-gray-400 text-sm mb-6">Try adjusting or clearing your filters to see more results.</p>
                <button onClick={clearAll} className="bg-green-600 text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-green-700 transition-colors">
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}

export default function FreelancersPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center"><div className="text-gray-400">Loading...</div></div>}>
      <FreelancersContent />
    </Suspense>
  );
}
