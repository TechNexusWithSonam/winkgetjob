export function formatBudgetRange(min: number, max?: number | null, suffix = "") {
  const minStr = `₹${min.toLocaleString("en-IN")}`;
  if (max && max > min) {
    return `${minStr} – ₹${max.toLocaleString("en-IN")}${suffix}`;
  }
  return `${minStr}${suffix}`;
}

export function budgetLabel(type: string) {
  if (type === "Project" || type === "Project Wise") return "project";
  return type === "Fixed" || type === "Fixed Price" ? "project" : type.toLowerCase();
}

/** Display label for salary period on job cards: Monthly, Annual, Hourly, Project */
export function salaryPeriodLabel(salaryType?: string | null, budgetType?: string | null): string {
  if (salaryType === "Project Wise") return "Project";
  if (salaryType === "Monthly" || salaryType === "Annual" || salaryType === "Hourly") return salaryType;
  if (budgetType === "Monthly") return "Monthly";
  if (budgetType === "Hourly") return "Hourly";
  if (budgetType === "Project") return "Project";
  if (budgetType === "Fixed" || budgetType === "Fixed Price") return "Annual";
  return "Monthly";
}

export function formatSalaryRange(
  min: number,
  max?: number | null,
  salaryType?: string | null,
  budgetType?: string | null,
) {
  const period = salaryPeriodLabel(salaryType, budgetType);
  const range = formatBudgetRange(min, max);
  if (!min && !max) return "Not disclosed";
  return `${range} / ${period}`;
}

export function companyInitials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (!parts.length) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

export function isValidFoundedYear(year: string) {
  if (!year.trim()) return true;
  return normalizeFoundedYear(year) !== "";
}

/** Extract a valid 4-digit founding year from free text or legacy values. */
export function normalizeFoundedYear(value: string): string {
  const trimmed = String(value || "").trim();
  if (!trimmed) return "";
  if (/^(19|20)\d{2}$/.test(trimmed)) {
    return Number(trimmed) <= new Date().getFullYear() ? trimmed : "";
  }
  const match = trimmed.match(/\b((19|20)\d{2})\b/);
  if (match && Number(match[1]) <= new Date().getFullYear()) return match[1];
  return "";
}

export function foundedYearToDateInput(year: string): string {
  const y = normalizeFoundedYear(year);
  return y ? `${y}-01-01` : "";
}

export function dateInputToFoundedYear(date: string): string {
  if (!date) return "";
  const y = date.slice(0, 4);
  return normalizeFoundedYear(y);
}

export function normalizePhoneInput(value: string) {
  return value.replace(/\D/g, "").slice(0, 10);
}

export function isValidPhoneInput(value: string) {
  const digits = normalizePhoneInput(value);
  return !value.trim() || digits.length === 10;
}
