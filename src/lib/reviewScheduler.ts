import type { ReviewItem } from "@/types";

const STAGE_DAYS = [0, 1, 3, 7, 14] as const;

export function computeNextReview(
  prev: ReviewItem | null,
  correct: boolean
): { nextReviewAt: string; intervalStage: 0 | 1 | 2 | 3 | 4 } {
  let stage = prev?.intervalStage ?? 0;
  if (correct) {
    stage = Math.min(4, stage + 1) as 0 | 1 | 2 | 3 | 4;
  } else {
    stage = 0;
  }
  const days = STAGE_DAYS[stage];
  const next = new Date();
  next.setDate(next.getDate() + days);
  return { nextReviewAt: next.toISOString(), intervalStage: stage };
}

export function isDue(item: ReviewItem, now: Date = new Date()): boolean {
  return new Date(item.nextReviewAt).getTime() <= now.getTime();
}

export function dueItems(items: ReviewItem[], now: Date = new Date()): ReviewItem[] {
  return items.filter((i) => isDue(i, now));
}
