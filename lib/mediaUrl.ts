/** Resolve relative upload paths from the Express backend to absolute URLs. */
export function resolveMediaUrl(url: string | null | undefined): string {
  if (!url) return "";
  if (url.startsWith("data:") || url.startsWith("http://") || url.startsWith("https://")) {
    return url;
  }
  const backend = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:5000";
  return `${backend}${url.startsWith("/") ? url : `/${url}`}`;
}
