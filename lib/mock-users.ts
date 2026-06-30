export interface MockUser {
  id: string;
  name: string;
  email: string;
  type: "Job Seeker" | "Employer";
  status: "Active" | "Suspended" | "Pending" | "Flagged";
  location: string;
  jobs_or_hires: number;
  total_earnings_inr: number;
  joined_at: string;
  last_active_at: string;
}

export const MOCK_USERS: MockUser[] = [
  { id: "u1",  name: "Rahul Sharma",      email: "rahul.sharma@gmail.com",     type: "Job Seeker", status: "Active",    location: "Bengaluru, KA",  jobs_or_hires: 12, total_earnings_inr: 145000,  joined_at: "2024-03-10T00:00:00Z", last_active_at: "2026-06-19T10:00:00Z" },
  { id: "u2",  name: "Priya Verma",       email: "priya.verma@outlook.com",    type: "Job Seeker", status: "Active",    location: "Mumbai, MH",      jobs_or_hires: 8,  total_earnings_inr: 98000,   joined_at: "2024-05-22T00:00:00Z", last_active_at: "2026-06-18T15:30:00Z" },
  { id: "u3",  name: "TechVision HR",     email: "hr@techvision.in",           type: "Employer",   status: "Active",    location: "Hyderabad, TS",   jobs_or_hires: 34, total_earnings_inr: 890000,  joined_at: "2024-01-15T00:00:00Z", last_active_at: "2026-06-19T09:00:00Z" },
  { id: "u4",  name: "Amit Joshi",        email: "amit.joshi@email.com",       type: "Job Seeker", status: "Active",    location: "Pune, MH",        jobs_or_hires: 5,  total_earnings_inr: 62000,   joined_at: "2024-07-01T00:00:00Z", last_active_at: "2026-06-17T11:00:00Z" },
  { id: "u5",  name: "BuildCraft Ops",    email: "ops@buildcraft.com",         type: "Employer",   status: "Active",    location: "Delhi, DL",       jobs_or_hires: 21, total_earnings_inr: 530000,  joined_at: "2024-02-20T00:00:00Z", last_active_at: "2026-06-19T08:45:00Z" },
  { id: "u6",  name: "Sneha Patel",       email: "sneha.patel@gmail.com",      type: "Job Seeker", status: "Pending",   location: "Ahmedabad, GJ",   jobs_or_hires: 0,  total_earnings_inr: 0,       joined_at: "2026-06-18T00:00:00Z", last_active_at: "2026-06-18T12:00:00Z" },
  { id: "u7",  name: "Kiran Rao",         email: "kiran.rao@techmail.in",      type: "Job Seeker", status: "Active",    location: "Chennai, TN",     jobs_or_hires: 19, total_earnings_inr: 210000,  joined_at: "2023-11-05T00:00:00Z", last_active_at: "2026-06-16T14:00:00Z" },
  { id: "u8",  name: "InnovateCo Ltd",    email: "talent@innovateco.io",       type: "Employer",   status: "Suspended", location: "Bengaluru, KA",   jobs_or_hires: 7,  total_earnings_inr: 175000,  joined_at: "2024-04-10T00:00:00Z", last_active_at: "2026-05-20T10:00:00Z" },
  { id: "u9",  name: "Deepak Nair",       email: "deepak.nair@gmail.com",      type: "Job Seeker", status: "Active",    location: "Kochi, KL",       jobs_or_hires: 3,  total_earnings_inr: 38000,   joined_at: "2025-01-12T00:00:00Z", last_active_at: "2026-06-15T09:00:00Z" },
  { id: "u10", name: "Meera Singh",       email: "meera.singh@proton.me",      type: "Job Seeker", status: "Flagged",   location: "Lucknow, UP",     jobs_or_hires: 2,  total_earnings_inr: 15000,   joined_at: "2025-03-08T00:00:00Z", last_active_at: "2026-06-10T07:00:00Z" },
  { id: "u11", name: "HireHub Solutions", email: "hr@hirehub.co.in",           type: "Employer",   status: "Active",    location: "Mumbai, MH",      jobs_or_hires: 58, total_earnings_inr: 1420000, joined_at: "2023-09-01T00:00:00Z", last_active_at: "2026-06-19T11:30:00Z" },
  { id: "u12", name: "Rohan Desai",       email: "rohan.desai@email.in",       type: "Job Seeker", status: "Active",    location: "Surat, GJ",       jobs_or_hires: 7,  total_earnings_inr: 84000,   joined_at: "2024-09-14T00:00:00Z", last_active_at: "2026-06-18T16:00:00Z" },
  { id: "u13", name: "Anjali Krishnan",   email: "anjali.k@gmail.com",         type: "Job Seeker", status: "Active",    location: "Coimbatore, TN",  jobs_or_hires: 11, total_earnings_inr: 132000,  joined_at: "2024-06-30T00:00:00Z", last_active_at: "2026-06-19T07:45:00Z" },
  { id: "u14", name: "NextGen Tech",      email: "recruit@nextgentech.in",     type: "Employer",   status: "Active",    location: "Hyderabad, TS",   jobs_or_hires: 43, total_earnings_inr: 980000,  joined_at: "2023-12-01T00:00:00Z", last_active_at: "2026-06-19T10:15:00Z" },
  { id: "u15", name: "Vikram Chauhan",    email: "vikram.chauhan@ymail.com",   type: "Job Seeker", status: "Suspended", location: "Jaipur, RJ",      jobs_or_hires: 1,  total_earnings_inr: 8000,    joined_at: "2025-02-14T00:00:00Z", last_active_at: "2026-04-01T10:00:00Z" },
  { id: "u16", name: "Pooja Iyer",        email: "pooja.iyer@gmail.com",       type: "Job Seeker", status: "Active",    location: "Chennai, TN",     jobs_or_hires: 15, total_earnings_inr: 178000,  joined_at: "2024-04-25T00:00:00Z", last_active_at: "2026-06-18T13:00:00Z" },
  { id: "u17", name: "Cloudify Systems",  email: "ops@cloudify.io",            type: "Employer",   status: "Active",    location: "Pune, MH",        jobs_or_hires: 29, total_earnings_inr: 710000,  joined_at: "2024-03-05T00:00:00Z", last_active_at: "2026-06-19T09:30:00Z" },
  { id: "u18", name: "Suresh Babu",       email: "suresh.babu@rediff.com",     type: "Job Seeker", status: "Pending",   location: "Vizag, AP",       jobs_or_hires: 0,  total_earnings_inr: 0,       joined_at: "2026-06-17T00:00:00Z", last_active_at: "2026-06-17T14:00:00Z" },
  { id: "u19", name: "Lakshmi Reddy",     email: "lakshmi.r@outlook.in",       type: "Job Seeker", status: "Active",    location: "Hyderabad, TS",   jobs_or_hires: 9,  total_earnings_inr: 107000,  joined_at: "2024-08-19T00:00:00Z", last_active_at: "2026-06-17T11:30:00Z" },
  { id: "u20", name: "PixelPerfect Media",email: "hire@pixelperfect.in",       type: "Employer",   status: "Flagged",   location: "Delhi, DL",       jobs_or_hires: 4,  total_earnings_inr: 92000,   joined_at: "2025-01-22T00:00:00Z", last_active_at: "2026-06-05T09:00:00Z" },
  { id: "u21", name: "Ankit Mehra",       email: "ankit.mehra@gmail.com",      type: "Job Seeker", status: "Active",    location: "Delhi, DL",       jobs_or_hires: 6,  total_earnings_inr: 71000,   joined_at: "2024-10-01T00:00:00Z", last_active_at: "2026-06-16T08:00:00Z" },
  { id: "u22", name: "Swati Kulkarni",    email: "swati.k@techmail.com",       type: "Job Seeker", status: "Active",    location: "Nagpur, MH",      jobs_or_hires: 4,  total_earnings_inr: 48000,   joined_at: "2025-04-03T00:00:00Z", last_active_at: "2026-06-14T15:00:00Z" },
  { id: "u23", name: "DataDriven Co",     email: "team@datadriven.co",         type: "Employer",   status: "Active",    location: "Bengaluru, KA",   jobs_or_hires: 37, total_earnings_inr: 840000,  joined_at: "2024-02-14T00:00:00Z", last_active_at: "2026-06-19T12:00:00Z" },
  { id: "u24", name: "Neha Gupta",        email: "neha.gupta@gmail.com",       type: "Job Seeker", status: "Active",    location: "Bhopal, MP",      jobs_or_hires: 10, total_earnings_inr: 120000,  joined_at: "2024-07-20T00:00:00Z", last_active_at: "2026-06-13T10:00:00Z" },
  { id: "u25", name: "Zara Studios",      email: "jobs@zarastudios.in",        type: "Employer",   status: "Active",    location: "Mumbai, MH",      jobs_or_hires: 18, total_earnings_inr: 440000,  joined_at: "2024-05-10T00:00:00Z", last_active_at: "2026-06-18T14:00:00Z" },
  { id: "u26", name: "Ravi Tiwari",       email: "ravi.tiwari@ymail.com",      type: "Job Seeker", status: "Suspended", location: "Patna, BR",       jobs_or_hires: 0,  total_earnings_inr: 0,       joined_at: "2025-05-01T00:00:00Z", last_active_at: "2026-05-10T08:00:00Z" },
  { id: "u27", name: "Manish Pillai",     email: "manish.pillai@email.com",    type: "Job Seeker", status: "Active",    location: "Trivandrum, KL",  jobs_or_hires: 7,  total_earnings_inr: 84000,   joined_at: "2024-11-11T00:00:00Z", last_active_at: "2026-06-12T11:00:00Z" },
  { id: "u28", name: "SkillForge Ltd",    email: "hr@skillforge.in",           type: "Employer",   status: "Active",    location: "Chennai, TN",     jobs_or_hires: 52, total_earnings_inr: 1230000, joined_at: "2023-08-15T00:00:00Z", last_active_at: "2026-06-19T08:00:00Z" },
  { id: "u29", name: "Divya Menon",       email: "divya.menon@proton.me",      type: "Job Seeker", status: "Active",    location: "Kochi, KL",       jobs_or_hires: 13, total_earnings_inr: 155000,  joined_at: "2024-06-05T00:00:00Z", last_active_at: "2026-06-11T09:00:00Z" },
  { id: "u30", name: "Tarun Saxena",      email: "tarun.s@gmail.com",          type: "Job Seeker", status: "Pending",   location: "Agra, UP",        jobs_or_hires: 0,  total_earnings_inr: 0,       joined_at: "2026-06-19T00:00:00Z", last_active_at: "2026-06-19T06:00:00Z" },
];

