import Link from "next/link";
import { getSubmissions } from "@/lib/submissions";
import { CsvExportButton, type CsvExportRow } from "./csv-export-button";
import { DemoDataButton } from "./demo-data-button";
import { DashboardClient } from "./dashboard-client";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const submissions = (await getSubmissions()).slice().reverse();
  const published = submissions.filter((submission) => !submission.secure).length;
  const sealed = submissions.filter((submission) => submission.secure).length;
  const walrusStored = submissions.filter((submission) => submission.walrus).length;

  const stats = [
    { label: "Total submissions", value: submissions.length.toString() },
    { label: "Published", value: published.toString() },
    { label: "Sealed", value: sealed.toString() },
    { label: "Walrus blobs", value: walrusStored.toString() },
  ];

  const csvRows: CsvExportRow[] = submissions.map((submission) => ({
    submissionId: submission.id,
    title: submission.secure ? "Secure report" : submission.fields?.improveNext || "Untitled submission",
    type: submission.submissionType,
    severity: submission.metadata?.severity ?? "unknown",
    status: submission.metadata?.status ?? "unknown",
    createdAt: submission.timestamps?.createdAt ?? "",
    secure: submission.secure,
    encrypted: submission.encrypted,
    walrusBlobId: submission.walrus?.blobId ?? "",
    walrusObjectId: submission.walrus?.objectId ?? "",
    mediaBlobIds: (submission.uploadedMedia ?? [])
      .map((media) => media.walrus?.blobId)
      .filter(Boolean)
      .join(";"),
    sealStatus: submission.seal?.algorithm
      ? submission.seal.algorithm === "mock-dev"
        ? "mock-dev-encrypted"
        : "encrypted-with-seal"
      : "not-encrypted",
  }));

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(45,212,191,0.14),_transparent_24%),linear-gradient(180deg,_#020617_0%,_#0f172a_100%)] px-4 py-6 text-white sm:px-6 sm:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-sm font-medium text-slate-300 hover:text-white">
            ← Back to home
          </Link>
          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-slate-300">
            Admin dashboard
          </span>
        </div>

        <section className="animate-float-in mt-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm font-medium text-teal-300">SealForms control room</p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight">Submission proof trail</h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
                Public feedback stays readable. Secure reports stay locked, but still prove Walrus storage and Seal protection.
              </p>
            </div>
            <CsvExportButton rows={csvRows} />
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
                <p className="text-sm text-slate-400">{stat.label}</p>
                <p className="mt-3 text-3xl font-semibold">{stat.value}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="animate-float-in mt-6 rounded-[2rem] border border-white/10 bg-white p-5 text-slate-950 shadow-2xl shadow-slate-950/20 sm:p-6">
          <div>
            <p className="text-sm font-medium text-slate-500">Recent submissions</p>
            <h2 className="mt-1 text-2xl font-semibold">Walrus storage details</h2>
          </div>

          <div className="mt-5 space-y-4">
            {submissions.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center">
                <p className="text-lg font-semibold text-slate-950">No submissions yet</p>
                <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
                  Load a polished demo set to show one public idea and one encrypted report during judging.
                </p>
                <div className="mt-4">
                  <DemoDataButton />
                </div>
              </div>
            ) : (
              <>
                <DashboardClient submissions={submissions} />
                <div className="mt-5 grid gap-4">
                  {submissions.map((submission) => (
                    <dl key={submission.id} className="grid gap-3 text-sm md:grid-cols-2">
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <dt className="text-slate-500">Walrus blob ID</dt>
                        <dd className="mt-1 break-all font-mono text-xs">
                          {submission.walrus?.blobId ?? "Not uploaded"}
                        </dd>
                      </div>
                      <div className="rounded-2xl bg-slate-50 p-4">
                        <dt className="text-slate-500">Walrus object ID</dt>
                        <dd className="mt-1 break-all font-mono text-xs">
                          {submission.walrus?.objectId ?? "Not available"}
                        </dd>
                      </div>
                    </dl>
                  ))}
                </div>
              </>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
