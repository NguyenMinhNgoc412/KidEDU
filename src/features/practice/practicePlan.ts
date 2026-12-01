import type { components } from "@/api/generated";
export type PracticeCatalog = components["schemas"]["PracticeCatalog"];
export type PracticeDocument = components["schemas"]["PracticeDocument"];
export type PracticePlan = components["schemas"]["PracticePlan"];

/** Client-owned explainable composition; the server validates/persists the choice. */
export function composePractice(catalog: PracticeCatalog, document: PracticeDocument | null) {
  if (document?.lessonIds !== undefined) {
    const lessons = document.lessonIds.flatMap((id) => {
      const lesson = catalog.lessons.find(
        (item) => item.id === id && !document.deferredLessonIds.includes(id)
      );
      return lesson ? [lesson] : [];
    });
    return {
      lesson: lessons[0] ?? null,
      lessons,
      reason: lessons.length
        ? "Các bài và thứ tự do phụ huynh chọn cho phiên học."
        : "Phiên chưa có bài. Nhờ phụ huynh thêm bài trước khi bắt đầu."
    };
  }
  const goals = document?.goalIds ?? [];
  const available = catalog.lessons.filter(
    (lesson) => !document?.deferredLessonIds.includes(lesson.id)
  );
  const selected = available.find((lesson) => lesson.id === document?.selectedLessonId);
  const lesson =
    selected ??
    available.find(
      (lesson) => goals.includes(lesson.goalId) && lesson.prerequisiteLessonIds.length === 0
    ) ??
    available.find((lesson) => lesson.prerequisiteLessonIds.length === 0) ??
    available[0] ??
    null;
  return {
    lesson,
    lessons: lesson ? [lesson] : [],
    reason: selected
      ? "Buổi bạn đã chọn cho mục tiêu hiện tại."
      : lesson
        ? goals.includes(lesson.goalId)
          ? "Gợi ý theo mục tiêu ba mẹ đã chọn."
          : "Gợi ý một bài làm quen."
        : goals.length
          ? "Các buổi phù hợp đang được để lúc khác. Bạn có thể chọn lại khi sẵn sàng."
          : "Cùng phụ huynh chọn điều con đang muốn luyện."
  };
}

export function changePracticeGoal(
  catalog: PracticeCatalog,
  document: PracticeDocument | null,
  goalId: string
): PracticeDocument {
  if (!catalog.goals.some((goal) => goal.id === goalId)) throw new Error("UNKNOWN_GOAL");
  const goalIds = document?.goalIds.includes(goalId)
    ? document.goalIds.filter((id) => id !== goalId)
    : [...(document?.goalIds ?? []), goalId];
  const next: PracticeDocument = {
    schemaVersion: 1,
    curriculumVersion: catalog.version,
    goalIds,
    selectedLessonId: document?.selectedLessonId ?? null,
    deferredLessonIds: document?.deferredLessonIds ?? [],
    ...(document?.lessonIds !== undefined ? { lessonIds: document.lessonIds } : {})
  };
  const first = composePractice(catalog, next).lesson;
  next.selectedLessonId = first && goalIds.includes(first.goalId) ? first.id : null;
  return next;
}

export function setPracticeLessons(
  catalog: PracticeCatalog,
  document: PracticeDocument | null,
  lessonIds: string[]
): PracticeDocument {
  if (
    lessonIds.length > 30 ||
    new Set(lessonIds).size !== lessonIds.length ||
    lessonIds.some((id) => !catalog.lessons.some((item) => item.id === id))
  )
    throw new Error("INVALID_SESSION_LESSONS");
  const lessons = lessonIds.map((id) => catalog.lessons.find((item) => item.id === id)!);
  return {
    schemaVersion: 1,
    curriculumVersion: catalog.version,
    goalIds: [...new Set([...(document?.goalIds ?? []), ...lessons.map((item) => item.goalId)])],
    selectedLessonId: lessonIds[0] ?? null,
    lessonIds,
    deferredLessonIds: (document?.deferredLessonIds ?? []).filter(
      (id) => !lessonIds.includes(id) && catalog.lessons.some((item) => item.id === id)
    )
  };
}

export function suggestPractice(
  catalog: PracticeCatalog,
  document: PracticeDocument | null,
  recommendations: Record<string, { reasonCode: string; reason: string }>
) {
  const goals = document?.goalIds ?? [];
  const eligible = catalog.lessons.filter(
    (item) =>
      (document?.lessonIds !== undefined || !document?.deferredLessonIds.includes(item.id)) &&
      !item.prerequisiteLessonIds.length &&
      (!goals.length || goals.includes(item.goalId))
  );
  const primary = eligible.find((item) => item.goalId === goals[0]) ?? eligible[0];
  const review = eligible.find((item) =>
    ["support_response", "fade_prompt", "transfer_gap"].includes(
      recommendations[item.id]?.reasonCode ?? ""
    )
  );
  return [...new Set([review, primary])].flatMap((item) =>
    item
      ? [
          {
            lesson: item,
            reason:
              item === review
                ? recommendations[item.id]!.reason
                : goals.length
                  ? "Bài cho mục tiêu gia đình đang luyện."
                  : "Bài làm quen đầu tiên."
          }
        ]
      : []
  );
}
