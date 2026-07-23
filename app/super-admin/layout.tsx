"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";

interface AdminProfile {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
}

type NavItem = {
  label: string;
  href: string;
  exact?: boolean;
  badge?: number;
  danger?: boolean;
  iconD: string | string[];
};

type NavGroup = { heading: string; items: NavItem[] };

const NAV_GROUPS: NavGroup[] = [
  {
    heading: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/super-admin",
        exact: true,
        iconD: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
      },
    ],
  },
  {
    heading: "User Management",
    items: [
      {
        label: "Admin Accounts",
        href: "/super-admin/admins",
        iconD: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      },
      {
        label: "All Users",
        href: "/super-admin/users",
        iconD: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
      },
    ],
  },
  {
    heading: "Platform",
    items: [
      {
        label: "Trusted Companies",
        href: "/super-admin/companies",
        iconD: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2M5 21H3m8-16h.01M11 9h.01M11 13h.01M11 17h.01M15 5h.01M15 9h.01M15 13h.01M15 17h.01M7 5h.01M7 9h.01M7 13h.01M7 17h.01",
      },
      {
        label: "Browse Categories",
        href: "/super-admin/categories",
        iconD: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10",
      },
      {
        label: "Team Members",
        href: "/super-admin/team",
        iconD: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
      },
      {
        label: "Testimonials",
        href: "/super-admin/testimonials",
        iconD: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.368 2.446a1 1 0 00-.364 1.118l1.287 3.959c.299.921-.755 1.688-1.539 1.118l-3.368-2.446a1 1 0 00-1.176 0l-3.368 2.446c-.783.57-1.838-.197-1.539-1.118l1.287-3.959a1 1 0 00-.364-1.118L2.063 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.958z",
      },
      {
        label: "About Page Stats",
        href: "/super-admin/about-stats",
        iconD: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
      },
      {
        label: "FAQs",
        href: "/super-admin/faqs",
        iconD: "M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      },
      {
        label: "Blog Posts",
        href: "/super-admin/blog",
        iconD: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z",
      },
      {
        label: "System Settings",
        href: "/super-admin/settings",
        iconD: [
          "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
          "M15 12a3 3 0 11-6 0 3 3 0 016 0z",
        ],
      },
    ],
  },
  {
    heading: "Support",
    items: [
      {
        label: "Contact Messages",
        href: "/super-admin/contact-messages",
        iconD: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
      },
    ],
  },
  {
    heading: "Finance & Compliance",
    items: [
      {
        label: "Disputes",
        href: "/super-admin/disputes",
        danger: true,
        iconD: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
      },
      {
        label: "Payment Control",
        href: "/super-admin/payments",
        iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
      },
    ],
  },
  {
    heading: "Logs",
    items: [
      {
        label: "Audit Logs",
        href: "/super-admin/audit-logs",
        iconD: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
      },
    ],
  },
];

