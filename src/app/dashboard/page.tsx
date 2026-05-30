"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useProgress } from "@/store/progressStore";
import { lessons } from "@/data/lessons";
import { quizzes } from "@/data/quizzes";
import { buildTodayPlan } from "@/lib/planBuilder";
import { computeReadiness } from "@/lib/scoring";

export default function DashboardPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const progress = useProgress();

  if (!mounted) return null;

  if (!progress.onboarded) {
    return (
      <div className="card p-5">
        <p>最初にプランを選ぼう。</p>
        <Link href="/" className="btn btn-primary inline-block mt-3">
          プラン選択へ
        </Link>
      </div>
    );
  }

  const { items, estimatedMinutes } = buildTodayPlan(progress, lessons, quizzes);
  const readiness = computeReadiness(progress, quizzes);

  return (
    <div className="space-y-5">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold">こんにちは!</h1>
          <p className="muted text-xs">
            連続学習{progress.studyStreak}日 ・ 累計{progress.totalStudyMinutes}分 ・ プラン{progress.studyPlan}
          </p>
          <p className="muted text-xs mt-1">
            レッスン進捗: {progress.completedLessonIds.length}/{lessons.length} 完了
          </p>
        </div>
        <Link href="/settings" className="btn btn-ghost text-xs">⚙ 設定</Link>
      </header>

      <section className="card p-5">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs muted">合格可能性</div>
            <div className="text-4xl font-extrabold leading-none mt-1">
              {progress.quizAttempts.length < 10 ? (
                <span>—</span>
              ) : (
                <>
                  {readiness.score}
                  <span className="text-base muted">%</span>
                </>
              )}
            </div>
            <div className="text-xs mt-1">
              {progress.quizAttempts.length < 10
                ? `🟢 基礎フェーズ・あと${10 - progress.quizAttempts.length}問で算出開始`
                : labelFor(readiness.level)}
            </div>
          </div>
          <Link href="/analytics/readiness" className="btn btn-secondary text-xs">
            詳細
          </Link>
        </div>
        {progress.quizAttempts.length >= 10 && readiness.importanceALocked && (
          <p className="text-xs text-amber-300 mt-2">
            重要度Aの正答率が80%未満です。表示は79%で頭打ちにしています。
          </p>
        )}
        <p className="text-xs muted mt-2">{readiness.message}</p>
      </section>

      <section className="card p-5">
        <h2 className="font-bold mb-1">今日の学習プラン</h2>
        <p className="muted text-xs mb-3">
          見積もり {estimatedMinutes}分 ・ 上から順にどうぞ
        </p>
        <ul className="space-y-2">
          {items.map((i, idx) => (
            <li key={idx}>
              <Link
                href={i.href}
                className="card flex items-center justify-between p-3 hover:bg-[#152042]"
              >
                <div>
                  <div className="font-semibold text-sm">{i.label}</div>
                  <div className="text-xs muted">{i.detail}</div>
                </div>
                <div className="text-xs muted">{i.minutes}分</div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <Link href="/map" className="card p-4">
          <div className="font-bold">🗺️ 学習マップ</div>
          <div className="text-xs muted mt-1">ステージを進める</div>
        </Link>
        {progress.completedLessonIds.length >= 5 && progress.quizAttempts.length >= 10 ? (
          <Link href="/mock-exam/mini20" className="card p-4">
            <div className="font-bold">📝 ミニ模試</div>
            <div className="text-xs muted mt-1">20問・10〜15分</div>
          </Link>
        ) : (
          <Link href="/anatomy/joints" className="card p-4">
            <div className="font-bold">🦴 関節図鑑</div>
            <div className="text-xs muted mt-1">
              ミニ模試まで: あと{Math.max(0, 5 - progress.completedLessonIds.length)}レッスン・{Math.max(0, 10 - progress.quizAttempts.length)}問
            </div>
          </Link>
        )}
        <Link href="/anatomy/muscles" className="card p-4">
          <div className="font-bold">📚 筋肉図鑑</div>
          <div className="text-xs muted mt-1">図解で記憶</div>
        </Link>
        <Link href="/exercises" className="card p-4">
          <div className="font-bold">🏋️ 種目図鑑</div>
          <div className="text-xs muted mt-1">主働筋・NGフォーム</div>
        </Link>
      </section>
    </div>
  );
}

function labelFor(level: string) {
  switch (level) {
    case "safe":
      return "🟢 かなり安全圏";
    case "pass":
      return "🟢 合格圏";
    case "almost":
      return "🟡 あと少し";
    case "risky":
      return "🟠 もうひと押しで合格圏";
    default:
      return "🟠 基礎フェーズ・着実に積み上げ中";
  }
}
