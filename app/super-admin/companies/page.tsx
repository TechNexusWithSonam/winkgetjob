import { CompaniesTab } from "../_content/CompaniesTab";

export default function TrustedCompaniesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Trusted Companies</h1>
        <p className="text-sm text-slate-400 mt-0.5">Manage the trusted companies shown on the homepage</p>
      </div>
      <CompaniesTab />
    </div>
  );
}
