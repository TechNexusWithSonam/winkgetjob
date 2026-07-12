import { BlogTab } from "../_content/BlogTab";

export default function BlogPostsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Blog Posts</h1>
        <p className="text-sm text-slate-400 mt-0.5">Manage blog posts published on the platform</p>
      </div>
      <BlogTab />
    </div>
  );
}
