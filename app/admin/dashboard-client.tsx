"use client";

import { useMemo, useState } from "react";
import type { Submission } from "@/lib/submissions";
import { useToast } from "../_components/toast-provider";

type DashboardClientProps = {
  submissions: Submission[];
};

export function DashboardClient({ submissions: initialSubmissions }: DashboardClientProps) {
  const toast = useToast();
  const [submissions, setSubmissions] = useState(initialSubmissions);
  const [filter, setFilter] = useState("all");

  const visibleSubmissions = useMemo(
    () =>
      submissions.filter((submission) => {
        if (filter === "all") return true;
        if (filter === "secure") return submission.secure;
        if (filter === "public") return !submission.secure;
        return submission.metadata?.status === filter;
      }),
    [filter, submissions],
  );

  async function updateStatus(id: string, status: string) {
    const response = await fetch(`/api/submissions/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });

    if (!response.ok) {
      toast("Could not update status.");
      return;
    }

    setSubmissions((current) =>
      current.map((submission) =>
        submission.id === id
          ? {
              ...submission,
              metadata: { ...submission.metadata, status },
            }
          : submission,
      ),
    );
    toast(`Marked as ${status}.`);
  }

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2">
        {["all", "public", "secure", "new", "reviewing", "resolved"].map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setFilter(option)}
            className={`rounded-full px-3 py-2 text-xs font-medium transition ${
              filter === option ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {visibleSubmissions.map((submission) => (
          <article
            key={submission.id}
            className="rounded-3xl border border-slate-200 bg-slate-50 p-5 transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-lg hover:shadow-slate-200/60"
          >
            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold">
                    {submission.secure
                      ? "Locked secure report"
                      : submission.fields?.improveNext || "Untitled submission"}
                  </h3>
                  {submission.walrus ? (
                    <span className="rounded-full bg-teal-100 px-3 py-1 text-xs font-medium text-teal-700">
                      Stored on Walrus
                    </span>
                  ) : null}
                  {submission.secure ? (
                    <span className="rounded-full bg-slate-950 px-3 py-1 text-xs font-medium text-white">
                      Encrypted with Seal
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 text-sm text-slate-600">
                  Severity: {submission.metadata?.severity ?? "unknown"} · Status:{" "}
                  {submission.metadata?.status ?? "unknown"}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {["reviewing", "resolved"].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => updateStatus(submission.id, status)}
                    className="rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-sm"
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
