import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useRef, useState } from "react";
import { View } from "react-native";
import { Image } from "expo-image";
import { BookOpen, List } from "lucide-react-native";
import { bundledDefaultMedia } from "@/data/defaultMediaRegistry";
import { localRecognitionItem } from "@/features/lessonRuntime/localRecognitionVocabulary";
import { ParentMenuRow } from "@/features/parent/ParentMenuRow";
import { AppText } from "@/components/AppText";
import { Card } from "@/components/Card";
import { KidButton } from "@/components/KidButton";
import { Screen } from "@/components/Screen";
import { findSampleLesson, sampleParentAction } from "@/features/lessonRuntime/lessonCatalog";
import { usePractice } from "./usePractice";
import { PracticeTabBar } from "./PracticeTabBar";

export function PracticeHubScreen() {
  const practice = usePractice();
  const router = useRouter();
  const { refresh } = practice;
  const refreshRef = useRef(refresh);
  refreshRef.current = refresh;
  // Refresh outside activities; route focus also reconciles edits made in Parent Zone.
  useFocusEffect(
    useCallback(() => {
      refreshRef.current();
    }, [])
  );
  const [expandedFor, setExpandedFor] = useState<string | null>(null);
  const local = practice.local?.sessions ?? [];
  const open = local.filter((item) => item.course && item.phase !== "finished");
  const remote =
    practice.data?.checkpoints.filter(
      (item) =>
        item.document.course &&
        item.document.phase !== "finished" &&
        !local.some((saved) => saved.id === item.sessionId)
    ) ?? [];
  const reviewing = (item: { phase: string; resumePhase: string | null }) =>
    item.phase === "observation" || item.resumePhase === "observation";
  const pending = open.find(reviewing) ?? remote.find((item) => reviewing(item.document))?.document;
  const saved = pending ?? open[0] ?? remote[0]?.document;
  const course = saved?.course;
  const ids = course?.lessonIds ?? practice.composition?.lessons.map((item) => item.id) ?? [];
  const catalog = practice.data?.catalog;
  const first = catalog?.lessons.find((item) => item.id === ids[0]);
  const lesson = catalog?.lessons.find((item) => item.id === ids[saved?.index ?? 0]) ?? first;
  const sample =
    catalog?.source === "development_fixture" && lesson ? findSampleLesson(lesson.id) : undefined;
  const artwork =
    sample &&
    (localRecognitionItem(sample.itemId)?.illustration ??
      bundledDefaultMedia.find(
        (item) => item.itemId === sample.itemId && item.role === "illustration"
      )?.asset.module);
  const goal = (id: string) => catalog?.goals.find((item) => item.id === id)?.title;
  const childId = practice.dashboard.selected?.id;
  const detailKey = JSON.stringify([childId, ids]);
  const expanded = expandedFor === detailKey;
  const setup = () =>
    router.push({ pathname: "/parent-gate", params: { destination: "practice" } });
  return (
    <Screen bottomBar={<PracticeTabBar />}>
      <AppText variant="labelStrong">Tập nói · Buổi hôm nay</AppText>
      {practice.loading ? (
        <Card>
          <AppText>Đang chuẩn bị góc cùng luyện…</AppText>
        </Card>
      ) : practice.error ? (
        <Card>
          <AppText>Chưa tải được buổi luyện. Kiểm tra kết nối và thử lại.</AppText>
          <KidButton label="Tải lại cùng luyện" onPress={practice.refresh} />
        </Card>
      ) : !practice.dashboard.selected ? (
        <Card>
          <AppText>Cần phụ huynh chuẩn bị hồ sơ cho con.</AppText>
          <KidButton label="Nhờ phụ huynh chuẩn bị" onPress={setup} />
        </Card>
      ) : !pending && !practice.data?.catalog.learningAllowed ? (
        <Card>
          <AppText variant="cardTitle">Nhờ phụ huynh mở buổi luyện</AppText>
          <AppText>
            Quyền học cần được kiểm tra trước khi bắt đầu. Dữ liệu gia đình vẫn được giữ.
          </AppText>
          <KidButton label="Nhờ phụ huynh kiểm tra" onPress={() => router.push("/parent-gate")} />
        </Card>
      ) : pending && childId && course ? (
        <Card padding="lg" variant="subtle">
          <AppText variant="screenTitle">Nhận xét buổi vừa học</AppText>
          <AppText>
            Đã nhận xét {course.reviewIndex}/{ids.length} bài.
          </AppText>
          <KidButton
            label="Tiếp tục nhận xét"
            size="lg"
            onPress={() =>
              router.push({
                pathname: "/practice/session",
                params: { childId, lessonId: ids[0]!, mode: "practice" }
              })
            }
          />
        </Card>
      ) : lesson && first && childId ? (
        <Card padding="lg" variant="subtle">
          {artwork ? (
            <Image
              accessible={false}
              source={artwork}
              contentFit="contain"
              style={{ width: "100%", height: 132 }}
            />
          ) : null}
          <AppText variant="screenTitle">{lesson.title}</AppText>
          <AppText variant="labelStrong" color="primary">
            {saved ? `Bài ${saved.index + 1}/${ids.length} · ` : ""}
            {goal(lesson.goalId)}
          </AppText>
          <AppText>{sample ? sampleParentAction(sample) : lesson.preparation}</AppText>
          <AppText color="muted">
            {saved
              ? "Buổi đang dở của con"
              : practice.data?.plan.document?.lessonIds
                ? "Ba mẹ đã chọn buổi này."
                : practice.composition?.reason}
          </AppText>
          <KidButton
            size="lg"
            label={saved ? "Tiếp tục" : "Chuẩn bị cùng con"}
            accessibilityLabel={saved ? `Tiếp tục bài ${lesson.title}` : undefined}
            onPress={() =>
              router.push({
                pathname: saved ? "/practice/session" : "/practice/prepare",
                params: { childId, lessonId: first.id, mode: "practice" }
              })
            }
          />
          <ParentMenuRow
            icon={List}
            expanded={expanded}
            label={expanded ? "Thu gọn danh sách" : `Xem ${ids.length} bài trong buổi`}
            onPress={() => setExpandedFor(expanded ? null : detailKey)}
          />
          {expanded &&
            ids.map((id, index) => {
              const item = catalog?.lessons.find((entry) => entry.id === id);
              return item ? (
                <View key={id}>
                  <AppText variant="labelStrong">
                    {index + 1}. {item.title}
                  </AppText>
                  <AppText color="muted">{goal(item.goalId)}</AppText>
                </View>
              ) : null;
            })}
          <ParentMenuRow
            icon={BookOpen}
            label={saved ? "Chọn bài cho buổi sau" : "Đổi bài hoặc xem gợi ý"}
            onPress={setup}
          />
          {sample?.context ? (
            <AppText color="muted">Thử trong sinh hoạt · {sample?.context}</AppText>
          ) : null}
        </Card>
      ) : (
        <Card padding="lg" variant="subtle">
          <AppText variant="sectionTitle">Bắt đầu từ điều con cần</AppText>
          <AppText>{practice.composition?.reason}</AppText>
          <KidButton label="Cùng phụ huynh chọn mục tiêu" onPress={setup} />
        </Card>
      )}
      {practice.data?.catalog.source === "development_fixture" ? (
        <AppText variant="caption" color="muted">
          Buổi trải nghiệm · nội dung mẫu để cùng thử.
        </AppText>
      ) : null}
      {practice.local?.sessions.length ? (
        <KidButton
          label="Cập nhật buổi đã lưu"
          variant="plain"
          disabled={practice.syncing}
          onPress={() => {
            void practice.sync().catch(() => undefined);
          }}
        />
      ) : null}
      {practice.syncMessage ? (
        <AppText accessibilityLiveRegion="polite" variant="caption">
          {practice.syncMessage}
        </AppText>
      ) : null}
    </Screen>
  );
}
