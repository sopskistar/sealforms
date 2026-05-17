"use client";

import { useState } from "react";

export function SecureSubmissionToggle() {
  const [sealed, setSealed] = useState(true);

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-950">Secure submissions</p>
          <p className="mt-1 max-w-sm text-sm leading-6 text-slate-600">
            {sealed
              ? "Responses stay private until an admin chooses to publish them."
              : "Approved responses can appear on the public board immediately."}
          </p>
        </div>
        <button
          type="button"
          aria-pressed={sealed}
          onClick={() => setSealed((current) => !current)}
          className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
            sealed ? "bg-slate-950" : "bg-slate-300"
          }`}
        >
          <span
            className={`inline-block size-5 rounded-full bg-white transition ${
              sealed ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>
      <div className="mt-4 rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
        Current mode:{" "}
        <span className="font-medium text-slate-950">
          {sealed ? "Sealed review" : "Public by default"}
        </span>
      </div>
    </div>
  );
}