function NavIcon({ d }: { d: string | string[] }) {
  const paths = Array.isArray(d) ? d : [d];
  return (
    <svg style={{ width: "18px", height: "18px" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} className="shrink-0">
      {paths.map((p, i) => (
        <path key={i} strokeLinecap="round" strokeLinejoin="round" d={p} />
      ))}
    </svg>
  );
}

function isActive(pathname: string, href: string, exact?: boolean) {
  return exact ? pathname === href : pathname === href || pathname.startsWith(href + "/");
}

export default function SuperAdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [admin, setAdmin] = useState<AdminProfile | null>(null);
  const [navBadges, setNavBadges] = useState({ adminCount: 0, openDisputeCount: 0 });

  useEffect(() => {
    if (pathname === "/super-admin/login") return;
    fetch("/api/auth/super-admin/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => { if (data) setAdmin(data); })
      .catch(() => {});
    fetch("/api/super-admin/nav-badges")
      .then((r) => r.ok ? r.json() : null)
      .then((data) => { if (data) setNavBadges(data); })
      .catch(() => {});
  }, [pathname]);

  // Login page renders without the sidebar shell
  if (pathname === "/super-admin/login") {
    return <>{children}</>;
  }

  async function handleLogout() {
    await fetch("/api/auth/super-admin/logout", { method: "POST" });
    router.push("/super-admin/login");
    router.refresh();
  }

  const initials = admin?.name
    ? admin.name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase()
    : "SA";
  const displayName = admin?.name ?? "Super Admin";
  const displayRole = admin?.role ?? "Loading…";
  const displayEmail = admin?.email ?? "";

  const pageLabel = pathname === "/super-admin"
    ? "Dashboard"
    : pathname.split("/").pop()?.replace(/-/g, " ") ?? "";

  return (
    <div className="flex min-h-screen bg-slate-100 font-sans">
      {open && (
        <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setOpen(false)} />
      )}

      {/* ── Sidebar ── */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ background: "#0f0c29", backgroundImage: "linear-gradient(180deg, #1a1040 0%, #0f0c29 100%)" }}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-5 border-b border-white/5 shrink-0">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}>
              <span className="text-white font-extrabold text-sm">S</span>
            </div>
            <div>
              <span className="text-base font-extrabold text-white">
                Wink<span className="text-violet-400">GetJob</span>
              </span>
              <span className="block text-[10px] text-violet-600 font-bold leading-none -mt-0.5 tracking-widest uppercase">
                Super Admin
              </span>
            </div>
          </Link>
        </div>

        {/* Critical alert banner */}
        <div className="mx-3 mt-3 px-3 py-2 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-2 shrink-0">
          <svg style={{ width: "14px", height: "14px", color: "#f87171", flexShrink: 0 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
          </svg>
          <span className="text-xs font-semibold text-red-400">Privileged Access — Log off when done</span>
        </div>

        {/* Nav groups */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.heading}>
              <p className="text-[10px] font-bold uppercase tracking-widest px-3 mb-1.5" style={{ color: "#5b4f8a" }}>
                {group.heading}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isActive(pathname, item.href, item.exact);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                        active
                          ? "bg-violet-600/20 text-white"
                          : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                      }`}
                    >
                      {active && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full" style={{ background: item.danger ? "#ef4444" : "#7c3aed" }} />
                      )}
                      <span className={
                        active
                          ? item.danger ? "text-red-400" : "text-violet-400"
                          : item.danger
                            ? "text-red-500/70 group-hover:text-red-400"
                            : "text-slate-600 group-hover:text-slate-300 transition-colors"
                      }>
                        <NavIcon d={item.iconD} />
                      </span>
                      <span className="flex-1">{item.label}</span>
                      {(item.href === "/super-admin/admins" || item.href === "/super-admin/disputes") && (() => {
                        const count = item.href === "/super-admin/admins" ? navBadges.adminCount : navBadges.openDisputeCount;
                        return count > 0 ? (
                          <span className={`text-xs font-bold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center ${
                            active
                              ? item.danger ? "bg-red-500 text-white" : "bg-violet-600 text-white"
                              : item.danger ? "bg-red-500/20 text-red-400" : "bg-white/10 text-slate-300"
                          }`}>
                            {count}
                          </span>
                        ) : null;
                      })()}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Admin profile tile + logout */}
        <div className="px-3 pb-4 pt-3 border-t border-white/5 shrink-0 space-y-2">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0" style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}>
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-200 truncate">{displayName}</p>
              <p className="text-xs truncate" style={{ color: "#7c3aed" }}>{displayEmail || displayRole}</p>
            </div>
            <span className="w-2 h-2 bg-green-400 rounded-full shrink-0 ring-2 ring-green-400/20" />
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-400 hover:bg-red-500/10 border border-red-500/20 hover:border-red-500/40 transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Log off session
          </button>
        </div>
      </aside>

      {/* ── Main Area ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="hidden sm:flex items-center gap-1.5 text-sm text-slate-400">
              <span className="font-semibold text-violet-600">Super Admin</span>
              {pathname !== "/super-admin" && (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <span className="text-slate-800 font-semibold capitalize">{pageLabel}</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Global search */}
            <button className="hidden sm:flex items-center gap-2 text-sm text-slate-400 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-colors">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <span>Search platform...</span>
            </button>
            {/* Notifications */}
            <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
            </button>
            {/* Avatar */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-sm cursor-default"
              style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
              title={displayName}
            >
              {initials}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>

        <footer className="border-t border-gray-100 bg-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-400">© 2026 WinkGetJob Technologies Pvt. Ltd. — Super Admin Console</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="text-xs text-gray-400 hover:text-violet-600 transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-xs text-gray-400 hover:text-violet-600 transition-colors">Terms of Service</Link>
            <Link href="/support" className="text-xs text-gray-400 hover:text-violet-600 transition-colors">Support</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
