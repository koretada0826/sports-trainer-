"use client";
import { useEffect, useState } from "react";
import { useProgress } from "@/store/progressStore";
import type { StudyPlan } from "@/types";

const plans: { id: StudyPlan; label: string }[] = [
  { id: "15min", label: "1日15分" },
  { id: "30min", label: "1日30分" },
  { id: "60min", label: "1日60分" },
  { id: "90min", label: "1日90分" },
  { id: "120min", label: "1日120分" },
];

export default function SettingsPage() {
  const [mounted, setMounted] = useState(false);
  const [confirmStage, setConfirmStage] = useState<0 | 1>(0);
  useEffect(() => setMounted(true), []);
  const studyPlan = useProgress((s) => s.studyPlan);
  const setPlan = useProgress((s) => s.setStudyPlan);
  const reset = useProgress((s) => s.resetAll);
  if (!mounted) return null;

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">設定</h1>
      <section className="card p-4">
        <h2 className="font-bold text-sm mb-2">学習プラン</h2>
        <div className="grid grid-cols-2 gap-2">
          {plans.map((p) => (
            <button
              key={p.id}
              onClick={() => setPlan(p.id)}
              className={`btn ${studyPlan === p.id ? "btn-primary" : "btn-secondary"}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </section>
      <section className="card p-4 space-y-3">
        <h2 className="font-bold text-sm text-rose-300">⚠️ 危険な操作</h2>
        {confirmStage === 0 ? (
          <button
            onClick={() => setConfirmStage(1)}
            className="btn btn-danger w-full"
          >
            進捗をリセット
          </button>
        ) : (
          <div className="space-y-2">
            <p className="text-xs text-rose-200 leading-6">
              これまでの学習履歴・連続日数・復習データすべてが消えます。
              復元はできません。本当に良いですか?
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setConfirmStage(0)}
                className="btn btn-secondary"
              >
                キャンセル
              </button>
              <button
                onClick={() => {
                  reset();
                  setConfirmStage(0);
                }}
                className="btn btn-danger"
              >
                はい、リセットする
              </button>
            </div>
          </div>
        )}
      </section>
      <section className="card p-4">
        <h2 className="font-bold text-sm mb-1">免責事項</h2>
        <p className="text-xs muted leading-6">
          本アプリは独自に作成したオリジナル教材・問題で構成されています。NSCA公式教材の代替ではありません。
          医療行為・診断・処方を行うものではありません。痛み・既往・症状がある場合は必要に応じて医療機関等の専門家に相談してください。
        </p>
      </section>
    </div>
  );
}
