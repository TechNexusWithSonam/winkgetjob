"use client";

import { useState } from "react";
import Link from "next/link";

type DurationType = "Hourly" | "Weekly" | "Monthly" | "Fixed Price";
type ExperienceLevel = "Entry Level" | "Mid Level" | "Senior Level" | "Expert";
type WorkMode = "Remote" | "On-site" | "Hybrid";

const SUGGESTED_SKILLS = [
  "React", "Next.js", "TypeScript", "Node.js", "Python", "Django",
  "Vue.js", "Angular", "PHP", "Laravel", "MongoDB", "PostgreSQL",
  "AWS", "Docker", "Figma", "UI/UX", "GraphQL", "REST API",
  "React Native", "Flutter", "WordPress", "SEO",
];

const DURATION_OPTIONS: DurationType[] = ["Hourly", "Weekly", "Monthly", "Fixed Price"];
const EXPERIENCE_OPTIONS: ExperienceLevel[] = ["Entry Level", "Mid Level", "Senior Level", "Expert"];
const WORK_MODES: WorkMode[] = ["Remote", "On-site", "Hybrid"];

export default function PostJobPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [budget, setBudget] = useState("");
  const [duration, setDuration] = useState<DurationType>("Hourly");
  const [experience, setExperience] = useState<ExperienceLevel>("Mid Level");
  const [workMode, setWorkMode] = useState<WorkMode>("Remote");
  const [skills, setSkills] = useState<string[]>(["React", "TypeScript"]);
  const [customSkill, setCustomSkill] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [category, setCategory] = useState("Web Development");

  function toggleSkill(skill: string) {
    setSkills((prev) =>
      prev.includes(skill) ? prev.filter((s) => s !== skill) : [...prev, skill]
    );
  }

  function addCustomSkill() {
    const s = customSkill.trim();
    if (s && !skills.includes(s)) {
      setSkills((prev) => [...prev, s]);
    }
    setCustomSkill("");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  const budgetLabel = duration === "Fixed Price" ? "Project Budget (₹)" : `Rate per ${duration === "Hourly" ? "hour" : duration.toLowerCase()} (₹)`;
  const budgetPlaceholder = duration === "Hourly" ? "e.g. 2500" : duration === "Fixed Price" ? "e.g. 75000" : "e.g. 45000";

  if (submitted) {
    return (
      <div className="max-w-lg mx-auto mt-16 text-center">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-12">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">✅</div>
          <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Job Posted!</h2>
          <p className="text-slate-500 mb-8">
            Your job <strong className="text-slate-800">&ldquo;{title || "Untitled Job"}&rdquo;</strong> has been posted successfully and is now live for freelancers to apply.
          </p>
          <div className="flex gap-3 justify-center">
            <Link
              href="/employer"
              className="text-sm font-semibold text-slate-700 border border-slate-200 px-5 py-2.5 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Back to Dashboard
            </Link>
            <button
              onClick={() => { setSubmitted(false); setTitle(""); setDescription(""); setBudget(""); setSkills(["React", "TypeScript"]); }}
              className="text-sm font-semibold bg-green-600 text-white px-5 py-2.5 rounded-lg hover:bg-green-700 transition-colors"
            >
              Post Another Job
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1100px] space-y-2">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Post a New Job</h1>
          <p className="text-sm text-slate-400 mt-0.5">Fill in the details below to attract the right talent</p>
        </div>
        <Link href="/employer" className="text-sm text-slate-500 hover:text-slate-700 flex items-center gap-1.5 transition-colors">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back
        </Link>
      </div>

      <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
        {/* ── Form ── */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Section 1 — Basic Info */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">1</div>
              <h2 className="font-bold text-slate-800 text-sm">Basic Information</h2>
            </div>
            <div className="px-6 py-5 space-y-4">
              {/* Job Title */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Job Title <span className="text-red-400">*</span>
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Senior React Developer for E-commerce Platform"
                  className="w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                  required
                />
                <p className="text-xs text-slate-400 mt-1">Be specific — good titles attract better candidates</p>
              </div>

              {/* Category */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full text-sm text-slate-700 bg-white border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all cursor-pointer"
                >
                  {["Web Development", "Mobile Development", "UI/UX Design", "Digital Marketing", "Content Writing", "Data Science", "DevOps & Cloud", "Other"].map(c => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Description */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  Job Description <span className="text-red-400">*</span>
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the project, responsibilities, deliverables, and any other relevant details. Be as specific as possible to receive quality proposals."
                  rows={6}
                  className="w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 resize-none transition-all leading-relaxed"
                  required
                />
                <div className="flex items-center justify-between mt-1">
                  <p className="text-xs text-slate-400">Minimum 100 characters recommended</p>
                  <p className="text-xs text-slate-400">{description.length} chars</p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2 — Budget & Timeline */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">2</div>
              <h2 className="font-bold text-slate-800 text-sm">Budget & Timeline</h2>
            </div>
            <div className="px-6 py-5 space-y-4">
              {/* Duration type */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Duration Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {DURATION_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDuration(opt)}
                      className={`py-2.5 px-3 rounded-lg text-sm font-semibold border transition-all ${
                        duration === opt
                          ? "bg-green-600 text-white border-green-600 shadow-sm"
                          : "bg-white text-slate-600 border-slate-200 hover:border-green-400 hover:text-green-700"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                  {budgetLabel} <span className="text-red-400">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-semibold text-sm">₹</span>
                  <input
                    type="number"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    placeholder={budgetPlaceholder}
                    className="w-full text-sm text-slate-800 bg-white border border-slate-200 rounded-lg pl-8 pr-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                    required
                  />
                </div>
                {duration === "Hourly" && (
                  <p className="text-xs text-slate-400 mt-1">Typical range: ₹500 – ₹5,000 per hour</p>
                )}
              </div>

              {/* Expected duration */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1.5">Project Duration</label>
                <select className="w-full text-sm text-slate-700 bg-white border border-slate-200 rounded-lg px-4 py-2.5 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 transition-all cursor-pointer">
                  <option>Less than 1 month</option>
                  <option>1 – 3 months</option>
                  <option>3 – 6 months</option>
                  <option>6 – 12 months</option>
                  <option>More than 12 months</option>
                  <option>Ongoing / No end date</option>
                </select>
              </div>
            </div>
          </div>

          {/* Section 3 — Requirements */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
              <div className="w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">3</div>
              <h2 className="font-bold text-slate-800 text-sm">Requirements</h2>
            </div>
            <div className="px-6 py-5 space-y-4">
              {/* Experience Level */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Experience Level</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {EXPERIENCE_OPTIONS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setExperience(opt)}
                      className={`py-2.5 px-3 rounded-lg text-xs font-semibold border transition-all ${
                        experience === opt
                          ? "bg-slate-900 text-white border-slate-900"
                          : "bg-white text-slate-600 border-slate-200 hover:border-slate-400"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Work Mode */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Work Mode</label>
                <div className="flex gap-2 flex-wrap">
                  {WORK_MODES.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setWorkMode(opt)}
                      className={`py-2 px-4 rounded-lg text-sm font-semibold border transition-all flex items-center gap-1.5 ${
                        workMode === opt
                          ? "bg-blue-600 text-white border-blue-600"
                          : "bg-white text-slate-600 border-slate-200 hover:border-blue-400"
                      }`}
                    >
                      <span>{opt === "Remote" ? "🌐" : opt === "On-site" ? "🏢" : "🔄"}</span>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Required Skills <span className="text-red-400">*</span>
                </label>

                {/* Selected skills */}
                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-3 p-3 bg-slate-50 rounded-lg border border-slate-100 min-h-[44px]">
                    {skills.map((skill) => (
                      <span key={skill} className="inline-flex items-center gap-1.5 bg-green-100 text-green-800 text-xs font-semibold px-3 py-1.5 rounded-lg border border-green-200">
                        {skill}
                        <button type="button" onClick={() => toggleSkill(skill)} className="text-green-600 hover:text-green-800 transition-colors">
                          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {/* Suggested skills */}
                <p className="text-xs text-slate-400 mb-2">Click to add suggested skills:</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {SUGGESTED_SKILLS.filter((s) => !skills.includes(s)).map((skill) => (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      className="text-xs font-medium text-slate-600 bg-white border border-slate-200 hover:border-green-400 hover:text-green-700 hover:bg-green-50 px-2.5 py-1 rounded-lg transition-all"
                    >
                      + {skill}
                    </button>
                  ))}
                </div>

                {/* Custom skill input */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customSkill}
                    onChange={(e) => setCustomSkill(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addCustomSkill(); } }}
                    placeholder="Add a custom skill..."
                    className="flex-1 text-sm text-slate-800 bg-white border border-slate-200 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-green-500/30 focus:border-green-500 placeholder-slate-400 transition-all"
                  />
                  <button
                    type="button"
                    onClick={addCustomSkill}
                    className="text-sm font-semibold text-white bg-slate-700 hover:bg-slate-800 px-4 py-2 rounded-lg transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Submit */}
          <div className="flex gap-3 justify-end">
            <Link
              href="/employer"
              className="text-sm font-semibold text-slate-600 border border-slate-200 px-6 py-3 rounded-lg hover:bg-slate-50 transition-colors"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="text-sm font-bold bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg transition-colors shadow-sm flex items-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              Publish Job
            </button>
          </div>
        </form>

        {/* ── Live Preview ── */}
        <div className="sticky top-24 space-y-4">
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <h3 className="text-sm font-bold text-slate-700">Live Preview</h3>
            </div>
            <div className="p-5">
              {/* Preview card */}
              <div className="border border-dashed border-slate-200 rounded-xl p-4 space-y-3">
                <div>
                  <p className={`font-semibold text-slate-900 text-base leading-snug ${!title && "text-slate-300 italic"}`}>
                    {title || "Your job title will appear here"}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">TechVision Pvt Ltd · {workMode}</p>
                </div>

                {description && (
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3">{description}</p>
                )}

                <div className="flex items-center gap-2 flex-wrap">
                  {duration && (
                    <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2.5 py-1 rounded-full">
                      {duration}
                    </span>
                  )}
                  {budget && (
                    <span className="text-xs font-bold text-green-700">
                      ₹{Number(budget).toLocaleString("en-IN")}
                      {duration === "Hourly" ? "/hr" : duration === "Fixed Price" ? " fixed" : `/${duration.toLowerCase()}`}
                    </span>
                  )}
                  <span className="text-xs text-slate-400">{experience}</span>
                </div>

                {skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {skills.slice(0, 5).map((s) => (
                      <span key={s} className="text-xs font-medium bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg">
                        {s}
                      </span>
                    ))}
                    {skills.length > 5 && (
                      <span className="text-xs text-slate-400">+{skills.length - 5} more</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Tips */}
          <div className="bg-amber-50 rounded-xl border border-amber-200 p-4">
            <p className="text-xs font-bold text-amber-800 mb-2">💡 Tips for better proposals</p>
            <ul className="space-y-1.5">
              {[
                "Be specific about deliverables",
                "Mention tech stack clearly",
                "Set a realistic budget range",
                "Describe your team & company",
              ].map((tip) => (
                <li key={tip} className="text-xs text-amber-700 flex items-start gap-1.5">
                  <span className="text-amber-500 mt-0.5 shrink-0">→</span>
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* Checklist */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
            <p className="text-xs font-bold text-slate-700 mb-3">Completion Checklist</p>
            <div className="space-y-2">
              {[
                { label: "Job title", done: title.length > 5 },
                { label: "Description (100+ chars)", done: description.length >= 100 },
                { label: "Budget set", done: !!budget },
                { label: "Skills added", done: skills.length > 0 },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${item.done ? "bg-green-500" : "bg-slate-100 border border-slate-200"}`}>
                    {item.done && (
                      <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </div>
                  <span className={`text-xs ${item.done ? "text-green-700 font-medium" : "text-slate-400"}`}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
