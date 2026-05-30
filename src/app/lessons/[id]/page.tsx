"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { lessons } from "@/data/lessons";
import { useProgress } from "@/store/progressStore";
import { BodySilhouette, MUSCLE_VISUAL_VIEW } from "@/components/anatomy/BodySilhouette";
import { JointActionDiagram } from "@/components/anatomy/JointDiagram";

type Tab = "elem" | "trainer" | "exam";

export default function LessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const lesson = lessons.find((l) => l.id === id);
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("trainer");
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const addMinutes = useProgress((s) => s.addStudyMinutes);
  const completed = useProgress((s) => s.completedLessonIds.includes(id));

  if (!lesson) return <div>レッスンが見つかりません</div>;

  const visualView =
    lesson.visualKey && MUSCLE_VISUAL_VIEW[lesson.visualKey]
      ? MUSCLE_VISUAL_VIEW[lesson.visualKey]
      : "front";

  const explanation =
    tab === "elem"
      ? lesson.elementaryExplanation
      : tab === "trainer"
        ? lesson.trainerExplanation
        : lesson.examExplanation;

  return (
    <div className="space-y-4">
      <Link href="/map" className="text-xs muted">← マップへ戻る</Link>
      <header>
        <div className="flex items-center gap-2 mb-1">
          <span className={`tag tag-${lesson.importance}`}>重要度{lesson.importance}</span>
          <span className="tag">試験頻度{lesson.examFrequency}/5</span>
          <span className="tag">{lesson.estimatedMinutes}分</span>
        </div>
        <h1 className="text-2xl font-extrabold">{lesson.title}</h1>
      </header>

      <section className="card p-4">
        <h2 className="font-bold text-sm mb-2">今日のゴール</h2>
        <ul className="text-sm space-y-1 list-disc ml-5">
          {lesson.goals.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>
      </section>

      {lesson.visualType === "muscle" && lesson.visualKey && (
        <section className="card p-3 flex justify-center">
          <BodySilhouette
            highlight={lesson.visualKey}
            view={visualView}
            className="w-48 h-72"
          />
        </section>
      )}
      {lesson.visualType === "joint" && (
        <section className="card p-3 flex justify-center">
          <JointActionDiagram className="w-full max-w-md" />
        </section>
      )}

      <section className="card p-1 flex">
        <TabBtn active={tab === "elem"} onClick={() => setTab("elem")}>
          やさしく
        </TabBtn>
        <TabBtn active={tab === "trainer"} onClick={() => setTab("trainer")}>
          本質
        </TabBtn>
        <TabBtn active={tab === "exam"} onClick={() => setTab("exam")}>
          試験対策
        </TabBtn>
      </section>

      <section className="card p-4 lesson-md">
        <p className="text-[15px] leading-8 whitespace-pre-wrap">{explanation}</p>
      </section>

      <section className="card p-4">
        <h3 className="font-bold mb-1 text-sm">覚え方</h3>
        <ul className="text-sm space-y-1 list-disc ml-5">
          {lesson.memoryTips.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="card p-4">
        <h3 className="font-bold mb-1 text-sm">重要ポイント</h3>
        <ul className="text-sm space-y-1 list-disc ml-5">
          {lesson.keyPoints.map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>
      </section>

      {lesson.commonMistakes.length > 0 && (
        <section className="card p-4">
          <h3 className="font-bold mb-1 text-sm">よくある勘違い</h3>
          <ul className="text-sm space-y-1 list-disc ml-5">
            {lesson.commonMistakes.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>
        </section>
      )}

      {lesson.bodyMakeApplication && (
        <section className="card p-4">
          <h3 className="font-bold mb-1 text-sm">女性向けボディメイクへの応用</h3>
          <p className="text-sm leading-7">{lesson.bodyMakeApplication}</p>
        </section>
      )}

      <button
        className="btn btn-primary w-full"
        onClick={() => {
          addMinutes(lesson.estimatedMinutes);
          router.push(`/quiz/${lesson.id}`);
        }}
      >
        {completed ? "🔁 もう一度クイズに挑戦" : "✏️ クイズに挑戦"}
      </button>
    </div>
  );
}

function TabBtn({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 py-2 rounded-lg text-sm ${active ? "bg-quest-accent text-white" : "muted"}`}
    >
      {children}
    </button>
  );
}
