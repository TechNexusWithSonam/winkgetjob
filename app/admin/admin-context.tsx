"use client";

import { createContext, useContext, useState, useEffect } from "react";

export type AdminRole = "Admin" | "Moderator" | "Finance";

export interface AdminProfile {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  initials: string;
}

// Granular permission keys used across all admin pages
export const ROLE_PERMISSIONS: Record<AdminRole, Set<string>> = {
  Admin: new Set([
    "monitoring",
    "users.view", "users.flag", "users.manage",
    "disputes.view", "disputes.manage", "disputes.escalate",
    "payments.view", "payments.verify", "payments.flag",
    "reports.view", "reports.generate",
  ]),
  Moderator: new Set([
    "monitoring",
    "users.view", "users.flag",
    "disputes.view", "disputes.manage", "disputes.escalate",
    "reports.view", "reports.generate",
  ]),
  Finance: new Set([
    "monitoring",
    "payments.view", "payments.verify", "payments.flag",
    "reports.view", "reports.generate",
  ]),
};

// Human-readable permission labels for display
export const PERMISSION_LABELS: Record<AdminRole, string[]> = {
  Admin: ["Platform Monitoring", "User Management", "Dispute Resolution", "Payment Verification", "Reports & Logs"],
  Moderator: ["Platform Monitoring (limited)", "User View & Flagging", "Dispute Management", "Reports (limited)"],
  Finance: ["Platform Monitoring (finance)", "Payment Verification & Flagging", "Financial Reports"],
};

// What each role explicitly CANNOT do (shown in the restricted views)
export const RESTRICTED_ACTIONS: Record<AdminRole, string[]> = {
  Admin: ["System settings", "Admin account management", "Final escrow release/hold", "Audit log export"],
  Moderator: ["Payment access", "User account suspension", "Financial reports", "System settings"],
  Finance: ["User management", "Dispute management", "System settings", "Content moderation"],
};

const ADMIN_PROFILES: Record<AdminRole, AdminProfile> = {
  Admin: { id: "ADM-002", name: "Priya Mehta", email: "priya.admin@winkgetjob.com", role: "Admin", initials: "PM" },
  Moderator: { id: "ADM-003", name: "Karan Kapoor", email: "karan.mod@winkgetjob.com", role: "Moderator", initials: "KK" },
  Finance: { id: "ADM-004", name: "Rohan Verma", email: "rohan.finance@winkgetjob.com", role: "Finance", initials: "RV" },
};

interface AdminRoleContextType {
  role: AdminRole;
  profile: AdminProfile;
  can: (permission: string) => boolean;
  setRole: (role: AdminRole) => void;
}

const AdminRoleContext = createContext<AdminRoleContextType | null>(null);

export function AdminRoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<AdminRole>("Admin");

  useEffect(() => {
    fetch("/api/auth/admin/me")
      .then((r) => r.ok ? r.json() : null)
      .then((d) => { if (d?.role && d.role in ROLE_PERMISSIONS) setRole(d.role as AdminRole); })
      .catch(() => {});
  }, []);

  const can = (permission: string) => ROLE_PERMISSIONS[role].has(permission);
  return (
    <AdminRoleContext.Provider value={{ role, profile: ADMIN_PROFILES[role], can, setRole }}>
      {children}
    </AdminRoleContext.Provider>
  );
}

export function useAdminRole() {
  const ctx = useContext(AdminRoleContext);
  if (!ctx) throw new Error("useAdminRole must be used within AdminRoleProvider");
  return ctx;
}
