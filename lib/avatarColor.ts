const AVATAR_BG: Record<string, string> = {
  blue: "bg-gradient-to-br from-blue-400 to-blue-600",
  green: "bg-gradient-to-br from-green-400 to-green-600",
  purple: "bg-gradient-to-br from-purple-400 to-purple-600",
  orange: "bg-gradient-to-br from-orange-400 to-orange-600",
  pink: "bg-gradient-to-br from-pink-400 to-pink-600",
  teal: "bg-gradient-to-br from-teal-400 to-teal-600",
  red: "bg-gradient-to-br from-red-400 to-red-600",
  indigo: "bg-gradient-to-br from-indigo-400 to-indigo-600",
  cyan: "bg-gradient-to-br from-cyan-400 to-cyan-600",
  yellow: "bg-gradient-to-br from-yellow-400 to-yellow-600",
  rose: "bg-gradient-to-br from-rose-400 to-rose-600",
  emerald: "bg-gradient-to-br from-emerald-400 to-emerald-600",
};

/** Resolve a backend color name (e.g. "teal") or an already-resolved Tailwind class to a gradient class. */
export function resolveAvatarColor(color: string | null | undefined): string {
  if (!color) return "bg-gradient-to-br from-gray-400 to-gray-600";
  if (color.startsWith("bg-") || color.startsWith("from-")) return color;
  return AVATAR_BG[color.toLowerCase()] ?? "bg-gradient-to-br from-gray-400 to-gray-600";
}
