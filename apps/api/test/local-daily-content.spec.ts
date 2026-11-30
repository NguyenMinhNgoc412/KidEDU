import { LocalDailyContentGateway } from "../src/daily-games/local-daily-content.gateway";

const old = {
  APP_ENV: process.env.APP_ENV,
  C50_LOCAL_DAILY_FIXTURE: process.env.C50_LOCAL_DAILY_FIXTURE
};
afterEach(() => {
  for (const [key, value] of Object.entries(old)) {
    if (value === undefined) delete process.env[key];
    else process.env[key] = value;
  }
});
it.each(["production", "staging", undefined])(
  "rejects the fixture in %s even with the flag",
  (environment) => {
    if (environment === undefined) delete process.env.APP_ENV;
    else process.env.APP_ENV = environment;
    process.env.C50_LOCAL_DAILY_FIXTURE = "1";
    expect(() => new LocalDailyContentGateway()).toThrow("not permitted");
  }
);
it("requires explicit opt-in locally and produces the exact basic/full quotas", () => {
  process.env.APP_ENV = "local";
  delete process.env.C50_LOCAL_DAILY_FIXTURE;
  expect(() => new LocalDailyContentGateway()).toThrow("not permitted");
  process.env.C50_LOCAL_DAILY_FIXTURE = "1";
  const content = new LocalDailyContentGateway();
  expect(content.plan("basic").shadowScreens).toHaveLength(2);
  expect(content.plan("basic").listenRounds).toHaveLength(5);
  expect(content.plan("full").shadowScreens).toHaveLength(5);
  expect(content.plan("full").listenRounds).toHaveLength(12);
  expect(content.plan("full").memoryTargetIds).toHaveLength(5);
  expect(content.rewards().items.every((item) => item.id.startsWith("local_"))).toBe(true);
});

it("adds shaped boards without losing original reward item IDs", () => {
  process.env.APP_ENV = "local";
  process.env.C50_LOCAL_DAILY_FIXTURE = "1";
  const { version, items } = new LocalDailyContentGateway().rewards();
  expect(version).toBe(2);
  expect(new Set(items.map(({ id }) => id)).size).toBe(71);
  expect(items.filter(({ kind }) => kind === "sticker")).toHaveLength(29);
  const counts = { woodland: 8, moon: 7, ocean: 8, dinosaur: 7, garden: 6, space: 6 };
  for (const [theme, count] of Object.entries(counts)) {
    expect(items.filter(({ id }) => id.startsWith(`local_piece_${theme}_`))).toEqual(
      Array.from({ length: count }, (_, index) => ({
        id: `local_piece_${theme}_${index}`,
        kind: "puzzle_piece",
        groups: ["boy", "girl"]
      }))
    );
  }
  expect(items.find(({ id }) => id === "local_sticker_heroes_4")?.groups).toEqual(["boy"]);
  expect(items.find(({ id }) => id === "local_sticker_princesses_4")?.groups).toEqual(["girl"]);
});
