"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { useMessagesUnreadBadge } from "@/lib/messages/useMessagesUnreadBadge";
import NotificationBell from "@/app/components/NotificationBell";
import WorkTrackingBar from "@/app/components/WorkTrackingBar";
import ProfileAvatar from "@/app/components/ProfileAvatar";
import { resolveMediaUrl } from "@/lib/mediaUrl";

interface NavBadges { myJobs: number; applications: number; proposals: number; reviews: number; workTracking: number; messages: number; }

interface NavItem {
  label: string;
  href: string;
  exact?: boolean;
  badgeKey?: keyof NavBadges;
  iconD: string | string[];
}

const NAVIGATION: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", exact: true, iconD: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
  { label: "My Jobs", href: "/dashboard/jobs", badgeKey: "myJobs", iconD: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { label: "Applications", href: "/dashboard/applications", badgeKey: "applications", iconD: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" },
  { label: "Saved Jobs", href: "/dashboard/saved-jobs", iconD: "M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" },
  { label: "Proposals", href: "/dashboard/proposals", badgeKey: "proposals", iconD: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
  { label: "Earnings", href: "/dashboard/earnings", iconD: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label: "Wallet", href: "/dashboard/wallet", iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
  { label: "Reviews", href: "/dashboard/reviews", badgeKey: "reviews", iconD: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" },
  { label: "Work Tracking", href: "/dashboard/work-tracking", badgeKey: "workTracking", iconD: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
  { label: "Messages", href: "/dashboard/messages", badgeKey: "messages", iconD: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
  { label: "Settings", href: "/dashboard/settings", iconD: ["M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z", "M15 12a3 3 0 11-6 0 3 3 0 016 0z"] },
];

function NavIcon({ d }: { d: string | string[] }) {
  const paths = Array.isArray(d) ? d : [d];
  return (
    <svg className="w-5 h-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      {paths.map((p, i) => <path key={i} strokeLinecap="round" strokeLinejoin="round" d={p} />)}
    </svg>
  );
}

function isActive(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(href + "/");
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  async function handleLogout() {
    await fetch("/api/v1/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }
  const [badges, setBadges] = useState<NavBadges>({ myJobs: 0, applications: 0, proposals: 0, reviews: 0, workTracking: 0, messages: 0 });
  const [userName, setUserName] = useState("Rahul Sharma");
  const [userTitle, setUserTitle] = useState("React Developer");
  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [avatarClass, setAvatarClass] = useState("bg-gradient-to-br from-green-500 to-emerald-600");

  function lsGetPhoto() {
    try { return localStorage.getItem("wgj_photoUrl") ?? ""; } catch { return ""; }
  }

  const setMessagesBadge = useCallback((count: number) => {
    setBadges((prev) => ({ ...prev, messages: count }));
  }, []);
  useMessagesUnreadBadge("seeker", setMessagesBadge);

  useEffect(() => {
    fetch("/api/user/dashboard")
      .then((r) => r.json())
      .then((d) => { if (d.navBadges) setBadges(d.navBadges); })
      .catch(() => {});

    fetch("/api/v1/auth/me", { credentials: "include", cache: "no-store" })
      .then((r) => r.ok ? r.json() : null)
      .then(async (d) => {
        if (d?.user?.fullName) setUserName(d.user.fullName);
        if (d?.user?.avatarUrl) {
          setUserPhoto(d.user.avatarUrl);
          if (d.user.avatarClass) setAvatarClass(d.user.avatarClass);
        }
        try {
          const settingsRes = await fetch("/api/user/settings");
          if (settingsRes.ok) {
            const s = await settingsRes.json();
            if (s.profile?.fullName) setUserName(s.profile.fullName);
            if (s.profile?.title) setUserTitle(s.profile.title);
            if (!d?.user?.avatarUrl) {
              const photo = s.profile?.photoUrl || lsGetPhoto();
              setUserPhoto(photo ? resolveMediaUrl(photo) : null);
            }
          }
        } catch {
          if (!d?.user?.avatarUrl) {
            const photo = lsGetPhoto();
            setUserPhoto(photo ? resolveMediaUrl(photo) : null);
          }
        }
      })
      .catch(() => {
        const photo = lsGetPhoto();
        setUserPhoto(photo ? resolveMediaUrl(photo) : null);
      });
  }, [pathname]);

  const initials = userName.split(" ").map((w: string) => w[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div id="work-tracking-capture-root" className="flex h-screen overflow-hidden bg-gray-50 font-sans">
      {sidebarOpen && <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <aside className={`fixed inset-y-0 left-0 z-50 w-64 h-screen bg-white flex flex-col border-r border-gray-100 transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 lg:shrink-0 lg:z-auto shadow-xl lg:shadow-none ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="h-16 flex items-center px-5 border-b border-gray-100 shrink-0">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-green-600 flex items-center justify-center shrink-0">
              <span className="text-white font-extrabold text-sm">W</span>
            </div>
            <div>
              <span className="text-base font-extrabold text-gray-900">Wink<span className="text-green-600">GetJob</span></span>
              <span className="block text-[10px] text-gray-400 font-medium leading-none -mt-0.5 tracking-wide uppercase">Job Seeker Portal</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-5 space-y-0.5 overflow-y-auto min-h-0">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-wider px-3 mb-3">Main Menu</p>
          {NAVIGATION.map((item) => {
            const active = isActive(pathname, item.href, item.exact);
            const badge = item.badgeKey ? badges[item.badgeKey] : undefined;
            return (
              <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)}
                className={`relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${active ? "bg-green-50 text-green-700" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"}`}>
                {active && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-green-600 rounded-full" />}
                <span className={active ? "text-green-600" : "text-gray-400 group-hover:text-gray-600 transition-colors"}>
                  <NavIcon d={item.iconD} />
                </span>
                <span className="flex-1">{item.label}</span>
                {badge !== undefined && badge > 0 && (
                  <span className={`text-xs font-bold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center ${
                    item.badgeKey === "messages"
                      ? "bg-green-500 text-white"
                      : active ? "bg-green-600 text-white" : "bg-gray-100 text-gray-500"
                  }`}>
                    {badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="mt-4 pt-4 border-t border-gray-100">
            <Link href="/dashboard/profile" onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${pathname === "/dashboard/profile" ? "bg-green-50" : "hover:bg-gray-50"}`}>
              <ProfileAvatar
                avatarUrl={userPhoto}
                initials={initials}
                avatarColor={avatarClass}
                className="w-9 h-9 rounded-full shadow-sm shrink-0"
                textClassName="text-sm font-bold"
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">{userName}</p>
                <p className="text-xs text-gray-400 truncate">{userTitle.split(" ").slice(0, 3).join(" ")}</p>
              </div>
              <svg className="w-4 h-4 text-gray-300 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </nav>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 sm:px-6 shrink-0 z-30">
          <div className="flex items-center gap-4 min-w-0">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors shrink-0">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="hidden sm:flex items-center gap-1.5 text-sm text-gray-400 min-w-0 overflow-hidden">
              <span className="text-gray-600 font-medium shrink-0">Job Seeker</span>
              {pathname !== "/dashboard" && (
                <>
                  <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span className="capitalize text-gray-800 font-semibold truncate">{pathname.split("/").pop()?.replace(/-/g, " ")}</span>
                </>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <WorkTrackingBar variant="dashboard" />
            <button className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
            <NotificationBell portal="seeker" />
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
            <Link
              href="/dashboard/profile"
              className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-lg hover:bg-gray-50 transition-colors min-w-0"
              title={userName || "Your profile"}
            >
              <ProfileAvatar
                avatarUrl={userPhoto}
                initials={initials}
                avatarColor={avatarClass}
                className="w-9 h-9 rounded-xl shadow-sm shrink-0"
                textClassName="text-sm font-bold"
              />
              <div className="hidden sm:block min-w-0 text-left max-w-[160px] lg:max-w-[220px]">
                <p className="text-sm font-semibold text-gray-800 truncate leading-tight">
                  {userName || "Your Profile"}
                </p>
                <p className="text-xs text-gray-400 truncate leading-tight">
                  {userTitle || "Job Seeker"}
                </p>
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 lg:p-8">{children}</main>

        <footer className="border-t border-gray-100 bg-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 shrink-0">
          <p className="text-xs text-gray-400">© 2026 WinkGetJob Technologies Pvt. Ltd.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="text-xs text-gray-400 hover:text-green-600 transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-xs text-gray-400 hover:text-green-600 transition-colors">Terms of Service</Link>
            <Link href="/support" className="text-xs text-gray-400 hover:text-green-600 transition-colors">Support</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
