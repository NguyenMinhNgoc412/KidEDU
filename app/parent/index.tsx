import { useRouter } from "expo-router";
import { ChartNoAxesColumn, Image, Layers3, Settings, UserRound } from "lucide-react-native";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { View } from "react-native";

import { AppText } from "@/components/AppText";
import { Card } from "@/components/Card";
import { ChildTabBar } from "@/components/ChildTabBar";
import { KidButton } from "@/components/KidButton";
import { Screen } from "@/components/Screen";
import { SectionHeader } from "@/components/SectionHeader";
import { localFixtureEnabled } from "@/features/lessonRuntime/fixtureBoundary";
import { useAuth } from "@/features/auth/AuthProvider";
import { useLessonRuntimeRepository } from "@/features/lessonRuntime/LessonRuntimeProvider";
import { learningGoals } from "@/features/lessonRuntime/lessonCatalog";
import { useLessonSelection } from "@/features/lessonRuntime/useLessonSelection";
import { ParentMenuRow } from "@/features/parent/ParentMenuRow";
import { observationSummary } from "@/features/parent/observationSummary";
import { useParentGateStore } from "@/features/parent/parentGate";
import { useParentDashboard } from "@/features/parent/useParentDashboard";
import { colors, spacing } from "@/theme";

export default function ParentHomeScreen() {
  const router = useRouter();
  const dashboard = useParentDashboard();
  const [showProfiles, setShowProfiles] = useState(false);
  const childId = dashboard.selected?.id;
  const selection = useLessonSelection(childId);
  const fixture = localFixtureEnabled();
  const { session } = useAuth();
  const { repository } = useLessonRuntimeRepository();
  const localHistory = useQuery({
    queryKey: ["lesson-runtime-history", session?.accountId, childId],
    enabled: fixture && Boolean(session && childId && repository),
    queryFn: () => repository!.history(childId!)
  });
  const pending = localHistory.data?.some((item) => item.syncState === "pending");
  const lesson =
    fixture && childId && !selection.loading && !selection.error ? selection.lesson : null;
  const latest = dashboard.observations.find((item) => !item.supersededById);

  return (
    <Screen bottomBar={<ChildTabBar active="parent" />}>
      <SectionHeader
        title="Phụ huynh"
        action={
          <KidButton
            icon={<Settings size={18} color={colors.primary} />}
            label="Cài đặt"
            onPress={() => router.push("/parent/preferences")}
            size="sm"
            variant="plain"
          />
        }
      />
      <View style={{ flexDirection: "row", alignItems: "center", gap: spacing[12] }}>
        <AppText style={{ flex: 1 }} variant="bodyStrong">
          {dashboard.selected?.displayName ??
            (dashboard.error
              ? "Chưa tải được hồ sơ"
              : dashboard.loading
                ? "Đang tải hồ sơ…"
                : "Chưa có hồ sơ của con")}
        </AppText>
        {dashboard.children.length > 1 ? (
          <KidButton
            label={showProfiles ? "Thu gọn" : "Đổi hồ sơ"}
            expanded={showProfiles}
            onPress={() => setShowProfiles((open) => !open)}
            size="sm"
            variant="plain"
          />
        ) : null}
      </View>
      {showProfiles && dashboard.children.length > 1 ? (
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing[8] }}>
          {dashboard.children.map((child) => (
            <KidButton
              key={child.id}
              label={child.displayName}
              selected={child.id === childId}
              variant={child.id === childId ? "primary" : "plain"}
              onPress={() => {
                dashboard.selectChild(child.id);
                setShowProfiles(false);
              }}
            />
          ))}
        </View>
      ) : null}
      <Card padding="lg" variant="subtle">
        <AppText color="primary" variant="labelStrong">
          Hôm nay cùng con
        </AppText>
        {dashboard.error ? (
          <>
            <AppText>Chưa tải được dữ liệu. Kiểm tra kết nối rồi thử lại.</AppText>
            <KidButton label="Tải lại" onPress={dashboard.refresh} />
          </>
        ) : dashboard.loading || (fixture && childId && selection.loading) ? (
          <AppText color="muted">Đang chuẩn bị bài hôm nay…</AppText>
        ) : lesson ? (
          <>
            <AppText variant="cardTitle">{lesson.title}</AppText>
            <AppText color="muted">{learningGoals[lesson.goal].title} · Bài trải nghiệm</AppText>
            <KidButton
              label="Bắt đầu cùng con"
              onPress={() => {
                useParentGateStore.getState().lock();
                router.replace({ pathname: "/lesson-session", params: { childId } });
              }}
            />
            <KidButton
              label="Chọn bài khác"
              onPress={() => router.push("/parent/lessons")}
              variant="plain"
            />
          </>
        ) : (
          <>
            <AppText color="muted">
              {!childId
                ? "Chuẩn bị hồ sơ để chọn bài cho con."
                : selection.error
                  ? "Chưa tải được bài đã chọn."
                  : dashboard.plan?.document?.items.length
                    ? "Bài trong kế hoạch đang chờ chuẩn bị."
                    : "Chọn mục tiêu để bắt đầu kế hoạch học."}
            </AppText>
            {childId ? (
              <KidButton
                label={fixture ? "Chọn bài cùng con" : "Xem kế hoạch học"}
                onPress={() => router.push(fixture ? "/parent/lessons" : "/parent/practice")}
              />
            ) : (
              <KidButton label="Quản lý hồ sơ" onPress={() => router.push("/parent/profiles")} />
            )}
          </>
        )}
      </Card>
      {childId && !dashboard.loading && !dashboard.error ? (
        <Card variant="subtle">
          <AppText variant="labelStrong">Ghi nhận gần nhất</AppText>
          <AppText>
            {latest ? observationSummary(latest) : "Chưa có ghi nhận cho hồ sơ này."}
          </AppText>
          {latest ? (
            <AppText variant="caption" color="muted">
              Do phụ huynh ghi nhận
            </AppText>
          ) : null}
          {pending ? (
            <AppText variant="caption">Có ghi nhận trên máy đang chờ đồng bộ.</AppText>
          ) : null}
        </Card>
      ) : null}
      <Card padding="none" variant="input" style={{ overflow: "hidden" }}>
        {childId ? (
          <>
            <ParentMenuRow
              icon={ChartNoAxesColumn}
              label="Tiến độ của con"
              onPress={() => router.push("/parent/observations")}
            />
            <ParentMenuRow
              icon={Layers3}
              label="Kế hoạch học"
              onPress={() => router.push("/parent/practice")}
            />
          </>
        ) : null}
        <ParentMenuRow
          icon={Image}
          label="Nội dung gia đình"
          onPress={() => router.push("/parent/family-content")}
        />
        <ParentMenuRow
          icon={UserRound}
          label="Hồ sơ của con"
          onPress={() => router.push("/parent/profiles")}
        />
      </Card>
    </Screen>
  );
}
