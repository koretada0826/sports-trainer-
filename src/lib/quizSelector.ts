import type { Quiz, ReviewItem, Progress } from "@/types";

export function pickReviewQuizzes(
  items: ReviewItem[],
  quizzes: Quiz[],
  limit: number
): Quiz[] {
  const byId = new Map(quizzes.map((q) => [q.id, q]));
  const due = items
    .filter((i) => new Date(i.nextReviewAt).getTime() <= Date.now())
    .sort((a, b) => new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime());
  const out: Quiz[] = [];
  for (const r of due) {
    const q = byId.get(r.quizId);
    if (q) out.push(q);
    if (out.length >= limit) break;
  }
  return out;
}

export function pickMiniMockSet(
  quizzes: Quiz[],
  count = 20,
  opts?: { chapterId?: string }
): Quiz[] {
  let pool = quizzes.filter((q) => !opts?.chapterId || q.chapterId === opts.chapterId);
  const buckets: Record<string, Quiz[]> = { A: [], B: [], C: [] };
  for (const q of pool) buckets[q.importance].push(q);
  const target = { A: Math.round(count * 0.6), B: Math.round(count * 0.3), C: count - Math.round(count * 0.6) - Math.round(count * 0.3) };
  const shuffle = <T>(arr: T[]) => arr.map((v) => [Math.random(), v] as const).sort((a, b) => a[0] - b[0]).map(([, v]) => v);
  const out = [
    ...shuffle(buckets.A).slice(0, target.A),
    ...shuffle(buckets.B).slice(0, target.B),
    ...shuffle(buckets.C).slice(0, target.C),
  ];
  while (out.length < count && pool.length > out.length) {
    const extra = shuffle(pool).find((q) => !out.includes(q));
    if (!extra) break;
    out.push(extra);
  }
  return shuffle(out).slice(0, count);
}

export type PlanItem =
  | { kind: "review"; quizIds: string[]; minutes: number }
  | { kind: "new_lesson"; lessonId: string; minutes: number }
  | { kind: "weak_lesson"; lessonId: string; minutes: number }
  | { kind: "mini_quiz"; quizIds: string[]; minutes: number };

export type TodayPlan = {
  items: PlanItem[];
  estimatedMinutes: number;
};
