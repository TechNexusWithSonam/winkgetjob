"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { AdminRoleProvider, useAdminRole, ROLE_PERMISSIONS, type AdminRole } from "./admin-context";

type NavItem = {
  label: string;
  href: string;
  exact?: boolean;
  badge?: number;
  permission: string; // required permission key
  iconD: string | string[];
};

type NavGroup = { heading: string; items: NavItem[] };

const NAV_GROUPS: NavGroup[] = [
  {
    heading: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/admin",
        exact: true,
        permission: "monitoring",
        iconD: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
      },
    ],
  },
  {
    heading: "Operations",
    items: [
      {
        label: "Monitoring",
        href: "/admin/monitoring",
        permission: "monitoring",
        iconD: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
      },
      {
        label: "Users",
        href: "/admin/users",
        permission: "users.view",
        iconD: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
      },
      {
        label: "Disputes",
        href: "/admin/disputes",
        permission: "disputes.view",
        iconD: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
      },
    ],
  },
  {
    heading: "Finance",
    items: [
      {
        label: "Payment Verification",
        href: "/admin/payments",
        permission: "payments.view",
        iconD: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
      },
    ],
  },
  {
    heading: "Reporting",
    items: [
      {
        label: "Reports & Logs",
        href: "/admin/reports",
        permission: "reports.view",
        iconD: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
      },
    ],
  },
];

function NavIcon({ d }: { d: string | string[] }) {
  const paths = Array.isArray(d) ? d : [d];
  return (
    <svg style={{ width: "18px", height: "18px" }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7} className="shrink-0">
      {paths.map((p, i) => <path key={i} strokeLinecap="round" strokeLinejoin="round" d={p} />)}
    </svg>
  );
}

function isActive(pathname: string, href: string, exact?: boolean) {
  return exact ? pathname === href : pathname === href || pathname.startsWith(href + "/");
}

const roleAccentColor: Record<AdminRole, string> = {
  Admin: "text-sky-400",
  Moderator: "text-amber-400",
  Finance: "text-emerald-400",
};

const roleActiveBg: Record<AdminRole, string> = {
  Admin: "bg-sky-600/20",
  Moderator: "bg-amber-600/20",
  Finance: "bg-emerald-600/20",
};

const roleActiveBar: Record<AdminRole, string> = {
  Admin: "bg-sky-500",
  Moderator: "bg-amber-500",
  Finance: "bg-emerald-500",
};

const roleBadgeBg: Record<AdminRole, string> = {
  Admin: "bg-sky-600 text-white",
  Moderator: "bg-amber-600 text-white",
  Finance: "bg-emerald-600 text-white",
};

const roleAvatarGrad: Record<AdminRole, string> = {
  Admin: "from-sky-500 to-blue-600",
  Moderator: "from-amber-500 to-orange-500",
  Finance: "from-emerald-500 to-teal-600",
};

function AdminLayoutInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { role, profile, can, setRole } = useAdminRole();
  const [open, setOpen] = useState(false);
  const [showRolePicker, setShowRolePicker] = useState(false);
  const [disputeBadge, setDisputeBadge] = useState<number | null>(null);

  async function handleLogout() {
    await fetch("/api/auth/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  useEffect(() => {
    if (pathname === "/admin/login") return;
    fetch("/api/admin/disputes")
      .then((r) => r.json())
      .then((d) => {
        const counts = d.counts ?? {};
        const active = (counts["Open"] ?? 0) + (counts["Under Review"] ?? 0);
        setDisputeBadge(active > 0 ? active : null);
      })
      .catch(() => {});
  }, [pathname]);

  // Login page renders without the sidebar shell (after all hooks)
  if (pathname === "/admin/login") return <>{children}</>;

  const pageLabel = pathname === "/admin" ? "Dashboard" : pathname.split("/").pop()?.replace(/-/g, " ") ?? "";
  const accessCount = NAV_GROUPS.flatMap((g) => g.items).filter((i) => can(i.permission)).length;
  const totalCount = NAV_GROUPS.flatMap((g) => g.items).length;

  return (
    <div className="flex min-h-screen bg-slate-100 font-sans">
      {open && <div className="fixed inset-0 bg-black/60 z-40 lg:hidden" onClick={() => setOpen(false)} />}

      {/* ── Sidebar ── */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-slate-800 flex flex-col transition-transform duration-300 lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-5 border-b border-white/5 shrink-0">
          <Link href="/" className="flex items-center gap-2.5">
            <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${roleAvatarGrad[role]} flex items-center justify-center shrink-0`}>
              <span className="text-white font-extrabold text-sm">A</span>
            </div>
            <div>
              <span className="text-base font-extrabold text-white">
                Wink<span className={roleAccentColor[role]}>GetJob</span>
              </span>
              <span className="block text-[10px] text-slate-500 font-bold leading-none -mt-0.5 tracking-widest uppercase">
                Admin Console
              </span>
            </div>
          </Link>
        </div>

        {/* Access scope indicator */}
        <div className="mx-3 mt-3 px-3 py-2.5 rounded-xl bg-white/5 border border-white/5 shrink-0">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Access Scope</span>
            <span className="text-[10px] font-bold text-slate-400">{accessCount}/{totalCount} modules</span>
          </div>
          <div className="h-1 bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${roleActiveBar[role]}`}
              style={{ width: `${(accessCount / totalCount) * 100}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-1.5">
            Role: <span className={`font-bold ${roleAccentColor[role]}`}>{role}</span>
          </p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 overflow-y-auto space-y-5">
          {NAV_GROUPS.map((group) => (
            <div key={group.heading}>
              <p className="text-[10px] font-bold uppercase tracking-widest px-3 mb-1.5 text-slate-600">
                {group.heading}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const active = isActive(pathname, item.href, item.exact);
                  const permitted = can(item.permission);

                  if (!permitted) {
                    return (
                      <div
                        key={item.href}
                        className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl cursor-not-allowed opacity-40"
                        title={`Requires ${item.permission} — not granted to ${role} role`}
                      >
                        <span className="text-slate-600"><NavIcon d={item.iconD} /></span>
                        <span className="flex-1 text-sm text-slate-500">{item.label}</span>
                        <svg style={{ width: "14px", height: "14px" }} className="text-slate-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`relative flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                        active ? `${roleActiveBg[role]} text-white` : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                      }`}
                    >
                      {active && <span className={`absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-full ${roleActiveBar[role]}`} />}
                      <span className={active ? roleAccentColor[role] : "text-slate-600 group-hover:text-slate-300 transition-colors"}>
                        <NavIcon d={item.iconD} />
                      </span>
                      <span className="flex-1">{item.label}</span>
                      {(() => {
                        const badge = item.href === "/admin/disputes" ? disputeBadge : item.badge;
                        return badge != null ? (
                          <span className={`text-xs font-bold min-w-[20px] h-5 px-1 rounded-full flex items-center justify-center ${
                            active ? roleBadgeBg[role] : "bg-white/10 text-slate-300"
                          }`}>
                            {badge}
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

        {/* Admin profile tile */}
        <div className="px-3 pb-4 pt-3 border-t border-white/5 shrink-0">
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/5">
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${roleAvatarGrad[role]} flex items-center justify-center text-white font-bold text-sm shrink-0`}>
              {profile.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-200 truncate">{profile.name}</p>
              <p className={`text-xs truncate ${roleAccentColor[role]}`}>{role}</p>
            </div>
            <span className="w-2 h-2 bg-green-400 rounded-full shrink-0 ring-2 ring-green-400/20" />
          </div>
        </div>
      </aside>

      {/* ── Main Area ── */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-4">
            <button onClick={() => setOpen(true)} className="lg:hidden p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
            </button>
            <div className="hidden sm:flex items-center gap-1.5 text-sm text-slate-400">
              <span className="font-semibold text-slate-600">Admin</span>
              {pathname !== "/admin" && (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                  <span className="text-slate-800 font-semibold capitalize">{pageLabel}</span>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Role switcher — demo only */}
            <div className="relative">
              <button
                onClick={() => setShowRolePicker((p) => !p)}
                className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors border border-slate-200"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${
                  role === "Admin" ? "bg-sky-500" : role === "Moderator" ? "bg-amber-500" : "bg-emerald-500"
                }`} />
                Demo: {role}
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" /></svg>
              </button>
              {showRolePicker && (
                <div className="absolute right-0 top-full mt-1 w-48 bg-white border border-slate-200 rounded-xl shadow-lg z-50 py-1 overflow-hidden">
                  <p className="px-3 py-1.5 text-[10px] font-bold text-slate-400 uppercase tracking-wider">Switch demo role</p>
                  {(["Admin", "Moderator", "Finance"] as AdminRole[]).map((r) => (
                    <button
                      key={r}
                      onClick={() => { setRole(r); setShowRolePicker(false); }}
                      className={`w-full text-left px-3 py-2 text-sm font-medium transition-colors flex items-center gap-2 ${
                        role === r ? "bg-slate-50 text-slate-800" : "text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full shrink-0 ${r === "Admin" ? "bg-sky-500" : r === "Moderator" ? "bg-amber-500" : "bg-emerald-500"}`} />
                      {r}
                      {role === r && <svg className="w-3.5 h-3.5 ml-auto text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button className="relative p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
            </button>
            <button
              onClick={handleLogout}
              title="Logout"
              className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
            <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${roleAvatarGrad[role]} flex items-center justify-center text-white font-bold text-sm shadow-sm`}>
              {profile.initials}
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>

        <footer className="border-t border-gray-100 bg-white px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-400">© 2026 WinkGetJob Technologies Pvt. Ltd. — Admin Console</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="text-xs text-gray-400 hover:text-sky-600 transition-colors">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-xs text-gray-400 hover:text-sky-600 transition-colors">Terms of Service</Link>
            <Link href="/support" className="text-xs text-gray-400 hover:text-sky-600 transition-colors">Support</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminRoleProvider>
      <AdminLayoutInner>{children}</AdminLayoutInner>
    </AdminRoleProvider>
  );
}
