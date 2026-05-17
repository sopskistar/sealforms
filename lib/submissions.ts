import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type UploadedMedia = {
  originalName: string;
  storedName: string;
  mimeType: string;
  size: number;
  path: string;
  walrus?: {
    blobId: string;
    objectId: string | null;
    mode: "walrus" | "mock";
    storedAt: string;
  };
};

export type Submission = {
  id: string;
  formId: string;
  submissionType: string;
  fields: Record<string, string>;
  metadata: {
    severity: string;
    status: string;
  };
  uploadedMedia: UploadedMedia[];
  timestamps: {
    createdAt: string;
    updatedAt: string;
  };
  secure: boolean;
  encrypted: boolean;
  seal?: {
    algorithm: "seal-sdk" | "mock-dev";
    encryptedAt: string;
  } | null;
  walrus?: {
    blobId: string;
    objectId: string | null;
    mode: "walrus" | "mock";
    storedAt: string;
  } | null;
};

const dataDirectory = path.join(process.cwd(), "data");
const submissionsFile = path.join(dataDirectory, "submissions.json");

export async function saveSubmission(submission: Submission) {
  await mkdir(dataDirectory, { recursive: true });

  const submissions = await getSubmissions();
  submissions.push(submission);
  await writeFile(submissionsFile, JSON.stringify(submissions, null, 2), "utf8");
}

export async function updateSubmissionStatus(id: string, status: string) {
  const submissions = await getSubmissions();
  const updated = submissions.map((submission) =>
    submission.id === id
      ? {
          ...submission,
          metadata: {
            ...submission.metadata,
            status,
          },
          timestamps: {
            ...submission.timestamps,
            updatedAt: new Date().toISOString(),
          },
        }
      : submission,
  );

  await writeFile(submissionsFile, JSON.stringify(updated, null, 2), "utf8");
  return updated.find((submission) => submission.id === id) ?? null;
}

export async function getSubmissions() {
  try {
    const contents = await readFile(submissionsFile, "utf8");
    const submissions = JSON.parse(contents) as Partial<Submission>[];
    return submissions.map(normalizeSubmission);
  } catch {
    return [];
  }
}

function normalizeSubmission(submission: Partial<Submission>): Submission {
  const now = new Date().toISOString();

  return {
    id: submission.id ?? "unknown-submission",
    formId: submission.formId ?? "unknown-form",
    submissionType: submission.submissionType ?? "feedback",
    fields: submission.fields ?? {},
    metadata: {
      severity: submission.metadata?.severity ?? "unknown",
      status: submission.metadata?.status ?? "new",
    },
    uploadedMedia: submission.uploadedMedia ?? [],
    timestamps: {
      createdAt: submission.timestamps?.createdAt ?? now,
      updatedAt: submission.timestamps?.updatedAt ?? submission.timestamps?.createdAt ?? now,
    },
    secure: submission.secure ?? false,
    encrypted: submission.encrypted ?? false,
    seal: submission.seal ?? null,
    walrus: submission.walrus ?? null,
  };
}
