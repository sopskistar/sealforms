export type SealEncryptedPayload = {
  algorithm: "seal-sdk" | "mock-dev";
  ciphertext: string;
  encryptedAt: string;
};

function bytesToBase64(bytes: Uint8Array) {
  if (typeof window === "undefined") {
    return Buffer.from(bytes).toString("base64");
  }

  return btoa(String.fromCharCode(...bytes));
}

function base64ToBytes(value: string) {
  if (typeof window === "undefined") {
    return new Uint8Array(Buffer.from(value, "base64"));
  }

  return Uint8Array.from(atob(value), (character) => character.charCodeAt(0));
}

export async function encryptSubmissionWithSeal(data: unknown): Promise<SealEncryptedPayload> {
  const encoded = new TextEncoder().encode(JSON.stringify(data));

  // TODO: Seal SDK setup:
  // Initialize @mysten/seal's SealClient here using configured key-server IDs,
  // package ID, policy ID, threshold, and Sui client settings once available.
  //
  // TODO: Sui access policy:
  // Replace the mock branch with client.encrypt({ threshold, packageId, id, data })
  // after deploying the Move access-policy package that governs decryption.
  return {
    algorithm: "mock-dev",
    ciphertext: bytesToBase64(encoded),
    encryptedAt: new Date().toISOString(),
  };
}

export async function decryptSubmissionWithSeal(encryptedData: SealEncryptedPayload) {
  // TODO: Admin-only decrypt permissions:
  // For real Seal, build a transaction that calls the deployed seal_approve*
  // policy function, obtain a session key, and only allow authorized admins to
  // request threshold decryption keys before calling client.decrypt(...).
  const decoded = new TextDecoder().decode(base64ToBytes(encryptedData.ciphertext));
  return JSON.parse(decoded) as unknown;
}
