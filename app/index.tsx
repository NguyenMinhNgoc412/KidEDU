import { useRouter } from "expo-router";
import { LockKeyhole, Sparkles } from "lucide-react-native";
import { Image } from "expo-image";
import { useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";

import { AppText } from "@/components/AppText";
import { PressableCard } from "@/components/Card";
import { KidButton } from "@/components/KidButton";
import { ChildTabBar } from "@/components/ChildTabBar";
import { Screen } from "@/components/Screen";
import {
  localLessonTopics,
  localRecognitionItem
} from "@/features/lessonRuntime/localRecognitionVocabulary";
import { bundledDefaultMedia } from "@/data/defaultMediaRegistry";
import { localFixtureEnabled } from "@/features/lessonRuntime/fixtureBoundary";
import { useLearningAccess } from "@/features/entitlement/LearningAccessProvider";
import { TodayPlanCard } from "@/features/learning/TodayPlanCard";
import { colors, radii, spacing } from "@/theme";

export default function ChildHomeScreen() {
  const { status, refresh } = useLearningAccess();
  const router = useRouter();
  const [alternativesExpanded, setAlternativesExpanded] = useState(false);

  return (
    <Screen bottomBar={<ChildTabBar active="speech" />} scroll={false}>
      <View style={styles.brandBar}>
        <View style={styles.brandMark}>
          <Sparkles color={colors.primary} size={18} strokeWidth={2.5} />
        </View>
        <AppText color="primary" variant="bodyStrong">
          KidEDU
        </AppText>
      </View>
      <ScrollView
        contentContainerStyle={styles.childHero}
        showsVerticalScrollIndicator={false}
        style={styles.mainScroll}
      >
        <View style={styles.intro}>
          <AppText variant="screenTitle">Tập nói</AppText>
        </View>
        {status === "allowed" ? (
          <>
            <TodayPlanCard />
            <KidButton
              label={alternativesExpanded ? "Thu gọn" : "Chọn chủ đề"}
              size="lg"
              variant="plain"
              expanded={alternativesExpanded}
              onPress={() => setAlternativesExpanded((value) => !value)}
            />
            {alternativesExpanded ? (
              <>
                {localFixtureEnabled() ? <SampleTopicChoices /> : null}
                <KidButton
                  label="Cùng phụ huynh luyện nói"
                  variant="plain"
                  onPress={() => router.push("/practice")}
                />
              </>
            ) : null}
          </>
        ) : (
          <>
            <View style={styles.todayCard}>
              <View style={styles.todayIcon}>
                <LockKeyhole color={colors.primary} size={26} />
              </View>
              <AppText color="primary" variant="labelStrong">
                BÀI HÔM NAY
              </AppText>
              <AppText variant="cardTitle">
                {status === "checking" ? "Đang kiểm tra quyền học" : "Nội dung học đang khóa"}
              </AppText>
              <AppText color="muted">
                {status === "error"
                  ? "Chưa kết nối được với máy chủ. Nhờ phụ huynh kiểm tra mạng."
                  : "Nhờ phụ huynh xem gói học và chuẩn bị bài cho con. Dữ liệu gia đình vẫn xem được."}
              </AppText>
              <KidButton
                fullWidth
                label={status === "error" ? "Thử kết nối lại" : "Nhờ phụ huynh mở"}
                onPress={status === "error" ? refresh : () => router.push("/parent-gate")}
                size="lg"
              />
            </View>
          </>
        )}
      </ScrollView>
    </Screen>
  );
}

function SampleTopicChoices() {
  const router = useRouter();
  const [expanded, setExpanded] = useState(false);
  const hasMore = localLessonTopics.some(({ id }) => id.startsWith("sample-topic-"));
  return (
    <>
      <View style={styles.categoryGrid}>
        {localLessonTopics
          .filter(({ id }) => expanded || !id.startsWith("sample-topic-"))
          .map((topic) => {
            const cover = bundledDefaultMedia.find(
              (item) => item.itemId === topic.itemIds[0] && item.role === "illustration"
            );
            const illustration =
              localRecognitionItem(topic.itemIds[0] ?? "")?.illustration ?? cover?.asset.module;
            return (
              <PressableCard
                key={topic.id}
                accessibilityLabel={`Chọn chủ đề ${topic.title}`}
                accessibilityRole="button"
                style={styles.categoryTile}
                onPress={() =>
                  router.push({
                    pathname: "/parent-gate",
                    params: { destination: "lessons", topic: topic.id }
                  })
                }
              >
                {illustration ? (
                  <Image
                    accessible={false}
                    source={illustration}
                    contentFit="contain"
                    style={styles.topicImage}
                  />
                ) : null}
                <AppText align="center" variant="bodyStrong">
                  {topic.title}
                </AppText>
              </PressableCard>
            );
          })}
      </View>
      {hasMore ? (
        <KidButton
          label={expanded ? "Thu gọn chủ đề mở rộng" : "Xem các chủ đề mở rộng"}
          variant="plain"
          size="lg"
          expanded={expanded}
          onPress={() => setExpanded((open) => !open)}
        />
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  brandBar: {
    alignItems: "center",
    flexDirection: "row",
    gap: spacing[8],
    minHeight: 38
  },
  brandMark: {
    alignItems: "center",
    backgroundColor: colors.primarySoft,
    borderRadius: radii.full,
    height: 32,
    justifyContent: "center",
    width: 32
  },
  childHero: {
    alignItems: "stretch",
    flexGrow: 1,
    gap: spacing[14],
    justifyContent: "flex-start",
    paddingTop: spacing[4]
  },
  mainScroll: {
    flex: 1
  },
  categoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: spacing[12],
    width: "100%"
  },
  categoryTile: {
    alignItems: "center",
    gap: spacing[8],
    justifyContent: "center",
    borderColor: "rgba(255, 255, 255, 0.72)",
    borderWidth: 2,
    minHeight: 120,
    padding: spacing[12],
    width: "48%"
  },
  topicImage: { width: "100%", height: 80, borderRadius: radii.md },
  intro: {
    alignItems: "flex-start",
    gap: spacing[6],
    width: "100%"
  },
  todayCard: {
    backgroundColor: colors.surface,
    borderColor: colors.borderSoft,
    borderRadius: radii.xl,
    borderWidth: 1,
    gap: spacing[8],
    padding: spacing[20],
    width: "100%"
  },
  todayIcon: {
    alignItems: "center",
    backgroundColor: colors.primarySoft,
    borderRadius: radii.lg,
    height: 56,
    justifyContent: "center",
    width: 56
  }
});
