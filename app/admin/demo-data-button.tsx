"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "../_components/toast-provider";

export function DemoDataButton() {
  const router = useRouter();
  const toast = useToast();
  const [loading, setLoading] = useState(false);

  async function createDemoData() {
    setLoading(true);
    const response = await fetch("/api/demo-data", { method: "POST" });
    setLoading(false);

    if (!response.ok) {
      toast("Could not create demo data.");
      return;
    }

    toast("Demo submissions added.");
    router.refresh();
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
