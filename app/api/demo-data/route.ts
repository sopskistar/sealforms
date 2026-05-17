import { saveSubmission } from "@/lib/submissions";
import { encryptSubmissionWithSeal } from "@/lib/seal";
import { uploadJSONToWalrus } from "@/lib/walrus";

export const runtime = "nodejs";

export async function POST() {
  const now = new Date().toISOString();
  const publicPayload = {
    id: crypto.randomUUID(),
    formId: "demo-form",
    submissionType: "feedback",
    fields: {
      improveNext: "Add an executive summary after each sprint.",
      confusing: "The review queue could use clearer grouping.",
      keepAsIs: "The public board is beautifully simple.",
    },
    metadata: { severity: "low", status: "new" },
    uploadedMedia: [],
    timestamps: { createdAt: now, updatedAt: now },
    secure: false,
    encrypted: false,
  };
  const publicWalrus = await uploadJSONToWalrus(publicPayload);

  const secureReport = {
    formId: "demo-form",
    submissionType: "report",
    fields: {
      improveNext: "Private operational risk",
      confusing: "Escalation path is unclear",
      keepAsIs: "Anonymous intake",
    },
    metadata: { severity: "high", status: "new" },
  };
  const encryptedPayload = await encryptSubmissionWithSeal(secureReport);
  const secureWalrus = await uploadJSONToWalrus(encryptedPayload);

  await saveSubmission({
    ...publicPayload,
    walrus: publicWalrus,
    seal: null,
  });

  await saveSubmission({
    id: crypto.randomUUID(),
    formId: "demo-form",
    submissionType: "report",
    fields: {
      improveNext: "[encrypted]",
      confusing: "[encrypted]",
      keepAsIs: "[encrypted]",
    },
    metadata: { severity: "high", status: "new" },
    uploadedMedia: [],
    timestamps: { createdAt: now, updatedAt: now },
    secure: true,
    encrypted: true,
    walrus: secureWalrus,
    seal: {
      algorithm: encryptedPayload.algorithm,
      encryptedAt: encryptedPayload.encryptedAt,
    },
  });

  return Response.json({ ok: true }, { status: 201 });
}
