export type AdminRole   = "Super Admin" | "Admin" | "Moderator" | "Finance";
export type AdminStatus = "Active" | "Inactive" | "Suspended";

export interface MockAdmin {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: AdminStatus;
  last_login: string;
  actions_count: number;
  created_at: string;
  permissions: string[];
  password?: string;
}

export const ROLE_PERMISSIONS: Record<AdminRole, string[]> = {
  "Super Admin": [
    "Full platform access",
    "Manage admin accounts",
    "Platform configuration",
    "Financial controls",
    "User management",
    "Content moderation",
    "Audit log access",
    "Dispute resolution",
  ],
  "Admin": [
    "User management",
    "Content moderation",
    "Dispute resolution",
    "View audit logs",
    "Job & employer review",
  ],
  "Moderator": [
    "Content moderation",
    "Flag / remove listings",
    "User warning & suspension",
    "View reports",
  ],
  "Finance": [
    "View transactions",
    "Escrow management",
    "Refund processing",
    "Financial reports",
    "Payout approvals",
  ],
};

export const MOCK_ADMINS: MockAdmin[] = [
  {
    id: "a1",
    name: "Sonam Jaiswal",
    email: "sonam@winkgetjob.com",
    role: "Super Admin",
    status: "Active",
    last_login: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    actions_count: 1247,
    created_at: "2023-06-01T00:00:00Z",
    permissions: ROLE_PERMISSIONS["Super Admin"],
    password: "Admin@123",
  },
  {
    id: "a2",
    name: "Priya Singh",
    email: "priya.admin@winkgetjob.com",
    role: "Admin",
    status: "Active",
    last_login: new Date(Date.now() - 1 * 3600 * 1000).toISOString(),
    actions_count: 921,
    created_at: "2023-08-10T00:00:00Z",
    permissions: ROLE_PERMISSIONS["Admin"],
    password: "Admin@123",
  },
  {
    id: "a3",
    name: "Raj Kumar",
    email: "raj.kumar@winkgetjob.com",
    role: "Admin",
    status: "Active",
    last_login: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    actions_count: 834,
    created_at: "2023-09-15T00:00:00Z",
    permissions: ROLE_PERMISSIONS["Admin"],
    password: "Admin@123",
  },
  {
    id: "a4",
    name: "Divya Menon",
    email: "divya.menon@winkgetjob.com",
    role: "Moderator",
    status: "Active",
    last_login: new Date(Date.now() - 5 * 3600 * 1000).toISOString(),
    actions_count: 512,
    created_at: "2024-01-10T00:00:00Z",
    permissions: ROLE_PERMISSIONS["Moderator"],
    password: "Admin@123",
  },
  {
    id: "a5",
    name: "Arjun Mehta",
    email: "arjun.mehta@winkgetjob.com",
    role: "Finance",
    status: "Active",
    last_login: new Date(Date.now() - 26 * 3600 * 1000).toISOString(),
    actions_count: 389,
    created_at: "2024-02-20T00:00:00Z",
    permissions: ROLE_PERMISSIONS["Finance"],
    password: "Admin@123",
  },
  {
    id: "a6",
    name: "Preethi Nair",
    email: "preethi.nair@winkgetjob.com",
    role: "Moderator",
    status: "Active",
    last_login: new Date(Date.now() - 48 * 3600 * 1000).toISOString(),
    actions_count: 271,
    created_at: "2024-04-05T00:00:00Z",
    permissions: ROLE_PERMISSIONS["Moderator"],
    password: "Admin@123",
  },
  {
    id: "a7",
    name: "Vikram Chauhan",
    email: "vikram.chauhan@winkgetjob.com",
    role: "Admin",
    status: "Suspended",
    last_login: new Date(Date.now() - 20 * 24 * 3600 * 1000).toISOString(),
    actions_count: 156,
    created_at: "2024-03-18T00:00:00Z",
    permissions: ROLE_PERMISSIONS["Admin"],
    password: "Admin@123",
  },
  {
    id: "a8",
    name: "Kavya Reddy",
    email: "kavya.reddy@winkgetjob.com",
    role: "Finance",
    status: "Inactive",
    last_login: "Never",
    actions_count: 0,
    created_at: "2024-06-01T00:00:00Z",
    permissions: ROLE_PERMISSIONS["Finance"],
    password: "Admin@123",
  },
];

// Persist across Next.js hot-reloads using global scope
const _g = global as typeof global & {
  _mockAdminList?: MockAdmin[];
};
if (!_g._mockAdminList) _g._mockAdminList = [...MOCK_ADMINS];
export const mockAdminList: MockAdmin[] = _g._mockAdminList;

export const mockAdminStatusOverrides = new Map<string, AdminStatus>();

export function updateAdmin(
  id: string,
  patch: { name?: string; email?: string; role?: string; password?: string },
): MockAdmin | null {
  const admin = mockAdminList.find((a) => a.id === id);
  if (!admin) return null;
  if (patch.name)  admin.name  = patch.name;
  if (patch.email) admin.email = patch.email;
  if (patch.role)  { admin.role = patch.role as AdminRole; admin.permissions = ROLE_PERMISSIONS[admin.role] ?? []; }
  if (patch.password) admin.password = patch.password;
  return admin;
}
