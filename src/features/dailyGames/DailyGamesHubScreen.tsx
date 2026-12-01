import { useCallback, useRef } from "react";
import { Gift, Shapes, Check } from "lucide-react-native";
import { StyleSheet, View } from "react-native";
import { useFocusEffect, useRouter } from "expo-router";
import { AppText } from "@/components/AppText";
import { Card } from "@/components/Card";
import { KidButton } from "@/components/KidButton";
import { Screen } from "@/components/Screen";
import { ChildTabBar } from "@/components/ChildTabBar";
import { useDailyGameHub } from "./useDailyGameHub";
import { localFixtureEnabled } from "@/features/lessonRuntime/fixtureBoundary";
import { useParentGateStore } from "@/features/parent/parentGate";
import { colors, radii } from "@/theme";
import { GameJourney } from "./GameJourney";

export function DailyGamesHubScreen() {
  const hub = useDailyGameHub();
  const router = useRouter();
  const refresh = useRef(hub.refresh);
  const focused = useRef(false);
  refresh.current = hub.refresh;
  useFocusEffect(
    useCallback(() => {
      focused.current = true;
      refresh.current();
      return () => {
        focused.current = false;
      };
    }, [])
  );
  const completed = hub.status?.state === "completed";
  return (
    <Screen bottomBar={<ChildTabBar active="games" />}>
      <AppText variant="screenTitle">Trò chơi</AppText>
      <Card padding="lg" style={styles.playCard}>
        <View
          style={styles.hero}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          <View style={styles.heroHalo}>
            {completed ? (
              <Check size={52} color={colors.primary} strokeWidth={2} />
            ) : (
              <Shapes size={52} color={colors.primary} strokeWidth={1.6} />
            )}
          </View>
        </View>
        {completed ? (
          <>
            <AppText variant="cardTitle">Đã chơi hôm nay</AppText>
            {!hub.localTestAccess ? (
              <>
                <AppText>Lượt mới mở lúc 00:00 theo giờ Việt Nam.</AppText>
                <KidButton label="Vào chơi" size="lg" disabled />
              </>
            ) : null}
            {hub.localTestAccess ? (
              <>
                <AppText>Chế độ fullaccess: mở phiên thử mới, giữ quà đã có.</AppText>
                <KidButton
                  label={hub.restartingTest ? "Đang mở phiên thử…" : "Chơi phiên thử mới"}
                  disabled={hub.restartingTest}
                  onPress={async () => {
                    if ((await hub.restartTest()) && focused.current) router.push("/daily-game");
                  }}
                />
                {hub.restartTestError ? (
                  <AppText>Chưa mở được phiên thử. Mình thử lại nhé.</AppText>
                ) : null}
              </>
            ) : null}
            <KidButton
              label="Xem quà hôm nay"
              variant="plain"
              onPress={() => router.push("/daily-reward")}
            />
            <KidButton
              label="Mở bộ sưu tập"
              size="lg"
              onPress={() => router.replace("/collection")}
            />
          </>
        ) : hub.status?.canStart && localFixtureEnabled() ? (
          <>
            <AppText variant="cardTitle">Cùng chơi ba trò hôm nay</AppText>
            <AppText color="muted">
              {hub.status.state === "resumable"
                ? "Mình tiếp tục từ chỗ đã dừng nhé."
                : "Tìm bóng, nghe chọn hình rồi lật thẻ tìm đôi."}
            </AppText>
            <GameJourney />
            <KidButton
              label={hub.status.state === "resumable" ? "Tiếp tục" : "Vào chơi"}
              size="lg"
              onPress={() => router.push("/daily-game")}
            />
          </>
        ) : localFixtureEnabled() ? (
          <>
            <AppText variant="cardTitle">Chơi thử ba trò</AppText>
            <AppText>Cùng phụ huynh thử tìm bóng, chọn hình và tìm đôi.</AppText>
            <GameJourney />
            <KidButton
              label="Vào chơi thử"
              size="lg"
              onPress={() => {
                useParentGateStore.getState().lock();
                router.push("/parent-gate?destination=game-preview");
              }}
            />
          </>
        ) : hub.loading ? (
          <AppText>Đang chuẩn bị góc chơi…</AppText>
        ) : hub.error ? (
          <>
            <AppText>Chưa kiểm tra được lượt chơi. Mình thử lại nhé.</AppText>
            <KidButton label="Thử lại" onPress={hub.refresh} />
          </>
        ) : !hub.childId ? (
          <>
            <AppText>Nhờ phụ huynh chọn hồ sơ cho con trước khi chơi.</AppText>
            <KidButton label="Nhờ phụ huynh chuẩn bị" onPress={() => router.push("/parent-gate")} />
          </>
        ) : (
          <>
            <AppText variant="cardTitle">Góc chơi đang được chuẩn bị</AppText>
            <AppText>Mình có thể tập nói hoặc xem bộ sưu tập trong lúc chờ.</AppText>
            <KidButton
              label={hub.status?.state === "resumable" ? "Tiếp tục" : "Vào chơi"}
              disabled
            />
          </>
        )}
      </Card>
      <View style={styles.giftNote}>
        <View style={styles.giftIcon}>
          <Gift size={24} color={colors.secondary} />
        </View>
        <View style={styles.noteText}>
          <AppText variant="labelStrong">Một góc quà nhỏ</AppText>
          <AppText color="muted">
            {localFixtureEnabled() && !hub.status?.canStart && !completed
              ? "Bản chơi thử giúp làm quen với ba trò, không nhận quà."
              : "Chơi xong cả ba trò, con chọn một món quà cho bộ sưu tập."}
          </AppText>
        </View>
      </View>
      <KidButton label="Cùng tập nói" variant="plain" onPress={() => router.replace("/")} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  playCard: { gap: 16 },
  hero: { alignItems: "center", paddingVertical: 12 },
  heroHalo: {
    width: 112,
    height: 112,
    borderRadius: radii.xl,
    backgroundColor: colors.primarySoft,
    alignItems: "center",
    justifyContent: "center",
    transform: [{ rotate: "-6deg" }]
  },
  giftNote: { flexDirection: "row", alignItems: "flex-start", gap: 12, padding: 12 },
  giftIcon: {
    width: 48,
    height: 48,
    borderRadius: radii.md,
    backgroundColor: colors.secondarySoft,
    alignItems: "center",
    justifyContent: "center"
  },
  noteText: { flex: 1, gap: 4 }
});
