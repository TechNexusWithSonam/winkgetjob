"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import ListPagination from "@/app/components/ListPagination";
import ProfileAvatar from "@/app/components/ProfileAvatar";
import SaveToShortlistButton from "@/app/components/SaveToShortlistButton";
import HireMeModal, { type HireFreelancerInfo } from "@/app/components/HireMeModal";
import { useEmployerShortlist } from "@/lib/hooks/useEmployerShortlist";

const PAGE_SIZE = 6;

const AVATAR_BG: Record<string, string> = {
  blue: "bg-gradient-to-br from-blue-400 to-blue-600",
  green: "bg-gradient-to-br from-green-400 to-green-600",
  purple: "bg-gradient-to-br from-purple-400 to-purple-600",
  orange: "bg-gradient-to-br from-orange-400 to-orange-600",
  pink: "bg-gradient-to-br from-pink-400 to-pink-600",
  teal: "bg-gradient-to-br from-teal-400 to-teal-600",
  red: "bg-gradient-to-br from-red-400 to-red-600",
  indigo: "bg-gradient-to-br from-indigo-400 to-indigo-600",
};

function resolveAvatarColor(color: string | null | undefined): string {
  if (!color) return "bg-gradient-to-br from-gray-400 to-gray-600";
  if (color.startsWith("bg-") || color.startsWith("from-")) return color;
  return AVATAR_BG[color.toLowerCase()] ?? "bg-gradient-to-br from-gray-400 to-gray-600";
}

interface Freelancer {
  id: string;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  avatarUrl?: string | null;
  rating: number;
  reviews: number;
  rate: number;
  skills: string[];
  available: boolean;
  location: string;
  experience: string;
  bio: string;
  completedJobs: number;
  successRate: number;
}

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

function ShortlistFreelancerCard({
  freelancer,
  onHire,
}: {
  freelancer: Freelancer;
  onHire: (f: HireFreelancerInfo) => void;
}) {
  return (
    <div className="relative bg-white rounded-2xl border border-gray-100 hover:shadow-md hover:border-green-200 transition-all duration-200 group cursor-pointer">
      <Link
        href={`/freelancers/${freelancer.id}`}
        className="absolute inset-0 z-0 rounded-2xl"
        aria-label={`View profile of ${freelancer.name}`}
      />
      <div className="relative z-[1] p-5 pointer-events-none">
        <div className="flex gap-4">
          <ProfileAvatar
            avatarUrl={freelancer.avatarUrl}
            initials={freelancer.initials}
            avatarColor={freelancer.avatarColor}
            className="w-14 h-14 rounded-2xl shrink-0"
            textClassName="text-base"
          />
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
              <span className="text-xs text-gray-400">{freelancer.location}</span>
            </div>

            <p className="text-sm text-gray-500 mt-2 line-clamp-2 leading-relaxed">{freelancer.bio}</p>

            <div className="flex items-center gap-2 flex-wrap mt-3">
              {freelancer.skills.slice(0, 4).map((s) => (
                <span key={s} className="text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2.5 py-1 rounded-lg">{s}</span>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-50">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="text-lg font-extrabold text-gray-900">₹{(freelancer.rate ?? 0).toLocaleString()}</span>
                  <span className="text-sm text-gray-400">/hr</span>
                </div>
                <div className="text-xs text-gray-400">
                  <span className="font-semibold text-gray-700">{freelancer.completedJobs}</span> jobs ·{" "}
                  <span className="font-semibold text-gray-700">{freelancer.successRate}%</span> success
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <SaveToShortlistButton
                    freelancerId={freelancer.id}
                    redirectPath="/employer/shortlist"
                    savedLabel="Remove from Shortlist"
                  />
                  <button
                    type="button"
                    disabled={!freelancer.available}
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onHire({
                        id: String(freelancer.id),
                        name: freelancer.name,
                        role: freelancer.role,
                        initials: freelancer.initials,
                        avatarColor: freelancer.avatarColor,
                        rating: freelancer.rating,
                        reviews: freelancer.reviews,
                        rate: freelancer.rate ?? 0,
                      });
                    }}
                    className={`pointer-events-auto relative z-[2] shrink-0 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors ${
                      freelancer.available
                        ? "bg-green-600 text-white hover:bg-green-700"
                        : "bg-gray-100 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    Hire Me
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EmployerShortlistPage() {
  const router = useRouter();
  const { savedIds } = useEmployerShortlist();
  const [freelancers, setFreelancers] = useState<Freelancer[]>([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [hireTarget, setHireTarget] = useState<HireFreelancerInfo | null>(null);

  const fetchShortlist = useCallback(() => {
    const params = new URLSearchParams({
      page: String(page),
      limit: String(PAGE_SIZE),
    });

    setLoading(true);
    fetch(`/api/employer/shortlist?${params}`, { credentials: "include", cache: "no-store" })
      .then(async (r) => {
        if (r.status === 401) {
          router.push("/login?role=employer&redirect=/employer/shortlist");
          return null;
        }
        return r.json();
      })
      .then((res) => {
        if (res?.success) {
          setFreelancers(
            res.data.map((f: Freelancer & { hourlyRate?: number; reviewCount?: number }) => ({
              ...f,
              id: String(f.id),
              rate: f.rate ?? f.hourlyRate ?? 0,
              reviews: f.reviews ?? f.reviewCount ?? 0,
              avatarColor: resolveAvatarColor(f.avatarColor),
            })),
          );
          setTotal(res.pagination.total);
          setTotalPages(res.pagination.totalPages ?? 1);
        }
      })
      .finally(() => setLoading(false));
  }, [page, router]);

  useEffect(() => {
    fetchShortlist();
  }, [fetchShortlist, savedIds]);

  function handlePageChange(nextPage: number) {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-extrabold text-gray-900">Saved Shortlist</h1>
          <p className="text-sm text-gray-500 mt-1">
            {loading ? "Loading..." : `${total} freelancer${total === 1 ? "" : "s"} saved for later`}
          </p>
        </div>
        <Link
          href="/freelancers"
          className="inline-flex items-center justify-center text-sm font-semibold text-green-600 border border-green-200 px-4 py-2.5 rounded-xl hover:bg-green-50 transition-colors"
        >
          Browse Freelancers
        </Link>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 p-5 animate-pulse h-40" />
          ))}
        </div>
      ) : freelancers.length > 0 ? (
        <>
          <div className="space-y-4">
            {freelancers.map((f) => (
              <ShortlistFreelancerCard
                key={f.id}
                freelancer={f}
                onHire={(target) => setHireTarget({ ...target, avatarUrl: f.avatarUrl })}
              />
            ))}
          </div>
          <ListPagination
            page={page}
            totalPages={totalPages}
            total={total}
            itemLabel="freelancers"
            loading={loading}
            onPageChange={handlePageChange}
          />
        </>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-100 p-16 text-center">
          <div className="text-5xl mb-4">📋</div>
          <h3 className="text-lg font-bold text-gray-900 mb-2">No freelancers in your shortlist yet</h3>
          <p className="text-gray-400 text-sm mb-6">Save freelancers while browsing to review and hire them later.</p>
          <Link href="/freelancers" className="inline-flex bg-green-600 text-white font-semibold text-sm px-6 py-3 rounded-xl hover:bg-green-700 transition-colors">
            Find Freelancers
          </Link>
        </div>
      )}

      {hireTarget && <HireMeModal freelancer={hireTarget} onClose={() => setHireTarget(null)} />}
    </div>
  );
}
