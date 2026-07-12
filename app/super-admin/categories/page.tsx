import { CategoriesTab } from "../_content/CategoriesTab";

export default function BrowseCategoriesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Browse Categories</h1>
        <p className="text-sm text-slate-400 mt-0.5">Manage the browse-by-category section on the homepage</p>
      </div>
      <CategoriesTab />
    </div>
  );
}
