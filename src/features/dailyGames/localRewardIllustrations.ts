/* eslint-disable @typescript-eslint/no-require-imports -- Metro needs literal local assets. */
import { puzzleCuts } from "./puzzleCuts";

export const illustratedPuzzles = [
  {
    id: "woodland",
    title: "Vườn thú nhỏ",
    art: require("../../../assets/local-rewards/scene-woodland.jpg") as number,
    cuts: puzzleCuts([
      [12, 18],
      [39, 11],
      [72, 22],
      [92, 12],
      [24, 52],
      [58, 53],
      [12, 88],
      [79, 85]
    ])
  },
  {
    id: "moon",
    title: "Chạm tới Mặt Trăng",
    art: require("../../../assets/local-rewards/scene-moon.jpg") as number,
    cuts: puzzleCuts([
      [13, 16],
      [57, 13],
      [87, 24],
      [29, 48],
      [65, 52],
      [16, 83],
      [81, 84]
    ])
  },
  {
    id: "ocean",
    title: "Vườn san hô",
    art: require("../../../assets/local-rewards/scene-ocean.jpg") as number,
    cuts: puzzleCuts([
      [15, 16],
      [49, 12],
      [82, 19],
      [27, 43],
      [69, 51],
      [13, 81],
      [47, 85],
      [87, 84]
    ])
  },
  {
    id: "dinosaur",
    title: "Thung lũng khủng long",
    art: require("../../../assets/local-rewards/scene-dinosaur.jpg") as number,
    cuts: puzzleCuts([
      [17, 15],
      [52, 18],
      [87, 17],
      [10, 59],
      [43, 51],
      [72, 61],
      [48, 87]
    ])
  }
];

const stickers = {
  local_sticker_animals_1: {
    name: "Mèo",
    theme: "Động vật",
    art: require("../../../assets/local-rewards/sticker-cat.png") as number
  },
  local_sticker_animals_2: {
    name: "Chó",
    theme: "Động vật",
    art: require("../../../assets/local-rewards/sticker-dog.png") as number
  },
  local_sticker_animals_3: {
    name: "Thỏ",
    theme: "Động vật",
    art: require("../../../assets/local-rewards/sticker-rabbit.png") as number
  },
  local_sticker_animals_4: {
    name: "Cá",
    theme: "Động vật",
    art: require("../../../assets/local-rewards/sticker-fish.png") as number
  },
  local_sticker_animals_5: {
    name: "Chim",
    theme: "Động vật",
    art: require("../../../assets/local-rewards/sticker-bird.png") as number
  },
  local_sticker_animals_6: {
    name: "Rùa",
    theme: "Động vật",
    art: require("../../../assets/local-rewards/sticker-turtle.png") as number
  },
  local_sticker_heroes_1: {
    name: "Tia chớp",
    theme: "Siêu nhân",
    art: require("../../../assets/local-rewards/sticker-lightning.png") as number
  },
  local_sticker_heroes_2: {
    name: "Khiên dũng cảm",
    theme: "Siêu nhân",
    art: require("../../../assets/local-rewards/sticker-shield.png") as number
  },
  local_sticker_heroes_3: {
    name: "Siêu nhân xanh",
    theme: "Siêu nhân",
    art: require("../../../assets/local-rewards/sticker-hero.png") as number
  },
  local_sticker_heroes_4: {
    name: "Tên lửa",
    theme: "Siêu nhân",
    art: require("../../../assets/local-rewards/sticker-rocket.png") as number
  },
  local_sticker_heroes_5: {
    name: "Ngôi sao",
    theme: "Siêu nhân",
    art: require("../../../assets/local-rewards/sticker-star.png") as number
  },
  local_sticker_heroes_6: {
    name: "Người bạn thép",
    theme: "Siêu nhân",
    art: require("../../../assets/local-rewards/sticker-robot.png") as number
  },
  local_sticker_princesses_1: {
    name: "Vương miện",
    theme: "Công chúa",
    art: require("../../../assets/local-rewards/sticker-crown.png") as number
  },
  local_sticker_princesses_2: {
    name: "Lâu đài",
    theme: "Công chúa",
    art: require("../../../assets/local-rewards/sticker-castle.png") as number
  },
  local_sticker_princesses_3: {
    name: "Hoa xinh",
    theme: "Công chúa",
    art: require("../../../assets/local-rewards/sticker-flower.png") as number
  },
  local_sticker_princesses_4: {
    name: "Công chúa",
    theme: "Công chúa",
    art: require("../../../assets/local-rewards/sticker-princess.png") as number
  },
  local_sticker_princesses_5: {
    name: "Đũa phép",
    theme: "Công chúa",
    art: require("../../../assets/local-rewards/sticker-wand.png") as number
  },
  local_sticker_princesses_6: {
    name: "Trái tim",
    theme: "Công chúa",
    art: require("../../../assets/local-rewards/sticker-heart.png") as number
  },
  local_sticker_wildlife_1: {
    name: "Cáo con",
    theme: "Động vật",
    art: require("../../../assets/local-rewards/sticker-fox.png") as number
  },
  local_sticker_ocean_1: {
    name: "Cá voi",
    theme: "Đại dương",
    art: require("../../../assets/local-rewards/sticker-whale.png") as number
  },
  local_sticker_ocean_2: {
    name: "Rùa biển",
    theme: "Đại dương",
    art: require("../../../assets/local-rewards/sticker-turtle.png") as number
  },
  local_sticker_ocean_3: {
    name: "Bạch tuộc",
    theme: "Đại dương",
    art: require("../../../assets/local-rewards/sticker-octopus.png") as number
  },
  local_sticker_ocean_4: {
    name: "Cá ngựa",
    theme: "Đại dương",
    art: require("../../../assets/local-rewards/sticker-seahorse.png") as number
  },
  local_sticker_cosmos_1: {
    name: "Phi hành gia",
    theme: "Vũ trụ",
    art: require("../../../assets/local-rewards/sticker-astronaut.png") as number
  },
  local_sticker_cosmos_2: {
    name: "Hành tinh có vành",
    theme: "Vũ trụ",
    art: require("../../../assets/local-rewards/sticker-planet.png") as number
  },
  local_sticker_cosmos_3: {
    name: "Sao chổi",
    theme: "Vũ trụ",
    art: require("../../../assets/local-rewards/sticker-comet.png") as number
  },
  local_sticker_dinosaur_1: {
    name: "Khủng long xanh",
    theme: "Khủng long",
    art: require("../../../assets/local-rewards/sticker-dino.png") as number
  },
  local_sticker_dinosaur_2: {
    name: "Khủng long ba sừng",
    theme: "Khủng long",
    art: require("../../../assets/local-rewards/sticker-triceratops.png") as number
  },
  local_sticker_orchard_1: {
    name: "Quả dâu",
    theme: "Vườn trái cây",
    art: require("../../../assets/local-rewards/sticker-strawberry.png") as number
  }
} satisfies Record<string, { name: string; theme: string; art: number }>;

export function illustratedSticker(itemId: string) {
  return (stickers as Partial<Record<string, (typeof stickers)[keyof typeof stickers]>>)[itemId];
}

export function illustratedPiece(itemId: string) {
  const match = /^local_piece_([a-z]+)_(\d+)$/.exec(itemId);
  if (!match) return;
  const puzzle = illustratedPuzzles.find(({ id }) => id === match[1]);
  const index = Number(match[2]);
  const cut = puzzle?.cuts[index];
  if (puzzle && cut) return { puzzle, cut, index };
}
