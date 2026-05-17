import Link from "next/link";

const steps = [
  "Create a sample form with mixed field types",
  "Submit one public feedback item",
  "Submit one secure bug report",
  "Review Walrus IDs and Seal status",
  "Filter the dashboard and export CSV",
];

export default function DemoPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(45,212,191,0.18),_transparent_28%),linear-gradient(180deg,_#f8fafc_0%,_#ffffff_100%)] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="text-sm font-medium text-slate-600 hover:text-slate-950">
          ← Back to home
        </Link>
        <section className="mt-8 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60">
          <p className="text-sm font-medium text-teal-700">Demo mode</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
            A five-step hackathon walkthrough.
          </h1>
          <ol className="mt-6 grid gap-3">
            {steps.map((step, index) => (
              <li key={step} className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 text-sm">
                <span className="flex size-8 items-center justify-center rounded-full bg-slate-950 font-semibold text-white">
                  {index + 1}
                </span>
                {step}
              </li>
            ))}
          </ol>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link href="/create" className="rounded-2xl bg-slate-950 px-5 py-3 text-center text-sm font-medium text-white">
              Start with builder
            </Link>
            <Link href="/forms/demo-form" className="rounded-2xl border border-slate-200 px-5 py-3 text-center text-sm font-medium text-slate-700">
              Open shareable form
            </Link>
            <Link href="/admin" className="rounded-2xl border border-slate-200 px-5 py-3 text-center text-sm font-medium text-slate-700">
              Open dashboard
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
