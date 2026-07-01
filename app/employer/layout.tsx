"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useCallback } from "react";
import { EmployerShortlistProvider } from "@/lib/hooks/useEmployerShortlist";
import { useMessagesUnreadBadge } from "@/lib/messages/useMessagesUnreadBadge";
import NotificationBell from "@/app/components/NotificationBell";
import ProfileAvatar from "@/app/components/ProfileAvatar";

interface NavBadges {
  myJobs: number;
  proposals: number;
  applications: number;
  messages: number;
  reviews: number;
  shortlist: number;
}

interface Notif {
  id: string;
  title: string;
  body: string;
  type: "info" | "success" | "warning" | "application";
  isRead: boolean;
  time: string;
}

type NavItem = {
  label: string;
  href: string;
  exact?: boolean;
  badgeKey?: keyof NavBadges;
  isAction?: boolean;
  iconD: string | string[];
};

type NavGroup = { heading: string; items: NavItem[] };

const NAV_GROUPS: NavGroup[] = [
  {
    heading: "Overview",
    items: [
      { label: "Dashboard", href: "/employer", exact: true, iconD: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" },
    ],
  },
  {
    heading: "Recruiting",
    items: [
      { label: "Post a Job", href: "/employer/post-job", isAction: true, iconD: "M12 4v16m8-8H4" },
      { label: "My Jobs", href: "/employer/jobs", badgeKey: "myJobs", iconD: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
      { label: "Proposals", href: "/employer/proposals", badgeKey: "proposals", iconD: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" },
      { label: "Applications", href: "/employer/applications", badgeKey: "applications", iconD: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" },
      { label: "Shortlist", href: "/employer/shortlist", badgeKey: "shortlist", iconD: "M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" },
    ],
  },
  {
    heading: "Finance",
    items: [
      { label: "Payments (Escrow)", href: "/employer/payments", iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" },
      { label: "Work Progress", href: "/employer/work-tracking", iconD: "M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z M15 13a3 3 0 11-6 0 3 3 0 016 0z" },
    ],
  },
  {
    heading: "Account",
    items: [
      { label: "Messages", href: "/employer/messages", badgeKey: "messages", iconD: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" },
      { label: "Reviews", href: "/employer/reviews", badgeKey: "reviews", iconD: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" },
      { label: "Settings", href: "/employer/settings", iconD: ["M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z", "M15 12a3 3 0 11-6 0 3 3 0 016 0z"] },
    ],
  },
];

function NavIcon({ d }: { d: string | string[] }) {
  const paths = Array.isArray(d) ? d : [d];
  return (
    <svg className="w-4.5 h-4.5 shrink-0" style={{ width: "18px", height: "18px" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
      {paths.map((p, i) => <path key={i} strokeLinecap="round" strokeLinejoin="round" d={p} />)}
    </svg>
  );
}

function isActive(pathname: string, href: string, exact?: boolean) {
  return exact ? pathname === href : pathname === href || pathname.startsWith(href + "/");
}

function companyInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export default function EmployerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [badges, setBadges] = useState<NavBadges>({ myJobs: 0, proposals: 0, applications: 0, messages: 0, reviews: 0, shortlist: 0 });
  const [companyName, setCompanyName] = useState("");
  const [companyPlan, setCompanyPlan] = useState("Business Plan");
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [avatarClass, setAvatarClass] = useState("bg-gradient-to-br from-blue-500 to-indigo-600");
  const initials = companyInitials(companyName || "Company");

  const setMessagesBadge = useCallback((count: number) => {
    setBadges((prev) => ({ ...prev, messages: count }));
  }, []);
  useMessagesUnreadBadge("employer", setMessagesBadge);

  async function handleLogout() {
    await fetch("/api/v1/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  useEffect(() => {
    fetch("/api/employer/dashboard", { credentials: "include" })
      .then((r) => r.json())
      .then((d) => { if (d.navBadges) setBadges(d.navBadges); })
      .catch(() => {});

    async function loadCompany() {
      let loadedAvatar: string | null = null;

      try {
        const meRes = await fetch("/api/v1/auth/me", { credentials: "include", cache: "no-store" });
        if (meRes.ok) {
          const me = await meRes.json();
          if (me.user?.fullName) setCompanyName(me.user.fullName);
          if (me.user?.avatarUrl) loadedAvatar = me.user.avatarUrl;
          if (me.user?.avatarClass) setAvatarClass(me.user.avatarClass);
        }
      } catch { /* try settings next */ }

      try {
        const settingsRes = await fetch("/api/employer/settings", { credentials: "include", cache: "no-store" });
        if (settingsRes.ok) {
          const d = await settingsRes.json();
          if (d.company?.name) setCompanyName(d.company.name);
          if (d.billing?.planName) setCompanyPlan(d.billing.planName);
          if (!loadedAvatar && d.company?.logoUrl) loadedAvatar = d.company.logoUrl;
        }
      } catch { /* try profile next */ }

      if (!loadedAvatar) {
        try {
          const profileRes = await fetch("/api/employer/profile", { credentials: "include", cache: "no-store" });
          if (profileRes.ok) {
            const d = await profileRes.json();
            const name = d.company?.name ?? d.data?.name;
            if (name) setCompanyName(String(name));
            loadedAvatar = d.data?.avatarUrl ?? d.data?.logoUrl ?? d.company?.logoUrl ?? null;
          }
        } catch { /* ignore */ }
      }

      setAvatarUrl(loadedAvatar);
    }

    loadCompany();
  }, [pathname]);

  return (
    <EmployerShortlistProvider>
    <div className="flex h-screen overflow-hidden bg-slate-50 font-sans">
      {open && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setOpen(false)} />}

      <aside className={`fixed inset-y-0 left-0 z-50 w-64 h-screen bg-slate-900 flex flex-col transition-transform duration-300 lg:relative lg:translate-x-0 lg:shrink-0 lg:z-auto ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}>
        <div className="h-16 flex items-center px-5 border-b border-slate-800 shrink-0">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-green-500 flex items-center justify-center shrink-0">
              <span className="text-white font-extrabold text-sm">W</span>
            </div>
            <div>
              <span className="text-base font-extrabold text-white">Wink<span className="text-green-400">GetJob</span></span>
              <span className="block text-[10px] text-slate-500 font-medium leading-none -mt-0.5 tracking-wide uppercase">Employer Portal</span>
            </div>
          </Link>
        </div>

        <nav className="flex-1 px-3 py-4 overflow-y-auto min-h-0 space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.heading}>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-1.5">{group.heading}</p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isActive(pathname, item.href, item.exact);
                  const badgeCount = item.badgeKey ? badges[item.badgeKey] : undefined;

                  if (item.isAction) {
                    return (
                      <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${active ? "bg-green-500 text-white" : "bg-green-500/10 text-green-400 hover:bg-green-500 hover:text-white border border-green-500/30"}`}>
                        <NavIcon d={item.iconD} />
                        {item.label}
                      </Link>
                    );
                  }

                  return (
                    <Link key={item.href} href={item.href} onClick={() => setOpen(false)}
                      className={`relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${active ? "bg-slate-800 text-white" : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"}`}>
                      {active && <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-green-500 rounded-full" />}
                      <span className={active ? "text-green-400" : "text-slate-500 group-hover:text-slate-300 transition-colors"}>
                        <NavIcon d={item.iconD} />
                      </span>
                      <span className="flex-1">{item.label}</span>
                      {badgeCount !== undefined && badgeCount > 0 && (
                        <span className={`text-xs font-bold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center ${
                          item.badgeKey === "messages"
                            ? "bg-green-500 text-white"
                            : active ? "bg-green-500 text-white" : "bg-slate-700 text-slate-300"
                        }`}>
                          {badgeCount}
                        </span>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="px-3 pb-4 pt-3 border-t border-slate-800 shrink-0">
          <Link href="/employer/profile" onClick={() => setOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${pathname === "/employer/profile" ? "bg-slate-800" : "hover:bg-slate-800/60"}`}>
            <ProfileAvatar
              avatarUrl={avatarUrl}
              initials={initials}
              avatarColor={avatarClass}
              className="w-9 h-9 rounded-xl shrink-0"
              textClassName="text-sm font-bold"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-200 truncate">{companyName}</p>
              <p className="text-xs text-slate-500 truncate">{companyPlan}</p>
            </div>
            <svg className="w-4 h-4 text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0 min-h-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 shrink-0 z-30">
          <div className="flex items-center gap-4">
            <button onClick={() => setOpen(true)} className="lg:hidden p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div className="hidden sm:flex items-center gap-1.5 text-sm text-slate-400">
              <span className="text-slate-600 font-medium">Employer</span>
              {pathname !== "/employer" && (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  <span className="capitalize text-slate-800 font-semibold">{pathname.split("/").pop()?.replace(/-/g, " ")}</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link href="/employer/post-job" className="hidden sm:flex items-center gap-1.5 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold px-4 py-2 rounded-lg transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" /></svg>
              Post a Job
            </Link>
            <NotificationBell portal="employer" />
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
            <Link
              href="/employer/profile"
              className="flex items-center gap-2.5 pl-1 pr-2 py-1 rounded-lg hover:bg-slate-50 transition-colors min-w-0"
              title={companyName || "Company profile"}
            >
              <ProfileAvatar
                avatarUrl={avatarUrl}
                initials={initials}
                avatarColor={avatarClass}
                className="w-9 h-9 rounded-xl shadow-sm shrink-0"
                textClassName="text-sm font-bold"
              />
              <div className="hidden sm:block min-w-0 text-left max-w-[160px] lg:max-w-[220px]">
                <p className="text-sm font-semibold text-slate-800 truncate leading-tight">
                  {companyName || "Your Company"}
                </p>
                <p className="text-xs text-slate-400 truncate leading-tight">{companyPlan}</p>
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 lg:p-8">{children}</main>

        <footer className="border-t border-gray-100 bg-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 shrink-0">
          <p className="text-xs text-gray-400">© 2026 WinkGetJob Technologies Pvt. Ltd.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="text-xs text-gray-400 hover:text-slate-700 transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-xs text-gray-400 hover:text-slate-700 transition-colors">Terms of Service</Link>
            <Link href="/support" className="text-xs text-gray-400 hover:text-slate-700 transition-colors">Support</Link>
          </div>
        </footer>
      </div>
    </div>
    </EmployerShortlistProvider>
  );
}
