import { dailyGamePlanSchemaV1 } from "@/content/contracts/dailyGame";
import { dailyAnimalVocabulary } from "@/features/lessonRuntime/animalVocabulary";
import type { PlayPiece } from "@/content/contracts/playPresentation";

/** Synthetic developer fixture only. Never a published catalog or access grant. */
export const previewTargets: Record<string, PlayPiece> = Object.fromEntries(
  [
    ["bong", "Bóng"],
    ["gau", "Gấu"],
    ["xe", "Xe"],
    ["banh", "Bánh"],
    ["sua", "Sữa"],
    ["meo", "Mèo"],
    ...dailyAnimalVocabulary.map((animal) => [animal.key, animal.label])
  ].map(([id, label]) => [
    `target_${id}`,
    { id: `target_${id}`, label: label!, picture: `item-${id}` }
  ])
) as Record<string, PlayPiece>;
const ids = ["target_bong", "target_gau", "target_xe", "target_banh", "target_sua"];
const animalIds = ["target_meo", ...dailyAnimalVocabulary.map((animal) => `target_${animal.key}`)];

function previewPlan(version: string, listening: string[]) {
  return dailyGamePlanSchemaV1.parse({
    schemaVersion: 1,
    kind: "daily_game",
    contentVersion: version,
    tier: "basic",
    shadowScreens: [ids.slice(0, 3), ids.slice(2, 5)].map((targetIds, index) => ({
      id: `shadow_${index}`,
      targetIds
    })),
    listenRounds: listening.map((targetId, index) => ({
      id: `listen_${index}`,
      targetId,
      optionTargetIds: [
        targetId,
        listening[(index + 1) % listening.length],
        listening[(index + 2) % listening.length]
      ]
    })),
    memoryTargetIds: listening
  });
}
export const localPreviewPlan = previewPlan("local_preview_v1", ids);
export const animalPreviewPlan = previewPlan("local_preview_v2", animalIds);
