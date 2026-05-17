import Link from "next/link";
import { SecureSubmissionToggle } from "../_components/secure-submission-toggle";
import { FormBuilder } from "./form-builder";

const prompts = [
  "What should we improve next?",
  "What felt confusing?",
  "What should stay exactly as it is?",
];

export default function CreateFormPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(45,212,191,0.18),_transparent_28%),linear-gradient(180deg,_#f8fafc_0%,_#ffffff_100%)] px-4 py-6 sm:px-6 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex items-center justify-between">
          <Link href="/" className="text-sm font-medium text-slate-600 hover:text-slate-950">
            ← Back to home
          </Link>
          <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-500">
            Draft form
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <section className="animate-float-in rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm font-medium text-teal-700">Create feedback form</p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
              Shape the questions before the answers arrive.
            </h1>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              Start with a concise prompt, choose whether submissions are public
              or sealed, and give respondents just enough structure to be useful.
            </p>
            <div className="mt-4 rounded-2xl bg-teal-50 px-4 py-3 text-sm text-teal-800">
              Hint: public forms are ideal for product ideas; secure forms are better for sensitive reports.
            </div>

            <div className="mt-6 space-y-4">
              <SecureSubmissionToggle />

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Form title
                </span>
                <input
                  defaultValue="Spring launch feedback"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none ring-0 transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Intro message
                </span>
                <textarea
                  defaultValue="Tell us what would make the next release genuinely better."
                  rows={4}
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-slate-400 focus:bg-white"
                />
              </label>

              <FormBuilder />
            </div>
          </section>

          <section className="animate-float-in rounded-[2rem] border border-slate-200 bg-slate-950 p-5 text-white shadow-xl sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-300">Live preview</p>
                <h2 className="mt-1 text-2xl font-semibold">Spring launch feedback</h2>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-slate-300">
                3 questions
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {prompts.map((prompt) => (
                <div key={prompt} className="rounded-3xl bg-white p-4 text-slate-950">
                  <p className="text-sm font-medium">{prompt}</p>
                  <div className="mt-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-6 text-sm text-slate-400">
                    Your answer…
                  </div>
                </div>
              ))}
            </div>

            <button className="mt-6 w-full rounded-2xl bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300">
              Publish form
            </button>
            <Link
              href="/forms/demo-form"
              className="mt-3 block w-full rounded-2xl border border-white/15 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Open live form
            </Link>
          </section>
        </div>
      </div>
    </main>
  );
}
