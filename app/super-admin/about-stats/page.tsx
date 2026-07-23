import { AboutStatsTab } from "../_content/AboutStatsTab";

export default function AboutStatsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">About Page Stats</h1>
        <p className="text-sm text-slate-400 mt-0.5">Manage the counter stats shown on the About page (e.g. registered professionals, projects completed)</p>
      </div>
      <AboutStatsTab />
    </div>
  );
}
