export interface EducationItem {
  id?: string;
  degree: string;
  institution: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  gpa?: string;
}

export interface WorkExperienceItem {
  id?: string;
  title: string;
  company: string;
  location?: string;
  startDate?: string;
  endDate?: string;
  current?: boolean;
  description?: string;
  bullets?: string[];
}

export interface CertificationItem {
  id?: string;
  name: string;
  issuer?: string;
  date?: string;
  url?: string;
}

export interface ResumeData {
  name: string;
  title?: string;
  email?: string;
  phone?: string;
  location?: string;
  bio?: string;
  skills: string[];
  languages: string[];
  experience?: string;
  hourlyRate?: number;
  availability?: string;
  website?: string;
  linkedin?: string;
  github?: string;
  portfolio: { title: string; description: string }[];
  education: EducationItem[];
  workExperience: WorkExperienceItem[];
  certifications: CertificationItem[];
  achievements: string[];
  rating?: number;
  totalReviews?: number;
  jobsDone?: number;
  memberSince?: string | null;
  generatedAt?: string;
}

const EXPERIENCE_LABEL: Record<string, string> = {
  "0-1": "0–1 years",
  "1-3": "1–3 years",
  "3-5": "3–5 years",
  "5-7": "5–7 years",
  "7+": "7+ years",
};

const AVAILABILITY_LABEL: Record<string, string> = {
  "full-time": "Full-time",
  "part-time": "Part-time",
  "weekends": "Weekends",
  "not-available": "Not available",
};

