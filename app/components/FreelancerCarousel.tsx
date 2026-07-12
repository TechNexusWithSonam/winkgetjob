'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import Link from 'next/link'
import SaveToShortlistButton from './SaveToShortlistButton'
import { resolveAvatarColor } from '@/lib/avatarColor'

export interface Freelancer {
  id: string | number;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  rating: number;
  reviews: number;
  rate: number;
  category?: string;
  skills: string[];
  available: boolean;
  location: string;
  experience: string;
  bio: string;
  completedJobs: number;
  successRate: number;
}

function getBadges(f: Freelancer) {
  const badges: Array<{ label: string; cls: string }> = []
  if (f.rating >= 4.9) badges.push({ label: 'Top Rated', cls: 'bg-amber-50 text-amber-700 border border-amber-200' })
  if (f.experience === 'Expert') badges.push({ label: 'Expert', cls: 'bg-purple-50 text-purple-700 border border-purple-200' })
  if (f.successRate >= 97) badges.push({ label: 'Verified', cls: 'bg-emerald-50 text-emerald-700 border border-emerald-200' })
  return badges.slice(0, 2)
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-3.5 h-3.5 ${i <= Math.floor(rating) ? 'text-yellow-400' : 'text-gray-200'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

export function FreelancerCard({ freelancer }: { freelancer: Freelancer }) {
  const badges = getBadges(freelancer)
  return (
    <div className="relative bg-white rounded-2xl border border-gray-100 hover:shadow-xl hover:border-green-200 hover:-translate-y-1.5 transition-all duration-300 group flex flex-col h-full cursor-pointer">
      <Link
        href={`/freelancers/${freelancer.id}`}
        className="absolute inset-0 z-0 rounded-2xl"
        aria-label={`View profile of ${freelancer.name}`}
      />
      <div className="relative z-[1] flex flex-col p-5 h-full pointer-events-none">
      {badges.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-4">
          {badges.map((badge) => (
            <span
              key={badge.label}
              className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${badge.cls}`}
            >
              {badge.label === 'Top Rated' && (
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              )}
              {badge.label === 'Verified' && (
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              )}
              {badge.label === 'Expert' && (
                <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              )}
              {badge.label}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-start gap-3 mb-4">
        <div
          className={`w-14 h-14 rounded-2xl ${resolveAvatarColor(freelancer.avatarColor)} flex items-center justify-center text-white font-bold text-base shrink-0 shadow-sm group-hover:scale-105 transition-transform duration-300`}
        >
          {freelancer.initials}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-bold text-gray-900 text-base leading-tight group-hover:text-green-700 transition-colors truncate">
                {freelancer.name}
              </h3>
              <p className="text-sm text-gray-600 mt-0.5 truncate">{freelancer.role}</p>
            </div>
            <span
              className={`text-xs font-semibold px-2 py-1 rounded-full shrink-0 ${
                freelancer.available ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
              }`}
            >
              {freelancer.available ? 'Available' : 'Busy'}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-3">
        <div className="flex items-center gap-1.5">
          <StarRating rating={freelancer.rating} />
          <span className="text-sm font-bold text-gray-900">{freelancer.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-600">({freelancer.reviews})</span>
        </div>
        <span className="text-xs text-gray-600 flex items-center gap-1">
          <svg className="w-3 h-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {freelancer.location}
        </span>
      </div>

      <p className="text-sm text-gray-600 line-clamp-2 leading-relaxed mb-4 flex-1">
        {freelancer.bio}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {freelancer.skills.slice(0, 3).map((skill) => (
          <span key={skill} className="text-xs bg-gray-50 text-gray-600 border border-gray-100 px-2.5 py-1 rounded-lg">
            {skill}
          </span>
        ))}
        {freelancer.skills.length > 3 && (
          <span className="text-xs text-gray-600 px-2 py-1">+{freelancer.skills.length - 3}</span>
        )}
      </div>

      <div className="flex items-center justify-between py-3 border-t border-gray-100 mb-4">
        <div>
          <span className="text-lg font-extrabold text-gray-900">₹{freelancer.rate.toLocaleString()}</span>
          <span className="text-sm text-gray-600">/hr</span>
        </div>
        <div className="text-right text-xs text-gray-600">
          <span className="font-semibold text-gray-700">{freelancer.completedJobs}</span> jobs ·{' '}
          <span className="font-semibold text-gray-700">{freelancer.successRate}%</span> success
        </div>
      </div>

      <div className="flex gap-2 pointer-events-auto relative z-[2]">
        <SaveToShortlistButton freelancerId={String(freelancer.id)} redirectPath="/freelancers" />
        <Link
          href={`/freelancers/${freelancer.id}`}
          className="flex-1 text-center text-sm font-semibold bg-green-500 text-white px-4 py-2.5 rounded-xl hover:bg-green-600 transition-colors"
        >
          Hire Now
        </Link>
      </div>
      </div>
    </div>
  )
}

export default function FreelancerCarousel({ freelancers }: { freelancers: Freelancer[] }) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(freelancers.length > 1)
  const [activeIndex, setActiveIndex] = useState(0)

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const { scrollLeft, scrollWidth, clientWidth } = el
    setCanScrollLeft(scrollLeft > 2)
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 2)
    const firstCard = el.querySelector('[data-card]') as HTMLElement | null
    if (firstCard) {
      const step = firstCard.offsetWidth + 24 // card width + gap-6
      setActiveIndex(Math.min(Math.round(scrollLeft / step), freelancers.length - 1))
    }
  }, [freelancers.length])

  const scrollBy = useCallback((dir: -1 | 1) => {
    const el = scrollRef.current
    if (!el) return
    const firstCard = el.querySelector('[data-card]') as HTMLElement | null
    const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }, [])

  const scrollToIndex = useCallback((index: number) => {
    const el = scrollRef.current
    if (!el) return
    const firstCard = el.querySelector('[data-card]') as HTMLElement | null
    const step = firstCard ? firstCard.offsetWidth + 24 : el.clientWidth
    el.scrollTo({ left: index * step, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.addEventListener('scroll', updateScrollState, { passive: true })
    window.addEventListener('resize', updateScrollState)
    updateScrollState()
    return () => {
      el.removeEventListener('scroll', updateScrollState)
      window.removeEventListener('resize', updateScrollState)
    }
  }, [updateScrollState])

  const navBtnBase =
    'flex items-center justify-center w-9 h-9 rounded-full border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-green-500'
  const navBtnActive = 'border-green-200 text-green-700 hover:bg-green-50 hover:border-green-400 bg-white shadow-sm'
  const navBtnDisabled = 'border-gray-100 text-gray-300 bg-gray-50 cursor-not-allowed'

  return (
    <div>
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
        <div>
          <div className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-3 border border-amber-200">
            <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
            Top Rated Talent
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-2">
            Hire the Best Freelancers
          </h2>
          <p className="text-gray-600 text-base max-w-xl">
            Hand-picked professionals with 4.8+ ratings, verified reviews, and proven track records across every skill.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto">
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollBy(-1)}
              disabled={!canScrollLeft}
              aria-label="Previous freelancers"
              className={`${navBtnBase} ${canScrollLeft ? navBtnActive : navBtnDisabled}`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={() => scrollBy(1)}
              disabled={!canScrollRight}
              aria-label="Next freelancers"
              className={`${navBtnBase} ${canScrollRight ? navBtnActive : navBtnDisabled}`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
          <Link
            href="/freelancers"
            className="text-green-600 font-semibold text-sm border border-green-200 px-5 py-2.5 rounded-xl hover:bg-green-50 transition-colors whitespace-nowrap"
          >
            View All →
          </Link>
        </div>
      </div>

      {/* Carousel track */}
      <div
        ref={scrollRef}
        className="flex gap-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-2 -mx-1 px-1"
      >
        {freelancers.map((freelancer) => (
          <div
            key={freelancer.id}
            data-card
            className="snap-start shrink-0 w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
          >
            <FreelancerCard freelancer={freelancer} />
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex justify-center items-center gap-2 mt-6">
        {freelancers.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToIndex(i)}
            aria-label={`Go to freelancer ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === activeIndex
                ? 'w-6 h-2 bg-green-600'
                : 'w-2 h-2 bg-gray-200 hover:bg-green-300'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
