"use client";
import { use } from "react";
import Link from "next/link";
import { muscles } from "@/data/muscles";
import { lessons } from "@/data/lessons";
import { BodySilhouette, MUSCLE_VISUAL_VIEW } from "@/components/anatomy/BodySilhouette";

const MUSCLE_TO_VISUAL: Record<string, string> = {
  "m-pec-major": "pectoralis-major",
  "m-lat": "latissimus-dorsi",
  "m-deltoid": "deltoid",
  "m-rectus-abdominis": "abdominals",
  "m-obliques": "abdominals",
  "m-tva": "abdominals",
  "m-glute-max": "gluteus-maximus",
  "m-glute-med": "gluteus-medius",
  "m-quads": "quadriceps",
  "m-hamstrings": "hamstrings",
};

export default function MuscleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const m = muscles.find((x) => x.id === id);
  if (!m) return <div>筋が見つかりません</div>;
  const visualKey = MUSCLE_TO_VISUAL[m.id];
  const view = visualKey ? MUSCLE_VISUAL_VIEW[visualKey] : "front";
  // 完全一致+部分一致(かっこ書き名称を含めて柔軟に対応)
  const muscleKeywords = [
    m.name,
    ...m.name.split(/[(()・]/).filter((s) => s.length >= 2),
  ];
  const relatedLessons = lessons.filter((l) =>
    l.relatedMuscles?.some((rm) =>
      muscleKeywords.some((kw) => rm.includes(kw) || kw.includes(rm))
    )
  );
  return (
    <div className="space-y-4">
      <Link href="/anatomy/muscles" className="text-xs muted">← 筋肉図鑑へ</Link>
      <header>
        <h1 className="text-2xl font-extrabold">{m.name}</h1>
        <p className="muted text-xs">{m.reading} / {m.english}</p>
      </header>
      {visualKey && (
        <section className="card p-3 flex justify-center">
          <BodySilhouette highlight={visualKey} view={view} className="w-48 h-72" />
        </section>
      )}
      <section className="card p-4 space-y-1">
        <h3 className="font-bold text-sm">場所</h3>
        <p className="text-sm">{m.location}</p>
      </section>
      <section className="card p-4">
        <h3 className="font-bold text-sm mb-1">主な働き</h3>
        <ul className="text-sm list-disc ml-5">
          {m.primaryActions.map((a, i) => <li key={i}>{a}</li>)}
        </ul>
      </section>
      <section className="card p-4">
        <h3 className="font-bold text-sm mb-1">関連種目</h3>
        <ul className="text-sm flex flex-wrap gap-2">
          {m.relatedExercises.map((e) => <li key={e} className="tag">{e}</li>)}
        </ul>
      </section>
      <section className="card p-4">
        <h3 className="font-bold text-sm mb-1">女性向けボディメイクでの活用</h3>
        <p className="text-sm leading-7">{m.bodyMakeUse}</p>
      </section>
      <section className="card p-4">
        <h3 className="font-bold text-sm mb-1">よくあるNGフォーム</h3>
        <ul className="text-sm list-disc ml-5">{m.ngForms.map((n, i) => <li key={i}>{n}</li>)}</ul>
      </section>
      <section className="card p-4">
        <h3 className="font-bold text-sm mb-1">覚え方</h3>
        <p className="text-sm">{m.memoryTip}</p>
      </section>
      <section className="card p-4">
        <h3 className="font-bold text-sm mb-1">試験で狙われるポイント</h3>
        <ul className="text-sm list-disc ml-5">
          {m.examPoints.map((p, i) => <li key={i}>{p}</li>)}
        </ul>
      </section>
      {relatedLessons.length > 0 && (
        <section className="card p-4">
          <h3 className="font-bold text-sm mb-1">関連レッスン</h3>
          <ul className="text-sm space-y-1">
            {relatedLessons.map((l) => (
              <li key={l.id}>
                <Link href={`/lessons/${l.id}`} className="underline">
                  {l.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
