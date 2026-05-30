# NSCA-CPT QUEST PRO

NSCA-CPT合格を目指す視覚型・RPG型・深掘り型のWeb学習アプリ(完全オリジナル教材)。
小学生にもわかる解説から、試験で解ける解説、現場で説明できる応用まで、3段階で学習できます。

## 起動方法

```bash
npm install
npm run dev
# http://localhost:3000
```

本番ビルド:

```bash
npm run build
npm start
```

## 機能一覧

- **オンボーディング**: 学習プラン(15/30/60/90/120分)を選択
- **ダッシュボード**: 合格可能性スコア、今日の学習プラン、ストリーク
   - 初日(クイズ未経験)は合格可能性を「—」表示にし、赤表示で挫折させない設計
- **学習マップ**: チャプター/レッスンを段階解放(80%でクリア)
- **レッスン**: 「小学生 / トレーナー / 試験対策」の3モードタブ + SVG図解
- **クイズ**: オリジナル4択問題、解説4種(初学者/トレーナー/試験/他選択肢)+ ひっかけポイント
   - 選択肢はランタイムでquiz.idシードに決定論的にシャッフル → index偏りを表示時に均し、毎回同じ並び
   - 80%未満時の結果画面に「レッスンを読み直す」ボタン + 間違えた問題の一覧を表示
- **20問ミニ模試**: 重要度A優先のサンプリング、結果は弱点タグで自動分析(初日は強制誘導しない)
- **復習**: 忘却曲線(当日/翌日/3日/7日/14日)で再出題
- **弱点分析**: 誤答理由を10カテゴリに自動分類して可視化
- **筋肉図鑑**: 18筋。SVGハイライト・関連種目・試験ポイント
- **関節図鑑 / 種目図鑑**: 動作・主働筋・NGフォーム・修正キュー
- **合格可能性スコア**: 重要度A正答率にクランプをかけ、見かけ合格率を防止

## コンテンツ規模(MVP)

- チャプター: 13章
- レッスン: 30本(うち重要度A中心)
- オリジナル問題: 112問(重要度A 67問程度)
- 筋肉: 18 / 関節: 6 / 種目: 13

カバー領域:
- 試験全体像・職域(c-1)
- 人体・動作用語(c-2/c-3)
- 主働拮抗・収縮様式(c-4)
- 上半身・下半身解剖(c-5/c-6)
- 運動生理学(エネルギー代謝・心拍ゾーン・カルボーネン法)(c-8)
- プログラム設計(FITT・原則・目的別RM/休憩)(c-10)
- 種目分析と修正(c-11)
- 栄養(カロリー収支・タンパク質・ダイエット)(c-12)
- クライアント評価(体組成・フィットネステスト)(c-13)
- 安全管理・職域・特殊集団(c-14)
- 章末ミニ模試(c-15)

## ディレクトリ構成

```
src/
  app/                  # Next.js App Router の画面
    page.tsx            # オンボーディング
    dashboard/
    map/
    lessons/[id]/
    quiz/[id]/
    mock-exam/[type]/
    review/
    anatomy/muscles/, joints/
    exercises/[id]/
    analytics/readiness/, weakness/
    settings/
  components/
    layout/             # BottomNav 等
    anatomy/            # BodySilhouette, JointDiagram (SVG)
  data/
    chapters.ts         # 章
    lessons.ts          # 25レッスン(MVP)
    quizzes.ts          # 100問オリジナル
    muscles.ts          # 筋肉図鑑
    joints.ts           # 関節図鑑
    exercises.ts        # 種目図鑑
  lib/
    scoring.ts          # 合格可能性スコア(重要度Aクランプつき)
    reviewScheduler.ts  # 忘却曲線
    planBuilder.ts      # 今日の学習プラン生成
    quizSelector.ts     # 復習・模試の出題サンプリング
    mistakeClassifier.ts# 誤答理由の自動分類
  store/
    progressStore.ts    # Zustand + persist(localStorage)
  types/
    index.ts            # 全型定義
```

## 教材データの追加方法

### レッスンを追加する

`src/data/lessons.ts` に `Lesson` 型のオブジェクトを追加します。
必須フィールド:

- `id` (慣例: `l-{chapter}-{order}`)
- `chapterId`, `order`, `title`, `category`
- `difficulty: 1〜5`, `importance: "A"|"B"|"C"`, `examFrequency: 1〜5`
- `unlockedBy: string[]`(前提レッスンID)
- `requiredScore: 80`(合格判定%)
- `goals[]`, `elementaryExplanation`, `trainerExplanation`, `examExplanation`
- `visualType`(`muscle`/`joint`/`exercise`/`concept`)
- `keyPoints[]`, `memoryTips[]`, `commonMistakes[]`
- `quizIds[]`(関連クイズID)
- `estimatedMinutes`

### 問題を追加する

`src/data/quizzes.ts` に `Quiz` 型のオブジェクトを追加します。
必須フィールド:

- `id` (慣例: `q-{chapter}-{lesson}-{seq}`)
- `chapterId`, `lessonId`, `type`
- `question`, `choices: [string, string, string, string]`, `correctIndex: 0|1|2|3`
- `explanationElementary`, `explanationTrainer`, `explanationExam`
- `whyOtherChoicesAreWrong: string[]` (4つ、A〜Dの順)
- `trapPoint`, `tags[]`
- `difficulty`, `importance`

問題は「単純暗記」を避け、`whyOtherChoicesAreWrong` で各選択肢の誤り理由まで書き切ることで、解答力を鍛える設計です。

### 筋肉・関節・種目を追加する

`src/data/muscles.ts`, `joints.ts`, `exercises.ts` にそれぞれ追加。
新規筋を画面でハイライトしたい場合は、`src/components/anatomy/BodySilhouette.tsx` の `MUSCLE_VISUAL_VIEW` と SVG ハイライトパスを追記してください。

## 学習プラン自動生成のしくみ

`src/lib/planBuilder.ts` が、ユーザーの選択した1日の学習時間に応じて、

1. 復習期限切れ問題(全体時間の最大40%)
2. 重要度A優先の未習レッスン
3. 末尾に「20問ミニ模試」(固定)

を組み立てて返します。

## 合格可能性スコアの設計

`src/lib/scoring.ts` 参照。

- 加重平均: 重要度A正答率35% + 直近3模試平均20% + 全体正答率15% + 安全管理10% + 解剖学10% + プログラム設計5% + 連続学習日数5%
- ペナルティ: 復習期限切れ問題数 × 0.5(最大10)
- **重要度Aクランプ**: 重要度Aの正答率が80%未満の場合、表示スコアの上限を79に固定して警告を出します(見かけ合格率に騙されない設計)

## 今後追加すべき機能(将来)

- 100問総合模試(本番時間設定つき)
- 1,200問への問題拡張(`Quiz` 型の互換性は保たれます)
- 残りの筋肉・関節・種目図鑑(指示書記載の全範囲)
- Supabase等への進捗同期(現状は localStorage)
- JSON エクスポート/インポートでバックアップ
- 解剖学SVGの精緻化

## 注意事項

- 本アプリの教材・問題はすべて当方が独自に作成したオリジナル文章で、特定教材・公式問題の複製ではありません。
- NSCA® および NSCA-CPT® は権利者の商標です。本アプリは公式教材の代替ではなく、独習用補助ツールです。
- 本アプリは医療行為・診断・処方・栄養治療を行うものではありません。痛み・既往・症状がある場合は必要に応じて医療機関等の専門家にご相談ください。
- 教材内の数値・レンジは一般的に示される目安であり、個別の指導は個別性の評価が前提です。
