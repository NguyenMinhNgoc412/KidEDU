import { z } from "zod";

const id = z.string().regex(/^[a-z][a-z0-9_]{2,79}$/);
const hash = z.string().regex(/^[a-f0-9]{64}$/);
const positiveInteger = z.number().int().positive().max(Number.MAX_SAFE_INTEGER);

// Candidate wire contract; no URLs, provider identifiers, or key material.
export const manifestSchemaV1 = z
  .strictObject({
    schemaVersion: z.literal(1),
    releaseId: id,
    generation: positiveInteger,
    minimumAppVersion: z.string().regex(/^\d{1,5}\.\d{1,5}\.\d{1,5}$/),
    publishedAt: z.iso.datetime(),
    packs: z
      .array(
        z.strictObject({
          id,
          version: positiveInteger,
          sha256: hash,
          byteLength: positiveInteger,
          encryptionKeyId: id,
          capability: z.enum(["basic_learning", "full_learning"]),
          dependencyIds: z.array(id).max(64)
        })
      )
      .min(1)
      .max(256)
  })
  .superRefine((manifest, context) => {
    const packs = new Map(manifest.packs.map((pack) => [pack.id, pack]));
    if (packs.size !== manifest.packs.length)
      context.addIssue({ code: "custom", message: "Duplicate pack ID" });
    for (const pack of manifest.packs) {
      if (new Set(pack.dependencyIds).size !== pack.dependencyIds.length)
        context.addIssue({ code: "custom", message: "Duplicate dependency" });
      for (const dependency of pack.dependencyIds) {
        const target = packs.get(dependency);
        if (!target || dependency === pack.id)
          context.addIssue({ code: "custom", message: "Invalid dependency" });
        if (pack.capability === "basic_learning" && target?.capability === "full_learning")
          context.addIssue({ code: "custom", message: "Basic pack requires premium dependency" });
      }
    }
    const visiting = new Set<string>();
    const visited = new Set<string>();
    const visit = (packId: string): boolean => {
      if (visiting.has(packId)) return false;
      if (visited.has(packId)) return true;
      visiting.add(packId);
      for (const dependency of packs.get(packId)?.dependencyIds ?? []) {
        if (!visit(dependency)) return false;
      }
      visiting.delete(packId);
      visited.add(packId);
      return true;
    };
    if ([...packs.keys()].some((packId) => !visit(packId)))
      context.addIssue({ code: "custom", message: "Dependency cycle" });
  });

export type ManifestV1 = z.infer<typeof manifestSchemaV1>;
