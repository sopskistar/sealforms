"use client";

import { useState } from "react";
import { useToast } from "../_components/toast-provider";
import { getBrowserSubmissions, replaceBrowserSubmissions } from "@/lib/browser-submissions";
import type { Submission } from "@/lib/submissions";

export function DemoDataButton() {
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  async function createDemoData() {
    setLoading(true);
    const now = new Date().toISOString();
    const demoSubmissions: Submission[] = [
      {
        id: crypto.randomUUID(),
        formId: "demo-form",
        submissionType: "feedback",
        fields: { improveNext: "Add better mobile spacing." },
        metadata: { severity: "low", status: "new" },
        uploadedMedia: [],
        timestamps: { createdAt: now, updatedAt: now },
        secure: false,
        encrypted: false,
        walrus: {
          blobId: `mock-${crypto.randomUUID()}`,
          objectId: `mock-${crypto.randomUUID()}`,
          mode: "mock",
          storedAt: now,
        },
        seal: null,
      },
      {
        id: crypto.randomUUID(),
        formId: "demo-form",
        submissionType: "report",
        fields: { improveNext: "[encrypted]" },
        metadata: { severity: "high", status: "new" },
        uploadedMedia: [],
        timestamps: { createdAt: now, updatedAt: now },
        secure: true,
        encrypted: true,
        walrus: {
          blobId: `mock-${crypto.randomUUID()}`,
          objectId: `mock-${crypto.randomUUID()}`,
          mode: "mock",
          storedAt: now,
        },
        seal: { algorithm: "mock-dev", encryptedAt: now },
      },
    ];
    replaceBrowserSubmissions([...getBrowserSubmissions(), ...demoSubmissions]);
    setLoading(false);

    toast("Demo submissions added.");
    window.setTimeout(() => window.location.reload(), 250);
  }

  return (
    <button
      type="button"
      onClick={createDemoData}
      disabled={loading}
      className="rounded-2xl bg-slate-950 px-4 py-3 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? "Creating demo data..." : "Load demo-ready sample data"}
    </button>
  );
}
