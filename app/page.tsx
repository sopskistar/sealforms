import Link from "next/link";

const features = [
  "Collect feedback in under a minute",
  "Publish only the ideas worth amplifying",
  "Keep sensitive submissions sealed by default",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(15,118,110,0.18),_transparent_36%),linear-gradient(180deg,_#f8fafc_0%,_#ffffff_42%,_#f8fafc_100%)]">
      <section className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 lg:px-8">
        <nav className="animate-float-in flex items-center justify-between rounded-full border border-slate-200/80 bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-slate-950 text-sm font-semibold text-white">
              SF
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-950">SealForms</p>
              <p className="text-xs text-slate-500">Feedback, with judgment</p>
            </div>
          </div>
          <div className="hidden items-center gap-2 sm:flex">
            <Link
              href="/board"
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-950"
            >
              View board
            </Link>
            <Link
              href="/admin"
              className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
            >
              Admin
            </Link>
          </div>
        </nav>

        <div className="grid flex-1 items-center gap-10 py-10 sm:py-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <span className="animate-float-in inline-flex rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700">
              Lightweight feedback infrastructure
            </span>
            <h1 className="animate-float-in mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
              Gather honest feedback without turning your inbox into a landfill.
            </h1>
            <p className="animate-float-in mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              SealForms gives teams a polished way to collect ideas, protect
              sensitive submissions, and surface the feedback that should shape
              what happens next.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/create"
                className="inline-flex items-center justify-center rounded-2xl bg-slate-950 px-5 py-3 text-sm font-medium text-white shadow-lg shadow-slate-950/15 transition hover:-translate-y-0.5 hover:bg-slate-800"
              >
                Create feedback form
              </Link>
              <Link
                href="/board"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                Explore public board
              </Link>
              <Link
                href="/demo"
                className="inline-flex items-center justify-center rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                View demo flow
              </Link>
            </div>

            <div className="mt-8 grid gap-3 text-sm text-slate-600 sm:grid-cols-3">
              {features.map((feature) => (
                <div
                  key={feature}
                  className="rounded-2xl border border-white/80 bg-white/80 p-4 shadow-sm"
                >
                  {feature}
                </div>
              ))}
            </div>
            <div className="mt-6 grid gap-3 rounded-3xl border border-slate-200 bg-white/80 p-4 text-sm text-slate-600 shadow-sm sm:grid-cols-2">
              <p>
                <span className="font-semibold text-slate-950">Public feedback</span> stays readable and shareable.
              </p>
              <p>
                <span className="font-semibold text-slate-950">Secure submissions</span> are encrypted before Walrus storage.
              </p>
            </div>
          </div>

          <div className="animate-pulse-soft rounded-[2rem] border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-200/70">
            <div className="rounded-[1.5rem] border border-slate-200 bg-slate-950 p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-300">Product feedback</p>
                  <p className="mt-1 text-xl font-semibold">Spring launch</p>
                </div>
                <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-300">
                  Live
                </span>
              </div>
              <div className="mt-6 space-y-3">
                {[
                  "Add recurring reminders",
                  "Let users upvote comments",
                  "Keep salary feedback private",
                ].map((item, index) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <p className="text-sm leading-6 text-slate-100">{item}</p>
                      <span className="rounded-full bg-white/10 px-2 py-1 text-xs text-slate-300">
                        {index === 2 ? "sealed" : `${12 - index * 3} votes`}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
