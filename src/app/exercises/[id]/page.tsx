"use client";
import { use } from "react";
import Link from "next/link";
import { exercises } from "@/data/exercises";

export default function ExerciseDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const e = exercises.find((x) => x.id === id);
  if (!e) return <div>種目が見つかりません</div>;
  return (
    <div className="space-y-4">
      <Link href="/exercises" className="text-xs muted">← 種目図鑑へ</Link>
      <h1 className="text-2xl font-extrabold">{e.name}</h1>
      <p className="muted text-xs">{e.reading}</p>

      <section className="card p-4">
        <h3 className="font-bold text-sm mb-1">主働筋</h3>
        <p className="text-sm">{e.primaryMuscles.join("、")}</p>
        <h3 className="font-bold text-sm mt-2 mb-1">協働筋</h3>
        <p className="text-sm">{e.secondaryMuscles.join("、")}</p>
        <h3 className="font-bold text-sm mt-2 mb-1">関節動作</h3>
        <p className="text-sm">{e.jointActions.join("、")}</p>
      </section>

      <section className="card p-4">
        <h3 className="font-bold text-sm mb-1">フォームのポイント</h3>
        <ul className="text-sm list-disc ml-5">{e.formCues.map((c, i) => <li key={i}>{c}</li>)}</ul>
      </section>

      <section className="card p-4">
        <h3 className="font-bold text-sm mb-1">よくあるNGフォーム</h3>
        <ul className="text-sm list-disc ml-5">{e.ngForms.map((c, i) => <li key={i}>{c}</li>)}</ul>
        <h3 className="font-bold text-sm mt-2 mb-1">修正キュー</h3>
        <ul className="text-sm list-disc ml-5">{e.correctionCues.map((c, i) => <li key={i}>{c}</li>)}</ul>
      </section>

      <section className="card p-4">
        <h3 className="font-bold text-sm mb-1">初心者へのメモ</h3>
        <p className="text-sm leading-7">{e.beginnerNote}</p>
        <h3 className="font-bold text-sm mt-2 mb-1">女性向けボディメイクでの活用</h3>
        <p className="text-sm leading-7">{e.femaleBodyMakeUse}</p>
      </section>

      <section className="card p-4">
        <h3 className="font-bold text-sm mb-1">禁忌・注意</h3>
        <ul className="text-sm list-disc ml-5">
          {e.contraindications.map((c, i) => <li key={i}>{c}</li>)}
        </ul>
      </section>
    </div>
  );
}
