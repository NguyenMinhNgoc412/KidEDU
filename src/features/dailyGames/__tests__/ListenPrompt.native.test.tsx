import { fireEvent, render } from "@testing-library/react-native";
import { AppState } from "react-native";

import { ListenPrompt } from "../ListenPrompt";

const mockPlayer = {
  replace: jest.fn(),
  pause: jest.fn(),
  seekTo: jest.fn(async () => undefined),
  play: jest.fn()
};

jest.mock("expo-audio", () => ({
  useAudioPlayer: () => mockPlayer,
  useAudioPlayerStatus: () => ({ isLoaded: true, playing: false })
}));

const initialAppState = AppState.currentState;

beforeEach(() => {
  AppState.currentState = "active";
});

afterEach(() => {
  AppState.currentState = initialAppState;
});

it("replaces the prepared sample between rounds and waits for a tap to play it", async () => {
  const screen = await render(<ListenPrompt source="file:///bong.wav" paused={false} />);
  await screen.rerender(<ListenPrompt source="file:///gau.wav" paused={false} />);

  expect(mockPlayer.replace.mock.calls).toEqual([["file:///bong.wav"], ["file:///gau.wav"]]);
  expect(mockPlayer.play).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole("button", { name: "Nghe lại" }));
  expect(mockPlayer.seekTo).toHaveBeenCalledWith(0);
  expect(mockPlayer.play).toHaveBeenCalledTimes(1);
});
