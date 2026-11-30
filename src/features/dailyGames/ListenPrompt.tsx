import { useEffect, useRef } from "react";
import { AppState } from "react-native";
import { useAudioPlayer, useAudioPlayerStatus } from "expo-audio";
import { KidButton } from "@/components/KidButton";

export function ListenPrompt({ source, paused }: { source: string; paused: boolean }) {
  const player = useAudioPlayer(source);
  const status = useAudioPlayerStatus(player);
  const attempt = useRef(0);

  useEffect(() => {
    const stop = () => {
      attempt.current++;
      player.pause();
    };
    if (paused) stop();
    const subscription = AppState.addEventListener("change", (state) => {
      if (state !== "active") stop();
    });
    return () => {
      stop();
      subscription.remove();
    };
  }, [paused, player]);

  return (
    <KidButton
      label="Nghe lại"
      disabled={paused || !status.isLoaded || status.playing}
      onPress={() => {
        if (paused || AppState.currentState !== "active") return;
        const current = ++attempt.current;
        void player
          .seekTo(0)
          .then(() => {
            if (current === attempt.current && AppState.currentState === "active") player.play();
          })
          .catch(() => undefined);
      }}
    />
  );
}
