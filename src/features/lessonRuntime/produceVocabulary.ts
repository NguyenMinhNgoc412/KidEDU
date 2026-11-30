/* eslint-disable @typescript-eslint/no-require-imports -- Metro bundles review-only media. */
const produce = [
  [
    "cam",
    "cam",
    require("../../../assets/vocabulary-fixtures/produce-cam-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-cam-choose-vi.wav")
  ],
  [
    "tao",
    "táo",
    require("../../../assets/vocabulary-fixtures/produce-tao-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-tao-choose-vi.wav")
  ],
  [
    "chuoi",
    "chuối",
    require("../../../assets/vocabulary-fixtures/produce-chuoi-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-chuoi-choose-vi.wav")
  ],
  [
    "xoai",
    "xoài",
    require("../../../assets/vocabulary-fixtures/produce-xoai-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-xoai-choose-vi.wav")
  ],
  [
    "dua_hau",
    "dưa hấu",
    require("../../../assets/vocabulary-fixtures/produce-dua_hau-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-dua_hau-choose-vi.wav")
  ],
  [
    "nho",
    "nho",
    require("../../../assets/vocabulary-fixtures/produce-nho-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-nho-choose-vi.wav")
  ],
  [
    "le",
    "lê",
    require("../../../assets/vocabulary-fixtures/produce-le-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-le-choose-vi.wav")
  ],
  [
    "oi",
    "ổi",
    require("../../../assets/vocabulary-fixtures/produce-oi-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-oi-choose-vi.wav")
  ],
  [
    "dua",
    "dứa",
    require("../../../assets/vocabulary-fixtures/produce-dua-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-dua-choose-vi.wav")
  ],
  [
    "du_du",
    "đu đủ",
    require("../../../assets/vocabulary-fixtures/produce-du_du-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-du_du-choose-vi.wav")
  ],
  [
    "dau_tay",
    "dâu tây",
    require("../../../assets/vocabulary-fixtures/produce-dau_tay-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-dau_tay-choose-vi.wav")
  ],
  [
    "thanh_long",
    "thanh long",
    require("../../../assets/vocabulary-fixtures/produce-thanh_long-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-thanh_long-choose-vi.wav")
  ],
  [
    "mit",
    "mít",
    require("../../../assets/vocabulary-fixtures/produce-mit-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-mit-choose-vi.wav")
  ],
  [
    "bo_qua",
    "bơ",
    require("../../../assets/vocabulary-fixtures/produce-bo_qua-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-bo_qua-choose-vi.wav")
  ],
  [
    "ca_rot",
    "cà rốt",
    require("../../../assets/vocabulary-fixtures/produce-ca_rot-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-ca_rot-choose-vi.wav")
  ],
  [
    "khoai_tay",
    "khoai tây",
    require("../../../assets/vocabulary-fixtures/produce-khoai_tay-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-khoai_tay-choose-vi.wav")
  ],
  [
    "ca_chua",
    "cà chua",
    require("../../../assets/vocabulary-fixtures/produce-ca_chua-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-ca_chua-choose-vi.wav")
  ],
  [
    "bi_do",
    "bí đỏ",
    require("../../../assets/vocabulary-fixtures/produce-bi_do-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-bi_do-choose-vi.wav")
  ],
  [
    "bap_cai",
    "bắp cải",
    require("../../../assets/vocabulary-fixtures/produce-bap_cai-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-bap_cai-choose-vi.wav")
  ],
  [
    "dua_chuot",
    "dưa chuột",
    require("../../../assets/vocabulary-fixtures/produce-dua_chuot-v1.jpg"),
    require("../../../assets/vocabulary-fixtures/produce-dua_chuot-choose-vi.wav")
  ]
] as const;

export const produceVocabulary = produce.map(([key, label, illustration, instruction]) => ({
  key: `produce_${key}`,
  label,
  itemId: `item-produce-${key}`,
  illustration: illustration as number,
  instruction: instruction as number
}));

export const produceSampleLessons = produceVocabulary.map((item) => ({
  id: `fixture_lesson_${item.key}`,
  goal: "recognition" as const,
  activityType: "recognition" as const,
  title: `Tìm hình ${item.label}`,
  itemId: item.itemId,
  object: item.label,
  response: item.label,
  preparation: "Cùng nhìn hình. Cho con nghe rồi chờ con chỉ hoặc chọn.",
  context: "Khi đi chợ, chuẩn bị bữa ăn hoặc xem sách tranh cùng người lớn.",
  search: item.key.replace("produce_", "").replaceAll("_", " ")
}));
