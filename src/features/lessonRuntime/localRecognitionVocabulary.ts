import { seedDecks } from "@/data/seedData";
import { animalVocabulary } from "./animalVocabulary";
import { produceVocabulary } from "./produceVocabulary";
import {
  expandedVocabularyTopics,
  type ExpandedVocabularyItem
} from "./expandedVocabulary.generated";

const groups: readonly (readonly ExpandedVocabularyItem[])[] = [
  animalVocabulary,
  produceVocabulary,
  ...expandedVocabularyTopics.map(({ items }) => items)
];
export const localRecognitionVocabulary = groups.flat();
const groupByItem = new Map(
  groups.flatMap((group) => group.map((item, index) => [item.itemId, { group, index }] as const))
);

export function localRecognitionItem(itemId: string) {
  const match = groupByItem.get(itemId);
  return match?.group[match.index];
}

export function localRecognitionChoices(itemId: string) {
  const match = groupByItem.get(itemId);
  if (!match) return [];
  const { group, index } = match;
  return [0, 5, 11].map((offset) => group[(index + offset) % group.length]!);
}

const topicTransfer: Partial<Record<string, string>> = {
  "sample-topic-04": "Cùng xem ảnh gia đình và để người lớn nói rõ người trong ảnh là ai.",
  "sample-topic-16":
    "Nói về cảm xúc của nhân vật trong sách. Hỏi trẻ cảm thấy thế nào và lắng nghe.",
  "sample-topic-18": "Cùng xem tranh hoặc mô hình đường phố ở nơi an toàn.",
  "sample-topic-22":
    "Dùng tranh hoặc tình huống đóng vai với người lớn. Tránh dùng đồ vật và tình huống nguy hiểm thật.",
  "sample-topic-26":
    "Cùng xem tranh hoặc video minh họa. Người lớn điều phối nếu thực hành một ví dụ an toàn."
};

export const expandedSampleLessons = expandedVocabularyTopics.flatMap(({ id, items }) =>
  items.map((item) => ({
    id: `fixture_lesson_${item.key}`,
    goal: "recognition" as const,
    activityType: "recognition" as const,
    title:
      item.itemId === "item-topic-03-12"
        ? "Chọn hình tròn"
        : item.label.startsWith("hình ")
          ? `Tìm ${item.label}`
          : `Tìm hình ${item.label}`,
    itemId: item.itemId,
    object: item.label,
    response: item.label,
    preparation: "Cùng nhìn hình. Cho con nghe rồi chờ con chỉ hoặc chọn.",
    context:
      topicTransfer[id] ??
      "Cùng xem sách tranh hoặc tìm ví dụ phù hợp trong sinh hoạt với người lớn.",
    search: item.label
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replaceAll("đ", "d")
  }))
);

export const localLessonTopics = [
  ...seedDecks.map(({ id, title, itemIds }) => ({
    id,
    title,
    itemIds:
      id === "deck-animals" ? [...itemIds, ...animalVocabulary.map((item) => item.itemId)] : itemIds
  })),
  {
    id: "sample-produce",
    title: "Trái cây và rau củ",
    itemIds: produceVocabulary.map((item) => item.itemId)
  },
  ...expandedVocabularyTopics.map(({ id, title, items }) => ({
    id,
    title,
    itemIds: items.map((item) => item.itemId)
  }))
];
