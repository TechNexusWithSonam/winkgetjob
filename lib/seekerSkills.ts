export const SKILLS_REQUIRED_MSG =
  "Add at least one skill to your profile before applying to jobs.";

export function parseSkillsList(skills: unknown): string[] {
  if (Array.isArray(skills)) {
    return skills.map((s) => String(s).trim()).filter(Boolean);
  }
  if (typeof skills === "string") {
    return skills.split(",").map((s) => s.trim()).filter(Boolean);
  }
  return [];
}

export async function fetchSeekerSkills(): Promise<string[]> {
  try {
    const res = await fetch("/api/user/profile", { credentials: "include", cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return parseSkillsList(data.skills);
  } catch {
    return [];
  }
}

export async function checkSeekerCanApply(): Promise<
  { ok: true } | { ok: false; message: string }
> {
  const skills = await fetchSeekerSkills();
  if (skills.length === 0) {
    return { ok: false, message: SKILLS_REQUIRED_MSG };
  }
  return { ok: true };
}
