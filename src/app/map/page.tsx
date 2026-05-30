"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useProgress } from "@/store/progressStore";
import { chapters } from "@/data/chapters";
import { lessons, getLessonsByChapter } from "@/data/lessons";

export default function MapPage() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const completed = useProgress((s) => s.completedLessonIds);
  const unlocked = useProgress((s) => s.unlockedLessonIds);
  if (!mounted) return null;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">学習マップ</h1>
      <p className="muted text-xs">
        重要度A優先。クリア(80%以上)で次が解放されるよ。
      </p>
      {chapters.map((ch) => {
        const chLessons = getLessonsByChapter(ch.id);
        const doneCount = chLessons.filter((l) => completed.includes(l.id)).length;
        return (
          <section key={ch.id} className="card p-4">
            <header className="flex items-baseline justify-between mb-2">
              <h2 className="font-bold">{ch.title}</h2>
              <span className="text-xs muted">{doneCount}/{chLessons.length}</span>
            </header>
            <p className="text-xs muted mb-3">{ch.description}</p>
            <ul className="space-y-2">
              {chLessons.map((l) => {
                const isDone = completed.includes(l.id);
                const isUnlocked = unlocked.includes(l.id) || isDone;
                return (
                  <li key={l.id}>
                    {isUnlocked ? (
                      <Link
                        href={`/lessons/${l.id}`}
                        className="card flex items-center justify-between p-3 hover:bg-[#152042]"
                      >
                        <div>
                          <div className="text-sm font-semibold">
                            {isDone ? "✅ " : "▶︎ "}
                            {l.title}
                          </div>
                          <div className="text-xs muted">
                            重要度{l.importance} / 試験頻度{l.examFrequency} / {l.estimatedMinutes}分
                          </div>
                        </div>
                        <div className="text-xs">
                          <span className={`tag tag-${l.importance}`}>{l.importance}</span>
                        </div>
                      </Link>
                    ) : (
                      <div className="card flex items-center justify-between p-3 opacity-60">
                        <div>
                          <div className="text-sm">🔒 {l.title}</div>
                          <div className="text-xs muted">前のレッスン(80%以上)で解放 ・ 重要度{l.importance}</div>
                        </div>
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
