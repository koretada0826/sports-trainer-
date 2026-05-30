import type { Lesson, Progress, Quiz, StudyPlan } from "@/types";
import { pickReviewQuizzes } from "./quizSelector";

const PLAN_MINUTES: Record<StudyPlan, number> = {
  "15min": 15,
  "30min": 30,
  "60min": 60,
  "90min": 90,
  "120min": 120,
};

export function buildTodayPlan(
  progress: Progress,
  lessons: Lesson[],
  quizzes: Quiz[]
): { items: PlanItemView[]; estimatedMinutes: number } {
  const totalMin = PLAN_MINUTES[progress.studyPlan] ?? 60;
  const hasAttempted = progress.quizAttempts.length > 0;
  const reviewBudget = hasAttempted ? Math.round(totalMin * 0.4) : 0;
  const miniQuizBudget = hasAttempted ? Math.max(5, Math.round(totalMin * 0.15)) : 0;
  const newLessonBudget = totalMin - reviewBudget - miniQuizBudget;

  const items: PlanItemView[] = [];

  const dueQuizzes = pickReviewQuizzes(
    progress.reviewItems,
    quizzes,
    Math.max(1, Math.round(reviewBudget / 1.5))
  );
  if (dueQuizzes.length > 0) {
    items.push({
      kind: "review",
      label: `復習(期限の来た${dueQuizzes.length}問)`,
      detail: "間違えた問題のうち、復習タイミングが来たものを解きます。",
      minutes: Math.min(reviewBudget, Math.max(5, dueQuizzes.length * 2)),
      href: "/review",
    });
  }

  const importanceOrder = { A: 0, B: 1, C: 2 } as const;
  const unlockedNew = lessons
    .filter(
      (l) =>
        progress.unlockedLessonIds.includes(l.id) &&
        !progress.completedLessonIds.includes(l.id)
    )
    .sort(
      (a, b) =>
        importanceOrder[a.importance] - importanceOrder[b.importance] ||
        a.order - b.order
    );
  let budget = newLessonBudget;
  for (const l of unlockedNew) {
    if (budget < l.estimatedMinutes / 2) break;
    items.push({
      kind: "new_lesson",
      label: `新規: ${l.title}`,
      detail: `重要度${l.importance} ・ 試験頻度${l.examFrequency}/5`,
      minutes: l.estimatedMinutes,
      href: `/lessons/${l.id}`,
    });
    budget -= l.estimatedMinutes;
  }

  // 模試は『最低5レッスン完了+10問以上回答』してから提案(未学習範囲が混ざらないように)
  const enoughCompleted = progress.completedLessonIds.length >= 5;
  const enoughAttempted = progress.quizAttempts.length >= 10;
  if (enoughCompleted && enoughAttempted) {
    items.push({
      kind: "mini_quiz",
      label: "今日のミニ模試(20問)",
      detail: "弱点が見える短いテスト。続けるほど合格可能性が上がる。",
      minutes: miniQuizBudget,
      href: "/mock-exam/mini20",
    });
  }

  const estimatedMinutes = items.reduce((s, i) => s + i.minutes, 0);
  return { items, estimatedMinutes };
}

export type PlanItemView = {
  kind: "review" | "new_lesson" | "weak_lesson" | "mini_quiz";
  label: string;
  detail: string;
  minutes: number;
  href: string;
};
