import { render } from "@testing-library/react-native";
import { IllustratedDailyPuzzle, localRewardName } from "../LocalDailyRewardArt";
import { illustratedPuzzles } from "../localRewardIllustrations";

it("preserves older reward labels and renders every piece ID in the local expansion", async () => {
  expect(localRewardName("local_daily_rewards", 1, "local_sticker_heroes_4")).toBe("Tên lửa");
  expect(localRewardName("local_daily_rewards", 1, "local_piece_space_5")).toBe(
    "Mảnh 6 · Chuyến đi vũ trụ"
  );
  expect(localRewardName("local_daily_rewards", 2, "local_sticker_ocean_1")).toBe("Cá voi");
  expect(localRewardName("local_daily_rewards", 1, "local_sticker_ocean_1")).toBeNull();
  expect(illustratedPuzzles.map(({ cuts }) => cuts.length)).toEqual([8, 7, 8, 7]);
  for (const puzzle of illustratedPuzzles) {
    expect(new Set(puzzle.cuts.map(({ path }) => path)).size).toBe(puzzle.cuts.length);
    for (const [index, cut] of puzzle.cuts.entries()) {
      expect(cut.path).toContain(" Q");
      expect(localRewardName("local_daily_rewards", 2, `local_piece_${puzzle.id}_${index}`)).toBe(
        `Mảnh ${index + 1} · ${puzzle.title}`
      );
    }
  }
  const screen = await render(
    <IllustratedDailyPuzzle
      puzzle={illustratedPuzzles[0]!}
      owned={new Set(["local_piece_woodland_7"])}
    />
  );
  expect(screen.getByLabelText("Vườn thú nhỏ: 1 trên 8 mảnh")).toBeOnTheScreen();
});
