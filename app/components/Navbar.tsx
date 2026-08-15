"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import WorkTrackingBar from "@/app/components/WorkTrackingBar";
import ProfileAvatar from "@/app/components/ProfileAvatar";
import {
  clearSessionCache,
  patchSessionUser,
  useSession,
  type SessionUser,
} from "@/lib/hooks/useSession";

const navLinks = [
  { href: "/jobs", label: "Find Work" },
  { href: "/hire-talent", label: "Hire Talent" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/help-center", label: "Help Center" },
  { href: "/about", label: "About Us" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

function ProfileDropdown({
  user,
  onLogout,
  onNavigate,
}: {
  user: SessionUser;
  onLogout: () => void;
  onNavigate?: () => void;
}) {
  const dashboardHref = user.role === "employer" ? "/employer" : "/dashboard";

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-lg py-1 overflow-hidden min-w-[11rem]">
      <div className="px-4 py-2.5 border-b border-gray-50">
        <p className="text-sm font-semibold text-gray-900 truncate">{user.fullName}</p>
        <p className="text-xs text-gray-500 truncate">{user.email}</p>
      </div>
      <Link
        href={dashboardHref}
        onClick={onNavigate}
        className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors"
      >
        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        Dashboard
      </Link>
      <button
        type="button"
        onClick={() => {
          onNavigate?.();
          onLogout();
        }}
        className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-red-50 hover:text-red-600 transition-colors"
      >
        <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
        </svg>
        Logout
      </button>
    </div>
  );
}

function UserAvatar({ user, size = "md" }: { user: SessionUser; size?: "md" | "sm" }) {
  const dim = size === "sm" ? "w-8 h-8" : "w-9 h-9";
  const text = size === "sm" ? "text-xs" : "text-sm";
  return (
    <ProfileAvatar
      avatarUrl={user.avatarUrl}
      initials={user.initials}
      avatarColor={user.avatarClass}
      className={`${dim} rounded-xl shrink-0 shadow-sm`}
      textClassName={`${text} font-bold`}
    />
  );
}

function UserProfileMenu({
  user,
  onLogout,
}: {
  user: SessionUser;
  onLogout: () => void;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [open]);

  return (
    <div
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={`${user.fullName} account menu`}
        aria-expanded={open}
        className="flex items-center gap-2 pl-1 pr-3 py-1.5 rounded-xl border border-gray-200 bg-white hover:border-green-300 hover:bg-green-50/50 transition-all shadow-sm"
      >
        <UserAvatar user={user} />
        <span className="text-sm font-semibold text-gray-800 hidden sm:inline max-w-[140px] truncate">
          {user.fullName}
        </span>
        <svg
          className={`w-4 h-4 text-gray-400 hidden sm:block transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        className={`absolute right-0 top-full pt-2 z-50 transition-all duration-150 ${
          open ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"
        }`}
      >
        <ProfileDropdown user={user} onLogout={onLogout} onNavigate={() => setOpen(false)} />
      </div>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, loading, refresh } = useSession();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    void refresh();
  }, [pathname, refresh]);

  useEffect(() => {
    function onFocus() {
      void refresh();
    }
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [refresh]);

  useEffect(() => {
    if (!user || user.role !== "employer" || user.avatarUrl) return;
    let cancelled = false;
    fetch(`/api/v1/employers/${encodeURIComponent(user.id)}`, { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.success || !data.data) return;
        const avatarUrl = data.data.avatarUrl ?? data.data.logoUrl ?? null;
        if (avatarUrl) {
          patchSessionUser({ avatarUrl });
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [user]);

  async function handleLogout() {
    await fetch("/api/v1/auth/logout", { method: "POST" }).catch(() => {});
    clearSessionCache();
    setOpen(false);
    router.push("/");
    router.refresh();
  }

  const dashboardHref = user?.role === "employer" ? "/employer" : "/dashboard";
  const showGuestPostAJob = !loading && !user;
  const showEmployerPostAJob = !loading && user?.role === "employer";

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center">
              <span className="text-white font-extrabold text-sm">W</span>
            </div>
            <span className="text-xl font-extrabold text-gray-900">
              Wink<span className="text-green-600">GetJob</span>
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link) => {
              const active = pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors ${active ? "text-green-600 font-semibold" : "text-gray-600 hover:text-green-600"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {user?.role === "seeker" && <WorkTrackingBar variant="navbar" />}
            {loading ? (
              <div className="w-24 h-9 rounded-xl bg-gray-100 animate-pulse" aria-hidden />
            ) : user ? (
              <>
                {showEmployerPostAJob && (
                  <Link
                    href="/employer/post-job"
                    className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors"
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                    </svg>
                    Post a Job
                  </Link>
                )}
                <UserProfileMenu user={user} onLogout={handleLogout} />
              </>
            ) : (
              <Link
                href="/login"
                className="text-sm font-medium text-gray-700 hover:text-green-600 transition-colors px-3 py-2"
              >
                Sign In
              </Link>
            )}
            {showGuestPostAJob && (
              <Link
                href="/register"
                className="hidden sm:inline-flex text-sm font-semibold bg-green-600 text-white px-5 py-2.5 rounded-xl hover:bg-green-700 transition-colors"
              >
                Post a Job
              </Link>
            )}
            <button
              onClick={() => setOpen(!open)}
              aria-label="Toggle navigation menu"
              aria-expanded={open}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
            >
              {open ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg">
          <nav className="px-4 pt-3 pb-2 flex flex-col">
            {navLinks.map((link) => {
              const active = pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`text-sm font-medium px-3 py-3 rounded-lg transition-colors ${active ? "text-green-600 bg-green-50 font-semibold" : "text-gray-700 hover:text-green-600 hover:bg-green-50"}`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="px-4 pb-4 pt-3 border-t border-gray-100 flex flex-col gap-3">
            {user ? (
              <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-gray-50 border border-gray-100">
                <UserAvatar user={user} size="sm" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900 truncate">{user.fullName}</p>
                  <p className="text-xs text-gray-500 truncate">{user.email}</p>
                </div>
              </div>
            ) : null}
            {showEmployerPostAJob && (
              <Link
                href="/employer/post-job"
                onClick={() => setOpen(false)}
                className="text-center text-sm font-semibold bg-green-600 text-white px-4 py-2.5 rounded-xl hover:bg-green-700 transition-colors"
              >
                Post a Job
              </Link>
            )}
            <div className="flex gap-3">
              {user ? (
                <>
                  <Link
                    href={dashboardHref}
                    onClick={() => setOpen(false)}
                    className="flex-1 text-center text-sm font-medium text-gray-700 border border-gray-200 px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors"
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => { setOpen(false); handleLogout(); }}
                    className="flex-1 text-center text-sm font-medium text-red-600 border border-red-200 px-4 py-2.5 rounded-xl hover:bg-red-50 transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-center text-sm font-medium text-gray-700 border border-gray-200 px-4 py-2.5 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  Sign In
                </Link>
              )}
              {showGuestPostAJob && (
                <Link
                  href="/register"
                  onClick={() => setOpen(false)}
                  className="flex-1 text-center text-sm font-semibold bg-green-600 text-white px-4 py-2.5 rounded-xl hover:bg-green-700 transition-colors"
                >
                  Post a Job
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
