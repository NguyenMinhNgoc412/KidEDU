import { useId } from "react";
import { Image } from "expo-image";
import Svg, { ClipPath, Defs, G, Image as SvgImage, Path, Rect } from "react-native-svg";
import { View } from "react-native";
import { AppText } from "@/components/AppText";
import { RewardScene } from "@/features/practice/RewardArt";
import { rewardName, puzzleNames } from "@/features/practice/rewardCatalog";
import { colors } from "@/theme";
import type { illustratedPuzzles } from "./localRewardIllustrations";
import { illustratedPiece, illustratedSticker } from "./localRewardIllustrations";
import { puzzleSize } from "./puzzleCuts";

/** Explicit local-fixture registry; unknown catalog versions never guess an image. */
export function localRewardName(catalogId: string, version: number, itemId: string) {
  if (catalogId !== "local_daily_rewards" || (version !== 1 && version !== 2)) return null;
  if (/^local_(sticker_(animals|heroes|princesses)_[1-6]|piece_(garden|space)_[0-5])$/.test(itemId))
    return rewardName(itemId.replace(/^local_/, ""));
  if (version !== 2) return null;
  const piece = illustratedPiece(itemId);
  return (
    illustratedSticker(itemId)?.name ??
    (piece ? `Mảnh ${piece.index + 1} · ${piece.puzzle.title}` : null)
  );
}
export function LocalDailyRewardArt({ itemId, size = 72 }: { itemId: string; size?: number }) {
  const clipId = `reward${useId().replace(/[^a-z0-9]/gi, "")}`;
  const sticker = illustratedSticker(itemId);
  if (sticker)
    return (
      <Image source={sticker.art} style={{ width: size, height: size }} contentFit="contain" />
    );
  const piece = illustratedPiece(itemId);
  if (piece) {
    return (
      <Svg width={size} height={size} viewBox={piece.cut.viewBox}>
        <Defs>
          <ClipPath id={clipId}>
            <Path d={piece.cut.path} />
          </ClipPath>
        </Defs>
        <SvgImage
          href={piece.puzzle.art}
          width={puzzleSize}
          height={puzzleSize}
          clipPath={`url(#${clipId})`}
        />
        <Path d={piece.cut.path} fill="none" stroke="#fff7e8" strokeWidth={0.8} />
      </Svg>
    );
  }
  const match = /^local_piece_(garden|space)_([0-5])$/.exec(itemId);
  if (!match) return null;
  const index = Number(match[2]);
  return (
    <Svg
      width={size}
      height={size}
      viewBox={`${((index % 3) * 200) / 3} ${Math.floor(index / 3) * 100} ${200 / 3} 100`}
    >
      <RewardScene puzzle={match[1]!} />
    </Svg>
  );
}

export function IllustratedDailyPuzzle({
  puzzle,
  owned
}: {
  puzzle: (typeof illustratedPuzzles)[number];
  owned: ReadonlySet<string>;
}) {
  const collected = puzzle.cuts.map((_, index) => owned.has(`local_piece_${puzzle.id}_${index}`));
  const count = collected.filter(Boolean).length;
  return (
    <View
      accessible
      accessibilityLabel={`${puzzle.title}: ${count} trên ${puzzle.cuts.length} mảnh`}
      style={{ gap: 12 }}
    >
      <AppText variant="cardTitle">{puzzle.title}</AppText>
      <View style={{ width: "100%", aspectRatio: 1, maxWidth: 420, alignSelf: "center" }}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${puzzleSize} ${puzzleSize}`}>
          <SvgImage href={puzzle.art} width={puzzleSize} height={puzzleSize} />
          {puzzle.cuts.map(({ path }, index) => (
            <Path
              key={index}
              d={path}
              fill={collected[index] ? "none" : colors.surfaceHigh}
              fillOpacity={0.9}
              stroke={collected[index] ? "#fff7e8" : colors.primary}
              strokeWidth={0.65}
              strokeOpacity={collected[index] ? 0.7 : 0.42}
            />
          ))}
        </Svg>
      </View>
      <AppText color="muted">
        {count === puzzle.cuts.length
          ? "Tranh đã đủ rồi!"
          : `Đã có ${count}/${puzzle.cuts.length} mảnh`}
      </AppText>
    </View>
  );
}
export function LocalDailyPuzzle({
  puzzle,
  owned
}: {
  puzzle: "garden" | "space";
  owned: readonly string[];
}) {
  const count = Array.from({ length: 6 }, (_, index) =>
    owned.includes(`local_piece_${puzzle}_${index}`)
  ).filter(Boolean).length;
  return (
    <View
      accessible
      accessibilityLabel={`${puzzleNames[puzzle]}: ${count} trên 6 mảnh`}
      style={{ gap: 12 }}
    >
      <AppText variant="cardTitle">{puzzleNames[puzzle]}</AppText>
      <View style={{ width: "100%", aspectRatio: 1, maxWidth: 420, alignSelf: "center" }}>
        <Svg width="100%" height="100%" viewBox="0 0 200 200">
          <RewardScene puzzle={puzzle} />
          <G>
            {Array.from({ length: 6 }, (_, index) =>
              !owned.includes(`local_piece_${puzzle}_${index}`) ? (
                <Rect
                  key={index}
                  x={((index % 3) * 200) / 3}
                  y={Math.floor(index / 3) * 100}
                  width={200 / 3}
                  height={100}
                  fill={colors.surfaceHigh}
                  stroke={colors.primarySoft}
                  strokeDasharray="5 4"
                />
              ) : null
            )}
          </G>
        </Svg>
      </View>
      <AppText color="muted">{count === 6 ? "Tranh đã đủ rồi!" : `Đã có ${count}/6 mảnh`}</AppText>
    </View>
  );
}
