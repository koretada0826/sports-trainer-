"use client";
import { use, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { quizzes } from "@/data/quizzes";
import { useProgress } from "@/store/progressStore";
import { pickMiniMockSet } from "@/lib/quizSelector";
import { inferMistakeReason } from "@/lib/mistakeClassifier";
import { withShuffledChoices, DisplayQuiz } from "@/lib/shuffleChoices";
import type { MockExamResult, Importance } from "@/types";

const QUIZ_TYPE_LABEL: Record<string, string> = {
  term: "用語理解",
  anatomy: "解剖学",
  joint_action: "関節動作",
  exercise_analysis: "種目分析",
  program_design: "プログラム設計",
  nutrition: "栄養",
  safety: "安全管理",
  client_response: "クライアント対応",
  female_bodymake: "女性向け指導",
  trap: "ひっかけ",
  case_study: "ケーススタディ",
};

export default function MockExamPage({ params }: { params: Promise<{ type: string }> }) {
  const { type } = use(params);
  const count = type === "mini20" ? 20 : type === "full50" ? 50 : 20;
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const recordMock = useProgress((s) => s.recordMockExam);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState<{ q: DisplayQuiz; sel: number; correct: boolean }[]>([]);
  const [finished, setFinished] = useState(false);
  const [startedAt] = useState(() => new Date().toISOString());

  const pool: DisplayQuiz[] = useMemo(
    () => pickMiniMockSet(quizzes, count).map(withShuffledChoices),
    [count]
  );

  if (!mounted) return null;

  if (finished) {
    const correct = answers.filter((a) => a.correct).length;
    const total = answers.length;
    const rate = total ? Math.round((correct / total) * 100) : 0;
    const byCategory: Record<string, { total: number; correct: number }> = {};
    const byImportance: Record<Importance, { total: number; correct: number }> = {
      A: { total: 0, correct: 0 },
      B: { total: 0, correct: 0 },
      C: { total: 0, correct: 0 },
    };
    for (const a of answers) {
      const k = a.q.type;
      byCategory[k] = byCategory[k] ?? { total: 0, correct: 0 };
      byCategory[k].total += 1;
      if (a.correct) byCategory[k].correct += 1;
      byImportance[a.q.importance].total += 1;
      if (a.correct) byImportance[a.q.importance].correct += 1;
    }
    const result: MockExamResult = {
      id: `mr-${Date.now()}`,
      type: type === "full50" ? "mid50" : "mini20",
      startedAt,
      finishedAt: new Date().toISOString(),
      totalQuestions: total,
      correctCount: correct,
      byCategory,
      byImportance,
      weakTags: Object.entries(byCategory)
        .filter(([, v]) => v.total >= 2 && v.correct / v.total < 0.7)
        .map(([k]) => k),
    };

    return <ResultView rate={rate} result={result} onSave={() => recordMock(result)} />;
  }

  if (pool.length === 0) return <div>問題が不足しています。</div>;

  const q = pool[idx];

  const onChoose = (i: number) => {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
    const correct = i === q.displayCorrectIndex;
    setAnswers((a) => [...a, { q, sel: i, correct }]);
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
    if (idx + 1 < pool.length) {
      setIdx(idx + 1);
      setSelected(null);
      setRevealed(false);
    } else {
      setFinished(true);
    }
  };

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <Link href="/mock-exam" className="text-xs muted">← 模試一覧</Link>
        <span className="text-xs muted">{idx + 1}/{pool.length}</span>
      </header>
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className={`tag tag-${q.importance}`}>{q.importance}</span>
          <span className="tag">難易度{q.difficulty}</span>
        </div>
        <h1 className="text-base font-semibold leading-7">{q.question}</h1>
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
              <span className="muted text-xs mr-2">{"ABCD"[i]}.</span>
              {c}
            </button>
          );
        })}
      </div>
      {revealed && (
        <section className="card p-4 space-y-2">
          <p className="text-sm">{q.explanationTrainer}</p>
          <p className="text-xs muted">ひっかけ: {q.trapPoint}</p>
        </section>
      )}
      {revealed && (
        <button className="btn btn-primary w-full" onClick={onNext}>
          {idx + 1 < pool.length ? "次へ" : "結果を見る"}
        </button>
      )}
    </div>
  );
}

function ResultView({
  rate,
  result,
  onSave,
}: {
  rate: number;
  result: MockExamResult;
  onSave: () => void;
}) {
  useEffect(() => {
    onSave();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="space-y-4">
      <div className="card p-6 text-center">
        <h1 className="text-2xl font-bold mb-1">模試結果</h1>
        <div className="text-5xl font-extrabold">{rate}%</div>
        <div className="muted text-sm mt-1">
          {result.correctCount} / {result.totalQuestions}問
        </div>
        <p className="text-xs mt-3 leading-6">
          {rate >= 80
            ? "合格圏。重要度Aの取りこぼしだけ確認しておこう。"
            : rate >= 60
              ? "あと一歩。間違えた問題は復習リストに入っています。"
              : "今は弱点が見えた瞬間。ここから一番伸びます。復習で着実に固めよう。"}
        </p>
      </div>

      <section className="card p-4">
        <h2 className="font-bold mb-2 text-sm">重要度別正答率</h2>
        <ul className="text-sm space-y-2">
          {(["A", "B", "C"] as const).map((imp) => {
            const v = result.byImportance[imp];
            const r = v.total ? Math.round((v.correct / v.total) * 100) : 0;
            const barColor = imp === "A" ? "bg-rose-400" : imp === "B" ? "bg-blue-400" : "bg-slate-400";
            return (
              <li key={imp} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span>
                    <span className={`tag tag-${imp}`}>{imp}</span>{" "}
                    {v.correct} / {v.total}
                  </span>
                  <span className="muted">{r}%</span>
                </div>
                <div className="h-2 bg-[#1f2a44] rounded-full overflow-hidden">
                  <div
                    className={`h-full ${barColor}`}
                    style={{ width: `${r}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card p-4">
        <h2 className="font-bold mb-2 text-sm">問題タイプ別正答率</h2>
        <ul className="text-sm space-y-1">
          {Object.entries(result.byCategory).map(([k, v]) => (
            <li key={k}>
              {QUIZ_TYPE_LABEL[k] ?? k}: {v.correct} / {v.total} (
              {v.total ? Math.round((v.correct / v.total) * 100) : 0}%)
            </li>
          ))}
        </ul>
      </section>

      <section className="card p-4">
        <h2 className="font-bold mb-2 text-sm">優先復習タグ</h2>
        {result.weakTags.length === 0 ? (
          <p className="text-sm muted">特に弱点なし。良いペース。</p>
        ) : (
          <ul className="text-sm flex flex-wrap gap-2">
            {result.weakTags.map((t) => (
              <li key={t} className="tag">{t}</li>
            ))}
          </ul>
        )}
      </section>

      <div className="grid grid-cols-2 gap-3">
        <Link href="/review" className="btn btn-secondary text-center">復習へ</Link>
        <Link href="/dashboard" className="btn btn-primary text-center">ホームへ</Link>
      </div>
    </div>
  );
}
