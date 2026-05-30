"use client";
import { useProgress } from "@/store/progressStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { StudyPlan } from "@/types";

const plans: { id: StudyPlan; label: string; minutes: number; desc: string }[] = [
  { id: "15min", label: "1日15分", minutes: 15, desc: "超最低限。隙間時間で。" },
  { id: "30min", label: "1日30分", minutes: 30, desc: "最短合格ライト。" },
  { id: "60min", label: "1日60分", minutes: 60, desc: "🌟 おすすめ。多くの人にちょうどよい。" },
  { id: "90min", label: "1日90分", minutes: 90, desc: "短期集中。" },
  { id: "120min", label: "1日120分", minutes: 120, desc: "ガチ短期合格。" },
];

export default function Home() {
  const router = useRouter();
  const onboarded = useProgress((s) => s.onboarded);
  const setPlan = useProgress((s) => s.setStudyPlan);
  const completeOnboarding = useProgress((s) => s.completeOnboarding);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && onboarded) router.replace("/dashboard");
  }, [mounted, onboarded, router]);

  const choose = (id: StudyPlan) => {
    setPlan(id);
    completeOnboarding();
    router.replace("/dashboard");
  };

  if (!mounted) return null;

  return (
    <div className="space-y-6">
      <header className="text-center mt-4">
        <h1 className="text-3xl font-extrabold bg-gradient-to-r from-quest-accent to-quest-pink bg-clip-text text-transparent">
          NSCA-CPT QUEST PRO
        </h1>
        <p className="muted mt-2 text-sm">
          視覚型・RPG型・深掘り型でNSCA-CPT合格を目指す学習アプリ。
        </p>
      </header>

      <section className="card p-5">
        <h2 className="font-bold mb-2">最初に学習プランを選ぼう</h2>
        <p className="muted text-sm mb-4">
          あとから変更できます。最初の数日は無理しないペースで。
        </p>
        <div className="space-y-2">
          {plans.map((p) => (
            <button
              key={p.id}
              onClick={() => choose(p.id)}
              className="w-full text-left card p-4 hover:bg-[#152042] transition"
            >
              <div className="flex items-baseline justify-between">
                <div className="font-bold">{p.label}</div>
                <div className="text-xs muted">{p.minutes}分/日</div>
              </div>
              <div className="text-xs muted mt-1">{p.desc}</div>
            </button>
          ))}
        </div>
      </section>

      <section className="card p-4">
        <h3 className="font-bold mb-1">このアプリでできること</h3>
        <ul className="text-sm muted space-y-1 list-disc ml-5">
          <li>3段階解説(小学生 / トレーナー / 試験対策)</li>
          <li>オリジナル4択問題100問+模試</li>
          <li>忘却曲線で自動復習</li>
          <li>重要度Aに連動した合格可能性スコア</li>
          <li>筋肉・関節・種目図鑑</li>
        </ul>
        <p className="dim text-[11px] mt-2">
          本アプリの教材・問題はすべて当方が独自に作成したオリジナル文章で、特定教材の複製ではありません。医療行為・診断・処方を行うものではありません。
        </p>
      </section>
    </div>
  );
}
