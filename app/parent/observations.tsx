import { useRouter } from "expo-router";
import { ChartNoAxesColumn } from "lucide-react-native";

import { AppText } from "@/components/AppText";
import { Card } from "@/components/Card";
import { KidButton } from "@/components/KidButton";
import { Screen } from "@/components/Screen";
import { SectionHeader } from "@/components/SectionHeader";
import { LocalObservationsCard } from "@/features/lessonRuntime/LocalObservationsCard";
import { ParentMenuRow } from "@/features/parent/ParentMenuRow";
import { observationSummary } from "@/features/parent/observationSummary";
import { useParentDashboard } from "@/features/parent/useParentDashboard";

export default function ParentObservationsScreen() {
  const router = useRouter();
  const dashboard = useParentDashboard();
  const observations = dashboard.observations.filter((item) => !item.supersededById);

  return (
    <Screen>
      <SectionHeader
        title="Tiến độ của con"
        action={<KidButton label="Xong" variant="plain" onPress={() => router.back()} />}
      />
      {dashboard.selected ? (
        <AppText variant="bodyStrong">{dashboard.selected.displayName}</AppText>
      ) : null}
      <Card padding="lg">
        <AppText variant="cardTitle">Ghi nhận đã đồng bộ</AppText>
        {observations.length ? (
          observations.map((item) => (
            <AppText key={item.id}>
              {observationSummary(item)} · {new Date(item.occurredAt).toLocaleDateString("vi-VN")}
            </AppText>
          ))
        ) : (
          <AppText color="muted">
            {dashboard.loading
              ? "Đang tải ghi nhận…"
              : dashboard.error
                ? "Chưa tải được ghi nhận."
                : "Chưa có ghi nhận cho hồ sơ này."}
          </AppText>
        )}
        {dashboard.error ? (
          <KidButton label="Tải lại" variant="plain" onPress={dashboard.refresh} />
        ) : null}
      </Card>
      {dashboard.selected ? (
        <LocalObservationsCard key={dashboard.selected.id} childId={dashboard.selected.id} />
      ) : null}
      <Card padding="none" variant="input" style={{ overflow: "hidden" }}>
        <ParentMenuRow
          icon={ChartNoAxesColumn}
          label="Tiến độ từ các bộ luyện cũ"
          onPress={() => router.push("/parent/progress")}
        />
      </Card>
    </Screen>
  );
}
