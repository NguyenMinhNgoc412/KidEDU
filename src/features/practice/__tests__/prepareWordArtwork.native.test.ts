import { Asset } from "expo-asset";
import { Image } from "expo-image";
import { Platform } from "react-native";
import { prepareWordArtwork, wordArtworkSource } from "../prepareWordArtwork";

jest.mock("expo-asset", () => ({ Asset: { fromModule: jest.fn() } }));
jest.mock("expo-image", () => ({ Image: { prefetch: jest.fn(), loadAsync: jest.fn() } }));
const fromModule = jest.mocked(Asset.fromModule);
const prefetch = jest.mocked(Image.prefetch);
const loadAsync = jest.mocked(Image.loadAsync);
beforeEach(() => {
  jest.clearAllMocks();
  fromModule.mockReturnValue({
    localUri: "file:///bundled.png",
    downloadAsync: async () => ({ localUri: "file:///bundled.png" })
  } as unknown as Asset);
  prefetch.mockResolvedValue(true);
});
it("prepares a repeated picture once and gives both renderers the local cached URI", async () => {
  await prepareWordArtwork(["item-bong", "item-bong"]);
  expect(fromModule).toHaveBeenCalledTimes(1);
  expect(prefetch).toHaveBeenCalledWith("file:///bundled.png", "memory-disk");
  expect(wordArtworkSource("item-bong")).toEqual({ uri: "file:///bundled.png" });
});
it("rejects failed warmup and allows a subsequent retry", async () => {
  prefetch.mockResolvedValueOnce(false);
  await expect(prepareWordArtwork(["item-gau"])).rejects.toThrow("VISUAL_UNAVAILABLE");
  await expect(prepareWordArtwork(["item-gau"])).resolves.toBeUndefined();
});
it("rejects unknown art instead of admitting an empty activity", async () => {
  await expect(prepareWordArtwork(["unknown"])).rejects.toThrow("VISUAL_UNAVAILABLE");
});

it("decodes bundled file artwork on Android before admitting it to a game", async () => {
  const os = jest.replaceProperty(Platform, "OS", "android");
  try {
    prefetch.mockResolvedValueOnce(false);
    loadAsync.mockResolvedValueOnce({} as Awaited<ReturnType<typeof Image.loadAsync>>);
    await expect(prepareWordArtwork(["item-xe"])).resolves.toBeUndefined();
    expect(loadAsync).toHaveBeenCalledWith({ uri: "file:///bundled.png" });
    expect(prefetch).not.toHaveBeenCalled();
    expect(wordArtworkSource("item-xe")).toEqual({ uri: "file:///bundled.png" });
  } finally {
    os.restore();
  }
});
