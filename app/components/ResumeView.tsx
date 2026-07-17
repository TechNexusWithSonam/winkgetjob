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

export default function ResumeView({ data }: { data: ResumeData }) {
  const links = [
    data.website && { label: "Website", href: data.website },
    data.linkedin && { label: "LinkedIn", href: data.linkedin },
    data.github && { label: "GitHub", href: data.github },
  ].filter(Boolean) as { label: string; href: string }[];

  const memberSince = fmtDate(data.memberSince);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm print:shadow-none print:border-0 max-w-3xl mx-auto p-8 sm:p-10 print:p-0">
      {/* Header */}
      <div className="border-b border-gray-100 pb-6 mb-6">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">{data.name}</h1>
        {data.title && <p className="text-green-600 font-semibold mt-1">{data.title}</p>}
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-sm text-gray-500">
          {data.email && <span>{data.email}</span>}
          {data.phone && <span>{data.phone}</span>}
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

      {/* Summary */}
      {data.bio && (
        <section className="mb-6">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Summary</h2>
          <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-line">{data.bio}</p>
        </section>
      )}

      {/* At a glance */}
      <section className="mb-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {data.experience && (
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Experience</p>
            <p className="text-sm font-semibold text-gray-800">{EXPERIENCE_LABEL[data.experience] || data.experience}</p>
          </div>
        )}
        {data.availability && (
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Availability</p>
            <p className="text-sm font-semibold text-gray-800">{AVAILABILITY_LABEL[data.availability] || data.availability}</p>
          </div>
        )}
        {!!data.hourlyRate && (
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Rate</p>
            <p className="text-sm font-semibold text-gray-800">₹{data.hourlyRate.toLocaleString("en-IN")}/hr</p>
          </div>
        )}
        {memberSince && (
          <div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Member Since</p>
            <p className="text-sm font-semibold text-gray-800">{memberSince}</p>
          </div>
        )}
      </section>

      {/* Ratings */}
      {(data.rating || data.jobsDone) ? (
        <section className="mb-6 flex flex-wrap gap-6">
          {!!data.rating && (
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Rating</p>
              <p className="text-sm font-semibold text-gray-800">{data.rating.toFixed(1)} / 5 {data.totalReviews ? `(${data.totalReviews} reviews)` : ""}</p>
            </div>
          )}
          {!!data.jobsDone && (
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Jobs Completed</p>
              <p className="text-sm font-semibold text-gray-800">{data.jobsDone}</p>
            </div>
          )}
        </section>
      ) : null}

      {/* Skills */}
      {data.skills.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Skills</h2>
          <div className="flex flex-wrap gap-1.5">
            {data.skills.map((s) => (
              <span key={s} className="text-xs font-medium bg-green-50 text-green-700 border border-green-100 px-2.5 py-1 rounded-lg print:bg-transparent print:border-gray-300">
                {s}
              </span>
            ))}
          </div>
        </section>
      )}

      {/* Languages */}
      {data.languages.length > 0 && (
        <section className="mb-6">
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Languages</h2>
          <p className="text-sm text-gray-700">{data.languages.join(", ")}</p>
        </section>
      )}

      {/* Portfolio / work samples */}
      {data.portfolio.length > 0 && (
        <section>
          <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Portfolio & Work Samples</h2>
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
    </div>
  );
}
