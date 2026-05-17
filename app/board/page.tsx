import Link from "next/link";

const feedback = [
  {
    title: "Recurring reminders",
    detail: "Weekly nudges would help managers close the loop before feedback gets stale.",
    votes: 24,
    tag: "Workflow",
  },
  {
    title: "Anonymous pulse option",
    detail: "Let teams answer one-question check-ins without logging in.",
    votes: 19,
    tag: "Privacy",
  },
  {
    title: "Export to CSV",
    detail: "A clean export would make quarterly reviews much easier to summarize.",
    votes: 11,
    tag: "Reporting",
  },
];

export default function PublicBoardPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(14,165,233,0.12),_transparent_26%),linear-gradient(180deg,_#f8fafc_0%,_#ffffff_100%)] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm font-medium text-slate-600 hover:text-slate-950">
            ← Back to home
          </Link>
          <Link
            href="/create"
            className="rounded-full bg-slate-950 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Create form
          </Link>
        </div>

        <section className="animate-float-in mt-8 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-5 border-b border-slate-100 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium text-teal-700">Public feedback board</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
                Ideas worth seeing together.
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                Published submissions gather here so teams can vote, compare,
                and notice where momentum is forming.
              </p>
              <p className="mt-3 text-sm text-slate-500">
                Secure submissions stay off this board until an admin intentionally publishes them.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              {[
                ["54", "votes"],
                ["12", "published"],
                ["3", "sealed"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-slate-50 px-4 py-3">
                  <p className="text-2xl font-semibold text-slate-950">{value}</p>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-500">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4">
            {feedback.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-lg hover:shadow-slate-200/60"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm">
                      {item.tag}
                    </span>
                    <h2 className="mt-3 text-xl font-semibold text-slate-950">{item.title}</h2>
                    <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600">{item.detail}</p>
                  </div>
                  <button className="inline-flex min-w-20 items-center justify-center rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 shadow-sm">
                    ▲ {item.votes}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
