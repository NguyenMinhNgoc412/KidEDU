/* eslint-disable @typescript-eslint/no-require-imports -- Metro bundles the local review assets. */
const animals = [
  [
    "cho",
    "chó",
    require("../../../assets/default-media/item-cho/illustration-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/cho-choose-vi.wav")
  ],
  [
    "meo",
    "mèo",
    require("../../../assets/default-media/item-meo/illustration-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/meo-choose-vi.wav")
  ],
  [
    "ga",
    "gà",
    require("../../../assets/default-media/item-ga/illustration-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/ga-choose-vi.wav")
  ],
  [
    "vit",
    "vịt",
    require("../../../assets/vocabulary-fixtures/vit-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/vit-choose-vi.wav")
  ],
  [
    "ngan",
    "ngan",
    require("../../../assets/vocabulary-fixtures/ngan-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/ngan-choose-vi.wav")
  ],
  [
    "ngong",
    "ngỗng",
    require("../../../assets/vocabulary-fixtures/ngong-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/ngong-choose-vi.wav")
  ],
  [
    "lon",
    "lợn",
    require("../../../assets/vocabulary-fixtures/lon-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/lon-choose-vi.wav")
  ],
  [
    "bo",
    "bò",
    require("../../../assets/vocabulary-fixtures/bo-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/bo-choose-vi.wav")
  ],
  [
    "trau",
    "trâu",
    require("../../../assets/vocabulary-fixtures/trau-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/trau-choose-vi.wav")
  ],
  [
    "de",
    "dê",
    require("../../../assets/vocabulary-fixtures/de-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/de-choose-vi.wav")
  ],
  [
    "cuu",
    "cừu",
    require("../../../assets/vocabulary-fixtures/cuu-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/cuu-choose-vi.wav")
  ],
  [
    "ngua",
    "ngựa",
    require("../../../assets/vocabulary-fixtures/ngua-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/ngua-choose-vi.wav")
  ],
  [
    "tho",
    "thỏ",
    require("../../../assets/vocabulary-fixtures/tho-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/tho-choose-vi.wav")
  ],
  [
    "chuot",
    "chuột",
    require("../../../assets/vocabulary-fixtures/chuot-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/chuot-choose-vi.wav")
  ],
  [
    "chim_se",
    "chim sẻ",
    require("../../../assets/vocabulary-fixtures/chim_se-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/chim_se-choose-vi.wav")
  ],
  [
    "ca_vang",
    "cá vàng",
    require("../../../assets/vocabulary-fixtures/ca_vang-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/ca_vang-choose-vi.wav")
  ],
  [
    "buom",
    "bướm",
    require("../../../assets/vocabulary-fixtures/buom-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/buom-choose-vi.wav")
  ],
  [
    "ong",
    "ong",
    require("../../../assets/vocabulary-fixtures/ong-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/ong-choose-vi.wav")
  ],
  [
    "kien",
    "kiến",
    require("../../../assets/vocabulary-fixtures/kien-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/kien-choose-vi.wav")
  ],
  [
    "oc_sen",
    "ốc sên",
    require("../../../assets/vocabulary-fixtures/oc_sen-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/oc_sen-choose-vi.wav")
  ]
] as const;

export const animalVocabulary = animals.map(([key, label, illustration, instruction]) => ({
  key,
  label,
  search: key.replaceAll("_", " "),
  itemId: `item-${key}`,
  illustration: illustration as number,
  instruction: instruction as number
}));

export const dailyAnimalVocabulary = animalVocabulary.filter(
  (animal): animal is typeof animal & { key: "vit" | "lon" | "bo" | "tho" } =>
    animal.key === "vit" || animal.key === "lon" || animal.key === "bo" || animal.key === "tho"
);

export function animalVocabularyItem(itemId: string) {
  return animalVocabulary.find((animal) => animal.itemId === itemId);
}

export const animalLessonPreparation =
  "Cùng con nhìn hình. Cho con nghe tên rồi chờ con chỉ hoặc chọn.";
export const animalSampleLessons = animalVocabulary.map((animal) => ({
  id: `fixture_lesson_animal_${animal.key}`,
  goal: "recognition" as const,
  activityType: "recognition" as const,
  title: `Tìm hình con ${animal.label}`,
  itemId: animal.itemId,
  object: `con ${animal.label}`,
  response: animal.label,
  preparation: animalLessonPreparation,
  context: `Khi cùng xem sách hoặc tình cờ nhìn thấy con ${animal.label}.`,
  search: animal.search
}));