// Persist across Next.js hot-reloads using global scope
const _g = global as typeof global & { _mockUserList?: MockUser[] };
if (!_g._mockUserList) _g._mockUserList = [...MOCK_USERS];
export const mockUserList: MockUser[] = _g._mockUserList;

// In-memory status overrides — persists across requests within a server instance
export const mockUserStatusOverrides = new Map<string, MockUser["status"]>();

export function getMockUsersWithStatus() {
  return mockUserList.map((u) => ({
    ...u,
    status: mockUserStatusOverrides.get(u.id) ?? u.status,
  }));
}

export function deleteMockUser(id: string): boolean {
  const idx = mockUserList.findIndex((u) => u.id === id);
  if (idx === -1) return false;
  mockUserList.splice(idx, 1);
  mockUserStatusOverrides.delete(id);
  return true;
}

export function clearAllMockUsers(): void {
  mockUserList.splice(0, mockUserList.length);
  mockUserStatusOverrides.clear();
}

export function filterMockUsers(
  users: ReturnType<typeof getMockUsersWithStatus>,
  type?: string,
  status?: string,
  search?: string,
) {
  return users.filter((u) => {
    if (type && u.type !== type) return false;
    if (status && u.status !== status) return false;
    if (search) {
      const q = search.toLowerCase();
      if (
        !u.name.toLowerCase().includes(q) &&
        !u.email.toLowerCase().includes(q) &&
        !u.id.toLowerCase().includes(q)
      )
        return false;
    }
    return true;
  });
}
