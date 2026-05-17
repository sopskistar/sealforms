import Link from "next/link";

type SuccessPageProps = {
  searchParams: Promise<{
    submissionId?: string;
    encrypted?: string;
    walrus?: string;
  }>;
};

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const { submissionId, encrypted, walrus } = await searchParams;
  const isEncrypted = encrypted === "true";
  const storedOnWalrus = walrus === "true";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(45,212,191,0.16),_transparent_32%),linear-gradient(180deg,_#f8fafc_0%,_#ffffff_100%)] px-4 py-6 sm:px-6 sm:py-8">
      <section className="animate-float-in w-full max-w-xl rounded-[2rem] border border-slate-200 bg-white p-6 text-center shadow-xl shadow-slate-200/70 sm:p-8">
        <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700">
          Submission received
        </span>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-slate-950">
          Thanks — your feedback is in.
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {isEncrypted
            ? "This response was marked encrypted and stored for secure review."
            : "This response was stored and is ready for review."}
        </p>
        {storedOnWalrus ? (
          <span className="mt-4 inline-flex rounded-full bg-teal-50 px-3 py-1 text-sm font-medium text-teal-700">
            Stored on Walrus
          </span>
        ) : null}
        {submissionId ? (
          <p className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 font-mono text-xs text-slate-500">
            Submission ID: {submissionId}
          </p>
        ) : null}
        <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/forms/demo-form"
            className="rounded-2xl bg-slate-950 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
          >
            Send another
          </Link>
          <Link
            href="/"
            className="rounded-2xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Back home
          </Link>
        </div>
      </section>
    </main>
  );
}
