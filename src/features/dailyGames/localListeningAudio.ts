/* eslint-disable @typescript-eslint/no-require-imports -- Expo bundles these review-only sounds. */
import { Asset } from "expo-asset";
import { cacheBundledArtwork } from "@/features/practice/cacheBundledArtwork";

const samples: Readonly<Record<string, number>> = {
  target_bong: require("../../../assets/vocabulary-fixtures/bong-vi.wav") as number,
  target_gau: require("../../../assets/vocabulary-fixtures/gau-vi.wav") as number,
  target_xe: require("../../../assets/vocabulary-fixtures/xe-vi.wav") as number,
  target_banh: require("../../../assets/vocabulary-fixtures/banh-vi.wav") as number,
  target_sua: require("../../../assets/vocabulary-fixtures/sua-vi.wav") as number,
  target_ly: require("../../../assets/vocabulary-fixtures/ly-vi.wav") as number,
  target_meo: require("../../../assets/vocabulary-fixtures/meo-vi.wav") as number,
  target_cho: require("../../../assets/vocabulary-fixtures/cho-vi.wav") as number,
  target_ca: require("../../../assets/vocabulary-fixtures/ca-vi.wav") as number,
  target_me: require("../../../assets/vocabulary-fixtures/me-vi.wav") as number,
  target_chim: require("../../../assets/vocabulary-fixtures/chim-vi.wav") as number,
  target_ba: require("../../../assets/vocabulary-fixtures/ba-vi.wav") as number,
  target_vit: require("../../../assets/vocabulary-fixtures/vit-vi.wav") as number,
  target_lon: require("../../../assets/vocabulary-fixtures/lon-vi.wav") as number,
  target_bo: require("../../../assets/vocabulary-fixtures/bo-vi.wav") as number,
  target_tho: require("../../../assets/vocabulary-fixtures/tho-vi.wav") as number
};

const prepared = new Map<string, string>();

export function localListeningSample(targetId: string) {
  return prepared.get(targetId);
}

export async function prepareLocalListening(targetIds: readonly string[]) {
  await Promise.all(
    [...new Set(targetIds)].map(async (targetId) => {
      if (prepared.has(targetId)) return;
      const source = samples[targetId];
      if (source === undefined) throw new Error("DAILY_LISTEN_AUDIO_UNAVAILABLE");
      const uri = await cacheBundledArtwork(Asset.fromModule(source));
      prepared.set(targetId, uri);
    })
  );
}
