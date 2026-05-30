import type { Progress, Quiz, MockExamResult } from "@/types";

export type Readiness = {
  score: number;
  rawScore: number;
  level:
    | "safe"
    | "pass"
    | "almost"
    | "risky"
    | "rebuild";
  importanceALocked: boolean;
  importanceARate: number;
  overallRate: number;
  recentMockAvg: number;
  weakCategories: string[];
  message: string;
};

function rate(correct: number, total: number) {
  if (total === 0) return 0;
  return correct / total;
}

export function computeReadiness(
  progress: Progress,
  quizzes: Quiz[]
): Readiness {
  const byId = new Map(quizzes.map((q) => [q.id, q]));
  const attempts = progress.quizAttempts;

  const latestByQuiz = new Map<string, { correct: boolean; quizId: string }>();
  for (const a of attempts) {
    latestByQuiz.set(a.quizId, { correct: a.correct, quizId: a.quizId });
  }

  let aTotal = 0,
    aCorrect = 0,
    overallTotal = 0,
    overallCorrect = 0;
  const catTally: Record<string, { total: number; correct: number }> = {};

  for (const [, last] of latestByQuiz) {
    const q = byId.get(last.quizId);
    if (!q) continue;
    overallTotal++;
    if (last.correct) overallCorrect++;
    if (q.importance === "A") {
      aTotal++;
      if (last.correct) aCorrect++;
    }
    const cat = q.type;
    if (!catTally[cat]) catTally[cat] = { total: 0, correct: 0 };
    catTally[cat].total++;
    if (last.correct) catTally[cat].correct++;
  }

  const importanceARate = rate(aCorrect, aTotal);
  const overallRate = rate(overallCorrect, overallTotal);

  const recents = progress.mockResults.slice(-3);
  const recentMockAvg =
    recents.length === 0
      ? 0
      : recents.reduce(
          (s, m) => s + (m.totalQuestions ? m.correctCount / m.totalQuestions : 0),
          0
        ) / recents.length;

  const safety = catTally["safety"];
  const anatomy = catTally["anatomy"];
  const program = catTally["program_design"];
  const safetyRate = safety ? rate(safety.correct, safety.total) : 0;
  const anatomyRate = anatomy ? rate(anatomy.correct, anatomy.total) : 0;
  const programRate = program ? rate(program.correct, program.total) : 0;

  const streakBoost = Math.min(1, progress.studyStreak / 30);

  const due = progress.reviewItems.filter(
    (r) => new Date(r.nextReviewAt).getTime() <= Date.now()
  ).length;
  const penalty = Math.min(10, due * 0.5);

  const raw =
    0.35 * importanceARate * 100 +
    0.2 * recentMockAvg * 100 +
    0.15 * overallRate * 100 +
    0.1 * safetyRate * 100 +
    0.1 * anatomyRate * 100 +
    0.05 * programRate * 100 +
    0.05 * streakBoost * 100 -
    penalty;

  const rawScore = Math.max(0, Math.min(100, Math.round(raw)));
  const importanceALocked = aTotal >= 5 && importanceARate < 0.8;
  const score = importanceALocked ? Math.min(79, rawScore) : rawScore;

  // 学習開始直後は十分なデータがないため、level を「未測定扱い」にする。
  const insufficient = overallTotal < 10;
  const level: Readiness["level"] = insufficient
    ? "almost"
    : score >= 90
      ? "safe"
      : score >= 80
        ? "pass"
        : score >= 70
          ? "almost"
          : score >= 60
            ? "risky"
            : "rebuild";

  const weakCategories = Object.entries(catTally)
    .filter(([, v]) => v.total >= 3 && v.correct / v.total < 0.7)
    .sort((a, b) => a[1].correct / a[1].total - b[1].correct / b[1].total)
    .slice(0, 5)
    .map(([k]) => k);

  const message =
    overallTotal < 10
      ? "まだ問題数が少ないよ。まずはレッスンを進めて、ミニ模試を1回受けてみよう。"
      : importanceALocked
        ? "重要度Aの正答率が80%未満。表示スコアは79で頭打ちにしているよ。最優先で重要度Aを復習しよう。"
        : level === "safe"
          ? "かなり安全圏。維持と苦手の最終チェックを。"
          : level === "pass"
            ? "合格圏。直前は重要度Aと苦手分野を回そう。"
            : level === "almost"
              ? "あと少し。苦手タグを潰して模試を1回追加で受けよう。"
              : level === "risky"
                ? "基礎はあるけど穴が多い。重要度Aを集中的に。"
                : "再学習が必要。最短合格モードで重要度Aを順に。";

  return {
    score,
    rawScore,
    level,
    importanceALocked,
    importanceARate,
    overallRate,
    recentMockAvg,
    weakCategories,
    message,
  };
}
