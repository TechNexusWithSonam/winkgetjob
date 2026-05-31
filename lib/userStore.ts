// Shared in-memory user store — replace with DB in production

export type UserRole = "seeker" | "employer";

export interface StoredUser {
  id: string;
  role: UserRole;
  email: string;
  passwordHash: string; // plain text for mock; hash in production
  fullName: string;      // seeker: fullName, employer: contactName
  companyName?: string;
  phone: string;
  skills?: string;
  bio?: string;
  industry?: string;
  companySize?: string;
  createdAt: string;
}

// Pre-seed demo accounts so existing login demo still works
const _defaultUsers: StoredUser[] = [
  {
    id: "u1",
    role: "seeker",
    email: "rahul.sharma@email.com",
    passwordHash: "Demo@123",
    fullName: "Rahul Sharma",
    phone: "+91 98765 43210",
    skills: "React, Next.js, Node.js, TypeScript",
    bio: "5+ years building scalable web apps.",
    createdAt: new Date().toISOString(),
  },
  {
    id: "e1",
    role: "employer",
    email: "hr@techvision.in",
    passwordHash: "Demo@123",
    fullName: "HR Manager",
    companyName: "TechVision Pvt Ltd",
    phone: "+91 98765 00000",
    industry: "Technology",
    companySize: "51–200",
    createdAt: new Date().toISOString(),
  },
];
// Singleton survives Next.js hot-reloads so registered users aren't lost on navigation
const _g = global as typeof global & { _userStore?: StoredUser[] };
if (!_g._userStore) _g._userStore = _defaultUsers;
const store: StoredUser[] = _g._userStore;

export function findByEmail(email: string): StoredUser | undefined {
  return store.find((u) => u.email.toLowerCase() === email.toLowerCase());
}

export function findById(id: string): StoredUser | undefined {
  return store.find((u) => u.id === id);
}

export function createUser(user: Omit<StoredUser, "id" | "createdAt">): StoredUser {
  const newUser: StoredUser = {
    ...user,
    id: `usr_${Math.random().toString(36).slice(2, 10)}`,
    createdAt: new Date().toISOString(),
  };
  store.push(newUser);
  return newUser;
}

export function updateUser(id: string, patch: Partial<StoredUser>): StoredUser | null {
  const idx = store.findIndex((u) => u.id === id);
  if (idx === -1) return null;
  store[idx] = { ...store[idx], ...patch };
  return store[idx];
}

/** Encode user identity into the session cookie value */
export function makeSessionToken(user: StoredUser): string {
  return `${user.role}:${user.id}`;
}

/** Decode session cookie → { role, id } or null */
export function parseSessionToken(token: string): { role: UserRole; id: string } | null {
  const [role, id] = token.split(":");
  if ((role === "seeker" || role === "employer") && id) {
    return { role: role as UserRole, id };
  }
  return null;
}
