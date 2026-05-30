"use client";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const safeStorage = () => {
  if (typeof window === "undefined") return undefined;
  return {
    getItem: (name: string) => {
      try {
        return window.localStorage.getItem(name);
      } catch {
        return null;
      }
    },
    setItem: (name: string, value: string) => {
      try {
        window.localStorage.setItem(name, value);
      } catch {
        /* quota or privacy mode — silently skip */
      }
    },
    removeItem: (name: string) => {
      try {
        window.localStorage.removeItem(name);
      } catch {
        /* ignore */
      }
    },
  };
};
import type {
  Progress,
  QuizAttempt,
  ReviewItem,
  MockExamResult,
  StudyPlan,
  MistakeReason,
} from "@/types";
import { computeNextReview } from "@/lib/reviewScheduler";

type Actions = {
  setStudyPlan: (plan: StudyPlan) => void;
  completeOnboarding: () => void;
  unlockLesson: (id: string) => void;
  completeLesson: (id: string) => void;
  recordQuiz: (attempt: QuizAttempt, tags: string[]) => void;
  recordMockExam: (r: MockExamResult) => void;
  addStudyMinutes: (m: number) => void;
  resetAll: () => void;
};

const today = () => new Date().toISOString().slice(0, 10);

const initialProgress: Progress = {
  studyPlan: "60min",
  completedLessonIds: [],
  unlockedLessonIds: ["l-1-1"],
  quizAttempts: [],
  wrongQuizIds: [],
  reviewItems: [],
  mockResults: [],
  studyStreak: 0,
  totalStudyMinutes: 0,
  lastStudiedAt: null,
  todayMinutes: 0,
  todayDate: null,
  onboarded: false,
};

export const useProgress = create<Progress & Actions>()(
  persist(
    (set, get) => ({
      ...initialProgress,
      setStudyPlan: (plan) => set({ studyPlan: plan }),
      completeOnboarding: () => set({ onboarded: true }),
      unlockLesson: (id) =>
        set((s) =>
          s.unlockedLessonIds.includes(id)
            ? s
            : { unlockedLessonIds: [...s.unlockedLessonIds, id] }
        ),
      completeLesson: (id) =>
        set((s) =>
          s.completedLessonIds.includes(id)
            ? s
            : { completedLessonIds: [...s.completedLessonIds, id] }
        ),
      recordQuiz: (attempt, tags) => {
        const s = get();
        const attempts = [...s.quizAttempts, attempt];
        let reviewItems = [...s.reviewItems];
        const idx = reviewItems.findIndex((r) => r.quizId === attempt.quizId);
        if (!attempt.correct) {
          const prev = idx >= 0 ? reviewItems[idx] : null;
          const next = computeNextReview(prev, false);
          const item: ReviewItem = {
            quizId: attempt.quizId,
            wrongCount: (prev?.wrongCount ?? 0) + 1,
            correctStreak: 0,
            lastReviewedAt: attempt.answeredAt,
            nextReviewAt: next.nextReviewAt,
            intervalStage: next.intervalStage,
            tags,
            mistakeReasons: attempt.mistakeReason
              ? Array.from(
                  new Set([
                    ...(prev?.mistakeReasons ?? []),
                    attempt.mistakeReason as MistakeReason,
                  ])
                )
              : prev?.mistakeReasons ?? [],
          };
          if (idx >= 0) reviewItems[idx] = item;
          else reviewItems.push(item);
        } else if (idx >= 0) {
          const prev = reviewItems[idx];
          const next = computeNextReview(prev, true);
          const newCorrectStreak = prev.correctStreak + 1;
          reviewItems[idx] = {
            ...prev,
            lastReviewedAt: attempt.answeredAt,
            nextReviewAt: next.nextReviewAt,
            intervalStage: next.intervalStage,
            correctStreak: newCorrectStreak,
            // 連続正解で過去の誤答理由をクリア(2回連続正解で消える)
            mistakeReasons: newCorrectStreak >= 2 ? [] : prev.mistakeReasons,
          };
          if (next.intervalStage >= 4) {
            reviewItems.splice(idx, 1);
          }
        }
        const wrongIds = Array.from(
          new Set(reviewItems.map((r) => r.quizId))
        );
        set({
          quizAttempts: attempts,
          reviewItems,
          wrongQuizIds: wrongIds,
        });
      },
      recordMockExam: (r) =>
        set((s) => ({ mockResults: [...s.mockResults, r] })),
      addStudyMinutes: (m) => {
        const s = get();
        const t = today();
        const isNewDay = s.todayDate !== t;
        const isConsecutive =
          s.lastStudiedAt &&
          (() => {
            const last = new Date(s.lastStudiedAt);
            const now = new Date();
            const diff = Math.floor(
              (now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24)
            );
            return diff === 1;
          })();
        set({
          totalStudyMinutes: s.totalStudyMinutes + m,
          todayMinutes: isNewDay ? m : s.todayMinutes + m,
          todayDate: t,
          lastStudiedAt: new Date().toISOString(),
          studyStreak: isNewDay
            ? isConsecutive
              ? s.studyStreak + 1
              : 1
            : s.studyStreak === 0
              ? 1
              : s.studyStreak,
        });
      },
      resetAll: () => set(initialProgress),
    }),
    {
      name: "nsca-cpt-quest-pro-v1",
      storage: createJSONStorage(() => safeStorage() ?? (undefined as never)),
      onRehydrateStorage: () => (_state, error) => {
        if (error) {
          console.warn("[progress] rehydrate failed, starting fresh:", error);
        }
      },
    }
  )
);
