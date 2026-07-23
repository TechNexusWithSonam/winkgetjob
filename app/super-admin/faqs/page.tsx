import { FaqsTab } from "../_content/FaqsTab";

export default function FaqsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">FAQs</h1>
        <p className="text-sm text-slate-400 mt-0.5">Manage the frequently asked questions shown on the Support and Contact pages</p>
      </div>
      <FaqsTab />
    </div>
  );
}
