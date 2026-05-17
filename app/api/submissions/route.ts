import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { getSubmissions, saveSubmission, type UploadedMedia } from "@/lib/submissions";
import { uploadFileToWalrus, uploadJSONToWalrus } from "@/lib/walrus";
import type { SealEncryptedPayload } from "@/lib/seal";

export const runtime = "nodejs";

function asString(value: FormDataEntryValue | null) {
  return typeof value === "string" ? value : "";
}

function safeFileName(name: string) {
  return name.replace(/[^a-zA-Z0-9._-]/g, "-");
}

export async function POST(request: Request) {
  const formData = await request.formData();
  const secure = asString(formData.get("secure")) === "true";
  const encryptedPayloadRaw = asString(formData.get("encryptedPayload"));
  const encryptedPayload = encryptedPayloadRaw
    ? (JSON.parse(encryptedPayloadRaw) as SealEncryptedPayload)
    : null;
  const now = new Date().toISOString();
  const id = crypto.randomUUID();
  const uploadDirectory = path.join(process.cwd(), "data", "uploads", id);

  const uploadedMedia: UploadedMedia[] = [];
  const files = formData
    .getAll("media")
    .filter((entry): entry is File => entry instanceof File && entry.size > 0);

  if (files.length > 0) {
    await mkdir(uploadDirectory, { recursive: true });

    for (const file of files) {
      if (file.size === 0) {
        continue;
      }

      const storedName = `${crypto.randomUUID()}-${safeFileName(file.name)}`;
      const bytes = Buffer.from(await file.arrayBuffer());
      const filePath = path.join(uploadDirectory, storedName);

      await writeFile(filePath, bytes);
      // TODO: Encrypted media handling for screenshots/videos:
      // Encrypt secure media client-side with Seal-compatible keys before Walrus
      // upload. Until that path exists, secure media remains local-only so raw
      // files are never pushed to public Walrus blobs.
      const walrus = secure ? undefined : await uploadFileToWalrus(file);

      uploadedMedia.push({
        originalName: file.name,
        storedName,
        mimeType: file.type,
        size: file.size,
        path: path.relative(process.cwd(), filePath).replaceAll(path.sep, "/"),
        walrus,
      });
    }
  }

  const submissionPayload = {
    id,
    formId: asString(formData.get("formId")),
    submissionType: asString(formData.get("submissionType")) || "feedback",
    fields: {
      improveNext: secure ? "[encrypted]" : asString(formData.get("improveNext")),
      confusing: secure ? "[encrypted]" : asString(formData.get("confusing")),
      keepAsIs: secure ? "[encrypted]" : asString(formData.get("keepAsIs")),
      productArea: secure ? "[encrypted]" : asString(formData.get("productArea")),
      tags: secure ? "[encrypted]" : formData.getAll("tags").map(String).join(", "),
      rating: secure ? "[encrypted]" : asString(formData.get("rating")),
      referenceUrl: secure ? "[encrypted]" : asString(formData.get("referenceUrl")),
    },
    metadata: {
      severity: asString(formData.get("severity")) || "medium",
      status: "new",
    },
    uploadedMedia,
    timestamps: {
      createdAt: now,
      updatedAt: now,
    },
    secure,
    encrypted: secure,
  };

  if (secure && !encryptedPayload) {
    return Response.json({ error: "Secure submissions require encrypted payloads." }, { status: 400 });
  }

  const walrus = secure
    ? await uploadJSONToWalrus(encryptedPayload)
    : await uploadJSONToWalrus({
          ...submissionPayload,
          uploadedMedia: uploadedMedia.map((media) => ({
            originalName: media.originalName,
            storedName: media.storedName,
            mimeType: media.mimeType,
            size: media.size,
            walrus: media.walrus,
          })),
        });

  const submission = {
    ...submissionPayload,
    walrus,
    seal: secure
      ? {
          algorithm: encryptedPayload?.algorithm ?? "mock-dev",
          encryptedAt: encryptedPayload?.encryptedAt ?? now,
        }
      : null,
  };

  await saveSubmission(submission);

  return Response.json({ submission }, { status: 201 });
}

export async function GET() {
  return Response.json({ submissions: await getSubmissions() });
}
