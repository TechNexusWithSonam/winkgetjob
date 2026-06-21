"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { EmployerShortlistProvider } from "@/lib/hooks/useEmployerShortlist";

interface NavBadges {
  myJobs: number;
  proposals: number;
  applications: number;
  messages: number;
  reviews: number;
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
      { label: "Shortlist", href: "/employer/shortlist", iconD: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" },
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

function getInitials(name: string) {
  return name.trim().split(/\s+/).map((w) => w[0]).slice(0, 2).join("").toUpperCase() || "??";
}

const NOTIF_ICON: Record<string, string> = {
  application: "bg-blue-100 text-blue-600",
  success: "bg-green-100 text-green-600",
  warning: "bg-amber-100 text-amber-600",
  info: "bg-slate-100 text-slate-600",
};

export default function EmployerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const notifRef = useRef<HTMLDivElement>(null);

  const [open, setOpen] = useState(false);
  const [badges, setBadges] = useState<NavBadges>({ myJobs: 0, proposals: 0, applications: 0, messages: 0, reviews: 0 });
  const [companyName, setCompanyName] = useState("TechVision Pvt Ltd");
  const [companyPlan, setCompanyPlan] = useState("Business Plan");
  const [companyLogoUrl, setCompanyLogoUrl] = useState("");

  const [notifs, setNotifs] = useState<Notif[]>([]);
  const [showNotifs, setShowNotifs] = useState(false);

  const unreadCount = notifs.filter((n) => !n.isRead).length;
  const companyInitials = getInitials(companyName);

  async function handleLogout() {
    await fetch("/api/v1/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  function markRead(id: string) {
    setNotifs((prev) => prev.map((n) => n.id === id ? { ...n, isRead: true } : n));
    fetch(`/api/employer/notifications/${id}/read`, { method: "PATCH" }).catch(() => {});
  }

  function markAllRead() {
    setNotifs((prev) => prev.map((n) => ({ ...n, isRead: true })));
    fetch("/api/employer/notifications", { method: "PATCH" }).catch(() => {});
  }

  useEffect(() => {
    fetch("/api/employer/dashboard")
      .then((r) => r.json())
      .then((d) => { if (d.navBadges) setBadges(d.navBadges); })
      .catch(() => {});

    fetch("/api/employer/settings")
      .then((r) => r.json())
      .then((d) => {
        const raw = d.data ?? d;
        if (raw.company?.name) setCompanyName(raw.company.name);
        if (raw.company?.logoUrl) setCompanyLogoUrl(raw.company.logoUrl);
        if (raw.billing?.planName) setCompanyPlan(raw.billing.planName);
      })
      .catch(() => {});

    fetch("/api/employer/notifications")
      .then((r) => r.json())
      .then((d) => {
        const list = d.data ?? d.notifications ?? [];
        setNotifs(list);
      })
      .catch(() => {});
  }, []);

  // Close notification panel on outside click
  useEffect(() => {
    function handler(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifs(false);
      }
    }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <EmployerShortlistProvider>
    <div className="flex min-h-screen bg-slate-50 font-sans">
      {open && <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setOpen(false)} />}

      <aside className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-900 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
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

        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-5">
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
                        <span className={`text-xs font-bold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center ${active ? "bg-green-500 text-white" : "bg-slate-700 text-slate-300"}`}>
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
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shrink-0 overflow-hidden">
              {companyLogoUrl ? <img src={companyLogoUrl} alt={companyName} className="w-full h-full object-cover" /> : companyInitials}
            </div>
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

      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30 shrink-0">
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

            {/* Notification Bell */}
            <div className="relative" ref={notifRef}>
              <button
                onClick={() => setShowNotifs((v) => !v)}
                className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 min-w-[18px] h-[18px] px-0.5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center ring-2 ring-white">
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </button>

              {showNotifs && (
                <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-100 z-50 overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-slate-900 text-sm">Notifications</h3>
                      {unreadCount > 0 && <span className="text-[10px] font-bold bg-red-500 text-white px-1.5 py-0.5 rounded-full">{unreadCount} new</span>}
                    </div>
                    {unreadCount > 0 && (
                      <button onClick={markAllRead} className="text-xs font-semibold text-green-600 hover:text-green-700 transition-colors">Mark all read</button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto divide-y divide-slate-50">
                    {notifs.length === 0 ? (
                      <p className="text-sm text-slate-400 text-center py-8">No notifications</p>
                    ) : notifs.map((n) => (
                      <div
                        key={n.id}
                        onClick={() => markRead(n.id)}
                        className={`flex items-start gap-3 px-4 py-3.5 cursor-pointer transition-colors hover:bg-slate-50 ${!n.isRead ? "bg-blue-50/40" : ""}`}
                      >
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-sm font-bold ${NOTIF_ICON[n.type] ?? NOTIF_ICON.info}`}>
                          {n.type === "application" ? "A" : n.type === "success" ? "✓" : n.type === "warning" ? "!" : "i"}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className={`text-sm font-semibold leading-snug ${n.isRead ? "text-slate-600" : "text-slate-900"}`}>{n.title}</p>
                          <p className="text-xs text-slate-400 mt-0.5 leading-snug">{n.body}</p>
                          <p className="text-[10px] text-slate-300 mt-1">{n.time}</p>
                        </div>
                        {!n.isRead && <div className="w-2 h-2 bg-blue-500 rounded-full mt-1.5 shrink-0" />}
                      </div>
                    ))}
                  </div>
                  <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/50">
                    <button onClick={() => setShowNotifs(false)} className="text-xs font-semibold text-slate-500 hover:text-slate-700 w-full text-center transition-colors">
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>

            {/* Profile Avatar */}
            <Link href="/employer/profile" title={companyName}>
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm shadow-sm overflow-hidden cursor-pointer hover:ring-2 hover:ring-green-400 transition-all">
                {companyLogoUrl
                  ? <img src={companyLogoUrl} alt={companyName} className="w-full h-full object-cover" />
                  : <span>{companyInitials}</span>
                }
              </div>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">{children}</main>

        <footer className="border-t border-gray-100 bg-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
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
