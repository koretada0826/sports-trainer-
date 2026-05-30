"use client";
import { use, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { getQuizzesByLesson, getQuiz } from "@/data/quizzes";
import { lessons } from "@/data/lessons";
import { useProgress } from "@/store/progressStore";
import { inferMistakeReason } from "@/lib/mistakeClassifier";
import { withShuffledChoices, DisplayQuiz } from "@/lib/shuffleChoices";

const QUIZ_TYPE_LABEL_JA: Record<string, string> = {
  term: "用語",
  anatomy: "解剖",
  joint_action: "関節動作",
  exercise_analysis: "種目分析",
  program_design: "プログラム",
  nutrition: "栄養",
  safety: "安全管理",
  client_response: "対応",
  female_bodymake: "女性指導",
  trap: "ひっかけ",
  case_study: "ケース",
};

type ExplainTab = "elementary" | "trainer" | "exam";

export default function QuizSetPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const lesson = lessons.find((l) => l.id === id);
  const recordQuiz = useProgress((s) => s.recordQuiz);
  const unlockLesson = useProgress((s) => s.unlockLesson);
  const completeLesson = useProgress((s) => s.completeLesson);
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [missed, setMissed] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [explainTab, setExplainTab] = useState<ExplainTab>("trainer");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const pool: DisplayQuiz[] = useMemo(() => {
    if (!lesson) return [];
    return getQuizzesByLesson(id).map(withShuffledChoices);
  }, [id, lesson]);

  if (!lesson) return <div>レッスンが見つかりません</div>;
  if (!mounted) return null;

  if (finished) {
    const passRate = pool.length === 0 ? 0 : Math.round((correctCount / pool.length) * 100);
    // 少問題レッスン(3問未満)は1問正解で合格に緩和
    const required =
      pool.length < 3 ? Math.ceil(pool.length * 0.5) : Math.ceil((pool.length * (lesson.requiredScore ?? 80)) / 100);
    const passed = correctCount >= required;
    return (
      <div className="space-y-4">
        <div className="card p-6 text-center">
          <h1 className="text-2xl font-bold mb-2">{passed ? "🏆 クリア!" : "もう一歩!"}</h1>
          <div className="text-5xl font-extrabold mb-1">{passRate}%</div>
          <div className="muted text-sm">{correctCount}/{pool.length}問正解</div>
          {passed ? (
            <p className="text-xs mt-3 text-emerald-300">
              次のレッスンが解放されました。
            </p>
          ) : (
            <p className="text-xs mt-3 text-amber-300 leading-6">
              間違えた問題は復習リストに自動追加されました。<br/>
              苦手から逃げないあなたは、合格に近づいています。
            </p>
          )}
        </div>

        {missed.length > 0 && (
          <section className="card p-4">
            <h3 className="font-bold text-sm mb-2">間違えた問題</h3>
            <ul className="text-sm space-y-1 list-disc ml-5">
              {missed.map((qid) => {
                const q = getQuiz(qid);
                return <li key={qid}>{q?.question.slice(0, 40)}…</li>;
              })}
            </ul>
          </section>
        )}

        {passed ? (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Link href={`/lessons/${lesson.id}`} className="btn btn-secondary text-center">
                📖 レッスンを読み直す
              </Link>
              <button
                className="btn btn-secondary"
                onClick={() => {
                  setIdx(0);
                  setSelected(null);
                  setRevealed(false);
                  setCorrectCount(0);
                  setMissed([]);
                  setFinished(false);
                }}
              >
                🔁 もう一度解く
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/review" className="btn btn-secondary text-center">
                復習リストへ
              </Link>
              <Link href="/map" className="btn btn-primary text-center">
                マップへ進む
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-2 gap-3">
              <Link href={`/lessons/${lesson.id}`} className="btn btn-primary text-center">
                📖 レッスンを読み直す
              </Link>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setIdx(0);
                  setSelected(null);
                  setRevealed(false);
                  setCorrectCount(0);
                  setMissed([]);
                  setFinished(false);
                }}
              >
                🔁 もう一度解く
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Link href="/review" className="btn btn-secondary text-center">
                復習リストへ
              </Link>
              <Link href="/dashboard" className="btn btn-secondary text-center">
                ホームへ戻る
              </Link>
            </div>
          </>
        )}
      </div>
    );
  }

  if (pool.length === 0) {
    return <div className="card p-4">このレッスンにはクイズが未設定です。</div>;
  }

  const q = pool[idx];

  const onChoose = (i: number) => {
    if (revealed) return;
    setSelected(i);
    setRevealed(true);
    const correct = i === q.displayCorrectIndex;
    if (correct) setCorrectCount((c) => c + 1);
    else setMissed((m) => [...m, q.id]);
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
      const passRate = Math.round((correctCount / pool.length) * 100);
      // 少問題レッスン(3問未満)は1問正解で合格に緩和、それ以外はrequiredScore準拠
      const required =
        pool.length < 3 ? Math.ceil(pool.length * 0.5) : Math.ceil((pool.length * (lesson.requiredScore ?? 80)) / 100);
      const passed = correctCount >= required;
      if (passed) {
        completeLesson(lesson.id);
        const nexts = lessons.filter((l) => l.unlockedBy.includes(lesson.id));
        for (const n of nexts) unlockLesson(n.id);
      }
      setFinished(true);
    }
  };

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between">
        <Link href={`/lessons/${lesson.id}`} className="text-xs muted">← レッスンへ戻る</Link>
        <span className="text-xs muted">{idx + 1}/{pool.length}</span>
      </header>
      <div className="card p-5">
        <div className="flex items-center gap-2 mb-2">
          <span className={`tag tag-${q.importance}`}>{q.importance}</span>
          <span className="tag">難易度{q.difficulty}</span>
          <span className="tag">{QUIZ_TYPE_LABEL_JA[q.type] ?? q.type}</span>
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
        <section className="card p-4 space-y-3">
          <div className="grid grid-cols-3 gap-1 text-xs">
            {([
              { key: "elementary", label: "やさしく" },
              { key: "trainer", label: "本質" },
              { key: "exam", label: "試験対策" },
            ] as const).map((t) => (
              <button
                key={t.key}
                onClick={() => setExplainTab(t.key)}
                className={
                  explainTab === t.key
                    ? "py-2 rounded bg-quest-accent text-[#0b1224] font-semibold"
                    : "py-2 rounded bg-[#152042] text-quest-dim"
                }
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="text-sm leading-7">
            {explainTab === "elementary" && q.explanationElementary}
            {explainTab === "trainer" && q.explanationTrainer}
            {explainTab === "exam" && q.explanationExam}
          </p>
          <details className="text-sm">
            <summary className="font-bold text-sm cursor-pointer">なぜ他の選択肢は違うのか</summary>
            <ul className="text-sm space-y-1 mt-2">
              {q.displayWhyOtherChoicesAreWrong.map((w, i) => (
                <li key={i}>
                  <span className="muted text-xs mr-2">{"ABCD"[i]}.</span>{w}
                </li>
              ))}
            </ul>
          </details>
          {q.trapPoint && (
            <details className="text-sm">
              <summary className="font-bold text-sm cursor-pointer">ひっかけポイント</summary>
              <p className="text-sm mt-2">{q.trapPoint}</p>
            </details>
          )}
        </section>
      )}

      <div>
        {revealed && (
          <button className="btn btn-primary w-full" onClick={onNext}>
            {idx + 1 < pool.length ? "次の問題へ" : "結果を見る"}
          </button>
        )}
      </div>
    </div>
  );
}
