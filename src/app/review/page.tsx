"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useProgress } from "@/store/progressStore";
import { quizzes } from "@/data/quizzes";
import { pickReviewQuizzes } from "@/lib/quizSelector";
import { inferMistakeReason, MISTAKE_REASON_LABEL } from "@/lib/mistakeClassifier";
import { withShuffledChoices, DisplayQuiz } from "@/lib/shuffleChoices";

export default function ReviewPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reviewItems = useProgress((s) => s.reviewItems);
  const recordQuiz = useProgress((s) => s.recordQuiz);

  const pool: DisplayQuiz[] = useMemo(
    () => pickReviewQuizzes(reviewItems, quizzes, 50).map(withShuffledChoices),
    [reviewItems]
  );
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);

  if (!mounted) return null;

  if (pool.length === 0) {
    return (
      <div className="card p-6 text-center space-y-4">
        <h1 className="text-xl font-bold">復習対象なし 🎉</h1>
        <p className="muted text-sm leading-7">
          今は予習に専念できるタイミング。<br/>
          間違えた問題は忘却曲線に沿ってここに自動で並びます。
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Link href="/map" className="btn btn-primary text-center">学習を続ける</Link>
          <Link href="/dashboard" className="btn btn-secondary text-center">ホームへ</Link>
        </div>
      </div>
    );
  }

  if (idx >= pool.length) {
    return (
      <div className="card p-6 text-center space-y-4">
        <h1 className="text-xl font-bold">復習完了!🎯</h1>
        <p className="muted text-sm leading-7">
          このセッション分は終わりです。<br/>
          忘れかけた頃にまたここで再出題されます。
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Link href="/map" className="btn btn-primary text-center">次のレッスンへ</Link>
          <Link href="/dashboard" className="btn btn-secondary text-center">ホームへ</Link>
        </div>
      </div>
    );
  }

  const q = pool[idx];
  const item = reviewItems.find((r) => r.quizId === q.id);

  const onChoose = (i: number) => {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
    const correct = i === q.displayCorrectIndex;
    recordQuiz(
      {
        quizId: q.id,
        selectedIndex: i,
        correct,
        answeredAt: new Date().toISOString(),
        mistakeReason: correct ? undefined : inferMistakeReason(q, i),
      },
      q.tags
    );
  };
  const onNext = () => {
    setIdx(idx + 1);
    setSelected(null);
    setRevealed(false);
  };

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <h1 className="text-lg font-bold">復習: {idx + 1}/{pool.length}</h1>
        <Link href="/dashboard" className="text-xs muted">中断</Link>
      </header>
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className={`tag tag-${q.importance}`}>{q.importance}</span>
          {item?.mistakeReasons.map((m) => (
            <span key={m} className="tag">前回:{MISTAKE_REASON_LABEL[m]}</span>
          ))}
        </div>
        <p className="font-semibold leading-7">{q.question}</p>
      </div>
      <div className="space-y-2">
        {q.displayChoices.map((c, i) => {
          const isCorrect = revealed && i === q.displayCorrectIndex;
          const isWrong = revealed && i === selected && i !== q.displayCorrectIndex;
          const base = "w-full text-left p-3 card text-sm leading-7";
          const cls = isCorrect
            ? `${base} border-emerald-400 bg-emerald-900/30`
            : isWrong
              ? `${base} border-rose-400 bg-rose-900/30`
              : `${base} hover:bg-[#152042]`;
          return (
            <button key={i} onClick={() => onChoose(i)} className={cls}>
              <span className="muted text-xs mr-2">{"ABCD"[i]}.</span>{c}
            </button>
          );
        })}
      </div>
      {revealed && (
        <>
          <section className="card p-4 space-y-2">
            <p className="text-sm">{q.explanationTrainer}</p>
            <p className="text-xs muted">ひっかけ: {q.trapPoint}</p>
          </section>
          <button className="btn btn-primary w-full" onClick={onNext}>
            次へ
          </button>
        </>
      )}
    </div>
  );
}
