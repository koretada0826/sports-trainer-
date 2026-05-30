import type { Quiz, MistakeReason } from "@/types";

const TYPE_TO_REASON: Record<string, MistakeReason> = {
  term: "term_confusion",
  anatomy: "muscle_action",
  joint_action: "joint_action",
  exercise_analysis: "exercise_muscle_link",
  program_design: "field_application",
  nutrition: "nutrition_concept",
  safety: "safety_priority",
  client_response: "field_application",
  female_bodymake: "field_application",
  trap: "trap_fall",
  case_study: "field_application",
};

export function inferMistakeReason(quiz: Quiz, selectedIndex: number): MistakeReason {
  if (quiz.type === "trap") return "trap_fall";
  if (selectedIndex === -1) return "misread_question";
  return TYPE_TO_REASON[quiz.type] ?? "unknown_term";
}

export const MISTAKE_REASON_LABEL: Record<MistakeReason, string> = {
  unknown_term: "用語を知らなかった",
  term_confusion: "似た用語と混同した",
  muscle_action: "筋肉の作用を間違えた",
  joint_action: "関節動作を間違えた",
  exercise_muscle_link: "種目と筋肉の関係を間違えた",
  safety_priority: "安全管理の優先順位を間違えた",
  nutrition_concept: "栄養の考え方を間違えた",
  misread_question: "問題文の読み間違い",
  trap_fall: "ひっかけに引っかかった",
  field_application: "現場応用ができなかった",
};
