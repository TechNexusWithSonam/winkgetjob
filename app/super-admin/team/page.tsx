import { TeamTab } from "../_content/TeamTab";

export default function TeamPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Team Members</h1>
        <p className="text-sm text-slate-400 mt-0.5">Manage the team shown on the About Us page</p>
      </div>
      <TeamTab />
    </div>
  );
}
