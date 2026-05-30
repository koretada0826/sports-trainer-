import type { Quiz } from "@/types";

// 決定論的なシャッフル: quiz.id をシードに、各quizの選択肢順を毎回同じ並びで混ぜる。
// 静的データの正解インデックス偏り(index=1集中)を表示時に均す目的。
// `whyOtherChoicesAreWrong` も同じ並びにマッピングし直して整合性を保つ。

function hashSeed(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function mulberry32(a: number) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type DisplayQuiz = Quiz & {
  displayChoices: string[];
  displayCorrectIndex: 0 | 1 | 2 | 3;
  displayWhyOtherChoicesAreWrong: string[];
};

export function withShuffledChoices(q: Quiz): DisplayQuiz {
  const seed = hashSeed(q.id);
  const rand = mulberry32(seed);
  const indices = [0, 1, 2, 3];
  for (let i = indices.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  const displayChoices = indices.map((i) => q.choices[i]);
  const displayWhy = indices.map((i) => q.whyOtherChoicesAreWrong[i] ?? "");
  const displayCorrectIndex = indices.indexOf(q.correctIndex) as 0 | 1 | 2 | 3;
  return {
    ...q,
    displayChoices,
    displayWhyOtherChoicesAreWrong: displayWhy,
    displayCorrectIndex,
  };
}
