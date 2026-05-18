"use client";

import Papa from "papaparse";

export type CsvExportRow = {
  submissionId: string;
  title: string;
  type: string;
  severity: string;
  status: string;
  createdAt: string;
  secure: boolean;
  encrypted: boolean;
  walrusBlobId: string;
  walrusObjectId: string;
  mediaBlobIds: string;
  sealStatus: string;
};

type CsvExportButtonProps = {
  rows: CsvExportRow[];
};

export function CsvExportButton({ rows }: CsvExportButtonProps) {
  function downloadCsv() {
    const csv = Papa.unparse(rows, {
      columns: [
        "submissionId",
        "title",
        "type",
        "severity",
        "status",
        "createdAt",
        "secure",
        "encrypted",
        "walrusBlobId",
        "walrusObjectId",
        "mediaBlobIds",
        "sealStatus",
      ],
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "sealforms-submissions.csv";
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={downloadCsv}
      className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-slate-950 transition hover:bg-slate-100"
    >
      Download CSV
    </button>
  );
}
