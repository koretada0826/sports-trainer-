"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useProgress } from "@/store/progressStore";
import { quizzes } from "@/data/quizzes";
import { computeReadiness } from "@/lib/scoring";

export default function ReadinessPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const progress = useProgress();
  if (!mounted) return null;
  const r = computeReadiness(progress, quizzes);
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">合格可能性</h1>

      <section className="card p-6 text-center">
        {progress.quizAttempts.length < 10 ? (
          <>
            <div className="text-5xl font-extrabold">—</div>
            <div className="muted text-sm mt-2">
              🟡 まずは基礎レッスンとクイズを進めよう(10問以上で算出)
            </div>
          </>
        ) : (
          <>
            <div className="text-6xl font-extrabold">{r.score}%</div>
            <div className="muted text-sm mt-1">{r.message}</div>
          </>
        )}
      </section>

      <section className="card p-4">
        <h2 className="font-bold text-sm mb-2">内訳</h2>
        <ul className="text-sm space-y-1">
          <li>重要度A正答率: {Math.round(r.importanceARate * 100)}%</li>
          <li>全体正答率: {Math.round(r.overallRate * 100)}%</li>
          <li>直近模試平均: {Math.round(r.recentMockAvg * 100)}%</li>
          <li>連続学習日数: {progress.studyStreak}日</li>
          <li>復習期限切れ問題: {progress.reviewItems.filter((x) => new Date(x.nextReviewAt).getTime() <= Date.now()).length}件</li>
        </ul>
      </section>

      <section className="card p-4">
        <h2 className="font-bold text-sm mb-2">弱い分野</h2>
        {r.weakCategories.length === 0 ? (
          <p className="text-sm muted">まだ判定するデータが少ないか、目立った弱点なし。</p>
        ) : (
          <ul className="text-sm flex flex-wrap gap-2">
            {r.weakCategories.map((c) => <li key={c} className="tag">{c}</li>)}
          </ul>
        )}
      </section>

      <div className="grid grid-cols-2 gap-3">
        <Link href="/review" className="btn btn-secondary text-center">復習する</Link>
        <Link href="/mock-exam/mini20" className="btn btn-primary text-center">ミニ模試</Link>
      </div>
    </div>
  );
}
