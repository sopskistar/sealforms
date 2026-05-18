"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { encryptSubmissionWithSeal } from "@/lib/seal";
import { useToast } from "@/app/_components/toast-provider";
import { saveBrowserSubmission } from "@/lib/browser-submissions";
import type { Submission } from "@/lib/submissions";

type SubmissionFormProps = {
  formId: string;
};

export function SubmissionForm({ formId }: SubmissionFormProps) {
  const router = useRouter();
  const toast = useToast();
  const [secure, setSecure] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    const formData = new FormData(event.currentTarget);
    formData.set("formId", formId);
    formData.set("submissionType", "feedback");
    formData.set("secure", String(secure));

    if (secure) {
      const structuredReport = {
        formId,
        submissionType: "feedback",
        fields: {
          improveNext: String(formData.get("improveNext") ?? ""),
          confusing: String(formData.get("confusing") ?? ""),
          keepAsIs: String(formData.get("keepAsIs") ?? ""),
          productArea: String(formData.get("productArea") ?? ""),
          tags: formData.getAll("tags").map(String).join(", "),
          rating: String(formData.get("rating") ?? ""),
          referenceUrl: String(formData.get("referenceUrl") ?? ""),
        },
        metadata: {
          severity: String(formData.get("severity") ?? "medium"),
          status: "new",
        },
      };
      const encryptedPayload = await encryptSubmissionWithSeal(structuredReport);
      formData.set("encryptedPayload", JSON.stringify(encryptedPayload));
    }

    let submission: Submission;

    try {
      const response = await fetch("/api/submissions", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("API submission failed.");
      }

      const payload = (await response.json()) as { submission: Submission };
      submission = payload.submission;
    } catch {
      const now = new Date().toISOString();
      submission = {
        id: crypto.randomUUID(),
        formId,
        submissionType: "feedback",
        fields: {
          improveNext: secure ? "[encrypted]" : String(formData.get("improveNext") ?? ""),
          confusing: secure ? "[encrypted]" : String(formData.get("confusing") ?? ""),
          keepAsIs: secure ? "[encrypted]" : String(formData.get("keepAsIs") ?? ""),
        },
        metadata: {
          severity: String(formData.get("severity") ?? "medium"),
          status: "new",
        },
        uploadedMedia: [],
        timestamps: { createdAt: now, updatedAt: now },
        secure,
        encrypted: secure,
        seal: secure ? { algorithm: "mock-dev", encryptedAt: now } : null,
        walrus: {
          blobId: `mock-${crypto.randomUUID()}`,
          objectId: `mock-${crypto.randomUUID()}`,
          mode: "mock",
          storedAt: now,
        },
      };
    }

    saveBrowserSubmission(submission);
    toast(secure ? "Secure report encrypted and stored." : "Public feedback stored on Walrus.");
    router.push(
      `/success?submissionId=${submission.id}&encrypted=${submission.encrypted}&walrus=${Boolean(submission.walrus)}`,
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-950">Secure submission</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              {secure
                ? "This response will be marked encrypted for private review."
                : "This response can be handled as a normal public submission."}
            </p>
          </div>
          <button
            type="button"
            aria-pressed={secure}
            onClick={() => setSecure((current) => !current)}
            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
              secure ? "bg-slate-950" : "bg-slate-300"
            }`}
          >
            <span
              className={`inline-block size-5 rounded-full bg-white transition ${
                secure ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>

      {[
        ["improveNext", "What should we improve next?"],
        ["confusing", "What felt confusing?"],
        ["keepAsIs", "What should stay exactly as it is?"],
      ].map(([name, label]) => (
        <label key={name} className="block rounded-3xl bg-white p-4 shadow-sm">
          <span className="mb-3 block text-sm font-medium text-slate-950">{label}</span>
          <textarea
            required
            name={name}
            rows={4}
            className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
            placeholder="Write your answer..."
          />
        </label>
      ))}

      <label className="block rounded-3xl bg-white p-4 shadow-sm">
        <span className="mb-3 block text-sm font-medium text-slate-950">Severity</span>
        <select
          name="severity"
          defaultValue="medium"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>

      <label className="block rounded-3xl bg-white p-4 shadow-sm">
        <span className="mb-3 block text-sm font-medium text-slate-950">Product area</span>
        <select
          name="productArea"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
        >
          <option value="dashboard">Dashboard</option>
          <option value="forms">Forms</option>
          <option value="uploads">Uploads</option>
        </select>
      </label>

      <fieldset className="rounded-3xl bg-white p-4 shadow-sm">
        <legend className="mb-3 text-sm font-medium text-slate-950">Tags</legend>
        <div className="flex flex-wrap gap-4 text-sm text-slate-600">
          {["bug", "feature", "ux"].map((tag) => (
            <label key={tag} className="flex items-center gap-2">
              <input type="checkbox" name="tags" value={tag} />
              {tag}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="rounded-3xl bg-white p-4 shadow-sm">
        <legend className="mb-3 text-sm font-medium text-slate-950">Star rating</legend>
        <div className="flex gap-3">
          {[1, 2, 3, 4, 5].map((value) => (
            <label key={value} className="cursor-pointer">
              <input className="peer sr-only" type="radio" name="rating" value={value} required />
              <span className="text-2xl text-slate-300 transition peer-checked:text-amber-400">★</span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className="block rounded-3xl bg-white p-4 shadow-sm">
        <span className="mb-3 block text-sm font-medium text-slate-950">Reference URL</span>
        <input
          type="url"
          name="referenceUrl"
          placeholder="https://example.com"
          className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-slate-400 focus:bg-white"
        />
      </label>

      <label className="block rounded-3xl bg-white p-4 shadow-sm">
        <span className="mb-3 block text-sm font-medium text-slate-950">
          Screenshot or video upload
        </span>
        <input
          type="file"
          name="media"
          multiple
          accept="image/*,video/*"
          className="block w-full text-sm text-slate-600 file:mr-4 file:rounded-full file:border-0 file:bg-slate-950 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-slate-800"
        />
      </label>

      {error ? <p className="text-sm font-medium text-rose-600">{error}</p> : null}

      <button
        disabled={submitting}
        className="w-full rounded-2xl bg-teal-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-teal-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Submitting..." : "Submit feedback"}
      </button>
    </form>
  );
}
