"use client";
import { useEffect, useState } from "react";
import { useProgress } from "@/store/progressStore";
import { quizzes } from "@/data/quizzes";
import { MISTAKE_REASON_LABEL } from "@/lib/mistakeClassifier";

export default function WeaknessPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reviewItems = useProgress((s) => s.reviewItems);
  if (!mounted) return null;

  const reasonCount: Record<string, number> = {};
  for (const r of reviewItems) {
    for (const m of r.mistakeReasons) {
      reasonCount[m] = (reasonCount[m] ?? 0) + 1;
    }
  }
  const sorted = Object.entries(reasonCount).sort((a, b) => b[1] - a[1]);

  const byId = new Map(quizzes.map((q) => [q.id, q]));

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">弱点分析</h1>
      <section className="card p-4">
        <h2 className="font-bold mb-2 text-sm">間違いの理由ランキング</h2>
        {sorted.length === 0 ? (
          <p className="text-sm muted">まだデータが少ないよ。クイズを解いてみよう。</p>
        ) : (
          <ul className="text-sm space-y-1">
            {sorted.map(([k, v]) => (
              <li key={k}>
                <span className="tag">
                  {MISTAKE_REASON_LABEL[k as keyof typeof MISTAKE_REASON_LABEL] ?? k}
                </span>{" "}
                <span className="muted text-xs">×{v}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="card p-4">
        <h2 className="font-bold mb-2 text-sm">復習リスト({reviewItems.length}件)</h2>
        {reviewItems.length === 0 ? (
          <p className="text-sm muted">まだ復習対象はないよ。クイズに挑戦すると、間違えた問題がここに並ぶよ。</p>
        ) : (
          <ul className="text-sm space-y-2">
            {[...reviewItems]
              .sort((a, b) => new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime())
              .slice(0, 30)
              .map((r) => {
                const q = byId.get(r.quizId);
                return (
                  <li key={r.quizId} className="card p-3">
                    <div className="text-xs muted">次の復習: {new Date(r.nextReviewAt).toLocaleDateString()}</div>
                    <div className="text-sm mt-1">{q?.question ?? r.quizId}</div>
                  </li>
                );
              })}
          </ul>
        )}
      </section>
    </div>
  );
}
