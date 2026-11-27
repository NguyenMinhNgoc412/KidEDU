import { manifestSchemaV1, type ManifestV1 } from "./contracts/manifest";

export interface ManifestSignatureVerifier {
  // Implementations resolve an allowlisted trusted key; never trust an embedded key.
  verify(payload: Uint8Array, signature: Uint8Array): Promise<boolean>;
}

export const MAX_MANIFEST_BYTES = 256 * 1024;

/** Verifies metadata only. This does not grant entitlement or install a pack. */
export async function verifyManifest(
  payload: Uint8Array,
  signature: Uint8Array,
  verifier: ManifestSignatureVerifier
): Promise<ManifestV1> {
  if (payload.byteLength === 0 || payload.byteLength > MAX_MANIFEST_BYTES)
    throw new Error("MANIFEST_SIZE_INVALID");
  if (signature.byteLength === 0 || signature.byteLength > 1024)
    throw new Error("MANIFEST_SIGNATURE_INVALID");
  // Own the buffers across await: caller/adapter mutations cannot change parsed bytes.
  const bytes = payload.slice();
  const detachedSignature = signature.slice();
  let valid: boolean;
  try {
    valid = await verifier.verify(bytes.slice(), detachedSignature);
  } catch {
    throw new Error("MANIFEST_SIGNATURE_INVALID");
  }
  if (valid !== true) throw new Error("MANIFEST_SIGNATURE_INVALID");
  try {
    const decoded = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return manifestSchemaV1.parse(JSON.parse(decoded) as unknown);
  } catch {
    // Do not echo untrusted content, keys, URLs, or parser diagnostics into logs/UI.
    throw new Error("MANIFEST_CONTENT_INVALID");
  }
}
