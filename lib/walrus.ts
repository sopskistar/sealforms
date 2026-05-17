import { createHash } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

export type WalrusUploadResult = {
  blobId: string;
  objectId: string | null;
  mode: "walrus" | "mock";
  storedAt: string;
};

const publisherUrl = process.env.NEXT_PUBLIC_WALRUS_PUBLISHER_URL;
const aggregatorUrl = process.env.NEXT_PUBLIC_WALRUS_AGGREGATOR_URL;
const mockDirectory = path.join(process.cwd(), "data", "walrus-mock");

function normalizeWalrusResponse(payload: {
  newlyCreated?: { blobObject?: { blobId?: string; id?: string } };
  alreadyCertified?: { blobId?: string };
}) {
  const blobId = payload.newlyCreated?.blobObject?.blobId ?? payload.alreadyCertified?.blobId;
  const objectId = payload.newlyCreated?.blobObject?.id ?? null;

  if (!blobId) {
    throw new Error("Walrus publisher response did not include a blob ID.");
  }

  return { blobId, objectId };
}

async function writeMockBlob(bytes: Uint8Array) {
  const blobId = createHash("sha256").update(bytes).digest("base64url");
  const objectId = `mock-${createHash("sha256").update(`object:${blobId}`).digest("hex").slice(0, 32)}`;

  await mkdir(mockDirectory, { recursive: true });
  await writeFile(path.join(mockDirectory, blobId), bytes);

  return {
    blobId,
    objectId,
    mode: "mock" as const,
    storedAt: new Date().toISOString(),
  };
}

async function uploadBytesToWalrus(bytes: Uint8Array, contentType: string) {
  if (!publisherUrl) {
    return writeMockBlob(bytes);
  }

  // TODO: If SealForms needs wallet-paid uploads instead of a publisher relay,
  // connect the real @mysten/walrus TypeScript SDK here and provide the Sui/Walrus
  // client setup plus upload relay configuration from environment variables.
  const response = await fetch(`${publisherUrl.replace(/\/$/, "")}/v1/blobs?epochs=1`, {
    method: "PUT",
    headers: {
      "Content-Type": contentType,
    },
    body: Buffer.from(bytes),
  });

  if (!response.ok) {
    throw new Error(`Walrus upload failed with status ${response.status}.`);
  }

  const payload = (await response.json()) as Parameters<typeof normalizeWalrusResponse>[0];
  const { blobId, objectId } = normalizeWalrusResponse(payload);

  return {
    blobId,
    objectId,
    mode: "walrus" as const,
    storedAt: new Date().toISOString(),
  };
}

export async function uploadJSONToWalrus(data: unknown) {
  const bytes = new TextEncoder().encode(JSON.stringify(data));
  return uploadBytesToWalrus(bytes, "application/json");
}

export async function uploadFileToWalrus(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer());
  return uploadBytesToWalrus(bytes, file.type || "application/octet-stream");
}

export async function readWalrusBlob(blobId: string) {
  if (!aggregatorUrl) {
    return readFile(path.join(mockDirectory, blobId));
  }

  // TODO: If SealForms needs direct SDK reads, connect the official Walrus
  // TypeScript SDK here. Until then, the aggregator endpoint is the pragmatic
  // HTTP read path once NEXT_PUBLIC_WALRUS_AGGREGATOR_URL is configured.
  const response = await fetch(`${aggregatorUrl.replace(/\/$/, "")}/v1/blobs/${blobId}`);

  if (!response.ok) {
    throw new Error(`Walrus read failed with status ${response.status}.`);
  }

  return Buffer.from(await response.arrayBuffer());
}