function fmtDate(iso?: string | null) {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

function dateRange(start?: string, end?: string, current?: boolean) {
  const parts = [start, current ? "Present" : end].filter(Boolean);
  return parts.join(" – ");
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 border-b border-gray-200 pb-1.5">{children}</h2>;
}

export default function ResumeView({ data }: { data: ResumeData }) {
  const links = [
    data.website && { label: "Website", href: data.website },
    data.linkedin && { label: "LinkedIn", href: data.linkedin },
    data.github && { label: "GitHub", href: data.github },
  ].filter(Boolean) as { label: string; href: string }[];

  const memberSince = fmtDate(data.memberSince);

  const atAGlance = [
    data.experience && { label: "Experience", value: EXPERIENCE_LABEL[data.experience] || data.experience },
    data.availability && { label: "Availability", value: AVAILABILITY_LABEL[data.availability] || data.availability },
    !!data.hourlyRate && { label: "Rate", value: `₹${data.hourlyRate.toLocaleString("en-IN")}/hr` },
    !!data.rating && { label: "Rating", value: `${data.rating.toFixed(1)} / 5${data.totalReviews ? ` (${data.totalReviews})` : ""}` },
    !!data.jobsDone && { label: "Jobs Completed", value: String(data.jobsDone) },
    memberSince && { label: "Member Since", value: memberSince },
  ].filter(Boolean) as { label: string; value: string }[];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm print:shadow-none print:border-0 max-w-4xl mx-auto p-8 sm:p-10 print:p-0">
      {/* Header */}
      <div className="border-b-2 border-gray-900 pb-5 mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">{data.name}</h1>
        {data.title && <p className="text-green-600 font-bold mt-1">{data.title}</p>}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-gray-500">
          {data.phone && <span>{data.phone}</span>}
          {data.email && <span>{data.email}</span>}
          {data.location && <span>{data.location}</span>}
        </div>
        {links.length > 0 && (
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5 text-sm">
            {links.map((l) => (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline print:text-gray-700">
                {l.label}
              </a>
            ))}
          </div>
        )}
      </div>

      {/* At a glance */}
      {atAGlance.length > 0 && (
        <div className="mb-6 grid grid-cols-2 sm:grid-cols-3 gap-4">
          {atAGlance.map((it) => (
            <div key={it.label}>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">{it.label}</p>
              <p className="text-sm font-semibold text-gray-800">{it.value}</p>
            </div>
          ))}
        </div>
      )}

      {/* Two-column body */}
      <div className="grid grid-cols-1 sm:grid-cols-5 gap-8">
        {/* Left column */}
        <div className="sm:col-span-2 space-y-6">
          {data.bio && (
            <section>
              <SectionTitle>Summary</SectionTitle>
              <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{data.bio}</p>
            </section>
          )}

          {data.education.length > 0 && (
            <section>
              <SectionTitle>Education</SectionTitle>
              <div className="space-y-3">
                {data.education.map((edu, i) => (
                  <div key={edu.id ?? i}>
                    <p className="text-sm font-bold text-gray-900">{edu.degree}</p>
                    <p className="text-sm text-green-600 font-medium">{edu.institution}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      {[dateRange(edu.startDate, edu.endDate, edu.current), edu.location].filter(Boolean).join(" · ")}
                    </p>
                    {edu.gpa && <p className="text-xs text-gray-500 mt-0.5">GPA: {edu.gpa}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.skills.length > 0 && (
            <section>
              <SectionTitle>Technical Skills</SectionTitle>
              <div className="flex flex-wrap gap-1.5">
                {data.skills.map((s) => (
                  <span key={s} className="text-xs font-medium bg-gray-100 text-gray-700 border border-gray-200 px-2.5 py-1 rounded-lg">
                    {s}
                  </span>
                ))}
              </div>
            </section>
          )}

          {data.certifications.length > 0 && (
            <section>
              <SectionTitle>Certifications</SectionTitle>
              <div className="space-y-2.5">
                {data.certifications.map((c, i) => (
                  <div key={c.id ?? i}>
                    <p className="text-sm font-bold text-gray-900">{c.name}</p>
                    <div className="flex items-center justify-between">
                      {c.issuer && <p className="text-xs text-green-600">{c.issuer}</p>}
                      {c.date && <p className="text-xs text-gray-400">{c.date}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.languages.length > 0 && (
            <section>
              <SectionTitle>Languages</SectionTitle>
              <p className="text-sm text-gray-700">{data.languages.join(", ")}</p>
            </section>
          )}
        </div>

        {/* Right column */}
        <div className="sm:col-span-3 space-y-6">
          {data.workExperience.length > 0 && (
            <section>
              <SectionTitle>Experience</SectionTitle>
              <div className="space-y-5">
                {data.workExperience.map((exp, i) => (
                  <div key={exp.id ?? i}>
                    <div className="flex items-start justify-between gap-3">
                      <p className="text-sm font-bold text-gray-900">{exp.title}</p>
                      <p className="text-xs text-gray-400 shrink-0 whitespace-nowrap">{dateRange(exp.startDate, exp.endDate, exp.current)}</p>
                    </div>
                    <p className="text-sm text-green-600 font-medium">
                      {exp.company}{exp.location ? ` · ${exp.location}` : ""}
                    </p>
                    {exp.description && <p className="text-sm text-gray-600 leading-relaxed mt-1.5">{exp.description}</p>}
                    {exp.bullets && exp.bullets.length > 0 && (
                      <ul className="mt-2 space-y-1">
                        {exp.bullets.filter(Boolean).map((b, bi) => (
                          <li key={bi} className="text-sm text-gray-600 leading-relaxed flex gap-2">
                            <span className="text-gray-300">•</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.portfolio.length > 0 && (
            <section>
              <SectionTitle>Portfolio &amp; Projects</SectionTitle>
              <div className="space-y-3">
                {data.portfolio.map((p, i) => (
                  <div key={i} className="border-l-2 border-green-100 pl-3">
                    <p className="text-sm font-semibold text-gray-900">{p.title}</p>
                    {p.description && <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{p.description}</p>}
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.achievements.length > 0 && (
            <section>
              <SectionTitle>Achievements</SectionTitle>
              <ul className="space-y-1.5">
                {data.achievements.map((a, i) => (
                  <li key={i} className="text-sm text-gray-600 leading-relaxed flex gap-2">
                    <span className="text-gray-300">•</span>
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
