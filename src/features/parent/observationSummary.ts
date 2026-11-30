import type { components } from "@/api/generated";
import { learningGoals } from "@/features/lessonRuntime/lessonCatalog";

const goals = Object.fromEntries(
  Object.entries(learningGoals).map(([key, goal]) => [`fixture_goal_${key}`, goal.title])
);
const results = {
  independent: "Độc lập",
  supported: "Có hỗ trợ",
  not_yet: "Chưa thực hiện",
  not_observed: "Chưa quan sát"
};

export function observationSummary(item: components["schemas"]["Observation"]) {
  const goal =
    goals[item.goalId] ?? (item.context === "parent_guided" ? "Trong sinh hoạt" : "Trong bài học");
  return `${goal} · ${results[item.result]}`;
}
