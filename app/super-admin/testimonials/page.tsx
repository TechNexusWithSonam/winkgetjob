import { TestimonialsTab } from "../_content/TestimonialsTab";

export default function TestimonialsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-800">Testimonials</h1>
        <p className="text-sm text-slate-400 mt-0.5">Manage the customer testimonials shown on the About page</p>
      </div>
      <TestimonialsTab />
    </div>
  );
}
