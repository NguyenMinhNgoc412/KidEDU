import { manifestSchemaV1 } from "../manifest";
import { MAX_MANIFEST_BYTES, verifyManifest } from "../../verifyManifest";

const pack = {
  id: "pack_basic",
  version: 1,
  sha256: "a".repeat(64),
  byteLength: 2048,
  encryptionKeyId: "key_basic",
  capability: "basic_learning",
  dependencyIds: [] as string[]
};
const manifest = {
  schemaVersion: 1,
  releaseId: "release_test",
  generation: 1,
  minimumAppVersion: "1.0.0",
  publishedAt: "2026-11-16T00:00:00Z",
  packs: [pack]
};
const encode = (value: unknown) => new TextEncoder().encode(JSON.stringify(value));
const signature = new Uint8Array([1]);

describe("manifest verification boundary", () => {
  it("verifies exact bytes before accepting metadata", async () => {
    const bytes = encode(manifest);
    const verify = jest.fn(async () => true);
    expect(await verifyManifest(bytes, signature, { verify })).toEqual(manifest);
    expect(verify).toHaveBeenCalledWith(bytes, signature);
  });

  it("rejects invalid signatures before parsing even malformed JSON", async () => {
    await expect(
      verifyManifest(new Uint8Array([123]), signature, { verify: async () => false })
    ).rejects.toThrow("MANIFEST_SIGNATURE_INVALID");
  });

  it("rejects oversized input without invoking crypto", async () => {
    const verify = jest.fn(async () => true);
    await expect(
      verifyManifest(new Uint8Array(MAX_MANIFEST_BYTES + 1), signature, { verify })
    ).rejects.toThrow("MANIFEST_SIZE_INVALID");
    expect(verify).not.toHaveBeenCalled();
  });

  it("fails closed without exposing adapter error details", async () => {
    await expect(
      verifyManifest(encode(manifest), signature, {
        verify: async () => {
          throw new Error("private adapter diagnostics");
        }
      })
    ).rejects.toThrow("MANIFEST_SIGNATURE_INVALID");
  });

  it("isolates input and verification buffers across asynchronous verification", async () => {
    const bytes = encode(manifest);
    const result = verifyManifest(bytes, signature, {
      verify: async (input) => {
        bytes.fill(0);
        input.fill(0);
        return true;
      }
    });
    expect(await result).toEqual(manifest);
  });

  it.each([
    { ...manifest, schemaVersion: 2 },
    { ...manifest, signedUrl: "https://example.invalid" },
    { ...manifest, packs: [pack, pack] },
    { ...manifest, packs: [{ ...pack, sha256: "invalid" }] },
    { ...manifest, packs: [{ ...pack, dependencyIds: ["pack_missing"] }] },
    { ...manifest, packs: [{ ...pack, dependencyIds: [pack.id] }] },
    {
      ...manifest,
      packs: [
        { ...pack, dependencyIds: ["pack_second"] },
        { ...pack, id: "pack_second", dependencyIds: [pack.id] }
      ]
    },
    {
      ...manifest,
      packs: [
        { ...pack, dependencyIds: ["pack_premium"] },
        { ...pack, id: "pack_premium", capability: "full_learning" }
      ]
    }
  ])("rejects unsupported or inconsistent manifest %#", (value) => {
    expect(manifestSchemaV1.safeParse(value).success).toBe(false);
  });

  it("sanitizes invalid UTF-8 and malformed content errors", async () => {
    for (const bytes of [new Uint8Array([255]), encode({ secret: "untrusted" })])
      await expect(verifyManifest(bytes, signature, { verify: async () => true })).rejects.toThrow(
        "MANIFEST_CONTENT_INVALID"
      );
  });
});
