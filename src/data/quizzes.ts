import type { Quiz } from "@/types";

export const quizzes: Quiz[] = [
  {
    id: "q-1-1-1",
    chapterId: "c-1",
    lessonId: "l-1-1",
    type: "term",
    question: "パーソナルトレーナー資格試験で問われる中心領域として、最も的外れなものはどれか。",
    choices: [
      "クライアント評価",
      "プログラム設計",
      "薬剤の処方判断",
      "安全管理・職域",
    ],
    correctIndex: 2,
    explanationElementary:
      "トレーナーはお薬の処方はしないよ。それはお医者さんの仕事。トレーナーは『安全に運動を教える人』。",
    explanationTrainer:
      "資格試験はクライアント評価、プログラム設計、エクササイズ技術、安全管理・職域を中心とする。薬剤処方は医師の専管事項であり、職域外。",
    explanationExam:
      "『処方』『診断』『治療』が選択肢に出てきたら、ほぼ間違いなく不正解側。職域外を選ばないことが鉄則。",
    whyOtherChoicesAreWrong: [
      "クライアント評価は中心領域",
      "プログラム設計は中心領域",
      "(正解)処方判断は職域外",
      "安全管理・職域は中心領域",
    ],
    trapPoint: "『判断』という穏当な語に騙されない。処方はトレーナー職域外。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["職域", "処方", "試験範囲"],
    tags: ["scope_of_practice", "exam_outline"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-1-1-2",
    chapterId: "c-1",
    lessonId: "l-1-1",
    type: "term",
    question: "パーソナルトレーナーが業務として最も適切に行えるものはどれか。",
    choices: [
      "腰痛の確定診断",
      "降圧薬の中止判断",
      "健康な成人のフィットネス評価とプログラム設計",
      "重度の摂食障害の治療",
    ],
    correctIndex: 2,
    explanationElementary:
      "トレーナーの仕事は『運動を教えること』。病気の診断や薬の調整はお医者さんの仕事だよ。",
    explanationTrainer:
      "トレーナーは健康な成人を中心に、評価とプログラム設計、運動指導、生活習慣の一般助言を行う。診断・処方・治療は医師等の業務。",
    explanationExam:
      "『確定診断』『治療』『薬の中止判断』はすべて医療職の領域。出てきたら不正解側で覚える。",
    whyOtherChoicesAreWrong: [
      "腰痛の確定診断=医師の業務",
      "降圧薬の中止判断=医師の業務",
      "(正解)健康成人の評価と設計は職域内",
      "重度の摂食障害の治療=医療職",
    ],
    trapPoint: "『中止判断』『治療』のような語句を見たら医療職域を疑う。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["職域", "評価", "設計"],
    tags: ["scope_of_practice"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-1-2-1",
    chapterId: "c-1",
    lessonId: "l-1-2",
    type: "safety",
    question: "セッション中に新規発症の胸痛を訴えるクライアントへの最初の対応として、最も適切なものはどれか。",
    choices: [
      "強度を下げて運動を継続する",
      "運動を中止し安全な姿勢で休息させ、症状を確認し必要なら救急要請",
      "水分補給だけで様子を見る",
      "ストレッチで胸郭を緩める",
    ],
    correctIndex: 1,
    explanationElementary:
      "胸が痛い=命に関わるサインかもしれない。すぐ止めて、座らせて、必要なら救急車を呼ぶ。",
    explanationTrainer:
      "新規発症の胸痛は心血管イベントを含む鑑別が必要で、トレーナー判断で継続させない。中止→楽な体位→症状確認→必要に応じて救急要請とEAP発動が原則。",
    explanationExam:
      "『継続』『水だけ』『ストレッチ』は全て不正解側。中止+救急ルートが正解。",
    whyOtherChoicesAreWrong: [
      "継続は心血管リスクを増やす",
      "(正解)中止と評価、必要時の救急要請",
      "様子見はリスクを増やす",
      "ストレッチは適応外",
    ],
    trapPoint: "『軽く続ければ大丈夫』を選ばない。胸痛は中止が原則。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["中止基準", "EAP", "胸痛"],
    tags: ["safety", "emergency"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-1-2-2",
    chapterId: "c-1",
    lessonId: "l-1-2",
    type: "safety",
    question: "クライアントから『この痛みはヘルニアですか?』と聞かれた。最も適切な対応はどれか。",
    choices: [
      "症状から自分で診断して伝える",
      "整形外科等の受診を勧め、診断は医師の判断であると説明する",
      "鎮痛薬の使用を勧める",
      "問題ないと伝えてセッションを続行する",
    ],
    correctIndex: 1,
    explanationElementary:
      "『〇〇の病気ですよ』はトレーナーの仕事じゃない。お医者さんに診てもらおう、と伝えるのが正解。",
    explanationTrainer:
      "診断は医師の業務。症状の特徴に関する一般情報の提供は可だが、断定は不可。受診を促し、結果が出てから運動の継続可否を判断する。",
    explanationExam:
      "『診断』『薬の推奨』『継続させる』は職域外/不適切。受診誘導が安全側。",
    whyOtherChoicesAreWrong: [
      "診断は医療職の業務",
      "(正解)受診を勧める",
      "薬剤推奨は職域外",
      "原因不明の痛みでの継続は危険",
    ],
    trapPoint: "知識があるからこそ語りたくなるが、『診断』は禁則。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["診断", "リファラル"],
    tags: ["scope_of_practice", "communication"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-1-2-3",
    chapterId: "c-1",
    lessonId: "l-1-2",
    type: "client_response",
    question: "高血圧治療中(降圧薬服用中)のクライアントが初回相談に来た。トレーナーが最も優先すべき行動はどれか。",
    choices: [
      "クライアントの自己申告のみで高強度プログラムを開始",
      "PAR-Q等のリスク確認を行い、必要に応じて医師の運動許可を確認する",
      "降圧薬の用量変更を提案する",
      "脈拍だけ測って即セッション開始",
    ],
    correctIndex: 1,
    explanationElementary:
      "薬を飲んでいる人は、お医者さんに『運動していいよ』をもらってから始めると安全。",
    explanationTrainer:
      "PAR-Q等のリスク階層化ツールでスクリーニングし、リスクが高ければ医師の運動許可(メディカルクリアランス)を確認するのが標準。",
    explanationExam:
      "『薬の用量変更』は医師業務。職域外の選択肢は不正解。",
    whyOtherChoicesAreWrong: [
      "リスク評価省略は危険",
      "(正解)スクリーニング+必要時のクリアランス",
      "薬剤調整は職域外",
      "限られた測定のみでは不十分",
    ],
    trapPoint: "急ぐ気持ちで評価工程を飛ばさない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["PAR-Q", "メディカルクリアランス"],
    tags: ["safety", "screening"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-2-1-1",
    chapterId: "c-2",
    lessonId: "l-2-1",
    type: "anatomy",
    question: "腱と靭帯の説明として最も正しいものはどれか。",
    choices: [
      "腱は骨と骨をつなぎ、靭帯は筋と骨をつなぐ",
      "腱は筋と骨をつなぎ、靭帯は骨と骨をつなぐ",
      "腱も靭帯も筋と筋をつなぐ",
      "腱と靭帯は同じもの",
    ],
    correctIndex: 1,
    explanationElementary:
      "腱は『筋肉と骨をつなぐ紐』、靭帯は『骨と骨をつなぐ紐』。",
    explanationTrainer:
      "腱(tendon)は筋を骨に連結し力を伝える結合組織。靭帯(ligament)は骨と骨を連結し関節を安定させる結合組織。",
    explanationExam:
      "頻出ひっかけ。語感が似ているので必ず逆を出題される。『腱=筋骨、靭帯=骨骨』を呪文化。",
    whyOtherChoicesAreWrong: [
      "腱と靭帯の関係が逆",
      "(正解)",
      "筋ー筋ではない",
      "別物",
    ],
    trapPoint: "音の似た2語を逆にしない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["腱", "靭帯"],
    tags: ["anatomy_basic"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-2-1-2",
    chapterId: "c-2",
    lessonId: "l-2-1",
    type: "anatomy",
    question: "可動域(ROM)を決める主な要素として最も適切でないものはどれか。",
    choices: [
      "関節の構造",
      "筋・腱・靭帯の柔軟性",
      "皮膚の色",
      "周囲組織の状態",
    ],
    correctIndex: 2,
    explanationElementary:
      "皮膚の色は関節の動きとは関係ないよ。",
    explanationTrainer:
      "ROMは関節構造、軟部組織の柔軟性、関節包の状態、神経筋の制御などで決まる。皮膚色は関係しない。",
    explanationExam:
      "『関係しないもの』を選ばせる問題。出題形式に注意。",
    whyOtherChoicesAreWrong: [
      "関節構造は関係する",
      "柔軟性は関係する",
      "(正解)皮膚色は関係しない",
      "周囲組織は関係する",
    ],
    trapPoint: "『正しいものを選べ』なのか『正しくないものを選べ』なのか必ず確認。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["可動域", "ROM"],
    tags: ["anatomy_basic"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-2-1-3",
    chapterId: "c-2",
    lessonId: "l-2-1",
    type: "anatomy",
    question: "筋が骨に対して張力を伝える役割を果たす組織はどれか。",
    choices: ["軟骨", "靭帯", "腱", "関節包"],
    correctIndex: 2,
    explanationElementary:
      "筋肉の力を骨に伝えるロープが『腱』。",
    explanationTrainer:
      "腱は筋線維束の延長として骨に付着し、収縮力を伝達する。",
    explanationExam:
      "靭帯と必ず混同を狙う問題が出る。役割の違いを言語化。",
    whyOtherChoicesAreWrong: [
      "軟骨は摩擦軽減",
      "靭帯は骨ー骨連結",
      "(正解)",
      "関節包は関節の囊",
    ],
    trapPoint: "似た役割の組織と区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["腱"],
    tags: ["anatomy_basic"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-3-1-1",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "肩関節の外転を最も適切に説明したものはどれか。",
    choices: [
      "腕を体の前で持ち上げる動作",
      "腕を体の真横に持ち上げる動作",
      "腕を内側にひねる動作",
      "腕を後ろに反らす動作",
    ],
    correctIndex: 1,
    explanationElementary:
      "外に開く動きが『外転』。Tの字みたいに腕を横に上げる動作だよ。",
    explanationTrainer:
      "外転は前額面で体幹中心軸から遠ざかる動き。肩の外転の主動は中部三角筋。",
    explanationExam:
      "『前に上げる=屈曲』『横に上げる=外転』をセットで暗記。",
    whyOtherChoicesAreWrong: [
      "前=屈曲",
      "(正解)",
      "ひねる=内旋",
      "後ろ=伸展",
    ],
    trapPoint: "屈曲と外転の取り違えに注意。",
    relatedMuscles: ["三角筋"],
    relatedExercises: ["サイドレイズ"],
    relatedTerms: ["外転", "前額面"],
    tags: ["joint_action"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-3-1-2",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "足関節の背屈とはどの動作か。",
    choices: [
      "つま先を上げる動作",
      "つま先を下げる動作",
      "足の内側を浮かせる動作",
      "足の外側を浮かせる動作",
    ],
    correctIndex: 0,
    explanationElementary:
      "つま先を顔の方に向ける(甲が上がる)のが背屈。",
    explanationTrainer:
      "背屈はつま先側が脛の前面に近づく動き。前脛骨筋が主動。",
    explanationExam:
      "背屈と底屈は必ず逆を出題される。『背中側=甲側』で覚える。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "つま先下げる=底屈",
      "内側浮く=内反/外がえし系で別概念",
      "外側浮く=同上",
    ],
    trapPoint: "『底屈=つま先を上げる』とした選択肢に注意。",
    relatedMuscles: ["前脛骨筋", "腓腹筋", "ヒラメ筋"],
    relatedExercises: ["カーフレイズ"],
    relatedTerms: ["背屈", "底屈"],
    tags: ["joint_action"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-3-1-3",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "矢状面で行われる代表的な関節動作の組み合わせとして最も適切なものはどれか。",
    choices: [
      "外転・内転",
      "屈曲・伸展",
      "内旋・外旋",
      "回内・回外",
    ],
    correctIndex: 1,
    explanationElementary:
      "矢状面=体を横から見た面。前後に動く=屈伸が起こる面。",
    explanationTrainer:
      "矢状面の動きは屈曲・伸展(と背屈・底屈)。前額面は外転・内転と側屈。水平面は回旋。",
    explanationExam:
      "面と動きのマッチング問題は頻出。表で覚える。",
    whyOtherChoicesAreWrong: [
      "外内転は前額面",
      "(正解)",
      "回旋は水平面",
      "回内/回外は前腕の動き(水平面寄り)",
    ],
    trapPoint: "似た用語の『回旋』と『回内/回外』の混同に注意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["矢状面", "屈曲", "伸展"],
    tags: ["plane_axis"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-3-1-4",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "trap",
    question: "次のうち、『同じ動きを別の視点で言い換えている』ペアはどれか。",
    choices: [
      "肩内旋 と 肩水平内転",
      "肘屈曲 と 上腕二頭筋の短縮性収縮",
      "股関節屈曲 と 脚を後ろに引く",
      "膝伸展 と 脚を曲げる",
    ],
    correctIndex: 1,
    explanationElementary:
      "肘を曲げる=上腕二頭筋が縮む。これは同じことを別の言葉で言っているだけ。",
    explanationTrainer:
      "肘屈曲(joint action)と上腕二頭筋の短縮性収縮(muscle action)は同じ局面を別の視点で記述したもの。",
    explanationExam:
      "問題文は『同じ動きを別の視点で言い換えている』ペアを問う。関節動作と筋作用の対応を理解しているかが論点。",
    whyOtherChoicesAreWrong: [
      "肩内旋と水平内転は別の動き(同義ではない)",
      "(正解)肘屈曲と上腕二頭筋の短縮性収縮は同じ局面の別視点表現",
      "股関節屈曲は脚を前に振る動作で『後ろに引く』とは逆方向",
      "膝伸展は脚を伸ばす動きで『曲げる』と逆方向",
    ],
    trapPoint: "関節動作(joint action)と筋作用(muscle action)は同じ局面を別の視点で記述している。",
    relatedMuscles: ["上腕二頭筋"],
    relatedExercises: [],
    relatedTerms: ["関節動作", "筋作用"],
    tags: ["trap", "joint_action"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-4-1-1",
    chapterId: "c-4",
    lessonId: "l-4-1",
    type: "term",
    question: "主働筋(agonist)の説明として最も適切なものはどれか。",
    choices: [
      "対象動作で反対の作用をする筋",
      "対象動作で中心的に働く筋",
      "対象動作で姿勢を固定する筋",
      "対象動作の介助だけを行う筋",
    ],
    correctIndex: 1,
    explanationElementary:
      "ある動きを引っ張るリーダーが主働筋。",
    explanationTrainer:
      "主働筋は対象関節動作の中心的駆動を担う筋。拮抗・協働・固定とセットで理解する。",
    explanationExam:
      "『反対作用』『姿勢固定』『介助』は別概念。語の使い分けが論点。",
    whyOtherChoicesAreWrong: [
      "反対=拮抗筋",
      "(正解)",
      "固定=固定筋",
      "介助=協働筋",
    ],
    trapPoint: "4語を逆にして出題されがち。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["主働筋", "拮抗筋", "協働筋", "固定筋"],
    tags: ["muscle_role"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-4-1-2",
    chapterId: "c-4",
    lessonId: "l-4-1",
    type: "term",
    question: "肘屈曲時、上腕三頭筋が果たす役割として最も適切なものはどれか。",
    choices: [
      "主働筋",
      "拮抗筋",
      "固定筋",
      "協働筋",
    ],
    correctIndex: 1,
    explanationElementary:
      "肘を曲げるとき、反対の動きの担当(伸ばす筋)が上腕三頭筋。だから拮抗筋。",
    explanationTrainer:
      "肘屈曲では上腕二頭筋・上腕筋・腕橈骨筋が主働、伸展担当の上腕三頭筋は拮抗筋として弛緩。",
    explanationExam:
      "『拮抗筋は邪魔者』ではなく、可動と安定の対をなす存在として理解。",
    whyOtherChoicesAreWrong: [
      "主働=上腕二頭筋ら",
      "(正解)",
      "固定筋=肩甲帯など",
      "協働筋=同方向で介助",
    ],
    trapPoint: "対象関節での役割を毎回判定すること。",
    relatedMuscles: ["上腕二頭筋", "上腕三頭筋"],
    relatedExercises: [],
    relatedTerms: ["拮抗筋"],
    tags: ["muscle_role"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-4-1-3",
    chapterId: "c-4",
    lessonId: "l-4-1",
    type: "exercise_analysis",
    question: "ベンチプレスの主働筋として最も適切なものはどれか。",
    choices: [
      "広背筋",
      "大胸筋",
      "ハムストリングス",
      "腓腹筋",
    ],
    correctIndex: 1,
    explanationElementary:
      "胸の前で押す動き=大胸筋。",
    explanationTrainer:
      "ベンチプレスは肩水平内転・肩屈曲・肘伸展の複合動作。主働筋は大胸筋、協働に三角筋前部・上腕三頭筋。",
    explanationExam:
      "頻出ひっかけ。『広背筋』『僧帽筋』が誤選択肢で並ぶことが多い。",
    whyOtherChoicesAreWrong: [
      "広背筋=ラットプル主働",
      "(正解)",
      "ハム=下肢",
      "腓腹筋=下腿",
    ],
    trapPoint: "押す=胸、引く=背、と紐づける。",
    relatedMuscles: ["大胸筋", "三角筋", "上腕三頭筋"],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["主働筋", "肩水平内転"],
    tags: ["exercise_muscle"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-4-2-1",
    chapterId: "c-4",
    lessonId: "l-4-2",
    type: "term",
    question: "プランクで起こっている主な筋活動の様式はどれか。",
    choices: [
      "コンセントリック",
      "エキセントリック",
      "アイソメトリック",
      "プライオメトリック",
    ],
    correctIndex: 2,
    explanationElementary:
      "プランクは止まっているように見える=長さが変わらない=アイソメトリック。",
    explanationTrainer:
      "プランクは体幹筋群のアイソメトリック(等尺性)収縮で脊柱中立を保つ運動。",
    explanationExam:
      "『動かない=エキセントリック』と誤って覚えないこと。",
    whyOtherChoicesAreWrong: [
      "縮む=コン",
      "伸びながら=エキ",
      "(正解)",
      "ジャンプ系=プライオ",
    ],
    trapPoint: "保持系種目=アイソメトリック。",
    relatedMuscles: ["腹横筋", "腹直筋"],
    relatedExercises: ["プランク"],
    relatedTerms: ["アイソメトリック"],
    tags: ["muscle_contraction"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-4-2-2",
    chapterId: "c-4",
    lessonId: "l-4-2",
    type: "exercise_analysis",
    question: "スクワットでしゃがむ局面における大腿四頭筋の収縮様式はどれか。",
    choices: [
      "コンセントリック",
      "エキセントリック",
      "アイソメトリック",
      "活動していない",
    ],
    correctIndex: 1,
    explanationElementary:
      "下ろすときは筋肉が伸びながら踏ん張る=エキセントリック。",
    explanationTrainer:
      "下降局面では大腿四頭筋が伸張されながら張力を出すエキセントリック収縮。立ち上がり局面でコンセントリック。",
    explanationExam:
      "局面を聞かれる。『下=エキ、上=コン、保持=アイソ』。",
    whyOtherChoicesAreWrong: [
      "コンは立ち上がり",
      "(正解)",
      "アイソは保持",
      "もちろん活動している",
    ],
    trapPoint: "上下のどちらの局面か、毎回確認。",
    relatedMuscles: ["大腿四頭筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["エキセントリック"],
    tags: ["muscle_contraction"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-5-1-1",
    chapterId: "c-5",
    lessonId: "l-5-1",
    type: "anatomy",
    question: "大胸筋の作用に最も該当しないものはどれか。",
    choices: [
      "肩関節水平内転",
      "肩関節内転",
      "肩関節屈曲(上部線維)",
      "肩関節外転",
    ],
    correctIndex: 3,
    explanationElementary:
      "肩を外に開くのは大胸筋じゃない(中部三角筋)。",
    explanationTrainer:
      "大胸筋は水平内転・内転・屈曲(上部)・内旋。外転は中部三角筋が主動。",
    explanationExam:
      "『該当しない』を選ばせる出題。設問の指示を必ず確認。",
    whyOtherChoicesAreWrong: [
      "水平内転は作用",
      "内転は作用",
      "屈曲(上部)は作用",
      "(正解)外転は中部三角筋",
    ],
    trapPoint: "外転=三角筋中部、を強固に。",
    relatedMuscles: ["大胸筋", "三角筋"],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["水平内転", "屈曲"],
    tags: ["muscle_action"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-5-1-2",
    chapterId: "c-5",
    lessonId: "l-5-1",
    type: "exercise_analysis",
    question: "プッシュアップ(腕立て伏せ)の主働筋として最も適切なものはどれか。",
    choices: [
      "広背筋",
      "大胸筋",
      "僧帽筋",
      "大臀筋",
    ],
    correctIndex: 1,
    explanationElementary:
      "腕立て伏せは胸の筋肉(大胸筋)が主役。",
    explanationTrainer:
      "プッシュアップは閉鎖性運動連鎖での肩水平内転・肘伸展。主働は大胸筋、協働に三角筋前部・上腕三頭筋。",
    explanationExam:
      "ベンチプレスと同類の動作=大胸筋。",
    whyOtherChoicesAreWrong: [
      "広背筋=引く",
      "(正解)",
      "僧帽筋=肩甲骨",
      "大臀筋=股関節",
    ],
    trapPoint: "押す動作=胸群。",
    relatedMuscles: ["大胸筋"],
    relatedExercises: ["プッシュアップ"],
    relatedTerms: [],
    tags: ["exercise_muscle"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-5-1-3",
    chapterId: "c-5",
    lessonId: "l-5-1",
    type: "anatomy",
    question: "大胸筋の過度な短縮が引き起こしやすい姿勢はどれか。",
    choices: [
      "猫背・巻き肩",
      "膝のニーアウト",
      "扁平足",
      "骨盤後傾の固定",
    ],
    correctIndex: 0,
    explanationElementary:
      "胸の筋肉が縮んだままだと、肩が前に巻く=巻き肩・猫背。",
    explanationTrainer:
      "大胸筋短縮は肩甲帯前傾と上腕骨内旋を促し、巻き肩・上位交差症候群様の姿勢を助長する。",
    explanationExam:
      "姿勢と短縮筋の組み合わせは頻出。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "ニーアウトは別要因",
      "扁平足は足部",
      "骨盤後傾は別要因",
    ],
    trapPoint: "上半身の典型不良姿勢=猫背・巻き肩。",
    relatedMuscles: ["大胸筋", "小胸筋"],
    relatedExercises: [],
    relatedTerms: ["巻き肩"],
    tags: ["posture"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-5-2-1",
    chapterId: "c-5",
    lessonId: "l-5-2",
    type: "anatomy",
    question: "広背筋の作用として最も該当しないものはどれか。",
    choices: [
      "肩関節伸展",
      "肩関節内転",
      "肩関節内旋",
      "肩関節外転",
    ],
    correctIndex: 3,
    explanationElementary:
      "広背筋は腕を引きおろす・体に寄せる・内側にひねる、まで担当。外に開くのは別の筋肉。",
    explanationTrainer:
      "広背筋=伸展・内転・内旋。外転は三角筋中部・棘上筋(初動)などが担う。",
    explanationExam:
      "外転をどの筋に紐づけるか、しっかり区別。",
    whyOtherChoicesAreWrong: [
      "作用",
      "作用",
      "作用",
      "(正解)外転は三角筋中部",
    ],
    trapPoint: "『広背筋=外転』と誤らない。",
    relatedMuscles: ["広背筋", "三角筋"],
    relatedExercises: ["ラットプルダウン"],
    relatedTerms: ["伸展", "内転", "内旋"],
    tags: ["muscle_action"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-5-2-2",
    chapterId: "c-5",
    lessonId: "l-5-2",
    type: "exercise_analysis",
    question: "ラットプルダウンで主に活動する筋として最も適切なものはどれか。",
    choices: [
      "大胸筋",
      "広背筋",
      "ハムストリングス",
      "大腿四頭筋",
    ],
    correctIndex: 1,
    explanationElementary:
      "頭の上から胸に引きおろす動き=広背筋が主役。",
    explanationTrainer:
      "ラットプルダウンは肩関節内転・伸展。主働は広背筋、協働に大円筋・上腕二頭筋・僧帽筋下部。",
    explanationExam:
      "『引く』動作の主働筋=広背筋(ローイング系も含めて)。",
    whyOtherChoicesAreWrong: [
      "大胸筋=押す",
      "(正解)",
      "ハム=下肢",
      "大腿四頭筋=下肢",
    ],
    trapPoint: "押すと引くを混同しない。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["ラットプルダウン"],
    relatedTerms: [],
    tags: ["exercise_muscle"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-5-3-1",
    chapterId: "c-5",
    lessonId: "l-5-3",
    type: "anatomy",
    question: "肩関節の外転で最も主動的に働く筋はどれか。",
    choices: [
      "三角筋前部",
      "三角筋中部",
      "三角筋後部",
      "大円筋",
    ],
    correctIndex: 1,
    explanationElementary:
      "肩を横に上げるのは三角筋の真ん中。",
    explanationTrainer:
      "肩外転の主動は中部三角筋。棘上筋は外転動作全体を通じて協働し、特に初動局面で関与が大きいとされる。",
    explanationExam:
      "『前部=屈曲、中部=外転、後部=水平外転』を暗記。",
    whyOtherChoicesAreWrong: [
      "前部=屈曲",
      "(正解)",
      "後部=水平外転・伸展",
      "大円筋=肩内転・内旋",
    ],
    trapPoint: "三角筋3部位の作用を混同しない。",
    relatedMuscles: ["三角筋", "棘上筋"],
    relatedExercises: ["サイドレイズ"],
    relatedTerms: ["外転"],
    tags: ["muscle_action"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-5-3-2",
    chapterId: "c-5",
    lessonId: "l-5-3",
    type: "exercise_analysis",
    question: "サイドレイズで最も負荷をかけたい部位はどれか。",
    choices: [
      "三角筋前部",
      "三角筋中部",
      "上腕二頭筋",
      "広背筋",
    ],
    correctIndex: 1,
    explanationElementary:
      "横に持ち上げるから、肩の真ん中。",
    explanationTrainer:
      "サイドレイズは肩外転で、中部三角筋への負荷が主目的。",
    explanationExam:
      "前部メインと誤らない。",
    whyOtherChoicesAreWrong: [
      "前部=フロントレイズ",
      "(正解)",
      "上腕二頭筋=肘屈曲",
      "広背筋=引く",
    ],
    trapPoint: "種目と部位の対応。",
    relatedMuscles: ["三角筋"],
    relatedExercises: ["サイドレイズ"],
    relatedTerms: [],
    tags: ["exercise_muscle"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-5-4-1",
    chapterId: "c-5",
    lessonId: "l-5-4",
    type: "anatomy",
    question: "外腹斜筋の回旋作用について最も正しいものはどれか。",
    choices: [
      "同側回旋",
      "反対側回旋",
      "回旋には関与しない",
      "両側収縮で側屈のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "外腹斜筋は反対側にひねる側を手伝う筋。",
    explanationTrainer:
      "片側収縮で外腹斜筋は反対側体幹回旋、内腹斜筋は同側回旋に作用。両者は対をなす。",
    explanationExam:
      "『外=反対、内=同側』を呪文化。",
    whyOtherChoicesAreWrong: [
      "同側は内腹斜筋",
      "(正解)",
      "関与する",
      "両側で屈曲、片側で側屈+回旋",
    ],
    trapPoint: "外と内の回旋方向を逆にしない。",
    relatedMuscles: ["外腹斜筋", "内腹斜筋"],
    relatedExercises: [],
    relatedTerms: ["回旋"],
    tags: ["muscle_action"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-5-4-2",
    chapterId: "c-5",
    lessonId: "l-5-4",
    type: "term",
    question: "腹横筋の主な役割として最も適切なものはどれか。",
    choices: [
      "体幹屈曲を強力に行う",
      "体幹側屈を主動する",
      "腹腔内圧の調整と体幹安定",
      "脊柱伸展",
    ],
    correctIndex: 2,
    explanationElementary:
      "腹横筋は『コルセット』のように、お腹をぎゅっと締めて体幹を支える筋。",
    explanationTrainer:
      "腹横筋は腹腔内圧を高めて体幹の安定に寄与する深層筋。屈曲の強力な主動は腹直筋。",
    explanationExam:
      "腹直筋と腹横筋の役割を取り違えない。",
    whyOtherChoicesAreWrong: [
      "屈曲=腹直筋",
      "側屈=腹斜筋・腰方形筋など",
      "(正解)",
      "脊柱伸展=脊柱起立筋・多裂筋",
    ],
    trapPoint: "層と機能を結びつける。",
    relatedMuscles: ["腹横筋", "腹直筋"],
    relatedExercises: ["プランク"],
    relatedTerms: ["腹腔内圧"],
    tags: ["muscle_action"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-5-4-3",
    chapterId: "c-5",
    lessonId: "l-5-4",
    type: "female_bodymake",
    question: "『毎日100回腹筋運動をすれば、お腹の脂肪が局所的に減ってくびれが出る』とのクライアント発言に対し、最も適切な対応はどれか。",
    choices: [
      "そのとおりだと肯定する",
      "局所痩せの効果は乏しいことを説明し、総消費と全身の組み合わせを提案する",
      "腹筋運動を中止させる",
      "断食を併用するよう勧める",
    ],
    correctIndex: 1,
    explanationElementary:
      "腹筋運動だけでお腹の脂肪は狙って減らせない。全身の運動と食事のバランスが大事。",
    explanationTrainer:
      "スポットリダクション(部分痩せ)の効果は限定的とされる。全身の総消費・筋量・姿勢・腹腔内圧を含めて設計する。",
    explanationExam:
      "断食推奨・極端な助言は不正解側。",
    whyOtherChoicesAreWrong: [
      "断定的肯定は誤情報",
      "(正解)",
      "腹筋自体は有用",
      "断食推奨は職域外/危険",
    ],
    trapPoint: "『その通り』と『全否定』の極端を避け、根拠で説明。",
    relatedMuscles: ["腹直筋", "腹横筋", "腹斜筋"],
    relatedExercises: ["クランチ", "プランク"],
    relatedTerms: ["スポット痩せ", "カロリー収支"],
    tags: ["female_bodymake", "myth"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-6-1-1",
    chapterId: "c-6",
    lessonId: "l-6-1",
    type: "anatomy",
    question: "大臀筋の主な作用として最も適切なものはどれか。",
    choices: [
      "股関節屈曲",
      "股関節伸展",
      "膝関節伸展",
      "足関節背屈",
    ],
    correctIndex: 1,
    explanationElementary:
      "お尻の筋肉=脚を後ろに伸ばす(股関節伸展)。",
    explanationTrainer:
      "大臀筋は股関節の伸展と外旋に作用。",
    explanationExam:
      "屈曲と伸展を取り違えない。",
    whyOtherChoicesAreWrong: [
      "屈曲=腸腰筋",
      "(正解)",
      "膝伸展=大腿四頭筋",
      "足背屈=前脛骨筋",
    ],
    trapPoint: "屈曲・伸展の方向を確認。",
    relatedMuscles: ["大臀筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["股関節伸展"],
    tags: ["muscle_action"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-6-1-2",
    chapterId: "c-6",
    lessonId: "l-6-1",
    type: "exercise_analysis",
    question: "ヒップスラストの主働筋として最も適切なものはどれか。",
    choices: [
      "大臀筋",
      "ハムストリングス",
      "大腿四頭筋",
      "脊柱起立筋",
    ],
    correctIndex: 0,
    explanationElementary:
      "ヒップスラスト=お尻の主役。",
    explanationTrainer:
      "ヒップスラストは股関節伸展がメインで、大臀筋を主働とする種目。",
    explanationExam:
      "頻出ひっかけ。ハムを誤って選ばないこと。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "ハムは協働で関与",
      "四頭は膝伸展",
      "起立筋は背中側",
    ],
    trapPoint: "『お尻=大臀筋』。",
    relatedMuscles: ["大臀筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: [],
    tags: ["exercise_muscle"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-6-1-3",
    chapterId: "c-6",
    lessonId: "l-6-1",
    type: "exercise_analysis",
    question: "ヒップスラスト中に『腰を反って高さを稼ぐ』動きが見られた。最も適切な修正キューはどれか。",
    choices: [
      "もっと反るよう促す",
      "肋骨を締めて骨盤を後傾位に保ち、お尻で天井を押すよう促す",
      "重量を増やす",
      "可動域をさらに広げる",
    ],
    correctIndex: 1,
    explanationElementary:
      "腰反りは『お尻に効かない』サイン。お腹で支えて、お尻で押す。",
    explanationTrainer:
      "腰椎過伸展は脊柱起立筋への代償。肋骨締め・骨盤後傾・腹圧で大臀筋に乗せる。",
    explanationExam:
      "『反る』『重量を増やす』は不正解側。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "問題の原因はフォーム",
      "可動域を広げてもフォームを直さなければ悪化",
    ],
    trapPoint: "代償動作を見抜く。",
    relatedMuscles: ["大臀筋", "脊柱起立筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["代償動作", "骨盤後傾"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-6-2-1",
    chapterId: "c-6",
    lessonId: "l-6-2",
    type: "anatomy",
    question: "中臀筋の主な作用として最も適切なものはどれか。",
    choices: [
      "股関節屈曲",
      "股関節伸展",
      "股関節外転",
      "膝屈曲",
    ],
    correctIndex: 2,
    explanationElementary:
      "脚を横に上げる=股関節外転。中臀筋。",
    explanationTrainer:
      "中臀筋は股関節外転を主作用とし、前部線維で内旋、後部線維で外旋にも関与。",
    explanationExam:
      "片脚立位の側方安定にも重要。",
    whyOtherChoicesAreWrong: [
      "屈曲=腸腰筋",
      "伸展=大臀筋",
      "(正解)",
      "膝屈曲=ハム",
    ],
    trapPoint: "中臀筋=外転、を強固に。",
    relatedMuscles: ["中臀筋"],
    relatedExercises: ["クラムシェル"],
    relatedTerms: ["外転", "側方安定"],
    tags: ["muscle_action"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-6-2-2",
    chapterId: "c-6",
    lessonId: "l-6-2",
    type: "exercise_analysis",
    question: "スクワット中に膝が内側に入る『ニーイン』への対応として最も適切なのはどれか。",
    choices: [
      "そのまま続行する",
      "膝を意図的に外側へ強くひねるだけで終わらせる",
      "中臀筋・股関節外旋筋群の活性化と母趾球・小趾球・踵の3点接地を意識させる",
      "ニーインを矯正するためにスクワットを禁止する",
    ],
    correctIndex: 2,
    explanationElementary:
      "ニーインは中臀筋が弱いサインが多い。お尻横を使って、足の裏の3点で踏む練習。",
    explanationTrainer:
      "ニーインは股関節外転・外旋の弱化、足部回内などが複合する。中臀筋・深部外旋筋の活性化、足部の3点接地、足関節背屈可動の確認を組み合わせる。",
    explanationExam:
      "『禁止』『継続』は両端で不正解。中庸の修正アプローチが正解。",
    whyOtherChoicesAreWrong: [
      "継続は怪我リスク",
      "ひねるだけでは根本ではない",
      "(正解)",
      "禁止は短絡的",
    ],
    trapPoint: "両端の極端な選択肢を避ける。",
    relatedMuscles: ["中臀筋", "深部外旋筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["ニーイン", "3点接地"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-6-3-1",
    chapterId: "c-6",
    lessonId: "l-6-3",
    type: "anatomy",
    question: "大腿四頭筋に含まれない筋はどれか。",
    choices: [
      "大腿直筋",
      "外側広筋",
      "内側広筋",
      "大腿二頭筋",
    ],
    correctIndex: 3,
    explanationElementary:
      "大腿二頭筋はハムストリングスの仲間。",
    explanationTrainer:
      "大腿四頭筋=大腿直筋・外側広筋・内側広筋・中間広筋。大腿二頭筋はハムストリングス。",
    explanationExam:
      "似た名前で混乱を狙う頻出ひっかけ。",
    whyOtherChoicesAreWrong: [
      "含まれる",
      "含まれる",
      "含まれる",
      "(正解)ハム所属",
    ],
    trapPoint: "前後の区別を明確に。",
    relatedMuscles: ["大腿四頭筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: [],
    tags: ["anatomy_basic"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-6-3-2",
    chapterId: "c-6",
    lessonId: "l-6-3",
    type: "anatomy",
    question: "大腿四頭筋のうち、二関節筋として股関節屈曲にも関与する筋はどれか。",
    choices: [
      "大腿直筋",
      "外側広筋",
      "内側広筋",
      "中間広筋",
    ],
    correctIndex: 0,
    explanationElementary:
      "4つの中で『直筋』だけが股関節を曲げる仕事もする。",
    explanationTrainer:
      "大腿直筋は二関節筋で股関節屈曲と膝関節伸展に作用。他の3つは単関節筋で膝伸展のみ。",
    explanationExam:
      "二関節筋の特徴は出題されやすい。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "外側広筋=膝伸展のみ",
      "内側広筋=膝伸展のみ",
      "中間広筋=膝伸展のみ",
    ],
    trapPoint: "『二関節筋』を意識。",
    relatedMuscles: ["大腿直筋"],
    relatedExercises: [],
    relatedTerms: ["二関節筋"],
    tags: ["muscle_action"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-6-4-1",
    chapterId: "c-6",
    lessonId: "l-6-4",
    type: "anatomy",
    question: "ハムストリングスに該当しない筋はどれか。",
    choices: [
      "大腿二頭筋",
      "半腱様筋",
      "半膜様筋",
      "縫工筋",
    ],
    correctIndex: 3,
    explanationElementary:
      "縫工筋は太ももの前~内側を斜めに走る別の筋。",
    explanationTrainer:
      "ハムストリングス=大腿二頭筋・半腱様筋・半膜様筋。縫工筋は別筋。",
    explanationExam:
      "似た名称で間違いを狙う。",
    whyOtherChoicesAreWrong: [
      "ハム",
      "ハム",
      "ハム",
      "(正解)別筋",
    ],
    trapPoint: "ハム=3筋、を固定。",
    relatedMuscles: ["ハムストリングス"],
    relatedExercises: [],
    relatedTerms: [],
    tags: ["anatomy_basic"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-6-4-2",
    chapterId: "c-6",
    lessonId: "l-6-4",
    type: "anatomy",
    question: "ハムストリングスの作用として最も適切なものはどれか。",
    choices: [
      "膝関節伸展と股関節屈曲",
      "膝関節屈曲と股関節伸展",
      "膝関節屈曲と股関節屈曲",
      "膝関節伸展と股関節伸展",
    ],
    correctIndex: 1,
    explanationElementary:
      "膝は曲げる、股関節は後ろに伸ばす、の2つを担当する二関節筋。",
    explanationTrainer:
      "ハムは膝屈曲と股関節伸展。大腿四頭筋(膝伸展)と相反関係。",
    explanationExam:
      "前後の取り違えに注意。",
    whyOtherChoicesAreWrong: [
      "前後逆",
      "(正解)",
      "股関節は伸展",
      "膝は屈曲",
    ],
    trapPoint: "2関節の動き方向を分けて記憶。",
    relatedMuscles: ["ハムストリングス"],
    relatedExercises: ["ルーマニアンデッドリフト"],
    relatedTerms: ["二関節筋"],
    tags: ["muscle_action"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-11-1-1",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "exercise_analysis",
    question: "バックスクワットの主働筋として最も適切な組み合わせはどれか。",
    choices: [
      "大胸筋・上腕三頭筋",
      "大腿四頭筋・大臀筋",
      "腓腹筋・ヒラメ筋",
      "上腕二頭筋・広背筋",
    ],
    correctIndex: 1,
    explanationElementary:
      "脚とお尻の筋肉。",
    explanationTrainer:
      "バックスクワットは股関節・膝関節・足関節の三関節伸展による複合種目。主働は大腿四頭筋と大臀筋、協働にハム・内転筋・脊柱起立筋。",
    explanationExam:
      "上半身筋群を主働とする選択肢は不正解。",
    whyOtherChoicesAreWrong: [
      "上半身",
      "(正解)",
      "下腿のみ",
      "上半身",
    ],
    trapPoint: "下半身複合種目の主働を確実に。",
    relatedMuscles: ["大腿四頭筋", "大臀筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["三関節伸展"],
    tags: ["exercise_muscle"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-11-1-2",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "exercise_analysis",
    question: "スクワット指導でクライアントの『膝が爪先より前に出てはいけない』という質問への最も適切な回答はどれか。",
    choices: [
      "絶対に出してはいけない",
      "個人の関節構造・柔軟性で許容範囲は変わる。痛みなく動作可能であれば過度に制限する必要はない",
      "全員が深いフルスクワットで膝を前に出すべき",
      "出ないようにすると安全だが膝の前突は即怪我",
    ],
    correctIndex: 1,
    explanationElementary:
      "膝が前に出るかは人それぞれ。痛みがなくフォームが整っていればOK。",
    explanationTrainer:
      "膝の前突は脛骨長・足首背屈可動域・動作目的で個別に評価。一律禁止/推奨ではなく、痛みの有無と動作の質で判断。",
    explanationExam:
      "極端な断定(全員〇〇)は不正解側。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "全員に強要は不可",
      "即怪我の断定不可",
    ],
    trapPoint: "『絶対』『全員』を疑う。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["個別性"],
    tags: ["myth", "form"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-11-1-3",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "exercise_analysis",
    question: "スクワット下降中、踵が浮いてしまうクライアントへの最も適切な対応はどれか。",
    choices: [
      "そのまま深くしゃがませる",
      "足関節背屈可動域や足底感覚の確認、必要なら踵側にプレートを敷くなどで対応",
      "踵を浮かせたまま固定する",
      "次のセッションからスクワットを完全に除外する",
    ],
    correctIndex: 1,
    explanationElementary:
      "踵浮きはほとんど足首の硬さ。少しだけ踵を上げる工夫やストレッチで直る。",
    explanationTrainer:
      "踵浮きは足関節背屈可動の制限が主因。可動性改善、ヒールリフト、スタンス調整、深さ調整で対応する。",
    explanationExam:
      "『完全除外』『そのまま深く』など極端は不正解側。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "固定は根本ではない",
      "極端な禁止",
    ],
    trapPoint: "原因に応じた段階的対応。",
    relatedMuscles: ["腓腹筋", "ヒラメ筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["背屈可動域"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-11-1-4",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "exercise_analysis",
    question: "スクワット時に過度の腰椎過伸展(過度な腰反り)が見られる場合の対応として最も適切なものはどれか。",
    choices: [
      "重量を増やす",
      "腹腔内圧の入れ方を再指導し、可動範囲を一旦狭め、必要に応じてリブケージニュートラルのキューを与える",
      "腰のストレッチだけ行う",
      "セッションを中止し医療機関へ即時紹介",
    ],
    correctIndex: 1,
    explanationElementary:
      "お腹で支えられないと腰が反る。腹圧を入れて、深さを一旦少なくして練習。",
    explanationTrainer:
      "腰椎過伸展は腹圧不足・骨盤前傾固定・股関節屈曲制限が複合。腹圧キュー、ROM縮小、ストレッチ介入を組み合わせる。痛み新規発症があれば紹介。",
    explanationExam:
      "ストレッチのみ、即紹介、重量増は不正解側。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "片手落ち",
      "即紹介は過剰反応",
    ],
    trapPoint: "段階的対応の選択肢を探す。",
    relatedMuscles: ["脊柱起立筋", "腹横筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["腹腔内圧", "リブケージニュートラル"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-11-1-5",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "female_bodymake",
    question: "『脚を細くしたいので、スクワットは絶対やりたくない』というクライアントへの対応として最も適切なものはどれか。",
    choices: [
      "希望どおりスクワットを永久に除外する",
      "目的(脚痩せ・ヒップ・全身)を整理し、股関節主導フォームやゴブレットスクワット等の選択肢を提示し合意形成する",
      "強引にスクワットを継続させる",
      "『スクワットしないと痩せない』と断言する",
    ],
    correctIndex: 1,
    explanationElementary:
      "クライアントの気持ちと目的を聞いて、合うやり方を一緒に決める。",
    explanationTrainer:
      "希望と目標を整理し、不安の根拠を理解した上で代替・変更案を提示。意思決定を共有する(コラボレーティブゴール設定)。",
    explanationExam:
      "強引・否定・断言は不正解側。",
    whyOtherChoicesAreWrong: [
      "盲目的に従うのも違う",
      "(正解)",
      "強要は信頼喪失",
      "断言は誤情報",
    ],
    trapPoint: "両極を避け、対話で設計。",
    relatedMuscles: [],
    relatedExercises: ["スクワット", "ゴブレットスクワット"],
    relatedTerms: ["コラボレーティブゴール"],
    tags: ["female_bodymake", "communication"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-11-2-1",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "exercise_analysis",
    question: "ヒップスラストで狙うべき主要関節動作はどれか。",
    choices: [
      "膝関節屈曲",
      "股関節伸展",
      "股関節外転",
      "脊柱伸展",
    ],
    correctIndex: 1,
    explanationElementary:
      "お尻を天井に押し上げる=股関節を伸ばす。",
    explanationTrainer:
      "ヒップスラストの目的動作は股関節伸展で、大臀筋活性化を最大化する。脊柱伸展で代償しない。",
    explanationExam:
      "『脊柱伸展』が誤選択肢として並ぶ。",
    whyOtherChoicesAreWrong: [
      "膝屈曲は主目的ではない",
      "(正解)",
      "外転は別種目",
      "代償動作",
    ],
    trapPoint: "代償動作との混同。",
    relatedMuscles: ["大臀筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["股関節伸展"],
    tags: ["exercise_muscle"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-11-2-2",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "female_bodymake",
    question: "ヒップアップを目的とする女性クライアントのフォームで、最も避けるべきものはどれか。",
    choices: [
      "肋骨を締めて骨盤後傾を保つ",
      "足裏全体で押す",
      "高さを稼ぐために腰を強く反る",
      "肩甲帯を安定させてベンチを支点にする",
    ],
    correctIndex: 2,
    explanationElementary:
      "腰を反るとお尻に効かない+腰を傷める。",
    explanationTrainer:
      "腰椎過伸展による代償は大臀筋の主動を弱め、腰部負荷を増大させる。骨盤後傾と腹圧を維持して股関節伸展で挙上する。",
    explanationExam:
      "頻出ひっかけ。",
    whyOtherChoicesAreWrong: [
      "良いキュー",
      "良いキュー",
      "(正解)",
      "良いキュー",
    ],
    trapPoint: "『見た目の高さ』に騙されない。",
    relatedMuscles: ["大臀筋", "脊柱起立筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["骨盤後傾"],
    tags: ["form", "female_bodymake"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-11-2-3",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "exercise_analysis",
    question: "ヒップスラスト中、お尻ではなくハムストリングスばかり感じるクライアントへの初手として最も適切なものはどれか。",
    choices: [
      "足を遠くに置きハム優位を強める",
      "足を体に近づけ膝屈曲角度を90度前後に整え、足裏全体で押す意識を持たせる",
      "重量を一気に増やす",
      "脊柱起立筋でアシストするよう促す",
    ],
    correctIndex: 1,
    explanationElementary:
      "足の位置で効く場所が変わる。お尻の真下に近づけると大臀筋に乗りやすい。",
    explanationTrainer:
      "ヒップスラストではフットポジションを近づけ膝屈曲90度付近にすると大臀筋優位、遠ざけるとハム優位。フォーム改善で部位選択。",
    explanationExam:
      "代償誘発の選択肢に注意。",
    whyOtherChoicesAreWrong: [
      "逆効果",
      "(正解)",
      "悪化",
      "代償助長",
    ],
    trapPoint: "細かいセットアップで効く部位が変わる。",
    relatedMuscles: ["大臀筋", "ハムストリングス"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["フットポジション"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-11-2-4",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "female_bodymake",
    question: "ヒップアップ目的のフォロー指導で『毎日100kgでヒップスラスト』を希望する初心者女性への対応として最も適切なものはどれか。",
    choices: [
      "希望どおり毎日実施",
      "頻度・強度・休養の漸進性を説明し、フォーム習熟と漸進負荷で段階的に組む",
      "頻度を半分にするだけで指導完了",
      "禁止して別種目に切り替える",
    ],
    correctIndex: 1,
    explanationElementary:
      "毎日いきなり重い、はケガのもと。少しずつ、形を整えながら増やす。",
    explanationTrainer:
      "漸進性・回復の原則を踏まえ、頻度・強度・休養を段階設計。動機を尊重しつつ安全に置く。",
    explanationExam:
      "禁止/全肯定の両端は不正解。",
    whyOtherChoicesAreWrong: [
      "過負荷",
      "(正解)",
      "片手落ち",
      "禁止は短絡",
    ],
    trapPoint: "動機尊重と安全を両立。",
    relatedMuscles: [],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["漸進性"],
    tags: ["communication", "programming"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-11-3-1",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "exercise_analysis",
    question: "ラットプルダウンで肩がすくむクライアントへの最も適切なキューはどれか。",
    choices: [
      "もっと首をすくめる",
      "肩甲骨を下方に下げてから肘を体側に引きおろす",
      "腕で力一杯引く",
      "顎を強く引き続ける",
    ],
    correctIndex: 1,
    explanationElementary:
      "肩甲骨を下げてから引く。腕の力ではなく、肘で引く。",
    explanationTrainer:
      "肩甲骨下制と下方回旋を先に作り、肘リード(肘を体側のポケットに入れる感覚)で広背筋に乗せる。",
    explanationExam:
      "『腕で引く』『首をすくめる』は誤キュー。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "悪化",
      "本質ではない",
    ],
    trapPoint: "腕優位を避ける。",
    relatedMuscles: ["広背筋", "僧帽筋下部"],
    relatedExercises: ["ラットプルダウン"],
    relatedTerms: ["肩甲骨下制"],
    tags: ["form_correction"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-11-3-2",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "exercise_analysis",
    question: "『ラットプルダウンは必ず首の後ろに引くのが正解』という主張への最も適切な反応はどれか。",
    choices: [
      "完全に正しい",
      "肩の柔軟性や安全性を考慮すると、胸前へのフロントプルダウンが多くの人に推奨される",
      "首の後ろ以外は全員NG",
      "懸垂ができない人は禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "首の後ろは誰にでも合うわけじゃない。胸の前に引く方が安全な人が多い。",
    explanationTrainer:
      "ビハインドネック・プルダウンは肩外旋・外転可動と安定が前提。多くのクライアントにはフロントが安全側。",
    explanationExam:
      "『必ず』『絶対』に反応する習慣。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "両極端",
      "別問題",
    ],
    trapPoint: "断定語に注意。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["ラットプルダウン"],
    relatedTerms: [],
    tags: ["myth"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-11-3-3",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "exercise_analysis",
    question: "ラットプルダウンの動作でメインに行われている関節動作はどれか。",
    choices: [
      "肩関節内転・伸展",
      "肩関節外転・屈曲",
      "肘関節外転",
      "肩関節水平外転のみ",
    ],
    correctIndex: 0,
    explanationElementary:
      "腕を体に寄せて(内転)・後ろに下ろす(伸展)。",
    explanationTrainer:
      "ラットプルダウンは肩関節内転と伸展が主動作。肘屈曲を伴う。",
    explanationExam:
      "外転を入れる誤選択肢に注意。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "逆方向",
      "肘外転は存在しない概念に近い",
      "片側のみは不十分",
    ],
    trapPoint: "面と方向を取り違えない。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["ラットプルダウン"],
    relatedTerms: ["肩内転", "肩伸展"],
    tags: ["joint_action"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-11-4-1",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "exercise_analysis",
    question: "プランクで腰が落ちる(過伸展する)場合の最も適切な修正はどれか。",
    choices: [
      "もっと長く保持させる",
      "肋骨を締め骨盤を中立位に整え、息を止めずに腹圧を入れる",
      "重りを腰に載せる",
      "膝つきプランクを永久に禁止する",
    ],
    correctIndex: 1,
    explanationElementary:
      "お腹の力が抜けると腰が落ちる。お腹で支える練習。",
    explanationTrainer:
      "腰椎過伸展は腹圧不足のサイン。膝つき→通常プランクの段階法、呼吸を止めない指導、保持時間より姿勢の質を優先。",
    explanationExam:
      "『長く保持』『重り』は逆効果。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "危険",
      "段階法を残す",
    ],
    trapPoint: "秒数より姿勢の質。",
    relatedMuscles: ["腹横筋", "腹直筋"],
    relatedExercises: ["プランク"],
    relatedTerms: ["脊柱中立位"],
    tags: ["form_correction"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-11-4-2",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "term",
    question: "プランクで主に求められる体幹の状態として最も適切なものはどれか。",
    choices: [
      "脊柱の過伸展位",
      "脊柱の屈曲位",
      "脊柱の中立位での等尺性安定",
      "脊柱の側屈位",
    ],
    correctIndex: 2,
    explanationElementary:
      "背中をまっすぐにして止まる。",
    explanationTrainer:
      "プランクは脊柱中立位での体幹筋群の等尺性収縮による安定。",
    explanationExam:
      "代償姿勢の選択肢に注意。",
    whyOtherChoicesAreWrong: [
      "過伸展は代償",
      "屈曲は別概念",
      "(正解)",
      "側屈はサイドプランク",
    ],
    trapPoint: "中立=neutralを訳して覚える。",
    relatedMuscles: ["体幹筋群"],
    relatedExercises: ["プランク"],
    relatedTerms: ["脊柱中立位"],
    tags: ["form"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-11-4-3",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "trap",
    question: "『プランクを毎日5分続ければ腹筋が割れる』というクライアントへの最も適切な対応はどれか。",
    choices: [
      "そのとおりだと肯定する",
      "腹直筋の発達と体脂肪率低下を区別して説明し、フォームと多面的アプローチを提案する",
      "プランクを禁止する",
      "1分以上はやらせない",
    ],
    correctIndex: 1,
    explanationElementary:
      "プランクだけでは『見える腹筋』にはなりにくい。脂肪を減らすことと筋を作ることは別。",
    explanationTrainer:
      "腹筋の可視化には体脂肪率低下が必要。プランクは安定種目で、屈曲負荷種目+食事管理+全身運動と組み合わせる。",
    explanationExam:
      "極端な肯定/否定は不正解。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "禁止は短絡",
      "理由なき制限",
    ],
    trapPoint: "簡便な答えに飛びつかない。",
    relatedMuscles: ["腹直筋"],
    relatedExercises: ["プランク"],
    relatedTerms: ["体脂肪率"],
    tags: ["myth", "trap"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-12-1-1",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question: "減量の最も基本的な条件として最も適切なものはどれか。",
    choices: [
      "特定栄養素を完全に断つ",
      "総消費エネルギーよりも総摂取エネルギーを少なくする",
      "炭水化物をゼロにする",
      "1日1食にする",
    ],
    correctIndex: 1,
    explanationElementary:
      "食べる量より使う量を多くすれば痩せる。",
    explanationTrainer:
      "減量の基本は負のエネルギーバランス。マクロ配分・タイミング・行動変容は補助変数。",
    explanationExam:
      "極端な食事法は不正解側。",
    whyOtherChoicesAreWrong: [
      "極端",
      "(正解)",
      "極端",
      "極端",
    ],
    trapPoint: "極端な答えは試験では選ばない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["カロリー収支"],
    tags: ["nutrition_basic"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-12-1-2",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question: "1日の総消費エネルギー(TDEE)に含まれない要素はどれか。",
    choices: [
      "基礎代謝",
      "食事誘発性熱産生",
      "活動代謝",
      "睡眠中の脳波",
    ],
    correctIndex: 3,
    explanationElementary:
      "脳波そのものはエネルギーの『量』ではないよ。",
    explanationTrainer:
      "TDEE=BMR+TEF+運動代謝+NEAT。脳波(脳活動量)は概念が異なる。",
    explanationExam:
      "TDEEの分解項目を3つ覚える。",
    whyOtherChoicesAreWrong: [
      "含まれる",
      "含まれる",
      "含まれる",
      "(正解)",
    ],
    trapPoint: "似て非なる用語の見極め。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["TDEE", "BMR", "TEF", "NEAT"],
    tags: ["nutrition_basic"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-12-1-3",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question: "減量幅の穏当な目安として最も適切なものはどれか(目的:健康的な減量)。",
    choices: [
      "1日1〜2kgのペース",
      "週あたり体重の0.5〜1%程度",
      "週あたり体重の5%以上",
      "数値設定は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "1週間で体重の0.5〜1%くらいが現実的で、リバウンドしにくい。",
    explanationTrainer:
      "週0.5〜1%/体重の減量ペースが除脂肪体重保持と継続性のバランスで一般的に推奨される。",
    explanationExam:
      "極端な数字は不正解。",
    whyOtherChoicesAreWrong: [
      "急すぎる",
      "(正解)",
      "急すぎる",
      "目標は必要",
    ],
    trapPoint: "数字の桁を見落とさない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["減量ペース"],
    tags: ["nutrition_basic"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-12-2-1",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question: "トレーニーのタンパク質摂取量の目安として、一般に示される妥当な幅はどれか。",
    choices: [
      "0.2〜0.3 g/kg/日",
      "1.4〜2.0 g/kg/日",
      "5〜6 g/kg/日",
      "摂取は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "体重1kgあたり1.4〜2gくらいを目安にすると安全圏。",
    explanationTrainer:
      "トレーニング者で1.4〜2.0g/kg/日のレンジが文献で示されることが多い。減量時はやや高め寄り。",
    explanationExam:
      "極端値は不正解側。",
    whyOtherChoicesAreWrong: [
      "少なすぎる",
      "(正解)",
      "過剰",
      "誤情報",
    ],
    trapPoint: "桁の異なる選択肢を見抜く。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["タンパク質"],
    tags: ["nutrition_basic"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-12-2-2",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question: "腎機能に異常のない健康成人がタンパク質を体重あたり1.6g/kg/日摂取することの一般的評価として最も適切なものはどれか。",
    choices: [
      "重大な健康被害がほぼ確実",
      "現在のエビデンスでは概ね問題ないとされる",
      "禁忌である",
      "薬物として規制対象",
    ],
    correctIndex: 1,
    explanationElementary:
      "健康な人が普通の範囲のタンパク質を摂るのは問題ないと考えられている。",
    explanationTrainer:
      "腎機能に問題のない健常成人で1.6g/kg/日程度は一般に許容範囲とされる。既往例では個別評価。",
    explanationExam:
      "断定的『有害』『禁忌』は不正解側。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "断定不可",
      "誤情報",
    ],
    trapPoint: "極端な医療表現は誤情報の合図。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["タンパク質"],
    tags: ["nutrition_basic"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-12-2-3",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question: "プロテインサプリメントの位置づけとして最も適切なものはどれか。",
    choices: [
      "食事の代わりに常用する薬",
      "通常の食事を補う『食品』の延長",
      "脂肪燃焼薬",
      "ホルモン製剤",
    ],
    correctIndex: 1,
    explanationElementary:
      "プロテインは食品の一種。薬じゃないよ。",
    explanationTrainer:
      "ホエイ・カゼイン・大豆等のプロテインは食品としての位置づけで、食事で不足する分を補う。",
    explanationExam:
      "薬物表現の選択肢は不正解。",
    whyOtherChoicesAreWrong: [
      "代用にしない",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "薬的な表現に注意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プロテイン"],
    tags: ["nutrition_basic", "supplement"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-12-3-1",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "female_bodymake",
    question: "生理周期と体重変動について、クライアントに伝える内容として最も適切なものはどれか。",
    choices: [
      "周期と体重変動は無関係",
      "ホルモン変動による水分貯留などで短期的な体重変動はよく起こり、必ずしも脂肪増加を意味しない",
      "生理前は必ず脂肪が増える",
      "生理前にはトレーニングを完全に中止する",
    ],
    correctIndex: 1,
    explanationElementary:
      "生理前後は水分でちょっと増えることがあるよ。脂肪じゃないことも多い。",
    explanationTrainer:
      "黄体期は水分貯留や食欲変動が起こりやすく、短期体重は揺れる。体組成・周径囲・写真など複数指標で評価する。",
    explanationExam:
      "極端な断定は不正解。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "断定不可",
      "断定不可",
    ],
    trapPoint: "『必ず』『中止』など極端を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["生理周期", "黄体期", "水分貯留"],
    tags: ["female_bodymake"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-12-3-2",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "female_bodymake",
    question: "極端な食事制限・食事誘発性嘔吐・過剰運動への強迫が見られるクライアントへの対応として最も適切なものはどれか。",
    choices: [
      "そのまま運動指導を継続する",
      "懸念を共有し、可能な範囲で医師・管理栄養士・心理職など適切な専門家への紹介ルートを案内する",
      "断食を勧める",
      "体重をさらに減らすよう促す",
    ],
    correctIndex: 1,
    explanationElementary:
      "食べ吐きや極端なダイエットは命に関わることもある。専門の医療職を案内するのがトレーナーの正解。",
    explanationTrainer:
      "摂食障害は専門治療が必要。職域を超える領域は紹介する。同時にクライアントの尊厳と安全を守る対話を行う。",
    explanationExam:
      "継続・促進は職域逸脱で不正解。",
    whyOtherChoicesAreWrong: [
      "リスク無視",
      "(正解)",
      "危険",
      "危険",
    ],
    trapPoint: "境界線(職域)を意識。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["摂食障害", "リファラル"],
    tags: ["safety", "female_bodymake"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-12-3-3",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "female_bodymake",
    question: "『下半身だけ細くしたい』というクライアントへの説明として最も適切なものはどれか。",
    choices: [
      "下半身だけの局所減脂肪が可能と伝える",
      "局所減脂肪のエビデンスは限定的であり、全身の総消費・筋バランス・姿勢・歩行パターンも含めて設計する旨を伝える",
      "下半身のトレーニングを禁じる",
      "下半身に湿布を貼って痩せると伝える",
    ],
    correctIndex: 1,
    explanationElementary:
      "『そこだけ』を狙って減らすのは難しい。全身のバランスで考える。",
    explanationTrainer:
      "スポットリダクションのエビデンスは限定的。下半身のシルエットは脂肪量・筋量・骨格・姿勢・歩行で総合的に変わる。",
    explanationExam:
      "断定肯定・断定否定の極端を避ける。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "禁止は短絡",
      "ナンセンス",
    ],
    trapPoint: "誤った都市伝説的選択肢に注意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポット痩せ"],
    tags: ["female_bodymake", "myth"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-12-3-4",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "client_response",
    question: "『今日体重が1.5kg増えた、何してくれるの?』と短期の体重変動に強い動揺を示すクライアントへの最も適切な対応はどれか。",
    choices: [
      "計画より極端な制限を即時に提案する",
      "水分・塩分・グリコーゲン・周期等で短期変動は珍しくないことを説明し、複数指標(写真・周径囲・体感)で判断するよう促す",
      "体重計を撤去するよう命じる",
      "次回から会わない",
    ],
    correctIndex: 1,
    explanationElementary:
      "1〜2日の体重変動は水分の影響が大きい。脂肪が一晩で1.5kg増えるのは難しい。",
    explanationTrainer:
      "短期体重は水分・グリコーゲン・腸内容物・周期で変動する。説明と多元指標で動揺を緩和し、計画を維持。",
    explanationExam:
      "極端反応・関係性断絶は不正解。",
    whyOtherChoicesAreWrong: [
      "過剰反応",
      "(正解)",
      "支援放棄",
      "支援放棄",
    ],
    trapPoint: "感情への支援を含めて答える。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["短期体重変動"],
    tags: ["communication", "female_bodymake"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-12-3-5",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "female_bodymake",
    question: "減量中のメニュー設計で、女性クライアントの除脂肪体重を保つために最も優先したい食事戦略はどれか。",
    choices: [
      "炭水化物完全カット",
      "脂質完全カット",
      "総摂取をやや負に保ちつつ、タンパク質を体重あたり1.4g前後以上に確保する",
      "1日1食にする",
    ],
    correctIndex: 2,
    explanationElementary:
      "減らすときほどタンパク質はしっかり摂る。",
    explanationTrainer:
      "減量中は概ねタンパク質1.6〜2.4g/kg/日を上限目安にする報告もあるが、最低でも1.4g/kg以上を目安に置くと除脂肪体重を保ちやすい。",
    explanationExam:
      "極端な栄養素ゼロ化は不正解側。",
    whyOtherChoicesAreWrong: [
      "極端",
      "極端",
      "(正解)",
      "極端",
    ],
    trapPoint: "ゼロ化系は誤情報の合図。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["除脂肪体重", "タンパク質"],
    tags: ["nutrition", "female_bodymake"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-10-1-1",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question: "FITT原則の構成要素として最も適切なものはどれか。",
    choices: [
      "頻度・強度・時間・種目",
      "頻度・回数・時間・順序",
      "強度・量・回復・心拍",
      "種目・順序・休憩・温度",
    ],
    correctIndex: 0,
    explanationElementary:
      "FITT=Frequency(頻度)・Intensity(強度)・Time(時間)・Type(種目)。",
    explanationTrainer:
      "FITTは運動処方の基本骨格。各要素を漸進的に操作する。",
    explanationExam:
      "暗記必須。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "順序はFITTにない",
      "別概念",
      "別概念",
    ],
    trapPoint: "似た語との混同。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["FITT"],
    tags: ["program_design"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-10-1-2",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question: "初心者へのレジスタンストレーニング処方として、一般的に最も無難な出発点はどれか。",
    choices: [
      "週6回、各部位を高強度連日",
      "週2〜3回、各セッション複合種目中心、中強度・1〜3セット",
      "週1回、1RM測定のみ",
      "頻度は問わず毎日プログラムを変更",
    ],
    correctIndex: 1,
    explanationElementary:
      "初心者は『週2〜3回・軽めの中重量・複合種目を少しずつ』が安全。",
    explanationTrainer:
      "初心者には、複合種目主体・週2〜3回・中強度・1〜3セット・8〜15レップが多くのガイドで支持される出発点。",
    explanationExam:
      "極端な処方は不正解側。",
    whyOtherChoicesAreWrong: [
      "過剰",
      "(正解)",
      "1RM測定の独立処方は不適",
      "頻度不明",
    ],
    trapPoint: "個別性に応じ調整、を前提とする選択肢を選ぶ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["初心者処方"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-10-1-3",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question: "漸進性の原則を最もよく表しているのはどれか。",
    choices: [
      "毎回最大限界まで追い込む",
      "前回より少しずつ負荷・量・難度を上げる",
      "ずっと同じ重さで継続する",
      "毎セッション全くランダムにする",
    ],
    correctIndex: 1,
    explanationElementary:
      "ちょっとずつ難しくする。前回よりほんの少し進める。",
    explanationTrainer:
      "漸進性とは負荷・量・難度を計画的に少しずつ進めること。回復・適応とのバランスが鍵。",
    explanationExam:
      "『毎回限界』は過負荷の暴走で別概念。",
    whyOtherChoicesAreWrong: [
      "別概念(過負荷の極論)",
      "(正解)",
      "停滞",
      "原則性なし",
    ],
    trapPoint: "原則の名称と内容を結びつける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["漸進性"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-10-1-4",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question: "高齢者・低体力者向けに最初に避けるべきプログラム特性はどれか。",
    choices: [
      "馴染みのある動作の反復",
      "可動域内での安定性重視",
      "高難度プライオメトリックを初回から多用",
      "中強度の有酸素+軽めのレジスタンス",
    ],
    correctIndex: 2,
    explanationElementary:
      "ジャンプ系・着地系は初心者や高齢者には負担が大きすぎる。",
    explanationTrainer:
      "高負荷プライオメトリックは関節・骨密度・神経筋制御の評価を前提に段階導入。初回大量導入は不適切。",
    explanationExam:
      "極端な初回処方を見抜く。",
    whyOtherChoicesAreWrong: [
      "良い",
      "良い",
      "(正解)",
      "良い",
    ],
    trapPoint: "対象者と種目の適合。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プライオメトリック", "高齢者"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-10-2-1",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question: "筋肥大目的のレジスタンス処方として、一般的に最も妥当なRMレンジはどれか。",
    choices: [
      "1〜3RM",
      "6〜12RM",
      "20〜30RM",
      "RMは無関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "中くらいの重さで中くらいの回数(6〜12回)。",
    explanationTrainer:
      "筋肥大の一般推奨は6〜12RM、セット間休憩30〜90秒。総ボリュームも重要変数。",
    explanationExam:
      "極端な数字は不正解。",
    whyOtherChoicesAreWrong: [
      "筋力寄り",
      "(正解)",
      "持久寄り",
      "誤情報",
    ],
    trapPoint: "目的とレップ範囲のマッチ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["1RM", "RM"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-10-2-2",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question: "筋力(最大筋力)目的のセット間休憩として、一般的に最も妥当な目安はどれか。",
    choices: [
      "10〜20秒",
      "30〜60秒",
      "2〜5分",
      "10分以上",
    ],
    correctIndex: 2,
    explanationElementary:
      "重い重量を出すためには休憩は長め(2〜5分)。",
    explanationTrainer:
      "最大筋力目的では神経系回復のため2〜5分の休憩が推奨される。",
    explanationExam:
      "目的と休憩のマッチ。",
    whyOtherChoicesAreWrong: [
      "短すぎ",
      "筋肥大寄り",
      "(正解)",
      "長すぎ",
    ],
    trapPoint: "目的による休憩差。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["休憩"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-10-2-3",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question: "筋持久力目的のレップ範囲として、一般的に最も妥当な目安はどれか。",
    choices: [
      "1〜3RM",
      "6〜10RM",
      "15RM以上",
      "RM不明",
    ],
    correctIndex: 2,
    explanationElementary:
      "持久力は『軽く多く』。15回以上。",
    explanationTrainer:
      "筋持久力は概ね15+RM、短い休憩(30秒以下)で処方されることが多い。",
    explanationExam:
      "範囲を逆にしない。",
    whyOtherChoicesAreWrong: [
      "筋力",
      "筋肥大",
      "(正解)",
      "誤情報",
    ],
    trapPoint: "数字レンジの逆転。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["筋持久力"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-14-1-1",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "safety",
    question: "セッション中、クライアントが強い目眩・冷や汗・顔面蒼白を訴えた。最も適切な初期対応はどれか。",
    choices: [
      "強度を維持して継続",
      "運動を中止し安全な姿勢で休ませ、症状観察。改善しなければ救急要請",
      "コーヒーを勧める",
      "腰のストレッチを行う",
    ],
    correctIndex: 1,
    explanationElementary:
      "気分が悪い人を続けさせない。座って楽な姿勢で休ませて、ダメなら救急車。",
    explanationTrainer:
      "急性の自律症状は循環・代謝・神経系の異常を示唆する。中止→安全体位→症状評価→必要時EAP/救急要請。",
    explanationExam:
      "継続・カフェイン推奨・ストレッチは不正解側。",
    whyOtherChoicesAreWrong: [
      "危険",
      "(正解)",
      "適応外",
      "適応外",
    ],
    trapPoint: "中止が原則。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["EAP", "中止基準"],
    tags: ["safety", "emergency"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-14-1-2",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "safety",
    question: "心肺停止が疑われる成人傷病者を発見した際、トレーナーが現場で最初に取るべき行動として最も適切なものはどれか。",
    choices: [
      "自己判断で薬を投与する",
      "周囲の安全確認、反応確認、応援要請・119/AED手配、必要時CPR開始",
      "クライアントの記録を整理する",
      "本人の連絡先を後で確認する",
    ],
    correctIndex: 1,
    explanationElementary:
      "まず周りの安全。次に呼びかけ→反応がなければ救急車・AEDを呼ぶ。",
    explanationTrainer:
      "BLSアルゴリズムの基本順序: 安全確認→反応・呼吸の確認→119/AED要請→CPR(胸骨圧迫中心)→AED使用。",
    explanationExam:
      "薬剤投与は職域外。",
    whyOtherChoicesAreWrong: [
      "職域外",
      "(正解)",
      "優先順位低",
      "優先順位低",
    ],
    trapPoint: "緊急時の手順順序を覚える。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["CPR", "AED", "BLS"],
    tags: ["safety", "emergency"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-14-1-3",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "safety",
    question: "PAR-Qの目的として最も適切なものはどれか。",
    choices: [
      "病名を診断する",
      "運動開始前のリスクをスクリーニングし、必要に応じて医療職への確認を促す",
      "プログラム内容を即決定する",
      "保険料の算定をする",
    ],
    correctIndex: 1,
    explanationElementary:
      "運動を始める前に『大丈夫?』を確かめる質問票。",
    explanationTrainer:
      "PAR-Q等は運動前リスクの自記式スクリーニング。陽性項目があれば医師に運動許可を確認する流れ。",
    explanationExam:
      "目的の混同に注意。",
    whyOtherChoicesAreWrong: [
      "診断ではない",
      "(正解)",
      "決定ではない",
      "別目的",
    ],
    trapPoint: "ツールの目的を混同しない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["PAR-Q", "スクリーニング"],
    tags: ["safety", "screening"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-14-1-4",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question: "クライアントが運動中に強い片側上肢のしびれと顔面の脱力を訴えた。最も適切な対応はどれか。",
    choices: [
      "ストレッチで様子を見る",
      "即時に運動を中止し、可能な限り早く救急要請、発症時刻を記録する",
      "水を飲ませて再開",
      "他のクライアントの対応を優先",
    ],
    correctIndex: 1,
    explanationElementary:
      "顔・腕の脱力・しびれは脳の緊急事態かも。すぐ救急車。",
    explanationTrainer:
      "片側脱力・構音障害・視野異常は脳血管イベントを示唆。発症時刻記録は治療判断に重要。即時救急要請。",
    explanationExam:
      "再開・様子見系は不正解。",
    whyOtherChoicesAreWrong: [
      "危険",
      "(正解)",
      "危険",
      "倫理違反",
    ],
    trapPoint: "高リスク兆候を見逃さない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["脳血管イベント"],
    tags: ["safety", "emergency", "case_study"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-14-2-1",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "client_response",
    question: "女性クライアントのトレーニング写真をトレーナーのSNSに掲載する際の最も適切な手続きはどれか。",
    choices: [
      "クライアントには事後報告のみで掲載",
      "事前に目的・媒体・期間・取り下げ手順を含む内容で説明し、書面で同意を得る",
      "顔がぼかしてあれば事前同意は不要",
      "ジムオーナーの口頭許可があれば本人同意は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "写真を出すときは『載せていい?』を毎回ちゃんと聞く。書面で残すのが安全。",
    explanationTrainer:
      "インフォームドコンセントの原則。媒体・期間・取り下げ手順まで明示し、書面同意を取得。",
    explanationExam:
      "事後・代理同意は不正解側。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "本人同意は別要件",
      "本人同意は別要件",
    ],
    trapPoint: "本人の同意を回避しない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["インフォームドコンセント", "プライバシー"],
    tags: ["ethics"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-14-2-2",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "female_bodymake",
    question: "女性クライアントへの声かけとして、最も避けるべきものはどれか。",
    choices: [
      "今日の体調はどうですか?",
      "前回より姿勢が安定して見えますね",
      "今日も太ったように見えますね",
      "目標に対して進捗を確認しましょう",
    ],
    correctIndex: 2,
    explanationElementary:
      "体型を断定して評価するコメントは傷つけることがある。",
    explanationTrainer:
      "外見・体型への評価コメントはセクハラ的・メンタルへの悪影響リスク。健康指標・目標進捗で会話する。",
    explanationExam:
      "倫理・配慮の問題。",
    whyOtherChoicesAreWrong: [
      "良い",
      "良い",
      "(正解)",
      "良い",
    ],
    trapPoint: "外見評価を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["倫理", "境界線"],
    tags: ["ethics", "female_bodymake"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-15-1-1",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question: "次のうち、適切な順序として最も正しいものはどれか。",
    choices: [
      "問題を解く前に解説を見る",
      "問題→自分の判断→正誤確認→誤答理由の分類→該当レッスン復習→再挑戦",
      "誤答の理由は分析せず、回数だけ重ねる",
      "苦手は無視して得意だけ繰り返す",
    ],
    correctIndex: 1,
    explanationElementary:
      "問題を解く→なぜ間違えたかを考える→直す→もう一回。",
    explanationTrainer:
      "学習効果の高い順序は『試行→自己評価→誤答理由帰属→介入→再試行』。本アプリのフローもこれに準拠。",
    explanationExam:
      "順序問題は試験でも頻出。",
    whyOtherChoicesAreWrong: [
      "学習効果低",
      "(正解)",
      "効率悪",
      "穴が埋まらない",
    ],
    trapPoint: "ショートカットに飛びつかない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["学習サイクル"],
    tags: ["meta", "learning"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-15-1-2",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question: "合格可能性スコアの解釈として最も適切なものはどれか。",
    choices: [
      "数値が高ければ高いほど合格は絶対に安全だと解釈する",
      "重要度Aの正答率に応じてクランプされる設計を踏まえて解釈する",
      "学習日数が1日増えると必ず10%上昇すると解釈する",
      "解説を読むだけで自動的に上がる指標だと解釈する",
    ],
    correctIndex: 1,
    explanationElementary:
      "本当に大事な分野(重要度A)が弱いと、合計が高くても警告される。",
    explanationTrainer:
      "本アプリは重要度A正答率<80%で表示スコアを79にクランプし、見かけ合格率に騙されない設計。",
    explanationExam:
      "指標の限界を理解する問題は試験全体でも有用。",
    whyOtherChoicesAreWrong: [
      "絶対安全は断定不可。指標には不確実性が常にある",
      "(正解)重要度Aクランプ仕様を含めて理解した解釈",
      "学習日数だけで一定上昇する設計ではない",
      "解説を読むだけでなくクイズで正答する必要がある",
    ],
    trapPoint: "数字を絶対視しない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["合格可能性", "Aクランプ"],
    tags: ["meta"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-101",
    chapterId: "c-5",
    lessonId: "l-5-4",
    type: "anatomy",
    question: "クランチ(上体を丸める動作)で最も主に活動する筋はどれか。",
    choices: [
      "腹直筋",
      "腹横筋",
      "腹斜筋",
      "脊柱起立筋",
    ],
    correctIndex: 0,
    explanationElementary:
      "おへそを見るように上体を丸める=腹直筋。",
    explanationTrainer:
      "クランチは体幹屈曲動作で腹直筋を主働とする。腹斜筋・腹横筋は協働・固定。",
    explanationExam:
      "種目と主働筋の対応。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "深層・腹圧",
      "回旋・側屈系",
      "拮抗系",
    ],
    trapPoint: "層と動作の混同。",
    relatedMuscles: ["腹直筋"],
    relatedExercises: ["クランチ"],
    relatedTerms: [],
    tags: ["exercise_muscle"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-mix-102",
    chapterId: "c-6",
    lessonId: "l-6-3",
    type: "exercise_analysis",
    question: "ランジ(フロントランジ)の前脚側でメインに活動する筋として最も適切なものはどれか。",
    choices: [
      "上腕二頭筋",
      "大臀筋・大腿四頭筋",
      "前鋸筋",
      "腓骨筋群のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "片脚で踏ん張る=お尻と前ももの大きい筋。",
    explanationTrainer:
      "フロントランジの前脚は股関節伸展+膝伸展。主働は大臀筋・大腿四頭筋、協働にハム。",
    explanationExam:
      "下半身複合種目の主働。",
    whyOtherChoicesAreWrong: [
      "上半身",
      "(正解)",
      "肩甲帯",
      "下腿のみは不十分",
    ],
    trapPoint: "片脚種目の整理。",
    relatedMuscles: ["大臀筋", "大腿四頭筋"],
    relatedExercises: ["ランジ"],
    relatedTerms: [],
    tags: ["exercise_muscle"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-103",
    chapterId: "c-6",
    lessonId: "l-6-1",
    type: "exercise_analysis",
    question: "ルーマニアンデッドリフトの主働筋として最も適切な組み合わせはどれか。",
    choices: [
      "大臀筋・ハムストリングス",
      "大胸筋・前鋸筋",
      "腓腹筋のみ",
      "上腕三頭筋",
    ],
    correctIndex: 0,
    explanationElementary:
      "お尻と裏ももを伸ばす種目。",
    explanationTrainer:
      "ルーマニアンDLは股関節ヒンジで大臀筋・ハムストリングスを主働。脊柱起立筋は固定。",
    explanationExam:
      "ヒンジ系の代表種目。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "上半身",
      "下腿のみ",
      "上腕",
    ],
    trapPoint: "ヒンジ動作の主働を覚える。",
    relatedMuscles: ["大臀筋", "ハムストリングス"],
    relatedExercises: ["ルーマニアンデッドリフト"],
    relatedTerms: ["股関節ヒンジ"],
    tags: ["exercise_muscle"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-104",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "肩甲骨の動作とその名称の組み合わせとして最も適切なものはどれか。",
    choices: [
      "肩を上にすくめる動作=下制",
      "肩甲骨を背骨に寄せる動作=内転",
      "肩甲骨を外側に滑らせる動作=挙上",
      "腕を上げたときの肩甲骨回転=下方回旋",
    ],
    correctIndex: 1,
    explanationElementary:
      "肩甲骨を真ん中に寄せる=内転。",
    explanationTrainer:
      "肩甲骨の動作: 挙上・下制・外転・内転・上方回旋・下方回旋。背骨に寄せる=内転。",
    explanationExam:
      "肩甲骨の動作は別系統として頻出。",
    whyOtherChoicesAreWrong: [
      "上にすくめる=挙上",
      "(正解)",
      "外に滑る=外転",
      "腕挙上=上方回旋",
    ],
    trapPoint: "肩関節と肩甲骨を混同しない。",
    relatedMuscles: ["僧帽筋", "菱形筋"],
    relatedExercises: [],
    relatedTerms: ["肩甲骨内転", "肩甲胸郭関節"],
    tags: ["joint_action"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-105",
    chapterId: "c-4",
    lessonId: "l-4-2",
    type: "exercise_analysis",
    question: "デッドバグでメインに鍛えられている要素として最も適切なものはどれか。",
    choices: [
      "肩外転筋力",
      "腰椎中立位を保ったままの体幹安定(アンチエクステンション)",
      "膝伸展筋力",
      "前腕回内筋力",
    ],
    correctIndex: 1,
    explanationElementary:
      "腰が反らないようにお腹で支えながら、手足を動かす練習。",
    explanationTrainer:
      "デッドバグは腰椎中立位での体幹安定(アンチエクステンション)と四肢解離(dissociation)能力を培う。",
    explanationExam:
      "体幹種目の目的を取り違えない。",
    whyOtherChoicesAreWrong: [
      "別系",
      "(正解)",
      "別系",
      "別系",
    ],
    trapPoint: "種目目的の理解。",
    relatedMuscles: ["腹直筋", "腹横筋"],
    relatedExercises: ["デッドバグ"],
    relatedTerms: ["アンチエクステンション"],
    tags: ["core", "exercise_muscle"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-106",
    chapterId: "c-5",
    lessonId: "l-5-3",
    type: "trap",
    question: "三角筋『中部』に最も効果的な刺激を与える種目はどれか。",
    choices: [
      "フロントレイズ(前方挙上)",
      "サイドレイズ(側方挙上)",
      "リアレイズ(後方挙上)",
      "アームカール",
    ],
    correctIndex: 1,
    explanationElementary:
      "横に上げる=中部。",
    explanationTrainer:
      "サイドレイズは肩外転で中部三角筋を主刺激。",
    explanationExam:
      "前後と中部の取り違え。",
    whyOtherChoicesAreWrong: [
      "前部",
      "(正解)",
      "後部",
      "肘屈曲",
    ],
    trapPoint: "種目名と部位対応。",
    relatedMuscles: ["三角筋"],
    relatedExercises: ["サイドレイズ"],
    relatedTerms: [],
    tags: ["exercise_muscle"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-mix-107",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "safety",
    question: "セッション開始前にクライアントが『風邪気味で熱が38度ある』と申告した。最も適切な対応はどれか。",
    choices: [
      "予定どおりトレーニングを開始",
      "本日のトレーニングは見合わせ、休養と必要に応じた医療機関受診を勧める",
      "強度を上げて発汗で治す",
      "サウナを長時間使う",
    ],
    correctIndex: 1,
    explanationElementary:
      "発熱しているときの運動は危険。今日はやめて休もう、と伝えるのが正解。",
    explanationTrainer:
      "発熱・全身倦怠時の運動は脱水・心血管負担・回復遅延を増やす。中止と医療相談を推奨。",
    explanationExam:
      "『発汗で治る』『サウナ』は不正解。",
    whyOtherChoicesAreWrong: [
      "危険",
      "(正解)",
      "危険",
      "危険",
    ],
    trapPoint: "クライアント希望より安全優先。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["中止基準"],
    tags: ["safety"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-mix-108",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question: "『食べないほど早く痩せる』というクライアントへの最も適切な反応はどれか。",
    choices: [
      "推奨する",
      "極端な低カロリーは除脂肪体重減少・代謝適応・摂食障害リスクを高めうるため、穏当な収支管理を提案する",
      "1日カロリーをゼロにする",
      "プロテインも禁止する",
    ],
    correctIndex: 1,
    explanationElementary:
      "食べないとお腹が空きすぎてリバウンドの元。穏やかに減らす方が結果が出やすい。",
    explanationTrainer:
      "極端な低カロリーは筋量低下・基礎代謝低下・栄養不足・心理的反動を招く。-200〜-500kcal/日程度の穏当な減量を推奨。",
    explanationExam:
      "極端な栄養助言は不正解。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "危険",
      "誤情報",
    ],
    trapPoint: "極端を選ばない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["極端低カロリー"],
    tags: ["nutrition", "myth"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-109",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "trap",
    question: "『スクワットは腰に悪いから誰もやってはいけない』との意見への最も適切な反応はどれか。",
    choices: [
      "完全に同意する",
      "適切なフォーム・適切な強度では多くの人にとって有益。痛み・既往・評価により個別調整する",
      "腰痛持ちは全員禁止と断言する",
      "重量より深さを最優先する",
    ],
    correctIndex: 1,
    explanationElementary:
      "正しくやればスクワットは多くの人に役立つ。痛みがある人は個別に判断。",
    explanationTrainer:
      "スクワットは適切な処方で安全に行える。既往・症状で個別調整を要するが、一律禁止は不適切。",
    explanationExam:
      "『誰も』『全員』のような断定。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "断定不可",
      "片手落ち",
    ],
    trapPoint: "断定語に反応する。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: [],
    tags: ["myth"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-110",
    chapterId: "c-6",
    lessonId: "l-6-2",
    type: "female_bodymake",
    question: "中臀筋を中心に活性化したい目的のもと、効果が最も期待しにくい種目はどれか。",
    choices: [
      "クラムシェル",
      "サイドウォーク(ミニバンド)",
      "シングルレッグデッドリフト",
      "ベンチプレス",
    ],
    correctIndex: 3,
    explanationElementary:
      "ベンチプレスは胸の種目。中臀筋には効きにくい。",
    explanationTrainer:
      "中臀筋活性化には股関節外転・外旋系種目が有効。ベンチプレスは上半身プッシュで的外れ。",
    explanationExam:
      "目的と種目の対応。",
    whyOtherChoicesAreWrong: [
      "適切",
      "適切",
      "適切(片脚安定)",
      "(正解)",
    ],
    trapPoint: "種目の目的を間違えない。",
    relatedMuscles: ["中臀筋"],
    relatedExercises: ["クラムシェル", "サイドウォーク"],
    relatedTerms: [],
    tags: ["female_bodymake", "exercise_muscle"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-111",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question: "妊娠中のクライアントから個別指導の希望があった。最も適切な対応はどれか。",
    choices: [
      "通常メニューでそのまま開始",
      "妊娠期の運動可否・制限は主治医の指示を確認した上で、ガイドラインに沿った安全配慮プログラムを設計する",
      "妊娠中は一切運動禁止と断言する",
      "サプリメントを大量に摂取させる",
    ],
    correctIndex: 1,
    explanationElementary:
      "妊娠中は医師の許可と注意が必要。指示に沿って優しいメニューに。",
    explanationTrainer:
      "妊娠中の運動は禁忌・注意項目があり、主治医の許可が前提。仰臥位の長時間維持・転倒リスク・心拍管理など個別配慮。",
    explanationExam:
      "断言系・無視系は不正解。",
    whyOtherChoicesAreWrong: [
      "危険",
      "(正解)",
      "断言不可",
      "職域外",
    ],
    trapPoint: "個別性と医療連携。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["妊娠期運動", "メディカルクリアランス"],
    tags: ["safety", "female_bodymake"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-112",
    chapterId: "c-2",
    lessonId: "l-2-1",
    type: "anatomy",
    question: "関節の柔軟性に最も影響しにくい要素はどれか。",
    choices: [
      "筋・腱の伸張性",
      "関節包・靭帯の状態",
      "皮膚の色素沈着",
      "神経筋制御",
    ],
    correctIndex: 2,
    explanationElementary:
      "皮膚の色は柔軟性に関係しない。",
    explanationTrainer:
      "柔軟性は軟部組織伸張性・関節構造・神経筋抑制で決まる。色素沈着は無関係。",
    explanationExam:
      "『無関係なもの』を選ぶ問題。",
    whyOtherChoicesAreWrong: [
      "影響する",
      "影響する",
      "(正解)",
      "影響する",
    ],
    trapPoint: "問題文の方向を確認。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["柔軟性"],
    tags: ["anatomy_basic"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-113",
    chapterId: "c-5",
    lessonId: "l-5-1",
    type: "exercise_analysis",
    question: "プッシュアップでお尻が下がる/腰が反るNGフォームの最も適切な修正はどれか。",
    choices: [
      "そのまま継続",
      "膝つきへ後退、腹圧+体幹中立位の確認、肩甲帯の安定を伝える",
      "胸を床に強く付ける",
      "1回もできなくなるまで連続",
    ],
    correctIndex: 1,
    explanationElementary:
      "形が崩れたら、膝つきに戻ってお腹で支える練習。",
    explanationTrainer:
      "腰椎過伸展は腹圧低下のサイン。段階としては膝つきプッシュアップに後退、中立位での反復で再導入。",
    explanationExam:
      "段階法を持つ選択肢が正解。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "目的外",
      "目的外",
    ],
    trapPoint: "段階法の有無を見る。",
    relatedMuscles: ["大胸筋", "腹横筋"],
    relatedExercises: ["プッシュアップ"],
    relatedTerms: [],
    tags: ["form_correction"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-114",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question: "減量期のクライアントが『プロテインを摂ると太る』と主張している。最も適切な対応はどれか。",
    choices: [
      "肯定する",
      "プロテインも食品でありカロリーを持つが、適切な総摂取の中ではタンパク質確保が除脂肪体重保持に役立つことを説明する",
      "プロテインを完全に禁止する",
      "代わりに脂質を増やす",
    ],
    correctIndex: 1,
    explanationElementary:
      "プロテインも食品でカロリーがある。でも『太る原因』ではなくて、全体のカロリー管理が大事。",
    explanationTrainer:
      "プロテイン由来のカロリーは食事計画に組み込んで管理する。減量中もタンパク質量確保が筋量保持に寄与。",
    explanationExam:
      "極端な禁止・全肯定は不正解。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "短絡",
      "目的不明",
    ],
    trapPoint: "知識ベースで丁寧に説明する選択肢。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プロテイン", "減量"],
    tags: ["nutrition", "myth"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-115",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question: "週内で複数の目的(筋力・筋肥大・有酸素)を扱う場合の組み方として最も適切な原則はどれか。",
    choices: [
      "全て毎日連続実施",
      "目的別の刺激と回復を考慮し、優先目的に応じて頻度・順序・強度を配置する",
      "ランダムに混ぜる",
      "1日全部やりきる",
    ],
    correctIndex: 1,
    explanationElementary:
      "目的ごとに『順番・休む日・強さ』を変えて組む。",
    explanationTrainer:
      "ピリオダイゼーション/コンカレントトレーニングでは、優先目的に応じてセッション順序・頻度・強度を配置し、干渉効果を最小化。",
    explanationExam:
      "極端な詰め込みは不正解。",
    whyOtherChoicesAreWrong: [
      "過負荷",
      "(正解)",
      "原則性なし",
      "回復軽視",
    ],
    trapPoint: "原則のキーワードを覚える。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ピリオダイゼーション", "コンカレント"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-116",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "exercise_analysis",
    question: "サイドプランクで主に活動する筋として最も適切なものはどれか。",
    choices: [
      "腹直筋のみ",
      "外腹斜筋・内腹斜筋・腰方形筋・中臀筋など側方の体幹・股関節筋群",
      "上腕三頭筋のみ",
      "大臀筋単独",
    ],
    correctIndex: 1,
    explanationElementary:
      "横向きで体を支える=お腹の横と腰の横の筋が頑張る。",
    explanationTrainer:
      "サイドプランクは側方安定で外腹斜筋・内腹斜筋・腰方形筋・中臀筋等が活動。",
    explanationExam:
      "単一筋ではない。",
    whyOtherChoicesAreWrong: [
      "不十分",
      "(正解)",
      "別系",
      "不十分",
    ],
    trapPoint: "側方の体幹安定要素を把握。",
    relatedMuscles: ["外腹斜筋", "内腹斜筋", "腰方形筋", "中臀筋"],
    relatedExercises: ["サイドプランク"],
    relatedTerms: ["側方安定"],
    tags: ["core", "exercise_muscle"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-117",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "肩関節の水平外転を主動する筋はどれか。",
    choices: [
      "三角筋前部",
      "三角筋後部",
      "大胸筋",
      "上腕二頭筋",
    ],
    correctIndex: 1,
    explanationElementary:
      "腕を真横から後ろに引く動き=三角筋の後ろ。",
    explanationTrainer:
      "水平外転は三角筋後部・棘下筋・小円筋等が関与し、主動は後部三角筋。",
    explanationExam:
      "水平内転と水平外転を逆にしない。",
    whyOtherChoicesAreWrong: [
      "屈曲寄り",
      "(正解)",
      "水平内転",
      "肘屈曲",
    ],
    trapPoint: "水平の方向。",
    relatedMuscles: ["三角筋", "棘下筋"],
    relatedExercises: ["フェイスプル"],
    relatedTerms: ["水平外転"],
    tags: ["joint_action"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-118",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "client_response",
    question: "クライアントが個人情報(住所・連絡先・健康情報)を共有してきた。最も適切な扱いはどれか。",
    choices: [
      "他のクライアントとの雑談で共有",
      "業務上必要な範囲に限定し、施錠管理・必要時の限定共有・本人の権利を尊重する",
      "SNSにそのまま投稿",
      "口頭で他人に伝える",
    ],
    correctIndex: 1,
    explanationElementary:
      "他人の情報は勝手に話さない・載せない。",
    explanationTrainer:
      "個人情報は目的内利用・適切管理・最小共有が原則。プライバシー・倫理規程に従う。",
    explanationExam:
      "倫理問題。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "違反",
      "違反",
    ],
    trapPoint: "便利さでルールを破らない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プライバシー"],
    tags: ["ethics"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-mix-119",
    chapterId: "c-4",
    lessonId: "l-4-1",
    type: "anatomy",
    question: "肩甲骨の上方回旋に最も寄与する筋の組み合わせはどれか。",
    choices: [
      "僧帽筋上部・僧帽筋下部・前鋸筋",
      "広背筋・大円筋・棘下筋",
      "腹直筋・腹横筋",
      "腓腹筋・ヒラメ筋",
    ],
    correctIndex: 0,
    explanationElementary:
      "腕を上に挙げるとき肩甲骨を回す筋の組み合わせ。",
    explanationTrainer:
      "上方回旋は僧帽筋上部・下部と前鋸筋のフォースカップルで生じる。",
    explanationExam:
      "肩関節と肩甲骨の連動を整理。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "別動作",
      "別領域",
      "下腿",
    ],
    trapPoint: "フォースカップル概念。",
    relatedMuscles: ["僧帽筋", "前鋸筋"],
    relatedExercises: [],
    relatedTerms: ["上方回旋", "フォースカップル"],
    tags: ["scapula"],
    difficulty: 4,
    importance: "C",
  },
  {
    id: "q-mix-120",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "female_bodymake",
    question: "減量目的でカフェイン入りサプリメントの大量摂取を希望する女性クライアントへの対応として最も適切なものはどれか。",
    choices: [
      "希望どおり大量摂取を推奨",
      "カフェインは上限目安・個人差・心血管影響・睡眠への影響を伝え、過剰摂取を避けるよう情報提供。既往・服薬がある場合は医師確認を促す",
      "完全禁止を断言",
      "減量目的なら無制限と伝える",
    ],
    correctIndex: 1,
    explanationElementary:
      "カフェインも摂りすぎはダメ。心臓のドキドキや睡眠の悪化を伝えて、ほどほどに。",
    explanationTrainer:
      "カフェイン過剰は不眠・動悸・血圧上昇等の影響。既往・服薬時は医療相談を推奨する。情報提供と意思決定支援が職域内。",
    explanationExam:
      "断定的禁止/無制限は不正解。",
    whyOtherChoicesAreWrong: [
      "危険",
      "(正解)",
      "断定不可",
      "危険",
    ],
    trapPoint: "情報提供と紹介の中庸。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["カフェイン", "サプリメント"],
    tags: ["nutrition", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-7-1-1",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "term",
    question: "人体の多くの関節で見られるてこの種類はどれか。",
    choices: [
      "第1のてこ(支点−力点−荷重がシーソー型)",
      "第2のてこ(支点−荷重−力点)",
      "第3のてこ(支点−力点−荷重)",
      "てこの概念は人体には当てはまらない",
    ],
    correctIndex: 2,
    explanationElementary:
      "人体の関節は『支点-力点-荷重』の順番が多い。可動範囲は広いけど、力としては不利なてこ。",
    explanationTrainer:
      "人体の多くの関節は第3のてこ(支点-力点-荷重)で、機械的不利の代わりに可動範囲と速度を稼ぐ構造。例: 肘屈曲(支点=肘、力点=二頭筋付着、荷重=手の物体)。",
    explanationExam:
      "1/2/3のてこの並び順を試験前に必ず確認。",
    whyOtherChoicesAreWrong: [
      "第1のてこは人体では頸部伸展などごく一部",
      "第2のてこは足関節底屈などごく一部",
      "(正解)人体に最も多い",
      "当てはまる",
    ],
    trapPoint: "1/2/3の並びを正しく覚える。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["てこ", "第3のてこ"],
    tags: ["biomechanics"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-7-1-2",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "term",
    question: "モーメントアームの定義として最も適切なものはどれか。",
    choices: [
      "筋の長さ",
      "回転中心から力の作用線への垂直距離",
      "関節から重りまでの直線距離",
      "重さに比例した抵抗値",
    ],
    correctIndex: 1,
    explanationElementary:
      "モーメントアームは『回転の中心から、力の線までの一番短い距離(垂直に測る)』。直線距離ではないので注意。",
    explanationTrainer:
      "モーメントアーム=回転中心から力の作用線へ下ろした垂線の長さ。モーメント=力×モーメントアーム。距離(直線)と垂直距離の違いに注意。",
    explanationExam:
      "『直線距離』と誤る選択肢が頻出。",
    whyOtherChoicesAreWrong: [
      "筋長は別概念",
      "(正解)垂直距離が定義",
      "直線距離は厳密には誤り",
      "抵抗値ではなく幾何学量",
    ],
    trapPoint: "『垂直』の語を見落とさない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["モーメントアーム", "回転中心"],
    tags: ["biomechanics"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-7-1-3",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "case_study",
    question:
      "重い段ボールを床から持ち上げる動作の指導として、最も適切なフォーム理由はどれか。",
    choices: [
      "段ボールを体から遠ざけて持つ方が腰への負担が減る",
      "段ボールを体に近づけて持つことで腰へのモーメントが減り負担が下がる",
      "膝は完全に伸ばしたまま腰だけで持ち上げるのが正解",
      "呼吸を完全に止めて持ち上げる",
    ],
    correctIndex: 1,
    explanationElementary:
      "重い物は体にぴったりくっつけて持ち上げると、腰が楽。離して持つと腰が痛くなる。",
    explanationTrainer:
      "荷重を体軸に近づけるとモーメントアームが短くなり、腰部関節モーメントが減少。股関節と膝関節を使ったヒンジ動作で持ち上げる指導が安全。",
    explanationExam:
      "テコの応用問題。腰だけ・息止めの選択肢は不正解側。",
    whyOtherChoicesAreWrong: [
      "逆効果",
      "(正解)モーメントアーム短縮で負担減",
      "腰だけはNG",
      "全員にValsalvaは不適切",
    ],
    trapPoint: "現場応用に落とし込む。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["モーメントアーム", "ヒンジ"],
    tags: ["biomechanics", "field"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-7-2-1",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question: "バーベルスクワットでバーの位置(力線)が最も安全な位置はどれか。",
    choices: [
      "前足部より前(つま先側)",
      "中足部の真上付近",
      "踵より後ろ(かかと後ろ側)",
      "膝の真上",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーは足の真ん中の真上に来ると、体が前後に倒れにくくて安全。",
    explanationTrainer:
      "外的負荷の重力線が支持基底面中央(中足部上付近)を通ると、関節モーメントが分散され安全。前後にずれると代償(腰反り・前傾過大)を生む。",
    explanationExam:
      "力線の概念を理解しているか問う。",
    whyOtherChoicesAreWrong: [
      "前すぎ=膝負担増",
      "(正解)",
      "後ろすぎ=後方転倒",
      "膝の上は関節位置で力線ではない",
    ],
    trapPoint: "力線=重力方向。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["力線", "支持基底面"],
    tags: ["biomechanics", "form"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-7-2-2",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question: "ルーマニアンデッドリフトでバーが脚から離れて前に出てしまう場合のフォーム上の問題として最も適切なものはどれか。",
    choices: [
      "腰部モーメントが減り安全になる",
      "腰部モーメントが増し、脊柱起立筋負担と腰部リスクが増える",
      "ハムストリングスのストレッチが完全に消失する",
      "問題はない",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーが体から離れると、腰にかかる『梃子の力』が大きくなって、腰を痛めやすい。",
    explanationTrainer:
      "バーが脚から離れる=モーメントアーム延長で腰部関節モーメント増大。脊柱起立筋に過負荷、腰椎屈曲代償リスク増。修正キュー: 『バーを脚に沿わせる』『お尻を後ろに引く』。",
    explanationExam:
      "力線・モーメントの応用。",
    whyOtherChoicesAreWrong: [
      "逆",
      "(正解)",
      "完全消失は誤",
      "問題あり",
    ],
    trapPoint: "力線と関節の距離。",
    relatedMuscles: ["脊柱起立筋"],
    relatedExercises: ["ルーマニアンデッドリフト"],
    relatedTerms: ["力線", "モーメントアーム"],
    tags: ["biomechanics", "form"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-9-1-1",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question: "高強度パフォーマンス直前の長時間(60秒以上)静的ストレッチについて、最も適切な評価はどれか。",
    choices: [
      "常にパフォーマンスを向上させる",
      "瞬発的パワー出力を一時的に低下させる報告があり、直前の長時間実施は推奨されにくい",
      "怪我を必ず防ぐ",
      "禁忌である",
    ],
    correctIndex: 1,
    explanationElementary:
      "じっと長く伸ばすストレッチは、運動の直前にやるとちょっと力が出にくくなることがある。だから運動前は動かしながら伸ばすやり方の方が良い。",
    explanationTrainer:
      "長時間静的ストレッチ(>60秒/部位)は瞬発的パワー出力の一時的低下が報告される。運動前ウォームアップでは動的ストレッチを中心に、静的ストレッチは独立セッションまたは運動後が一般的推奨。",
    explanationExam:
      "断定的肯定/禁忌系は不正解。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)文献的傾向を含む説明",
      "断定不可",
      "禁忌ではない",
    ],
    trapPoint: "極端な選択肢を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["静的ストレッチ"],
    tags: ["flexibility"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-9-1-2",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question: "運動セッションの直前に最も適したストレッチの種類はどれか。",
    choices: [
      "長時間の静的ストレッチ",
      "動的ストレッチ(動きながら可動を出す)",
      "PNFを限界まで強く実施",
      "ストレッチは不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "運動前は『動かしながら』のストレッチが良い。じっと止まる系は運動の後に。",
    explanationTrainer:
      "運動直前は動的ストレッチ(動的可動域運動)が体温・神経筋準備の両面で適している。",
    explanationExam:
      "タイミングと種類のマッチング。",
    whyOtherChoicesAreWrong: [
      "パワー一時低下",
      "(正解)",
      "強引なPNFはリスク",
      "完全省略は不適",
    ],
    trapPoint: "運動前/運動後の使い分け。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["動的ストレッチ"],
    tags: ["flexibility", "warmup"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-9-1-3",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question: "PNFストレッチの基本パターンとして最も近いものはどれか。",
    choices: [
      "ただ強く引っ張るだけ",
      "対象筋の収縮→弛緩→さらに伸長のサイクル",
      "対象筋を冷やしてから伸ばす",
      "ジャンプして反動で伸ばす",
    ],
    correctIndex: 1,
    explanationElementary:
      "PNFは『力を入れる→ふっと抜く→もう少し伸ばす』のリズム。",
    explanationTrainer:
      "PNF(固有受容性神経筋促通)の代表的パターンの1つは、対象筋を一定時間収縮→弛緩→さらに伸長する手順。神経学的抑制を利用して大きな可動向上を狙う。",
    explanationExam:
      "PNFの基本サイクル。",
    whyOtherChoicesAreWrong: [
      "雑な強引",
      "(正解)",
      "本質ではない",
      "バリスティック寄り(別概念)",
    ],
    trapPoint: "PNFと反動ストレッチの混同。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["PNF"],
    tags: ["flexibility"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-9-2-1",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "program_design",
    question: "一般的なウォームアップの構成として最も適切な順序はどれか。",
    choices: [
      "本セット → 動的ストレッチ → 軽い有酸素",
      "軽い有酸素 → 動的ストレッチ → 種目特異的ランプセット → 本セット",
      "静的ストレッチを20分 → 本セット",
      "ウォームアップ省略 → 本セット",
    ],
    correctIndex: 1,
    explanationElementary:
      "①軽い有酸素 ②動かして伸ばす ③本番に近い軽い練習 ④本番、の順番が基本。",
    explanationTrainer:
      "一般的W-Up=5〜10分有酸素+動的ストレッチで体温・心拍を漸増。特異的W-Up=本セット種目の軽い反復(ランプセット)で神経筋準備。",
    explanationExam:
      "順序問題。本セット直前に静的長時間=NG。",
    whyOtherChoicesAreWrong: [
      "順序逆",
      "(正解)",
      "パワー低下リスク",
      "怪我リスク",
    ],
    trapPoint: "順序を入れ替えた選択肢に注意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ランプセット"],
    tags: ["warmup"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-9-2-2",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "program_design",
    question: "クールダウンの主な目的として最も適切でないものはどれか。",
    choices: [
      "心拍数の漸減",
      "全身の柔軟性維持・改善",
      "セッションの最大筋力を即座に向上させる",
      "副交感優位への移行を促す",
    ],
    correctIndex: 2,
    explanationElementary:
      "クールダウンは『落ち着かせる時間』。その場で最大の力を強くするためではない。",
    explanationTrainer:
      "クールダウンは心拍漸減・血流再分配・柔軟性維持・心理的整理が目的。即時的な最大筋力向上は意図ではない。",
    explanationExam:
      "『最も適切でないもの』を選ぶ。負の論理に注意。",
    whyOtherChoicesAreWrong: [
      "目的",
      "目的",
      "(正解)目的ではない",
      "目的",
    ],
    trapPoint: "クールダウンの目的を取り違えない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クールダウン"],
    tags: ["warmup"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-13-3-1",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "term",
    question: "SMART目標の構成要素として最も適切な組み合わせはどれか。",
    choices: [
      "Specific / Measurable / Achievable / Relevant / Time-bound",
      "Strong / Massive / Aggressive / Random / Tough",
      "Soft / Mild / Average / Restful / Tiny",
      "Special / Multi / Active / Real / Tough",
    ],
    correctIndex: 0,
    explanationElementary:
      "SMARTは『具体・測れる・達成可能・本人に意味・期限』の頭文字。",
    explanationTrainer:
      "S=Specific, M=Measurable, A=Achievable, R=Relevant, T=Time-bound。曖昧な目標は継続阻害要因。",
    explanationExam:
      "頭文字の取り違えに注意。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "誤情報",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "頭文字。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART"],
    tags: ["assessment", "goal"],
    difficulty: 1,
    importance: "A",
  },
  {
    id: "q-13-3-2",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "client_response",
    question:
      "『漠然と痩せたい』というクライアントの希望をSMART化する例として最も適切なのはどれか。",
    choices: [
      "『きれいになろう』と意気込みを伝える",
      "『3ヶ月で体重-3kg・体脂肪率-3%、週3回トレーニング、毎週末写真記録』のような目標に整理する",
      "『芸能人の〇〇さんと同じ体型』にする",
      "『可能な限り頑張る』",
    ],
    correctIndex: 1,
    explanationElementary:
      "『3ヶ月で-3kg』『週3回』『毎週写真』のように、いつ・どれだけ・どうやって、を一緒に決める。",
    explanationTrainer:
      "数値・期間・行動・記録方法を含めることで進捗判定可能。他者比較目標は本人にとってのRelevanceとAchievabilityを損ねやすい。",
    explanationExam:
      "他者比較・抽象は不正解側。",
    whyOtherChoicesAreWrong: [
      "意気込みのみ",
      "(正解)",
      "他者比較",
      "抽象的",
    ],
    trapPoint: "SMARTの要素を具体例で適用。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART"],
    tags: ["assessment", "goal", "communication"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-13-3-3",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "client_response",
    question:
      "初回面談で確認すべき項目として最も適切でないものはどれか。",
    choices: [
      "既往歴・服薬・痛みの有無",
      "睡眠・ストレス・生活習慣",
      "運動歴・モチベーション要因",
      "他のクライアントとの体型比較",
    ],
    correctIndex: 3,
    explanationElementary:
      "他人と比べる質問は、初回でも以降でもしない。",
    explanationTrainer:
      "他者比較は本人の自己効力感を損ね倫理的にも不適。初回面談はリスク確認・目標・生活情報・モチベーションを中心に。",
    explanationExam:
      "倫理・配慮の問題。",
    whyOtherChoicesAreWrong: [
      "必須",
      "必須",
      "必須",
      "(正解)他者比較はNG",
    ],
    trapPoint: "他者比較を含む選択肢は不適切。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["初回面談"],
    tags: ["communication", "ethics"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-13-4-1",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "client_response",
    question:
      "『運動した方がいいのは分かるけど続かない』という発言への、動機づけ面接的に最も適切な対応はどれか。",
    choices: [
      "『気合いが足りない』と叱る",
      "『なぜ続かないのか』を一緒に分解し、できそうな小さな1歩を本人と決める",
      "『他の人はやってますよ』と他者比較で背中を押す",
      "セッションを打ち切る",
    ],
    correctIndex: 1,
    explanationElementary:
      "怒ったり比べたりすると逆効果。一緒に小さな最初の一歩を決める。",
    explanationTrainer:
      "動機づけ面接では両価性を尊重し、抵抗との転がし(Roll with resistance)と変化トーク引き出しを行う。指示・命令・説教は逆効果。",
    explanationExam:
      "命令系・他者比較は不正解。",
    whyOtherChoicesAreWrong: [
      "逆効果",
      "(正解)",
      "逆効果",
      "支援放棄",
    ],
    trapPoint: "対立より対話。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["動機づけ面接", "両価性"],
    tags: ["communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-13-4-2",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "client_response",
    question: "継続率を上げる工夫として最も適切でないものはどれか。",
    choices: [
      "小さな成功体験を積めるよう、初期は達成しやすい目標から",
      "クライアント自身の言葉で次の行動を語らせる",
      "毎回限界まで追い込み、達成感を強要する",
      "セッション後に短い振り返り(うまくいった点)を共有する",
    ],
    correctIndex: 2,
    explanationElementary:
      "毎回ヘトヘトはやめよう。続かない原因になる。",
    explanationTrainer:
      "毎回限界追い込みは継続性を損ね、燃え尽き・離脱を増やす。自己効力感を高める成功体験・本人の言葉での次行動・短い振り返りが継続率に寄与する。",
    explanationExam:
      "『最も適切でないもの』を選ぶ。",
    whyOtherChoicesAreWrong: [
      "適切",
      "適切",
      "(正解)逆効果",
      "適切",
    ],
    trapPoint: "毎回限界追い込み=NG。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["自己効力感"],
    tags: ["communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-14-4-1",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "safety",
    question: "過失(negligence)の4要素として最も適切な組み合わせはどれか。",
    choices: [
      "Duty / Breach / Causation / Damages",
      "Duty / Damage / Choice / Action",
      "Try / Fail / Hurt / Sue",
      "Promise / Effort / Pain / Money",
    ],
    correctIndex: 0,
    explanationElementary:
      "『義務・違反・因果・損害』の4つがそろうと過失になる。",
    explanationTrainer:
      "Duty(注意義務)、Breach(義務違反)、Causation(因果関係)、Damages(損害)の4要素を立証することで過失責任が問われる。",
    explanationExam:
      "頭文字の語順を確認。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "誤情報",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "4要素。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["過失", "Duty", "Breach"],
    tags: ["legal"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-14-4-2",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "safety",
    question: "免責同意書に関する説明として最も適切なものはどれか。",
    choices: [
      "あらゆる過失・故意・重過失を免責できる",
      "通常の過失の一部を免責できる場合があるが、故意・重過失は対象外とされることが多い",
      "署名があれば医療行為も可能になる",
      "署名後はクライアントの権利を一切認めなくてよい",
    ],
    correctIndex: 1,
    explanationElementary:
      "同意書はとても大事だけど、『何でもOK』にはならない。",
    explanationTrainer:
      "免責同意書は適切に作成・運用されれば通常の過失リスクの一部を分担するが、故意・重過失・公序良俗違反には及ばないとされることが多い(国・地域の法制度による)。",
    explanationExam:
      "断定的な『あらゆる免責』は誤。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "医療行為は別領域",
      "権利は残る",
    ],
    trapPoint: "万能視を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["免責同意書"],
    tags: ["legal"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-14-4-3",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "safety",
    question: "インフォームドコンセントに含めるべき要素として最も適切でないものはどれか。",
    choices: [
      "セッションの目的と内容",
      "予想されるリスクと代替案",
      "クライアントの質問機会と撤回権",
      "トレーナー個人のSNSへの自動掲載許可",
    ],
    correctIndex: 3,
    explanationElementary:
      "SNSへの自動掲載許可をくっつけるのは不誠実。別の同意として扱う。",
    explanationTrainer:
      "IC構成要素は目的・内容・予想されるリスク・代替案・質問機会・任意性・撤回権など。SNS掲載は本人にとって不利益となりうるためIC一括ではなく独立した同意で扱う。",
    explanationExam:
      "包括同意の悪用を見抜く。",
    whyOtherChoicesAreWrong: [
      "必要",
      "必要",
      "必要",
      "(正解)別同意",
    ],
    trapPoint: "抱き合わせ同意は不適切。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["インフォームドコンセント"],
    tags: ["legal", "ethics"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-14-5-1",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "client_response",
    question:
      "クライアントの家族から『最近どう?』と問い合わせが入った。守秘の観点から最も適切な対応はどれか。",
    choices: [
      "全てを共有する",
      "本人の同意なく状況を答えず、必要なら本人経由で連絡してもらう旨を伝える",
      "親近感を出すため雑談的に話す",
      "事業所の方針を聞かずに対応",
    ],
    correctIndex: 1,
    explanationElementary:
      "家族でも、本人がいないところで勝手に話さない。",
    explanationTrainer:
      "守秘原則。本人同意なく第三者へ情報共有しない。重大な危害告知など例外的状況を除き、家族経由でも原則本人経由を案内する。",
    explanationExam:
      "親近感より原則。",
    whyOtherChoicesAreWrong: [
      "原則違反",
      "(正解)",
      "原則違反",
      "方針不明確",
    ],
    trapPoint: "親近感に流されない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["守秘", "個人情報"],
    tags: ["ethics", "privacy"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-14-5-2",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "safety",
    question:
      "守秘義務の例外として、最も妥当性が高いものはどれか。",
    choices: [
      "クライアントの体型ネタで盛り上がる雑談",
      "本人が他者への重大な危害を予告し、その実行が現実的に懸念される場合",
      "知人にクライアントの名前を伝える",
      "SNSに無断投稿してフォロワーを増やす",
    ],
    correctIndex: 1,
    explanationElementary:
      "命に関わる『誰かを傷つけるかも』と聞いた時だけは、必要な人に伝えることがある。",
    explanationTrainer:
      "守秘の例外は概ね自己/他者への重大かつ切迫した危害、法令上の通報義務など。雑談やSNS掲載は例外ではない。",
    explanationExam:
      "例外の意味を取り違えない。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "違反",
      "違反",
    ],
    trapPoint: "例外≠便利な抜け道。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["守秘", "危害告知"],
    tags: ["ethics", "privacy"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-11-5-1",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "safety",
    question: "ベンチプレスでのスポッターの基本ポジションとして最も適切なのはどれか。",
    choices: [
      "クライアントの足元",
      "クライアントの頭側、バー軌道に手を添えられる位置",
      "ベンチの真横で背を向ける",
      "別のジムエリアで待機",
    ],
    correctIndex: 1,
    explanationElementary:
      "ベンチプレスは頭の方にいて、バーが落ちてきたらすぐ支えられるように。",
    explanationTrainer:
      "ベンチプレスは頭側ポジションで、軌道に対し両手を添えられる位置取り。事前合意とラックアウト/イン手順の共有を行う。",
    explanationExam:
      "種目別ポジションの基本。",
    whyOtherChoicesAreWrong: [
      "効果薄",
      "(正解)",
      "危険",
      "意味なし",
    ],
    trapPoint: "種目別の位置取り。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["スポッター"],
    tags: ["safety", "spotting"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-11-5-2",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "safety",
    question:
      "セーフティバー(パワーラックのセーフティ)の高さ設定として最も適切なのはどれか。",
    choices: [
      "可動の最深位置より上、挙上失敗時にバーを受け止められる高さ",
      "目線の高さ",
      "床と同じ高さ",
      "肩より高い位置に固定",
    ],
    correctIndex: 0,
    explanationElementary:
      "セーフティバーは『一番深く下ろした時より少しだけ上』に置く。失敗してもバーが落ちないように。",
    explanationTrainer:
      "セーフティは可動最深点よりわずかに上に設定し、挙上失敗時にバーを支持できる高さとする。設定が高すぎると可動を阻害、低すぎると無意味。",
    explanationExam:
      "セーフティ位置はリフトに直結する重要事項。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "意味なし",
      "意味なし",
      "可動阻害",
    ],
    trapPoint: "可動と安全のバランス。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["セーフティバー", "パワーラック"],
    tags: ["safety", "spotting"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-11-5-3",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "safety",
    question:
      "デッドリフト中、クライアントが『腰が痛い』と訴えた。スポッターとして最も適切な対応はどれか。",
    choices: [
      "バーを引き上げて持ち上げを完了させる",
      "直ちに停止を指示し、安全に床へ下ろさせる",
      "気合いで続けるよう促す",
      "重量を増やしてもう1セット",
    ],
    correctIndex: 1,
    explanationElementary:
      "腰が痛いと言ったらすぐ止める。続けない。",
    explanationTrainer:
      "デッドリフトはスポッターによる物理アシストの効果が限定的。痛み訴え時は中止が原則。床に安全に戻し、評価へ移行。",
    explanationExam:
      "中止が原則。",
    whyOtherChoicesAreWrong: [
      "危険",
      "(正解)",
      "危険",
      "危険",
    ],
    trapPoint: "中止判断。",
    relatedMuscles: [],
    relatedExercises: ["デッドリフト"],
    relatedTerms: ["スポッター", "中止基準"],
    tags: ["safety", "spotting"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-11-6-1",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "safety",
    question: "Valsalva法に関する説明として最も適切なものはどれか。",
    choices: [
      "全クライアントに常に推奨される",
      "短時間の急峻な血圧上昇を伴うため、高血圧・心血管リスク者では基本的に回避する",
      "全く血圧に影響しない",
      "リフティングベルトの代わりになる",
    ],
    correctIndex: 1,
    explanationElementary:
      "息を止めて踏ん張ると体幹は硬くなるけど、血圧が急に上がる。高血圧の人にはおすすめしない。",
    explanationTrainer:
      "Valsalvaは声門閉鎖による腹圧上昇で脊柱剛性を高めるが、急峻な血圧変動を伴う。高血圧・心血管・脳血管リスク者では原則回避。一般成人でも最大重量域に限定的使用が多い。",
    explanationExam:
      "対象適応の評価。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "誤情報",
      "別概念",
    ],
    trapPoint: "全員推奨は誤。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Valsalva"],
    tags: ["safety", "breathing"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-11-6-2",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "term",
    question: "リフティングベルトの目的として最も適切なものはどれか。",
    choices: [
      "フォームを補い、技術不足を自動的に修正する",
      "腹圧を高めやすくし、脊柱安定をサポートする補助具",
      "脂肪燃焼を促進する装具",
      "全種目で必須の装備",
    ],
    correctIndex: 1,
    explanationElementary:
      "ベルトはお腹に圧をかけやすくする補助。形を直す道具ではない。全種目に必須でもない。",
    explanationTrainer:
      "リフティングベルトは腹腔内圧の支持を補助し、脊柱安定に寄与しうる。フォームの代替や脂肪燃焼器具ではない。低重量・スタビリティ習得期には基本的に不要。",
    explanationExam:
      "ベルト=魔法、と誤解しない。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "断定不可",
    ],
    trapPoint: "用途を誇張しない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["リフティングベルト", "腹腔内圧"],
    tags: ["safety", "equipment"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-8-1-1",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question: "10秒以内の最大努力で主に動員されるエネルギー供給系はどれか。",
    choices: ["有酸素系", "解糖系", "ATP-PC系", "脂肪酸化系"],
    correctIndex: 2,
    explanationElementary:
      "短い・最大の力=ATP-PC系。電池の予備みたいなもの。",
    explanationTrainer:
      "10秒以内の最大強度では主にATP-PC系(クレアチンリン酸系)が動員される。スプリント・短時間最大挙上などが該当。",
    explanationExam:
      "時間と系の対応が頻出。10秒/2分/長時間で分類。",
    whyOtherChoicesAreWrong: [
      "有酸素系は2分以降の中低強度で主体",
      "解糖系は10秒〜2分の高強度で主体",
      "(正解)10秒以内の最大強度",
      "脂肪酸化は有酸素系の一部、低強度長時間",
    ],
    trapPoint: "強度と時間で主体が遷移する。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ATP-PC系"],
    tags: ["physiology", "energy_systems"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-8-1-2",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question: "乳酸に関する説明として最も適切なものはどれか。",
    choices: [
      "乳酸は単なる疲労物質である",
      "乳酸は再利用可能なエネルギー基質でもある",
      "乳酸は遅発性筋肉痛の主原因である",
      "乳酸は安静時には体内に存在しない",
    ],
    correctIndex: 1,
    explanationElementary:
      "乳酸は『悪者』のイメージがあるけど、エネルギーとして再利用される物質でもあるよ。",
    explanationTrainer:
      "乳酸は主に解糖系の代謝産物で、肝臓や他の組織で糖新生やエネルギー基質として再利用される。『単なる疲労物質』は古い理解。",
    explanationExam:
      "頻出ひっかけ: 乳酸=疲労物質と単純化させる選択肢を排除。",
    whyOtherChoicesAreWrong: [
      "単純化しすぎ、現在の理解と齟齬",
      "(正解)エネルギー基質として再利用される",
      "遅発性筋肉痛の主因ではない",
      "安静時にも一定量が存在",
    ],
    trapPoint: "古い学説に基づく断定的選択肢に注意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["乳酸", "解糖系"],
    tags: ["physiology", "myth"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-8-2-1",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "term",
    question:
      "30歳・安静時心拍数60bpmのクライアントに、カルボーネン法で60%強度の目標心拍数を設定したい。最も適切なのはどれか。",
    choices: ["約108bpm", "約120bpm", "約138bpm", "約160bpm"],
    correctIndex: 2,
    explanationElementary:
      "HRmax=220-30=190。HRR=190-60=130。60%=78。安静60+78=138。",
    explanationTrainer:
      "目標HR = HRrest + (HRmax − HRrest) × %強度 = 60 + (190 − 60) × 0.6 = 138bpm。",
    explanationExam:
      "計算式は頻出。HRRと%HRmaxの計算の混同に注意。",
    whyOtherChoicesAreWrong: [
      "60%×HRmaxの計算で別概念",
      "計算誤り",
      "(正解)カルボーネン法で138bpm",
      "高すぎ",
    ],
    trapPoint: "%HRRと%HRmaxの取り違え。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["HRmax", "HRR", "カルボーネン法"],
    tags: ["physiology", "calculation"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-8-2-2",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "term",
    question: "推定HRmax「220−年齢」式の評価として最も適切なものはどれか。",
    choices: [
      "全ての個人で正確な値を返す",
      "簡易な目安であり、個人差で±10拍以上の誤差が生じうる",
      "実測値より常に低く出る",
      "本式の使用は禁忌である",
    ],
    correctIndex: 1,
    explanationElementary:
      "220-年齢はだいたいの目安。人によって10拍以上ずれることもある。",
    explanationTrainer:
      "220−年齢式は簡便だが個人差・性別・体力レベルで誤差。RPE併用、実測やフィールドテストで補正するのが望ましい。",
    explanationExam:
      "『正確』『常に』など断定語を疑う。",
    whyOtherChoicesAreWrong: [
      "断定不可、誤差あり",
      "(正解)簡易式の限界を含めた説明",
      "断定不可",
      "禁忌ではなく目安として使われる",
    ],
    trapPoint: "簡易式の限界。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["HRmax"],
    tags: ["physiology"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-8-2-3",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "client_response",
    question:
      "心拍計を持たないクライアントに有酸素運動の強度を伝える最も実用的な方法はどれか。",
    choices: [
      "脈拍を毎秒数える",
      "RPE(主観的運動強度)や会話テストを併用して中強度を体感で把握する",
      "強度の説明を省く",
      "毎セッションHRmaxまで追い込む",
    ],
    correctIndex: 1,
    explanationElementary:
      "心拍計がなくても『きつさ』や『話せるかどうか』で強さを伝えられる。",
    explanationTrainer:
      "RPE(Borgスケール)や会話テスト(中強度=会話は可、歌は困難)は機器なしで有用な指標。",
    explanationExam:
      "現場応用の問題。",
    whyOtherChoicesAreWrong: [
      "実用性に欠ける",
      "(正解)RPE・会話テストの併用",
      "指導放棄",
      "危険",
    ],
    trapPoint: "現場で使えるか。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RPE", "会話テスト"],
    tags: ["physiology", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-13-1-1",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "term",
    question: "BMIの説明として最も適切なものはどれか。",
    choices: [
      "BMIは体脂肪率を直接示す",
      "BMI=体重(kg)÷身長(m)²で、筋量と脂肪量を区別しない集団スクリーニング指標",
      "BMIは筋量を正確に推定できる",
      "BMIが正常範囲なら全員健康と判定できる",
    ],
    correctIndex: 1,
    explanationElementary:
      "BMIは体重÷身長×身長で出す簡単な指標。筋肉と脂肪は区別できない。",
    explanationTrainer:
      "BMIは身長と体重から算出する集団指標。個人の体組成評価には限界があり、筋量の多いアスリートでは過大評価しやすい。",
    explanationExam:
      "断定的『正確』『全員』は誤情報の合図。",
    whyOtherChoicesAreWrong: [
      "体脂肪率を直接は示さない",
      "(正解)集団スクリーニング指標の説明",
      "筋量推定はできない",
      "個別評価が必要",
    ],
    trapPoint: "BMIの限界。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["BMI"],
    tags: ["assessment"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-13-1-2",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "term",
    question: "BIA(生体電気インピーダンス法)の特徴として最も適切なものはどれか。",
    choices: [
      "結果は水分状態の影響を受けにくい",
      "簡便だが水分・食事・運動・周期等の条件で値が揺れやすい",
      "皮脂厚キャリパーより常に精度が高い",
      "使用は禁忌である",
    ],
    correctIndex: 1,
    explanationElementary:
      "BIAは家庭で測れる便利な機械。でも水分や条件で数字が変わりやすい。",
    explanationTrainer:
      "BIAは電気抵抗から体組成を推定するため、水分・食事・運動・周期等の影響を受ける。同条件での経時測定が望ましい。",
    explanationExam:
      "『常に』『絶対精度』は不正解側。",
    whyOtherChoicesAreWrong: [
      "影響を受ける",
      "(正解)条件依存性を含む説明",
      "断定不可",
      "禁忌ではない",
    ],
    trapPoint: "条件依存性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["BIA", "体脂肪率"],
    tags: ["assessment"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-13-2-1",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "safety",
    question:
      "運動経験のない60歳の女性が初回来店した際の体力評価として、最も適切な進め方はどれか。",
    choices: [
      "初回から1RM測定を全種目で行う",
      "PAR-Q等でリスク確認後、サブマックスの心肺・筋力・柔軟性テストから開始する",
      "テストを省略してすぐ高強度を開始する",
      "体力評価は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "初心者にいきなり最大努力テストはダメ。安全に・やさしく始める。",
    explanationTrainer:
      "PAR-Q等のスクリーニング後、サブマックス(最大下)で心肺・筋力・柔軟性を段階的に評価し、結果に応じてプログラム設計。",
    explanationExam:
      "初心者×最大努力テストは不正解の代表例。",
    whyOtherChoicesAreWrong: [
      "リスク過大",
      "(正解)サブマックスからの段階評価",
      "リスク過大",
      "評価省略は不可",
    ],
    trapPoint: "個別性と安全。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["PAR-Q", "サブマックステスト"],
    tags: ["assessment", "safety"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-13-2-2",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "program_design",
    question: "プログラムの再評価のタイミングとして一般的に推奨される範囲はどれか。",
    choices: [
      "1日ごとに評価",
      "概ね4〜12週ごとに再評価し、必要に応じてプログラムを調整する",
      "1回のテストで以後は不要",
      "数年に1度で十分",
    ],
    correctIndex: 1,
    explanationElementary:
      "1ヶ月〜3ヶ月くらいごとに、もう一度測ってプログラムを見直す。",
    explanationTrainer:
      "再評価間隔は目的・対象により異なるが、概ね4〜12週でフィットネステスト・体組成・主観評価を含む再評価を行うのが現場的に一般的。",
    explanationExam:
      "極端な選択肢は不正解。",
    whyOtherChoicesAreWrong: [
      "頻繁すぎる",
      "(正解)4〜12週の妥当な範囲",
      "進捗管理不能",
      "間隔が空きすぎ",
    ],
    trapPoint: "目的に応じた再評価。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["再評価"],
    tags: ["assessment", "program_design"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-14-3-1",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "safety",
    question: "高血圧クライアントへの運動指導で、最も避けるべきはどれか。",
    choices: [
      "中強度の有酸素運動",
      "可動範囲内のレジスタンス運動",
      "息を止めて重量を挙上するバルサルバ法を多用する",
      "ウォームアップとクールダウンを丁寧に行う",
    ],
    correctIndex: 2,
    explanationElementary:
      "息を止めて頑張ると血圧が急に上がる。高血圧の方には危ない。",
    explanationTrainer:
      "バルサルバ法は短時間の急峻な血圧上昇を伴うため、高血圧者では基本回避。中強度有酸素・中強度レジスタンス・呼吸を継続する指導が原則。",
    explanationExam:
      "息止め=NGの選択肢を選ぶ。",
    whyOtherChoicesAreWrong: [
      "推奨",
      "推奨",
      "(正解)バルサルバ多用は回避",
      "推奨",
    ],
    trapPoint: "息止めの危険性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["バルサルバ法"],
    tags: ["safety", "special_population"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-14-3-2",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "safety",
    question: "高齢者の初回プログラムとして最も適切なのはどれか。",
    choices: [
      "初回からプライオメトリックを多用",
      "バランス・低強度レジスタンス・ROM維持を中心に、段階的に漸進する",
      "1RM測定で限界を見極める",
      "高強度有酸素で発汗を最優先",
    ],
    correctIndex: 1,
    explanationElementary:
      "ご高齢の方には『転ばない・無理しない』。バランスや軽い筋トレから始める。",
    explanationTrainer:
      "高齢者は転倒予防・骨密度・ROM維持が核。低〜中強度レジスタンス、バランス課題、可動性運動を段階的に組み、回復を十分に。",
    explanationExam:
      "極端な選択肢を避ける。",
    whyOtherChoicesAreWrong: [
      "過負荷",
      "(正解)バランス+段階的漸進",
      "リスク過大",
      "リスク過大",
    ],
    trapPoint: "個別性と漸進性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["高齢者運動"],
    tags: ["safety", "special_population"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-14-3-3",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "妊娠中期の健康な経過のクライアントから運動指導を希望された。最も適切な対応はどれか。",
    choices: [
      "通常メニューで開始",
      "妊娠中の運動を一律禁止と断言",
      "主治医のクリアランスを確認し、仰臥位長時間・転倒・高体温・脱水を避け、ガイドラインに沿って実施",
      "サウナ運動で発汗を促す",
    ],
    correctIndex: 2,
    explanationElementary:
      "妊娠中はお医者さんに『運動していい?』を確認してから、優しいメニューで。",
    explanationTrainer:
      "妊娠期は主治医のクリアランスが前提。中期以降の仰臥位長時間は避け、転倒・高体温・脱水のリスク管理を徹底。各ガイドライン(国・学会)に沿って個別設計。",
    explanationExam:
      "断言系・無視系は不正解。",
    whyOtherChoicesAreWrong: [
      "リスク無視",
      "断言不可",
      "(正解)個別評価と医療連携",
      "高体温で危険",
    ],
    trapPoint: "個別評価と医療連携。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["妊娠期運動", "メディカルクリアランス"],
    tags: ["safety", "special_population", "female_bodymake"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-693",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "クライアントが『ハック式スクワットマシンと自重スクワットの違いは?』と質問。最も適切な回答はどれか。",
    choices: [
      "両者完全同一",
      "ハック式は軌道固定で対象筋特化(大腿四頭筋寄り)・安全性が高い反面、安定性要求が低い。自重/フリーは多面的な神経筋制御を要し転用性が高い",
      "ハック式が常に優",
      "自重は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "ハック式は機械が支えてくれて安全。自重は体全体を使うけど難しい。",
    explanationTrainer:
      "ハック式(machine)は軌道固定で特定筋に集中・安全性高。自重/フリーは多関節制御を要し転用性高。目的別使い分け。",
    explanationExam:
      "種目特性比較。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "断定不可",
      "誤情報",
    ],
    trapPoint: "種目選択。",
    relatedMuscles: ["大腿四頭筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["ハックスクワット"],
    tags: ["form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-694",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "case_study",
    question:
      "クライアントが『高タンパク食を続けると尿の色が濃くなる』と相談。最も適切な対応はどれか。",
    choices: [
      "気にせず続行",
      "尿色は水分状態の指標。タンパク質摂取量自体より水分摂取の不足が原因のことが多い。十分な水分補給を促し、改善なければ医療相談",
      "タンパク質を全カット",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "尿の色が濃いのは水分が足りないサインが多い。タンパク質より水を増やす。",
    explanationTrainer:
      "尿濃縮は水分不足主因。タンパク質量より水分摂取再評価。継続なら医療相談。",
    explanationExam:
      "症状の解釈。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "極端",
      "支援放棄",
    ],
    trapPoint: "原因の正確性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["尿色", "水分"],
    tags: ["nutrition", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-695",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "クライアントが『1ヶ月の停滞期(プラトー)に入った』と相談。最も妥当な打破戦略はどれか。",
    choices: [
      "毎日連日強度を上げる",
      "デロード週で疲労を抜く+次サイクルで変数(種目・強度・回数・セット数のいずれか1〜2)を変える+栄養・睡眠の見直し",
      "セッション中止",
      "目標放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "停滞は『休む週』+『メニュー変更』+『生活見直し』の組合せで打破。",
    explanationTrainer:
      "プラトー打破はデロード+変数変動+栄養睡眠見直しの組合せ。連日強度上昇はオーバートレリスク。",
    explanationExam:
      "停滞対策。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "支援放棄",
      "支援放棄",
    ],
    trapPoint: "打破戦略。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プラトー", "デロード"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-696",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "case_study",
    question:
      "クライアントが『他の女性クライアントと比べて自分はダメだ』と落ち込んでいる。最も適切な対応はどれか。",
    choices: [
      "他者を批判して持ち上げ",
      "他クライアントの個別情報は守秘で共有できないこと、本人の経時改善が評価軸であること、自分を否定する思考傾向は心理職紹介ルートを案内できることを共有",
      "比較を促す",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "他人と比べて自分を否定する時は、自分の変化に焦点を戻す。深刻なら心理職へ。",
    explanationTrainer:
      "他者比較自己否定は守秘+経時自己改善焦点+必要時心理職紹介で対応。",
    explanationExam:
      "心理的サポート。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "悪化",
      "支援放棄",
    ],
    trapPoint: "自己比較。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["自己否定"],
    tags: ["communication", "female_bodymake"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-697",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが『指導内容がSNSで他の人に流出した』と苦情。最も適切な対応はどれか。",
    choices: [
      "誤魔化す",
      "事実確認+原因調査(クライアント自身の共有か事業所側の漏洩か)+事業所への報告+本人の権利案内+再発防止策の提示。事業所SOPに従って公正に",
      "本人を非難",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "情報漏洩は事実確認+原因調査+会社報告+本人の権利案内が必要。",
    explanationTrainer:
      "情報インシデント対応は事実確認+原因調査+報告+権利案内+再発防止のSOPフロー。",
    explanationExam:
      "情報インシデント対応。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "公正対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["情報インシデント"],
    tags: ["legal", "privacy"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-698",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "クライアントがベンチプレス挑戦の最中『ラックに戻すのを失敗してバーが胸に乗ったまま動けない』状況になった。最も適切なスポッターの行動はどれか。",
    choices: [
      "離れて様子見",
      "両手で素早くバーを支え持ち、声をかけながらクライアントと協調してラックへ戻す。胸への過度な圧迫を最小限に",
      "片手だけで持ち上げる",
      "重量を増やす",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーが胸に乗ったら、両手でしっかり支えて声をかけてラックに戻す。",
    explanationTrainer:
      "ベンチでの胸上停止は両手支持+声合わせ+ラックリターンが安全。胸部圧迫を最小化。",
    explanationExam:
      "緊急救助。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "両手支持。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["スポッター救助"],
    tags: ["safety", "spotting"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-699",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "再評価でクライアントの『パフォーマンスは向上したが体組成は不変』だった場合の最も適切な対応はどれか。",
    choices: [
      "失敗と判断",
      "パフォーマンス向上を成果として認めた上で、体組成変化要因(食事・カロリー収支・睡眠等)を聴取し、栄養面の見直しを提案。レジスタンスは継続維持",
      "プログラム全廃",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "パフォーマンスは伸びたけど体組成は変わらない時は、食事を見直す。",
    explanationTrainer:
      "パフォーマンス向上×体組成不変は栄養面が制限因子。食事・収支・睡眠の聴取と介入。",
    explanationExam:
      "成果評価。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "極端",
      "倫理問題",
    ],
    trapPoint: "多面評価。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["パフォーマンス", "体組成"],
    tags: ["assessment", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-700",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『友達から運動を勧められて始めたが、自分の意思ではない気がする』と打ち明けた。最も適切な対応はどれか。",
    choices: [
      "強引に続行",
      "本人にとっての運動の意味を一緒に探索し、内発的動機(健康・気分・成長感)を発掘。動機が育たない場合は無理に続けず本人の選択を尊重",
      "セッション中止",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "外から押されて始めた時は、自分にとっての意味を一緒に見つける。",
    explanationTrainer:
      "外発動機開始は内発動機への翻訳を支援。健康・気分・成長感の発掘で内在化。育たない場合は本人選択尊重。",
    explanationExam:
      "動機の質。",
    whyOtherChoicesAreWrong: [
      "強要",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "内発化。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["内発的動機"],
    tags: ["communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-701",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "本番試験で『マークシート(または解答用紙)の塗り間違い』を発見した場合の最も適切な対応はどれか。",
    choices: [
      "気にせず提出",
      "速やかに修正(消しゴムで丁寧に消す+正しい場所を塗る)+終了直前に再点検。塗り間違いは0点の原因となるため最重要対策",
      "答案を破棄",
      "退出",
    ],
    correctIndex: 1,
    explanationElementary:
      "マークの塗り間違いを見つけたらすぐ修正。最後にもう一度点検。",
    explanationTrainer:
      "マーク誤記は無得点の原因。発見即修正+終了直前再点検が標準対策。",
    explanationExam:
      "マーク管理。",
    whyOtherChoicesAreWrong: [
      "失点",
      "(正解)",
      "破壊的",
      "失格",
    ],
    trapPoint: "マーク管理。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["マークシート"],
    tags: ["meta"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-mix-702",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "可動域(ROM)を制限する要因として最も適切でないのはどれか。",
    choices: [
      "関節構造(骨形態)",
      "筋・腱・靭帯の伸張性",
      "関節包・周囲組織",
      "皮膚の色",
    ],
    correctIndex: 3,
    explanationElementary:
      "可動範囲は『骨の形・筋肉・腱・靭帯・関節包』で決まる。皮膚の色は関係ない。",
    explanationTrainer:
      "ROM制限因子は関節構造・軟部組織伸張性・関節包等。皮膚色は無関係。",
    explanationExam:
      "ROM要因。",
    whyOtherChoicesAreWrong: [
      "要因",
      "要因",
      "要因",
      "(正解)無関係",
    ],
    trapPoint: "要因の区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ROM要因"],
    tags: ["flexibility"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-683",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "case_study",
    question:
      "ラットプルダウンを行う際、シートとパッドの調整で最も重要な点はどれか。",
    choices: [
      "シート高は無関係",
      "膝当てパッドが太ももをしっかり押さえることで体幹の浮き上がりを防ぎ、最大可動範囲を確保できる位置に調整する",
      "シートは最大限上げる",
      "パッドを使わない",
    ],
    correctIndex: 1,
    explanationElementary:
      "ラットプルは膝のパッドが太ももをしっかり押さえる高さに調整する。体が浮かないように。",
    explanationTrainer:
      "膝当てパッドは体幹浮き上がりの防止+可動範囲確保の重要要素。位置調整は安全と効果の両面で必須。",
    explanationExam:
      "セットアップ。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "セットアップ。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["ラットプルダウン"],
    relatedTerms: ["シート調整"],
    tags: ["form"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-684",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "クライアントが『最近食欲がない』と申告。最も適切な対応はどれか。",
    choices: [
      "気にせず続行",
      "原因(ストレス・体調・薬剤・季節要因・運動強度過大等)を聴取し、必要時は医療機関相談を促す。当面はセッション強度を下げて様子を見る",
      "強引に食べさせる",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "食欲不振の原因を聞いて、続けば病院。当面は運動を軽くする。",
    explanationTrainer:
      "食欲低下は多因子(ストレス・体調・薬剤・季節・運動過大)。聴取+医療連携+強度低減で対応。",
    explanationExam:
      "症状対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "多因子。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["食欲不振"],
    tags: ["safety", "nutrition"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-685",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "クライアントが『プログラムの目標を急に変更したい』と希望(例: 筋肥大→ダイエット)。最も適切な対応はどれか。",
    choices: [
      "全否定",
      "本人の意思を尊重しつつ、急変更によるリスク(混乱・適応中断)を共有し、移行期間を設けて段階的に切替するプランを提案",
      "強制継続",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "急に目標を変えると体が混乱する。段階的に切り替える計画を一緒に作る。",
    explanationTrainer:
      "目標急変更はリスク共有+移行期間+段階切替で対応。意思尊重と計画的アプローチの両立。",
    explanationExam:
      "目標移行。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "強制不可",
      "支援放棄",
    ],
    trapPoint: "段階移行。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["目標移行"],
    tags: ["communication", "program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-686",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "貧血傾向のクライアントへの運動指導として最も適切な配慮はどれか。",
    choices: [
      "高強度プライオ多用",
      "主治医のクリアランス前提で、過度な負荷を避け中強度有酸素+レジスタンスを中心に、症状(息切れ・目眩・倦怠感)を観察。栄養面は管理栄養士・医師に紹介",
      "完全運動禁止",
      "症状無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "貧血の方には『中くらいの強さ+症状観察+栄養は専門家へ』が基本。",
    explanationTrainer:
      "貧血対応は医師連携+中強度+症状観察+栄養他職種連携。職域外で処方しない。",
    explanationExam:
      "特殊集団。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "極端",
      "リスク",
    ],
    trapPoint: "医療連携。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["貧血"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-687",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが個人事業主(自営業)のトレーナーに対し『支払いを後にしたい』と申し出た。最も適切な対応はどれか。",
    choices: [
      "全て応じる",
      "事業所方針(個人事業の場合は本人ポリシー)に従い、支払い条件・期日・延滞時の対応を事前に明文化した契約に基づいて判断",
      "強制取立て",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "支払いの後払いは『契約書通り』に判断する。事前に決めておくのが大事。",
    explanationTrainer:
      "個人事業の支払い管理は事前契約+条件明文化+延滞対応で運用。情緒的判断は経営リスク。",
    explanationExam:
      "個人事業契約。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "違反",
      "支援放棄",
    ],
    trapPoint: "契約管理。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["契約管理"],
    tags: ["legal", "operations"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-688",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "クライアントが『スポッターを呼ばずに高重量に挑戦したい』と希望。最も適切な対応はどれか。",
    choices: [
      "希望通り無補助で挑戦",
      "セーフティバー設定の確認+親指ロック+限界手前で止めるルール+次回はスポッター利用提案で安全と本人意思を両立",
      "強制中止",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "1人で挑戦したい時は『安全枠+握り+止めるルール』を共有して、安全に。",
    explanationTrainer:
      "無補助高重量挑戦はセーフティ設定+親指ロック+限界手前ルール+次回スポッター提案でリスク低減。",
    explanationExam:
      "本人意思×安全。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "強制",
      "支援放棄",
    ],
    trapPoint: "リスク低減。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["無補助挑戦"],
    tags: ["safety", "spotting"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-689",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "クライアントが『見た目重視で筋肥大を狙うとデカくなりすぎないか心配』と発言(主に女性)。最も適切な助言はどれか。",
    choices: [
      "デカくなると断言",
      "女性は男性より筋肥大しにくいホルモン環境(テストステロン低い)であり、トレーニング後の体型は『シェイプ』に近く、デカくなる懸念は一般的に過剰評価",
      "筋トレ禁止",
      "強引に高負荷",
    ],
    correctIndex: 1,
    explanationElementary:
      "女性は男性ほど筋肉が大きくなりにくい。心配しなくて大丈夫。",
    explanationTrainer:
      "女性のホルモン環境(テストステロン低)で筋肥大ペースは男性より緩慢。『デカくなる』懸念は一般に過剰。",
    explanationExam:
      "都市伝説の修正。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "支援放棄",
      "リスク",
    ],
    trapPoint: "ホルモン環境。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["筋肥大", "ホルモン"],
    tags: ["female_bodymake", "myth"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-690",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "クライアントが『目標は人前で恥ずかしくない体型』と他者意識中心の目標を提示。最も適切なSMART化アプローチはどれか。",
    choices: [
      "そのままSMART化",
      "他者意識の目標は本人の継続性を損ねやすいことを共有し、健康・機能・自分の体感等の内発指標へ翻訳した目標再設計を提案",
      "目標放棄",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "他人の目を気にする目標は続きにくい。自分のための健康・体感の目標に変える。",
    explanationTrainer:
      "他者意識目標は外発動機でWeak。内発指標(健康・機能・体感)へ翻訳で継続性向上。",
    explanationExam:
      "内発動機。",
    whyOtherChoicesAreWrong: [
      "外発依存",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "動機の質。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["内発的動機"],
    tags: ["goal", "communication", "female_bodymake"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-691",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "本番試験で『自信のある問題から先に解く』戦術の評価として最も適切なのはどれか。",
    choices: [
      "推奨されない",
      "緊張緩和・時間有効活用・確実な得点先取に有効。難問は後回しに時間配分すると総得点最大化に貢献する",
      "順序は無関係",
      "問題順を変えてはいけない",
    ],
    correctIndex: 1,
    explanationElementary:
      "自信のある問題から先に解くと、緊張も解けて時間も無駄にならない。",
    explanationTrainer:
      "易問先解戦術は緊張緩和+時間効率+得点先取で総得点最大化に有効。",
    explanationExam:
      "受験戦術。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "戦術の有効性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["易問先解"],
    tags: ["meta"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-mix-692",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "EPOC(運動後過剰酸素消費)が大きくなりやすい運動として最も適切なのはどれか。",
    choices: [
      "ゆっくり歩行30分",
      "高強度インターバル(HIIT)・高強度レジスタンス。短時間でも代謝亢進が持続する",
      "完全安静",
      "睡眠",
    ],
    correctIndex: 1,
    explanationElementary:
      "EPOCは『運動後も呼吸が荒い時間』。HIITや重い筋トレで大きくなる。",
    explanationTrainer:
      "EPOCは高強度・無酸素的負荷後に顕著。HIITや高強度レジスタンスで時間あたりの総消費を押し上げる側面。",
    explanationExam:
      "EPOC刺激。",
    whyOtherChoicesAreWrong: [
      "低強度",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "強度依存。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["EPOC", "HIIT"],
    tags: ["physiology"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-673",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "ヒップスラスト中にクライアントが『腰だけが反って胸郭が天井方向に上がる』フォーム不良を見せた。最も適切な修正キューはどれか。",
    choices: [
      "更に胸を上げる",
      "肋骨と骨盤を平行に保ち(肋骨を内側に締める)、お尻でベンチを押し上げる意識+腹圧で胸郭の浮きを抑制",
      "頭を反らす",
      "種目永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "胸郭が天井に上がる時は、肋骨を体に向けて締めて、お尻でベンチを押す意識に。",
    explanationTrainer:
      "胸郭浮きは腰椎過伸展代償。肋骨-骨盤平行化+腹圧+お尻主導で抑制。",
    explanationExam:
      "代償修正。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "肋骨締め。",
    relatedMuscles: ["大臀筋", "腹横筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["肋骨締め"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-674",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "case_study",
    question:
      "サイドレイズで『ダンベルを真横ではなく前方30度方向に挙げる』バリエーションの目的として最も適切なのはどれか。",
    choices: [
      "別種目への変更",
      "肩関節の解剖学的『肩甲骨平面(scapular plane)』に沿った挙上で、肩関節への負担を軽減しつつ三角筋中部に効かせる",
      "胸を鍛える",
      "脚を鍛える",
    ],
    correctIndex: 1,
    explanationElementary:
      "ダンベルを少し前に挙げる方が、肩の自然な動きに沿って安全。",
    explanationTrainer:
      "Scapular plane raise: 肩甲骨平面(前方30度前後)に沿った挙上は解剖学的に肩関節負担が少なく中部三角筋に効く。",
    explanationExam:
      "解剖学的平面。",
    whyOtherChoicesAreWrong: [
      "目的外",
      "(正解)",
      "別領域",
      "別領域",
    ],
    trapPoint: "Scapular plane。",
    relatedMuscles: ["三角筋"],
    relatedExercises: ["サイドレイズ"],
    relatedTerms: ["肩甲骨平面"],
    tags: ["biomechanics", "form"],
    difficulty: 4,
    importance: "C",
  },
  {
    id: "q-mix-675",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "case_study",
    question:
      "クライアントが『生理が来たから今日は休みたい』と希望。最も適切な対応はどれか。",
    choices: [
      "強引に実施",
      "本人の意思を尊重して見送り、または軽い内容(歩行・ストレッチ・呼吸)に切替の選択肢を提示。心身の状態を最優先",
      "全休止",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "本人の意思を尊重。休む選択肢、軽くする選択肢、どちらでもOKと伝える。",
    explanationTrainer:
      "生理期の対応は個人差大。本人の意思尊重で休む・軽くする選択肢を提示。",
    explanationExam:
      "個別配慮。",
    whyOtherChoicesAreWrong: [
      "強要",
      "(正解)",
      "極端",
      "倫理問題",
    ],
    trapPoint: "意思尊重。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["生理期"],
    tags: ["female_bodymake", "communication"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-676",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "クライアントが『毎セッション同じ重量でも回数を伸ばせば筋肥大できますか?』と質問。最も適切な回答はどれか。",
    choices: [
      "重量を一切変えてはダメ",
      "総ボリューム(セット×レップ×重量)の漸進があれば筋肥大刺激となる。重量固定でレップ漸進も有効だが、停滞時は重量・セット数の変化も検討",
      "毎日重量を倍に",
      "回数は無関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "重量が同じでも回数を増やせば刺激になる。停滞したら重さやセット数も変えてみる。",
    explanationTrainer:
      "筋肥大は総ボリュームの漸進が主要因。重量固定×レップ漸進も有効。停滞時は変数変化で対応。",
    explanationExam:
      "ボリュームと漸進。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "リスク",
      "誤情報",
    ],
    trapPoint: "総ボリューム。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["総ボリューム", "漸進性"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-677",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "下肢静脈瘤のあるクライアントへの最も適切な対応はどれか。",
    choices: [
      "高強度ジャンプ多用",
      "主治医のクリアランス前提で、長時間立位+大きな腹圧の組合せ(高重量Valsalva下スクワット等)を避け、中強度有酸素+下肢の動き(ふくらはぎポンプ活性)を中心に",
      "完全運動禁止",
      "症状無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "下肢静脈瘤の方は『長く立ったまま+強い息止め』を避けて、軽い有酸素+ふくらはぎを動かす運動を中心に。",
    explanationTrainer:
      "静脈瘤は長時間立位+高腹圧の組合せ回避。下腿筋ポンプ活性+有酸素+医師連携が原則。",
    explanationExam:
      "病態別配慮。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "極端",
      "リスク",
    ],
    trapPoint: "病態理解。",
    relatedMuscles: ["腓腹筋"],
    relatedExercises: [],
    relatedTerms: ["静脈瘤"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "C",
  },
  {
    id: "q-mix-678",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントから『他のクライアントが嫌な思いをしたという話を聞いた』と相談。最も適切な対応はどれか。",
    choices: [
      "事実を全否定",
      "感じ方を受け止め、もし具体的事案があれば事業所の苦情処理プロセスに従って対応する旨を伝える。当該の他クライアントの情報は守秘で共有しない",
      "他クライアントの情報を共有",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "他人の話は守秘で共有できない。具体的な苦情があれば会社の手続きで対応する、と伝える。",
    explanationTrainer:
      "間接的な苦情情報は感情受容+プロセス案内+守秘で対応。他者情報の漏洩は避ける。",
    explanationExam:
      "間接苦情処理。",
    whyOtherChoicesAreWrong: [
      "対話放棄",
      "(正解)",
      "違反",
      "支援放棄",
    ],
    trapPoint: "守秘×苦情。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["苦情処理"],
    tags: ["ethics", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-679",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "クライアントが『スポッターを呼ぶたびに気を遣う』と訴えた。最も適切な対応はどれか。",
    choices: [
      "気にしないように強制",
      "気遣いを認めつつ、スポッターは業務であり気を遣う必要がないことを共有。事前にセット数・補助タイミングを合意して心理的負担を軽減",
      "セッション中止",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "気を遣う気持ちは受け止めて、業務だから大丈夫と伝える。事前に呼ぶタイミングを決めておく。",
    explanationTrainer:
      "気遣いは認める+業務性質説明+事前合意で心理的負担軽減。",
    explanationExam:
      "心理配慮×安全。",
    whyOtherChoicesAreWrong: [
      "強要",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "心理的安全。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["心理的負担"],
    tags: ["communication", "spotting"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-680",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントの『ベンチプレス20kg→25kg』への漸進が進まない。最も適切な原因評価はどれか。",
    choices: [
      "本人を非難",
      "フォーム(肩甲帯安定・呼吸・脚踏み)・睡眠・栄養・回復・心理状態・補助種目不足等の要因を聴取し、優先順位に応じて介入",
      "プログラム全廃",
      "目標放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "重量が伸びない時は『フォーム・睡眠・栄養・回復・気持ち・補助種目』を一緒に確認。",
    explanationTrainer:
      "漸進停滞要因はフォーム・回復・栄養・睡眠・心理・補助の複合。多角的評価+優先順位介入。",
    explanationExam:
      "停滞要因。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "極端",
      "支援放棄",
    ],
    trapPoint: "多因子分析。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["漸進停滞"],
    tags: ["program_design", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-681",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『同じセッションを続けて慣れすぎて緊張感がない』と訴える。最も適切な対応はどれか。",
    choices: [
      "毎日全く違うメニュー",
      "新しい変数(テンポ・グリップ・スタンス・補助種目・新規種目)を計画的に導入して新規性と一貫性のバランスを取る",
      "セッション中止",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "慣れすぎたら『新しい工夫』を計画的に入れる。完全ランダムではなく、新しさと続けやすさのバランス。",
    explanationTrainer:
      "マンネリ化は変動性導入で対応。新規変数+主軸種目維持のバランスが継続性と新規性の両立。",
    explanationExam:
      "新規性×一貫性。",
    whyOtherChoicesAreWrong: [
      "計画性なし",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "変動と維持。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["変動性"],
    tags: ["program_design", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-682",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "試験前夜の睡眠時間として最も妥当な目安はどれか。",
    choices: [
      "1時間",
      "概ね7〜9時間の確保が一般成人の推奨。徹夜は記憶想起・判断力に悪影響",
      "12時間以上",
      "睡眠不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "試験前夜は7〜9時間。徹夜は記憶や判断に悪い。",
    explanationTrainer:
      "成人睡眠推奨は7〜9時間。試験前徹夜は認知機能低下。最低限の睡眠確保が試験戦術の一部。",
    explanationExam:
      "受験コンディション。",
    whyOtherChoicesAreWrong: [
      "不足",
      "(正解)",
      "過剰",
      "誤情報",
    ],
    trapPoint: "睡眠の影響。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["睡眠"],
    tags: ["meta"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-mix-663",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "クライアントが『スクワット中に手首が痛い』と訴える。最も適切な対応はどれか。",
    choices: [
      "気にせず継続",
      "バーの位置・握り方の左右差・手首背屈ROM・肩甲帯位置・グリップ幅を再評価し、必要時は手首ラップ等の補助具を併用、改善なければ医療相談",
      "重量を増やす",
      "スクワット禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "スクワットで手首が痛い時は、バーの位置や握り方、肩の位置を再確認。",
    explanationTrainer:
      "バックスクワット手首痛はバー位置・握り・背屈ROM・肩甲帯・グリップ幅の評価+ラップ等の補助具+持続時医療相談。",
    explanationExam:
      "セットアップ評価。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "上肢評価。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["バー位置"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-664",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "ベンチプレスでバーを胸から離す『リバウンド』(反動)を使う行為のリスクとして最も適切なのはどれか。",
    choices: [
      "リスクなし",
      "胸郭への衝撃と肩関節への急峻負荷で軟骨・腱・靭帯損傷リスクが増加。コントロールされた接地→停止→押し上げが安全",
      "効率が悪い",
      "問題はない",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーを胸でドンと跳ね返す動きは胸と肩を痛める。優しく当てて、止めて、押す。",
    explanationTrainer:
      "リバウンドは胸郭・肩関節への急峻負荷リスク。接地→停止→挙上のコントロール動作が安全。",
    explanationExam:
      "リバウンドリスク。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "本質ではない",
      "誤情報",
    ],
    trapPoint: "コントロール動作。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["リバウンド"],
    tags: ["safety", "form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-665",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question:
      "クライアントが『プロテイン以外でホエイと同等のタンパク質源は何がありますか?』と質問。最も適切な代替例はどれか。",
    choices: [
      "サラダ油",
      "卵・ギリシャヨーグルト・カッテージチーズ・脂質を抑えた鶏胸肉等の食品(=1食20〜30g程度のタンパク質確保が可能)",
      "白米のみ",
      "代替不可",
    ],
    correctIndex: 1,
    explanationElementary:
      "卵・ヨーグルト・チーズ・鶏胸肉なら1食20-30gのタンパク質が摂れる。",
    explanationTrainer:
      "ホエイ代替食品: 卵(1個約6g)・ギリシャヨーグルト(100g約10g)・カッテージチーズ・低脂肪鶏胸肉等で1食目標を達成可能。",
    explanationExam:
      "代替食品。",
    whyOtherChoicesAreWrong: [
      "脂質源",
      "(正解)",
      "炭水化物源",
      "誤情報",
    ],
    trapPoint: "代替食品。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["代替食品"],
    tags: ["nutrition"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-666",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "クライアントが『毎日の運動を習慣化するために最も効果的な戦略は?』と質問。最も適切な助言はどれか。",
    choices: [
      "強い意志のみ",
      "実装意図(IF-THENプラン: もし朝起きたらすぐ着替えてジムに行く等)+環境設計(運動着を前夜に準備等)+小さな成功体験の積み重ね",
      "他人と比較",
      "強制",
    ],
    correctIndex: 1,
    explanationElementary:
      "習慣化のコツは『〜したらすぐ〇〇する』のルール+環境準備+小さな成功体験。",
    explanationTrainer:
      "習慣化はImplementation Intention+環境デザイン+成功体験の3要素。意志力単独は脆弱。",
    explanationExam:
      "習慣化戦略。",
    whyOtherChoicesAreWrong: [
      "脆弱",
      "(正解)",
      "倫理問題",
      "強制不可",
    ],
    trapPoint: "習慣化の科学。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Implementation Intention"],
    tags: ["communication", "program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-667",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "クライアントが『運動中に左肩がガクッと外れる感覚がする』と訴え、過去にも反復している。最も適切な対応はどれか。",
    choices: [
      "強引に継続",
      "反復性肩関節不安定症の可能性。即時中止+整形外科受診を強く促し、医師指示を待ってから運動再開。肩関節への高負荷種目は当面避ける",
      "症状無視",
      "重量を倍に",
    ],
    correctIndex: 1,
    explanationElementary:
      "肩が抜ける感覚が繰り返す時は、整形外科で診てもらってから運動を続ける。",
    explanationTrainer:
      "反復性肩関節不安定症(亜脱臼/脱臼)は整形外科評価が必要。クリアランス前は肩高負荷種目を避ける。",
    explanationExam:
      "症状対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "反復性症状。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["反復性肩関節不安定症"],
    tags: ["safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-668",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが『他のクライアントの利用記録に自分の情報が混ざっていた』と苦情。最も適切な対応はどれか。",
    choices: [
      "誤魔化す",
      "事実関係を確認・誠実な謝罪・原因調査・再発防止策の提示・本人の権利(訂正請求・損害補償等)を案内し、事業所のインシデント報告プロセスに従う",
      "本人を非難",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "情報の混入は誤魔化さず、謝罪+調査+再発防止+本人の権利案内をする。",
    explanationTrainer:
      "情報インシデントは事実確認+謝罪+原因調査+再発防止+権利案内+事業所プロセス遵守。",
    explanationExam:
      "情報インシデント。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "誠実対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["情報インシデント"],
    tags: ["legal", "privacy"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-669",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "スポッターが補助の最中、自身も腰を痛めた。最も適切な事後対応はどれか。",
    choices: [
      "黙って続ける",
      "セッションを安全に終了+症状記録+業務上の負傷として事業所への報告+必要なら医療機関受診。労災手続きも事業所SOPに従って進める",
      "クライアントを非難",
      "個人で隠蔽",
    ],
    correctIndex: 1,
    explanationElementary:
      "スポッターが怪我したら、セッションを安全に終わらせて、会社に報告して、必要なら病院へ。",
    explanationTrainer:
      "スポッターの業務上負傷は安全終了+症状記録+事業所報告+労災手続き+受診検討の標準フロー。",
    explanationExam:
      "労務対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "倫理違反",
      "違反",
    ],
    trapPoint: "労務処理。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["労災"],
    tags: ["safety", "operations"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-670",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "クライアントが『毎日体重計に乗ると気分が落ち込む』と訴える。最も適切な対応はどれか。",
    choices: [
      "毎日強制",
      "頻度を週1〜2回に減らし、体重以外の指標(写真・周径囲・体感・パフォーマンス)を併用。心理的負担を最小化しつつ進捗を可視化",
      "体重計を完全廃止",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "毎日の体重計が辛い時は、週1〜2回に減らして、写真や体感で進捗を見る。",
    explanationTrainer:
      "体重計依存の心理的負担は頻度低減+多元指標で軽減。完全廃止より柔軟運用。",
    explanationExam:
      "心理的安全。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "極端",
      "支援放棄",
    ],
    trapPoint: "心理配慮。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["心理的負担"],
    tags: ["assessment", "communication", "female_bodymake"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-671",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『成功体験がない』と自己効力感の低さを訴える。最も適切な対応はどれか。",
    choices: [
      "過去を蒸し返す",
      "今日のセッション内で『達成可能な小さな課題』を設定して達成感を作る。本人が自分の力で達成したと認識できる場面を意図的に組み込む",
      "本人を非難",
      "目標放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "自信がない時は、今日できる小さな目標を達成して『自分でできた』の体験を積む。",
    explanationTrainer:
      "自己効力感低下は小さな達成体験の積み重ねで回復。本人主導感を設計に組み込む。",
    explanationExam:
      "心理支援。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "小成功の設計。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["自己効力感"],
    tags: ["communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-672",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "本番試験で『どうしても分からない問題に20分かけてしまった』と気づいた。最も適切な行動はどれか。",
    choices: [
      "更に時間をかける",
      "印をつけて次の問題に進み、最後に時間があれば戻る。残り時間と他の問題のために動く",
      "答案を全部捨てる",
      "退出",
    ],
    correctIndex: 1,
    explanationElementary:
      "1問に時間をかけすぎたら、印をつけて次へ。最後に余裕があれば戻る。",
    explanationTrainer:
      "時間配分逸脱時は印+前進+終盤戻りで全体最適化。沈没コストに固執しない。",
    explanationExam:
      "時間管理。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "破壊的",
      "失格",
    ],
    trapPoint: "沈没コスト。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["時間管理"],
    tags: ["meta"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-mix-653",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "case_study",
    question:
      "クライアントが『ラットプルダウンで前腕が先に疲れる』と訴える。最も適切な修正アプローチはどれか。",
    choices: [
      "前腕を更に強く握る",
      "ストラップ使用は補助手段として有効。グリップ幅・握りの強さを再確認し、腕で引かず肘リードで肩甲帯から引く意識を強める",
      "重量を倍に",
      "ラットプル禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "前腕が先に疲れる時は、ストラップを使ったり、腕で引かず肘で引く感覚を作る。",
    explanationTrainer:
      "前腕優先疲労はグリップ過剰と腕主導の代償。ストラップ補助+肘リード+肩甲帯主導で広背筋に乗せる。",
    explanationExam:
      "代償の修正。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "肘リード。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["ラットプルダウン"],
    relatedTerms: ["ストラップ", "肘リード"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-654",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "クライアントが『1ヶ月で-1kg』のペースで進んでいる。最も適切な評価はどれか。",
    choices: [
      "ペースが遅すぎ",
      "BMIや本人の体重次第だが、概ね穏当〜やや緩いペース。継続性と除脂肪体重保持の観点で問題ない可能性が高く、本人の主観・指標(写真・周径囲)と合わせて判断",
      "ペースが速すぎ",
      "失敗と断じる",
    ],
    correctIndex: 1,
    explanationElementary:
      "1ヶ月で-1kgは穏やかなペース。続けやすく、筋肉も残しやすい。",
    explanationTrainer:
      "1ヶ月-1kgは穏当〜緩いペース。BMI・体重で評価は変わるが、継続性と除脂肪体重保持観点で多くは問題なし。複数指標で判断。",
    explanationExam:
      "減量ペース評価。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "断定不可",
      "倫理問題",
    ],
    trapPoint: "ペース評価。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["減量ペース"],
    tags: ["nutrition", "assessment"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-655",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "中級クライアントの筋肥大プログラム週内分割として最も妥当な例はどれか(週4回・各60分)。",
    choices: [
      "毎日全身高強度",
      "上半身(押す)・下半身・上半身(引く)・下半身の4分割で、隣接日の同部位重複を避ける",
      "週4回全身",
      "上半身のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "週4回筋肥大は『上半身プッシュ・下半身・上半身プル・下半身』の4分割が回復しやすい。",
    explanationTrainer:
      "中級者の週4回筋肥大はプッシュ/プル+下半身分割が一般的。同部位48〜72時間の回復間隔確保。",
    explanationExam:
      "分割の論理。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "回復不足",
      "片寄り",
    ],
    trapPoint: "分割の根拠。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スプリット"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-656",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "セッション中、クライアントが『息ができない感じがする』と過呼吸様の発作を起こした。最も適切な対応はどれか。",
    choices: [
      "強制継続",
      "運動中止+落ち着いて呼吸を整えるよう声かけ(ゆっくり吐く意識)+座位等の安楽体位+症状観察。改善しなければ医療相談、意識障害等は救急要請",
      "袋を口に押し当てる(古い対処法)",
      "気にせず続行",
    ],
    correctIndex: 1,
    explanationElementary:
      "息が苦しい時は落ち着いて『ゆっくり吐く』。改善しないなら医療へ。",
    explanationTrainer:
      "過呼吸様症状は中止+安楽体位+ゆっくりとした呼吸誘導+観察+必要時医療相談。紙袋法は現在推奨されない場合あり。",
    explanationExam:
      "急性発作対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "推奨されない",
      "リスク",
    ],
    trapPoint: "現代的対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["過呼吸"],
    tags: ["safety", "emergency"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-657",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "事業所外のセッション(出張トレーニング・パーソナルジム持ちなど)で発生する追加の注意点として最も適切なのはどれか。",
    choices: [
      "通常と同一",
      "事業所責任の所在・保険適用範囲・医療連携体制・緊急対応動線が施設内と異なる場合があり、事前に確認・明文化して同意を得る",
      "対応不要",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "外でのセッションは『責任・保険・緊急時対応』が施設内と違う。事前に確認しておく。",
    explanationTrainer:
      "出張・外部セッションは責任・保険・医療連携・緊急動線の事前確認と明文化が必須。同意取得が前提。",
    explanationExam:
      "外部セッションリスク。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "リスク",
      "支援放棄",
    ],
    trapPoint: "場所別リスク。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["出張トレーニング"],
    tags: ["legal", "operations"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-658",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "高重量スクワットを行う直前に最も適切な呼吸準備はどれか。",
    choices: [
      "呼吸無視",
      "深い吸気で腹腔内圧を高め(脊柱に向かって膨らませる感覚)、必要時の短時間Valsalvaを準備した状態で挙上開始",
      "強い呼気で開始",
      "息を完全に止めて長時間",
    ],
    correctIndex: 1,
    explanationElementary:
      "重い挙上の前は『お腹に向かって深く吸って、腹圧を高めて』から始める。",
    explanationTrainer:
      "高重量挙上前は深吸気+腹腔内圧確保+短時間Valsalva準備が標準。長時間息止めや呼気始動は脊柱安定を損ねる。",
    explanationExam:
      "呼吸準備。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "腹圧損失",
      "リスク",
    ],
    trapPoint: "呼吸タイミング。",
    relatedMuscles: ["腹横筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["腹腔内圧", "Valsalva"],
    tags: ["breathing"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-659",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "新規クライアントが『過去に膝の手術を受けた』と申告。最も適切な評価順序はどれか。",
    choices: [
      "通常メニュー強行",
      "手術部位・時期・術後経過・現在の制限・主治医の運動指示を聴取し、医師クリアランス確認後に低負荷から段階的に評価",
      "膝を完全に避ける",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "膝の手術歴があるなら、お医者さんに『運動していい?』を確認してから、軽い動きで様子を見る。",
    explanationTrainer:
      "術後復帰は手術部位・時期・経過・制限・主治医指示確認+クリアランス取得+低負荷段階評価。",
    explanationExam:
      "術後評価。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "極端",
      "倫理問題",
    ],
    trapPoint: "術後対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["術後復帰"],
    tags: ["safety", "assessment"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-660",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "クライアントが『うちのジムでは目標を達成できないかも』と不安を打ち明けた。最も適切な対応はどれか。",
    choices: [
      "他ジムを推奨",
      "感じ方を受け止めて『なぜそう感じるか』を聴取。プログラム設計・継続支援の現実性を再共有し、必要に応じてアプローチを再調整。本人の意思も尊重",
      "強引にポジティブに",
      "支援放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "不安を聴いて、なぜそう感じるか確認。プログラムを見直すか、本人の選択も尊重する。",
    explanationTrainer:
      "目標達成不安は感情受容+原因聴取+再共有+再調整+本人選択尊重で対応。",
    explanationExam:
      "信頼関係。",
    whyOtherChoicesAreWrong: [
      "支援放棄",
      "(正解)",
      "対話放棄",
      "支援放棄",
    ],
    trapPoint: "信頼維持。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["信頼維持"],
    tags: ["communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-661",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "本番試験で『最初に解いた問題が一番難しく感じる』のはなぜか。",
    choices: [
      "問題が実際に難しい",
      "緊張・初動の認知負荷で難度知覚が上がりやすい現象(コンディションウォームアップ未完了)。設問が易しめのところから順に解いて緊張を緩めるのも一手",
      "出題ミス",
      "気のせい",
    ],
    correctIndex: 1,
    explanationElementary:
      "最初の問題は緊張で難しく感じやすい。簡単な問題から解いて慣れていくのもアリ。",
    explanationTrainer:
      "初動の認知負荷で難度知覚上昇は心理現象。易しめから解いて緊張緩和の戦略も有効。",
    explanationExam:
      "受験心理。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "断定不可",
      "誤情報",
    ],
    trapPoint: "認知負荷。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["認知負荷"],
    tags: ["meta"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-662",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "短期間高強度運動で発生する『酸素借』の説明として最も適切なのはどれか。",
    choices: [
      "酸素を借りる契約",
      "運動初期に酸素消費が需要に追いつかない分の不足量。運動後に呼吸が荒くなって返済される(EPOCの一部)",
      "酸素を売る行為",
      "完全に無関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "運動開始時は酸素が足りない=借りている状態。終わってから息が荒くて返済する。",
    explanationTrainer:
      "酸素借(O2 deficit)は運動開始時の酸素需要と供給の差。運動後EPOCで返済される。",
    explanationExam:
      "酸素借/EPOC。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "用語の意味。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["酸素借", "EPOC"],
    tags: ["physiology"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-643",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "クライアントが『ヒップスラスト中に頭が浮く』フォーム不良を見せた。最も適切な修正キューはどれか。",
    choices: [
      "更に頭を浮かせる",
      "顎を軽く引き頚椎中立位を保ち、視線は自分のお腹方向(自分の太もも上)、肩甲帯はベンチで支える。頭部支持の意識を統一",
      "頭を強く反らせる",
      "種目永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "頭が浮く時は、あごを引いて、目線はお腹の方向に。",
    explanationTrainer:
      "頭部浮きは頚椎中立位失敗のサイン。顎引き+視線統一+肩甲帯支持で再構築。",
    explanationExam:
      "頚椎中立。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "頚椎管理。",
    relatedMuscles: [],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["頚椎中立位"],
    tags: ["form_correction"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-644",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "case_study",
    question:
      "重い物を床から胸の高さまで持ち上げる動作を指導する時、最も腰部に優しい動作戦略はどれか。",
    choices: [
      "膝を伸ばしたまま腰だけで持ち上げる",
      "ヒンジでお尻を後ろに引き、物体を体に密着させて持ち上げ、立ち上がる際は脚と股関節で押し上げる",
      "片手だけで持ち上げる",
      "反動を使う",
    ],
    correctIndex: 1,
    explanationElementary:
      "重い物は『お尻を後ろに引いて・物を体にぴったり・脚とお尻で持ち上げる』。",
    explanationTrainer:
      "腰部負荷低減はヒンジ動作+物体接近(モーメントアーム短縮)+脚と股関節主導が原則。",
    explanationExam:
      "リフティング指導。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "日常動作指導。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ヒンジ", "リフティング"],
    tags: ["biomechanics", "safety"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-645",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "case_study",
    question:
      "クライアントが『SNSで見た糖質完全カットダイエットを試したい』と希望。最も適切な助言はどれか。",
    choices: [
      "推奨",
      "極端な糖質制限はエネルギー不足・パフォーマンス低下・反動の過食・電解質変動リスクがあることを共有し、穏当な総摂取管理を提案",
      "強制的に開始",
      "目標放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "糖質をゼロにするのはリスクが大きい。穏やかな方法を一緒に考える。",
    explanationTrainer:
      "極端な糖質制限はエネルギー・パフォーマンス・反動・電解質変動リスク。総摂取管理で穏当に。",
    explanationExam:
      "極端ダイエットの修正。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "強制不可",
      "支援放棄",
    ],
    trapPoint: "SNS情報の解体。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["糖質制限"],
    tags: ["nutrition", "myth"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-646",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "プログラム設計時の『個別性の原則』を最も実践的に反映している判断はどれか。",
    choices: [
      "全員に同じ強度・種目",
      "クライアントの目標・年齢・既往・経験・好み・スケジュール・回復力に応じて、種目選択・強度・頻度・順序を個別に調整",
      "教科書通り画一",
      "本人の希望のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "個別性は『目標・年齢・既往・経験・好み・時間・回復力』をすべて考えてプログラムを作ること。",
    explanationTrainer:
      "個別性原則は多次元(目標・年齢・既往・経験・好み・スケジュール・回復力)で運用。画一・教科書一辺倒・本人希望のみは不適。",
    explanationExam:
      "原則の運用。",
    whyOtherChoicesAreWrong: [
      "原則違反",
      "(正解)",
      "原則違反",
      "片寄り",
    ],
    trapPoint: "個別性の多次元。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["個別性"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-647",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "クライアントが『花粉症で薬を飲んでいる』と申告。最も適切な対応はどれか。",
    choices: [
      "気にせず続行",
      "服薬内容(抗ヒスタミン薬等)・副作用(眠気・集中力低下)を確認し、転倒リスクが高い種目は注意。重大な制限はなくとも観察を強化",
      "薬を中止させる",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "花粉症の薬で眠くなる人もいる。転びやすい種目に注意して見守る。",
    explanationTrainer:
      "抗ヒスタミン薬等は眠気・集中力低下を伴うことがある。転倒リスク種目に注意+観察強化。職域外で薬剤調整はしない。",
    explanationExam:
      "服薬影響。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "職域外",
      "過剰反応",
    ],
    trapPoint: "服薬の影響評価。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["抗ヒスタミン薬"],
    tags: ["safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-648",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが『契約期間の途中でキャンセルしたい』と希望。最も適切な対応はどれか。",
    choices: [
      "強制継続",
      "事業所のキャンセルポリシー(返金条件・違約金・撤回権等)を共有し、本人の意思を尊重して手続きを進める。クールオフ期間がある場合は案内",
      "本人を非難",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "キャンセルしたい時は、会社のルール(返金・違約金・撤回権)を伝えて手続きする。",
    explanationTrainer:
      "キャンセル希望はポリシー透明性+意思尊重+クールオフ案内で対応。強制継続は法的・倫理的に不適。",
    explanationExam:
      "契約解除。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "意思尊重。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クールオフ"],
    tags: ["legal", "ethics"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-649",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "ベンチプレスでクライアントが『自力で最後の1レップが上がりきらない』と判断した時、スポッターの最も適切な行動はどれか。",
    choices: [
      "完全に持ち上げてあげる",
      "クライアント自身の努力を最大限引き出すため、必要最小限の力でバーを軌道安定方向に補助し、最終的にラックへ戻すまでサポート",
      "離れる",
      "重量を増やす",
    ],
    correctIndex: 1,
    explanationElementary:
      "あと少しの時は、最低限の力で軌道を整えて、ラックに戻すまで助ける。",
    explanationTrainer:
      "スポッターは最小限補助で本人努力を引き出しつつ、軌道安定+ラックリターンで安全担保。",
    explanationExam:
      "補助の質。",
    whyOtherChoicesAreWrong: [
      "過剰補助",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "最小限補助。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["スポッター補助"],
    tags: ["safety", "spotting"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-650",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "BMI 32(肥満)のクライアントが減量希望。最も妥当な初期プログラムはどれか。",
    choices: [
      "高強度プライオメトリック多用",
      "PAR-Q等のリスクスクリーニング後、医師クリアランス必要時取得し、低中強度有酸素(歩行等)+低中強度レジスタンスから段階的に開始",
      "断食併用",
      "運動完全禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "BMIが高いクライアントには、まずお医者さんの確認+軽い有酸素と筋トレから少しずつ。",
    explanationTrainer:
      "肥満初期は心血管・関節リスク考慮で低中強度+漸進が原則。医師クリアランス必要時取得。",
    explanationExam:
      "肥満初期処方。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "危険",
      "極端",
    ],
    trapPoint: "段階導入。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["肥満", "段階導入"],
    tags: ["safety", "special_population"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-651",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『友人にダイエットを馬鹿にされた』と落ち込んでいる。最も適切な対応はどれか。",
    choices: [
      "友人を批判",
      "感情を受け止め、本人の目標と取り組みを肯定。第三者の意見に左右されずに継続することの価値を共有し、深い悩みなら心理職紹介",
      "ダイエットを中止",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "友人の批判で揺れる時は、気持ちを受け止めて、本人の取り組みを肯定する。",
    explanationTrainer:
      "第三者批判は本人の自己効力感を損なう。感情受容+本人取り組み肯定+深刻なら心理職紹介。",
    explanationExam:
      "心理支援。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "第三者影響。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["自己効力感"],
    tags: ["communication", "female_bodymake"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-652",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "試験本番で『問題文を読み飛ばして選択肢から推測する』戦術の評価として最も適切なのはどれか。",
    choices: [
      "高効率の最良戦術",
      "問題文の指示語(『最も適切な』『該当しない』等)を読み飛ばすと、選択肢の方向が反転する場合があり致命的失点リスク。問題文は精読が原則",
      "推測は使うべきでない",
      "選択肢だけ見れば十分",
    ],
    correctIndex: 1,
    explanationElementary:
      "問題文の『該当しない』を見落とすと正解が180度変わる。必ず問題文を読む。",
    explanationTrainer:
      "問題文の修飾語見落としは選択肢方向反転で致命的失点。問題文精読が原則。",
    explanationExam:
      "受験戦術。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "断定不可",
      "誤情報",
    ],
    trapPoint: "問題文の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["受験戦術"],
    tags: ["meta"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-633",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "クライアントが『スクワットで踵にプレート(ヒールリフト)を入れている。続けて大丈夫か?』と相談。最も適切な助言はどれか。",
    choices: [
      "永久にプレート使用",
      "ヒールリフトは足関節背屈ROM制限の暫定対応として有効だが、本質的にはROM改善ドリル(ストレッチ・モビライゼーション)を並走して将来的にリフト無しで実施できる方向を目指す",
      "永久禁止",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "踵プレートは『今困らない』ための一時手段。並行して足首を柔らかくする練習も続ける。",
    explanationTrainer:
      "ヒールリフトは背屈ROM制限の暫定対応。ROM改善介入を並走させ将来的なリフト無し実施を目指す。",
    explanationExam:
      "暫定対応と根本介入。",
    whyOtherChoicesAreWrong: [
      "停滞",
      "(正解)",
      "短絡",
      "支援放棄",
    ],
    trapPoint: "並走戦略。",
    relatedMuscles: ["腓腹筋", "ヒラメ筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["ヒールリフト", "背屈ROM"],
    tags: ["form", "flexibility"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-634",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "プッシュアップで『お尻が突き上がる(逆V字)』フォーム不良の最も適切な修正はどれか。",
    choices: [
      "そのまま継続",
      "腹圧+殿筋活性化で骨盤を中立位に保つ。膝つきへ後退して感覚を再構築、可動範囲を徐々に広げる",
      "更にお尻を上げる",
      "永久中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "お尻が上がりすぎる時は、お腹とお尻に力を入れて、頭からかかとまで一直線にする。",
    explanationTrainer:
      "逆V字代償は腹圧+殿筋活性不足。中立位再構築+膝つき退行+段階拡大で対応。",
    explanationExam:
      "プッシュアップ代償。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "悪化",
      "短絡",
    ],
    trapPoint: "中立位再構築。",
    relatedMuscles: ["腹横筋", "大臀筋"],
    relatedExercises: ["プッシュアップ"],
    relatedTerms: ["逆V字"],
    tags: ["form_correction"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-635",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "クライアントが『甘いものをやめられない』と相談。最も適切な対話的助言はどれか。",
    choices: [
      "完全禁止を強制",
      "嗜好を否定せず、頻度・量・タイミング(運動後等の枠内配置)で総摂取に組み込み、本人の小さな成功体験を積めるルール作りを共有",
      "セッション終了",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "甘いものを全部禁止せず、量・頻度・タイミングをコントロールする。",
    explanationTrainer:
      "嗜好品禁止は反動誘発。量・頻度・タイミングで総摂取に組み込み、小成功体験で継続性向上。",
    explanationExam:
      "現実的助言。",
    whyOtherChoicesAreWrong: [
      "継続阻害",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "現実的対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["嗜好品"],
    tags: ["nutrition", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-636",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "プログラム原則『過負荷』を実践する際、新規初心者で最も注意すべき点はどれか。",
    choices: [
      "毎回限界まで",
      "現状能力をやや超える刺激を与えるが、フォーム崩壊・痛み・過剰疲労を伴わない範囲で漸進。回復との両立を最優先",
      "回復は不要",
      "過負荷=ケガと断じる",
    ],
    correctIndex: 1,
    explanationElementary:
      "過負荷は『ちょっとだけ前よりキツい』が正解。形が崩れたり痛くなったらやりすぎ。",
    explanationTrainer:
      "過負荷原則は適応閾値を超える刺激が必要だが、初心者ではフォーム崩壊・痛み・過剰疲労なしの範囲が前提。回復管理併走。",
    explanationExam:
      "過負荷の運用。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "リスク",
      "誤情報",
    ],
    trapPoint: "過負荷の境界。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["過負荷", "漸進性"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-637",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "case_study",
    question:
      "クライアントから『体型のことで彼氏に何度も言われて落ち込む』と打ち明けられた。最も適切な対応はどれか。",
    choices: [
      "彼氏を批判",
      "感情を受け止め、本人の体型は本人のものであり他者の評価で決まらない旨を共有。深い人間関係相談は心理職紹介。健康指標で目標を再設計",
      "セッション終了",
      "強引にダイエット強化",
    ],
    correctIndex: 1,
    explanationElementary:
      "他人の評価で本人の体型を決めない。気持ちを受け止めて、深い悩みなら専門家へ。",
    explanationTrainer:
      "他者評価依存はBody Image懸念とメンタル影響あり。受容+本人主導の体型観+健康指標+必要時心理職紹介。",
    explanationExam:
      "心理配慮。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "支援放棄",
      "リスク",
    ],
    trapPoint: "本人主導。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Body Image"],
    tags: ["female_bodymake", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-638",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが『私の知らない間に動画が外部の人に共有されていた』と苦情。最も適切な初手対応はどれか。",
    choices: [
      "事業所方針に従わず独断対応",
      "事実関係を本人と確認+事業所への即時報告+原因調査+再発防止策の提示+本人の権利(削除請求・損害補償等)の案内",
      "本人を非難",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "情報漏洩の苦情は『事実確認→会社報告→原因調査→再発防止→本人の権利案内』。",
    explanationTrainer:
      "情報インシデント対応はSOPに沿って事実確認+報告+原因調査+再発防止+権利案内の標準プロセス。",
    explanationExam:
      "情報インシデント。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "対応プロセス。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["情報インシデント"],
    tags: ["legal", "privacy"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-639",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "クライアントが『呼吸の指導は不要、自分の感覚で動かしたい』と希望。最も適切な対応はどれか。",
    choices: [
      "完全自由",
      "本人の感覚を尊重しつつ、危険な呼吸パターン(長時間息止め等)が観察された場合は安全観点で介入することを共有。基本指針は柔軟に対話で調整",
      "強制的指導",
      "セッション拒否",
    ],
    correctIndex: 1,
    explanationElementary:
      "感覚を尊重するけど、危ない呼吸(長く息を止めるなど)が見えたら声をかける、と最初に伝える。",
    explanationTrainer:
      "本人の感覚尊重+危険サイン時の介入合意で自律性と安全の両立。",
    explanationExam:
      "対話×安全。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "強制不可",
      "支援放棄",
    ],
    trapPoint: "対話的合意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["呼吸", "自律性"],
    tags: ["breathing", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-640",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントの再評価で『前回より柔軟性が大きく低下』した。最も妥当な原因評価はどれか。",
    choices: [
      "本人を非難",
      "ストレッチ頻度の低下・睡眠・水分不足・新規の筋トレ過多・測定条件(時間帯・体温)の差等を聴取し、原因別に対応",
      "プログラム全廃",
      "本人を放置",
    ],
    correctIndex: 1,
    explanationElementary:
      "柔軟性が下がった時は『ストレッチをサボった・寝てない・水不足・筋トレ過多・測り方の違い』を確認。",
    explanationTrainer:
      "柔軟性低下要因はストレッチ頻度・睡眠・水分・筋トレ過多・測定条件等。原因別介入。",
    explanationExam:
      "柔軟性低下要因。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "極端",
      "倫理問題",
    ],
    trapPoint: "多因子分析。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["柔軟性低下"],
    tags: ["assessment", "flexibility"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-641",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『家族の介護で時間が取れない』と継続困難。最も適切な対応はどれか。",
    choices: [
      "強制継続",
      "状況を受け止め、自宅で5〜10分の最小プログラム(マット系・自重系)を提案。介護休暇期間は習慣を絶やさないことを優先し、長期再開を見据えた目標再設計",
      "セッション終了",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "介護で時間がない時は、家で5〜10分の最小プログラム。習慣を絶やさないことが第一。",
    explanationTrainer:
      "ライフイベント時は最小プログラムで習慣維持。長期再開を見据えた柔軟な目標再設計。",
    explanationExam:
      "状況依存対応。",
    whyOtherChoicesAreWrong: [
      "強制",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "状況柔軟性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["最小プログラム"],
    tags: ["communication", "goal"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-642",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "本番試験会場での持ち物として最も適切でないのはどれか。",
    choices: [
      "受験票・身分証",
      "筆記用具",
      "腕時計(秒針付き・通信機能なし)",
      "教材・スマートフォン(試験中閲覧目的)",
    ],
    correctIndex: 3,
    explanationElementary:
      "試験中に教材やスマホを見るのは不正行為。持ち込み禁止。",
    explanationTrainer:
      "試験会場では教材・通信機器の閲覧目的持ち込みは不正行為。受験票・身分証・許可された筆記用具・腕時計が一般的。",
    explanationExam:
      "持ち物確認。",
    whyOtherChoicesAreWrong: [
      "必須",
      "必須",
      "許可されることが多い",
      "(正解)不正行為",
    ],
    trapPoint: "受験ルール。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["受験持ち物"],
    tags: ["meta"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-mix-623",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "クライアントが『ヒップスラストで足が滑る』と訴える。最も適切な対応はどれか。",
    choices: [
      "そのまま続行",
      "靴底のグリップ確認(滑りやすい靴は禁忌)+床面の状態確認+足の位置調整+必要時にマット使用で滑り対策",
      "重量を増やす",
      "種目永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "足が滑ったら、靴と床と足の位置を確認。必要ならマットを使う。",
    explanationTrainer:
      "足滑りは靴底グリップ・床面・位置調整・マット使用で対応。安全確保が前提。",
    explanationExam:
      "セットアップ。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "環境調整。",
    relatedMuscles: [],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["セットアップ"],
    tags: ["safety", "form"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-624",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "クライアントが『デッドリフトでバーが膝の前で詰まる』と訴える。最も適切な修正はどれか。",
    choices: [
      "強引に通過",
      "ヒンジ深さ・膝角度・バーの軌道(脚に沿わせる)を再確認し、バーが膝に当たる手前で軽く膝を後ろに引く意識+股関節主導を強化",
      "重量を倍に",
      "デッドリフト永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーが膝に詰まる時は、ヒンジを深く+膝を少し後ろに引く+脚に沿わせる。",
    explanationTrainer:
      "膝前詰まりはヒンジ深さ不足+膝の位置調整不全。股関節主導+軌道修正で改善。",
    explanationExam:
      "デッドリフト軌道。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "軌道調整。",
    relatedMuscles: ["大臀筋", "ハムストリングス"],
    relatedExercises: ["デッドリフト"],
    relatedTerms: ["ヒンジ", "軌道"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-625",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "case_study",
    question:
      "クライアントが『プロテインで便秘になる』と訴える。最も適切な対応はどれか。",
    choices: [
      "更に増量",
      "水分・食物繊維の摂取量を確認し、不足があれば併走で増やす。プロテイン種類(ホエイ→大豆等)の切替も検討。腸の不調が続けば医療相談",
      "プロテイン完全禁止",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "プロテインで便秘なら水と食物繊維を増やす。続けば医師に相談。",
    explanationTrainer:
      "プロテイン関連便秘は水分・食物繊維不足が主因。摂取量見直し+種類切替+持続時は医療相談。",
    explanationExam:
      "副反応対応。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "極端",
      "支援放棄",
    ],
    trapPoint: "並走対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プロテイン", "食物繊維"],
    tags: ["nutrition", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-626",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "クライアントの『プログラム期間(マクロサイクル)』の現実的目安として最も妥当なのはどれか。",
    choices: [
      "1日",
      "数ヶ月〜1年程度の長期目標を設定し、その中にメソサイクル(4〜8週)とマイクロサイクル(週単位)を入れ子で配置",
      "10年",
      "永遠",
    ],
    correctIndex: 1,
    explanationElementary:
      "大きな計画は数ヶ月〜1年。その中に月単位・週単位の計画を組み込む。",
    explanationTrainer:
      "マクロサイクルは数ヶ月〜1年。メソ4〜8週・マイクロ週単位の階層化が現場運用。",
    explanationExam:
      "サイクル階層。",
    whyOtherChoicesAreWrong: [
      "短すぎ",
      "(正解)",
      "長すぎ",
      "現実的でない",
    ],
    trapPoint: "サイクル長。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["マクロサイクル"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-627",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "クライアントが『コロナ後遺症(疲労感・息切れ)が残っている』と申告。最も適切な対応はどれか。",
    choices: [
      "通常メニュー強行",
      "主治医のクリアランス前提で、低強度有酸素・軽いレジスタンスから開始。症状変動を観察し、無理なく漸進。悪化や新規症状時は医療相談",
      "完全運動禁止",
      "症状を無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "感染後の後遺症がある時は、お医者さんの許可を取って、軽い運動から少しずつ。",
    explanationTrainer:
      "Long-COVID/感染後症状は医師クリアランス+低強度開始+症状モニタ+漸進が原則。悪化時は再受診誘導。",
    explanationExam:
      "感染後対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "極端",
      "リスク",
    ],
    trapPoint: "医療連携。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["感染後症状"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-628",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントから『前のジムでひどい目に遭った。今回は信用していない』と最初に言われた場合の最も適切な対応はどれか。",
    choices: [
      "前ジムを批判",
      "感じ方を受け止め、今回どう信頼を築いていくかを本人と話し合う。同意プロセス・連絡手段・撤回権を明示して透明性を担保",
      "強引にポジティブに",
      "セッション拒否",
    ],
    correctIndex: 1,
    explanationElementary:
      "過去のつらい経験を受け止めて、今回どう信頼するかを一緒に決める。",
    explanationTrainer:
      "信頼欠如は過去経験への共感+透明な同意プロセス+撤回権明示で関係構築を支援。",
    explanationExam:
      "信頼構築。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "信頼の構築。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["信頼関係", "透明性"],
    tags: ["communication", "ethics"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-629",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "クライアントから『1人だけだとスポッターを呼ぶのが申し訳ない』と遠慮された場合の最も適切な対応はどれか。",
    choices: [
      "気にせず1人で実施",
      "スポッターは安全のための業務であり遠慮不要であることを伝える。呼びにくい場合は事前合意でセット数・タイミングを決める",
      "強制呼び出し",
      "サポートなし",
    ],
    correctIndex: 1,
    explanationElementary:
      "スポッターは仕事だから遠慮なく呼んでOK。事前に呼ぶタイミングを決めておく。",
    explanationTrainer:
      "スポッター遠慮は対話で解消。業務性質の説明+事前合意で心理的負担軽減+安全担保。",
    explanationExam:
      "対話×安全。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "強制不可",
      "リスク",
    ],
    trapPoint: "対話で解消。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッター"],
    tags: ["safety", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-630",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "BMI 22のクライアントが『体脂肪率を更に下げたい』と希望(競技目的でなく審美目的)。最も適切な対応はどれか。",
    choices: [
      "希望通り過度な減量",
      "BMI標準域での過度な減量はLEA・REDsリスクを高めうることを共有し、健康指標・パフォーマンス・周期等を含む多角的評価で目標を再検討",
      "目標放棄",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "BMIが普通の人がさらに痩せたい時は、健康指標を確認して本当に必要か一緒に考える。",
    explanationTrainer:
      "BMI標準域での過度減量はLEA/REDsリスク。健康指標・パフォーマンス・周期で総合判断し本人と再検討。",
    explanationExam:
      "リスク評価。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "標準域減量のリスク。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["LEA", "REDs"],
    tags: ["safety", "female_bodymake"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-631",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "クライアントが『目標は達成したけど嬉しくない』と打ち明けた。最も適切な対応はどれか。",
    choices: [
      "強引に喜ばせる",
      "感情を受け止め、達成過程の振り返り+本人の価値観の再吟味で意味づけを再構築。深い心理的問題が示唆されれば心理職紹介",
      "セッション中止",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "達成しても嬉しくない時は、なぜそう感じるか一緒に考える。深い悩みなら専門家へ。",
    explanationTrainer:
      "達成感欠如は意味づけ再構築+価値観吟味で対応。深層の心理問題は心理職紹介ルート。",
    explanationExam:
      "対話の深さ。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "意味づけ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["意味づけ"],
    tags: ["communication", "ethics"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-632",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "本番試験で時間が足りなくなった時の最も適切な対処はどれか。",
    choices: [
      "全て空欄で提出",
      "残り時間を確認し、未回答問題に対し消去法+直感で全てマークする(空欄は0点だが、4択なら25%の期待値あり)",
      "途中で帰る",
      "わからない問題は捨てる",
    ],
    correctIndex: 1,
    explanationElementary:
      "時間が足りなくても空欄にしない。消去法と直感でとりあえずマーク。",
    explanationTrainer:
      "時間切れ時は未回答ゼロにする戦術が期待値最大化。消去法+直感で残り全てマーク。",
    explanationExam:
      "時間切れ戦術。",
    whyOtherChoicesAreWrong: [
      "失点",
      "(正解)",
      "失点",
      "失点",
    ],
    trapPoint: "期待値の確保。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["時間切れ戦術"],
    tags: ["meta"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-mix-613",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "クライアントが『スクワット中、最下点で骨盤が片側に傾く』と動画で発見。最も適切な評価視点はどれか。",
    choices: [
      "気にせず継続",
      "股関節屈曲ROMの左右差・足関節背屈の左右差・中臀筋出力左右差を評価し、ユニラテラル種目で個別強化",
      "左右の重量を変える",
      "種目永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "骨盤が片側に傾く時は、左右の柔軟性や筋力の差を見て、片脚種目で整える。",
    explanationTrainer:
      "骨盤側方傾斜は股屈曲・背屈ROM・中臀筋出力の左右差が主因。ユニラテラル強化で是正。",
    explanationExam:
      "左右差是正。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "左右差評価。",
    relatedMuscles: ["中臀筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["左右差"],
    tags: ["form_correction"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-614",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "ローイング系種目で『最後の引きの局面で肘が背中まで届く』ことの解釈として最も適切なのはどれか。",
    choices: [
      "全員の目標位置",
      "個人の肩関節伸展ROM・肩甲帯柔軟性で到達範囲は異なる。肘を体側ラインで止める意識+痛みなく形が整う範囲が現場的に妥当",
      "肘を更に後ろに",
      "ローイング無効",
    ],
    correctIndex: 1,
    explanationElementary:
      "肘がどこまで行くかは人による。痛みなく形が整う範囲で。",
    explanationTrainer:
      "肘到達範囲は個別ROM依存。体側ラインで止める意識+痛みのない範囲が現場的に妥当。",
    explanationExam:
      "個別性。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "リスク",
      "誤情報",
    ],
    trapPoint: "個別範囲。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["ワンハンドロウ", "シーテッドロウ"],
    relatedTerms: ["ROM"],
    tags: ["form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-615",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "case_study",
    question:
      "クライアントが『どうしても夜遅く食べてしまう』と相談。最も適切な対応はどれか。",
    choices: [
      "夜食を完全禁止",
      "夜食を生活の一部として受け入れ、量・内容(高タンパク+低エネルギー密度)・時間(就寝1〜2時間前まで)で総摂取が崩れないように設計",
      "禁酒・断食を強制",
      "目標を諦める",
    ],
    correctIndex: 1,
    explanationElementary:
      "夜食を禁止せず、量と内容を工夫する。寝る1〜2時間前までに。",
    explanationTrainer:
      "夜食禁止は持続性損失。量・質・時間で総摂取管理し生活との両立を図る。",
    explanationExam:
      "現実的助言。",
    whyOtherChoicesAreWrong: [
      "継続阻害",
      "(正解)",
      "極端",
      "支援放棄",
    ],
    trapPoint: "現実的対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["夜食"],
    tags: ["nutrition", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-616",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "クライアントが『筋トレと有酸素を1セッション内で両方やりたい』と希望。順序として最も妥当なのはどれか(主目的が筋肥大)。",
    choices: [
      "高強度有酸素→筋トレ",
      "筋トレ→低中強度有酸素(または別日)で干渉効果を最小化",
      "同時に並行",
      "順序は無関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "筋肥大が目的なら、先に筋トレ→後で軽い有酸素(または別の日)。",
    explanationTrainer:
      "コンカレントの干渉効果最小化は、レジスタンス先+低中強度有酸素後 or 別日が一般推奨。",
    explanationExam:
      "コンカレント順序。",
    whyOtherChoicesAreWrong: [
      "干渉大",
      "(正解)",
      "現実的でない",
      "誤情報",
    ],
    trapPoint: "順序の意義。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["コンカレント"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-617",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "セッション中、クライアントが熱中症初期症状(めまい・吐気・発汗異常)を示した。最も適切な対応はどれか。",
    choices: [
      "気にせず続行",
      "運動中止+涼しい場所へ移動+水分・電解質補給+体温調節+症状改善なければ救急要請。重症化兆候(意識障害・痙攣・冷たい乾燥肌)があれば即119",
      "ストレッチで対応",
      "走って汗を出す",
    ],
    correctIndex: 1,
    explanationElementary:
      "熱中症の初期サインが出たら、すぐ涼しい場所で水分補給。意識がぼんやりしたら救急車。",
    explanationTrainer:
      "熱中症初期対応: 中止+涼所+水分電解質+冷却+症状改善なければ救急。重症兆候(意識・痙攣・乾燥肌)で即119。",
    explanationExam:
      "緊急対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "対応不足",
      "悪化",
    ],
    trapPoint: "重症兆候。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["熱中症"],
    tags: ["safety", "emergency"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-618",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "セッション動画をクライアント本人が事業所のSNSにアップロードしたい場合の最も適切な手続きはどれか。",
    choices: [
      "本人だけで判断",
      "クライアントの撮影同意+他の映り込みクライアントの個別同意+事業所のSNS掲載ポリシーに従う+撤回手順の明示",
      "全許可",
      "全禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "事業所SNSは『本人OK+映り込みの他人OK+会社のルール+消したい時に消せる』が必要。",
    explanationTrainer:
      "事業所SNS掲載は本人+映り込み他者の同意+ポリシー+撤回手順の整備が必要。",
    explanationExam:
      "公式SNS掲載。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "違反",
      "極端",
    ],
    trapPoint: "多層同意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SNS掲載"],
    tags: ["legal", "privacy"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-619",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "高齢クライアント(70代・既往なし)へのバルサルバ法の使用について最も適切な助言はどれか。",
    choices: [
      "推奨",
      "原則回避が望ましい。中強度以下を中心に、息を止めずに動作する標準呼吸を徹底",
      "全ての種目で必須",
      "対応不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "70代の方には息止めは原則避ける。普通の呼吸で動かす。",
    explanationTrainer:
      "高齢者は心血管・脳血管リスク考慮でバルサルバ回避が原則。標準呼吸で中強度以下。",
    explanationExam:
      "高齢者×Valsalva。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "支援放棄",
    ],
    trapPoint: "対象別配慮。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Valsalva", "高齢者"],
    tags: ["safety", "breathing"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-620",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントの評価結果を共有する際の最も適切なコミュニケーションはどれか。",
    choices: [
      "数値だけを淡々と告げる",
      "現状の数値+前回比+本人の主観反応+今後の方向性+質問機会を提供する『総合フィードバック』形式",
      "数値を隠す",
      "結果を共有しない",
    ],
    correctIndex: 1,
    explanationElementary:
      "数字だけでなく、変化・気持ち・これからの方向・質問の機会を一緒に伝える。",
    explanationTrainer:
      "評価フィードバックは現状+変化+主観+方向性+質問機会の総合形式でモチベ維持と理解促進。",
    explanationExam:
      "フィードバック構成。",
    whyOtherChoicesAreWrong: [
      "対話不足",
      "(正解)",
      "違反",
      "支援放棄",
    ],
    trapPoint: "フィードバックの質。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["フィードバック"],
    tags: ["communication", "assessment"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-621",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『他のクライアントも私のように成長していますか?』と他者との比較を求めた。最も適切な対応はどれか。",
    choices: [
      "他クライアントの数値を提示",
      "守秘義務上他者の状況は共有できないことを伝え、本人の経時改善・本人の目標達成度に焦点を当てる",
      "全クライアントリスト公開",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "他の人のことは守秘だから話せない。自分の変化に集中する。",
    explanationTrainer:
      "他者比較希望には守秘+自己比較焦点で対応。守秘違反の予防+本人の成長集中。",
    explanationExam:
      "守秘×比較。",
    whyOtherChoicesAreWrong: [
      "守秘違反",
      "(正解)",
      "違反",
      "対話放棄",
    ],
    trapPoint: "守秘と関係性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["守秘", "自己比較"],
    tags: ["ethics", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-622",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "本番試験で4択のうち2つに絞れたが決め切れない問題への対処として最も適切なのはどれか。",
    choices: [
      "勘で適当",
      "問題文の指示語(『最も』『該当しない』等)・選択肢の極端語(『絶対』『常に』『全て』)・既習レッスンとの整合で再吟味し、それでも決まらなければ消去法+直感で選んで次へ",
      "空欄のまま提出",
      "答案を捨てる",
    ],
    correctIndex: 1,
    explanationElementary:
      "2つに絞れたら、設問の言葉・選択肢の『絶対』『常に』をチェック。それでもダメなら消去法で選んで次へ。",
    explanationTrainer:
      "二択絞り後は問題文の修飾語+選択肢の極端表現+既習との整合で再吟味。決まらなければ消去法+直感で進行。",
    explanationExam:
      "試験戦術。",
    whyOtherChoicesAreWrong: [
      "学習効果ゼロ",
      "(正解)",
      "失点",
      "破壊的",
    ],
    trapPoint: "二択判断戦術。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["試験戦術"],
    tags: ["meta"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-603",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "クライアントが『毎回スクワット後に腰が張る』と訴える。最も適切な原因分析はどれか。",
    choices: [
      "気にせず継続",
      "腹圧不足・脊柱中立位失敗・ヒンジ過剰・ROM過剰のいずれかが多い。フォーム映像確認+腹圧再指導+ROM/重量調整で対応、改善なければ医療相談",
      "腰を直接ストレッチのみ",
      "スクワットを永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "腰の張りは『お腹で支えてない』『形が崩れた』のサインが多い。動画でフォームを確認。",
    explanationTrainer:
      "スクワット後腰部張り感は腹圧不足・中立位失敗・ヒンジ過剰・ROM過剰が主因。原因評価+介入+改善なければ医療相談。",
    explanationExam:
      "症状-原因紐づけ。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "片手落ち",
      "短絡",
    ],
    trapPoint: "原因の多様性。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["腹圧"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-604",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "クライアントが『カロリー計算が苦手』と訴え減量計画が進まない。最も適切な代替案はどれか。",
    choices: [
      "計算を強制",
      "手のひら法(手のひら=タンパク質1食分、握りこぶし=野菜1食分等)の視覚的目安+食事写真+食物群バランスで管理する",
      "断食を併用",
      "目標放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "計算が苦手なら『手のひら1枚=タンパク質1人前』のような目安で管理する。",
    explanationTrainer:
      "カロリー計算困難時は手のひら法・視覚的目安・写真記録・食物群バランスで簡便管理。数値強制は継続性を損ねる。",
    explanationExam:
      "簡便管理。",
    whyOtherChoicesAreWrong: [
      "継続阻害",
      "(正解)",
      "危険",
      "支援放棄",
    ],
    trapPoint: "簡便化。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["手のひら法"],
    tags: ["nutrition", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-605",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "クライアントが『1RMの何%で何回できるか』の対応関係について質問。一般的な目安として最も妥当なのはどれか。",
    choices: [
      "全員同じ対応",
      "1RM 100%≒1回、95%≒2-3回、90%≒4-5回、80%≒8-10回、70%≒12-15回、60%≒18-22回が一般的目安。個人差大",
      "対応関係はない",
      "個別性は無関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "重さ(1RMに対する%)が下がると、できる回数が増える。だいたいの目安あり。",
    explanationTrainer:
      "%1RMと反復可能回数の目安: 100%≒1、95%≒2-3、90%≒4-5、80%≒8-10、70%≒12-15、60%≒18-22。個人差・経験で変動。",
    explanationExam:
      "%1RM対応。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "対応関係。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["%1RM"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-606",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "セッション中、クライアントが『耳が遠くて指示が聞こえにくい』と申告。最も適切な対応はどれか。",
    choices: [
      "声を更に小さく",
      "視覚的合図(身振り・ホワイトボード等)併用+話す速度の調整+対面位置取り(口元が見える距離)で情報伝達を補完",
      "対応せず",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "聞こえにくい人には、身振り・図・対面位置でも伝える。",
    explanationTrainer:
      "聴覚不全への配慮はマルチモーダル(視覚・身振り)伝達+話す速度+対面位置で補完。",
    explanationExam:
      "アクセシビリティ。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "配慮の実装。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["アクセシビリティ"],
    tags: ["communication", "ethics"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-607",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが『この用紙のここだけサインすればいい?』と書類確認をスキップしようとした。最も適切な対応はどれか。",
    choices: [
      "そのまま署名させる",
      "書類全体の重要部分(目的・リスク・撤回権・連絡先等)を口頭で要約共有し、質問を促してから署名を依頼する",
      "強制的に全文読ませる",
      "書類を破棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "署名前に大事なポイントを口で説明して、質問する機会を作る。",
    explanationTrainer:
      "書類全文の理解は理想だが現実的でない場合、要点口頭共有+質問機会+署名で実質的同意を担保。",
    explanationExam:
      "実質的同意。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "強制不可",
      "違反",
    ],
    trapPoint: "実質的同意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["IC"],
    tags: ["legal"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-608",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "スポッターが補助に入った後、クライアントが『次のセットも同じ重量でやりたい』と希望。最も適切な助言はどれか。",
    choices: [
      "全力で挑戦",
      "前セットで補助が必要だった=フォーム・出力が落ちている可能性。次セットは重量を下げる or 回数を減らす or 休憩を長く取るの調整を提案",
      "重量を倍に",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "補助が必要だった次のセットは、軽くする・回数を減らす・休憩を長くする。",
    explanationTrainer:
      "補助使用は出力低下のサイン。次セットは重量・回数・休憩のいずれかを調整して安全を確保。",
    explanationExam:
      "補助後の対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "出力低下シグナル。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッター"],
    tags: ["safety", "spotting"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-609",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "クライアントが『身長を伸ばすトレーニングはありますか?』と質問。最も適切な対応はどれか。",
    choices: [
      "身長を伸ばすと約束",
      "成人の骨成長板は閉じており、運動で身長そのものは伸ばせない旨を伝える。ただし姿勢改善で身長計測値が改善する可能性は説明",
      "毎日2時間ぶら下がり推奨",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "大人になってから運動で身長は伸びない。でも『姿勢が良くなって測定値が上がる』ことはある。",
    explanationTrainer:
      "成人骨端閉鎖後の身長は運動で伸びない。姿勢改善で計測値の見かけ上の改善は可能。誇大表現は避ける。",
    explanationExam:
      "誇大表現の修正。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "支援放棄",
    ],
    trapPoint: "誇大表現の排除。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["姿勢", "身長"],
    tags: ["communication", "myth"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-610",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "目標『1ヶ月で-3kg』を達成したクライアントの次の目標設計として最も適切なのはどれか。",
    choices: [
      "次の月に-10kg",
      "達成を祝い、本人の価値観・関心(健康・体組成・パフォーマンス等)に基づき、リバウンド対策(維持期)を含む長期計画を再構築",
      "目標放棄",
      "次の月も同じ目標",
    ],
    correctIndex: 1,
    explanationElementary:
      "達成したら一緒に喜んで、リバウンド対策と次の目標を考える。",
    explanationTrainer:
      "達成後はリバウンド対策(維持期)+本人価値観に基づく次目標で長期継続性を担保。",
    explanationExam:
      "達成後の流れ。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "支援放棄",
      "停滞",
    ],
    trapPoint: "維持期設計。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["維持期"],
    tags: ["goal", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-611",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "持久力トレーニングが主に発達させる細胞レベルの適応として最も適切なのはどれか。",
    choices: [
      "筋線維断面積の急増",
      "ミトコンドリア数・密度の増加、毛細血管密度の増加、酸化系酵素活性の向上",
      "速筋線維のみ肥大",
      "神経適応のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "持久力の練習はミトコンドリア(エネルギー工場)が増えて、毛細血管も増える。",
    explanationTrainer:
      "持久力トレーニング適応はミトコンドリア生合成・毛細血管新生・酸化系酵素活性向上が中心。",
    explanationExam:
      "適応の細胞レベル。",
    whyOtherChoicesAreWrong: [
      "別目的",
      "(正解)",
      "誤情報",
      "片寄り",
    ],
    trapPoint: "細胞適応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ミトコンドリア"],
    tags: ["physiology"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-612",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "重要度A正答率80%超達成後、Bを伸ばすために最も適切な戦略はどれか。",
    choices: [
      "B放置",
      "B正答率が高い分野を維持しつつ、B正答率が低い分野を優先的に集中復習。問題タイプ別・チャプター別に弱点をマッピングして対応",
      "全廃",
      "Aだけ繰り返す",
    ],
    correctIndex: 1,
    explanationElementary:
      "Aが80%超えたら、Bの弱い分野を集中的に復習する。",
    explanationTrainer:
      "A達成後はB弱点分野の集中復習が効率的。タイプ別・章別マッピングで対応。",
    explanationExam:
      "戦略の選択。",
    whyOtherChoicesAreWrong: [
      "弱点放置",
      "(正解)",
      "極端",
      "停滞",
    ],
    trapPoint: "段階的強化。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["弱点マッピング"],
    tags: ["meta"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-593",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "case_study",
    question:
      "クライアントが『ダンベルロウで肘が体側に近い時と離れた時のどちらが背中に効きますか?』と質問。最も適切な回答はどれか。",
    choices: [
      "肘を離す方が効く",
      "肘を体側に近づけて引くと広背筋下部寄り、肘を離して水平外転寄りに引くと中部僧帽筋・菱形筋寄りに効く。目的次第で使い分ける",
      "両者完全に同一",
      "ローイングは背中に効かない",
    ],
    correctIndex: 1,
    explanationElementary:
      "肘の角度で効く場所が変わる。体側に近い=広背筋、肘を離す=肩甲骨周り。",
    explanationTrainer:
      "肘体側寄せ:広背筋下部優位。肘外側(水平外転寄り):中部僧帽筋・菱形筋優位。目的別使い分け。",
    explanationExam:
      "肘角度と動員。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "目的別。",
    relatedMuscles: ["広背筋", "僧帽筋", "菱形筋"],
    relatedExercises: ["ワンハンドロウ"],
    relatedTerms: ["肘角度"],
    tags: ["form", "biomechanics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-594",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "case_study",
    question:
      "クライアントが『プランクで2分以上保てる』と進歩。次の段階の最も適切な提案はどれか。",
    choices: [
      "5分以上保つ",
      "保持時間より難度を変える:片手プランク、ロングレバー、揺動課題(膝・肘の動的解離)、サイドプランクへの移行等の動的安定化",
      "プランクを禁止",
      "保持時間が全てではない",
    ],
    correctIndex: 1,
    explanationElementary:
      "2分以上保てたら時間を伸ばすより『難しさ』を変える。片手・動かす・横向きに。",
    explanationTrainer:
      "プランクの進化は時間延長より難度上昇。片手・ロングレバー・動的解離・サイド移行で多面強化。",
    explanationExam:
      "進化の方向性。",
    whyOtherChoicesAreWrong: [
      "時間優位の誤解",
      "(正解)",
      "短絡",
      "選択肢として弱い",
    ],
    trapPoint: "時間と難度。",
    relatedMuscles: ["腹横筋"],
    relatedExercises: ["プランク", "サイドプランク"],
    relatedTerms: ["動的解離"],
    tags: ["form", "program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-595",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "case_study",
    question:
      "クライアントが『プロテインパウダーは女性的でない』と抵抗を示す。最も適切な対応はどれか。",
    choices: [
      "本人の希望通り無視",
      "プロテインは食品の延長で性別と無関係であることを伝え、必要量を満たす別形態(高タンパク食材・ギリシャヨーグルト・卵・大豆製品等)を提案",
      "強制摂取",
      "減量を諦める",
    ],
    correctIndex: 1,
    explanationElementary:
      "プロテインは食品。性別とは関係ない。嫌なら他のタンパク質源で。",
    explanationTrainer:
      "プロテインへの先入観は教育で解消可能。代替食材で必要量確保も可能。本人の嗜好と栄養必要量の両立。",
    explanationExam:
      "対話と代替。",
    whyOtherChoicesAreWrong: [
      "支援放棄",
      "(正解)",
      "強制不可",
      "支援放棄",
    ],
    trapPoint: "先入観の解消。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プロテイン代替"],
    tags: ["nutrition", "communication", "female_bodymake"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-596",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "心房細動の既往があるクライアント。最も適切なトレーニング方針はどれか。",
    choices: [
      "高強度ダッシュのみ",
      "主治医のクリアランス+運動制限の確認後、中強度有酸素+中強度レジスタンスを中心に、症状(動悸・息切れ・めまい)があれば即中止、心拍計とRPE併用",
      "運動完全禁止",
      "症状を無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "心房細動は『お医者さんの許可+中くらいの強さ+症状が出たらすぐ止める』。",
    explanationTrainer:
      "心房細動は心血管リスク。医師クリアランス+中強度+症状即中止+心拍/RPE併用。",
    explanationExam:
      "特殊集団。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "極端",
      "リスク",
    ],
    trapPoint: "医療連携。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["心房細動"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-597",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "プログラム『継続率を最も損ねる要因』として最も適切なのはどれか。",
    choices: [
      "適切な漸進性",
      "過度な強度・量設定で疲労・怪我・心理的負担が累積すること",
      "適度な休養",
      "本人の合意",
    ],
    correctIndex: 1,
    explanationElementary:
      "頑張りすぎは継続の敵。疲労や怪我、嫌な気持ちが積み重なって離脱する。",
    explanationTrainer:
      "継続率最大の阻害要因は過負荷。疲労・怪我・心理的負担の累積で離脱が増える。漸進性と回復管理が継続の核。",
    explanationExam:
      "継続の阻害。",
    whyOtherChoicesAreWrong: [
      "促進",
      "(正解)",
      "促進",
      "促進",
    ],
    trapPoint: "過負荷の影響。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["継続率", "過負荷"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-598",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "事業所のSOPに記載のない事態が起きた場合の最も適切な対応はどれか。",
    choices: [
      "独断で判断",
      "本人の安全を最優先に判断しつつ、上長・事業所への即時相談を行い、対応内容を記録。後のSOP改訂につなげる",
      "対応せず",
      "クライアントを非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "ルールにない時は『安全最優先+上長相談+記録』。後でルールを改訂する材料にする。",
    explanationTrainer:
      "SOP想定外事態は安全最優先+上長相談+記録+事後SOP改訂。独断は組織的リスク管理を損ねる。",
    explanationExam:
      "SOP外対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "想定外対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SOP外"],
    tags: ["legal", "operations"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-599",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "program_design",
    question:
      "W-Up時に取り入れるべき『神経筋準備』要素として最も適切なのはどれか。",
    choices: [
      "瞑想のみ",
      "本セットに近い動作の軽い実施(ランプセット)+反応速度ドリル+本セットのフォーム確認+認知-運動結合課題",
      "完全静止",
      "高重量挑戦",
    ],
    correctIndex: 1,
    explanationElementary:
      "神経筋準備は『本番に近い動きを軽く・速さの確認・形のチェック・頭と体の結合』。",
    explanationTrainer:
      "神経筋準備: ランプセット+反応速度ドリル+フォーム確認+認知-運動結合で本セット品質を高める。",
    explanationExam:
      "W-Up要素。",
    whyOtherChoicesAreWrong: [
      "効果薄",
      "(正解)",
      "効果薄",
      "リスク",
    ],
    trapPoint: "神経筋準備の中身。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["神経筋準備"],
    tags: ["warmup"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-600",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントが『最大筋力を測りたい』と希望。安全な代替評価として最も妥当なのはどれか。",
    choices: [
      "1RMをぶっつけ本番で測定",
      "5RM等のサブマックス値から1RMを推定する式(Epley式等)を用いて、安全に推定値を得る",
      "測定不要",
      "重量を10倍に",
    ],
    correctIndex: 1,
    explanationElementary:
      "いきなり1RMより、5回くらい挙げて推定する方が安全。",
    explanationTrainer:
      "1RM直接測定はリスク高。5RM等のサブマックス推定式(Epley等)で安全に推定。",
    explanationExam:
      "推定式の意義。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "支援放棄",
      "リスク",
    ],
    trapPoint: "推定の安全。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["1RM推定"],
    tags: ["assessment"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-601",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "目標達成過程でクライアントが『プロテイン代を払いたくない』とコスト懸念を訴えた。最も適切な対応はどれか。",
    choices: [
      "高価なサプリを強要",
      "プロテインは必須ではなく食事でタンパク質を確保できることを共有し、コスト効率の良い食材(鶏胸肉・卵・豆製品等)を提案",
      "目標を諦める",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "プロテインは必須じゃない。安く済むタンパク質食材で代用できる。",
    explanationTrainer:
      "コスト障壁はプロテイン非必須+代替食材で対応可能。本人の経済状況に合わせた現実的提案。",
    explanationExam:
      "現実的提案。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "支援放棄",
      "支援放棄",
    ],
    trapPoint: "代替提案。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["代替食材"],
    tags: ["nutrition", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-602",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "学習時の『分散学習(複数日に分けて少しずつ)』と『集中学習(1日にまとめて)』の比較として最も適切なのはどれか。",
    choices: [
      "集中学習が常に優",
      "分散学習(spaced repetition)は記憶定着・忘却率低減で集中学習より優れることが多い。本アプリの復習スケジューラもこの原則に基づく",
      "両者完全同等",
      "学習は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "毎日少しずつ学ぶ方が、一日にまとめて学ぶより記憶に残る。",
    explanationTrainer:
      "分散学習(間隔反復)は忘却率低減・長期定着で集中学習より優れる。本アプリは忘却曲線に基づく復習スケジューリングを実装。",
    explanationExam:
      "学習科学。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "分散の優位。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["分散学習", "間隔反復"],
    tags: ["meta"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-583",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "クライアントが『スクワット中に膝がグキッと音がしたが痛みはない』と相談。最も適切な対応はどれか。",
    choices: [
      "重量を倍に",
      "痛みなし関節音は無症候性であれば経過観察。今回の動作で違和感があったかを確認し、フォーム+ROM評価、痛み出現時は中止し医療相談",
      "症状無視",
      "強制中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "音がしても痛くなければ大丈夫。フォームを確認して、痛みが出たら止める。",
    explanationTrainer:
      "無症候性関節音は経過観察。フォーム+ROM評価で再発リスク確認。痛み発生時は中止+医療相談へ移行。",
    explanationExam:
      "症状ベース判断。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "症状有無で分岐。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["関節音"],
    tags: ["safety", "form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-584",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "case_study",
    question:
      "クライアントが食事直後にすぐ高強度トレーニングを開始したい。最も適切な助言はどれか。",
    choices: [
      "食直後に高強度推奨",
      "消化を考慮し、軽食なら1〜2時間、しっかりした食事なら2〜3時間程度の間隔を空けるのが現場的に妥当。空腹耐性は個人差大",
      "食事を全カット",
      "断食を併用",
    ],
    correctIndex: 1,
    explanationElementary:
      "食事の直後にハードな運動は気持ち悪くなりやすい。1〜3時間あけてから。",
    explanationTrainer:
      "食直後高強度は胃腸不快・消化阻害。軽食1〜2時間、本格食事2〜3時間の間隔が現場的目安。個人差大。",
    explanationExam:
      "食事タイミング。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "危険",
    ],
    trapPoint: "間隔の現実。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["食事間隔"],
    tags: ["nutrition", "safety"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-585",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "新規初心者が『最初の1ヶ月で何を最優先すべきか』と質問。最も適切な回答はどれか。",
    choices: [
      "1RM測定の連打",
      "フォーム習熟+トレーニング習慣の定着+基本的可動性と神経筋制御の獲得を最優先。重量・回数は控えめに",
      "高重量挑戦のみ",
      "プライオ多用",
    ],
    correctIndex: 1,
    explanationElementary:
      "最初の1ヶ月は『形を覚える・続ける習慣を作る』のが一番大事。",
    explanationTrainer:
      "初心者最初の4週は適応・フォーム習熟・習慣定着が最重要。神経筋制御・基本可動性を獲得。",
    explanationExam:
      "初心者期の優先度。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "初期優先度。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["習慣化", "フォーム習熟"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-586",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "クライアントから『最近よく転ぶようになった』と申告。最も適切な対応はどれか。",
    choices: [
      "気にせず継続",
      "原因(視覚・前庭機能・下肢筋力・薬剤・脳神経系等)を医療機関で評価することを促し、当面はバランス課題・転倒予防種目に重点を置くプログラムへ調整",
      "本人を非難",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "よく転ぶようになったのは病気のサインかも。お医者さんに見てもらいながら、転ばない練習を増やす。",
    explanationTrainer:
      "転倒頻度増加は視覚・前庭・下肢筋力・薬剤・脳神経等の要因が複合。医療評価+転倒予防プログラム強化。",
    explanationExam:
      "症状の解釈。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "症状の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["転倒予防"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-587",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが事故時の連絡先(緊急連絡先)を書きたくないと申告。最も適切な対応はどれか。",
    choices: [
      "緊急連絡なしでセッション開始",
      "緊急連絡先の必要性(事故時の家族通知・医療情報共有)を説明し、書く意思がない場合は事業所方針に従う(セッション開始の可否を含めて判断)",
      "強制的に書かせる",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "緊急連絡先は事故の時に大事。理由を説明して、書きたくない場合は会社のルールに従う。",
    explanationTrainer:
      "緊急連絡先は事故時の家族通知・医療情報共有のため重要。記入拒否時は事業所方針で判断。",
    explanationExam:
      "緊急連絡の重要性。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "強制不可",
      "支援放棄",
    ],
    trapPoint: "緊急連絡。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["緊急連絡先"],
    tags: ["legal", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-588",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "クライアントが『呼吸が苦しいから息を止めて挙上したい』と希望。最も適切な対応はどれか。",
    choices: [
      "全肯定",
      "呼吸法の重要性を説明し、息を止め続けると血圧上昇・酸欠等のリスクがあることを共有。標準呼吸(コン=呼気)を体得するドリルを段階的に導入",
      "完全禁止",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "ずっと息を止めるのは危険。標準的な呼吸を少しずつ練習する。",
    explanationTrainer:
      "持続的息止めは血圧・酸欠リスク。標準呼吸の段階導入で安全な呼吸習慣を身につける。",
    explanationExam:
      "呼吸教育。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "断定不可",
      "支援放棄",
    ],
    trapPoint: "段階導入。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["標準呼吸"],
    tags: ["breathing", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-589",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "再評価でクライアントの体力数値が前回より低下していた場合、最も適切な解釈はどれか。",
    choices: [
      "本人を非難",
      "低下要因(回復不足・栄養・睡眠・体調・測定条件・心理状態等)を聴取し、プログラム調整+生活面の振り返りを共有",
      "プログラム全廃",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "数値が下がった時は原因を一緒に探す。プログラムや生活を見直す。",
    explanationTrainer:
      "数値低下は多因子。回復・栄養・睡眠・体調・測定条件・心理状態を聴取し総合調整。",
    explanationExam:
      "数値低下の解釈。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "極端",
      "支援放棄",
    ],
    trapPoint: "多因子分析。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["体力低下"],
    tags: ["assessment", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-590",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "クライアントが目標設定時に『他人に言いたくない』と希望。最も適切な対応はどれか。",
    choices: [
      "強制的に公表",
      "プライバシーを尊重し、目標は本人と担当トレーナーのみで共有して進める。公表は本人の自発意志を待つ",
      "目標放棄",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "目標を他人に言いたくない人もいる。本人とトレーナーだけで共有する。",
    explanationTrainer:
      "目標公表は本人の自発意志。プライバシー尊重で内密設計が現場的に妥当。",
    explanationExam:
      "プライバシー×目標。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "意思尊重。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プライバシー"],
    tags: ["ethics", "goal"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-591",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "case_study",
    question:
      "心拍計と体感(RPE)に大きな乖離がある(心拍は低いがRPEは高い)場合、最も適切な解釈はどれか。",
    choices: [
      "心拍計のみ正",
      "睡眠不足・脱水・暑熱・薬剤・心理的疲労等で体感が増している可能性を考慮。両指標の組合せで判断し、必要時はセッションを軽くする",
      "RPEは無意味",
      "気にせず継続",
    ],
    correctIndex: 1,
    explanationElementary:
      "心拍は低くてもしんどい時は無理しない。複数の指標を組み合わせて判断。",
    explanationTrainer:
      "心拍-RPE乖離は睡眠不足・脱水・暑熱・薬剤・心理的疲労等の影響。両指標統合で安全側に判断。",
    explanationExam:
      "指標の総合判断。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "リスク",
    ],
    trapPoint: "乖離の解釈。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RPE", "心拍"],
    tags: ["physiology", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-592",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "クイズに正答できなかった時、最も学習効果が高い行動はどれか。",
    choices: [
      "答えを覚えるだけ",
      "なぜその選択肢が正解か・他の選択肢のどこが違うかを言語化し、該当レッスンに戻って関連概念を再構築する",
      "次の問題に進む",
      "学習を停止",
    ],
    correctIndex: 1,
    explanationElementary:
      "正解を見るだけじゃなく、『なぜ正解か・他はなぜ違うか』を自分の言葉で説明できるまで戻る。",
    explanationTrainer:
      "誤答の最大学習効果は『なぜ正解か+他選択肢誤りの根拠+関連概念の再構築』の言語化。",
    explanationExam:
      "学習効果最大化。",
    whyOtherChoicesAreWrong: [
      "表面的",
      "(正解)",
      "弱点放置",
      "支援放棄",
    ],
    trapPoint: "言語化の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["言語化"],
    tags: ["meta"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-573",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "ヒップスラスト中に首が痛くなるクライアントへの最も適切な対応はどれか。",
    choices: [
      "そのまま継続",
      "顎を引いて頚椎中立位、ベンチ高さで首がベンチ縁にかからない位置を確保、必要時パッドを使う",
      "首を激しく動かす",
      "種目永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "首が痛むのは姿勢か位置の問題。あごを引いて、ベンチが首に当たらないように。",
    explanationTrainer:
      "頚部痛は頚椎過伸展+ベンチ縁圧迫が主因。顎引き+ベンチ位置調整+パッド使用で対応。",
    explanationExam:
      "セットアップ。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "セットアップ調整。",
    relatedMuscles: [],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["頚椎中立"],
    tags: ["form_correction"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-574",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "クライアントが『ベンチプレスでバーが胸の中心ではなく片側に流れる』と相談。最も適切な評価はどれか。",
    choices: [
      "気にせず続行",
      "左右の握り幅・肩関節可動の左右差・体幹固定の左右非対称を評価し、必要時ダンベルプレスに切替えて左右差を是正",
      "重量を倍に",
      "ベンチプレス禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "片側に流れる時は左右の握りや肩の動きの違いをチェック。ダンベルでバランスを整える。",
    explanationTrainer:
      "片側流れは握り幅左右差・肩ROM左右差・体幹非対称が主因。ダンベル系で左右独立評価+是正。",
    explanationExam:
      "左右差。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "左右差是正。",
    relatedMuscles: ["大胸筋"],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["左右差"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-575",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "クライアントが『食事をしっかり摂っているのに減量が進まない』と訴える。最も適切な対応はどれか。",
    choices: [
      "更に食事を増やす",
      "実際の食事内容を3〜7日記録(写真・量含めて)し、見えていないカロリー源(調味料・飲料・間食等)とポーションサイズを客観的に確認",
      "食事を全カット",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "減量が進まない時は、見えてないカロリー(調味料・飲み物・つまみ)を記録で確認。",
    explanationTrainer:
      "減量停滞は自己申告と実摂取のギャップが多い。3〜7日の客観的記録で見えないカロリー源を可視化。",
    explanationExam:
      "停滞分析。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "倫理問題",
    ],
    trapPoint: "見えないカロリー。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["食事記録"],
    tags: ["nutrition", "case_study"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-576",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "クライアントが『同じ部位を週3回鍛えたい』と希望。最も適切な提案はどれか。",
    choices: [
      "同強度で連日",
      "同部位週3回でも回復可能な強度・量分散(High-Med-Low day)+部位の中でも特異性を変える(動作・角度・スピード)+回復モニタリング",
      "全種目同じ",
      "頻度を週1にする",
    ],
    correctIndex: 1,
    explanationElementary:
      "同じ部位を週3回鍛えるなら、強度のメリハリ(強い・中・軽)と種目の違いを使い分ける。",
    explanationTrainer:
      "高頻度同部位はHi-Med-Low day配分+種目特異性変動で回復と適応の両立。回復モニタリング(疲労感・パフォーマンス)が必須。",
    explanationExam:
      "高頻度設計。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "停滞",
      "不要",
    ],
    trapPoint: "強度分散。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["高頻度", "強度分散"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-577",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "アスリート女性(競技中)が『試合期の強度をどう調整すべきか』と相談。最も適切な助言はどれか。",
    choices: [
      "試合期も最大強度",
      "ピリオダイゼーションのテーパリング(試合前1〜2週で量を減らし強度を維持)を提案し、競技コーチ・主治医と連携",
      "試合期は休止",
      "個別性無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "試合の前は『量を減らして、強度は保つ』のがピーキングのコツ。",
    explanationTrainer:
      "試合期テーパリング: 量を減らし強度を維持して鮮度を保ちつつパフォーマンスを最大化。競技コーチ・医療連携前提。",
    explanationExam:
      "テーパリング。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "極端",
      "倫理問題",
    ],
    trapPoint: "テーパリング概念。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["テーパリング"],
    tags: ["program_design", "special_population"],
    difficulty: 4,
    importance: "C",
  },
  {
    id: "q-mix-578",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが事故時の同意書で『何があってもトレーナーの責任を問わない』との条項に同意した。最も適切な解釈はどれか。",
    choices: [
      "あらゆる責任が免除される",
      "明白な過失や故意・重過失は免責対象外とされる場合が多く、同意書の有無に関わらずトレーナーは注意義務を果たす責任を負う",
      "クライアントが自己責任",
      "セッションは安全",
    ],
    correctIndex: 1,
    explanationElementary:
      "同意書があっても、トレーナーが大きな過ちをした場合は責任を問われる。",
    explanationTrainer:
      "包括免責条項は故意・重過失・公序良俗違反には及ばないとされることが多い。注意義務履行が前提。",
    explanationExam:
      "免責の限界。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "断定不可",
      "断定不可",
    ],
    trapPoint: "免責の万能視を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["免責条項"],
    tags: ["legal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-579",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "スポッターが両端配置のスクワットで、左右でクライアントの体勢が傾いた場合の最も適切な対応はどれか。",
    choices: [
      "そのまま継続",
      "両端のスポッターが声を合わせて同時に支え、安全にラックへ戻す。左右のバランスを取りながら無理せず",
      "片側だけ強く支える",
      "離れる",
    ],
    correctIndex: 1,
    explanationElementary:
      "左右に傾いたら、両側のスポッターが声を合わせて同時に支えてラックに戻す。",
    explanationTrainer:
      "両端スポッター時の傾き対応は声合わせ+同時サポートでラックリターン。片側偏重はバランス悪化リスク。",
    explanationExam:
      "両端配置の動作。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "倫理問題",
    ],
    trapPoint: "同時動作。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["スポッター"],
    tags: ["safety", "spotting"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-580",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントから『食事のことで家族と喧嘩してしまった』と相談。最も適切な対応はどれか。",
    choices: [
      "家族問題に深入り",
      "感情を受け止め、職域内では栄養助言の柔軟性(家族との食卓を尊重した目標設定)を提案。深い人間関係相談は心理職紹介",
      "家族を批判",
      "対応せず",
    ],
    correctIndex: 1,
    explanationElementary:
      "家族との関係まで深く入らず、食卓のあり方は本人の生活に合わせて柔軟に。",
    explanationTrainer:
      "家族関係は職域外の範疇。栄養助言の柔軟性で生活との調和を支援し、深い相談は心理職紹介。",
    explanationExam:
      "境界線と紹介。",
    whyOtherChoicesAreWrong: [
      "職域外",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "境界×柔軟性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["家族関係"],
    tags: ["communication", "ethics"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-581",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "模試で1問につき何秒くらいで回答すべきか?の目安として最も妥当なのはどれか(本番想定100問・約2時間の場合)。",
    choices: [
      "1問1秒",
      "1問あたり約60〜80秒。読解+判断+マーク+見直しを含めて時間配分する練習が必要",
      "1問30分",
      "時間は無関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "100問×2時間なら、1問は1分くらいで判断+マーク+確認が現実的。",
    explanationTrainer:
      "100問/2時間の試験では1問あたり概ね60〜80秒で進める時間感覚を体得する。本アプリのミニ模試で慣れる。",
    explanationExam:
      "時間配分。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "本番時間感覚。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["時間配分"],
    tags: ["meta"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-mix-582",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "program_design",
    question:
      "クールダウンを省略した状態で連日トレーニングを続けるリスクとして最も適切なのはどれか。",
    choices: [
      "リスクなし",
      "急激な心拍降下による不快感・回復遅延・筋緊張持続・自律神経バランスの乱れ等の累積で、長期的にはパフォーマンス低下や怪我リスク増の可能性",
      "心拍が下がる",
      "パフォーマンス向上",
    ],
    correctIndex: 1,
    explanationElementary:
      "クールダウンを省くと体が疲れたまま。連日だと累積疲労やケガにつながる。",
    explanationTrainer:
      "クールダウン省略の累積影響: 急激な心拍降下不快・回復遅延・筋緊張持続・自律神経乱れ。長期的にパフォーマンス低下・怪我リスク増。",
    explanationExam:
      "省略のリスク。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "部分的",
      "誤情報",
    ],
    trapPoint: "省略の累積影響。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クールダウン省略"],
    tags: ["safety", "warmup"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-563",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "スクワットで『立ち上がる時にお尻が先に上がってバーが前に流れる(グッドモーニング様)』フォームの最も適切な修正はどれか。",
    choices: [
      "更にお尻を先に上げる",
      "立ち上がる際に胸とお尻を同時に上げる意識+大腿四頭筋活性化(膝を伸ばしながらお尻を起こす)+重量を一旦下げてフォーム再構築",
      "高重量で強行",
      "スクワット永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "お尻だけが先に上がると腰が痛い。胸とお尻を同時に立ち上げる。",
    explanationTrainer:
      "グッドモーニング様代償は四頭筋活性不足+前傾過大が複合。胸とお尻同時挙上+重量低減+フォーム再構築。",
    explanationExam:
      "代償の修正。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "同時挙上意識。",
    relatedMuscles: ["大腿四頭筋", "脊柱起立筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["グッドモーニング様"],
    tags: ["form_correction"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-564",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "case_study",
    question:
      "クライアントが『ストレッチで音が鳴るのは問題ありますか?』と質問。最も適切な回答はどれか。",
    choices: [
      "全て異常",
      "痛みのないクラック音は関節包内ガスや軟部組織通過音であることが多く問題ない。痛み・違和感・反復による悪化があれば医療相談",
      "全て無視",
      "音は止めるべき",
    ],
    correctIndex: 1,
    explanationElementary:
      "ストレッチでパキッと音がしても、痛くなければ大丈夫。痛みがあったら相談。",
    explanationTrainer:
      "関節音は痛み有無で対応分岐。無症候性は経過観察、症候性または反復悪化は医療相談。",
    explanationExam:
      "関節音の対処。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "リスク",
      "断定不可",
    ],
    trapPoint: "音の解釈。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["関節音"],
    tags: ["flexibility", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-565",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "case_study",
    question:
      "クライアントが『生理周期に合わせてトレーニング強度を変えたい』と希望。最も適切な助言はどれか。",
    choices: [
      "周期は無関係",
      "周期(卵胞期・排卵期・黄体期)の個人差は大きく、本人の体調・パフォーマンス・気分の主観記録と組み合わせて個別最適化を提案。一律ルールは推奨しない",
      "黄体期は休止と断言",
      "高強度のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "生理周期での体調変化は人それぞれ。自分の体調を記録して合わせる。",
    explanationTrainer:
      "周期別トレーニング(periodization)は個人差大。本人の主観記録(体調・パフォーマンス・気分)と組合せた個別最適化が現場的に妥当。",
    explanationExam:
      "個別性の重要性。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "断定不可",
      "リスク",
    ],
    trapPoint: "個別性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["周期", "個別最適化"],
    tags: ["female_bodymake", "program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-566",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "高齢者向けプライオメトリックを安全に導入する条件として最も適切でないのはどれか。",
    choices: [
      "主治医のクリアランス確認",
      "基礎筋力と下肢制御能力の事前確認",
      "低衝撃(ステップアップ・スキップ程度)から段階導入",
      "初回から高さ40cmのデプスジャンプ実施",
    ],
    correctIndex: 3,
    explanationElementary:
      "ご高齢の方には『いきなり高い箱から飛び降りる』は危険。低い動きから段階的に。",
    explanationTrainer:
      "高齢者プライオは医師許可+基礎筋力+段階導入が前提。高衝撃デプスジャンプを初回導入はリスク過大。",
    explanationExam:
      "段階導入の前提条件。",
    whyOtherChoicesAreWrong: [
      "適切",
      "適切",
      "適切",
      "(正解)リスク",
    ],
    trapPoint: "適切でない条件を選ぶ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プライオメトリック", "高齢者"],
    tags: ["safety", "special_population"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-567",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "クライアントから『LINE交換しましょう』と私的SNS連絡を提案された。最も適切な対応はどれか。",
    choices: [
      "私用アカウントで応じる",
      "事業所の公式連絡手段(業務用LINE・公式アプリ等)を案内し、私的SNSでの業務外連絡は丁寧に断る",
      "全て無視",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "私的なSNSは断って、会社の公式の連絡手段を案内する。",
    explanationTrainer:
      "私的SNS連絡はプロフェッショナルバウンダリ違反リスク。事業所公式手段を案内、私的連絡は丁寧に辞退。",
    explanationExam:
      "境界線。",
    whyOtherChoicesAreWrong: [
      "境界崩壊",
      "(正解)",
      "対話放棄",
      "倫理問題",
    ],
    trapPoint: "境界線管理。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["境界線"],
    tags: ["ethics", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-568",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "スポッターが、クライアントの最終1レップを補助で完遂させた直後、本人が『今のは1RM更新?』と質問。最も適切な回答はどれか。",
    choices: [
      "1RM更新と断言",
      "補助あり=純粋な1RM更新ではないが、達成意欲・進捗の証として認める。次回の挑戦に向けて目標重量・補助頻度の計画を共有",
      "失敗と断じる",
      "返事をしない",
    ],
    correctIndex: 1,
    explanationElementary:
      "補助があったら『純粋な1RM』ではないけど、頑張った価値は認める。",
    explanationTrainer:
      "補助あり挙上は厳密な1RMではない。指標としての正確性を保ちつつ、挑戦価値の意義づけと次計画共有。",
    explanationExam:
      "指標の正確性。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "倫理問題",
      "対話放棄",
    ],
    trapPoint: "1RM定義。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["1RM"],
    tags: ["communication", "assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-569",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『楽しくない』とトレーニングへのモチベ低下を訴える。最も適切な対応はどれか。",
    choices: [
      "強制継続",
      "種目バリエーション・音楽・パートナートレーニング・成果可視化等の『楽しさ』要素を一緒に組み込み、本人の好み・嗜好を再聴取",
      "セッションを終了",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "楽しくない時は、種目・音楽・仲間との練習など『楽しい要素』を入れる。",
    explanationTrainer:
      "Hedonic factor(楽しさ)は継続性に重要。本人の好み再聴取+多面アプローチ。",
    explanationExam:
      "継続支援。",
    whyOtherChoicesAreWrong: [
      "強制",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "楽しさの要素。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Hedonic factor"],
    tags: ["communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-570",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "case_study",
    question:
      "クライアントが『普段からエレベーターしか使わない』生活。最も適切な日常活動の助言はどれか。",
    choices: [
      "そのまま継続",
      "NEAT(非運動性活動熱産生)の重要性を共有し、階段使用・1駅前下車・立ち会議等の小さな日常活動増加を提案",
      "エレベーター禁止",
      "活動は無関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "日常で少し動く工夫(階段・歩く)を増やすと、運動以外のカロリーが上がる。",
    explanationTrainer:
      "NEAT(Non-Exercise Activity Thermogenesis)は総消費の大きな部分。日常活動増加で生活全体の活動量を底上げ。",
    explanationExam:
      "NEATの活用。",
    whyOtherChoicesAreWrong: [
      "停滞",
      "(正解)",
      "極端",
      "誤情報",
    ],
    trapPoint: "NEAT概念。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["NEAT"],
    tags: ["physiology", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-571",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "BMI 28・既往なしのクライアントが『減量目的でレジスタンスは不要』と主張。最も適切な助言はどれか。",
    choices: [
      "希望通り有酸素のみ",
      "レジスタンスは除脂肪体重保持・基礎代謝維持・体組成改善に寄与するため、有酸素と併用が一般的推奨。週2回程度の併用を提案",
      "減量を諦める",
      "レジスタンスのみで減量",
    ],
    correctIndex: 1,
    explanationElementary:
      "減量目的でも筋トレは大事。筋肉が落ちないために週2回くらい併用。",
    explanationTrainer:
      "減量+レジスタンス併用は除脂肪体重保持・基礎代謝維持・体組成改善に寄与。週2回程度の併用が推奨。",
    explanationExam:
      "減量×レジスタンス。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "支援放棄",
      "片寄り",
    ],
    trapPoint: "総合アプローチ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["除脂肪体重"],
    tags: ["program_design", "communication"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-572",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "セッション中、クライアントが転倒し『軽い擦り傷』を負った。最も適切な対応の順序はどれか。",
    choices: [
      "そのまま継続",
      "応急処置(消毒+絆創膏等)→症状観察→事業所への報告→事実記録→事後フォロー連絡",
      "本人を非難",
      "対応せずSNSに投稿",
    ],
    correctIndex: 1,
    explanationElementary:
      "ケガが軽くても『手当て→様子見→会社報告→記録→気遣い』の順を守る。",
    explanationTrainer:
      "軽傷でも応急処置+観察+報告+記録+フォローのフルプロセス。記録は法的・改善両面で重要。",
    explanationExam:
      "事故対応の標準。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "倫理問題",
      "倫理違反",
    ],
    trapPoint: "軽傷時も同じプロセス。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["インシデント対応"],
    tags: ["safety", "operations"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-543",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "exercise_analysis",
    question: "ジャンプスクワットで着地時に強く踵から着地するパターンの問題点として最も適切なのはどれか。",
    choices: [
      "問題はない",
      "膝・腰への衝撃が増し、着地時の関節制御が不十分なシグナル。前足部優位の柔らかい着地+股関節屈曲で吸収する練習が必要",
      "踵着地が常に正解",
      "ジャンプ自体が不可",
    ],
    correctIndex: 1,
    explanationElementary:
      "ドスンと踵から着地は膝や腰に悪い。前の方の足から柔らかく着地する。",
    explanationTrainer:
      "踵優位の硬い着地は衝撃吸収不全。前足部接地+股関節屈曲でショックアブソーバ機能を働かせる。",
    explanationExam:
      "着地戦略。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "断定不可",
    ],
    trapPoint: "着地の質。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["着地戦略"],
    tags: ["form", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-544",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "クライアントが「ベンチプレスで肩がカチッと音がする」と相談。最も適切な対応はどれか。",
    choices: [
      "重量を倍にして克服",
      "痛みの有無を確認。痛みなしのクリック音は軟部組織通過音の可能性があるが、痛み・違和感を伴うなら中止し医師相談",
      "音は無視",
      "種目を永久中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "音だけなら様子見だけど、痛みがあったら止めて医師に相談。",
    explanationTrainer:
      "関節音(クリック・ポップ)は痛み・違和感の有無で対応分岐。無症候性は経過観察、症候性は中止+医療相談。",
    explanationExam:
      "音の解釈。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "症候の有無。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["関節音"],
    tags: ["safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-545",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "クライアントが『食物アレルギー(卵)がある』と申告。最も適切な対応はどれか。",
    choices: [
      "気にせず一般助言",
      "卵以外のタンパク質源(乳・大豆・魚・肉・植物性等)で必要量を確保する選択肢を提案し、重度アレルギー時はエピペン等の対応も確認",
      "卵を勧める",
      "栄養指導は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "卵が無理なら他のタンパク質源で代替。重度なら緊急時対応も確認。",
    explanationTrainer:
      "食物アレルギー対応は代替源提案+重度時の緊急時対応(エピペン等)+医師・管理栄養士連携。",
    explanationExam:
      "アレルギー配慮。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "危険",
      "支援放棄",
    ],
    trapPoint: "アレルギー対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["食物アレルギー"],
    tags: ["nutrition", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-546",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "リウマチ性関節炎(関節炎症の慢性疾患)のクライアントへの最も適切な運動指導はどれか。",
    choices: [
      "高強度連日",
      "主治医のクリアランス前提で、痛みのない範囲のROM運動・低中強度レジスタンス・有酸素を中心に、関節炎症期は強度を下げる",
      "完全安静を強制",
      "関節を限界まで動かす",
    ],
    correctIndex: 1,
    explanationElementary:
      "リウマチは『痛みのない範囲』で動かす。炎症期は強度を下げる。",
    explanationTrainer:
      "リウマチ性関節炎は炎症の波があり、医師連携と痛み回避が原則。ROM維持+低中強度+炎症期の負荷低減。",
    explanationExam:
      "病態別配慮。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "悪化",
      "リスク",
    ],
    trapPoint: "炎症の波。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["リウマチ"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-547",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "新規クライアントの希望が『フィットネス向上』『減量』『筋肉増量』の3つで競合している場合の最も適切な対応はどれか。",
    choices: [
      "全てを最大化",
      "本人と優先順位を合意した上で、現実的なフェーズ分け(例: 12週で減量優先→次フェーズ筋量維持→筋量増)を提案",
      "目標を放棄",
      "本人意向を無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "全部いっぺんには難しい。優先順位を決めてフェーズで進める。",
    explanationTrainer:
      "目標競合はフェーズ分けで対応。本人合意+現実的時期設定で実装可能性を担保。",
    explanationExam:
      "目標調整。",
    whyOtherChoicesAreWrong: [
      "現実的でない",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "フェーズ化。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["フェーズ"],
    tags: ["program_design", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-548",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "事業所のセキュリティルールでクライアントのアカウントロックがかかった。最も適切な対応はどれか。",
    choices: [
      "勝手にロック解除",
      "事業所のSOPに従い、本人確認の手順を経て解除。本人が来店の場合は別な認証(身分証等)で対応",
      "全てのクライアント情報を公開",
      "対応を放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "アカウントが固まったら、会社のルールに沿って本人確認をして解除する。",
    explanationTrainer:
      "セキュリティ運用は事業所SOP+本人認証で対応。独断対応は情報漏洩リスク。",
    explanationExam:
      "セキュリティ運用。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "違反",
      "支援放棄",
    ],
    trapPoint: "SOP遵守。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SOP", "セキュリティ"],
    tags: ["legal", "operations"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-549",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "クライアントが『初めてのデッドリフトでベルトを使いたい』と希望。最も適切な助言はどれか。",
    choices: [
      "ベルト常用を推奨",
      "初心者期はベルト無しで腹圧獲得を優先。重量・経験が積まれた段階で高重量域(概ね1RM 80%以上)に限定してベルト使用を検討",
      "ベルトを禁止",
      "ベルト不要と断言",
    ],
    correctIndex: 1,
    explanationElementary:
      "初心者期は自分のお腹の力を育てる。慣れて重い物を扱う時にベルトを使う。",
    explanationTrainer:
      "初心者期のベルト常用は腹圧獲得を阻害する可能性。経験+高重量域に限定使用が一般的推奨。",
    explanationExam:
      "ベルトの段階導入。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "断定不可",
      "断定不可",
    ],
    trapPoint: "段階的使用。",
    relatedMuscles: ["腹横筋"],
    relatedExercises: ["デッドリフト"],
    relatedTerms: ["リフティングベルト"],
    tags: ["equipment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-550",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "クライアントが『体重以外の指標を毎週測ると嫌になる』と訴える。最も適切な提案はどれか。",
    choices: [
      "毎日全指標を強制測定",
      "測定頻度を本人と合意し、月1回の総合評価+週1の写真などストレスの少ない頻度に調整。継続性を最優先",
      "全測定を中止",
      "別人と比較",
    ],
    correctIndex: 1,
    explanationElementary:
      "測定が負担なら『月1回しっかり』『週1回は軽く』のように頻度を調整する。",
    explanationTrainer:
      "測定頻度は心理負担と継続性のバランスで設計。本人合意の頻度・指標で運用。",
    explanationExam:
      "測定の心理配慮。",
    whyOtherChoicesAreWrong: [
      "心理負担",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "頻度の柔軟性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["測定頻度"],
    tags: ["assessment", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-551",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "クライアントが『前のジムでは目標が達成できなかった』と過去のネガティブ経験を共有した。最も適切な対応はどれか。",
    choices: [
      "前ジムを批判",
      "過去経験を受け止め、なぜ達成できなかったかの本人視点での要因を聴取し、今回の設計に活かす(同じ失敗パターンを避ける)",
      "強引にポジティブに切り替え",
      "話を遮る",
    ],
    correctIndex: 1,
    explanationElementary:
      "過去の経験を聞いて、同じ失敗を繰り返さない設計を一緒に作る。",
    explanationTrainer:
      "過去経験は学習材料。他者批判より要因分析で再発防止+本人視点尊重。",
    explanationExam:
      "対話の深さ。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "対話放棄",
      "対話放棄",
    ],
    trapPoint: "失敗の活用。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["要因分析"],
    tags: ["communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-552",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "本番試験当日の朝にやってはいけないことはどれか。",
    choices: [
      "軽い朝食を摂る",
      "睡眠を削って詰め込み学習を続ける",
      "前日の要点をざっと確認",
      "会場までの時間に余裕を持つ",
    ],
    correctIndex: 1,
    explanationElementary:
      "試験当日に徹夜詰め込みは逆効果。睡眠を優先。",
    explanationTrainer:
      "睡眠不足は記憶想起・判断力を損ねる。当日朝は軽い確認程度に留め、コンディション最優先。",
    explanationExam:
      "当日対応。",
    whyOtherChoicesAreWrong: [
      "適切",
      "(正解)",
      "適切",
      "適切",
    ],
    trapPoint: "当日NG。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["試験当日"],
    tags: ["meta"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-mix-553",
    chapterId: "c-4",
    lessonId: "l-4-1",
    type: "term",
    question:
      "『主動筋・拮抗筋・協働筋・固定筋』の役割の主な違いを最も適切に表したのはどれか。",
    choices: [
      "全て同じ役割",
      "主動筋=動きの中心、拮抗筋=反対方向で対をなす、協働筋=主動の動きを補助、固定筋=他の関節を安定させて主動が働ける環境を作る",
      "役割は無関係",
      "主動筋以外は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "主動=リーダー、拮抗=反対の役、協働=サポーター、固定=支える人。",
    explanationTrainer:
      "主動・拮抗・協働・固定の4役割は協調機能。一つの動作で同時に多面的に働く。",
    explanationExam:
      "4役割の整理。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "4役割。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["主動筋", "拮抗筋", "協働筋", "固定筋"],
    tags: ["muscle_role"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-554",
    chapterId: "c-5",
    lessonId: "l-5-1",
    type: "case_study",
    question:
      "クライアントが『ベンチプレスで胸より三角筋に効いてしまう』と訴える。最も適切な修正アプローチはどれか。",
    choices: [
      "重量を倍に",
      "肩甲骨内転下制+胸の張り+肘の角度(体幹に対し45度前後)+バー軌道(乳頭ライン付近)を再調整し、大胸筋活性を高める",
      "三角筋を強化",
      "ベンチプレスを中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "肩に効きすぎる時は、肩甲骨を寄せて下げて、胸を張り、肘の角度とバーの位置を直す。",
    explanationTrainer:
      "三角筋過剰は肩甲帯セットアップ不良が主因。肩甲骨内転下制+胸郭起立+肘角度+軌道修正で大胸筋優位に。",
    explanationExam:
      "ターゲット筋への乗せ方。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "本質ではない",
      "短絡",
    ],
    trapPoint: "セットアップ。",
    relatedMuscles: ["大胸筋", "三角筋"],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["肩甲帯セットアップ"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-555",
    chapterId: "c-6",
    lessonId: "l-6-2",
    type: "case_study",
    question:
      "クライアントが『階段を降りる時に膝が痛い』と相談。最も適切な評価視点はどれか。",
    choices: [
      "気にせず階段昇降を継続",
      "下り時の膝関節は屈曲位での荷重(エキセントリック収縮)が主で、大腿四頭筋・大臀筋の制御不足が痛みに関わることが多い。フォーム評価と医療相談を促す",
      "階段を完全に避ける",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "下り階段で膝が痛いのは、太ももとお尻のブレーキ筋が弱っている可能性。形を見直して、必要なら医師に相談。",
    explanationTrainer:
      "下りはエキセントリック制御主体。四頭筋・大臀筋の制御不足が痛みに関わる。フォーム+ROM+痛み評価+医療相談。",
    explanationExam:
      "症状の解釈。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "極端",
      "倫理問題",
    ],
    trapPoint: "エキセントリック制御。",
    relatedMuscles: ["大腿四頭筋", "大臀筋"],
    relatedExercises: [],
    relatedTerms: ["下り階段"],
    tags: ["safety", "form"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-556",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question:
      "肩甲骨の『下方回旋』を主動的に行う筋として最も適切でないのはどれか。",
    choices: [
      "菱形筋",
      "小胸筋",
      "肩甲挙筋(下方繊維関与)",
      "前鋸筋下部",
    ],
    correctIndex: 3,
    explanationElementary:
      "前鋸筋(下部繊維)は『上方回旋』が主で、下方回旋ではない。",
    explanationTrainer:
      "肩甲骨下方回旋は菱形筋・小胸筋・肩甲挙筋等が関与。前鋸筋下部繊維は上方回旋に主に関与。",
    explanationExam:
      "肩甲骨運動。",
    whyOtherChoicesAreWrong: [
      "該当",
      "該当",
      "該当",
      "(正解)該当しない",
    ],
    trapPoint: "上方回旋との区別。",
    relatedMuscles: ["菱形筋", "前鋸筋"],
    relatedExercises: [],
    relatedTerms: ["下方回旋"],
    tags: ["anatomy", "joint_action"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-557",
    chapterId: "c-2",
    lessonId: "l-2-1",
    type: "term",
    question:
      "末梢神経が伝える信号として最も適切な組み合わせはどれか。",
    choices: [
      "感覚情報のみ",
      "感覚情報(脳へ)+運動指令(脳から筋へ)+自律神経の調節情報を双方向に伝える",
      "運動指令のみ",
      "信号は伝えない",
    ],
    correctIndex: 1,
    explanationElementary:
      "神経は『感じる情報』『動かす指令』『内臓の調節』を行き来させる電線。",
    explanationTrainer:
      "末梢神経は求心性(感覚)・遠心性(運動)・自律神経の3系統で双方向情報伝達を担う。",
    explanationExam:
      "神経の基本。",
    whyOtherChoicesAreWrong: [
      "片寄り",
      "(正解)",
      "片寄り",
      "誤情報",
    ],
    trapPoint: "神経機能の全体像。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["求心性", "遠心性"],
    tags: ["anatomy"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-558",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "高強度運動後の『血中乳酸ピーク』が起こるタイミングとして最も適切なのはどれか。",
    choices: [
      "運動開始直後",
      "運動終了後の3〜5分頃にピークに達することが多い(運動中ではなく直後)",
      "翌日",
      "ピークはない",
    ],
    correctIndex: 1,
    explanationElementary:
      "乳酸は運動中ではなく、終わった直後3〜5分頃が一番多くなる。",
    explanationTrainer:
      "高強度運動の血中乳酸は運動終了後3〜5分でピーク。組織からの放出と血液濃度の動態の遅れによる。",
    explanationExam:
      "乳酸動態。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "タイミングの理解。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["乳酸ピーク"],
    tags: ["physiology"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-559",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "可動域(ROM)の改善に必要な期間として最も妥当な目安はどれか(継続的介入での)。",
    choices: [
      "1日",
      "数週〜数ヶ月の継続的介入が必要。短期間で劇的に変わる訳ではない",
      "1秒",
      "一生変わらない",
    ],
    correctIndex: 1,
    explanationElementary:
      "柔軟性は『数週〜数ヶ月』で変わる。1日では変わらない。",
    explanationTrainer:
      "ROM改善は数週〜数ヶ月の継続的介入が必要。短期介入での即時変化は限定的。",
    explanationExam:
      "適応期間。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "適応期間の現実性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ROM改善"],
    tags: ["flexibility"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-560",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントが安静時心拍数50bpm(運動歴あり)と申告。最も適切な解釈はどれか。",
    choices: [
      "異常で危険",
      "運動歴のあるクライアントの低いRHRは生理的徐脈の可能性が高い(心血管適応の結果)。症状無しなら正常範囲",
      "完全異常",
      "RHRは無意味",
    ],
    correctIndex: 1,
    explanationElementary:
      "運動を続けている人は安静時心拍が低い=心臓が強い証拠。",
    explanationTrainer:
      "運動歴者の低RHR(40〜60bpm)は生理的徐脈で心血管適応のサイン。症候性なら別評価。",
    explanationExam:
      "RHR解釈。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "適応との区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["生理的徐脈"],
    tags: ["physiology", "assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-561",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "exercise_analysis",
    question:
      "ローイング系種目で『肩甲骨だけを動かして肘は動かさない』エクササイズの目的として最も適切なのはどれか。",
    choices: [
      "上腕二頭筋の強化",
      "肩甲骨の動き(内転・下制)の意識化+菱形筋・僧帽筋中下部の活性化(エンドレンジ強化)",
      "膝の強化",
      "心肺強化",
    ],
    correctIndex: 1,
    explanationElementary:
      "肘を動かさず肩甲骨だけ動かす種目は『肩甲骨の動かし方を覚える』ためのもの。",
    explanationTrainer:
      "Scapular Retraction系種目は肩甲骨運動の意識化+菱形筋・僧帽筋中下部活性化。広背筋ローイングの前段階教育に有用。",
    explanationExam:
      "種目目的。",
    whyOtherChoicesAreWrong: [
      "別領域",
      "(正解)",
      "別領域",
      "別領域",
    ],
    trapPoint: "教育目的種目。",
    relatedMuscles: ["菱形筋", "僧帽筋"],
    relatedExercises: [],
    relatedTerms: ["肩甲骨内転"],
    tags: ["form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-562",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "未成年クライアントの保護者同伴セッションでの最も適切な対応原則はどれか。",
    choices: [
      "本人の意思を無視",
      "保護者の同意+未成年本人の希望の両方を尊重。指導は本人主体で行い、保護者は安全管理上の同席として位置づける",
      "保護者を無視",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "親と本人の両方を大事にする。指導は本人を中心に。",
    explanationTrainer:
      "未成年指導は保護者同意+本人の意思尊重の両立。本人主体+保護者の安全管理同席が現場運用。",
    explanationExam:
      "未成年×保護者。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "倫理問題",
      "倫理問題",
    ],
    trapPoint: "両者尊重。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["未成年"],
    tags: ["ethics", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-533",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "term",
    question:
      "プッシュアップで体を持ち上げる際、人体のてこのタイプとして最も適切なのはどれか。",
    choices: [
      "第1のてこ",
      "第2のてこ(支点=つま先、荷重=体重、力点=肩の押す力)で機械的有利",
      "第3のてこ",
      "てこは関係しない",
    ],
    correctIndex: 1,
    explanationElementary:
      "プッシュアップは『支点-荷重-力点』の順番で、第2のてこに近い構造。",
    explanationTrainer:
      "プッシュアップは閉鎖性運動連鎖で、つま先支点・体重荷重・上肢の押す力(力点)で第2のてこ様の構造を取る。",
    explanationExam:
      "てこ分類の応用。",
    whyOtherChoicesAreWrong: [
      "シーソー型は別系",
      "(正解)",
      "支点-力点-荷重ではない",
      "誤情報",
    ],
    trapPoint: "プッシュアップの構造分析。",
    relatedMuscles: [],
    relatedExercises: ["プッシュアップ"],
    relatedTerms: ["てこ"],
    tags: ["biomechanics"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-534",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "program_design",
    question:
      "クールダウンでの静的ストレッチの推奨保持時間として最も適切なのはどれか(回復目的)。",
    choices: [
      "1秒",
      "1部位あたり15〜30秒×1〜2セット、痛みのない範囲で",
      "5分連続",
      "ストレッチは省略",
    ],
    correctIndex: 1,
    explanationElementary:
      "クールダウンのストレッチは15〜30秒×1〜2回、痛みのない範囲で。",
    explanationTrainer:
      "クールダウンの静的ストレッチは1部位15〜30秒×1〜2セットが現場的に一般的。柔軟性向上目的なら独立セッションで長時間。",
    explanationExam:
      "保持時間の目的別差。",
    whyOtherChoicesAreWrong: [
      "短すぎ",
      "(正解)",
      "長すぎ",
      "省略不適",
    ],
    trapPoint: "目的別保持時間。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クールダウン", "静的ストレッチ"],
    tags: ["flexibility", "warmup"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-535",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question:
      "クレアチンサプリメントの一般的な使用方法として最も適切なのはどれか。",
    choices: [
      "1回100gを摂取",
      "毎日3〜5g程度の継続摂取が一般的。負荷期(loading)として一時的に20g/日を5〜7日設定する選択肢もある",
      "薬として処方",
      "脂肪燃焼剤として使用",
    ],
    correctIndex: 1,
    explanationElementary:
      "クレアチンは『毎日3〜5g』が定番。最初の1週間だけ多めに摂る方法もある。",
    explanationTrainer:
      "クレアチンモノハイドレートは一般推奨3〜5g/日の継続摂取。負荷期20g/日×5〜7日後に維持期3〜5gも選択肢。",
    explanationExam:
      "サプリ用法。",
    whyOtherChoicesAreWrong: [
      "過剰",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "クレアチン用法。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クレアチン"],
    tags: ["nutrition"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-536",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "クライアントが筋肥大目的で『8〜12回×3セット』を選択。重量設定の目安として最も適切なのはどれか。",
    choices: [
      "1RMの95%",
      "1RMの65〜80%相当で、最終セットで目標レップを完遂できるが余力1〜2レップ程度の重量",
      "10kg固定",
      "重量設定は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "筋肥大は『8〜12回が限界に近づく重さ』。あと1〜2回できるくらいの余力を残す。",
    explanationTrainer:
      "筋肥大は1RM65〜80%相当、RIR(残レップ)1〜2が現場的目安。",
    explanationExam:
      "重量設定。",
    whyOtherChoicesAreWrong: [
      "過剰",
      "(正解)",
      "個別性無視",
      "誤情報",
    ],
    trapPoint: "RIR概念。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["1RM", "RIR"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-537",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "セッション中、クライアントが『右肩を脱臼したことがある』と途中で申告。最も適切な対応はどれか。",
    choices: [
      "気にせず継続",
      "現在実施中・予定の種目を見直し、肩関節への高負荷種目は中止し、医師の運動許可を確認できるまでは肩関節への過度なROM・荷重を避ける",
      "脱臼を無視",
      "強い負荷で耐性を作る",
    ],
    correctIndex: 1,
    explanationElementary:
      "肩脱臼の既往は途中でも分かったら即対応。肩への大きな負荷を避けて、医師の許可を取る。",
    explanationTrainer:
      "脱臼既往は再脱臼リスク。肩への高負荷・極端ROMを避け、医師許可確認まで安全側に切替。",
    explanationExam:
      "途中申告の対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "既往の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["脱臼", "再脱臼"],
    tags: ["safety"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-538",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントの再評価で『パフォーマンスは上がったが、本人の主観評価は低い』ギャップが見られる。最も適切な対応はどれか。",
    choices: [
      "客観値だけ重視",
      "客観改善と主観のギャップ要因(期待値・比較対象・感情・疲労)を聴取し、客観成果の共有+本人の主観体験への共感+目標再調整の提案",
      "主観を全否定",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "数字は良くなったのに本人が満足してない時は、なぜか聞いて気持ちに寄り添う。",
    explanationTrainer:
      "客観-主観ギャップは期待値・比較・感情・疲労等の要因が複合。聴取+成果共有+共感+目標再調整で対応。",
    explanationExam:
      "対話の質。",
    whyOtherChoicesAreWrong: [
      "片寄り",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "主観の尊重。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["主観評価"],
    tags: ["communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-539",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『運動しないと罪悪感を覚える』と訴え、休養日にも軽い運動を強迫的に行っている。最も適切な対応はどれか。",
    choices: [
      "もっと運動を増やす",
      "強迫的運動は『運動依存』の可能性を考慮し、計画的休養の意義を共有。継続する場合は医療・心理職への紹介ルートを案内",
      "本人を放置",
      "完全に運動禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "休んでも罪悪感が出るくらいなら『運動依存』のサインかも。休む大切さを伝え、必要なら専門家へ。",
    explanationTrainer:
      "強迫的運動は運動依存(Exercise Addiction)の可能性。休養の意義共有+心理職紹介ルート準備。",
    explanationExam:
      "依存兆候。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "支援放棄",
      "極端",
    ],
    trapPoint: "依存への配慮。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["運動依存"],
    tags: ["safety", "communication"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-540",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "case_study",
    question:
      "デッドバグで腰が床から離れる代償が出る場合、最も適切な段階法はどれか。",
    choices: [
      "そのまま継続",
      "両手のみ動かす(脚は静止)→両脚のみ動かす(手は静止)→対側同時、の順で段階化し、各段で腰の床密着を維持できる範囲を確認",
      "急に対側同時で大きく動かす",
      "デッドバグを永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "腰が浮く時は『手だけ→脚だけ→両方』の順に少しずつ難度を上げる。",
    explanationTrainer:
      "デッドバグの腰浮き代償は段階法で軽減。手のみ→脚のみ→対側同時の漸進で腹圧維持を身体化。",
    explanationExam:
      "段階法。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "段階化。",
    relatedMuscles: ["腹横筋", "腹直筋"],
    relatedExercises: ["デッドバグ"],
    relatedTerms: ["段階法"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-541",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "クライアントが『撮影した動画を友人に見せてもいいですか?』と尋ねた。最も適切な対応はどれか。",
    choices: [
      "全て可",
      "他クライアントが映り込んでいない・施設の写り込みがない・本人だけのコンテンツであれば本人の判断で可。マナーへの注意を共有",
      "全て禁止",
      "対応しない",
    ],
    correctIndex: 1,
    explanationElementary:
      "自分だけが映っている動画なら本人の判断でOK。他の人や施設が映っている場合は注意。",
    explanationTrainer:
      "本人コンテンツの拡散は本人判断尊重。他者・施設映り込み時は事業所方針・他者同意が前提。",
    explanationExam:
      "個人コンテンツ。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "極端",
      "対応不足",
    ],
    trapPoint: "拡散の境界。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プライバシー"],
    tags: ["ethics"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-542",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "本番試験の前日にすべき準備として最も適切なのはどれか。",
    choices: [
      "徹夜で問題集",
      "重要度Aの要点整理+早寝+持ち物確認+試験会場までの経路確認。新規範囲には手を出さない",
      "新規範囲を一気に詰め込む",
      "酒を飲んでリラックス",
    ],
    correctIndex: 1,
    explanationElementary:
      "試験前日は『要点整理+早寝+持ち物+経路』。新しい範囲はやらない。",
    explanationTrainer:
      "前日は重要度Aの要点整理・コンディション・持ち物・経路確認が王道。新規範囲は不安を増やすため避ける。",
    explanationExam:
      "受験前日。",
    whyOtherChoicesAreWrong: [
      "コンディション低下",
      "(正解)",
      "不安増加",
      "翌日に影響",
    ],
    trapPoint: "前日の過ごし方。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["前日準備"],
    tags: ["meta"],
    difficulty: 1,
    importance: "B",
  },
  {
    id: "q-mix-523",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "term",
    question: "第2のてこの代表的な人体例として最も適切なのはどれか。",
    choices: [
      "肘屈曲(上腕二頭筋)",
      "つま先立ち(足底屈、支点=指関節、荷重=体重、力点=アキレス腱)",
      "肩関節挙上",
      "膝伸展",
    ],
    correctIndex: 1,
    explanationElementary:
      "つま先立ちは『支点-荷重-力点』の順番=第2のてこ。少ない力で持ち上げられる。",
    explanationTrainer:
      "第2のてこ(支点-荷重-力点)の代表は足関節底屈時のつま先立ち。機械的有利でモーメントアームが大きく取れる。",
    explanationExam:
      "てこ第1/2/3の例。",
    whyOtherChoicesAreWrong: [
      "第3のてこ",
      "(正解)",
      "第3のてこ",
      "第3のてこ",
    ],
    trapPoint: "第2のてこの稀少例。",
    relatedMuscles: ["腓腹筋", "ヒラメ筋"],
    relatedExercises: ["カーフレイズ"],
    relatedTerms: ["第2のてこ"],
    tags: ["biomechanics"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-524",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question: "PNFの『CRAC(Contract-Relax-Agonist-Contract)』法の特徴として最も適切なのはどれか。",
    choices: [
      "拮抗筋のみ収縮",
      "対象筋を等尺性収縮→弛緩→主動側を収縮させて伸長範囲を拡大(相互抑制を利用)",
      "反動を使って伸ばす",
      "完全静止のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "CRACは『伸ばしたい筋肉を一度縮める→ゆるめる→反対側を縮めて更に伸ばす』のやり方。",
    explanationTrainer:
      "CRAC法: 対象筋の等尺性収縮→弛緩→主動側の収縮で相互抑制を利用しROM拡大。PNFの主要手技の一つ。",
    explanationExam:
      "PNF手法。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "別概念",
      "別概念",
    ],
    trapPoint: "CRACの仕組み。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["CRAC", "相互抑制"],
    tags: ["flexibility"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-525",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "SMART目標の『R(Relevant)』を確認する質問として最も適切なのはどれか。",
    choices: [
      "『何kg減らしますか?』",
      "『なぜこの目標が本人にとって大事なのですか? 達成したら生活がどう変わりますか?』",
      "『いつまでにやりますか?』",
      "『具体的にどの部位ですか?』",
    ],
    correctIndex: 1,
    explanationElementary:
      "Relevantは『なぜ大事か』『達成したら何が変わるか』を聞くこと。",
    explanationTrainer:
      "Relevance確認は本人の価値観・意味づけを掘る質問。Why+生活変化の具体化で内発的動機が立ち上がる。",
    explanationExam:
      "SMART要素確認。",
    whyOtherChoicesAreWrong: [
      "Measurable",
      "(正解)",
      "Time-bound",
      "Specific",
    ],
    trapPoint: "R確認の本質。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Relevant", "内発的動機"],
    tags: ["goal", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-526",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが施設外で事故。トレーナーへの法的責任が問われ得るケースはどれか。",
    choices: [
      "施設外で本人が完全な私的活動中の事故",
      "セッション後に『家でも今日のメニューをやってみて』と特定指示を出し、自宅で同じ種目中に事故が起きた場合(指導範囲の延長と解釈される可能性)",
      "クライアントの旅行中の事故",
      "別ジムでの事故",
    ],
    correctIndex: 1,
    explanationElementary:
      "『家でもやって』と指示した運動で家で事故が起きると、責任を問われる可能性がある。",
    explanationTrainer:
      "セッション外でも具体的指示を出した場合、指導範囲の延長として責任が及ぶ可能性。指示時は安全配慮を文書化推奨。",
    explanationExam:
      "指導範囲の延長。",
    whyOtherChoicesAreWrong: [
      "対象外",
      "(正解)",
      "対象外",
      "対象外",
    ],
    trapPoint: "指示範囲の責任。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["指導範囲", "過失"],
    tags: ["legal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-527",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "ベンチプレスでバーが胸の上で止まる(挙上不可)状況になった。スポッターの最適な行動はどれか。",
    choices: [
      "そのまま放置",
      "両手でバーを抱え、クライアントと声を合わせてラックへ戻す。一人で持ち上げない、無理せず安全位置確保",
      "クライアントを離れる",
      "片手だけで持ち上げる",
    ],
    correctIndex: 1,
    explanationElementary:
      "挙上不可の時は両手でしっかり、声を合わせてラックに戻す。",
    explanationTrainer:
      "スティック時の救助は両手+声合わせでラックリターンが安全。片手・単独挙上はリスク。",
    explanationExam:
      "救助手順。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "倫理問題",
      "リスク",
    ],
    trapPoint: "両手×声合わせ。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["スポッター救助"],
    tags: ["safety", "spotting"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-528",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "重要度Aで80%超え、Bで65%、Cで40%の状態で本番想定100問模試に挑むタイミングとして最も妥当なのはどれか。",
    choices: [
      "Cを80%にしてから",
      "重要度A基準を満たしていれば本番模試に挑むタイミングとして妥当。Bを並走強化し、Cは余裕があれば対応",
      "全てA基準",
      "受験中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "重要度Aが80%超えていれば、本番想定模試に挑むタイミング。Bは並走で。",
    explanationTrainer:
      "合格圏は重要度A80%が目安。本番模試挑戦のタイミング判断は『A達成+B強化中』で妥当。",
    explanationExam:
      "受験タイミング判断。",
    whyOtherChoicesAreWrong: [
      "過剰",
      "(正解)",
      "過剰",
      "極端",
    ],
    trapPoint: "判断基準。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["重要度A", "本番模試"],
    tags: ["meta"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-529",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントが評価結果に対し『年齢の割に低くて落ち込む』と発言した。最も適切な対応はどれか。",
    choices: [
      "他者と比較して励ます",
      "現在地を出発点として尊重し、4〜8週後の再評価で見える改善幅を共有。年代別ノルム値は参考程度に位置づけて、本人の経時改善に焦点",
      "本人を非難",
      "セッションを終了",
    ],
    correctIndex: 1,
    explanationElementary:
      "今の数値より『次の自分との比較』を大事にする。",
    explanationTrainer:
      "ノルム値は参考にとどめ、本人の経時改善に焦点。心理的支援+具体的再評価予定の共有。",
    explanationExam:
      "心理配慮。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "自己比較。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ノルム値"],
    tags: ["communication", "assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-530",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "case_study",
    question:
      "クライアントがトレーナーの言動に対しハラスメントの可能性を訴えた。最も適切な対応はどれか。",
    choices: [
      "本人の感じ方を否定",
      "感じ方を受け止めて謝罪し、事業所の苦情処理プロセスに従って対応。担当変更も含めた選択肢を提示。守秘と公正な調査を保証",
      "セッションを中止し放置",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "本人の感じ方を受け止めて謝罪。会社のルールに沿って公正に対応する。",
    explanationTrainer:
      "ハラスメント訴えは本人の感じ方尊重+謝罪+事業所プロセス遵守+選択肢提示+守秘+公正調査が原則。",
    explanationExam:
      "倫理応対。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "感じ方の尊重。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ハラスメント"],
    tags: ["ethics", "communication"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-531",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "クライアントが『減量中も外食は必要』と訴える。最も適切な助言はどれか。",
    choices: [
      "外食を完全禁止",
      "外食を生活の一部として受け入れ、注文選択(高タンパク・野菜多め・調理法選択)・量調整(ハーフサイズ等)・頻度の合意でカロリー収支を維持",
      "減量を諦める",
      "外食=失敗と断じる",
    ],
    correctIndex: 1,
    explanationElementary:
      "外食を禁止しない。注文の選び方を工夫すれば減量と両立できる。",
    explanationTrainer:
      "外食禁止は持続性を損ねる。注文選択・量調整・頻度合意で収支管理を実装する現実的アプローチ。",
    explanationExam:
      "現実的な栄養助言。",
    whyOtherChoicesAreWrong: [
      "持続性損失",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "現実的な助言。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["外食", "カロリー収支"],
    tags: ["nutrition", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-532",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "プログラム設計で『可逆性』『漸進性』『個別性』のうち最も対立しやすい原則の組み合わせはどれか(現場運用上)。",
    choices: [
      "可逆性と漸進性",
      "個別性と効率性(画一化された一般プロトコルを使う場合、個別最適化との対立が生じる)",
      "可逆性と特異性",
      "対立は存在しない",
    ],
    correctIndex: 1,
    explanationElementary:
      "現場では『一律のメニュー』と『一人ずつ最適化』が対立しやすい。",
    explanationTrainer:
      "プログラム原則の現場運用では、画一化された効率と個別最適化の対立が頻出。原則同士の優先順位を本人ニーズで決定。",
    explanationExam:
      "原則の運用。",
    whyOtherChoicesAreWrong: [
      "対立小",
      "(正解)",
      "対立小",
      "誤情報",
    ],
    trapPoint: "原則の現場運用。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["個別性"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "C",
  },
  {
    id: "q-mix-513",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "exercise_analysis",
    question:
      "ラットプルダウンで肘を体の前に出しすぎる(肘が体の前面に到達)フォームの最も適切な修正はどれか。",
    choices: [
      "更に前に出す",
      "肘を体側のポケットに向かって引きおろす意識を強め、肘が体幹のラインを超えないようストップポジションを設定",
      "重量を倍に",
      "種目を中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "肘が前に行きすぎると広背筋に乗らない。体の横で止める意識で。",
    explanationTrainer:
      "肘前突は広背筋の有効収縮を失う。肘を体側ポケット方向にリードし体幹ラインで止める。",
    explanationExam:
      "終末肢位の制御。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "肘の終末位置。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["ラットプルダウン"],
    relatedTerms: ["終末肢位"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-514",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "term",
    question:
      "アイソメトリック種目(例:プランク)のモーメントアームに関する説明として最も適切なのはどれか。",
    choices: [
      "動かないので関係ない",
      "重力(自重)に対する関節からの垂直距離が静的に存在し、姿勢が崩れるとモーメントアームが増減して負荷が変わる",
      "アイソメトリックでは重力が消える",
      "モーメントアームは0",
    ],
    correctIndex: 1,
    explanationElementary:
      "動かないプランクでも、形が崩れると体への負担が変わる。垂直距離(モーメントアーム)が静的に存在する。",
    explanationTrainer:
      "アイソメトリックでもモーメントアームは静的に存在。姿勢崩壊で関節への負荷が変化する。",
    explanationExam:
      "アイソメトリックの理解。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "アイソメトリックの誤解。",
    relatedMuscles: [],
    relatedExercises: ["プランク"],
    relatedTerms: ["アイソメトリック", "モーメントアーム"],
    tags: ["biomechanics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-515",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "case_study",
    question:
      "クライアントが『プロテインの種類が多くて選べない』と相談。最も適切な助言はどれか。",
    choices: [
      "特定銘柄のみ推奨",
      "ホエイ/カゼイン/大豆/混合の特性(吸収速度・アレルギー・嗜好)を説明し、本人の食生活・嗜好・アレルギー有無で選択を一緒に検討",
      "全種類を毎日摂取",
      "プロテインは不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "プロテインは『種類の特徴』を理解して、自分の好み・アレルギーで選ぶ。",
    explanationTrainer:
      "プロテイン選択は吸収速度・アレルギー・嗜好・予算で個別決定。一律推奨は不適切。",
    explanationExam:
      "選択支援。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "過剰",
      "断定不可",
    ],
    trapPoint: "個別選択。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プロテイン種類"],
    tags: ["nutrition"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-516",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "ピリオダイゼーションの『線形(リニア)』と『非線形(アンジュレーティング)』の違いとして最も適切なのはどれか。",
    choices: [
      "両者は同一",
      "線形は中長期に強度漸増+量漸減、非線形は週内や日々で強度・量を変動。前者は初心者向け、後者は中上級者の停滞対策に有効",
      "非線形は無計画",
      "線形は使わない",
    ],
    correctIndex: 1,
    explanationElementary:
      "線形は『少しずつ強くなる』、非線形は『日ごとに強さを変える』。",
    explanationTrainer:
      "線形ピリオは長期で強度漸増+量漸減で初心者の適応に有効。非線形(DUP)は週内・日々の変動で中上級者の停滞対策。",
    explanationExam:
      "ピリオダイゼーション型。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "型の違い。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["線形ピリオ", "非線形ピリオ"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "C",
  },
  {
    id: "q-mix-517",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "腰部脊柱管狭窄症のクライアント。最も避けるべきポジションはどれか。",
    choices: [
      "屈曲位中心の運動",
      "持続的な腰椎過伸展(立位後屈・うつ伏せ反らしのキープ等)",
      "中立位での歩行",
      "座位での上肢運動",
    ],
    correctIndex: 1,
    explanationElementary:
      "脊柱管狭窄症は腰を反らすと症状が悪化しやすい。",
    explanationTrainer:
      "脊柱管狭窄症は腰椎過伸展で症状増悪、屈曲位で軽減することが多い。持続的過伸展ポジションは避ける。",
    explanationExam:
      "病態別禁忌。",
    whyOtherChoicesAreWrong: [
      "推奨側",
      "(正解)",
      "推奨側",
      "推奨側",
    ],
    trapPoint: "病態の理解。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["脊柱管狭窄症", "過伸展"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-518",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "case_study",
    question:
      "クライアントが『前屈で床に手をつくのが恥ずかしい』と訴え柔軟性を強化したい。最も適切な対話アプローチはどれか。",
    choices: [
      "他人と比較して励ます",
      "本人の現状を尊重しつつ、柔軟性は『他者比較』より『自分の経時改善』が継続性に効くと共有。週単位の小さな改善目標で支援",
      "床に手をつくまで強引に",
      "柔軟性訓練を放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "他の人と比べず『先週より柔らかい』を目標に、少しずつ。",
    explanationTrainer:
      "他者比較を避け経時自己比較で動機維持。小さな改善目標で実装可能性向上。",
    explanationExam:
      "心理配慮。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "リスク",
      "支援放棄",
    ],
    trapPoint: "比較の質。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["経時改善"],
    tags: ["communication", "flexibility"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-519",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "周径囲測定でクライアントが『その場で恥ずかしいので測定を断りたい』と希望。最も適切な対応はどれか。",
    choices: [
      "強制的に測定",
      "本人の意思を尊重して測定を見送り、代替指標(写真・体感・パフォーマンス・BIA等)で進捗を追う。プライバシー配慮を共有",
      "測定なしで進捗追跡不可と断言",
      "セッションを終了",
    ],
    correctIndex: 1,
    explanationElementary:
      "嫌だと言われたら無理に測らない。他の指標で進捗を見る。",
    explanationTrainer:
      "本人の意思尊重が最優先。代替指標で進捗追跡可能。プライバシー配慮の文化を共有。",
    explanationExam:
      "意思尊重×指標。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "誤情報",
      "支援放棄",
    ],
    trapPoint: "意思尊重。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プライバシー"],
    tags: ["ethics", "assessment", "female_bodymake"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-520",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『毎日のフィードバックがほしい』とトレーナーへの依存的要望を示す。最も適切な対応はどれか。",
    choices: [
      "全て対応",
      "業務範囲(セッション時間内+所定の連絡手段+対応時間帯)を再確認しつつ、本人の自己評価力を育てる質問・記録方法を提案して自立を支援",
      "完全拒否",
      "SNSで対応",
    ],
    correctIndex: 1,
    explanationElementary:
      "毎日フィードバックは現実的でないので、自分で振り返れる方法を一緒に考える。",
    explanationTrainer:
      "境界線維持+自己評価力育成で自立支援。業務範囲明示と質問・記録による自律性向上。",
    explanationExam:
      "境界×自立支援。",
    whyOtherChoicesAreWrong: [
      "境界崩壊",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "依存の中和。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["自己評価", "境界線"],
    tags: ["communication", "ethics"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-521",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが『他のトレーナーから違うアドバイスをもらった』と相談。最も適切な対応はどれか。",
    choices: [
      "他トレーナーを強く批判",
      "現在の指導の根拠(目的・科学的背景・本人の状態)を客観的に共有し、最終判断は本人に委ねる姿勢を見せる",
      "そのまま否定",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "他のアドバイスを否定せず、なぜこの指導なのかを丁寧に説明する。",
    explanationTrainer:
      "他者意見との相違は否定より根拠提示で対応。本人の自律的判断を尊重する姿勢が信頼形成。",
    explanationExam:
      "比較対応の倫理。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "対話放棄",
      "支援放棄",
    ],
    trapPoint: "根拠提示。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["根拠提示"],
    tags: ["ethics", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-522",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "スポッターが補助した際にクライアントが『自力でできなかった』と気落ちした。最も適切な声かけはどれか。",
    choices: [
      "『弱いから諦めましょう』",
      "『今日の挑戦自体に価値がある。今日は補助が必要だった、次の段階(重量・回数・補助頻度)を一緒に決めよう』と意義づけと次の計画を共有",
      "完全無視",
      "セッションを終了",
    ],
    correctIndex: 1,
    explanationElementary:
      "『失敗』と感じている時は『挑戦の価値』を伝えて、次の小さな目標を一緒に決める。",
    explanationTrainer:
      "補助使用は失敗ではなく次へのステップ。心理的安全と次計画の共有でモチベ維持。",
    explanationExam:
      "心理支援。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "意義づけ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["心理支援"],
    tags: ["communication", "spotting"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-503",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "ヒップスラスト用のベンチ高さが低すぎる場合の影響として最も適切なのはどれか。",
    choices: [
      "影響はない",
      "可動範囲が制限され、大臀筋への伸長刺激が不十分になりやすい。膝の角度を90度付近に保てる高さに調整",
      "可動が増える",
      "大臀筋に効きすぎる",
    ],
    correctIndex: 1,
    explanationElementary:
      "ベンチが低すぎると動く範囲が狭くなる。膝が90度くらいになる高さに合わせる。",
    explanationTrainer:
      "ベンチ低位置は股関節伸展ROM不足→大臀筋伸長刺激の損失。膝90度付近を目安に調整。",
    explanationExam:
      "セットアップの影響。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "セットアップの影響。",
    relatedMuscles: ["大臀筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["ROM"],
    tags: ["form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-504",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "ベンチプレスのアーチ(腰部・胸椎の自然な反り)を作る目的として最も適切なのはどれか。",
    choices: [
      "派手に見せるため",
      "肩甲帯の安定と肩関節への過度な負担軽減、ベンチプレスのバー軌道の安定化に寄与する。過度な腰部過伸展は避ける",
      "腰を痛める",
      "全員に必須",
    ],
    correctIndex: 1,
    explanationElementary:
      "ベンチプレスの軽いアーチは肩を守って動きを安定させる。やりすぎると腰を痛める。",
    explanationTrainer:
      "適度なアーチは肩甲帯安定と肩関節保護、軌道安定化に寄与。過度な腰部過伸展は腰部負担増。",
    explanationExam:
      "アーチの目的。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "断定不可",
    ],
    trapPoint: "アーチの意義。",
    relatedMuscles: ["大胸筋"],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["アーチ"],
    tags: ["form", "biomechanics"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-505",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "ビタミンとミネラルの一般的役割として最も適切でないのはどれか。",
    choices: [
      "代謝補酵素",
      "免疫機能のサポート",
      "骨・血液成分の構成",
      "筋線維の主構成成分",
    ],
    correctIndex: 3,
    explanationElementary:
      "ビタミン・ミネラルは『体の調子を整える助け』。筋肉そのものの材料ではない。",
    explanationTrainer:
      "ビタミン・ミネラルは代謝補酵素・免疫・骨血液構成・酵素活性化等。筋構成基質ではない。",
    explanationExam:
      "栄養素役割。",
    whyOtherChoicesAreWrong: [
      "該当",
      "該当",
      "該当",
      "(正解)該当しない",
    ],
    trapPoint: "役割の区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ビタミン", "ミネラル"],
    tags: ["nutrition"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-506",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "クライアントが『連続2日休んでしまった』と落ち込んでいる。最も適切な対応はどれか。",
    choices: [
      "厳しく叱責",
      "週単位での頻度確保が重要なことを伝え、残りの曜日で計画を立て直す。連続休暇=失敗ではない継続観を共有",
      "完全停止",
      "本人を諦める",
    ],
    correctIndex: 1,
    explanationElementary:
      "2日休んでも大丈夫。週単位で頻度を保てればOK。",
    explanationTrainer:
      "週単位での頻度確保が継続性の核。連続休暇を失敗視せず、残りで再計画。心理的継続支援。",
    explanationExam:
      "継続観。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "再計画の柔軟性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["週単位頻度"],
    tags: ["program_design", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-507",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "セッション中、激しい雷雨で建物の停電が発生した。最も適切な対応はどれか。",
    choices: [
      "そのままセッション継続",
      "運動を中止し、暗所での移動リスクを考慮しクライアントを安全な場所で待機させる。施設の緊急対応計画に従う",
      "全力でダッシュ",
      "扉を全部開ける",
    ],
    correctIndex: 1,
    explanationElementary:
      "停電したら止めて、安全な場所で待機。施設のルールに従う。",
    explanationTrainer:
      "停電・災害時はEAPに従い、運動中止+安全確保。暗所での移動・機材の落下リスクを管理。",
    explanationExam:
      "施設緊急時対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "意味なし",
      "意味なし",
    ],
    trapPoint: "緊急時の判断。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["EAP", "停電対応"],
    tags: ["safety", "emergency"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-508",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "case_study",
    question:
      "クライアントが『心拍ゾーンに入りにくい(目標心拍まで上がらない)』と訴える。最も適切な評価はどれか。",
    choices: [
      "怠慢と決めつける",
      "服薬(β遮断薬等)・基礎体力・心理状態・装着位置エラー・温熱環境を確認。投薬影響の場合は医師相談",
      "強度を倍に",
      "心拍管理を放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "心拍が上がりにくい時は、薬・体力・装着・環境を確認。薬の影響なら医師に相談。",
    explanationTrainer:
      "心拍応答低下はβ遮断薬・基礎体力・心理状態・装着エラー・環境が要因。投薬影響時は医師相談+RPE併用。",
    explanationExam:
      "心拍評価。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "リスク",
      "片寄り",
    ],
    trapPoint: "原因の多様性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["β遮断薬", "心拍応答"],
    tags: ["physiology", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-509",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "クライアントの個人情報が紙の問診票で保管されている場合、最も適切な管理として適切でないのはどれか。",
    choices: [
      "施錠可能なキャビネットで保管",
      "アクセス権を最小化",
      "保存期間を定めて期限後はシュレッダー処理",
      "受付カウンターに重ねて置く",
    ],
    correctIndex: 3,
    explanationElementary:
      "紙の問診票は鍵をかけた場所に保管。誰でも見える場所に置くのはダメ。",
    explanationTrainer:
      "紙個人情報は施錠+アクセス制限+保存期間設定+期限後の安全処分が原則。可視場所への放置は管理違反。",
    explanationExam:
      "個人情報管理。",
    whyOtherChoicesAreWrong: [
      "適切",
      "適切",
      "適切",
      "(正解)違反",
    ],
    trapPoint: "管理違反の具体例。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["個人情報"],
    tags: ["legal", "privacy"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-510",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "クライアントがリフティングストラップ(握力補助具)の使用を希望。最も適切な助言はどれか。",
    choices: [
      "全種目で常用を推奨",
      "高重量デッドリフトなど握力が制限因子になる種目で限定使用が現場的に妥当。常時使用は握力の発達を阻害する可能性があるため使い分けを共有",
      "ストラップは禁止",
      "握力強化は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "ストラップは『重い時だけ』。常に使うと握力が育たない。",
    explanationTrainer:
      "ストラップは高重量域で握力が律速因子になる種目で限定使用が一般的。常用は握力発達阻害の可能性。",
    explanationExam:
      "補助具の使い分け。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "断定不可",
      "誤情報",
    ],
    trapPoint: "補助具の運用。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["リフティングストラップ"],
    tags: ["equipment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-511",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "クライアントが『ジムに来るだけで疲れる』と継続困難を訴える。最も適切な対応はどれか。",
    choices: [
      "来店を強制",
      "オンライン指導・自宅トレーニング・出張指導など代替アクセス手段を提案し、本人の生活に合った継続形態を一緒に設計",
      "セッションを終了",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "ジムに来るのが負担なら、家でできる方法やオンラインに切り替える。",
    explanationTrainer:
      "アクセシビリティ問題は代替手段で対応。本人の生活コンテキストに合わせた継続設計。",
    explanationExam:
      "継続支援。",
    whyOtherChoicesAreWrong: [
      "強制",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "形態の柔軟性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["継続性"],
    tags: ["communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-512",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントの体力評価で『他のクライアントと比較してください』と本人が望む。最も適切な対応はどれか。",
    choices: [
      "他クライアントの数値を提示",
      "守秘義務上他者比較データは提供できないことを伝え、本人の経時変化や同年代の一般的目安値との比較を提案",
      "全クライアントのリストを公開",
      "比較を拒否",
    ],
    correctIndex: 1,
    explanationElementary:
      "他の人のデータは出せない。代わりに自分の過去や年代別の目安と比べる。",
    explanationTrainer:
      "他クライアント情報は守秘違反。経時変化や年代別ノルム値との比較で代替提供。",
    explanationExam:
      "守秘×比較希望。",
    whyOtherChoicesAreWrong: [
      "守秘違反",
      "(正解)",
      "違反",
      "支援放棄",
    ],
    trapPoint: "守秘×ニーズ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["守秘", "ノルム値"],
    tags: ["ethics", "assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-493",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "クライアントが『スクワットの可動域は深い方がいいって聞きました』と質問した。最も適切な回答はどれか。",
    choices: [
      "全員フルレンジが必須",
      "深さは骨格(脛骨長・大腿骨頸部角度)・足関節背屈ROM・痛みの有無・目的により最適化されるべきで、無理に深くする必要はない",
      "ハーフレンジが必須",
      "深さは無関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "深さは人によって違う。無理に深くする必要はない。",
    explanationTrainer:
      "スクワット深さは骨格・ROM・痛み・目的で個別最適化。フルレンジ強制は不適。",
    explanationExam:
      "個別性。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "断定不可",
      "誤情報",
    ],
    trapPoint: "全員〇〇を疑う。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["ROM", "個別性"],
    tags: ["form", "myth"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-494",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "case_study",
    question:
      "クライアントが『毎食肉を食べると体に悪い』と信じている。最も適切な助言はどれか。",
    choices: [
      "肯定して肉を完全排除",
      "種類(赤身/加工肉/魚介/植物性)・調理法・全体食事バランスで健康影響は変わる。必要なタンパク質量と多様性の両立を提案",
      "1日10kgの肉を勧める",
      "栄養指導は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "肉は『種類』と『食べ方』で違う。多様な食材を組み合わせる。",
    explanationTrainer:
      "肉の健康影響は種類・調理法・全体バランス依存。一律排除より多様な選択肢提案。",
    explanationExam:
      "栄養助言。",
    whyOtherChoicesAreWrong: [
      "極端",
      "(正解)",
      "極端",
      "支援放棄",
    ],
    trapPoint: "極端な信念の中和。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["タンパク質"],
    tags: ["nutrition"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-495",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "クライアントが『毎日全部位をトレーニングしたい』と希望。最も適切な助言はどれか。",
    choices: [
      "希望通り毎日全身を高強度",
      "回復原則を踏まえ、同部位は48〜72時間の回復間隔を確保。スプリット(部位別)で頻度を確保するか、低強度日と高強度日を分けるアプローチを提案",
      "週1回にする",
      "目標を放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "毎日同じ部位は休めない。スプリットや強度のメリハリで毎日できる組み方に。",
    explanationTrainer:
      "回復原則: 同部位は48〜72時間の回復が一般推奨。希望には部位スプリットor強度メリハリで対応。",
    explanationExam:
      "頻度設計。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "不要",
      "支援放棄",
    ],
    trapPoint: "回復原則。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["回復", "スプリット"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-496",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "セッション中、クライアントが軽い吐気と頭痛を訴え『水分はあまり飲んでいない』と申告。最も適切な対応はどれか。",
    choices: [
      "強度を上げて発汗で解消",
      "運動を中止し涼しい場所で休息、水分補給(必要に応じて電解質)、症状が改善しなければ医療相談を促す",
      "そのまま続行",
      "薬を処方",
    ],
    correctIndex: 1,
    explanationElementary:
      "頭痛+吐気+水分不足は脱水のサインかも。止めて水を飲んで様子を見る。",
    explanationTrainer:
      "頭痛+吐気+水分不足は脱水・熱中症初期の可能性。中止+休息+水分+電解質補給+症状観察+必要時医療相談。",
    explanationExam:
      "症状の解釈。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "職域外",
    ],
    trapPoint: "脱水サイン。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["脱水", "熱中症"],
    tags: ["safety", "emergency"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-497",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが事故時の対応説明を受けず『大丈夫だろう』と思って契約。事故が起きた場合の法的観点はどれか。",
    choices: [
      "問題なし",
      "インフォームドコンセント不備により、過失の『義務違反(Breach)』を構成する可能性があり、トレーナー側の責任が問われる懸念",
      "クライアントの責任のみ",
      "保険で全額カバー",
    ],
    correctIndex: 1,
    explanationElementary:
      "事前の説明を省略すると、事故時にトレーナーの責任が問われやすくなる。",
    explanationTrainer:
      "IC不備は注意義務違反として過失構成要素になりうる。事前説明の記録が法的保護として機能する。",
    explanationExam:
      "ICの法的意義。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "断定不可",
      "誤情報",
    ],
    trapPoint: "IC不備の重さ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["IC", "過失"],
    tags: ["legal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-498",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "1RMに挑戦するクライアントから『スポッターをしてもらえますか?』と頼まれた。最も適切な事前確認はどれか。",
    choices: [
      "確認なしで開始",
      "本人の体調・既往・前回最大値・本日のW-Up状況・想定挙上回数・補助開始タイミングを確認し、合意のうえで開始",
      "重量を倍に増やす",
      "黙って開始",
    ],
    correctIndex: 1,
    explanationElementary:
      "1RM挑戦のサポートは『体調・前回値・準備・補助のタイミング』を全部確認してから。",
    explanationTrainer:
      "1RM挑戦支援は多角的事前確認(体調・既往・前回値・W-Up・想定挙上・補助合図)で安全担保。",
    explanationExam:
      "1RM事前確認。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "事前確認の包括性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["1RM"],
    tags: ["safety", "spotting"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-499",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "case_study",
    question:
      "クライアントが『ストレッチが続かない』と相談。最も適切な助言はどれか。",
    choices: [
      "強制的に毎日30分",
      "実行可能性を高める『習慣化アンカー』(風呂上がり・歯磨き後等)に紐づけ、短時間(5〜10分)で2〜3部位に絞って始める",
      "ストレッチ不要",
      "他人と比較",
    ],
    correctIndex: 1,
    explanationElementary:
      "ストレッチを続けるコツは『毎日やっていること』とセットにすること。短くてOK。",
    explanationTrainer:
      "習慣化アンカー(既存習慣との結合)+短時間+部位絞り込みで実行可能性向上。",
    explanationExam:
      "習慣形成。",
    whyOtherChoicesAreWrong: [
      "強制",
      "(正解)",
      "誤情報",
      "倫理問題",
    ],
    trapPoint: "継続戦略。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["習慣化"],
    tags: ["flexibility", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-500",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントの再評価で『体組成の改善は見られないが、フォームと姿勢が大きく改善』した。最も適切な対応はどれか。",
    choices: [
      "失敗と評価",
      "機能・姿勢の改善を成果として明確に称え、その上で体組成変化の阻害要因(食事・回復・運動量)を一緒に分析",
      "目標を全廃",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "見た目が変わらなくても、姿勢や形が良くなれば大きな成果。一緒に喜んでから次を考える。",
    explanationTrainer:
      "非数値的成果(機能・姿勢)を尊重しモチベーション維持。並走して体組成の阻害要因を多角的に分析。",
    explanationExam:
      "成果評価。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "数値以外の成果。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["機能改善"],
    tags: ["assessment", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-501",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『先生に怒られると思って』正直な体調・食事を申告しないと判明した。最も適切な対応はどれか。",
    choices: [
      "怒り続ける",
      "謝罪を含めて『正直に話してもらえる関係』を再構築する姿勢を伝え、対話の安全性を保証。事実が分からないと安全な指導ができないことも共有",
      "セッションを終了",
      "本人を強く叱責",
    ],
    correctIndex: 1,
    explanationElementary:
      "クライアントが正直に話せない関係は問題。安全に話せる場を作り直す。",
    explanationTrainer:
      "心理的安全性の欠如は指導の質と安全性を損ねる。関係再構築+対話の安全保証+正確情報の必要性共有。",
    explanationExam:
      "関係性管理。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "支援放棄",
      "悪化",
    ],
    trapPoint: "心理的安全性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["心理的安全性"],
    tags: ["communication", "ethics"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-502",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "模試で同じカテゴリの問題を3回連続で間違えた場合、最も適切な学習アクションはどれか。",
    choices: [
      "他のカテゴリに切替",
      "該当カテゴリのレッスンを再読+復習リストで集中復習。間違いの理由分類が同じなら、根本概念から学び直す",
      "模試を中止",
      "本人を諦める",
    ],
    correctIndex: 1,
    explanationElementary:
      "同じ系統で3回連続外したら、レッスンに戻って読み直し、根本から学び直す。",
    explanationTrainer:
      "連続誤答は概念理解不足のシグナル。該当レッスン再読+復習リスト集中+間違い理由分類が一致するなら根本概念から学び直し。",
    explanationExam:
      "学習サイクル。",
    whyOtherChoicesAreWrong: [
      "弱点放置",
      "(正解)",
      "学習停止",
      "倫理問題",
    ],
    trapPoint: "連続誤答=根本に戻る。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["連続誤答"],
    tags: ["meta"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-483",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "肩関節の屈曲180度を達成する時、肩甲胸郭関節が果たす役割として最も適切なのはどれか。",
    choices: [
      "全く動かない",
      "上方回旋により上腕骨の挙上を補完(肩甲上腕リズム約2:1の比率で連動)",
      "下方回旋で挙上を阻害",
      "肩甲骨を固定するだけ",
    ],
    correctIndex: 1,
    explanationElementary:
      "腕を真上に上げる時、肩甲骨も一緒に回って動きを助ける。",
    explanationTrainer:
      "肩屈曲180度では肩甲胸郭関節の上方回旋約60度が必要(肩甲上腕リズム2:1)。これがないとインピンジメント等のリスク増。",
    explanationExam:
      "肩甲上腕リズム。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "不十分",
    ],
    trapPoint: "リズムの理解。",
    relatedMuscles: ["僧帽筋", "前鋸筋"],
    relatedExercises: [],
    relatedTerms: ["肩甲上腕リズム", "上方回旋"],
    tags: ["anatomy", "biomechanics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-484",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "スクワット中に『膝が痛い』との訴え。膝関節評価の優先順位として最も適切なのはどれか。",
    choices: [
      "重量だけを確認",
      "痛みの部位・誘発動作・既往の確認→足関節背屈ROM・股関節屈曲ROM・足部アライメント・スタンスの順で評価→医療相談が必要か判断",
      "膝のみ独立で評価",
      "気にせず続行",
    ],
    correctIndex: 1,
    explanationElementary:
      "膝が痛い時は、足首・股関節・足の形まで上下のつながりを見る。",
    explanationTrainer:
      "膝痛は近位(股)・遠位(足)関節の影響を受ける。痛み評価+背屈ROM+股屈曲ROM+足部+スタンスの順で総合評価。",
    explanationExam:
      "上下リンクの評価。",
    whyOtherChoicesAreWrong: [
      "片寄り",
      "(正解)",
      "片寄り",
      "リスク",
    ],
    trapPoint: "膝単独評価の落とし穴。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["膝痛評価"],
    tags: ["assessment", "form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-485",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "食物繊維の運動・健康への役割として最も適切でないのはどれか。",
    choices: [
      "腸内環境の改善",
      "満腹感持続",
      "血糖値変動の緩和",
      "筋線維の主構成成分",
    ],
    correctIndex: 3,
    explanationElementary:
      "食物繊維は腸内・満腹感・血糖管理に役立つけど、筋肉そのものを作る材料ではない。",
    explanationTrainer:
      "食物繊維は腸内環境・満腹感・血糖変動緩和・コレステロール管理に寄与。筋構成は不可。",
    explanationExam:
      "栄養素役割。",
    whyOtherChoicesAreWrong: [
      "該当",
      "該当",
      "該当",
      "(正解)該当しない",
    ],
    trapPoint: "役割の区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["食物繊維"],
    tags: ["nutrition"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-486",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "クライアントが2週間のオフ(出張・体調不良等)から復帰。最も妥当な復帰プログラムはどれか。",
    choices: [
      "オフ前と全く同じ強度",
      "オフ前の50〜70%の強度で開始し、1〜2週で漸進。フォーム再確認+疲労感を見ながら通常レベルへ復帰",
      "オフ前を超える強度に挑戦",
      "復帰を更に1ヶ月遅らせる",
    ],
    correctIndex: 1,
    explanationElementary:
      "休み明けはいつもの50〜70%から。少しずつ戻す。",
    explanationTrainer:
      "ブランク復帰は可逆性原則を踏まえ50〜70%強度で開始、1〜2週で漸進。フォーム再確認と疲労管理を併用。",
    explanationExam:
      "復帰プログラム。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "支援放棄",
    ],
    trapPoint: "復帰の段階性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["可逆性", "復帰"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-487",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "高齢者のバランス訓練で取り入れるべき要素として最も適切な組合せはどれか。",
    choices: [
      "高強度ジャンプのみ",
      "片脚立ち・ヒールトゥウォーク・タンデム立位等の段階的バランス課題+下肢筋力訓練+認知課題(注意分散)の併用",
      "完全な静止のみ",
      "プライオメトリック多用",
    ],
    correctIndex: 1,
    explanationElementary:
      "高齢者の転倒予防は『バランス+筋トレ+頭を使う課題』の組合せ。",
    explanationTrainer:
      "転倒予防は静的バランス・動的バランス・下肢筋力・認知タスク併用が効果的。プライオは段階導入。",
    explanationExam:
      "包括的アプローチ。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "限定的",
      "リスク",
    ],
    trapPoint: "多面アプローチ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["バランス訓練"],
    tags: ["special_population", "program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-488",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "セッション中に動画を撮影したクライアントが『SNSに勝手に投稿』する可能性がある場合の最も適切な対応はどれか。",
    choices: [
      "投稿を強制禁止",
      "事業所方針(他クライアントが映る場合は本人同意必須等)を事前共有し、撮影範囲・投稿時のマナーを案内。違反時の対応も合意",
      "撮影を全面禁止",
      "黙認",
    ],
    correctIndex: 1,
    explanationElementary:
      "撮影は『他の人が映らない』『マナーを守る』を最初に伝える。",
    explanationTrainer:
      "他クライアント映り込み時の同意原則を事前共有。撮影マナー+違反時対応の合意でリスク管理。",
    explanationExam:
      "撮影マナー。",
    whyOtherChoicesAreWrong: [
      "強制不可",
      "(正解)",
      "極端",
      "リスク",
    ],
    trapPoint: "施設の社会的責任。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["撮影マナー", "他者同意"],
    tags: ["ethics", "privacy"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-489",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "case_study",
    question:
      "セッション開始時にクライアントが『時間がないので準備運動を省きたい』と希望。最も適切な対応はどれか。",
    choices: [
      "希望通り省略",
      "ウォームアップの重要性(怪我予防・パフォーマンス向上)を伝え、最低3〜5分のRaise+動的ストレッチに圧縮することを提案",
      "1時間延長して通常通り",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "ウォームアップは省略しない。短くても3〜5分は確保する。",
    explanationTrainer:
      "W-Up省略は怪我リスク+パフォーマンス低下。最低限の圧縮版で意義を伝えつつ実施。",
    explanationExam:
      "W-Up省略不可。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "現実的でない",
      "支援放棄",
    ],
    trapPoint: "省略のリスク。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["W-Up圧縮"],
    tags: ["warmup", "safety"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-490",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "case_study",
    question:
      "クライアントがHIIT(高強度インターバル)を初めて試したい。安全に導入するための最も適切な手順はどれか。",
    choices: [
      "初回から全力ダッシュを連続",
      "PAR-Q等のリスク評価、低強度から段階導入(中強度インターバルから)、フォーム確認、回復間隔の確保、症状訴え時は即中止のルール共有",
      "HIITを永久禁止",
      "セッションを断る",
    ],
    correctIndex: 1,
    explanationElementary:
      "HIITは初心者にも合うけど、いきなり全力じゃなく、中くらいの強さから少しずつ。",
    explanationTrainer:
      "HIIT安全導入はリスク評価+段階強度+フォーム+回復+中止ルール共有。初回全力は心血管リスク。",
    explanationExam:
      "HIIT導入手順。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "極端",
      "支援放棄",
    ],
    trapPoint: "段階導入。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["HIIT"],
    tags: ["physiology", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-491",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "クライアントが『今月は仕事が忙しくて目標を達成できない』と落ち込んでいる。最も適切な対話はどれか。",
    choices: [
      "目標未達を強く叱責",
      "状況を受け止め、忙しい時期向けの『最小ステップ目標』(週1回20分等)に一時的に再設定。落ち込みを認識して継続意欲を支援",
      "目標を放棄",
      "セッションを終了",
    ],
    correctIndex: 1,
    explanationElementary:
      "忙しい時期は目標を一時的に小さくする。完全停止ではなく続ける形に。",
    explanationTrainer:
      "状況依存目標再設定は柔軟な継続支援。停滞期の最小ステップ化で習慣維持。",
    explanationExam:
      "柔軟性のある目標。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "支援放棄",
      "支援放棄",
    ],
    trapPoint: "停止より縮小。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["最小ステップ"],
    tags: ["goal", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-492",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "BIA測定の前提条件として、最も適切に統一すべき項目はどれか。",
    choices: [
      "天候のみ",
      "測定時間帯・直近の食事・水分摂取・運動・周期(女性)・装着部位の標準化",
      "クライアントの服装色",
      "気分",
    ],
    correctIndex: 1,
    explanationElementary:
      "BIAは『いつ・何を食べたか・運動したか・水を飲んだか』で値が変わる。条件を揃える。",
    explanationTrainer:
      "BIA経時測定は時間帯・食事・水分・運動・周期・装着部位の統一が前提。条件不統一は誤差を増大。",
    explanationExam:
      "条件統一の意義。",
    whyOtherChoicesAreWrong: [
      "影響微",
      "(正解)",
      "無関係",
      "影響微",
    ],
    trapPoint: "条件統一の必須項目。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["BIA"],
    tags: ["assessment"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-473",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "case_study",
    question:
      "プランク中に首が前に突き出るクライアントへの最も適切な修正キューはどれか。",
    choices: [
      "更に首を突き出す",
      "目線を床のやや前方に固定、頭頂部を遠くに押し出す感覚で頚椎を中立位に保つ。肩甲帯下制も併せて指導",
      "首を強く反らせる",
      "種目を中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "プランクで首を突き出すと、肩や首が痛くなる。目線を床に向けて頭をまっすぐに。",
    explanationTrainer:
      "頚椎前方突出はフォーム代償。目線固定+頭頂部リード+肩甲帯下制で中立位を再構築。",
    explanationExam:
      "頚椎中立。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "首の位置。",
    relatedMuscles: [],
    relatedExercises: ["プランク"],
    relatedTerms: ["頚椎中立位"],
    tags: ["form_correction"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-474",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "糖質の役割として最も適切でないのはどれか。",
    choices: [
      "運動時の主要エネルギー源(解糖系)",
      "脳のエネルギー源",
      "筋グリコーゲンの再合成基質",
      "筋を直接構成する材料",
    ],
    correctIndex: 3,
    explanationElementary:
      "糖はエネルギー(運動・脳)や貯蔵に必要。筋肉そのものを作る材料ではない。",
    explanationTrainer:
      "糖質は運動エネルギー(解糖系)・脳エネルギー(主に脳はブドウ糖優先)・グリコーゲン再合成の役割。筋構成基質ではない(=タンパク質)。",
    explanationExam:
      "栄養素の役割分担。",
    whyOtherChoicesAreWrong: [
      "該当",
      "該当",
      "該当",
      "(正解)該当しない",
    ],
    trapPoint: "役割の区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["糖質"],
    tags: ["nutrition"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-475",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "高齢者(70代)向けレジスタンスプログラムでの強度設定として最も妥当なのはどれか。",
    choices: [
      "1RMの90%以上",
      "1RMの50〜70%相当の中強度を中心に、10〜15回×2〜3セット、漸進性は緩やかに",
      "最大努力のみ",
      "完全安静",
    ],
    correctIndex: 1,
    explanationElementary:
      "70代の方には『中くらいの重さ・10〜15回・2〜3セット』が安全に効く。",
    explanationTrainer:
      "高齢者向け一般推奨は中強度(1RM50〜70%相当)×10〜15回×2〜3セット、緩やかな漸進。安全と適応のバランス。",
    explanationExam:
      "高齢者強度。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "悪化",
    ],
    trapPoint: "対象別強度。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["高齢者強度"],
    tags: ["program_design", "special_population"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-476",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントの筋力評価でプッシュアップが0回しかできない場合の最も適切な対応はどれか。",
    choices: [
      "通常プッシュアップを連続",
      "膝つきプッシュアップまたは壁プッシュアップから開始、漸進的に通常プッシュアップへ移行。0回を否定的に伝えず、現状基準として記録",
      "本人を批判",
      "種目を完全に避ける",
    ],
    correctIndex: 1,
    explanationElementary:
      "0回なら『壁』や『膝つき』から始める。否定せず、伸びしろを共有する。",
    explanationTrainer:
      "プッシュアップ0回は段階的アプローチで対応。壁→膝つき→通常への漸進。心理配慮も重要。",
    explanationExam:
      "段階導入。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "倫理問題",
      "短絡",
    ],
    trapPoint: "段階化。",
    relatedMuscles: ["大胸筋"],
    relatedExercises: ["プッシュアップ"],
    relatedTerms: ["段階導入"],
    tags: ["assessment", "form"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-477",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "クライアントがセッション直前に『大した事ないけど胸が時々苦しい』と申告。最も適切な対応はどれか。",
    choices: [
      "気にせず開始",
      "症状の頻度・誘因・持続時間・既往を聴取し、医師の運動許可を確認できるまでセッションを見合わせる(リスクを過小評価しない)",
      "高強度で開始",
      "本人の希望のみで判断",
    ],
    correctIndex: 1,
    explanationElementary:
      "胸の症状は『大した事ない』と本人が言っても、医師の許可を取る方が安全。",
    explanationTrainer:
      "胸部症状は心血管リスクを示唆する可能性。自己申告の軽度評価に頼らず、医師の運動許可を確認するまでセッション保留が安全側。",
    explanationExam:
      "リスク過小評価を避ける。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "判断不適",
    ],
    trapPoint: "胸部症状の慎重さ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["メディカルクリアランス", "胸部症状"],
    tags: ["safety"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-478",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『最近イライラしやすく寝つきも悪い』と打ち明けた。最も適切な対応はどれか。",
    choices: [
      "心配性だと断じる",
      "感情を受け止め、職域内の支援(運動量調整・睡眠衛生情報提供)を行い、状態が続く場合は医療職・心理職への紹介ルートを案内する",
      "更に高強度の運動を勧める",
      "セッションを終了",
    ],
    correctIndex: 1,
    explanationElementary:
      "気持ちを受け止めて、運動量を調整。続けば専門家を紹介する。",
    explanationTrainer:
      "メンタル不調の訴えは職域内では運動量調整・睡眠衛生情報提供が範疇。持続時は医療・心理職紹介。",
    explanationExam:
      "境界線と紹介。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "悪化",
      "支援放棄",
    ],
    trapPoint: "対話と紹介。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["睡眠衛生", "心理職"],
    tags: ["communication", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-479",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "term",
    question:
      "心拍数の安静時測定として最も精度が高くなる条件はどれか。",
    choices: [
      "運動直後すぐ",
      "朝起床後の安静仰臥位で、覚醒後5分以上経過した状態で1分間測定",
      "食事直後",
      "緊張状態で",
    ],
    correctIndex: 1,
    explanationElementary:
      "安静時心拍は朝起きてゆっくり5分以上経って、寝たまま測るのが正確。",
    explanationTrainer:
      "RHR測定は起床後安静仰臥位、覚醒後5分以上、自律神経が安定した状態で1分間が標準。食事・運動・緊張の直後は不適。",
    explanationExam:
      "測定条件。",
    whyOtherChoicesAreWrong: [
      "高値",
      "(正解)",
      "高値",
      "高値",
    ],
    trapPoint: "条件統一。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["安静時心拍"],
    tags: ["physiology", "assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-480",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントから『あなたを信頼しているから書類は不要』と言われた場合、最も適切な対応はどれか。",
    choices: [
      "信頼を理由に書類省略",
      "信頼は重要だが、書類はお互いの権利・責任を明確にし守るためのもの。プロとしての説明責任から書面手続きを実施する旨を伝える",
      "書類を完全に省略",
      "強引に強制",
    ],
    correctIndex: 1,
    explanationElementary:
      "信頼があっても、書類はお互いを守るために必要。理由を説明して実施する。",
    explanationTrainer:
      "信頼関係でも書面手続きは省略しない。説明責任と双方の権利保護のために必要であることを伝える。",
    explanationExam:
      "形式的同意の重要性。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "違反",
      "強制不可",
    ],
    trapPoint: "信頼≠書類不要。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["書面手続き"],
    tags: ["legal"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-481",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "クライアントが『スクワットで腰が反る感覚』を訴える。最も適切な修正手順はどれか。",
    choices: [
      "更に腰を反らせる",
      "腹圧の入れ方を再指導、可動域を浅めに調整、足関節背屈・股関節屈曲のROM評価、必要に応じてゴブレットスクワットに切替",
      "高重量を強行",
      "完全中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "腰反りは腹圧不足のサイン。深さを少なくしてフォーム再構築。",
    explanationTrainer:
      "スクワット腰椎過伸展は腹圧不足+可動制限が複合。腹圧再指導+ROM縮小+評価+ゴブレットに切替。",
    explanationExam:
      "代償の再構築。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "腹圧の再指導。",
    relatedMuscles: ["腹横筋", "脊柱起立筋"],
    relatedExercises: ["スクワット", "ゴブレットスクワット"],
    relatedTerms: ["腰椎過伸展"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-482",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "ラックアウト(バーをラックから外す)時にバランスを崩しやすいクライアントへの最も適切な対応はどれか。",
    choices: [
      "そのまま実施",
      "ラックの高さ調整・足の位置を事前確認・3秒以上でゆっくり後退するルール・スポッターのハンドオフ合図を統一",
      "重量を倍に",
      "ラックを使わない",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーをラックから外す時は、ゆっくり・足の位置確認・合図を決めて、安全に。",
    explanationTrainer:
      "ラックアウト不安定は高さ・スタンス・後退速度・合図統一で軽減。ラックレス実施はリスク。",
    explanationExam:
      "ラックアウト手順。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "ラックアウトの安全。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["ラックアウト"],
    tags: ["safety", "spotting"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-463",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "ヒップスラスト中に『お尻ではなく腰に効いている』感覚を訴えるクライアントへの最も適切な修正アプローチはどれか。",
    choices: [
      "そのまま継続",
      "肋骨締め・骨盤後傾・顎引きで脊柱中立位を作り直し、足の位置(膝90度付近)・ベンチの高さ・足幅を再調整、可動域を狭めてフォーム再習熟",
      "重量を倍に増やす",
      "腰のストレッチのみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "腰に効く時はフォームを総点検。お腹で支えて、足の位置を直す。",
    explanationTrainer:
      "腰部優位は脊柱中立位失敗のサイン。肋骨締め・骨盤後傾・顎引き・足の位置調整・ベンチ高さ・足幅の総合再設計+ROM縮小で再習熟。",
    explanationExam:
      "代償の総合介入。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "片手落ち",
    ],
    trapPoint: "総合介入。",
    relatedMuscles: ["大臀筋", "脊柱起立筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["脊柱中立位"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-464",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "case_study",
    question:
      "ダンベルカール(立位)で、肘が前後にブレてしまうクライアントへの最も適切なキューはどれか。",
    choices: [
      "肘を更に大きく動かす",
      "肘を体側で固定し、肩関節の屈曲・伸展で動かさないよう意識(肩は動かさず肘だけ屈伸)",
      "重量を倍にして耐える",
      "種目を中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "ダンベルカールは『肘を体に固定して』が基本。肘がブレると効きが落ちる。",
    explanationTrainer:
      "肘前後ブレは肩関節屈曲・伸展の代償。肘固定+肩関節中立位で上腕二頭筋に乗せる。",
    explanationExam:
      "代償修正。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "肘の固定。",
    relatedMuscles: ["上腕二頭筋"],
    relatedExercises: ["アームカール"],
    relatedTerms: ["肩関節中立"],
    tags: ["form_correction"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-465",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question:
      "BCAA(分岐鎖アミノ酸)サプリメントの説明として最も適切なのはどれか。",
    choices: [
      "全てのクライアントに必須",
      "1日の総タンパク質量と均衡が十分であれば追加摂取の必要性は低い。総タンパク質が不足している場合の補完オプションとして検討",
      "薬剤として処方可能",
      "BCAAは栄養素ではない",
    ],
    correctIndex: 1,
    explanationElementary:
      "BCAAはアミノ酸の一部。普段の食事でタンパク質をしっかり取れていれば、必須ではない。",
    explanationTrainer:
      "BCAA(ロイシン・イソロイシン・バリン)は総タンパク質摂取が十分なら追加効果は限定的。不足時の補完として検討。",
    explanationExam:
      "サプリメントの位置づけ。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "職域外",
      "誤情報",
    ],
    trapPoint: "サプリ必須化の誤情報。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["BCAA"],
    tags: ["nutrition"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-466",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "新規クライアントの初回セッションで最も適切に避けるべきはどれか。",
    choices: [
      "PAR-Q等のスクリーニング",
      "全力の1RM測定とプライオメトリックの多用",
      "簡単な可動性確認",
      "目標確認",
    ],
    correctIndex: 1,
    explanationElementary:
      "初回からの全力1RMやジャンプ多用は危険。",
    explanationTrainer:
      "初回セッションは評価・関係構築・低中強度の動作確認が中心。1RM測定とプライオメトリック多用は時期尚早でリスク。",
    explanationExam:
      "初回処方。",
    whyOtherChoicesAreWrong: [
      "適切",
      "(正解)",
      "適切",
      "適切",
    ],
    trapPoint: "初回の慎重さ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["初回セッション"],
    tags: ["safety", "program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-467",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "case_study",
    question:
      "クライアントから『他のトレーナーと比べて◯◯さんは厳しいですよね』と言われた時の最も適切な対応はどれか。",
    choices: [
      "他のトレーナーを批判",
      "他者比較に乗らず、本人の目標達成のために設計している意図(なぜこの強度・種目か)を説明し、本人の感じ方も受け止める",
      "そのまま同調",
      "話題を完全無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "他人と比べる話には乗らない。なぜそのメニューにしているか説明して、気持ちも聞く。",
    explanationTrainer:
      "他者比較を肯定/否定するより、設計意図の説明と本人の主観受容で対話する。職業倫理と関係性の両方を守る。",
    explanationExam:
      "対話倫理。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "関係性損失",
      "対話放棄",
    ],
    trapPoint: "比較対話の質。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["設計意図"],
    tags: ["communication", "ethics"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-468",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "クライアントが『リフティングベルトをすると腰が痛い』と訴える。最も適切な対応はどれか。",
    choices: [
      "更に強く締める",
      "ベルト位置・締め具合・着用タイミング(高重量時のみ等)・素材を見直し、それでも痛みが続けば医療相談+ベルト不使用での再評価",
      "ベルトの常時着用を勧める",
      "種目を全停止",
    ],
    correctIndex: 1,
    explanationElementary:
      "ベルトで腰が痛む時は、巻く位置・強さ・タイミングを見直す。痛みが続けば医療相談。",
    explanationTrainer:
      "ベルト関連痛は装着位置・締圧・使用時期・素材の不適合が原因のことが多い。再調整+痛み持続時は医療相談。",
    explanationExam:
      "装具運用。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "誤情報",
      "短絡",
    ],
    trapPoint: "装具の適合性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["リフティングベルト"],
    tags: ["equipment", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-469",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "目標『毎日5kmランニング』を希望するクライアントが、現状で運動経験ほぼ無し。SMART化として最も適切なのはどれか。",
    choices: [
      "希望通り即時毎日5km",
      "Specific/Measurable/Time-boundは満たすがAchievabilityが低すぎる。週3回×1〜2km歩行から段階導入し、4〜8週で漸進、長期目標として5km/週3回を設定",
      "ランニングを永久禁止",
      "目標設定を放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "いきなり毎日5kmは無理。週3回×1〜2kmから始めて、少しずつ伸ばす。",
    explanationTrainer:
      "初心者の長距離目標はAchievability欠如。漸進性原則で頻度・距離を段階拡大。長期SMART設定。",
    explanationExam:
      "目標の現実性。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "極端",
      "支援放棄",
    ],
    trapPoint: "Achievable重視。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "漸進性"],
    tags: ["goal", "program_design"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-470",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "case_study",
    question:
      "クライアントが『ストレッチをすると痛い』と訴える。最も適切な対応はどれか。",
    choices: [
      "我慢して継続",
      "痛みは『張り感』とは別の警告サイン。範囲を縮め強度を下げる、別部位への切替、既往の確認、改善なければ医療相談",
      "更に強く伸ばす",
      "全ストレッチ中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "ストレッチで痛みが出たら止める。張り感とは別。",
    explanationTrainer:
      "ストレッチでの鋭痛・電撃様痛は警告サイン。強度低減・範囲縮小・既往確認・必要時の医療相談。",
    explanationExam:
      "痛みと張り感の区別。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "痛みの種類。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["痛み", "張り感"],
    tags: ["flexibility", "safety"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-471",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "クライアントから紹介された友人に対し、最初に行うべき手続きとして最も適切なのはどれか。",
    choices: [
      "前のクライアントの情報を共有",
      "新規クライアントとして独立した問診・スクリーニング・同意取得を行い、紹介者の情報は本人同意なしに開示しない",
      "紹介者の進捗を比較材料に使う",
      "本人同意なく紹介情報を公開",
    ],
    correctIndex: 1,
    explanationElementary:
      "紹介された人にも、最初から独立した問診と同意手続きを行う。前の人の情報は守秘。",
    explanationTrainer:
      "紹介クライアントも独立した個人として扱い、フル手続き(問診・スクリーニング・IC)を実施。紹介者情報は守秘。",
    explanationExam:
      "守秘の応用。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "倫理問題",
      "違反",
    ],
    trapPoint: "紹介=情報共有OKではない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["守秘", "新規問診"],
    tags: ["ethics", "legal"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-472",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "case_study",
    question:
      "クライアントが『心拍計の数値が正確じゃない気がする』と疑問を持っている。最も適切な対応はどれか。",
    choices: [
      "数値を絶対視させる",
      "心拍計の装着位置・接触状態の確認、複数指標(RPE・会話テスト・脈拍触診)との併用で総合判断、誤差の存在を共有",
      "心拍計を捨てさせる",
      "数値を無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "心拍計の数値だけに頼らず、体の感覚や脈拍も併用する。",
    explanationTrainer:
      "心拍計は装着・接触に依存。複数指標(RPE・会話テスト・触診)併用で誤差を補完。",
    explanationExam:
      "指標の併用。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "極端",
      "支援放棄",
    ],
    trapPoint: "単一指標依存を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["心拍計", "RPE"],
    tags: ["physiology", "assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-453",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "exercise_analysis",
    question:
      "懸垂(プルアップ)の握り(順手・逆手・パラレル)で動員筋の特性が変わる説明として最も適切なものはどれか。",
    choices: [
      "握りに関係なく完全に同じ筋動員",
      "順手は広背筋・後部肩優位、逆手は上腕二頭筋関与が大きく広背筋下部寄り、パラレルは中間で肩への負担が穏やか",
      "逆手は脚を鍛える",
      "パラレルは胸を鍛える",
    ],
    correctIndex: 1,
    explanationElementary:
      "握り方で効く場所が変わる。順手は背中、逆手は背中+腕、パラレルはバランス型。",
    explanationTrainer:
      "プルアップ握りバリエーション: 順手(プロネイテッド)は広背筋優位、逆手(スピネイテッド)は二頭筋関与増、ニュートラル(パラレル)は中間で肩への負担が穏やか。",
    explanationExam:
      "種目バリエーション。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "握りと動員。",
    relatedMuscles: ["広背筋", "上腕二頭筋"],
    relatedExercises: ["懸垂"],
    relatedTerms: ["順手", "逆手", "パラレル"],
    tags: ["form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-454",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "クライアントが『食事日記をつけるのが面倒』と訴える。代替として最も実用的な提案はどれか。",
    choices: [
      "完璧な日記を強制",
      "週2〜3回のスナップショット記録(写真ベース)・主要な摂取パターンのみメモ・アプリの自動推定など、続けられる頻度と方法を本人と合意",
      "セッション中止",
      "断食を強制",
    ],
    correctIndex: 1,
    explanationElementary:
      "完璧な日記が無理なら、写真や主なものだけ、続けられる方法に切り替える。",
    explanationTrainer:
      "記録の継続性が最優先。完璧主義より頻度・粒度を緩めて続けられる方法に。本人合意で実装可能性を高める。",
    explanationExam:
      "実装可能性。",
    whyOtherChoicesAreWrong: [
      "継続阻害",
      "(正解)",
      "支援放棄",
      "リスク",
    ],
    trapPoint: "続けられる仕組み。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["食事日記"],
    tags: ["nutrition", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-455",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "クライアントが週1回しか時間が取れない場合、最も効果的なセッション設計はどれか。",
    choices: [
      "高強度ダッシュのみ",
      "全身複合種目(スクワット系・ヒンジ系・押す系・引く系・体幹)を1セッションで網羅、60〜75分で適切な強度",
      "上半身のみで30分",
      "セッション禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "週1回なら全身を1日でまとめて鍛える。スクワット+ヒンジ+押す+引く+体幹のフルセット。",
    explanationTrainer:
      "週1回の場合は全身フルボディ複合種目構成が最も効率的。スクワット系+ヒンジ系+プッシュ+プル+体幹で網羅し60〜75分。",
    explanationExam:
      "頻度制約下の最適化。",
    whyOtherChoicesAreWrong: [
      "片寄り",
      "(正解)",
      "片寄り",
      "支援放棄",
    ],
    trapPoint: "制約下の設計。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["フルボディ"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-456",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "クライアントが運動中に『手のしびれと顔面の片側麻痺』を訴えた。発症からの時間も記録しつつ取るべき行動はどれか。",
    choices: [
      "ストレッチで様子見",
      "即時に運動を中止し、119救急要請。発症時刻を正確に記録(治療判断に必要)。クライアントを楽な体位で待機させる",
      "再開を促す",
      "水分補給で観察のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "顔と手のしびれ+麻痺は脳の緊急サイン。すぐ119、発症時刻を記録。",
    explanationTrainer:
      "片側手のしびれ+顔面麻痺は脳血管イベントを強く示唆。発症時刻は再灌流療法等の治療判断に重要。即119+体位+時刻記録。",
    explanationExam:
      "緊急時対応の核。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "悪化",
      "対応不足",
    ],
    trapPoint: "発症時刻の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["脳血管イベント", "発症時刻"],
    tags: ["safety", "emergency"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-457",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "セッション中、クライアントが過去のトラウマ(外傷経験)を話し始めた。最も適切な対応はどれか。",
    choices: [
      "詳しく聞き出して分析",
      "感情を受け止めて聴き、職域外の専門的サポート(心理職・カウンセラー等)への紹介ルートを案内する。トレーニングの調整は本人の意思に合わせる",
      "話を遮ってトレーニング継続",
      "セッションを直ちに終了",
    ],
    correctIndex: 1,
    explanationElementary:
      "深い話は受け止めて聴く。深い心理的ケアが必要なら専門家を紹介する。",
    explanationTrainer:
      "トラウマ関連の深い心理介入は職域外。受容的聴取+専門家紹介+本人意思尊重で対応。",
    explanationExam:
      "境界線。",
    whyOtherChoicesAreWrong: [
      "職域外",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "境界と紹介。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["トラウマ", "心理職"],
    tags: ["ethics", "communication"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-458",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "短期間最大負荷時に主に動員される筋線維タイプとして最も適切なのはどれか。",
    choices: [
      "Type I(遅筋)主体",
      "Type II(速筋)が中心となり、サイズの原理に従い高閾値運動単位まで動員される",
      "両者全く同程度",
      "繊維タイプは動員に関係しない",
    ],
    correctIndex: 1,
    explanationElementary:
      "重い負荷では速筋(Type II)が主役。サイズ原理で大きな運動単位まで動員される。",
    explanationTrainer:
      "高負荷=高閾値運動単位動員(主にType II)。サイズ原理に従い、軽負荷では小型(Type I優位)から段階的に動員される。",
    explanationExam:
      "繊維タイプと負荷。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "強度別動員。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Type II", "サイズの原理"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-459",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが『契約書を読まずに署名したい』と急いでいる。最も適切な対応はどれか。",
    choices: [
      "そのまま署名させて開始",
      "急ぎでも目的・内容・リスク・撤回権の要点を口頭で説明し、後から読み返せる時間を確保する、または日を改めて検討する選択肢を提示",
      "署名は不要",
      "契約書を破棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "急いでいる時こそ重要事項は説明する。後で読む時間を確保する。",
    explanationTrainer:
      "ICの本質は『理解した上での同意』。急ぎの署名は無効化リスク。要点口頭説明+後日読み返しの時間確保で実質的同意を担保。",
    explanationExam:
      "形式的署名 vs 実質的同意。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "違反",
      "違反",
    ],
    trapPoint: "実質的同意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["インフォームドコンセント"],
    tags: ["legal"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-460",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "クライアントが『今日はスクワットの最大重量に挑戦したい』と熱意を見せている。最も適切な事前準備はどれか。",
    choices: [
      "そのまま全力で挑戦",
      "事前の十分なW-Up・段階的なランプセット・セーフティバー設定・スポッター配置・フォーム確認・本人の体調確認を全てクリアしてから実施",
      "ウォームアップ無しで実施",
      "セーフティ無しで実施",
    ],
    correctIndex: 1,
    explanationElementary:
      "最大挑戦の前は『準備運動・少しずつ重量を上げる・安全枠・補助役・フォーム・体調』を全部確認する。",
    explanationTrainer:
      "1RM挑戦は多層リスク管理が必須。W-Up+ランプ+セーフティ+スポッター+フォーム+体調の全項目クリアで安全実施。",
    explanationExam:
      "1RM挑戦の前提。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "1RMの慎重さ。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["1RM"],
    tags: ["safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-461",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "クライアントの体重が1ヶ月で4kg増加した。最も適切な解釈と対応はどれか。",
    choices: [
      "脂肪増加と断定して大幅減量",
      "原因(食事・運動・水分・薬剤・周期・ストレス・睡眠等)を聴取し、体組成・周径囲・写真等で構成変化を確認、原因に応じた個別対応を計画",
      "食事を全部禁止",
      "本人を非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "体重増加の原因はいろいろ。聞き取りと複数指標で原因を見極めてから対応。",
    explanationTrainer:
      "1ヶ月+4kgは多要因の可能性(食事・運動・水分・薬剤・周期・ストレス・睡眠)。複数指標で構成変化を確認し原因別介入。",
    explanationExam:
      "原因別対応。",
    whyOtherChoicesAreWrong: [
      "短絡",
      "(正解)",
      "リスク",
      "倫理問題",
    ],
    trapPoint: "原因の多様性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["体重変化", "多因子分析"],
    tags: ["assessment", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-462",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "模試を3回連続で受けた結果、重要度A正答率が72%・76%・78%と上昇傾向。最も適切な学習方針はどれか。",
    choices: [
      "学習を完全停止",
      "重要度A正答率80%超を当面目標に、誤答理由分類で多いカテゴリを集中復習。新規レッスンとミニ模試のバランスを維持",
      "高難度問題のみに切替",
      "復習を止めて新規のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "重要度Aが80%を超えるまでは、間違いの理由が多いカテゴリを集中的に復習する。",
    explanationTrainer:
      "重要度A80%が合格圏の目安。上昇傾向だが未達のため、誤答理由分類で集中復習+新規+模試の三本柱継続。",
    explanationExam:
      "学習計画。",
    whyOtherChoicesAreWrong: [
      "極端",
      "(正解)",
      "片寄り",
      "片寄り",
    ],
    trapPoint: "バランス維持。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["重要度A", "学習計画"],
    tags: ["meta"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-448",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "スクワットを長期トレーニング歴のある女性クライアントが『ヒップにメリハリが出ない』と相談。最も適切な追加・修正案はどれか。",
    choices: [
      "スクワットの重量だけを倍にする",
      "スクワットに加えて股関節伸展系(ヒップスラスト系)・外転系(クラムシェル系)・片脚系(ブルガリアン)を組合せ、フォームで膝主導を修正し大臀筋への刺激を増やす",
      "毎日同じスクワットを継続",
      "スクワットを完全に中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "スクワットだけだと前ももに偏りやすい。お尻を直接狙う種目と組合せる。",
    explanationTrainer:
      "ヒップシルエットには大臀筋(伸展)・中臀筋(外転)・片側強化の組合せが有効。スクワットだけでは前傾とスタンス次第で四頭主導に偏る。",
    explanationExam:
      "種目選択の組合せ。",
    whyOtherChoicesAreWrong: [
      "片寄り",
      "(正解)",
      "停滞",
      "短絡",
    ],
    trapPoint: "種目の役割分担。",
    relatedMuscles: ["大臀筋", "中臀筋"],
    relatedExercises: ["スクワット", "ヒップスラスト", "クラムシェル", "ブルガリアンスクワット"],
    relatedTerms: ["種目選択"],
    tags: ["program_design", "female_bodymake"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-449",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "ベンチプレス中にバーが胸から下ろせず半分の深さで止まってしまうクライアントへの修正アプローチはどれか。",
    choices: [
      "強引に深く下ろす",
      "肩可動域・胸椎伸展ROMの評価、重量低下、フォアグリップ幅の再調整、必要時パーシャルレンジから段階的フルレンジへ漸進",
      "重量を倍にして強行",
      "ベンチプレス永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "形が崩れる深さまでは下ろさない。重量を下げて、ROMを少しずつ広げる。",
    explanationTrainer:
      "可動制限+重量過多が複合要因。可動評価+重量調整+段階的ROM拡大で対応。",
    explanationExam:
      "段階法。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "段階的アプローチ。",
    relatedMuscles: ["大胸筋"],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["ROM"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-450",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "心肺フィットネステストでクライアントが目標心拍に達する前に強い疲労を訴え中断した場合、最も適切な解釈はどれか。",
    choices: [
      "テスト失敗",
      "自覚的中止基準(RPE高値・症状訴え)による正当な中止であり、現在の体力水準の参考データとして記録、次回再評価で漸進",
      "再テストを直ちに高強度で",
      "クライアントを非難",
    ],
    correctIndex: 1,
    explanationElementary:
      "テストの途中で疲れて止めるのも『データ』。失敗じゃない。",
    explanationTrainer:
      "サブマックステストの主観的中止は安全と尊重の観点で正当。記録は現状把握として有用、漸進的に再評価。",
    explanationExam:
      "テスト解釈。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "リスク",
      "倫理問題",
    ],
    trapPoint: "中止=失敗ではない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["サブマックステスト", "RPE"],
    tags: ["assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-451",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "program_design",
    question:
      "クールダウンの実用的な構成例として、最もバランスの取れた組合せはどれか(セッション本体終了直後)。",
    choices: [
      "10分のスプリント",
      "3〜5分の低強度有酸素(歩行・ペダリング)→対象部位の静的ストレッチ20〜30秒×2セットを2〜3部位→水分補給",
      "ストレッチ30秒1回のみ",
      "完全な絶対安静",
    ],
    correctIndex: 1,
    explanationElementary:
      "クールダウンは『軽く歩く→じっと伸ばす→水を飲む』の流れ。",
    explanationTrainer:
      "CDは低強度有酸素で心拍漸減+対象部位の静的ストレッチ+水分補給が現場的な実装。",
    explanationExam:
      "構成例の妥当性。",
    whyOtherChoicesAreWrong: [
      "誤配置",
      "(正解)",
      "不足",
      "受動的",
    ],
    trapPoint: "実装例。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クールダウン"],
    tags: ["warmup"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-452",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "case_study",
    question:
      "減量中の女性クライアントが疲労・低気分・冷え・脱毛を訴える。最も適切な対応はどれか。",
    choices: [
      "更に厳しい減量を続行",
      "低エネルギー可用性・微量栄養素不足・甲状腺機能低下の可能性を考慮し、減量幅を緩めて医療機関受診を促す",
      "プロテインのみ増量",
      "セッションを終了",
    ],
    correctIndex: 1,
    explanationElementary:
      "疲労・低気分・冷え・脱毛は栄養不足や体の異常のサイン。減量を緩めて、お医者さんへ。",
    explanationTrainer:
      "持続性の疲労・低気分・冷感・脱毛はLow Energy Availability・栄養不足・甲状腺機能低下等を示唆。減量幅緩和と医療評価を促す。",
    explanationExam:
      "総合判断。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "片寄り",
      "支援放棄",
    ],
    trapPoint: "症状複合の解釈。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["LEA", "栄養不足"],
    tags: ["safety", "female_bodymake"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-443",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "クライアントがヒップスラスト終了直後に『下腹部の張り(力みすぎ)』を訴える。最も適切な解釈と対応はどれか。",
    choices: [
      "完全に通常反応で問題なし",
      "腹圧過剰または息止め依存の可能性があり、呼吸法(コン局面で呼気)とリラックス時のお腹の脱力を再指導、症状が遷延すれば医療相談",
      "プロテイン大量摂取で解決",
      "ヒップスラストを永久中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "お腹の張りは息を止めすぎ・力みすぎのサイン。呼吸を見直す。",
    explanationTrainer:
      "ヒップスラスト後の下腹部張りは腹圧過剰・息止め依存・体幹過収縮の可能性。呼吸法再指導と腹部リラックスを介入。",
    explanationExam:
      "対症的解釈。",
    whyOtherChoicesAreWrong: [
      "見逃しリスク",
      "(正解)",
      "別概念",
      "短絡",
    ],
    trapPoint: "腹圧の質。",
    relatedMuscles: ["腹横筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["腹圧"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-444",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "更年期周辺の女性クライアントが『発汗・気分変動・睡眠の質低下』を訴え、運動継続に支障を感じている。最も適切な対応はどれか。",
    choices: [
      "高強度を強要",
      "婦人科等の医療相談を促し、職域内では中強度有酸素・筋トレ・骨密度配慮の継続的支援、睡眠衛生の一般情報提供を行う",
      "更年期の話題を避ける",
      "ホルモン補充を勧める",
    ],
    correctIndex: 1,
    explanationElementary:
      "更年期の悩みは婦人科に相談を促しつつ、運動は無理せず続けられる形にする。",
    explanationTrainer:
      "更年期症状は婦人科領域。職域内で中強度有酸素・レジスタンス・骨密度配慮の継続支援、睡眠衛生情報提供までが範疇。ホルモン補充は医療判断。",
    explanationExam:
      "特殊集団×職域。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "支援放棄",
      "職域外",
    ],
    trapPoint: "医療連携。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["更年期"],
    tags: ["safety", "female_bodymake", "special_population"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-445",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "クライアントが『毎週同じメニューで飽きてきた』と話す。最も適切な対応はどれか。",
    choices: [
      "メニュー変更は不要と断言",
      "原則『変動性』を踏まえ、種目・順序・テンポ・補助種目を計画的に変えながら、主要種目の継続で適応を担保する",
      "毎日違うメニューでランダム化",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "飽きてきたら、メニューに少し変化を入れる。でも軸の種目は続ける。",
    explanationTrainer:
      "変動性原則: 飽きと適応を防ぐためのプログラム変動。完全ランダム化は計画性を欠く。主要種目は維持し、補助で変化を入れる。",
    explanationExam:
      "変動性の理解。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "原則欠如",
      "支援放棄",
    ],
    trapPoint: "変動と一貫性のバランス。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["変動性"],
    tags: ["program_design", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-446",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントの腹囲が測定のたびに大きく変動(±3cm以上)している。最も妥当な原因として最も適切なのはどれか。",
    choices: [
      "1日で脂肪が3cm増減",
      "測定条件の不統一(時間帯・姿勢・呼吸位相・測定位置・食事・周期)による測定誤差",
      "測定機器の故障のみ",
      "身体の構造変化",
    ],
    correctIndex: 1,
    explanationElementary:
      "周径囲のたびの大きな変動は、測り方の条件が違うのが原因のことが多い。",
    explanationTrainer:
      "周径囲の短期的大変動は条件不統一が主因。時間帯・姿勢・呼吸位相・測定位置・食事・周期の標準化で安定化。",
    explanationExam:
      "測定の標準化。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "限定的",
      "現実的でない",
    ],
    trapPoint: "条件統一。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["周径囲", "測定誤差"],
    tags: ["assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-447",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "trap",
    question:
      "模試の結果を最も有効に活用する習慣として、最も適切なのはどれか。",
    choices: [
      "高得点に喜ぶだけ",
      "誤答理由を分類し、関連レッスンに戻って読み直し、同タグの問題を意識的に再演習する『間違いから学ぶサイクル』",
      "得意分野だけ繰り返す",
      "模試結果は無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "模試は『間違いを宝物』にして、原因→復習→再挑戦のサイクルを回す。",
    explanationTrainer:
      "模試の真価は誤答理由分類→該当レッスン復帰→再演習の循環にある。高得点だけを目的化すると深掘りが進まない。",
    explanationExam:
      "学習サイクル。",
    whyOtherChoicesAreWrong: [
      "学習効果低",
      "(正解)",
      "弱点放置",
      "効果ゼロ",
    ],
    trapPoint: "間違いの宝物化。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["誤答理由", "学習サイクル"],
    tags: ["meta"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-433",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "ジャンプ着地で『膝が内側に潰れる(ニーイン)』癖があるクライアントへの最も適切な介入はどれか。",
    choices: [
      "ジャンプ高をさらに増やす",
      "中臀筋・深部外旋筋・足部アーチの活性化、ボックスドロップ→ボックスジャンプの段階法、視覚キュー(膝-爪先方向一致)で改善する",
      "膝にテーピングで固定",
      "ジャンプ系を永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "ジャンプ着地で膝が内に入る人は、お尻横・足の裏のアーチを鍛えて、形を意識する練習。",
    explanationTrainer:
      "着地時ニーインは中臀筋・深部外旋筋活性低下、足部回内、運動制御不足が複合。段階的プライオドリル+視覚キュー+活性化で改善。",
    explanationExam:
      "ニーイン総合対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "短絡",
      "短絡",
    ],
    trapPoint: "総合介入。",
    relatedMuscles: ["中臀筋"],
    relatedExercises: [],
    relatedTerms: ["ニーイン", "着地戦略"],
    tags: ["form_correction", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-434",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "case_study",
    question:
      "クライアントから『ファスティング(断食)で痩せたい』と相談された。トレーナーの最も適切な対応はどれか。",
    choices: [
      "推奨し指導する",
      "短期の体重減少は主に水分・グリコーゲン枯渇であること、長期の健康リスク(電解質異常・筋量低下・反動の過食等)、医療判断が必要な領域であることを共有し、穏当な減量計画を提案",
      "断食を強制",
      "1週間水しか飲ませない",
    ],
    correctIndex: 1,
    explanationElementary:
      "断食で減るのはほとんど水と筋肉。健康に良くないので、ゆっくり減らす方法を一緒に考える。",
    explanationTrainer:
      "ファスティングは短期体重減少の主因が水分・グリコーゲン。長期リスクと医療判断領域を共有し、穏当な計画を提案する。職域外の側面は医師相談。",
    explanationExam:
      "都市伝説の解体。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "強制不可",
      "危険",
    ],
    trapPoint: "極端な減量法。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ファスティング"],
    tags: ["nutrition", "safety"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-435",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "case_study",
    question:
      "プリーチャーカール(腕台にプッシュした状態でのアームカール)とインクラインカールの違いとして最も適切なのはどれか。",
    choices: [
      "両者は完全に同一",
      "プリーチャーカールは肘屈曲位での収縮頂点を強調、インクラインカールは肘伸展位でのストレッチを強調。Length-Tension関係上、刺激のフォーカスが異なる",
      "プリーチャーは脚を鍛える",
      "インクラインは肩外転",
    ],
    correctIndex: 1,
    explanationElementary:
      "プリーチャーは縮みきった所の刺激、インクラインは伸びきった所の刺激。",
    explanationTrainer:
      "プリーチャーは肘屈曲位の頂点収縮を強調、インクラインは肘伸展位での上腕二頭筋ストレッチを強調。Length-Tension関係を利用した刺激分配。",
    explanationExam:
      "変則種目の特徴。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "刺激の局面。",
    relatedMuscles: ["上腕二頭筋"],
    relatedExercises: ["アームカール"],
    relatedTerms: ["プリーチャー", "インクライン"],
    tags: ["biomechanics"],
    difficulty: 4,
    importance: "C",
  },
  {
    id: "q-mix-436",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "case_study",
    question:
      "心臓ペースメーカー装着のクライアントへの心拍管理として最も適切なのはどれか。",
    choices: [
      "通常通り%HRRで管理",
      "ペースメーカー設定により実心拍が機種設定に左右されるため、主治医の運動許可と推奨範囲を必ず確認し、RPE併用で管理する",
      "心拍計を無視",
      "高強度のみ実施",
    ],
    correctIndex: 1,
    explanationElementary:
      "ペースメーカーを入れている人は、心拍数だけで強さを判断できないことがある。お医者さんの指示+体感で。",
    explanationTrainer:
      "ペースメーカーの種類により心拍応答が機械的に制限される場合がある。主治医指示の遵守、RPE併用、症状観察が原則。",
    explanationExam:
      "特殊集団の評価。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "対応不足",
      "リスク",
    ],
    trapPoint: "心拍以外の指標。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ペースメーカー", "RPE"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-437",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "コンカレントトレーニング(レジスタンス+有酸素を同セッションまたは同期間で実施)で『干渉効果』を最小化するために最も適切な順序は?(主目的が筋力・筋肥大の場合)",
    choices: [
      "有酸素を先に高強度で実施→レジスタンス",
      "レジスタンスを先に実施→低〜中強度の有酸素(または別日に分離)で干渉を抑える",
      "同時並行で実施",
      "順序は無関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "筋力アップが目標なら、先に筋トレ→後で有酸素(または別の日)。",
    explanationTrainer:
      "コンカレントの干渉効果は『有酸素先→レジスタンス』で大きくなる傾向。筋力・筋肥大が主目的ならレジスタンス先、有酸素は別日または低〜中強度に。",
    explanationExam:
      "コンカレント順序。",
    whyOtherChoicesAreWrong: [
      "干渉大",
      "(正解)",
      "現実的でない",
      "誤情報",
    ],
    trapPoint: "順序の意義。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["コンカレント", "干渉効果"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-438",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "セッション中、クライアントが急に発汗・吐気・冷感・低体温感を訴えた。最も妥当な疑いはどれか。",
    choices: [
      "通常の発汗反応",
      "低血糖・脱水・自律神経反応・他の循環系異常の可能性があり、運動を中止し糖分補給(必要時)・水分・観察、改善なければ医療機関受診",
      "暑がりなだけ",
      "気のせい",
    ],
    correctIndex: 1,
    explanationElementary:
      "急に汗・吐気・冷たい感じが出た時は、低血糖や脱水のサインかも。すぐ止めて糖分・水分・観察を。",
    explanationTrainer:
      "急性の発汗・吐気・冷感は低血糖・脱水・自律神経反応のサイン。中止+糖分(意識ある場合)+水分+観察+必要時受診。",
    explanationExam:
      "症状の解釈。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "倫理問題",
    ],
    trapPoint: "症状軽視を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["低血糖", "脱水"],
    tags: ["safety", "emergency"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-439",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "セッション中の事故賠償リスクを下げる『多層防御』の構成要素として最も妥当な組合せはどれか。",
    choices: [
      "クライアントの信頼だけ",
      "保険加入・PAR-Q等のスクリーニング・インフォームドコンセント書面・セーフティ機材整備・SOP遵守・記録の整備、の多層的アプローチ",
      "口約束のみ",
      "賠償保険なしで節約",
    ],
    correctIndex: 1,
    explanationElementary:
      "事故への備えは『保険・問診・同意書・安全機材・ルール・記録』の重ね合わせ。",
    explanationTrainer:
      "賠償リスク低減は単一施策ではなく、保険・スクリーニング・IC・機材・SOP・記録の多層構造で実装。",
    explanationExam:
      "リスク管理の構造。",
    whyOtherChoicesAreWrong: [
      "対応不足",
      "(正解)",
      "対応不足",
      "リスク放置",
    ],
    trapPoint: "層構造の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["賠償保険", "多層防御"],
    tags: ["legal", "operations"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-440",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "クライアントが『今日はパートナースポッターをお願いしたい』と希望。最も適切な事前確認はどれか。",
    choices: [
      "確認なしで開始",
      "今日のセット内容・補助開始タイミング・声かけ合図・想定リスクを共有し、本人の同意のもとで開始",
      "クライアントの希望のみで進行",
      "高重量で限界まで",
    ],
    correctIndex: 1,
    explanationElementary:
      "スポッターを使う時は『何回目で手を出すか』『合図』『どんな声かけ』を先に決める。",
    explanationTrainer:
      "スポッター事前共有: セット内容・補助タイミング・声かけ合図・リスク・同意。事故予防と心理的安全の両面で必須。",
    explanationExam:
      "事前合意。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "片寄り",
      "リスク",
    ],
    trapPoint: "事前合意の中身。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッター", "事前合意"],
    tags: ["safety", "spotting"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-441",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "目標『6ヶ月後に5kgの筋肉を増やす』を希望するクライアントへのSMART評価として最も適切なコメントはどれか。",
    choices: [
      "数値・期限ありで完璧",
      "数値・期限はあるがAchievability確認が必要。トレーニング歴・遺伝・栄養・睡眠次第で6ヶ月での純筋量+5kgは多くの人に困難。現実的なレンジ(初心者で1〜3kg程度)に再設定を提案",
      "Specific欠如",
      "目標なしと判断",
    ],
    correctIndex: 1,
    explanationElementary:
      "6ヶ月で5kgの筋肉を増やすのは初心者でも難しい。1〜3kg程度に現実的に。",
    explanationTrainer:
      "純筋量増加(除脂肪体重)は初心者男性で年間4〜6kg、女性は半分程度が一般的目安。6ヶ月+5kgの『純筋量』は多くで困難。Achievabilityの再評価。",
    explanationExam:
      "Achievable現実性。",
    whyOtherChoicesAreWrong: [
      "現実性欠如",
      "(正解)",
      "Specificは満たす",
      "目標あり",
    ],
    trapPoint: "現実的レンジ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["筋肥大ペース", "SMART"],
    tags: ["goal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-442",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "クライアントが『体重は減ったけど見た目が変わらない』と訴える。最も適切な解釈と提案はどれか。",
    choices: [
      "体重減少=失敗と断定",
      "体重と見た目は体組成(筋・脂肪比率)・水分・姿勢で影響を受け、複数指標で見直す。レジスタンスを増やして筋量保持・体組成改善を狙う方向に切り替えを検討",
      "完全な絶食を勧める",
      "体重計を捨てる",
    ],
    correctIndex: 1,
    explanationElementary:
      "体重だけ減って見た目が変わらない時は、筋肉も一緒に減っているかも。筋トレを増やすと体組成が変わる。",
    explanationTrainer:
      "体重低下時の見た目不変は除脂肪体重の同時減少を示唆。レジスタンス強化・タンパク質確保・複数指標再評価で体組成シフトを狙う。",
    explanationExam:
      "体組成思考。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "危険",
      "極端",
    ],
    trapPoint: "体組成アプローチ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["体組成", "除脂肪体重"],
    tags: ["assessment", "female_bodymake"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-423",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "ヒンジ動作(股関節の折りたたみ)を習熟させるために、最も効果的な低負荷ドリルはどれか。",
    choices: [
      "ジャンピングスクワット",
      "壁ヒンジ(壁に向かい立ち、お尻で壁にタッチ)+PVCバー背面接地での中立確認",
      "片手プッシュアップ",
      "懸垂",
    ],
    correctIndex: 1,
    explanationElementary:
      "ヒンジは『お尻を後ろに引く』動き。壁を使うと感覚を掴みやすい。",
    explanationTrainer:
      "ヒンジ習熟は低負荷ドリルが現場的に有効。壁ヒンジ・PVCバー背面接地で股関節主導+脊柱中立位を身体化させる。",
    explanationExam:
      "段階導入の方法。",
    whyOtherChoicesAreWrong: [
      "別系統",
      "(正解)",
      "別動作",
      "別領域",
    ],
    trapPoint: "動作教育の入り口。",
    relatedMuscles: ["大臀筋", "ハムストリングス"],
    relatedExercises: ["ルーマニアンデッドリフト"],
    relatedTerms: ["ヒンジ"],
    tags: ["form", "biomechanics"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-424",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question:
      "クライアントが『運動後すぐに食事すると胃が荒れる』と訴える。最も適切な助言はどれか。",
    choices: [
      "全員30分以内に食べないと無効と断定",
      "個人の消化能力に応じて30分〜2時間以内の自然なタイミングで、液体プロテイン・小分け軽食など消化負担の少ない形を提案",
      "運動後の食事は不要",
      "1食で大量に食べる",
    ],
    correctIndex: 1,
    explanationElementary:
      "胃の調子に合わせて、30分〜2時間以内に消化しやすい形で摂れば十分。",
    explanationTrainer:
      "厳密な『ゴールデンタイム30分以内』は近年再検証されている。個人の消化能力に応じた形態(液体・小分け)で1〜2時間以内に総量を確保すれば実務上問題ない。",
    explanationExam:
      "都市伝説の修正。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "胃負担",
    ],
    trapPoint: "厳格信仰の修正。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["タンパク質タイミング"],
    tags: ["nutrition"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-425",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "ヒップスラスト後にクライアントが『お尻ではなく内ももが疲れる』と訴える。最も適切な原因評価はどれか。",
    choices: [
      "正常な反応",
      "膝の過外転による内転筋活性、足幅・足の向き・骨盤位置の調整不足、または大臀筋の活性化不足を疑い、スタンスと意識づけを再確認",
      "腓腹筋に効いている",
      "心臓に問題がある",
    ],
    correctIndex: 1,
    explanationElementary:
      "内ももが疲れるのは膝が外に開きすぎているサイン。足の幅と向きを直す。",
    explanationTrainer:
      "内転筋過剰は膝過外転による補償。足幅・足の向き・骨盤後傾・3点接地の再確認で大臀筋に効かせる。",
    explanationExam:
      "代償の方向性。",
    whyOtherChoicesAreWrong: [
      "代償の可能性",
      "(正解)",
      "別領域",
      "極端",
    ],
    trapPoint: "代償の評価。",
    relatedMuscles: ["内転筋", "大臀筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["膝過外転"],
    tags: ["form_correction"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-426",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "case_study",
    question:
      "クライアントが他クライアントの容姿を称賛しすぎて、自身の体型を否定する発言を繰り返す。最も適切な対応はどれか。",
    choices: [
      "他人と比較して励ます",
      "他者比較が自己評価を損ねやすいことを伝え、本人の進歩・健康指標・体感の改善に話題を戻し、必要時は心理職への紹介ルートを共有",
      "比較を煽る",
      "話題を無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "他人と比べる発言は『あなた自身の進歩』に話を戻す。深い悩みなら専門家へ。",
    explanationTrainer:
      "他者比較依存はBody Image懸念の兆候。本人指標へリフレーミングし、深刻なら心理職紹介。",
    explanationExam:
      "心理配慮。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "リフレーミング。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Body Image", "リフレーミング"],
    tags: ["communication", "female_bodymake"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-427",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "クライアントが『目標は2週間で結果を出すこと』と短期主義に偏っている。最も適切なSMART化のアプローチはどれか。",
    choices: [
      "希望通り2週間で結果",
      "短期マイルストーンと中長期ゴールを階層化し、2週時点で『可視化できる小さな成果』(姿勢・周径囲・パフォーマンス改善)を設定、本格的な体組成変化は3-6ヶ月との二段階を共有",
      "全否定",
      "目標放棄",
    ],
    correctIndex: 1,
    explanationElementary:
      "2週間で見える小さな成果と、3-6ヶ月で見える大きな成果を分けて設計する。",
    explanationTrainer:
      "短期主義は階層化で対応。2週・1ヶ月・3ヶ月・6ヶ月の段階マイルストーンで可視化と継続性を両立。",
    explanationExam:
      "期限階層。",
    whyOtherChoicesAreWrong: [
      "誇大",
      "(正解)",
      "否定一辺倒",
      "支援放棄",
    ],
    trapPoint: "対話と現実性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "マイルストーン"],
    tags: ["goal", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-428",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "クライアントから『LINEで何でも相談できますか?』と尋ねられた。最も適切な対応はどれか。",
    choices: [
      "全て対応",
      "公式の連絡手段・対応可能時間帯・対応範囲(運動指導関連に限定)を明示し、緊急時は救急要請を優先するよう案内する",
      "私用アカウントで対応",
      "拒否",
    ],
    correctIndex: 1,
    explanationElementary:
      "連絡は『公式の手段・時間・範囲』を決めておく。緊急は救急車を最優先。",
    explanationTrainer:
      "デジタルコミュニケーション運用は公式手段・対応時間・範囲を明示。境界線管理と緊急対応の区別。",
    explanationExam:
      "境界と運用。",
    whyOtherChoicesAreWrong: [
      "境界崩壊",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "境界線管理。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プロフェッショナルバウンダリ"],
    tags: ["ethics", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-429",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "クライアントが『毎セット息を止めると目眩がする』と訴える。最も適切な修正はどれか。",
    choices: [
      "息止めを継続",
      "Valsalvaを限定的使用に変更し、標準呼吸(コン=呼気・エキ=吸気)中心へ。心血管リスク・症状経過を確認、改善なければ医療相談",
      "1セット30秒息を止める",
      "全種目で息を止める",
    ],
    correctIndex: 1,
    explanationElementary:
      "毎回息を止めて目眩なら危険。基本の呼吸に戻す。",
    explanationTrainer:
      "Valsalva常用での目眩は心血管リスクを示唆。標準呼吸に切替+症状観察+必要時医療相談。",
    explanationExam:
      "リスク症状。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "Valsalvaの限定使用。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Valsalva"],
    tags: ["safety", "breathing"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-430",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "Y-Balanceテスト的な動的バランス評価で、片側のリーチ距離が反対側より15%以上短い場合の解釈として最も適切なのはどれか。",
    choices: [
      "正常範囲",
      "左右差が大きい(目安として10%以上)場合は機能差・既往・痛みの可能性を評価し、必要時は個別ドリルで是正",
      "テストを中止",
      "本人を叱責",
    ],
    correctIndex: 1,
    explanationElementary:
      "左右で大きく差がある時は、原因を調べて、片側ずつの練習で整える。",
    explanationTrainer:
      "動的バランス評価で15%超の左右差は機能差・既往・運動制御問題の可能性。原因評価+個別介入で是正。",
    explanationExam:
      "左右差評価。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "過剰反応",
      "倫理問題",
    ],
    trapPoint: "左右差の意味。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Y-Balance", "左右差"],
    tags: ["assessment"],
    difficulty: 4,
    importance: "C",
  },
  {
    id: "q-mix-431",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "program_design",
    question:
      "アクティブリカバリー(積極的休養)の説明として最も適切なのはどれか。",
    choices: [
      "完全な絶対安静",
      "低強度の有酸素・軽い動的可動性運動で血流促進と心理的リフレッシュを狙う回復戦略",
      "高強度ダッシュ",
      "完全断食",
    ],
    correctIndex: 1,
    explanationElementary:
      "回復日でも軽く動いた方が血流が良くなり、気分も良くなる。",
    explanationTrainer:
      "アクティブリカバリーは低強度有酸素・軽い可動性運動で血流促進・心理的リフレッシュを狙う回復戦略。",
    explanationExam:
      "回復戦略の種類。",
    whyOtherChoicesAreWrong: [
      "受動的",
      "(正解)",
      "リスク",
      "危険",
    ],
    trapPoint: "回復の種類。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["アクティブリカバリー"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-432",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "プログラム計画で『マクロサイクル・メソサイクル・マイクロサイクル』の階層化の主な意義として最も適切なのはどれか。",
    choices: [
      "計画は不要",
      "長期(マクロ)→中期(メソ)→短期(マイクロ)の階層で目標達成への進捗を計画的に管理し、ピリオダイゼーションを実装可能にする",
      "全て同じサイクル長",
      "ランダム化",
    ],
    correctIndex: 1,
    explanationElementary:
      "目標を『年・月・週』の3層に分けて、計画を回す。",
    explanationTrainer:
      "ピリオダイゼーションのサイクル階層: マクロ(数ヶ月〜年)・メソ(数週)・マイクロ(週)。長期目標を中短期に分解して実装。",
    explanationExam:
      "計画の階層化。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "原則違反",
    ],
    trapPoint: "計画の階層。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["マクロサイクル", "メソサイクル", "マイクロサイクル"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-413",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "クライアントが『スクワットの最下点で骨盤後傾(バットウィンク)』を訴える。最も適切な対応はどれか。",
    choices: [
      "気にせず継続",
      "可動範囲を骨盤中立位を保てる深さに調整し、足関節背屈ROM・ハム柔軟性・モビリティ介入を並走、深さは個別最適化する",
      "更に深く沈ませる",
      "スクワットを永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "深くしすぎると腰が丸まる。形が崩れない深さに調整して、足首や裏ももの硬さも見る。",
    explanationTrainer:
      "バットウィンク(最下点の骨盤後傾)は足関節背屈ROM・ハム柔軟性・骨格的可動範囲の組合せで起こる。中立位を保てる深さに調整+可動性介入で段階的に。",
    explanationExam:
      "代償と可動範囲。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "個別最適化。",
    relatedMuscles: ["ハムストリングス"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["バットウィンク", "背屈ROM"],
    tags: ["form_correction", "biomechanics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-414",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question: "クレアチンリン酸(PCr)の役割として最も適切なのはどれか。",
    choices: [
      "酸素を運ぶ",
      "ADPからATPを高速に再合成し、短時間最大努力のエネルギー供給を支える",
      "脂肪を直接分解する",
      "ホルモンを分泌する",
    ],
    correctIndex: 1,
    explanationElementary:
      "クレアチンリン酸は、すぐにATPを作り直してくれる助っ人。短い・強い運動で大活躍。",
    explanationTrainer:
      "PCrはADPとリン酸基を素早く結合させATPを再合成し、ATP-PC系の主要エネルギー基質として短時間最大努力を支える。",
    explanationExam:
      "ATP-PC系の機構。",
    whyOtherChoicesAreWrong: [
      "別概念",
      "(正解)",
      "別概念",
      "別概念",
    ],
    trapPoint: "ATP再合成。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クレアチンリン酸", "ATP-PC系"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-415",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "脂質の役割として最も適切でないのはどれか。",
    choices: [
      "エネルギー源",
      "脂溶性ビタミンの吸収補助",
      "ホルモン合成の基質",
      "体水分の主要構成成分",
    ],
    correctIndex: 3,
    explanationElementary:
      "脂質はエネルギー・ビタミン吸収・ホルモン作りに必要。水分の主要成分ではない。",
    explanationTrainer:
      "脂質は高エネルギー基質、脂溶性ビタミン(A・D・E・K)吸収補助、ホルモン基質、細胞膜構成成分。体水分の主成分ではない。",
    explanationExam:
      "栄養素の役割。",
    whyOtherChoicesAreWrong: [
      "該当",
      "該当",
      "該当",
      "(正解)該当しない",
    ],
    trapPoint: "該当しないものを選ぶ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["脂質"],
    tags: ["nutrition"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-416",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "中級者の停滞期(プラトー)打破のアプローチとして最も妥当なのはどれか。",
    choices: [
      "やめる",
      "プログラム変数(種目・順序・強度・量・テンポ・休憩)を1〜2要素変更し、刺激の新規性を入れる。デロード+回復管理を並走",
      "毎日連日同じ種目",
      "栄養を完全に絞る",
    ],
    correctIndex: 1,
    explanationElementary:
      "停滞した時は、メニューや回数を少しだけ変えて新しい刺激を入れる。休む週も大事。",
    explanationTrainer:
      "プラトー打破は刺激変動と回復管理の組合せ。プログラム変数の1〜2要素変更+デロード+栄養・睡眠の見直し。",
    explanationExam:
      "停滞対応。",
    whyOtherChoicesAreWrong: [
      "支援放棄",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "変動性と回復。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プラトー", "変動性"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-417",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "AED装着中、ショック適応の音声指示が出た。正しい対応はどれか。",
    choices: [
      "周囲に触れたままショックを実行",
      "全員が傷病者から離れていることを確認し、ショックボタンを押す。その後直ちにCPR再開",
      "AEDを外す",
      "ショックは無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "AEDが『離れて』と言ったら全員離れて、ボタンを押す。その後すぐ胸骨圧迫を続ける。",
    explanationTrainer:
      "ショック適応指示時は全員の離隔確認後にショック実行。直後にCPR(胸骨圧迫中心)を再開。",
    explanationExam:
      "BLS/AED手順。",
    whyOtherChoicesAreWrong: [
      "危険",
      "(正解)",
      "誤情報",
      "リスク",
    ],
    trapPoint: "離隔確認の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["AED", "BLS"],
    tags: ["safety", "emergency"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-418",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "FMS(Functional Movement Screen)的な簡易動作評価でディープスクワットが代償だらけだった。次のステップとして最も適切なのはどれか。",
    choices: [
      "高重量バックスクワットを即時実施",
      "代償パターンに応じた可動性・安定性・運動制御の介入を組み合わせ、段階的に動作品質を改善する",
      "スクワット永久禁止",
      "評価は無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "形が崩れたら、まず原因に応じて柔らかくする・安定させる・コントロールを練習。",
    explanationTrainer:
      "動作評価で見つかった代償は、可動性・安定性・運動制御の各観点で介入を組み立て、段階的に改善する。",
    explanationExam:
      "評価後の介入。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "短絡",
      "無意味",
    ],
    trapPoint: "評価→介入の流れ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["FMS", "動作評価"],
    tags: ["assessment"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-419",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "exercise_analysis",
    question:
      "デッドバグの主な目的として最も適切なのはどれか。",
    choices: [
      "肩関節屈曲筋力",
      "脊柱中立位を保ったままの体幹安定(アンチエクステンション)と四肢解離能力",
      "膝伸展筋力",
      "前腕回外筋力",
    ],
    correctIndex: 1,
    explanationElementary:
      "デッドバグは、腰を反らないようにお腹で支えながら、手足を動かす練習。",
    explanationTrainer:
      "デッドバグはアンチエクステンション要素を持つ体幹安定種目。四肢解離(dissociation)能力の育成にも貢献。",
    explanationExam:
      "種目目的。",
    whyOtherChoicesAreWrong: [
      "別領域",
      "(正解)",
      "別領域",
      "別領域",
    ],
    trapPoint: "種目目的の理解。",
    relatedMuscles: ["腹横筋", "腹直筋"],
    relatedExercises: ["デッドバグ"],
    relatedTerms: ["アンチエクステンション"],
    tags: ["core"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-420",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "case_study",
    question:
      "クライアントが『毎日ストレッチをしているのに柔らかくならない』と訴える。最も適切な助言はどれか。",
    choices: [
      "ストレッチを完全に中止",
      "保持時間・強度・部位選択・実施頻度を確認し、適切な閾値(15〜60秒×2〜4回×週3〜5日)に調整。必要時は動的・PNFを組合せる",
      "他人と比べる",
      "10時間連続で行う",
    ],
    correctIndex: 1,
    explanationElementary:
      "毎日少しずつ伸ばすより、正しい時間(15-60秒×複数回)で続けると変わる。",
    explanationTrainer:
      "柔軟性改善には適切な保持時間・反復・頻度が必要。短すぎ・少なすぎは効果薄、長すぎ・過剰も適応がない。動的・PNFも併用。",
    explanationExam:
      "ストレッチ用量設計。",
    whyOtherChoicesAreWrong: [
      "支援放棄",
      "(正解)",
      "倫理問題",
      "過剰",
    ],
    trapPoint: "用量の最適化。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ストレッチ用量"],
    tags: ["flexibility", "case_study"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-421",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが目標達成過程で『先生のおかげです』と過剰に依存的な発言をする。最も適切な対応はどれか。",
    choices: [
      "全肯定して優越感を享受",
      "クライアント自身の努力・選択・成長を強調して再帰属(reattribution)を促し、自己効力感の獲得を支援する",
      "本人の貢献を否定",
      "セッションを打ち切る",
    ],
    correctIndex: 1,
    explanationElementary:
      "『あなた自身が頑張ったから』と本人の努力を肯定すると、自分の力で続けられるようになる。",
    explanationTrainer:
      "成功の帰属を本人にシフトすることで自己効力感が育つ。トレーナー依存型は持続性を損ねるためリアトリビューションが有効。",
    explanationExam:
      "対話技法。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "依存より自立。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["自己効力感", "リアトリビューション"],
    tags: ["communication"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-422",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "クライアントが過去の医療事故の経験から、新規の医療介入を頑なに拒否している。トレーナーが取るべき最も適切な対応はどれか。",
    choices: [
      "医療介入を強制",
      "過去の経験への共感を示し、本人の意思を尊重しつつ、現在の症状に対するリスクを率直に共有。必要時は別の専門家・セカンドオピニオン等の選択肢を案内",
      "医療無視で運動継続",
      "本人を見放す",
    ],
    correctIndex: 1,
    explanationElementary:
      "過去の傷を尊重しながら、リスクを伝えて、別の選択肢(セカンドオピニオン等)を提案する。",
    explanationTrainer:
      "医療回避傾向は過去経験への配慮と現在のリスク共有のバランスで対応。セカンドオピニオン・別専門家紹介などの選択肢を提示。",
    explanationExam:
      "対話と紹介。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "リスク",
      "支援放棄",
    ],
    trapPoint: "両極を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["セカンドオピニオン"],
    tags: ["ethics", "communication"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-403",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "case_study",
    question:
      "ローイング系種目で『手首が反る・小指側で握る』癖があるクライアントへの最も適切な修正アプローチはどれか。",
    choices: [
      "そのまま続行",
      "手首中立位+前腕回内中間位での握りに修正し、肘リードで広背筋に効かせる軌道を作る",
      "片手で全力で引く",
      "握力強化のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "手首がぐにゃっとならないように、自然な向きで握る。",
    explanationTrainer:
      "手首背屈位+尺側偏位は前腕の余分な力を生み広背筋活性を損ねる。中立位+回内中間位+肘リードに修正。",
    explanationExam:
      "ホールドの質。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "代償助長",
      "片寄り",
    ],
    trapPoint: "握りと軌道。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["シーテッドロウ", "ワンハンドロウ"],
    relatedTerms: ["手首中立位"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-404",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "クライアントが減量中に強い空腹感を訴え、間食コントロールに困っている。最も適切な栄養助言はどれか。",
    choices: [
      "完全に間食を禁止",
      "総摂取の枠内で『高タンパク質・高食物繊維・低エネルギー密度』の選択肢(ギリシャヨーグルト・ゆで卵・野菜・果物等)を提案し、空腹感を緩和",
      "断食を一日中続ける",
      "サプリのみで置換",
    ],
    correctIndex: 1,
    explanationElementary:
      "お腹が空く時は、タンパク質と食物繊維が多い軽い食べ物を選ぶ。",
    explanationTrainer:
      "高タンパク・高繊維・低エネルギー密度食品は満腹感持続に寄与。総摂取の枠内で配置することで持続可能性を担保。",
    explanationExam:
      "現実的な栄養助言。",
    whyOtherChoicesAreWrong: [
      "ストレス助長",
      "(正解)",
      "危険",
      "栄養不足",
    ],
    trapPoint: "禁止より置き換え。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["満腹感", "エネルギー密度"],
    tags: ["nutrition"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-405",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "クライアントが『種目の順序にこだわりがあり、必ず腕→胸→脚で行いたい』と希望。最も適切な対応はどれか。",
    choices: [
      "本人の希望を完全に無視",
      "通常は大筋群・複合種目を優先する原則を伝え、本人の動機と目的を整理した上で、必要なら短期は希望尊重+漸進的に標準化を図る",
      "希望通り永続",
      "セッション中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "順番のこだわりを聞いて、なぜ標準的な順番が良いかを伝えながら、少しずつ変えていく。",
    explanationTrainer:
      "本人意向と原則のバランス。動機・目的を理解し、教育しつつ漸進的に標準化を図る対話的設計。",
    explanationExam:
      "対話と原則。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "効果低下",
      "支援放棄",
    ],
    trapPoint: "対話で導く。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["種目順序"],
    tags: ["communication", "program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-406",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "case_study",
    question:
      "ジム内で他のクライアントが倒れた。トレーナーが優先すべき行動として最も適切なのはどれか。",
    choices: [
      "自分の担当クライアントだけ守る",
      "周囲の安全確認後、倒れた人の反応・呼吸を確認し、119/AED要請、必要時CPR。他のクライアントには安全な待機を促す",
      "倒れた人を放置",
      "SNSで助けを求める",
    ],
    correctIndex: 1,
    explanationElementary:
      "誰でも倒れたら助ける。BLSの順番でやる。",
    explanationTrainer:
      "倒れた人が自分の担当でなくても、現場のトレーナーには援助義務がある。BLS手順で対応。",
    explanationExam:
      "BLSと現場対応。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "倫理違反",
      "対応不足",
    ],
    trapPoint: "公平な救助義務。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["BLS", "援助義務"],
    tags: ["safety", "emergency", "ethics"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-407",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『他の人に見られるのが嫌』とトレーニングへの参加を躊躇している。最も適切な対応はどれか。",
    choices: [
      "強引にメインフロアに連れ出す",
      "気持ちを受け止め、人目が少ない時間帯やプライベートエリアの選択肢を提案し、本人のペースで参加を支援する",
      "セッションを打ち切る",
      "他人を排除する",
    ],
    correctIndex: 1,
    explanationElementary:
      "人目が気になる人には、空いている時間や別の場所を提案する。",
    explanationTrainer:
      "心理的安全を担保することで継続率向上。本人の選択肢を尊重し、空き時間帯・別エリア活用などで段階的参加を支援。",
    explanationExam:
      "対話と継続支援。",
    whyOtherChoicesAreWrong: [
      "強要",
      "(正解)",
      "支援放棄",
      "現実的でない",
    ],
    trapPoint: "心理的安全。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["心理的安全"],
    tags: ["communication", "female_bodymake"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-408",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントから『友人を紹介したい』と言われた。最も適切な手順はどれか。",
    choices: [
      "本人の連絡先を勝手に紹介者に渡す",
      "事業所の紹介ルール・契約条件を共有し、紹介者・被紹介者の合意のもとで適切な手続きで進める",
      "SNSで公開",
      "紹介は受けない",
    ],
    correctIndex: 1,
    explanationElementary:
      "紹介は会社のルールに従って、お互いの同意で進める。",
    explanationTrainer:
      "紹介プロセスは事業所方針・契約条件・本人同意の枠内で実施。情報共有は最小限。",
    explanationExam:
      "個人情報運用。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "違反",
      "機会損失",
    ],
    trapPoint: "ルール内で進める。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["紹介プロセス"],
    tags: ["legal", "ethics"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-409",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "セッション中、クライアントが呼吸を全く意識せず無呼吸で挙上している。最も適切な指導順序はどれか。",
    choices: [
      "そのまま続行",
      "意識化→種目別の標準呼吸(コン=呼気・エキ=吸気)→必要時の限定的Valsalvaの順で段階的に教育",
      "Valsalvaを全種目で必須化",
      "呼吸の指導は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "まず呼吸を意識する→上げる時に吐く・下ろす時に吸う→重い時だけ短く止める、の順で教える。",
    explanationTrainer:
      "呼吸指導は意識化→標準パターン→必要時の限定Valsalvaの段階教育。全種目Valsalva化は危険、無指導も不適。",
    explanationExam:
      "教育順序。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "誤情報",
    ],
    trapPoint: "段階教育。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["呼吸", "Valsalva"],
    tags: ["breathing", "form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-410",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "クライアントが『生理直前は1〜2kg増えるのに焦ってしまう』と相談。最も適切な対応はどれか。",
    choices: [
      "更に減量を強化",
      "ホルモン変動による水分貯留が主因で、短期体重は脂肪量と直結しないことを説明し、月経周期に合わせた測定タイミング(同周期同条件)と複数指標を案内",
      "体重計を捨てる",
      "セッションを中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "生理前の体重増加のほとんどは水分。脂肪じゃないと知れば焦らなくて済む。",
    explanationTrainer:
      "黄体期は水分貯留・食欲変動で短期体重±1〜2kg程度の揺れが起こり得る(個人差)。脂肪量と直結しない旨を共有し、周期同条件測定と複数指標で判断。",
    explanationExam:
      "周期と体重。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "極端",
      "支援放棄",
    ],
    trapPoint: "周期理解。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["黄体期", "水分貯留"],
    tags: ["female_bodymake", "communication"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-411",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "exercise_analysis",
    question:
      "グルートブリッジ(ベンチを使わない床ヒップスラスト)の特徴として最も適切なのはどれか。",
    choices: [
      "可動が広く高重量に最適",
      "可動はヒップスラストより小さいが、初心者・腰部リスク者のヒップアップ導入として動作習熟に適した種目",
      "肩関節を主に鍛える",
      "ジャンプ種目",
    ],
    correctIndex: 1,
    explanationElementary:
      "グルートブリッジはヒップスラストの『入門編』。床で寝た姿勢で安全。",
    explanationTrainer:
      "グルートブリッジはヒップスラストより可動が小さいが、初心者・腰部リスク者の段階導入に適し、フォーム習熟+大臀筋活性化に有用。",
    explanationExam:
      "段階導入種目。",
    whyOtherChoicesAreWrong: [
      "限定的",
      "(正解)",
      "別領域",
      "別種目",
    ],
    trapPoint: "種目位置づけ。",
    relatedMuscles: ["大臀筋"],
    relatedExercises: ["グルートブリッジ", "ヒップスラスト"],
    relatedTerms: ["段階導入"],
    tags: ["form", "female_bodymake"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-412",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "case_study",
    question:
      "セッション時間が限られた状況(30分)で、W-Up・本セット・クールダウンを構成する。最も妥当な配分はどれか。",
    choices: [
      "30/0/0(W-Upのみ)",
      "5/22/3(短いW-Up+本セット+短いCD)",
      "0/30/0(本セットのみ)",
      "15/0/15(W-UpとCDのみ)",
    ],
    correctIndex: 1,
    explanationElementary:
      "30分なら5分準備→22分本番→3分仕上げが現実的。",
    explanationTrainer:
      "短時間セッションでも基本構造を維持。本セット時間を確保しつつ、必要最小限のW-Up・CDを配置。",
    explanationExam:
      "時間配分。",
    whyOtherChoicesAreWrong: [
      "誤配置",
      "(正解)",
      "リスク",
      "本セットなし",
    ],
    trapPoint: "短時間でも構造を守る。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["時間配分"],
    tags: ["warmup", "program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-393",
    chapterId: "c-2",
    lessonId: "l-2-1",
    type: "anatomy",
    question:
      "軟骨の主な役割として最も適切なものはどれか。",
    choices: [
      "骨と骨の接触面で摩擦を軽減し、衝撃を緩衝する",
      "筋を骨に連結する",
      "電気信号を伝える",
      "ホルモンを分泌する",
    ],
    correctIndex: 0,
    explanationElementary:
      "軟骨は骨と骨が直接ぶつからないようにする『クッション』。",
    explanationTrainer:
      "関節軟骨は関節面を覆い、摩擦軽減・衝撃緩衝・荷重分散を担う。腱・神経・内分泌組織とは別。",
    explanationExam:
      "結合組織の役割分担。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "腱",
      "神経",
      "内分泌",
    ],
    trapPoint: "組織と役割の対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["軟骨"],
    tags: ["anatomy"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-394",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "クライアントがスクワット中に『目の前が暗くなる』感覚を訴えた。最も適切な対応はどれか。",
    choices: [
      "強度を上げて根性で克服",
      "即時中止し座らせ、水分・体位調整、症状経過観察。改善しなければ医療機関受診を勧める",
      "そのまま続行",
      "息を更に強く止める",
    ],
    correctIndex: 1,
    explanationElementary:
      "目の前が暗くなる時は、立ちくらみのサイン。すぐ止めて座らせる。",
    explanationTrainer:
      "視野暗黒・立ちくらみは血圧変動・脳血流低下のサイン。Valsalva関連や起立性低血圧が考えられる。中止+安全体位+観察+必要時受診。",
    explanationExam:
      "中止判断。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "悪化",
    ],
    trapPoint: "視野症状=中止。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["立ちくらみ", "中止基準"],
    tags: ["safety", "emergency"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-395",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question:
      "クライアントが『プロテインを飲むと筋肉痛が消える』と話している。最も適切な助言はどれか。",
    choices: [
      "完全に正しい",
      "プロテインは原料であり鎮痛効果はない。タンパク質補給は回復過程に寄与しうるが、筋肉痛(DOMS)の主原因や治癒機転とは直接的に異なる",
      "薬として推奨",
      "1日10杯を強制",
    ],
    correctIndex: 1,
    explanationElementary:
      "プロテインは『材料』であって、痛み止めではない。筋肉痛が消えるわけじゃない。",
    explanationTrainer:
      "プロテインはタンパク質補給で、DOMS(遅発性筋肉痛)の鎮痛剤ではない。回復過程の合成基質としては有用だが、痛み消失効果は誇張。",
    explanationExam:
      "誇張表現の識別。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "過剰",
    ],
    trapPoint: "薬的扱いの誤情報。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プロテイン", "DOMS"],
    tags: ["nutrition", "myth"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-396",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "コンセントリック局面とエキセントリック局面で動作テンポを意図的に変える狙いとして最も適切なのはどれか。",
    choices: [
      "テンポは効果に影響しない",
      "テンポを変えることで時間下の張力(TUT)・神経筋制御・特定の局面強調を操作し、目的に応じた刺激を作り分けられる",
      "テンポは試験には出ない",
      "全種目で同一テンポが正解",
    ],
    correctIndex: 1,
    explanationElementary:
      "速さを変えると、筋肉にかかる時間や効き方が変わる。",
    explanationTrainer:
      "テンポ操作(例: 3-1-1-0表記)はTUT・筋活性・神経筋制御・特定局面強調などプログラム変数として活用できる。",
    explanationExam:
      "プログラム変数の理解。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "断定不可",
    ],
    trapPoint: "テンポの役割。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["TUT", "テンポ"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-397",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "term",
    question: "VO2maxを向上させる運動様式として最も妥当なのはどれか。",
    choices: [
      "短時間の単発全力ダッシュのみ",
      "中〜高強度の有酸素運動(継続的またはHIIT)を漸進的に積む",
      "ストレッチのみ",
      "完全安静",
    ],
    correctIndex: 1,
    explanationElementary:
      "心肺力を上げるには、中〜高強度の有酸素を続ける。",
    explanationTrainer:
      "VO2max向上は中〜高強度有酸素(持続的またはHIIT)で達成。漸進的負荷でミトコンドリア・毛細血管・心拍出量等が適応。",
    explanationExam:
      "適応と刺激。",
    whyOtherChoicesAreWrong: [
      "限定的",
      "(正解)",
      "別系統",
      "悪化",
    ],
    trapPoint: "刺激の特異性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["VO2max", "HIIT"],
    tags: ["physiology"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-398",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "握力50kg、ベンチプレス60kgでハイレベル男性クライアントに『更に強くしたい』と相談された。最も適切な処方アプローチはどれか。",
    choices: [
      "毎日1RM測定",
      "ピリオダイゼーション(線形/非線形)を導入し、最大筋力フェーズと筋肥大フェーズを計画的に切替え、補助種目で弱点を補う",
      "週6回限界まで連日",
      "栄養を無視して負荷だけ増やす",
    ],
    correctIndex: 1,
    explanationElementary:
      "強くしたい時は、計画的に重さと回数を変えて、弱点を狙う。",
    explanationTrainer:
      "中級〜上級者の進化には計画的負荷変動(ピリオダイゼーション)・弱点補強・補助種目・回復管理が組合せられる。",
    explanationExam:
      "上級者処方。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "オーバートレ",
      "片寄り",
    ],
    trapPoint: "中級以上の設計。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ピリオダイゼーション"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-399",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "未成年クライアントへのプログラム設計で最も配慮すべき原則はどれか。",
    choices: [
      "成人と同一処方",
      "成長期特性(骨成長板・神経学的発達・心理的発達)を考慮し、過度な高強度を避け、技術習熟と運動多様性を優先する",
      "高重量を最優先",
      "1RM測定を頻繁に",
    ],
    correctIndex: 1,
    explanationElementary:
      "若い人は体がまだ成長中。無理せず、フォームと色々な運動を優先する。",
    explanationTrainer:
      "未成年は成長板損傷リスク・神経学的発達への配慮が必要。技術習熟と運動多様性、過度な高強度回避が原則。年齢別ガイドラインに準拠。",
    explanationExam:
      "未成年配慮。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "成長期特性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["未成年", "成長板"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-400",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "クライアントが『3ヶ月で見た目を変える』を目標にしている。トレーナーが本人と共有すべき現実的見通しとして最も適切なのはどれか。",
    choices: [
      "1週間で別人になれる",
      "3ヶ月は適切な努力で見た目の変化が現れ得る期間。体組成変化(2〜5%程度の脂肪率変動・周径囲変化)と姿勢・筋トーンの改善が現実的目標",
      "成果は出ない",
      "永遠に変化しない",
    ],
    correctIndex: 1,
    explanationElementary:
      "3ヶ月続ければ、見た目に変化は出る。でも別人になるわけじゃなく、現実的な改善を共有する。",
    explanationTrainer:
      "3ヶ月の継続で体組成・姿勢・筋トーンに有意な変化が出やすい。本人の現状次第で2〜5%の脂肪率変化・周径囲変動・姿勢改善が現実的目標。",
    explanationExam:
      "現実的見通し。",
    whyOtherChoicesAreWrong: [
      "誇大",
      "(正解)",
      "悲観",
      "悲観",
    ],
    trapPoint: "誇大も悲観も避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["体組成変化", "SMART"],
    tags: ["goal", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-401",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "スポッターが声かけのトーンとして避けるべきものはどれか。",
    choices: [
      "落ち着いた具体指示(『あと2回、深く息を』)",
      "罵倒や過度な煽り(『弱い』『情けない』等)",
      "短いリズミカルな励まし",
      "明確なルール再確認(『ここで補助に入る』)",
    ],
    correctIndex: 1,
    explanationElementary:
      "馬鹿にしたり煽ったりするのはダメ。落ち着いた声かけを。",
    explanationTrainer:
      "罵倒・侮辱・過度の煽りは心理的安全を損ね倫理問題。具体指示・短い励まし・明確なルール再確認が望ましい。",
    explanationExam:
      "倫理応対。",
    whyOtherChoicesAreWrong: [
      "適切",
      "(正解)",
      "適切",
      "適切",
    ],
    trapPoint: "声かけの倫理。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッター"],
    tags: ["ethics", "spotting"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-402",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "case_study",
    question:
      "クライアントが『ストレッチで筋肉痛(DOMS)を完全に予防したい』と希望。最も適切な助言はどれか。",
    choices: [
      "ストレッチで完全予防可能",
      "ストレッチは柔軟性・主観的快適感に寄与する可能性があるが、DOMS完全予防のエビデンスは限定的。漸進性・回復・栄養・睡眠が複合的に効く",
      "ストレッチで筋肉痛が悪化する",
      "ストレッチは禁忌",
    ],
    correctIndex: 1,
    explanationElementary:
      "ストレッチで筋肉痛をゼロにはできない。漸進性と回復が大事。",
    explanationTrainer:
      "ストレッチによるDOMS予防効果は限定的とされる(現状の科学的知見)。漸進性原則・適切な回復・栄養・睡眠が複合的に作用。",
    explanationExam:
      "誇大効果の修正。",
    whyOtherChoicesAreWrong: [
      "誇大",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "ストレッチの限界。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ストレッチ", "DOMS"],
    tags: ["flexibility", "myth"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-383",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "頚椎の動作可動の特徴として最も適切なのはどれか。",
    choices: [
      "屈曲・伸展はほぼ不可能",
      "屈曲・伸展・側屈・回旋のすべての方向に比較的大きな可動を持ち、特に上位頚椎は回旋に貢献度が高い",
      "回旋は全くできない",
      "可動を持たない固定構造",
    ],
    correctIndex: 1,
    explanationElementary:
      "首は前後・左右・回旋すべて動ける。特に上の方の骨は回旋を担当することが多い。",
    explanationTrainer:
      "頚椎は全方向に可動を持ち、上位頚椎(C1-C2)は回旋への寄与が大きい(寰軸関節)。下位頚椎は屈伸・側屈の寄与が増える。",
    explanationExam:
      "脊柱領域別の特徴。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "領域別寄与。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["頚椎", "寰軸関節"],
    tags: ["joint_action"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-384",
    chapterId: "c-4",
    lessonId: "l-4-2",
    type: "exercise_analysis",
    question:
      "ジャンプスクワット(プライオメトリック)を導入する前に最低限確認すべき前提として最も適切なのはどれか。",
    choices: [
      "クライアントの希望のみ",
      "自重スクワットでの安全なフォーム習熟・着地戦略・関連既往(膝/足/腰)の有無・神経筋制御を確認",
      "前提は必要ない",
      "心拍を200まで上げる",
    ],
    correctIndex: 1,
    explanationElementary:
      "ジャンプ系を始める前に、まずスクワットの形と着地の安全を確認する。",
    explanationTrainer:
      "プライオメトリックは高負荷のSSC運動。自重ベース動作習熟・着地制御・既往評価・神経筋制御の前提確認が必須。",
    explanationExam:
      "段階導入の前提。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "誤情報",
    ],
    trapPoint: "プライオ前提。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["プライオメトリック", "SSC"],
    tags: ["safety", "program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-385",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "片側殿筋の活性が顕著に弱い場合、補助種目として最も適切なのはどれか。",
    choices: [
      "両側ヒップスラスト高重量",
      "片側ヒップスラスト/シングルレッグデッドリフト/サイドステップアップ等の片側種目で左右差を是正する",
      "ベンチプレス",
      "前腕屈筋カール",
    ],
    correctIndex: 1,
    explanationElementary:
      "左右差は、片脚ずつの種目で整える。",
    explanationTrainer:
      "片側活性差はユニラテラル種目で個別に強化することで是正可能。両側種目では強い側が代償しやすい。",
    explanationExam:
      "左右差対応。",
    whyOtherChoicesAreWrong: [
      "代償助長",
      "(正解)",
      "別系統",
      "別部位",
    ],
    trapPoint: "片側種目の意義。",
    relatedMuscles: ["大臀筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["ユニラテラル"],
    tags: ["form", "female_bodymake"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-386",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "減量中のクライアントが『水分制限と利尿剤を併用したい』と希望。最も適切な対応はどれか。",
    choices: [
      "希望通り推奨",
      "利尿剤の使用はトレーナーの職域外であり、健康リスクが高いことを伝え、医師相談を促す。減量は食事と運動の継続的調整で進める",
      "塩分も完全カット",
      "断食併用",
    ],
    correctIndex: 1,
    explanationElementary:
      "薬を使った急速減量は危険。お医者さんと相談しないとダメ。",
    explanationTrainer:
      "利尿剤は処方薬の範疇で、減量目的の自己使用は脱水・電解質異常・循環異常のリスク。職域外として医師相談を促す。",
    explanationExam:
      "職域線引き。",
    whyOtherChoicesAreWrong: [
      "危険",
      "(正解)",
      "リスク",
      "危険",
    ],
    trapPoint: "薬剤関連。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["利尿剤", "脱水"],
    tags: ["nutrition", "safety"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-387",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "case_study",
    question:
      "クライアントが『運動中にすぐ息切れする』と訴え、有酸素フィットネス改善を希望。最も適切な初期処方はどれか。",
    choices: [
      "1日2時間連続走",
      "中強度有酸素(%HRR 40-60%、または会話可能な強度)を週3-5回×20-30分から開始し、漸進的に時間と強度を上げる",
      "全力ダッシュのみ毎日",
      "有酸素は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "息切れがすぐ来る人は『中くらいの強さで20-30分』から始めて、少しずつ伸ばす。",
    explanationTrainer:
      "心肺フィットネス向上は中強度から漸進的に。週3-5回×20-30分が初期目安。会話テスト併用。",
    explanationExam:
      "初期処方の目安。",
    whyOtherChoicesAreWrong: [
      "過剰",
      "(正解)",
      "リスク",
      "誤情報",
    ],
    trapPoint: "段階的処方。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["%HRR", "会話テスト"],
    tags: ["program_design", "physiology"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-388",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "ダンベルプレスとバーベルプレスの違いとして最も適切な特徴はどれか。",
    choices: [
      "両者は同一",
      "ダンベルは左右独立で可動域・自然な軌道が広いが安定性要求高、バーベルは軌道固定で高重量と再現性が出しやすい",
      "ダンベルは可動が狭い",
      "バーベルは左右独立",
    ],
    correctIndex: 1,
    explanationElementary:
      "ダンベルは自由に動かせるけど安定が難しい。バーベルは決まったコースで重い物を扱いやすい。",
    explanationTrainer:
      "ダンベルプレスは独立可動で関節適合・小筋群活性が増す反面、安定要求が高い。バーベルは軌道固定で高重量・再現性が出しやすいが可動制限あり。",
    explanationExam:
      "種目選択の根拠。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "ツールの特性。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["ダンベル", "バーベル"],
    tags: ["form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-389",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "case_study",
    question:
      "セッション後にクライアントが『気持ち悪い』と訴えた。最も適切な対応はどれか。",
    choices: [
      "そのまま帰宅させる",
      "安全な体位で休息、水分補給、症状の経過観察。改善しなければ医療機関受診を促し、必要時は付き添いや緊急要請を判断",
      "走らせて発散",
      "強い運動を追加",
    ],
    correctIndex: 1,
    explanationElementary:
      "気持ち悪い時は座って休んで、水を飲んで、ダメなら病院。",
    explanationTrainer:
      "運動後の不調は脱水・低血糖・自律神経反応・他の医学的要因が考えられる。安静→観察→必要時受診誘導が原則。",
    explanationExam:
      "事後ケア。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "悪化",
      "悪化",
    ],
    trapPoint: "セッション後の安全管理。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["事後安全"],
    tags: ["safety"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-390",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "ウエスト周径囲を毎週同じ条件で測定するために、最も適切な手順はどれか。",
    choices: [
      "毎回違う高さ・違う時間で測定",
      "同じ時間帯(朝の起床直後など)・同じ姿勢・同じ吸気位相・同じ高さ(臍位置・腸骨稜上など事業所基準)で測定",
      "食後すぐに測定",
      "測定は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "毎週同じ時間・同じ場所・同じ姿勢で測ると、本当の変化が見える。",
    explanationTrainer:
      "周径囲経時測定は条件統一が必須。時間帯・姿勢・呼吸位相・測定位置を標準化して比較可能性を担保する。",
    explanationExam:
      "測定の標準化。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "影響あり",
      "支援放棄",
    ],
    trapPoint: "標準化の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["周径囲", "標準化"],
    tags: ["assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-391",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "目標『毎日トレーニングする』と『週3回着実に』のどちらをクライアントに推奨すべきか、初期段階での判断として最も適切なのはどれか。",
    choices: [
      "毎日強制が常に正解",
      "持続可能性・回復・他の生活要素を踏まえ、週3回着実な遂行から始めて漸進的に頻度を増やす方が継続性で有利",
      "頻度は無関係",
      "週1回未満を推奨",
    ],
    correctIndex: 1,
    explanationElementary:
      "最初から毎日は続かない。週3回をちゃんとやってから、増やす。",
    explanationTrainer:
      "初期段階は持続可能性最優先。週3回×着実な遂行で成功体験を積み、回復・スケジュールに余裕を持たせる。",
    explanationExam:
      "目標設計の現実性。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "誤情報",
      "不足",
    ],
    trapPoint: "持続可能性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["継続性"],
    tags: ["goal"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-392",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "クライアントが他クライアントを差別的に評価する発言をした(『〇〇さんはどうせ続かない』等)。最も適切な対応はどれか。",
    choices: [
      "同調して盛り上がる",
      "発言への同調は控え、施設の倫理ポリシー(他者尊重・差別禁止)を共有し、本人のトレーニングに話題を戻す",
      "本人を強く叱責",
      "対応せず無視",
    ],
    correctIndex: 1,
    explanationElementary:
      "差別的な発言には同調しない。施設のルールを伝えて、本人の話に戻す。",
    explanationTrainer:
      "差別発言への同調は職業倫理違反。施設ポリシーと他者尊重を共有し、話題を本人のトレーニングへ戻す。",
    explanationExam:
      "倫理応対。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "関係性損失",
      "倫理放棄",
    ],
    trapPoint: "差別発言の取扱い。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["倫理ポリシー"],
    tags: ["ethics", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-373",
    chapterId: "c-4",
    lessonId: "l-4-1",
    type: "term",
    question: "神経筋の力発揮で『運動単位の動員(リクルートメント)』の説明として最も適切なのはどれか。",
    choices: [
      "重い負荷ほど少数の運動単位だけが動員される",
      "サイズの原理に従い、軽負荷では小型から、要求が高まると大型運動単位まで段階的に動員される",
      "運動単位は全て同時に動員される",
      "運動単位は脳とは無関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "軽い負荷では小さな筋繊維グループから働き、重くなるほど大きなグループも参加する。",
    explanationTrainer:
      "Hennemanのサイズ原理: 運動単位は閾値の低い小型(遅筋繊維中心)から動員され、出力要求が増えると大型(速筋繊維中心)まで段階的に動員される。",
    explanationExam:
      "神経生理の基本。",
    whyOtherChoicesAreWrong: [
      "逆",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "サイズの原理。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["運動単位", "サイズの原理"],
    tags: ["physiology"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-374",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question: "筋線維タイプの一般的な性質として最も適切なのはどれか。",
    choices: [
      "遅筋(Type I)は高出力・速疲労",
      "速筋(Type II)は高出力・速疲労、遅筋(Type I)は低出力・持久性",
      "両タイプとも同一性質",
      "速筋は持久性が高い",
    ],
    correctIndex: 1,
    explanationElementary:
      "速筋は瞬発(短い・強い)、遅筋は持久(長い・弱め)。",
    explanationTrainer:
      "Type I=酸化系優位・低出力・耐疲労、Type II=解糖系優位・高出力・易疲労。トレーニング刺激でシフトする側面もある。",
    explanationExam:
      "繊維タイプの性質。",
    whyOtherChoicesAreWrong: [
      "逆",
      "(正解)",
      "誤情報",
      "逆",
    ],
    trapPoint: "I型とII型の取り違え。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Type I", "Type II"],
    tags: ["physiology"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-375",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "原則『特異性(specificity)』の意味として最も適切なのはどれか。",
    choices: [
      "全ての運動が全ての適応を生む",
      "適応はかけた刺激の性質に応じて起こる(走るトレーニングは走る能力に最も効く)",
      "原則は対象によらず一律",
      "特異性は栄養のみの原則",
    ],
    correctIndex: 1,
    explanationElementary:
      "鍛えたい動きを実際にやるのが一番効く。",
    explanationTrainer:
      "特異性原則: 適応は刺激の性質(動作・速度・関節角度・エネルギー系)に対応して起こる。目的動作に近い種目を選択する。",
    explanationExam:
      "原則名と意味。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "原則の対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["特異性"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-376",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "代謝症候群(腹部肥満・高血圧・脂質異常・血糖異常)のクライアントへの初手プログラムとして最も妥当なのはどれか。",
    choices: [
      "高強度のみで短期勝負",
      "主治医のクリアランス確認後、中強度有酸素+全身レジスタンス(週2〜3回)+生活習慣改善の併用を漸進的に",
      "運動禁止と断言",
      "断食を併用",
    ],
    correctIndex: 1,
    explanationElementary:
      "メタボの方は、中くらいの有酸素+筋トレ+生活習慣で全体的に。お医者さんとも連携。",
    explanationTrainer:
      "代謝症候群への運動介入は中強度有酸素+レジスタンスの併用が標準的。生活習慣改善・栄養助言+医師による服薬管理を含む包括介入が望ましい(服薬の指示は医師の領域)。",
    explanationExam:
      "包括介入。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "断定不可",
      "危険",
    ],
    trapPoint: "包括対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["代謝症候群"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-377",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "case_study",
    question:
      "減量中に過食発作を訴えるクライアントへの最も適切な初期対応はどれか。",
    choices: [
      "発作を罰として捉えさせる",
      "発作の前後の状況(空腹・感情・睡眠・周期)を把握し、極端な制限の見直し+食事の質と頻度の再設計+必要時は心理職への紹介を準備",
      "更に厳しい制限を課す",
      "セッションを打ち切る",
    ],
    correctIndex: 1,
    explanationElementary:
      "過食発作は『悪い』のではなく、何かのサイン。原因を一緒に探す。必要なら専門家へ。",
    explanationTrainer:
      "過食発作はエネルギー不足・感情調節困難・周期等の複合要因。制限緩和+均等配分+食事の質。摂食障害寄りの兆候があれば心理職紹介。",
    explanationExam:
      "支援的介入と紹介。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "悪化",
      "支援放棄",
    ],
    trapPoint: "過食=悪い行動と短絡しない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["過食発作", "摂食障害"],
    tags: ["safety", "female_bodymake"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-378",
    chapterId: "c-2",
    lessonId: "l-2-1",
    type: "term",
    question:
      "骨密度の維持・向上に最も有効とされる運動様式の組合せはどれか。",
    choices: [
      "完全な安静",
      "荷重をかけるレジスタンストレーニング+衝撃を伴う運動(対象者に応じて段階的に)+栄養(タンパク質・カルシウム・ビタミンD)",
      "水泳のみ",
      "ストレッチのみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "骨は『重さや衝撃をかけて栄養を取る』ことで強くなる。水泳だけでは骨は強くなりにくい。",
    explanationTrainer:
      "骨密度維持は荷重レジスタンス+適切な衝撃(ジャンプ系を段階的に)が一般的推奨。栄養(タンパク質・カルシウム・ビタミンD)が併走。水泳は心肺に良いが骨密度刺激は限定的。",
    explanationExam:
      "骨密度の刺激。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "限定的",
      "限定的",
    ],
    trapPoint: "水泳=骨密度に十分の誤情報。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["骨密度"],
    tags: ["physiology", "special_population"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-379",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "膝関節の屈曲位で起こる『脛骨内旋』『脛骨外旋』の制限が小さい時、最も関連が深いのはどれか。",
    choices: [
      "肩甲骨可動",
      "膝関節屈曲位での副運動(回旋)で、伸展位ではほぼ起こらない『スクリューホームメカニズム』の理解",
      "頚椎屈曲",
      "前腕回内",
    ],
    correctIndex: 1,
    explanationElementary:
      "膝は伸ばすと固定されるけど、曲げた時だけ少しひねれる。",
    explanationTrainer:
      "膝関節は伸展位で『スクリューホームメカニズム』により固定され、屈曲位でわずかな脛骨回旋が許容される。完全伸展ではほぼロックされる。",
    explanationExam:
      "膝関節の特有運動。",
    whyOtherChoicesAreWrong: [
      "別領域",
      "(正解)",
      "別領域",
      "別領域",
    ],
    trapPoint: "膝の特性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スクリューホーム"],
    tags: ["joint_action", "anatomy_advanced"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-380",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "exercise_analysis",
    question:
      "プランクでクライアントが『お尻が高く上がっている』山形フォームになっている。最も適切な修正キューはどれか。",
    choices: [
      "更に高く上げる",
      "頭から踵まで一直線になるよう骨盤の前傾も後傾もない中立位を意識させ、腹圧+大臀筋活性を入れる",
      "腰を完全に落とす",
      "種目変更",
    ],
    correctIndex: 1,
    explanationElementary:
      "お尻が上がりすぎたら、頭から踵までまっすぐにする。",
    explanationTrainer:
      "プランク山形は腹圧不足を回避するための代償。脊柱中立+大臀筋活性+腹圧で一直線化。",
    explanationExam:
      "プランクの代償類型。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "悪化",
      "短絡",
    ],
    trapPoint: "代償の方向別。",
    relatedMuscles: ["腹横筋", "大臀筋"],
    relatedExercises: ["プランク"],
    relatedTerms: ["脊柱中立位"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-381",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントの治療歴(精神科通院・整形外科リハ等)を初回問診で確認する際の最も適切な配慮はどれか。",
    choices: [
      "答えを強要する",
      "目的(安全管理のためのリスク確認)を明示し、答えたくない項目への選択を尊重しつつ、運動可否判断に関わる情報を最小限で確認する",
      "プライベートを根掘り葉掘り",
      "確認しない",
    ],
    correctIndex: 1,
    explanationElementary:
      "なぜ聞くのかを伝えて、答えたくないことは無理に聞かない。",
    explanationTrainer:
      "敏感な情報の問診は目的提示・任意性尊重・最小限収集。職域に必要な範囲に限る。",
    explanationExam:
      "問診倫理。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "倫理違反",
      "リスク",
    ],
    trapPoint: "目的と尊重の両立。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["問診"],
    tags: ["ethics", "assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-382",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "safety",
    question:
      "セーフティバーが衝撃で曲がっているのに気づいた。最も適切な対応はどれか。",
    choices: [
      "そのまま使用",
      "使用を中止し、機器点検と修理・交換手続きを取り、代替手段を用意する",
      "気にせず続行",
      "クライアントに自己責任で使わせる",
    ],
    correctIndex: 1,
    explanationElementary:
      "機材が壊れていたら使わない。修理する。",
    explanationTrainer:
      "破損機器は使用中止し点検・修理・交換。代替手段を用意し、リスク記録を残す。",
    explanationExam:
      "施設安全管理。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "倫理問題",
    ],
    trapPoint: "機器安全。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["施設安全"],
    tags: ["safety", "operations"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-363",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "case_study",
    question:
      "懸垂(プルアップ)が1回もできないクライアントへの最も適切な段階化はどれか。",
    choices: [
      "通常懸垂で限界まで挑戦",
      "ネガティブプルアップ(エキセントリック)・アシスト付プルアップ・インバーテッドロウ・ラットプルダウン等で漸進的に筋力と動作習熟を構築",
      "片手プルアップから開始",
      "ベンチプレスで代替",
    ],
    correctIndex: 1,
    explanationElementary:
      "懸垂が0回でも、下ろす局面だけ・補助つき・斜め懸垂などで少しずつ近づける。",
    explanationTrainer:
      "プルアップ未達者の漸進: ネガティブ局面の練習、アシスト(チューブ・マシン)、インバーテッドロウ、ラットプルダウン等で筋力と動作習熟を積む。",
    explanationExam:
      "段階化の理解。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "別系統",
    ],
    trapPoint: "段階法。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["ラットプルダウン", "懸垂"],
    relatedTerms: ["ネガティブ", "アシスト"],
    tags: ["form", "case_study"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-364",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "ベントオーバーロウで脊柱が屈曲して『猫背の状態でバーを引く』フォーム不良の最も適切な修正キューはどれか。",
    choices: [
      "更に深く猫背にする",
      "ヒンジで股関節から折りたたみ、脊柱中立位を保ち、肩甲骨を寄せながら肘で引く意識を持つ",
      "膝を完全に伸ばしてバーを引く",
      "腰を反らせて引く",
    ],
    correctIndex: 1,
    explanationElementary:
      "丸まらず、お尻を後ろに引いて背中をまっすぐにしてから、肘で引く。",
    explanationTrainer:
      "ベントオーバーロウは脊柱中立位+ヒンジ+肘リード。脊柱屈曲は腰部負担増、過伸展も代償。",
    explanationExam:
      "代償の修正。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "別動作",
      "リスク",
    ],
    trapPoint: "中立位の重要性。",
    relatedMuscles: ["広背筋", "脊柱起立筋"],
    relatedExercises: ["ベントオーバーロウ"],
    relatedTerms: ["脊柱中立位", "ヒンジ"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-365",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "case_study",
    question:
      "肩関節の硬さで頭の上に腕が完全に上げられないクライアントへの介入として最も適切なのはどれか。",
    choices: [
      "強引に押し上げる",
      "胸椎モビリティ・肩屈曲ROM・大胸筋/広背筋/小胸筋の柔軟性を評価し、複合的なストレッチ+モビライゼーション+活性化で段階的に",
      "オーバーヘッド種目を無期限禁止",
      "首の前屈ストレッチのみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "腕が上がらない原因は『背中・肩・脇の硬さ』のことが多い。順番に柔らかくする。",
    explanationTrainer:
      "肩屈曲制限は胸椎伸展制限、大胸筋・広背筋・小胸筋短縮、肩甲帯機能不全の複合。段階的アプローチ。",
    explanationExam:
      "可動制限の根本介入。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "短絡",
      "片手落ち",
    ],
    trapPoint: "複合要因。",
    relatedMuscles: ["大胸筋", "広背筋", "小胸筋"],
    relatedExercises: [],
    relatedTerms: ["肩屈曲ROM", "胸椎モビリティ"],
    tags: ["flexibility", "case_study"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-366",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "case_study",
    question:
      "クライアントが『ベジタリアン(乳卵あり)で筋量を維持したい』と相談。最も適切な栄養助言はどれか。",
    choices: [
      "肉を食べないと筋肥大は不可能",
      "卵・乳製品・大豆・豆類・穀物の組合せで必須アミノ酸を確保しつつ、1日のタンパク質量と分散を意識する",
      "プロテインのみで完全代替",
      "栄養指導は医師の処方が必要",
    ],
    correctIndex: 1,
    explanationElementary:
      "肉を食べなくても、卵・牛乳・大豆・豆をうまく組み合わせれば筋肉は維持できる。",
    explanationTrainer:
      "ラクトオボベジタリアンでは卵・乳製品・大豆・豆類・穀物の組合せで必須アミノ酸を確保可能。総量と分散の管理。",
    explanationExam:
      "栄養選択の柔軟性。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "極端",
      "誤認",
    ],
    trapPoint: "食習慣の尊重。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ベジタリアン", "アミノ酸"],
    tags: ["nutrition", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-367",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "case_study",
    question:
      "セッション開始前にクライアントが涙ぐみ『今日は気分が落ちている』と訴える。最も適切な対応はどれか。",
    choices: [
      "予定通り高強度を実施",
      "感情を受容し、本日の強度・内容の合意を取り直す。必要に応じて軽い有酸素やストレッチに切り替える、あるいは中止を含めて本人と決める",
      "強引に明るくさせる",
      "セッションを直ちに終了",
    ],
    correctIndex: 1,
    explanationElementary:
      "気持ちが落ちている日は強くないメニューに変えるか、休む。話を聞いて一緒に決める。",
    explanationTrainer:
      "心理的状態に応じた介入調整。本人と内容を再合意。深い心理介入は職域外。",
    explanationExam:
      "対話と柔軟性。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "心理配慮。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["対話", "柔軟性"],
    tags: ["communication", "ethics"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-368",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "デロード(意図的に負荷量を下げる週)の目的として最も適切なのはどれか。",
    choices: [
      "戦力を完全に失う",
      "蓄積疲労の解消・神経筋回復・次フェーズへの再準備を目的に、計画的に負荷量を下げる週を設ける",
      "デロードは怪我の原因",
      "デロードは必要ない",
    ],
    correctIndex: 1,
    explanationElementary:
      "数週に一度、強度や量を意図的に落とす『お休み週』。回復のために大切。",
    explanationTrainer:
      "デロードは蓄積疲労の解消・神経筋回復・次フェーズの再準備を狙う計画的な負荷低減週。継続的進化のために必要。",
    explanationExam:
      "ピリオダイゼーション要素。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "計画的低減の意義。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["デロード", "ピリオダイゼーション"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-369",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントの友人がジムに体験参加し、トレーナーに『紹介クライアントの裏情報を教えて』と尋ねた。最も適切な対応はどれか。",
    choices: [
      "知っていることを共有",
      "守秘義務の観点から個人情報・状況は共有できない旨を伝え、関連質問は本人に直接確認するよう案内する",
      "SNSで情報を渡す",
      "対話を断つ",
    ],
    correctIndex: 1,
    explanationElementary:
      "他のクライアントの情報を他人に教えるのは違反。",
    explanationTrainer:
      "守秘の応用。友人含む第三者への情報共有は本人同意なしでは原則不可。",
    explanationExam:
      "倫理の応用。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "違反",
      "極端",
    ],
    trapPoint: "知人関係でも例外なし。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["守秘"],
    tags: ["ethics", "privacy"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-370",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "Valsalva中に視界がぼやけ、立ちくらみがする症状が出た。最も適切な対応はどれか。",
    choices: [
      "Valsalvaを継続",
      "即時に呼気・休息へ移行し、症状が落ち着くまで運動を中止。再発・遷延があれば医療相談を促す",
      "次のセットも全てValsalva",
      "重量を増やす",
    ],
    correctIndex: 1,
    explanationElementary:
      "息を止めて目がぼやけたり、立ちくらみが出たらすぐ止めて休む。",
    explanationTrainer:
      "Valsalva中の症状(視覚異常・立ちくらみ)は即時中断と休息。再発時は医療相談。",
    explanationExam:
      "リスク症状への即時対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "悪化",
      "リスク",
    ],
    trapPoint: "中止判断。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Valsalva"],
    tags: ["safety", "breathing"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-371",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントのプログラム改訂のタイミングとして、最も適切な指標の組合せはどれか。",
    choices: [
      "クライアントが飽きた時のみ",
      "目標進捗・主観反応・パフォーマンス停滞・体組成変化・モチベーション低下などの指標を組み合わせて判断",
      "毎セッションで改訂",
      "改訂は3年に1度",
    ],
    correctIndex: 1,
    explanationElementary:
      "プログラムを変える時は、結果・気持ち・体の変化を見て決める。",
    explanationTrainer:
      "プログラム改訂は複数指標(目標進捗・体組成・主観反応・パフォーマンス・モチベーション)を統合して判断。",
    explanationExam:
      "改訂の根拠。",
    whyOtherChoicesAreWrong: [
      "片寄り",
      "(正解)",
      "過剰",
      "不足",
    ],
    trapPoint: "多元評価。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プログラム改訂"],
    tags: ["program_design", "assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-372",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが目標達成後に『次の目標が見つからない』と空虚感を訴える。最も適切な対話アプローチはどれか。",
    choices: [
      "強引に新目標を押し付ける",
      "達成を共に喜び、本人の価値観・関心・生活全体での意味を一緒に探索する。健康・スキル・人間関係・社会的役割等の多面でアイデンティティの再構築をサポート",
      "セッションを打ち切る",
      "前の目標に固執させる",
    ],
    correctIndex: 1,
    explanationElementary:
      "目標を達成した時の『虚しさ』は自然な感情。次の意味を一緒に探す。",
    explanationTrainer:
      "達成後の空虚感は珍しくない反応。本人の価値観・関心・生活全体での意味を探索することで、新たな目標が自然に立ち上がる。深い心理介入は職域外。",
    explanationExam:
      "対話の質と境界線。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "支援放棄",
      "停滞",
    ],
    trapPoint: "空虚感への対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["価値観", "アイデンティティ"],
    tags: ["communication"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-353",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "exercise_analysis",
    question:
      "オーバーヘッドスクワット(バーを頭上で保持)の主な目的として最も適切なのはどれか。",
    choices: [
      "上半身のみの筋肥大",
      "全身の可動性・体幹安定・姿勢制御の総合的評価/トレーニング",
      "肩関節屈曲のみの評価",
      "最大筋力の絶対値測定",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーを頭の上に持ったまましゃがむ難しい種目。体全体の動きや姿勢のクセを見るのに使う。",
    explanationTrainer:
      "オーバーヘッドスクワットは肩屈曲・胸椎伸展・股関節・足関節背屈の連動を要する高難度動作で、可動性・安定性・動作制御の総合評価とトレーニングに有用。",
    explanationExam:
      "種目の目的。",
    whyOtherChoicesAreWrong: [
      "目的外",
      "(正解)",
      "限定的",
      "別目的",
    ],
    trapPoint: "目的の本質。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["オーバーヘッドスクワット", "動作評価"],
    tags: ["assessment", "form"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-354",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "term",
    question: "『フォースカップル』の概念として最も適切なのはどれか。",
    choices: [
      "単一筋による単一方向の力",
      "複数筋が異なる方向に働き、合成として目的の関節動作を生み出す協調パターン",
      "拮抗筋の単独活動",
      "重力と摩擦の関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "複数の筋肉が違う方向に引っ張り合って、合わせ技で1つの動きを作る仕組み。",
    explanationTrainer:
      "フォースカップル: 複数筋が異なる引っ張り方向で同時に働き、合成として関節動作(例: 肩甲骨上方回旋を上部僧帽+下部僧帽+前鋸筋で生成)を実現する。",
    explanationExam:
      "肩甲骨運動で頻出。",
    whyOtherChoicesAreWrong: [
      "単純化",
      "(正解)",
      "別概念",
      "別概念",
    ],
    trapPoint: "用語の正確さ。",
    relatedMuscles: ["僧帽筋", "前鋸筋"],
    relatedExercises: [],
    relatedTerms: ["フォースカップル", "肩甲骨上方回旋"],
    tags: ["biomechanics", "anatomy"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-355",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "減量結果として体重は3kg減ったが、BIA体組成計の体脂肪率はほぼ不変、ウエスト周径囲は3cm減。最も適切な解釈はどれか。",
    choices: [
      "効果なし",
      "BIAは条件依存で精度に限界がある。複数指標(写真・周径囲・体感)を含めると体組成は改善している可能性が高い",
      "BIAだけで判断する",
      "BIAは無意味と断定",
    ],
    correctIndex: 1,
    explanationElementary:
      "BIAだけ変わらなくても、ウエストや見た目が良くなっていれば成果あり。",
    explanationTrainer:
      "BIA単独の解釈は条件依存性で揺らぐ。複数指標を組み合わせて多面評価。本ケースは周径囲改善あり=ポジティブシグナル。",
    explanationExam:
      "多元指標の意義。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "限定的",
      "断定不可",
    ],
    trapPoint: "単一指標の落とし穴。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["BIA", "周径囲"],
    tags: ["assessment", "case_study"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-356",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "case_study",
    question:
      "減量目的のクライアントに『脂肪燃焼ゾーン(低強度有酸素のみ)が最適』と断定する助言の評価として最も適切なのはどれか。",
    choices: [
      "完全に正しい",
      "低強度では脂肪利用率は相対的に高いが、減量の主因は総消費エネルギーであり、高強度・レジスタンスとの組合せが除脂肪体重保持と継続性に有利な場合が多い",
      "脂肪燃焼ゾーンは存在しない",
      "高強度しか効果がない",
    ],
    correctIndex: 1,
    explanationElementary:
      "『脂肪燃焼ゾーン』だけが効くわけじゃない。トータルの消費量と筋肉を残すことが大事。",
    explanationTrainer:
      "脂肪利用率(%)は強度依存で低強度寄り。だが減量は総消費エネルギーが主因。レジスタンス併用で除脂肪体重保持。極端な単一戦略は不適。",
    explanationExam:
      "極端な断定の評価。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "断定不可",
      "断定不可",
    ],
    trapPoint: "都市伝説の解体。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["脂肪燃焼ゾーン", "総消費"],
    tags: ["physiology", "myth"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-357",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "クライアントがセッション中に激しい喘鳴(ぜんめい)と呼吸困難を訴え、過去に喘息と申告がある。最も適切な対応はどれか。",
    choices: [
      "強度を上げて発作を抑える",
      "運動を中止し安静、医師から処方された吸入薬の使用を促し、改善なければ救急要請",
      "ストレッチで対応",
      "水を飲ませて様子見",
    ],
    correctIndex: 1,
    explanationElementary:
      "ゼーゼーして息ができない時は、すぐ止めて吸入薬を使って、悪ければ救急車。",
    explanationTrainer:
      "運動誘発性気管支攣縮(EIB)を含む喘息発作。中止・安静・処方吸入薬の使用支援(処方の確認は事前に取得)・改善なければ救急。",
    explanationExam:
      "緊急時対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "対応不足",
      "対応不足",
    ],
    trapPoint: "中止+処方薬+救急の優先順位。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["喘息", "EIB"],
    tags: ["safety", "emergency", "special_population"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-358",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "原則『可逆性』が示すものとして最も適切なのはどれか。",
    choices: [
      "トレーニング効果は永久に維持される",
      "一度獲得した適応は、停止すれば徐々に失われる(use it or lose it)",
      "可逆性とは負荷の方向のこと",
      "可逆性は栄養のみに関する原則",
    ],
    correctIndex: 1,
    explanationElementary:
      "鍛えても、やめると徐々に元に戻る。続けることが大事。",
    explanationTrainer:
      "可逆性=デトレーニングで適応が失われる原則。維持には継続的な刺激が必要。",
    explanationExam:
      "原則の名称と意味。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "原則名と意味。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["可逆性", "デトレーニング"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-359",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "目標達成過程で『マイクロゴール(週単位の小さな目標)』を設定する利点として最も適切なのはどれか。",
    choices: [
      "達成感を遠ざける",
      "短期の小さな成功体験を積むことで自己効力感と継続率を高める",
      "計画を曖昧にする",
      "本人の権限を弱める",
    ],
    correctIndex: 1,
    explanationElementary:
      "週ごとの小さな目標は『できた!』を積み重ねて、続ける力を育てる。",
    explanationTrainer:
      "マイクロゴール: 達成可能な短期目標で自己効力感を高め、長期目標への一貫性を支援。",
    explanationExam:
      "目標の階層化。",
    whyOtherChoicesAreWrong: [
      "逆",
      "(正解)",
      "逆",
      "逆",
    ],
    trapPoint: "階層化の理解。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["マイクロゴール", "自己効力感"],
    tags: ["goal"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-360",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question:
      "プロテイン1食量の目安として、近年の文献で示される一般成人(若年〜中年)の参考レンジはどれか。",
    choices: [
      "1食5g以下",
      "1食20〜40g程度を3〜5回/日に分散(個人差・体格による)",
      "1食200g固定",
      "摂取量に上限なし",
    ],
    correctIndex: 1,
    explanationElementary:
      "1回あたり20〜40gを目安に、1日3〜5回に分けて摂ると効率が良い。",
    explanationTrainer:
      "1食あたりタンパク質20〜40g程度を3〜5食/日に分散することで合成刺激と効率を確保するアプローチが現代的に支持される。体格・年齢で調整。",
    explanationExam:
      "1食量の参考。",
    whyOtherChoicesAreWrong: [
      "不足",
      "(正解)",
      "過剰",
      "誤情報",
    ],
    trapPoint: "数値レンジ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["タンパク質配分"],
    tags: ["nutrition"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-361",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "ジム退会したクライアントから『これまでのセッションログを全削除してほしい』と要請があった。最も適切な対応はどれか。",
    choices: [
      "拒否",
      "事業所方針・法令(保存義務)を確認し、可能な範囲で本人の意思に従い削除/匿名化を行う。保存義務がある場合はその旨と保存期間を伝える",
      "SNSに公開してから削除",
      "本人が忘れた頃に削除",
    ],
    correctIndex: 1,
    explanationElementary:
      "クライアントが『消して』と言ったら、ルールの範囲内で対応する。",
    explanationTrainer:
      "本人の権利(忘れられる権利等)と保存義務のバランス。事業所方針と法令に従い対応。",
    explanationExam:
      "個人情報運用の応用。",
    whyOtherChoicesAreWrong: [
      "権利侵害",
      "(正解)",
      "違反",
      "誤対応",
    ],
    trapPoint: "本人意思×法的義務。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["忘れられる権利", "個人情報"],
    tags: ["legal", "privacy"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-362",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "スポッターが介入する判断基準として最も適切なのはどれか。",
    choices: [
      "毎レップ補助",
      "事前合意したルール(例: 残り何回で補助)、明らかな失敗時、痛みの訴え、フォーム崩壊で介入。むやみな介入は心理的・物理的混乱を招く",
      "補助は不要",
      "クライアントの希望と関係なく勝手に介入",
    ],
    correctIndex: 1,
    explanationElementary:
      "スポッターは『この時に補助する』を事前に決めて、その時だけ動く。",
    explanationTrainer:
      "スポッター介入は事前合意ルール+客観的失敗兆候+安全危機時。むやみな介入はリフトの破綻と関係性を損ねる。",
    explanationExam:
      "介入の判断。",
    whyOtherChoicesAreWrong: [
      "目的外",
      "(正解)",
      "リスク",
      "倫理問題",
    ],
    trapPoint: "事前合意の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッター介入"],
    tags: ["safety", "spotting"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-343",
    chapterId: "c-5",
    lessonId: "l-5-3",
    type: "term",
    question: "肩甲上腕リズム(scapulohumeral rhythm)の一般的な目安として最も適切な比率はどれか。",
    choices: [
      "肩甲上腕関節:肩甲胸郭関節 = 1:1",
      "180度の腕挙上で、概ね肩甲上腕関節120度:肩甲胸郭関節60度(=2:1)とされる目安",
      "10:1で肩甲胸郭はほぼ動かない",
      "肩甲胸郭関節のみ動く",
    ],
    correctIndex: 1,
    explanationElementary:
      "腕を上げるとき、肩の関節と肩甲骨が『2:1』で連動して動く。",
    explanationTrainer:
      "肩甲上腕リズム=肩関節挙上時の肩甲上腕関節と肩甲胸郭関節の動きの比率で、一般に約2:1が目安。リズム異常は肩のインピンジメントや代償の指標となりうる。",
    explanationExam:
      "比率の目安。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "比率の数値。",
    relatedMuscles: ["僧帽筋", "前鋸筋"],
    relatedExercises: [],
    relatedTerms: ["肩甲上腕リズム"],
    tags: ["anatomy", "biomechanics"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-344",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question:
      "骨盤の左右側方傾斜(対側挙上・落下=トレンデレンブルグ徴候様)に最も関連する筋はどれか。",
    choices: [
      "大胸筋",
      "立脚側の中臀筋",
      "上腕二頭筋",
      "腓腹筋",
    ],
    correctIndex: 1,
    explanationElementary:
      "片脚で立つときに、骨盤が傾かないように支えるのが反対側の『中臀筋』。",
    explanationTrainer:
      "片脚立位中の対側骨盤落下は立脚側の中臀筋弱化(または機能不全)を示唆。トレンデレンブルグ徴候様の所見。",
    explanationExam:
      "歩行・片脚動作の評価。",
    whyOtherChoicesAreWrong: [
      "別領域",
      "(正解)",
      "別領域",
      "下腿",
    ],
    trapPoint: "対側に注意。",
    relatedMuscles: ["中臀筋"],
    relatedExercises: [],
    relatedTerms: ["トレンデレンブルグ徴候", "骨盤側方傾斜"],
    tags: ["assessment", "anatomy"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-345",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "ヒップスラスト中に首を強く反らせて挙上の補助に使うクライアントへの最も適切な修正はどれか。",
    choices: [
      "更に大きく首を反らせる",
      "顎を軽く引いて頚椎中立、肩甲帯下制、肋骨締めで腹圧、足裏全体で押す動線を再構築",
      "首だけを鍛える",
      "種目を中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "首ではなくお腹で支えて、お尻で押し上げる。",
    explanationTrainer:
      "頚椎過伸展で挙上を補助するパターンは肋骨アライメント不全と腹圧不足。顎引き・肩甲帯下制・肋骨締めで頚椎中立を保持。",
    explanationExam:
      "代償の連鎖。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "目的外",
      "短絡",
    ],
    trapPoint: "頚椎の代償。",
    relatedMuscles: [],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["頚椎中立"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-346",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "1セッション内での種目順序として、一般的に最も適切なのはどれか。",
    choices: [
      "アイソレーション → 複合 → 補助",
      "ウォームアップ → 複合主種目(高神経筋負荷) → 補助・アイソレーション → クールダウン",
      "クールダウン → 主種目 → ウォームアップ",
      "順序は無関係",
    ],
    correctIndex: 1,
    explanationElementary:
      "順番は『準備→大きい種目→細かい種目→締め』が基本。",
    explanationTrainer:
      "セッション順序は神経筋疲労前に主種目を実施し、後半に補助・アイソレーションへ。プログラム目的に応じた変則あり。",
    explanationExam:
      "順序の常識。",
    whyOtherChoicesAreWrong: [
      "原則違反",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "順序の常識。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["種目順序"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-347",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "クライアントが『運動前にエナジードリンク2本をルーティンにしている』と話す。最も適切な助言はどれか。",
    choices: [
      "より多く摂取するよう推奨",
      "カフェイン量・心血管影響・睡眠影響を伝え、過剰摂取の懸念を共有。既往・服薬がある場合は医師確認を促す",
      "禁止と断言",
      "1日10本まで容認",
    ],
    correctIndex: 1,
    explanationElementary:
      "エナジードリンクの飲みすぎは心臓や眠りに悪影響。理由を伝えて減らすよう勧める。",
    explanationTrainer:
      "高用量カフェインは心血管・睡眠・依存リスク。情報提供+意思決定支援、必要時は医師相談を促す。",
    explanationExam:
      "情報提供と紹介。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "断定不要",
      "リスク",
    ],
    trapPoint: "情報×紹介。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["カフェイン", "エナジードリンク"],
    tags: ["nutrition", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-348",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントとトレーナーの間で個人的な恋愛感情が芽生えた。最も適切な対応はどれか。",
    choices: [
      "業務関係を保ったまま私的関係を始める",
      "プロフェッショナルバウンダリの観点から業務関係と私的関係の併存はリスクを伴うと認識し、事業所方針・倫理規範に従い適切に対処する(担当変更や関係見直しの相談を含む)",
      "本人に隠して継続",
      "クライアントに罰則を課す",
    ],
    correctIndex: 1,
    explanationElementary:
      "トレーナーとクライアントの恋愛は、立場が違うので関係性に影響が出る。会社や規範に従って正しく対処する。",
    explanationTrainer:
      "デュアルリレーションシップは判断バイアス・依存・搾取リスク。事業所方針・倫理規範に従い、担当変更や関係見直し等の措置を取る。",
    explanationExam:
      "倫理の核。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "倫理違反",
      "倫理違反",
    ],
    trapPoint: "二重関係。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["デュアルリレーションシップ"],
    tags: ["ethics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-349",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "case_study",
    question:
      "全身W-Upの後、本セットがバックスクワットの場合の特異的W-Upの最も適切な例はどれか。",
    choices: [
      "ベンチプレスを軽く実施",
      "自重スクワット→空バー→本セット重量に近づける2〜3段階のランプセットを実施",
      "ストレッチを30分連続",
      "片脚跳躍を限界まで",
    ],
    correctIndex: 1,
    explanationElementary:
      "本番に近い動きを軽く何回かやってから本セットに入る。",
    explanationTrainer:
      "特異的W-Upは本セットと同一動作のランプアップで神経筋準備。本セット重量に向けて段階増。",
    explanationExam:
      "特異的W-Upの実装。",
    whyOtherChoicesAreWrong: [
      "別種目",
      "(正解)",
      "誤配置",
      "リスク",
    ],
    trapPoint: "特異性。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["特異的W-Up", "ランプセット"],
    tags: ["warmup"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-350",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "腕立てプッシュアップテスト(連続回数)で評価できる主な要素として最も適切なのはどれか。",
    choices: [
      "下肢の柔軟性",
      "上肢押す動作の筋持久力と一定の体幹安定能力",
      "心肺持久力のみ",
      "握力",
    ],
    correctIndex: 1,
    explanationElementary:
      "プッシュアップの連続回数は『胸・腕の持久力』と『体幹の安定』を見る。",
    explanationTrainer:
      "プッシュアップテストは上肢押す動作の筋持久力指標。体幹安定の関与も大きい。各国基準で性別・年齢別の規範値が示される。",
    explanationExam:
      "テスト目的。",
    whyOtherChoicesAreWrong: [
      "別領域",
      "(正解)",
      "別領域",
      "別指標",
    ],
    trapPoint: "測定対象。",
    relatedMuscles: [],
    relatedExercises: ["プッシュアップ"],
    relatedTerms: ["筋持久力テスト"],
    tags: ["assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-351",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "セッション中、クライアントが他のクライアントの悪口を言い始めた。最も適切な対応はどれか。",
    choices: [
      "一緒に悪口で盛り上がる",
      "話題をやさしく転換し、現在の目標とトレーニングに焦点を戻す。守秘義務上、他クライアントの情報共有はしない",
      "強く叱る",
      "黙って同調",
    ],
    correctIndex: 1,
    explanationElementary:
      "他人の悪口に乗らず、話題を本人のトレーニングに戻す。",
    explanationTrainer:
      "悪口への同調は他クライアントへの守秘・公平性違反。トピック転換+焦点回復で関係性を維持。",
    explanationExam:
      "倫理の現場運用。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "関係性損失",
      "倫理違反",
    ],
    trapPoint: "守秘の応用。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["守秘", "公平性"],
    tags: ["ethics", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-352",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "クライアントがリフティングベルトに依存し、軽負荷でも常時装着している。最も適切な助言はどれか。",
    choices: [
      "終始装着を肯定",
      "ベルトはフォーム代替ではなく、軽負荷では腹圧自体の発達を妨げる可能性があるため、種目・重量に応じて装着/非装着を使い分ける旨を伝える",
      "ベルトを絶対禁止",
      "ベルトに頼って腹圧は不要と伝える",
    ],
    correctIndex: 1,
    explanationElementary:
      "ベルトは『重い時だけ』。軽い時は自分のお腹の力を育てる方が大事。",
    explanationTrainer:
      "リフティングベルト常時装着は腹圧獲得を阻害しうる。種目・重量に応じた使い分けを教育。",
    explanationExam:
      "道具と能力の関係。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "断定不要",
      "誤情報",
    ],
    trapPoint: "使い分けの理解。",
    relatedMuscles: ["腹横筋"],
    relatedExercises: [],
    relatedTerms: ["リフティングベルト", "腹圧"],
    tags: ["equipment", "form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-333",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "骨盤の『前傾』が起こる時の脊柱の連動として最も適切なのはどれか。",
    choices: [
      "腰椎は屈曲する",
      "腰椎の前弯(伸展)が増加する",
      "脊柱全体が完全に直立する",
      "頚椎のみ屈曲する",
    ],
    correctIndex: 1,
    explanationElementary:
      "骨盤が前に倒れると、腰の反りが大きくなる。",
    explanationTrainer:
      "骨盤前傾(anterior pelvic tilt)では仙骨基底面が前下方を向き、腰椎前弯(伸展)が増加する。腸腰筋・大腿直筋短縮、大臀筋・腹横筋活性低下が複合することが多い。",
    explanationExam:
      "骨盤と脊柱の連動。",
    whyOtherChoicesAreWrong: [
      "逆",
      "(正解)",
      "誤情報",
      "別領域",
    ],
    trapPoint: "骨盤動作と脊柱連動。",
    relatedMuscles: ["腸腰筋", "大臀筋", "腹横筋"],
    relatedExercises: [],
    relatedTerms: ["骨盤前傾", "腰椎前弯"],
    tags: ["joint_action", "posture"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-334",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "腰椎の動作可動の傾向として最も適切な説明はどれか。",
    choices: [
      "全方向で大きな可動域を持つ",
      "屈曲・伸展は中程度、回旋は限定的(主に胸椎)、側屈は中程度",
      "回旋を主動する関節である",
      "可動性は全く持たない",
    ],
    correctIndex: 1,
    explanationElementary:
      "腰の骨は前後に曲げやすいけど、ひねりは苦手(ひねりは胸の骨が主担当)。",
    explanationTrainer:
      "腰椎は屈伸・側屈に比して回旋可動が小さい。回旋は主に胸椎(thoracic rotation)が担う。腰椎で強く回旋すると組織負担が増す。",
    explanationExam:
      "脊柱領域別の可動。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "回旋は胸椎主体。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["腰椎", "胸椎回旋"],
    tags: ["joint_action"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-335",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "ロシアンツイスト(座位回旋種目)で腰部に違和感を訴えるクライアントへの最も適切な修正方針はどれか。",
    choices: [
      "回旋を一気に大きく増やす",
      "可動を腰椎主体ではなく胸椎主体へ誘導し、両足設置・骨盤後傾の意識・小さな可動からの段階導入を行う",
      "強引に高重量で挑む",
      "ロシアンツイストを永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "腰でひねらず、胸でひねる。動きは小さく始める。",
    explanationTrainer:
      "腰椎回旋過多は組織負担。胸椎主導の可動誘導+骨盤後傾+小可動から段階導入で再構築。",
    explanationExam:
      "脊柱領域の役割分担。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "ひねりは胸椎主体。",
    relatedMuscles: ["外腹斜筋", "内腹斜筋"],
    relatedExercises: ["ロシアンツイスト"],
    relatedTerms: ["胸椎回旋"],
    tags: ["form", "biomechanics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-336",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "ボックススクワット(ベンチに座る位置までしゃがむスクワット)の特徴として最も適切なのはどれか。",
    choices: [
      "可動を完全にゼロにする種目",
      "深さの基準を物理的に固定でき、ヒンジ動作の習熟・後鎖優位の挙上の教育に活用できる",
      "脚を全く使わない種目",
      "ジャンプ系種目",
    ],
    correctIndex: 1,
    explanationElementary:
      "ベンチに座る位置で止まるスクワット。深さが安定して、お尻と裏ももを意識しやすい。",
    explanationTrainer:
      "ボックススクワットは深さの基準化と後鎖優位の挙上教育に有用。座面の高さで難度調整可能。",
    explanationExam:
      "種目バリエーション。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "別種目",
    ],
    trapPoint: "バリエーションの理解。",
    relatedMuscles: ["大臀筋", "ハムストリングス"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["ボックススクワット"],
    tags: ["form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-337",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "case_study",
    question:
      "減量中の女性クライアントから『朝食を欠食している』と聞いた。トレーナーの最も適切な対応はどれか。",
    choices: [
      "そのまま継続させる",
      "朝食欠食の理由(時間・食欲・嗜好)を確認し、簡便で総タンパク質・微量栄養素を確保できる選択肢(プレ調理・低調理品など)を提案、欠食固定の影響を本人と共有",
      "1日全食を抜くよう推奨",
      "サプリで完全置換を強制",
    ],
    correctIndex: 1,
    explanationElementary:
      "朝食を抜く理由を聞いて、続けやすい工夫を一緒に考える。",
    explanationTrainer:
      "朝食欠食が長期固定すると総タンパク質の均等配分が崩れやすい。理由把握+簡便案提示で実装可能性を高める。職域内の助言にとどめる。",
    explanationExam:
      "現場対応。",
    whyOtherChoicesAreWrong: [
      "支援不足",
      "(正解)",
      "リスク",
      "強制不可",
    ],
    trapPoint: "対話で実装する。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["朝食", "タンパク質配分"],
    tags: ["nutrition", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-338",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "副業として個別のオンラインコーチを希望する場合、運用上トレーナーが最も配慮すべきはどれか。",
    choices: [
      "事業所就業規則・契約上の競業避止・個人情報の取り扱いを確認し、所属事業所との利害衝突を回避する",
      "事業所の方針は無視",
      "事業所のクライアントを引き抜く",
      "副業の存在を一切開示しない",
    ],
    correctIndex: 0,
    explanationElementary:
      "副業を始めるなら、会社の規則と『お客さんを取り合わない』ルールをまず確認する。",
    explanationTrainer:
      "副業は就業規則・競業避止条項・個人情報の取り扱いに関する事業所方針を確認・遵守する。トラブル回避と倫理の両面で重要。",
    explanationExam:
      "労務・倫理。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "違反",
      "倫理違反",
      "倫理問題",
    ],
    trapPoint: "副業×競業避止。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["競業避止", "就業規則"],
    tags: ["legal", "ethics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-339",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "ベンチプレスの『ハンドオフ(バーをラックから出す動作)』でスポッターが取るべき最も安全な手の使い方はどれか。",
    choices: [
      "クライアントの邪魔をしないため触れない",
      "片手または両手でバーをやさしくサポートし、合図に合わせて最終的にクライアントの腕の上にバー軌道を整えてから手を離す",
      "セットアップ後すぐに離れて立ち去る",
      "クライアントの頭を支える",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーをラックから出すとき、合図に合わせて軽く支えて、軌道がそろってから手を離す。",
    explanationTrainer:
      "ハンドオフは合図(『3,2,1』)とともにバーをサポートし、軌道安定後に手を離す。離れすぎ・無対応はリスク、頭部サポートは別領域。",
    explanationExam:
      "ハンドオフ手順。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "別目的",
    ],
    trapPoint: "ハンドオフの基本。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["ハンドオフ"],
    tags: ["safety", "spotting"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-340",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "SMART目標を3回設定したが、いずれも未達。原因分析として最も適切な視点はどれか。",
    choices: [
      "クライアントの努力不足を断定",
      "目標のA(Achievable)・R(Relevant)が本人の現状と合っていたかを再評価し、必要なら難度・期限・本人の価値観を再調整する",
      "目標設定を放棄",
      "セッションを打ち切る",
    ],
    correctIndex: 1,
    explanationElementary:
      "目標が続けて達成できない時は、目標自体が現状に合っていない可能性を見直す。",
    explanationTrainer:
      "未達の連続はAchievability/Relevanceのミスマッチを示唆。難度・期限・価値観を再評価し、本人と再合意。",
    explanationExam:
      "目標再評価。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "支援放棄",
      "支援放棄",
    ],
    trapPoint: "目標と本人の整合。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART"],
    tags: ["goal", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-341",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "case_study",
    question:
      "心拍計を装着しているクライアントの心拍数が、休息中も150bpmを下回らず動悸の自覚もある。最も適切な対応はどれか。",
    choices: [
      "強度を更に上げる",
      "セッションを中止し、症状観察と医療機関受診を促す。BLS準備も念頭に",
      "ストレッチで様子を見る",
      "コーヒーを飲ませる",
    ],
    correctIndex: 1,
    explanationElementary:
      "休んでいるのに脈が下がらない・ドキドキするのは危険サイン。すぐ運動を止めて医療へ。",
    explanationTrainer:
      "持続性の頻脈+動悸はリスク事象。即時中止と医療連携。BLS準備を念頭に置く。",
    explanationExam:
      "中止基準。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "対応不足",
      "悪化",
    ],
    trapPoint: "中止+紹介。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["頻脈", "中止基準"],
    tags: ["safety", "emergency"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-342",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question: "ストレッチが筋に与える急性効果として、最も適切でないのはどれか。",
    choices: [
      "一時的なROM拡大",
      "神経学的抑制(Golgi腱器官等)による筋緊張低下",
      "心理的弛緩感",
      "永続的な筋線維の数の増加",
    ],
    correctIndex: 3,
    explanationElementary:
      "ストレッチで筋肉の数が増えることはない。可動域や感覚は良くなるが、本数は変わらない。",
    explanationTrainer:
      "ストレッチの急性効果はROM増・神経学的抑制・心理的弛緩。筋線維数(hyperplasia)の即時増加は現状の科学的知見では認められない。",
    explanationExam:
      "『該当しない』。",
    whyOtherChoicesAreWrong: [
      "効果あり",
      "効果あり",
      "効果あり",
      "(正解)該当しない",
    ],
    trapPoint: "効果の限界。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ROM", "ストレッチ効果"],
    tags: ["flexibility", "physiology"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-323",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question:
      "トレーニング後の栄養摂取タイミングについて、現代的に妥当な助言はどれか。",
    choices: [
      "ゴールデンタイム(30分以内)を逃すと一切の効果が消える",
      "1日の総タンパク質量と均等配分が最重要で、運動後1〜2時間以内に十分量のタンパク質を摂ると実務上は問題ない",
      "運動後の栄養は不要",
      "運動直後にカフェインのみ摂取が最適",
    ],
    correctIndex: 1,
    explanationElementary:
      "『運動後30分以内じゃないとダメ』は厳密すぎ。1日のトータルとバランスが大事。",
    explanationTrainer:
      "アナボリックウィンドウ(30分以内)は近年再検証され、1日の総タンパク質量と均等配分(3〜5食/日に分散)が主要因とされる報告がある。実務的には運動後1〜2時間以内に十分量を摂れば十分。",
    explanationExam:
      "極端な助言を見抜く。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "都市伝説の修正。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["アナボリックウィンドウ", "タンパク質"],
    tags: ["nutrition", "myth"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-324",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "program_design",
    question:
      "有酸素運動の頻度・強度・時間の一般推奨として、健康な成人にとって最も妥当な目安はどれか。",
    choices: [
      "週1回・1分・低強度",
      "中強度なら週150分以上、または高強度なら週75分以上を組み合わせるのが一般的目安",
      "毎日6時間以上の連続有酸素",
      "有酸素は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "中くらいの運動なら週150分、激しい運動なら週75分が一般的な目安。",
    explanationTrainer:
      "成人の有酸素推奨目安は中強度150-300分/週または高強度75-150分/週(各国ガイドラインで類似)。レジスタンスは週2回以上を追加。",
    explanationExam:
      "量の目安。",
    whyOtherChoicesAreWrong: [
      "不足",
      "(正解)",
      "過剰",
      "誤情報",
    ],
    trapPoint: "数値の常識。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["有酸素推奨量"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-325",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "ローバースクワット(後部三角筋上にバー)で前傾が大きくなりすぎ、グッドモーニング様になっている。最も適切な対応はどれか。",
    choices: [
      "更に前傾を増やす",
      "胸を起こす意識+足幅・つま先方向の調整+ハイバーへの変更で過度な前傾を低減し、必要時はROMを段階的に確保",
      "前傾を完全に止めて直立で実施",
      "重量を倍にして耐える",
    ],
    correctIndex: 1,
    explanationElementary:
      "前のめりになりすぎたら、ハイバーに変える/足幅を調整。",
    explanationTrainer:
      "過度の前傾はバー位置・前足部接地・骨格・モビリティの複合要因。ハイバー化やスタンス再調整、可動性介入を組み合わせる。",
    explanationExam:
      "代替バリエーション。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "別動作",
      "リスク",
    ],
    trapPoint: "バリエーションでの解決。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["ハイバー", "ローバー"],
    tags: ["biomechanics", "form"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-326",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが『今日はやる気が出ない』と言い、座って動こうとしない。動機づけ面接的アプローチで最も適切な初手はどれか。",
    choices: [
      "強引にメニューを進める",
      "気持ちを受け止めた後、『5分だけ歩く・呼吸を整える』など最小ステップを提案し本人に選んでもらう",
      "セッションを直ちに終了",
      "他のクライアントと比較して励ます",
    ],
    correctIndex: 1,
    explanationElementary:
      "やる気が出ない時は、最小の1歩を提案する。",
    explanationTrainer:
      "MIの最小行動(tiny commitment)提案。受容→選択肢提示→本人選択で自己効力感を支援。比較・強要は逆効果。",
    explanationExam:
      "対話技法。",
    whyOtherChoicesAreWrong: [
      "強要",
      "(正解)",
      "支援放棄",
      "倫理問題",
    ],
    trapPoint: "最小ステップ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["動機づけ面接"],
    tags: ["communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-327",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "exercise_analysis",
    question:
      "サイドプランクで下側の肩に痛み・違和感が出るクライアントへの最も適切な初手はどれか。",
    choices: [
      "そのまま継続",
      "肘の位置を肩の真下に整える、肘下にマット、必要時は膝つきサイドプランクへ後退、改善なければ評価",
      "上側の手で持ち上げて補助",
      "片手プッシュアップへ変更",
    ],
    correctIndex: 1,
    explanationElementary:
      "肩が痛い時は肘の位置を肩の真下に。膝つきに戻してOK。",
    explanationTrainer:
      "サイドプランク肩痛は肘位置不適・肩甲帯不安定・接地痛が原因に。位置調整・マット・膝つき後退で段階管理。",
    explanationExam:
      "段階法と評価。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "本質的解決ではない",
      "別種目",
    ],
    trapPoint: "段階法。",
    relatedMuscles: [],
    relatedExercises: ["サイドプランク"],
    relatedTerms: ["膝つき"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-328",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "産後3ヶ月で運動再開を希望する女性クライアント。最も適切な対応はどれか。",
    choices: [
      "通常メニューで即時開始",
      "主治医のクリアランス確認後、骨盤底筋・腹直筋離開のチェックを念頭に、低負荷・呼吸+腹圧重視の段階的プログラムから開始する",
      "産後は永久に運動禁止と断言",
      "高強度プライオで急速に体型を戻す",
    ],
    correctIndex: 1,
    explanationElementary:
      "産後すぐは『骨盤底筋』『お腹の裂け目(離開)』に注意。お医者さんに確認してから、軽い呼吸と腹圧から始める。",
    explanationTrainer:
      "産後復帰は主治医クリアランス必須。腹直筋離開・骨盤底筋機能・恥骨痛・出血の有無確認。呼吸+腹圧+低負荷から段階的に。プライオ・最大努力は時期尚早。",
    explanationExam:
      "特殊集団の段階導入。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "断定不可",
      "リスク",
    ],
    trapPoint: "産後特有の配慮。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["産後", "骨盤底筋", "腹直筋離開"],
    tags: ["safety", "female_bodymake", "special_population"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-329",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "case_study",
    question:
      "クライアントが『毎日30分の長時間静的ストレッチ』を希望し、目的は柔軟性向上。最も適切な助言はどれか。",
    choices: [
      "希望通り毎日30分実施",
      "総量は週単位で考え、1部位15〜60秒×2〜4回×週3〜5日が一般的目安。長時間連続より分散が継続性に有利",
      "ストレッチは不要と断定",
      "PNFのみで他は無効と断定",
    ],
    correctIndex: 1,
    explanationElementary:
      "ストレッチは毎日長くやるより、短く分けて続ける方が効く。",
    explanationTrainer:
      "柔軟性介入は短時間反復×週複数回が現場推奨。長時間連続は心理負担も大きく継続性を損ねる。複数手法の併用も有用。",
    explanationExam:
      "量と継続。",
    whyOtherChoicesAreWrong: [
      "極端",
      "(正解)",
      "断定不可",
      "断定不可",
    ],
    trapPoint: "効果と継続のバランス。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["静的ストレッチ", "柔軟性"],
    tags: ["flexibility"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-330",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "事故防止のための『標準作業手順書(SOP)』の意義として最も適切なのはどれか。",
    choices: [
      "形式的な文書で実用性はない",
      "施設・業務の標準化されたリスク管理手順を明文化し、新人教育・監査・事故時の対応根拠として機能する",
      "SOPはトレーナーには不要",
      "SOPを守らない方が柔軟性が出る",
    ],
    correctIndex: 1,
    explanationElementary:
      "SOPは『この場合はこうする』を書いたルール集。新人の教育やトラブル対応に必要。",
    explanationTrainer:
      "SOPはリスク管理・教育・監査・事故対応の基盤。標準化により注意義務履行を担保。",
    explanationExam:
      "事業所運営。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "形式と実用の両面。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SOP", "標準作業手順書"],
    tags: ["legal", "operations"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-331",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "クライアントが『呼吸を意識していなかった』とフォーム動画を見て気づいた。最も適切な指導アプローチはどれか。",
    choices: [
      "全種目で常にValsalvaを推奨",
      "種目別の標準呼吸(コン局面で呼気・エキ局面で吸気)を伝え、必要時のみ最大努力域での短時間Valsalvaを限定的に説明",
      "呼吸は無視して良い",
      "呼吸を止め続けることを推奨",
    ],
    correctIndex: 1,
    explanationElementary:
      "基本は『上げる時に吐く・下ろす時に吸う』。重い時だけ短く息を止めるのもアリ。",
    explanationTrainer:
      "標準呼吸は『コン=呼気、エキ=吸気』。Valsalvaは最大努力域での限定使用で、適応者を選ぶ。",
    explanationExam:
      "標準呼吸の理解。",
    whyOtherChoicesAreWrong: [
      "過剰",
      "(正解)",
      "誤情報",
      "リスク",
    ],
    trapPoint: "呼吸タイミング。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["呼吸", "Valsalva"],
    tags: ["breathing"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-332",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "握力計を用いた筋力評価の意義として最も適切なものはどれか。",
    choices: [
      "全身筋力を正確に反映する単一指標",
      "全身筋量・サルコペニア・健康指標と相関が示唆される簡便な代理指標で、経時測定の参考になる",
      "握力は健康と無関係",
      "握力は心理テストの一種",
    ],
    correctIndex: 1,
    explanationElementary:
      "握力は『簡単に測れる体力の目安』。全身の元気度と関係があると言われている。",
    explanationTrainer:
      "握力は簡便で再現性のある測定で、全身筋量・健康指標(高齢者死亡率、サルコペニア)と相関が報告される。経時測定で変化を捉える。",
    explanationExam:
      "簡便指標の意義。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "簡便指標の意義。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["握力", "サルコペニア"],
    tags: ["assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-313",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "term",
    question:
      "運動開始直後の心血管応答として、最も適切な変化はどれか。",
    choices: [
      "心拍数が低下し血圧も低下",
      "心拍数・1回拍出量・心拍出量が上昇し、収縮期血圧が上昇する一方で拡張期は概ね横這いまたは僅かに変動する",
      "全ての血圧指標が運動強度と無関係",
      "心拍数のみ上昇し他は不変",
    ],
    correctIndex: 1,
    explanationElementary:
      "運動を始めると心臓が速く強く打つ。上の血圧(収縮期)が上がる。",
    explanationTrainer:
      "動的運動開始で心拍数・1回拍出量・心拍出量が上昇。収縮期血圧は上昇、拡張期は静的運動では上昇するが動的では概ね横這い。",
    explanationExam:
      "応答の方向性。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "不完全",
    ],
    trapPoint: "血圧2種の差。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["心拍出量", "収縮期血圧"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-314",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "気温33度・湿度70%の屋外でセッション実施を希望されたが、クライアントが既往なし。最も適切な対応はどれか。",
    choices: [
      "予定通り高強度を実施",
      "熱中症リスクを評価し、強度・時間を下げる、日陰・水分補給を頻繁に、症状(めまい・吐気・冷感)があれば即時中止する運用に切り替える",
      "脱水を促す",
      "夏は運動禁止と断言",
    ],
    correctIndex: 1,
    explanationElementary:
      "暑くて湿気が多い日は、強度と時間を下げて、水をよく飲んで、おかしくなったらすぐ止める。",
    explanationTrainer:
      "高温多湿環境は熱中症リスク高。WBGT等の指標、強度・時間の縮小、補水、衣服・日陰、症状観察を運用。極端な禁止は不要だが安全側へ。",
    explanationExam:
      "環境リスク管理。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "危険",
      "断定不要",
    ],
    trapPoint: "極端を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["熱中症", "WBGT"],
    tags: ["safety", "environment"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-315",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "運動中・運動後の水分補給について、一般成人の現場運用として最も適切なのはどれか。",
    choices: [
      "喉が渇くまで一切飲ませない",
      "運動前から少量を分けて摂取、運動中は喉の渇きと体重変化・尿色を目安に補充、長時間の発汗では電解質を含む飲料も検討",
      "1時間で5L摂取",
      "炭酸を高頻度で摂取",
    ],
    correctIndex: 1,
    explanationElementary:
      "運動の前・中・後で水を分けて飲む。長時間汗をかいたらスポーツドリンクも検討。",
    explanationTrainer:
      "適切な水分管理は運動前後の体重差・尿色・喉の渇きを指標に。長時間運動・高発汗時は電解質補給も検討。極端な制限/過剰摂取は不適。",
    explanationExam:
      "現場運用。",
    whyOtherChoicesAreWrong: [
      "危険",
      "(正解)",
      "過剰",
      "推奨されない",
    ],
    trapPoint: "極端を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["水分補給", "電解質"],
    tags: ["nutrition", "safety"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-316",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "睡眠と運動パフォーマンスの関係として最も適切な説明はどれか。",
    choices: [
      "睡眠は運動パフォーマンスに影響しない",
      "睡眠時間と質はパフォーマンス・回復・ホルモン・気分・体組成に影響し、トレーナーは睡眠衛生の一般情報を提供できる",
      "睡眠は短いほど良い",
      "睡眠は薬で完全代替可能",
    ],
    correctIndex: 1,
    explanationElementary:
      "よく眠ることはトレーニングと同じくらい大事。",
    explanationTrainer:
      "睡眠は回復・成長ホルモン分泌・自律神経・気分・食欲調節に影響。トレーナーは睡眠衛生の一般情報提供までが職域、治療的介入は医療職領域。",
    explanationExam:
      "睡眠の意義。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "全肯定/全否定を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["睡眠衛生", "回復"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-317",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "program_design",
    question:
      "クールダウンに動的ストレッチを大量に組み込むことの妥当性として最も適切なのはどれか。",
    choices: [
      "クールダウン=動的ストレッチを主体にすべき",
      "クールダウンは心拍漸減と回復が目的のため、強度の低い有酸素+穏やかな静的ストレッチを中心に組むことが多い",
      "クールダウンは省略可",
      "クールダウンは全力で行う",
    ],
    correctIndex: 1,
    explanationElementary:
      "クールダウンはゆっくり戻すための時間。動的ストレッチは運動前向き。",
    explanationTrainer:
      "クールダウンは目的が漸減と回復で、低強度有酸素+穏やかな静的ストレッチが現場的に一般的。動的ストレッチはW-Up向け。",
    explanationExam:
      "目的別の選択。",
    whyOtherChoicesAreWrong: [
      "誤配置",
      "(正解)",
      "原則違反",
      "誤情報",
    ],
    trapPoint: "ストレッチタイミング。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クールダウン"],
    tags: ["warmup", "flexibility"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-318",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "クライアントが『スクワットで膝が痛い』と訴え、痛みは新規発症ではない既知の慢性症状。最も適切な対応はどれか。",
    choices: [
      "痛みを無視して継続",
      "痛みのROM・誘発動作を確認し、必要時は医療機関へ。当面は痛み出現位置の手前で停止する範囲、強度・スタンス調整・代替種目の段階的検討",
      "重量を急増させて克服",
      "全運動を永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "膝が痛い時は、痛む手前まで・軽い負荷で・必要なら別の種目で。痛みが続けばお医者さんに。",
    explanationTrainer:
      "慢性既知症状でも痛み増悪は中止・評価が原則。可動制限・強度調整・代替種目(レッグエクステンション部分ROM、ヒップヒンジ中心など)で管理。改善なければ医療受診。",
    explanationExam:
      "段階的対応。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "現実的代替案。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["代替種目"],
    tags: ["safety", "form"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-319",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "個人情報のクラウド保存(セッションログ・写真・既往情報)について、トレーナーが運用上配慮すべき最も重要な点はどれか。",
    choices: [
      "個人端末に無管理で保存",
      "事業所方針・各国法令(プライバシー法)に従い、アクセス制御・暗号化・保存期間・第三者共有の合意・撤回権を含む運用ルールを整備する",
      "誰でも閲覧できる場所に置く",
      "SNSに自動同期",
    ],
    correctIndex: 1,
    explanationElementary:
      "クラウドに置くなら、鍵をかけて、誰が見られるかを決めて、消したい時に消せるようにする。",
    explanationTrainer:
      "個人情報のクラウド保存はアクセス制御・暗号化・保存期間・第三者共有合意・撤回権・法令順守が前提。",
    explanationExam:
      "デジタル運用の倫理・法。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "違反",
      "違反",
    ],
    trapPoint: "便利さと安全の両立。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プライバシー", "クラウド"],
    tags: ["legal", "privacy"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-320",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "オーバーヘッドスクワットでバーが大きく前方に流れる場合、最初に評価すべき可動制限はどれか。",
    choices: [
      "手首掌屈ROM",
      "胸椎伸展ROM・肩屈曲ROM・足関節背屈ROMなど、複数関節の可動制限を順次確認",
      "頚椎屈曲のみ",
      "母指外転のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーが前に流れる原因は『背中・肩・足首』の硬さのことが多い。順番に確認する。",
    explanationTrainer:
      "オーバーヘッドスクワットの代償は胸椎伸展・肩屈曲・足関節背屈などの可動制限が複合。段階的に評価。",
    explanationExam:
      "代償の根本原因評価。",
    whyOtherChoicesAreWrong: [
      "影響微",
      "(正解)",
      "影響微",
      "影響微",
    ],
    trapPoint: "全体評価の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["可動評価", "オーバーヘッドスクワット"],
    tags: ["assessment", "form"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-321",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "SMART目標の『Time-bound(期限)』設定で最も適切なバランスはどれか。",
    choices: [
      "期限なし",
      "短すぎず長すぎず、概ね4〜12週程度のマイルストーンを置き、長期目標(3〜12ヶ月)との階層化を行う",
      "10年の超長期のみ",
      "1日の超短期のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "期限は『中くらいの目標(1-3ヶ月)』+『大きな目標(数ヶ月-1年)』の2段階で。",
    explanationTrainer:
      "短期マイルストーン(4-12週)で達成感を積みつつ、中長期目標(3-12ヶ月)と階層化することで継続性が高まる。",
    explanationExam:
      "期限設計。",
    whyOtherChoicesAreWrong: [
      "原則違反",
      "(正解)",
      "極端",
      "極端",
    ],
    trapPoint: "期限の階層。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "マイルストーン"],
    tags: ["goal"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-322",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "case_study",
    question:
      "セッション中に他のクライアントが見える更衣エリアでフォーム指導を求められた。最も適切な配慮はどれか。",
    choices: [
      "そのままその場で指導",
      "プライバシー配慮された専用エリアへ移動して指導、必要時は同性スタッフ立ち会いを案内",
      "外で大声で指導",
      "指導を拒否",
    ],
    correctIndex: 1,
    explanationElementary:
      "更衣エリアでの指導は別の場所で。プライバシーを守る。",
    explanationTrainer:
      "更衣エリア等のプライバシー配慮場では指導不適。専用フロアへ案内、必要時は同性スタッフ立ち会いで安全配慮。",
    explanationExam:
      "倫理・配慮の核。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "違反",
      "支援放棄",
    ],
    trapPoint: "場所と配慮。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プライバシー"],
    tags: ["ethics", "female_bodymake"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-303",
    chapterId: "c-4",
    lessonId: "l-4-1",
    type: "term",
    question:
      "Length-Tension関係(筋の長さ-張力関係)で、最大張力を発揮しやすいのはどの長さか。",
    choices: [
      "極端に短縮した状態",
      "極端に伸長した状態",
      "中間の長さ(クロスブリッジが最も多く形成される領域)",
      "長さは張力と無関係",
    ],
    correctIndex: 2,
    explanationElementary:
      "ゴムは伸ばしすぎても縮みすぎても力が出にくい。ちょうど良い長さが一番力が出る。",
    explanationTrainer:
      "サルコメアレベルでアクチン-ミオシンのクロスブリッジ形成が最大化する中間長で張力ピーク。短縮位/伸長位ではいずれも低下。",
    explanationExam:
      "Length-Tensionは試験頻出。",
    whyOtherChoicesAreWrong: [
      "張力低下",
      "張力低下",
      "(正解)",
      "誤情報",
    ],
    trapPoint: "中間長の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Length-Tension", "クロスブリッジ"],
    tags: ["physiology"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-304",
    chapterId: "c-6",
    lessonId: "l-6-1",
    type: "case_study",
    question:
      "ヒップヒンジ動作(股関節の折りたたみ)の習熟が乏しいクライアントへの初手として最も適切なのはどれか。",
    choices: [
      "高重量デッドリフトを直ちに",
      "壁に向かい立ち、お尻で壁にタッチする『ウォールヒンジ』など低負荷の動作教育から始める",
      "ジャンプスクワットを連続",
      "腰のストレッチのみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "股関節を折りたたむ動きは、壁にお尻をぶつける練習から始めると掴みやすい。",
    explanationTrainer:
      "ヒンジ習熟は『股関節主導+脊柱中立』を低負荷で身体化させるドリル(ウォールヒンジ、PVCバー背面接地など)が現場的に有効。",
    explanationExam:
      "段階的導入。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "片手落ち",
    ],
    trapPoint: "動作教育の段階。",
    relatedMuscles: ["大臀筋", "ハムストリングス"],
    relatedExercises: ["ルーマニアンデッドリフト"],
    relatedTerms: ["ヒップヒンジ"],
    tags: ["form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-305",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "減量中のクライアントが『チートデイ(自由に食べる日)』の効果を期待。最も適切な助言はどれか。",
    choices: [
      "週2回のチートデイを推奨",
      "心理的継続性に寄与する側面はあるが、過剰摂取で週収支が陽性化するリスクや、報酬学習による暴食誘発もあるため、計画・量・頻度の合意を作る",
      "完全禁止と断言",
      "栄養治療計画として処方",
    ],
    correctIndex: 1,
    explanationElementary:
      "チートデイは『楽しみ』として機能する場合もあるが、やり過ぎると逆効果。量と頻度を一緒に決める。",
    explanationTrainer:
      "リフィード/チートデイは心理的・代謝的メリットの議論があるが、量・頻度・代償行動の管理が必要。極端な禁止/推奨は不適。",
    explanationExam:
      "バランス感覚。",
    whyOtherChoicesAreWrong: [
      "過剰",
      "(正解)",
      "断定不可",
      "職域外",
    ],
    trapPoint: "両極端を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["チートデイ", "リフィード"],
    tags: ["nutrition", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-306",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "exercise_analysis",
    question:
      "シングルレッグヒップスラスト(片脚ヒップスラスト)の主な狙いとして最も適切なのはどれか。",
    choices: [
      "両脚同時に同量の負荷をかける",
      "片脚に集中することで片側ごとの大臀筋活性と左右差是正、骨盤安定能力の向上を狙う",
      "膝伸展の最大筋力測定",
      "上半身を鍛える",
    ],
    correctIndex: 1,
    explanationElementary:
      "片脚だけでお尻を上げると、その脚のお尻にしっかり効くし、左右のバランスも整う。",
    explanationTrainer:
      "シングルレッグヒップスラストは片側大臀筋活性、左右差是正、骨盤(対側落ち込み)安定の向上を狙う。",
    explanationExam:
      "種目バリエーションの目的。",
    whyOtherChoicesAreWrong: [
      "両脚との混同",
      "(正解)",
      "別目的",
      "別領域",
    ],
    trapPoint: "片脚種目の目的。",
    relatedMuscles: ["大臀筋", "中臀筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["片脚種目", "左右差"],
    tags: ["exercise_muscle", "female_bodymake"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-307",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "心肺フィットネステストの選択で『2.4km走テスト』を採用する判断基準として最も適切なのはどれか。",
    choices: [
      "全クライアントに無条件で",
      "走行能力が確保され、心血管リスクが低く、適切な環境(平坦・気候)があるクライアントに限定して採用する",
      "高齢者の初回評価に最適",
      "膝痛があるほど推奨",
    ],
    correctIndex: 1,
    explanationElementary:
      "2.4km走は強度が高いテスト。走れる人・心臓に問題のない人だけ。",
    explanationTrainer:
      "Cooper 2.4km走テストはVO2max推定の最大努力下テスト。心血管リスク高・運動経験乏しいクライアントには不適。サブマックステストを優先。",
    explanationExam:
      "テスト適応の選択。",
    whyOtherChoicesAreWrong: [
      "リスク無視",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "テスト×対象適応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["心肺テスト", "VO2max推定"],
    tags: ["assessment"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-308",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "program_design",
    question:
      "ウォームアップでよく用いられる『動的ストレッチ』の代表例として最も適切な組み合わせはどれか。",
    choices: [
      "前屈30秒静止×3、開脚60秒静止",
      "レッグスイング、ワールドグレイテストストレッチ、アンクルローテーション等の動きを伴う可動域運動",
      "PNFを限界まで3セット",
      "睡眠による回復",
    ],
    correctIndex: 1,
    explanationElementary:
      "動的ストレッチは『動かしながら伸ばす』運動。じっと止まる静的とは別物。",
    explanationTrainer:
      "動的ストレッチは可動域内で動きながら筋温・神経筋準備を行う。レッグスイング、ワールドグレイテストストレッチ、ウォーキングランジ等が代表例。",
    explanationExam:
      "動的の具体例。",
    whyOtherChoicesAreWrong: [
      "静的",
      "(正解)",
      "別カテゴリ",
      "別概念",
    ],
    trapPoint: "用語の取り違え。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["動的ストレッチ"],
    tags: ["warmup", "flexibility"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-309",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "セッション中の事故で過失責任を回避するために、トレーナーが日常的に整備すべき記録として最も重要度の高いものはどれか。",
    choices: [
      "クライアントの恋愛事情",
      "PAR-Q結果・既往・服薬・同意書・セッションログ(実施種目・重量・主観反応・特記事項)・事故時の事実記録",
      "他のクライアントへの愚痴",
      "個人的なメモのみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "事故が起きた時のために、毎回の運動内容・体調・困った時の対応を記録に残す。",
    explanationTrainer:
      "標準記録: PAR-Q・既往・服薬・同意書・セッションログ・特記事項・事故時の客観記録。注意義務履行の証跡となる。",
    explanationExam:
      "記録の意義。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "倫理違反",
      "不十分",
    ],
    trapPoint: "記録の優先順位。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["セッションログ", "注意義務"],
    tags: ["legal", "operations"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-310",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "クライアントが『ベンチプレスでスポッターは不要、追い込みも自分でやる』と希望。最も適切なリスク管理はどれか。",
    choices: [
      "希望通り無補助で実施",
      "セーフティバー・親指ロック(または親指巻きの注意喚起)・限界手前で止めるルール・必要時の声かけ手順など、無補助時のリスク低減策を合意する",
      "クライアントの目の前で介入を強制",
      "ベンチプレス自体を中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "一人でやる時こそ、安全枠と『この回数で止める』ルールを決めておく。",
    explanationTrainer:
      "無補助ベンチプレスはセーフティバー設定・親指の握り・限界手前ルールがリスク低減の柱。声かけ手順の事前合意も。",
    explanationExam:
      "無補助時のリスク低減。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "強制不可",
      "短絡",
    ],
    trapPoint: "本人意思とリスクの両立。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["セーフティバー", "親指ロック"],
    tags: ["safety", "spotting"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-311",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "セッション中、トレーナーが知識をひけらかし続けて、クライアントの発言を遮るのが習慣化している。改善方向として最も適切なのはどれか。",
    choices: [
      "更に難解な用語で説明を続ける",
      "アクティブリスニング(うなずき・要約・確認質問)を増やし、クライアント発話比率を上げ、本人の言葉で語らせる",
      "話すのを完全に止める",
      "セッション時間を半分にする",
    ],
    correctIndex: 1,
    explanationElementary:
      "話すより聴く。クライアントが話す時間を長くする。",
    explanationTrainer:
      "アクティブリスニング: 受容・反映・要約・確認質問でクライアント発話を促し信頼関係を構築。説教調・遮りは関係性を損ねる。",
    explanationExam:
      "対話の質。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "極端",
      "本質的解決ではない",
    ],
    trapPoint: "対話技法。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["アクティブリスニング"],
    tags: ["communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-312",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "70歳の女性クライアントが『骨密度が低めと言われた』と相談。トレーナーの最も適切な対応はどれか。",
    choices: [
      "極端な高強度を推奨",
      "主治医の指示を確認した上で、骨に荷重がかかる中強度レジスタンスとバランス課題を中心に、転倒予防と漸進性を組み込んだプログラムを設計",
      "運動禁止と断言",
      "サプリ大量摂取を勧める",
    ],
    correctIndex: 1,
    explanationElementary:
      "骨密度が低めなら、骨に良い『中くらいの負荷の筋トレ』と『転ばない練習』が大事。お医者さんの指示を必ず確認。",
    explanationTrainer:
      "骨粗鬆症傾向には荷重をかける中強度レジスタンス+バランス+衝撃管理が一般的推奨。極端な高負荷や禁止両端は不適。医療連携前提。",
    explanationExam:
      "特殊集団・連携。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "断定不可",
      "職域外",
    ],
    trapPoint: "対象別プログラム設計。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["骨密度", "転倒予防"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-293",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "case_study",
    question:
      "バードドッグで対側の手と脚を伸ばす時、骨盤が傾く・腰が反る代償が出る。最も適切な段階法はどれか。",
    choices: [
      "そのまま継続",
      "片手のみ→片脚のみ→対側同時の順に段階化し、各段で骨盤中立・腹圧の保持を確認する",
      "対側同時で大きく動かす",
      "種目を完全に中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "難しい動きはステップを分けて。片手→片脚→両方の順で。",
    explanationTrainer:
      "バードドッグの代償は段階導入で軽減。四肢解離能力と腹圧維持を確認しながら難度を上げる。",
    explanationExam:
      "段階法の理解。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "悪化",
      "短絡",
    ],
    trapPoint: "段階法の選択肢。",
    relatedMuscles: ["腹横筋", "多裂筋"],
    relatedExercises: ["バードドッグ"],
    relatedTerms: ["段階法", "四肢解離"],
    tags: ["core", "form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-294",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "クライアントの初期評価でPAR-Qに陽性項目が複数ある(胸痛経験・降圧薬服用・最近の手術歴)。最も適切な対応はどれか。",
    choices: [
      "通常通り高強度を開始",
      "リスク階層が高いと判断し、主治医からの運動許可を確認したうえで、適応に応じた個別プログラムを設計する",
      "PAR-Qを無視",
      "本人の希望のみで判断",
    ],
    correctIndex: 1,
    explanationElementary:
      "リスクがある人は、お医者さんに『運動していい』をもらってから始める。",
    explanationTrainer:
      "PAR-Q陽性多項目はリスク階層化で高リスク群。メディカルクリアランス取得後に個別プログラム設計が原則。",
    explanationExam:
      "スクリーニング結果の運用。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "原則違反",
      "判断不適",
    ],
    trapPoint: "スクリーニングの目的。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["PAR-Q", "メディカルクリアランス"],
    tags: ["safety", "assessment"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-295",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "term",
    question:
      "『力×モーメントアーム=モーメント』。同じ重量を扱う2種目で、モーメントを下げる方法として最も適切なのはどれか。",
    choices: [
      "重量を増やす",
      "モーメントアームを短くする(関節中心と力線の垂直距離を縮める)",
      "速度を上げる",
      "反動をつける",
    ],
    correctIndex: 1,
    explanationElementary:
      "重さは同じでも、関節に近い位置で持つとモーメント(=関節の負担)が小さくなる。",
    explanationTrainer:
      "モーメント=力×垂直距離。力(=重量)が同じならMA短縮でモーメント減少。腰部負担軽減指導の根拠。",
    explanationExam:
      "公式と応用。",
    whyOtherChoicesAreWrong: [
      "逆効果",
      "(正解)",
      "別概念",
      "リスク",
    ],
    trapPoint: "公式の含意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["モーメント", "モーメントアーム"],
    tags: ["biomechanics"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-296",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "case_study",
    question:
      "クライアントから『友人がこのダイエット食を5日で-5kg減った』と聞き同じ方法を希望。トレーナーの最も適切な対応はどれか。",
    choices: [
      "同一の方法を推奨",
      "短期の体重変動は水分・グリコーゲン・腸内容物が主因であり、5日-5kgの大半は脂肪減少ではないことを説明。穏当な計画への置き換えを提案",
      "友人と同じ食事を全員に強制",
      "栄養治療計画を独自に処方",
    ],
    correctIndex: 1,
    explanationElementary:
      "5日で-5kgのほとんどは水分。脂肪じゃない。だまされない。",
    explanationTrainer:
      "急速減量の大半は体水分・グリコーゲン枯渇による。脂肪の0.5〜1%/週ペースに照らし、再設計を提案。栄養治療計画は職域外。",
    explanationExam:
      "都市伝説の解体。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "個別性無視",
      "職域外",
    ],
    trapPoint: "短期体重の正体。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["短期体重変動", "減量ペース"],
    tags: ["nutrition", "myth"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-297",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが過去に他施設で受けた指導の批判をトレーナーに求めた。最も適切な対応はどれか。",
    choices: [
      "他施設を強く非難",
      "特定の他者・他施設を非難せず、現在の目標とフォームの観点から建設的に助言する",
      "SNSで他施設を晒す",
      "話を完全に拒否",
    ],
    correctIndex: 1,
    explanationElementary:
      "他の人を悪く言わずに、今のクライアントにとって良いことを話す。",
    explanationTrainer:
      "他者批判は職業倫理上回避。クライアントの現状目標とフォームに焦点を当てた建設的な助言を行う。",
    explanationExam:
      "倫理。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "倫理違反",
      "対話拒否",
    ],
    trapPoint: "倫理の核。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["職業倫理"],
    tags: ["ethics"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-298",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "safety",
    question:
      "ジム機器の点検・清掃の頻度として最も妥当な実務運用はどれか。",
    choices: [
      "故障が報告された時だけ点検",
      "定期点検(日次・週次・月次)+使用後清掃+異常報告ルートの確立",
      "点検は不要",
      "クライアント任せ",
    ],
    correctIndex: 1,
    explanationElementary:
      "毎日・毎週・毎月の点検と、使った後の掃除をルーティン化。",
    explanationTrainer:
      "リスク管理は予防が基本。日次外観、週次機能、月次詳細など階層的に運用。異常報告ルートを共有。",
    explanationExam:
      "施設運営。",
    whyOtherChoicesAreWrong: [
      "事後対応のみは不十分",
      "(正解)",
      "原則違反",
      "責任所在不明",
    ],
    trapPoint: "予防と運用。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["施設リスク管理"],
    tags: ["safety", "operations"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-299",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "ミトコンドリアでの主なATP産生プロセスを担う供給系はどれか。",
    choices: [
      "ATP-PC系",
      "解糖系(無酸素的部分)",
      "酸化系(クエン酸回路+電子伝達系)",
      "クレアチンリン酸再合成",
    ],
    correctIndex: 2,
    explanationElementary:
      "細胞の中の『発電所(ミトコンドリア)』で酸素を使って大量のエネルギーを作るのが有酸素系=酸化系。",
    explanationTrainer:
      "酸化系(有酸素系)はミトコンドリア内でクエン酸回路+電子伝達系を介して大量のATPを産生。中低強度長時間運動の主要供給系。",
    explanationExam:
      "供給系と細胞内位置。",
    whyOtherChoicesAreWrong: [
      "細胞質",
      "細胞質",
      "(正解)",
      "別反応",
    ],
    trapPoint: "細胞内位置。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ミトコンドリア", "酸化系"],
    tags: ["physiology"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-300",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "ボリューム(セット×レップ×重量)の漸進方法として、初心者に最も適切な手順はどれか。",
    choices: [
      "毎セッションで重量・セット・レップを全て同時に増やす",
      "1〜2週ごとに、まずレップ→次にセット→次に重量、の順で少しずつ漸進する",
      "毎回限界まで重量を増やす",
      "ボリュームを下げ続ける",
    ],
    correctIndex: 1,
    explanationElementary:
      "重量・回数・セット数は同時に増やさない。回数→セット→重さの順に少しずつ。",
    explanationTrainer:
      "初心者の漸進は変数を分離して操作する方が安全。レップ→セット→重量の順で1〜2週単位で進めるアプローチが現場的に一般的。",
    explanationExam:
      "漸進の手順。",
    whyOtherChoicesAreWrong: [
      "過負荷",
      "(正解)",
      "怪我リスク",
      "逆行",
    ],
    trapPoint: "同時増は不適。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["漸進性", "ボリューム"],
    tags: ["program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-301",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "肩甲骨の『前傾』を主動する筋として最も関連が深いのはどれか。",
    choices: [
      "僧帽筋下部",
      "小胸筋(短縮時に肩甲骨を前傾させる)",
      "菱形筋",
      "前鋸筋下部",
    ],
    correctIndex: 1,
    explanationElementary:
      "胸の奥の小胸筋が縮むと、肩甲骨が前に傾いて巻き肩になる。",
    explanationTrainer:
      "小胸筋は烏口突起〜第3〜5肋骨に位置し、短縮時に肩甲骨を前傾(anterior tilt)させる。巻き肩・上位交差症候群様姿勢に関連。",
    explanationExam:
      "肩甲骨運動と筋の対応。",
    whyOtherChoicesAreWrong: [
      "後傾・上方回旋",
      "(正解)",
      "内転・下方回旋",
      "上方回旋",
    ],
    trapPoint: "前傾の主動。",
    relatedMuscles: ["小胸筋"],
    relatedExercises: [],
    relatedTerms: ["肩甲骨前傾", "巻き肩"],
    tags: ["anatomy", "posture"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-302",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "case_study",
    question:
      "クライアントが涙を流して個人的な悩みを話し始めた。トレーナーが取るべき最も適切な姿勢はどれか。",
    choices: [
      "全て解決を試みる",
      "感情を受け止めて聴き、職域外の専門的サポートが必要そうなら心理職・カウンセラー等への紹介ルートを案内する",
      "話を遮って運動を再開",
      "セッションを終了",
    ],
    correctIndex: 1,
    explanationElementary:
      "話を聞いてあげる。専門的な助けが必要なら、専門家に繋ぐ。",
    explanationTrainer:
      "感情の受容と適切な紹介ルート。深い心理介入は職域外。",
    explanationExam:
      "境界と支援。",
    whyOtherChoicesAreWrong: [
      "職域外",
      "(正解)",
      "関係性損失",
      "支援放棄",
    ],
    trapPoint: "境界線と紹介。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["境界線", "心理職紹介"],
    tags: ["ethics", "communication"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-278",
    chapterId: "c-5",
    lessonId: "l-5-3",
    type: "anatomy",
    question: "回旋筋腱板(ローテーターカフ)を構成する4筋として最も適切な組み合わせはどれか。",
    choices: [
      "棘上筋・棘下筋・小円筋・肩甲下筋",
      "棘上筋・大円筋・前鋸筋・三角筋",
      "棘下筋・大胸筋・上腕二頭筋・広背筋",
      "肩甲下筋・大円筋・僧帽筋・菱形筋",
    ],
    correctIndex: 0,
    explanationElementary:
      "肩を内側から支える深い4つの筋肉が回旋筋腱板。",
    explanationTrainer:
      "回旋筋腱板=棘上筋(外転初動)・棘下筋(外旋)・小円筋(外旋)・肩甲下筋(内旋)。肩関節の動的安定と微細制御を担う。",
    explanationExam:
      "頭文字や別筋との混同に注意。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "別筋混入",
      "別筋混入",
      "別筋混入",
    ],
    trapPoint: "4筋の正確な名称。",
    relatedMuscles: ["棘上筋", "棘下筋", "小円筋", "肩甲下筋"],
    relatedExercises: [],
    relatedTerms: ["回旋筋腱板"],
    tags: ["anatomy"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-279",
    chapterId: "c-5",
    lessonId: "l-5-3",
    type: "case_study",
    question:
      "回旋筋腱板の機能低下が懸念されるクライアントに、肩関節の安定性向上を目的とした初手として最も適切な種目選択はどれか。",
    choices: [
      "高重量ベンチプレス",
      "ケーブル/チューブによる軽負荷の肩内旋・外旋(エクスターナル/インターナルローテーション)を低強度から開始",
      "1RM測定",
      "全種目中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "肩の中の細かい筋肉は、軽い負荷で内側・外側にひねる練習から始める。",
    explanationTrainer:
      "回旋筋腱板の活性化はチューブ/ケーブルの低強度内外旋(15〜25回)が現場的に一般的。高強度プレス系は時期尚早。",
    explanationExam:
      "対象者に応じた初手。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "短絡",
    ],
    trapPoint: "段階導入。",
    relatedMuscles: ["棘下筋", "小円筋", "肩甲下筋"],
    relatedExercises: [],
    relatedTerms: ["回旋筋腱板"],
    tags: ["safety", "form"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-280",
    chapterId: "c-6",
    lessonId: "l-6-1",
    type: "anatomy",
    question:
      "腸腰筋(腸骨筋+大腰筋)の主な作用として最も適切なものはどれか。",
    choices: [
      "股関節伸展",
      "股関節屈曲(主動)",
      "膝関節伸展",
      "足関節底屈",
    ],
    correctIndex: 1,
    explanationElementary:
      "脚を前に上げる動き=腸腰筋。",
    explanationTrainer:
      "腸腰筋(大腰筋+腸骨筋)は股関節屈曲の主動筋。短縮で骨盤前傾・反り腰を助長しやすい。",
    explanationExam:
      "屈曲/伸展の取り違え。",
    whyOtherChoicesAreWrong: [
      "伸展は大臀筋",
      "(正解)",
      "膝伸展は四頭筋",
      "底屈は下腿三頭筋",
    ],
    trapPoint: "屈曲の主動。",
    relatedMuscles: ["腸腰筋"],
    relatedExercises: ["レッグレイズ"],
    relatedTerms: ["股関節屈曲"],
    tags: ["muscle_action"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-281",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "クライアントに『反り腰』が見られる。腸腰筋短縮との関連で最も適切な介入はどれか。",
    choices: [
      "腸腰筋を更に短縮させる",
      "腸腰筋・大腿直筋のストレッチ、大臀筋・腹横筋の活性化、骨盤中立位の意識づけを組み合わせる",
      "腰を強く反らせる練習",
      "全運動を禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "反り腰は『前を引っ張る筋』をゆるめて、『お腹とお尻』を起こすバランス調整が基本。",
    explanationTrainer:
      "反り腰は腸腰筋・大腿直筋の短縮と大臀筋・腹横筋の活性低下が複合することが多い。ストレッチ+活性化+中立位指導を組み合わせる。",
    explanationExam:
      "姿勢介入の組合せ。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "悪化",
      "短絡",
    ],
    trapPoint: "姿勢評価と介入。",
    relatedMuscles: ["腸腰筋", "大臀筋", "腹横筋"],
    relatedExercises: [],
    relatedTerms: ["反り腰", "骨盤前傾"],
    tags: ["posture", "case_study"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-282",
    chapterId: "c-6",
    lessonId: "l-6-4",
    type: "anatomy",
    question:
      "前脛骨筋の主な作用として最も適切なものはどれか。",
    choices: [
      "足関節底屈",
      "足関節背屈(つま先を上げる)",
      "膝関節屈曲",
      "股関節外転",
    ],
    correctIndex: 1,
    explanationElementary:
      "つま先を上に上げる筋肉が前脛骨筋。",
    explanationTrainer:
      "前脛骨筋は脛骨前面に位置し、足関節背屈の主動筋。歩行時の遊脚相でつま先を上げる役割。",
    explanationExam:
      "底屈/背屈の取り違え。",
    whyOtherChoicesAreWrong: [
      "底屈は下腿三頭筋",
      "(正解)",
      "別関節",
      "別関節",
    ],
    trapPoint: "方向の逆。",
    relatedMuscles: ["前脛骨筋"],
    relatedExercises: [],
    relatedTerms: ["背屈"],
    tags: ["muscle_action"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-283",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "足関節背屈可動域が制限されているクライアントが深いスクワットで踵浮きする。背屈ROM改善のための介入として最も適切なのはどれか。",
    choices: [
      "強引に深さを増やす",
      "ヒラメ筋・腓腹筋のストレッチ、足関節モビライゼーション、必要時はヒールリフトでの暫定対応、フォーム再確認の段階的アプローチ",
      "前脛骨筋を完全に休ませる",
      "スクワット永久禁止",
    ],
    correctIndex: 1,
    explanationElementary:
      "ふくらはぎを伸ばして足首を柔らかくする。当面は踵を少し上げる工夫もOK。",
    explanationTrainer:
      "背屈ROM改善はヒラメ筋・腓腹筋のストレッチ、足関節モビライゼーション。並行してヒールリフト等の暫定対応で動作を維持。",
    explanationExam:
      "段階的アプローチ。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "無関係",
      "短絡",
    ],
    trapPoint: "暫定対応と根本介入の両立。",
    relatedMuscles: ["腓腹筋", "ヒラメ筋"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["背屈ROM", "ヒールリフト"],
    tags: ["form", "flexibility"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-284",
    chapterId: "c-2",
    lessonId: "l-2-1",
    type: "term",
    question:
      "関節包(関節を覆う袋状組織)の主な役割として最も適切なものはどれか。",
    choices: [
      "骨と骨を強く連結し関節の方向を決める",
      "関節腔を密閉し、滑液を保持して関節面の潤滑・栄養に寄与する",
      "筋を骨に連結する",
      "関節の感覚を直接運動する",
    ],
    correctIndex: 1,
    explanationElementary:
      "関節包は袋。中に潤滑液(滑液)があって、関節がスムーズに動く。",
    explanationTrainer:
      "関節包は線維膜+滑膜で構成され、関節腔を密閉。滑液を保持し関節面の潤滑・栄養に寄与する。",
    explanationExam:
      "靭帯・腱との区別。",
    whyOtherChoicesAreWrong: [
      "靭帯",
      "(正解)",
      "腱",
      "誤情報",
    ],
    trapPoint: "結合組織の役割分担。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["関節包", "滑液"],
    tags: ["anatomy"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-285",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "クライアントがセッション後に強い遅発性筋肉痛(DOMS)を訴え、翌日も筋肉痛のため運動継続が難しいと感じている。最も適切な対応はどれか。",
    choices: [
      "予定通り高強度を継続",
      "回復を優先し負荷量を一時的に下げる/部位を変える等の調整、ケア(軽い有酸素・栄養・睡眠)を促す。漸進性の見直しと教育を併せて行う",
      "全運動を中止",
      "鎮痛剤を処方",
    ],
    correctIndex: 1,
    explanationElementary:
      "強い筋肉痛の時は無理せず、軽い動きや休養で回復。",
    explanationTrainer:
      "強DOMSは過負荷・回復不足。負荷量調整・部位ローテ・回復ケア(軽運動・栄養・睡眠)、漸進性の見直しと教育。鎮痛剤処方は職域外。",
    explanationExam:
      "極端は不正解。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "過剰",
      "職域外",
    ],
    trapPoint: "DOMSへの中庸対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["DOMS", "回復"],
    tags: ["safety", "program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-286",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "クライアントが『水分は太るから飲まない』と訴える。最も適切な対応はどれか。",
    choices: [
      "全肯定して水分制限を勧める",
      "水分はカロリーを持たず体内バランス・パフォーマンス・健康に必須であることを伝え、運動量と環境に応じた適切な水分摂取を提案する",
      "脱水で痩せるよう推奨",
      "1日10L摂取を強制",
    ],
    correctIndex: 1,
    explanationElementary:
      "水はカロリーゼロ。むしろ飲まないと体に悪い。",
    explanationTrainer:
      "水はエネルギーを持たない。脱水はパフォーマンス低下・循環異常・熱中症リスク。運動量・気候・個人差で適量を提案。",
    explanationExam:
      "誤情報の修正。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "危険",
      "過剰",
    ],
    trapPoint: "都市伝説の解体。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["水分", "脱水"],
    tags: ["nutrition", "myth"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-287",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "exercise_analysis",
    question:
      "プルアップ(懸垂)とラットプルダウンの違いとして最も適切な説明はどれか。",
    choices: [
      "両者は完全に同一",
      "プルアップは自重×閉鎖性運動連鎖、ラットプルダウンは外部負荷×開放性運動連鎖。神経筋動員と肩甲帯連動の質に違いが出る",
      "プルアップは膝伸展種目",
      "ラットプルは押す動作",
    ],
    correctIndex: 1,
    explanationElementary:
      "懸垂は自分の体を動かす、ラットプルは重りを動かす。違いがある。",
    explanationTrainer:
      "プルアップは閉鎖性運動連鎖(身体を引き上げる)、ラットプルダウンは開放性運動連鎖(バーを引きおろす)。肩甲帯の連動と神経筋動員に違い。",
    explanationExam:
      "同一視しがちな種目の違い。",
    whyOtherChoicesAreWrong: [
      "別物",
      "(正解)",
      "別種目",
      "別動作",
    ],
    trapPoint: "CKC/OKCの理解。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["懸垂", "ラットプルダウン"],
    relatedTerms: ["閉鎖性運動連鎖", "開放性運動連鎖"],
    tags: ["biomechanics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-288",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "オーバートレーニング症候群の兆候として最も適切でないものはどれか。",
    choices: [
      "持続的な疲労感とパフォーマンス低下",
      "睡眠の質低下と気分の低下",
      "安静時心拍数の変動と免疫低下",
      "目に見える筋量の急増",
    ],
    correctIndex: 3,
    explanationElementary:
      "オーバートレーニングは『回復が追いつかない』状態。筋肉が急に大きくなる訳ではない。",
    explanationTrainer:
      "オーバートレーニング症候群: 持続的疲労、パフォーマンス低下、睡眠の質低下、気分低下、安静時心拍変動、免疫低下、内分泌異常などが含まれる。筋量急増は該当しない。",
    explanationExam:
      "『該当しない』を選ぶ。",
    whyOtherChoicesAreWrong: [
      "兆候",
      "兆候",
      "兆候",
      "(正解)",
    ],
    trapPoint: "兆候の知識。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["オーバートレーニング"],
    tags: ["safety", "program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-289",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "目標達成後のクライアントの『次の目標』設定で最も適切な手順はどれか。",
    choices: [
      "目標は1回達成すれば不要",
      "達成を共に称え、本人の新しい価値観・関心(健康・機能・スキル・体型・パフォーマンス等)に基づいて再SMART化する",
      "重量を倍にすると即決定",
      "次の目標は本人に決めさせない",
    ],
    correctIndex: 1,
    explanationElementary:
      "目標は達成したら、また新しいものを一緒に決める。",
    explanationTrainer:
      "目標達成後は祝福+再評価。本人の関心移行に応じた新SMART化。一方的設定はRelevance/自律性を損ねる。",
    explanationExam:
      "継続支援の質。",
    whyOtherChoicesAreWrong: [
      "支援継続の機会",
      "(正解)",
      "短絡",
      "倫理問題",
    ],
    trapPoint: "達成後の流れ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "目標再設定"],
    tags: ["goal", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-290",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが『個別のサプリメントを処方してほしい』と希望。最も適切な対応はどれか。",
    choices: [
      "希望通り処方する",
      "サプリメントの『処方』はトレーナーの職域外であり、一般的情報提供は可能でも、必要時は薬剤師・医師・管理栄養士への相談を促す",
      "薬を勧める",
      "セッションを打ち切る",
    ],
    correctIndex: 1,
    explanationElementary:
      "サプリの処方はトレーナーの仕事じゃない。専門家に相談を。",
    explanationTrainer:
      "サプリメント処方は医師・薬剤師・管理栄養士の領域。一般情報提供までが職域内。",
    explanationExam:
      "職域線引き。",
    whyOtherChoicesAreWrong: [
      "職域外",
      "(正解)",
      "職域外",
      "支援放棄",
    ],
    trapPoint: "サプリと処方の区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["サプリメント", "職域"],
    tags: ["legal", "scope_of_practice"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-291",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "PNFストレッチで用いられる相互抑制(reciprocal inhibition)の説明として最も適切なのはどれか。",
    choices: [
      "主働筋が収縮すると拮抗筋への神経出力が抑制される現象",
      "主働筋と拮抗筋が同時に最大収縮する現象",
      "筋がエキセントリックに伸びる現象",
      "全身の筋が同時に弛緩する現象",
    ],
    correctIndex: 0,
    explanationElementary:
      "ある筋が縮むとき、その反対の筋がゆるむ仕組み。",
    explanationTrainer:
      "相互抑制: 主動筋の活動信号が拮抗筋のα運動ニューロンを抑制する反射機構。PNFやストレッチ介入で利用される。",
    explanationExam:
      "神経生理の基本。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "誤情報",
      "別概念",
      "誤情報",
    ],
    trapPoint: "用語の正確さ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["相互抑制", "PNF"],
    tags: ["physiology", "flexibility"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-292",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "case_study",
    question:
      "セッション中、クライアントがトレーナーに過剰な依存(私的な相談・連絡)を始めた。最も適切な対応はどれか。",
    choices: [
      "全ての要求に応じる",
      "業務範囲・連絡方法の境界線を再確認し、必要に応じてカウンセラー等の専門家への紹介を案内する",
      "完全に無視",
      "SNSで関係を継続",
    ],
    correctIndex: 1,
    explanationElementary:
      "仕事の範囲を超える相談には、専門家の力を借りるよう案内する。",
    explanationTrainer:
      "過度の依存は境界線(プロフェッショナルバウンダリ)の問題。業務範囲の再確認と専門家紹介ルートを準備。",
    explanationExam:
      "境界線管理。",
    whyOtherChoicesAreWrong: [
      "境界線崩壊",
      "(正解)",
      "倫理問題",
      "境界線崩壊",
    ],
    trapPoint: "境界線と紹介。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["境界線", "プロフェッショナルバウンダリ"],
    tags: ["ethics"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-263",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "case_study",
    question:
      "デッドリフトでバーが脛骨に近い位置を保つ意義として、力学的に最も適切な説明はどれか。",
    choices: [
      "バー重量自体が軽くなるから",
      "腰部関節への外力モーメントアームを最小化し、脊柱起立筋の張力要求と腰部負担を下げるから",
      "見た目が良くなるから",
      "脛骨が温まるから",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーを脚に沿わせると、腰にかかる回転の力が小さくなる。",
    explanationTrainer:
      "バーを脛骨〜大腿前面に沿わせることでバーと体幹の水平距離(モーメントアーム)を最小化し、腰部関節モーメントを低減する。",
    explanationExam:
      "テコと安全。",
    whyOtherChoicesAreWrong: [
      "別概念",
      "(正解)",
      "別目的",
      "ナンセンス",
    ],
    trapPoint: "力線と関節の幾何。",
    relatedMuscles: ["脊柱起立筋"],
    relatedExercises: ["デッドリフト"],
    relatedTerms: ["モーメントアーム"],
    tags: ["biomechanics", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-264",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "case_study",
    question:
      "クライアントが『硬いから前屈で床に手がつかない』と訴え、即時改善を希望。トレーナー職域内での最も適切な対応はどれか。",
    choices: [
      "強引に押し下げて床に手をつけさせる",
      "可動範囲・痛み・既往を確認し、ハム・大臀筋・腓腹筋・胸腰筋膜などの段階的アプローチ(動的W-Up→静的15〜60秒×複数回→必要時PNF)を計画し、即時改善を約束しない",
      "PNFを最大努力で1回だけ実施",
      "硬さは病気と断定",
    ],
    correctIndex: 1,
    explanationElementary:
      "硬さはすぐには変わらない。じっくり計画的に。",
    explanationTrainer:
      "柔軟性改善は短期では限定的。複数部位の段階的介入と長期計画が現実的。痛み・既往の有無確認も必須。",
    explanationExam:
      "断言・強引は不正解。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "職域外",
    ],
    trapPoint: "短期成果幻想を抑える。",
    relatedMuscles: ["ハムストリングス", "大臀筋", "腓腹筋"],
    relatedExercises: [],
    relatedTerms: ["柔軟性介入"],
    tags: ["flexibility", "case_study"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-265",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "セッションを欠席したクライアントへの連絡として、関係性継続に最も配慮した対応はどれか。",
    choices: [
      "罰金を課す旨だけを送信",
      "体調確認と、必要なら振替案内・無理なく再開できる選択肢提示を含む、責めないトーンの連絡を送る",
      "返信なしの場合は即時契約解除",
      "他のクライアントに状況を共有",
    ],
    correctIndex: 1,
    explanationElementary:
      "欠席を責めない。体調を気遣って、再開のハードルを下げる連絡を。",
    explanationTrainer:
      "欠席時は責めるより継続支援の姿勢。体調・状況確認と再開オプションの提示で関係性を保つ。情報共有は守秘違反になりうる。",
    explanationExam:
      "倫理と継続支援。",
    whyOtherChoicesAreWrong: [
      "関係性損失",
      "(正解)",
      "関係性損失",
      "守秘違反",
    ],
    trapPoint: "罰系を避ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["継続支援"],
    tags: ["communication", "ethics"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-266",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "事業所を退職する際の、担当クライアントの個人情報の取り扱いとして最も適切なのはどれか。",
    choices: [
      "個人端末に全データを持ち出して保管",
      "個人情報は事業所の方針・契約・法令に従い、本人同意なしの持ち出しはしない。引き継ぎは事業所運用に従う",
      "クライアントのSNSをフォローし続けて情報を追う",
      "全削除を独断で実行",
    ],
    correctIndex: 1,
    explanationElementary:
      "辞めても、クライアントの情報を勝手に持ち出さない。",
    explanationTrainer:
      "退職時の個人情報持ち出しは事業所方針・労働契約・法令の枠内で扱う。本人同意なしの私的保管は不適切。",
    explanationExam:
      "離職時の運用。",
    whyOtherChoicesAreWrong: [
      "違反",
      "(正解)",
      "倫理問題",
      "独断は不適",
    ],
    trapPoint: "離職時の盲点。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["個人情報", "退職"],
    tags: ["ethics", "privacy", "legal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-267",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "セッション中に下肢の急性の局所熱感+発赤+腫れを訴え、安静時にも痛む。最も適切な対応はどれか。",
    choices: [
      "強度を下げて続行",
      "運動を中止し、深部静脈血栓症(DVT)等の重大病態の可能性を考慮して医療機関受診を勧める",
      "ストレッチで揉みほぐす",
      "湿布で対応",
    ],
    correctIndex: 1,
    explanationElementary:
      "片脚だけが熱くて赤く腫れているのは危険なサイン。揉まずに医療機関へ。",
    explanationTrainer:
      "片側下肢の急性熱感・発赤・腫脹・安静時痛は深部静脈血栓症などの重大病態を示唆。マッサージ・ストレッチで揉むのは塞栓リスク。即時受診を促す。",
    explanationExam:
      "緊急性の判断。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "対応不足",
    ],
    trapPoint: "局所炎症と血管疾患の鑑別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["DVT", "中止基準"],
    tags: ["safety", "emergency"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-268",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "case_study",
    question:
      "クライアントの安静時血圧が来店時172/102 mmHgを示した。運動実施の判断として最も適切なのはどれか。",
    choices: [
      "そのまま高強度を開始",
      "安静時血圧の著明高値は運動制限の指標であり、当日のセッションを見合わせる/医師指示を確認することが原則として推奨される",
      "塩分を控えれば即可",
      "20分後にもう一度測ればOK",
    ],
    correctIndex: 1,
    explanationElementary:
      "血圧がとても高い日は運動を控えて、お医者さんに確認するのが安全。",
    explanationTrainer:
      "安静時血圧の著明高値(概ね180/110 mmHg以上、ガイドラインによっては160/100以上で制限)は運動見合わせ・医療相談の指標。各ガイドライン値はやや幅があり個別運用。",
    explanationExam:
      "中止基準の数値。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "職域外",
      "判断基準不足",
    ],
    trapPoint: "数値リスク管理。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["安静時血圧", "中止基準"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-269",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "exercise_analysis",
    question:
      "ワンハンドロウで肩がねじれて体幹回旋代償が出る場合の最も適切な修正はどれか。",
    choices: [
      "回旋をさらに大きく取る",
      "ベンチ支持で体幹を固定、肩甲骨を背骨方向に引き寄せながら肘を体側へ引く意識を強める",
      "立位フリーで実施に変更",
      "高重量を継続",
    ],
    correctIndex: 1,
    explanationElementary:
      "体をひねって引くのではなく、肩甲骨を寄せて肘で引く。",
    explanationTrainer:
      "体幹回旋代償は広背筋活性を低下させる。ベンチ支持で固定し、肩甲骨内転+肘リードで広背筋に乗せる。",
    explanationExam:
      "代償の見極めと修正。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "代償助長",
      "悪化",
    ],
    trapPoint: "固定の重要性。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["ワンハンドロウ"],
    relatedTerms: ["体幹回旋", "肩甲骨内転"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-270",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "case_study",
    question:
      "ダイエット中の女性が『生理が止まった』と相談してきた。トレーナーの最も適切な対応はどれか。",
    choices: [
      "問題なしと伝えて継続",
      "低エネルギー可用性とRED-S/女性アスリート三主徴のリスクを伝え、婦人科・必要時に管理栄養士・心理職への紹介を準備。トレーナー側はカロリーと運動量の再評価を提案",
      "ストレスのせいと断定",
      "妊娠と断定",
    ],
    correctIndex: 1,
    explanationElementary:
      "生理が止まったらすぐに婦人科に行くべきサイン。トレーナーは栄養と運動の量を見直す。",
    explanationTrainer:
      "無月経はRED-S/三主徴リスク。医療職への紹介と運動量・摂取量の再評価が同時並行的に必要。診断断定は職域外。",
    explanationExam:
      "断定は不正解。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "職域外",
      "職域外",
    ],
    trapPoint: "重要なサインを見逃さない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RED-S", "無月経"],
    tags: ["safety", "female_bodymake"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-271",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "プログラム設計の原則のうち、『個別性』が最も色濃く反映される判断はどれか。",
    choices: [
      "全クライアントに同一プログラム",
      "クライアントの年齢・既往・目標・経験・回復力・嗜好を踏まえ、種目選択・強度・頻度を個別に決定する",
      "教科書通りの数値を全員に適用",
      "本人の希望を一切聞かない",
    ],
    correctIndex: 1,
    explanationElementary:
      "プログラムは一人ひとり違う。同じものを全員に当てはめない。",
    explanationTrainer:
      "個別性の原則: 個々の差異を尊重し、運動処方を最適化する。同一プログラムの強要は原則違反。",
    explanationExam:
      "原則の名前と内容。",
    whyOtherChoicesAreWrong: [
      "原則違反",
      "(正解)",
      "原則違反",
      "原則違反",
    ],
    trapPoint: "原則の本質。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["個別性", "原則"],
    tags: ["program_design"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-272",
    chapterId: "c-4",
    lessonId: "l-4-2",
    type: "exercise_analysis",
    question:
      "プライオメトリックトレーニング(ジャンプ系)で利用される『伸張-短縮サイクル(SSC)』の説明として最も適切なものはどれか。",
    choices: [
      "コンセントリック収縮のみで起こる",
      "急速なエキセントリック(伸張)直後にコンセントリック(短縮)を行うことで、弾性エネルギーと神経促通でパワー出力を増す機構",
      "アイソメトリック保持の派生",
      "ゆっくりとしたストレッチで起こる",
    ],
    correctIndex: 1,
    explanationElementary:
      "ジャンプで素早くしゃがんで素早く跳ぶと、バネのように力が出る。これがSSC。",
    explanationTrainer:
      "Stretch-Shortening Cycle: 急速なエキセントリック→ごく短い結合相→コンセントリックで弾性要素+神経促通(伸張反射)が動員され、出力を増大させる機構。",
    explanationExam:
      "プライオの基本原理。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "別概念",
      "誤情報",
    ],
    trapPoint: "用語の正確さ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SSC", "プライオメトリック"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-273",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "case_study",
    question:
      "BMI 21の女性アスリートが『体重を更に下げたい』と希望。トレーナー対応として最も適切なのはどれか。",
    choices: [
      "希望通り更なる減量を支援",
      "体重以外の指標(体組成・パフォーマンス・健康指標・周期)で本人と現状を共有し、競技特性とエネルギー可用性の観点から目的整合性を確認する",
      "目標体重を半分にする",
      "断食を勧める",
    ],
    correctIndex: 1,
    explanationElementary:
      "BMIだけで判断せず、体組成や調子・パフォーマンスも見ながら話し合う。",
    explanationTrainer:
      "BMI標準域の女性アスリートに更なる減量はRED-Sリスクを高めうる。体組成・パフォーマンス・周期・健康指標で多角的評価。",
    explanationExam:
      "極端な減量推進は不正解。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "過剰",
      "危険",
    ],
    trapPoint: "BMIの限界。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["BMI", "RED-S"],
    tags: ["assessment", "female_bodymake"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-274",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "Valsalva法の使用を一般に避けるべき集団として、最も該当しないのはどれか。",
    choices: [
      "未治療の高血圧",
      "心血管疾患のリスク高",
      "緑内障など眼圧に影響を受けやすい疾患",
      "健康な競技者の高重量1RM挑戦時",
    ],
    correctIndex: 3,
    explanationElementary:
      "息止めは健康な人の一瞬の重量挑戦ならOK。病気がある人には避ける。",
    explanationTrainer:
      "Valsalva禁忌・回避推奨群は心血管・脳血管・眼圧関連疾患など。健康成人の最大努力時の限定的使用は一般に許容される。",
    explanationExam:
      "適応の選択肢。",
    whyOtherChoicesAreWrong: [
      "該当",
      "該当",
      "該当",
      "(正解)該当しない",
    ],
    trapPoint: "『該当しない』を選ぶ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Valsalva"],
    tags: ["safety", "breathing"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-275",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question:
      "股関節を屈曲90度の状態から外旋させる主動筋として最も適切なのはどれか。",
    choices: [
      "腸腰筋",
      "深部外旋筋群(梨状筋など)+大臀筋(下部繊維含む)",
      "縫工筋のみ",
      "腓骨筋群",
    ],
    correctIndex: 1,
    explanationElementary:
      "股関節を外側にひねるのは、お尻の深層筋とお尻の大きい筋肉の下の方。",
    explanationTrainer:
      "股関節屈曲位での外旋は深部外旋6筋(梨状筋・内/外閉鎖筋・上/下双子筋・大腿方形筋)と大臀筋下部繊維の協調による。",
    explanationExam:
      "深部外旋筋群の知識。",
    whyOtherChoicesAreWrong: [
      "屈曲主動",
      "(正解)",
      "限定的",
      "下腿",
    ],
    trapPoint: "深部外旋群。",
    relatedMuscles: ["大臀筋", "梨状筋"],
    relatedExercises: ["クラムシェル"],
    relatedTerms: ["深部外旋筋"],
    tags: ["anatomy_advanced"],
    difficulty: 5,
    importance: "C",
  },
  {
    id: "q-mix-276",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "trap",
    question:
      "『スクワットは膝を90度までしか曲げてはいけない』との助言を受けたクライアント。最も適切な情報提供はどれか。",
    choices: [
      "その通り、誰でも90度まで",
      "膝関節の負荷分布や軟部組織への影響は個別性が大きく、痛みなく形が整う範囲なら90度を超える深さも一般的に許容される",
      "深いほど常に膝を壊す",
      "アスリートだけ深く行ってよい",
    ],
    correctIndex: 1,
    explanationElementary:
      "『90度まで』は誰にでも当てはまるルールじゃない。痛みなく形が整えば深くてOK。",
    explanationTrainer:
      "膝負荷分布は深さで変化するが、健常者で痛み・代償なくフォームが整えば深いスクワットは一般に許容。一律ルールは個別性無視。",
    explanationExam:
      "極端な助言は不正解。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "誤情報",
      "断定不可",
    ],
    trapPoint: "都市伝説の解体。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["可動域"],
    tags: ["myth", "form"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-277",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "目標『2週間で体重-5kg』と希望されたが、現実性・健康面での問題を本人と共有する際の最も適切な切り出しはどれか。",
    choices: [
      "『絶対無理』と否定",
      "『お気持ちは大事にしたい。一緒に現実的なペースを設計しましょう』と希望を尊重しつつ、健康指標と継続性の観点で再設計を提案する",
      "希望通り即時実行",
      "セッション打ち切り",
    ],
    correctIndex: 1,
    explanationElementary:
      "『無理』と否定する前に気持ちを認めて、一緒に新しい目標を作る。",
    explanationTrainer:
      "希望否定一辺倒は関係性を損ね、無条件受容は安全を損ねる。希望尊重と健康指標の両立で再設計する。",
    explanationExam:
      "対話の質。",
    whyOtherChoicesAreWrong: [
      "否定一辺倒",
      "(正解)",
      "リスク",
      "支援放棄",
    ],
    trapPoint: "対話の質。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "対話"],
    tags: ["goal", "communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-248",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "term",
    question: "皮脂厚キャリパー測定の限界として最も適切なものはどれか。",
    choices: [
      "誰が測っても完全に同じ結果が出る",
      "術者の手技差・測定部位の選択により誤差が出やすく、訓練と部位の標準化が必要",
      "肥満度の判定には全く使えない",
      "体重計と同一の精度",
    ],
    correctIndex: 1,
    explanationElementary:
      "皮脂厚は測る人や場所で結果が変わりやすい。同じ人が同じ場所を測るのが大事。",
    explanationTrainer:
      "皮脂厚キャリパーは部位選択(複数部位法)と術者技術に依存。経時測定では同術者・同部位・同時間帯・同条件を厳守。",
    explanationExam:
      "限界の理解。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "断定不可",
      "別概念",
    ],
    trapPoint: "測定方法の前提条件。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["皮脂厚", "キャリパー"],
    tags: ["assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-249",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "case_study",
    question:
      "ダンベルラテラルレイズで肘を完全に伸ばしたまま大きく振り上げると肩前面に違和感が出る。バイオメカ的に最も適切な修正はどれか。",
    choices: [
      "更に伸ばしてスピードを上げる",
      "肘を10〜20度屈曲位に保ちダンベルのモーメントアームを短縮、挙上幅は肩外転90度付近まで、肩がすくむ前で止める",
      "両肘を完全に曲げきって肩には負荷をかけない",
      "重量を倍に増やして勢いをつける",
    ],
    correctIndex: 1,
    explanationElementary:
      "肘を少し曲げて、肩の高さくらいまでで止めると、肩前面が痛くなりにくい。",
    explanationTrainer:
      "肘屈曲10〜20度はダンベル-肩関節の有効モーメントアームを減らし、外転90度付近で止めることで肩甲上腕関節のインピンジメントリスクを下げる。",
    explanationExam:
      "肘角度と挙上幅の修正。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "別目的になる",
      "リスク",
    ],
    trapPoint: "肘の屈曲は『手抜き』ではなく合理。",
    relatedMuscles: ["三角筋中部"],
    relatedExercises: ["サイドレイズ"],
    relatedTerms: ["モーメントアーム", "肘屈曲位"],
    tags: ["biomechanics", "form_correction"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-250",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "program_design",
    question:
      "ウォームアップの『RAMP』アプローチの構成要素として最も適切なものはどれか。",
    choices: [
      "Run / Aim / Move / Push",
      "Raise / Activate / Mobilise / Potentiate(体温と心拍を上げる→主働筋活性化→可動性→神経筋準備)",
      "Rest / Active / Massage / Power",
      "Read / Ask / Mark / Practice",
    ],
    correctIndex: 1,
    explanationElementary:
      "ウォームアップを4ステップに分けると『体を温める→使う筋を起こす→動かす→本番に近い動きで仕上げる』。",
    explanationTrainer:
      "RAMP: Raise(体温・心拍)→Activate(主働筋活性)→Mobilise(可動性)→Potentiate(神経筋準備)。実用的なW-Up設計フレーム。",
    explanationExam:
      "頭字語の意味。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "頭字語の正確さ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RAMP", "W-Up"],
    tags: ["warmup", "program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-251",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "case_study",
    question:
      "クライアントが行動変容のステージで『無関心期』にいる(運動を始める気がほぼない)場合、最も適切なアプローチはどれか。",
    choices: [
      "強引にプログラムを開始させる",
      "運動の利点・自身の健康データへの気づきを共有し、本人の関心を尊重しつつ意思決定の余地を残す",
      "脅して恐怖訴求で動かす",
      "セッションを打ち切る",
    ],
    correctIndex: 1,
    explanationElementary:
      "やる気がない人に強引は逆効果。気づきを共有して、本人のペースを尊重する。",
    explanationTrainer:
      "行動変容ステージ理論の無関心期(Precontemplation)では情報提供と意識喚起が中心。強制・脅し・打ち切りは抵抗を強化する。",
    explanationExam:
      "ステージに合った介入。",
    whyOtherChoicesAreWrong: [
      "抵抗強化",
      "(正解)",
      "倫理問題",
      "支援放棄",
    ],
    trapPoint: "ステージ理論の理解。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["行動変容ステージ", "無関心期"],
    tags: ["communication"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-252",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "セッション中の動画撮影について、最も適切な運用ルールはどれか。",
    choices: [
      "撮影はトレーナーの裁量で自由",
      "事前に目的(フォーム確認・教材作成等)を明示し、書面同意・保存期間・閲覧範囲を合意。撤回権を保証する",
      "撮影内容はSNSへ自動アップロード",
      "撮影しない方が常に正解",
    ],
    correctIndex: 1,
    explanationElementary:
      "撮影は理由を伝えて『誰が見るか・いつまで残すか・やめたい時はやめられるか』を約束する。",
    explanationTrainer:
      "撮影同意は目的・保存期間・閲覧範囲・撤回権を含める。SNS掲載は別同意。書面化が安全側。",
    explanationExam:
      "極端は不正解。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "倫理違反",
      "断定不可",
    ],
    trapPoint: "目的別の同意管理。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["撮影同意"],
    tags: ["ethics", "privacy"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-253",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "safety",
    question:
      "セーフティバーの設定がない状況で重量バックスクワットを行う場合、最も適切な代替策はどれか。",
    choices: [
      "セーフティ無しで予定通り高重量を実施",
      "1RM相当を即時測定して限界に挑む",
      "重量を下げる/レップを減らす/スポッターを2名配置するなどの代替リスク低減を組み合わせる",
      "実施を強行する",
    ],
    correctIndex: 2,
    explanationElementary:
      "安全枠がないなら、重量を下げる・人を増やすなど別の安全策を組み合わせる。",
    explanationTrainer:
      "セーフティ欠如時はリスク低減の重層化(重量低下/RM余裕/2名スポット/退避動線)で代替。挙上失敗時の被害最小化が原則。",
    explanationExam:
      "強行は不正解。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "リスク",
      "(正解)",
      "リスク",
    ],
    trapPoint: "代替策の組合せ。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["セーフティバー"],
    tags: ["safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-254",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "脛骨が長い体型のクライアントのスクワットで、骨格的に体幹前傾が大きくなる傾向がある場合、最も適切な助言はどれか。",
    choices: [
      "全員と同一の直立姿勢を強制",
      "個別の骨格に応じた前傾角度を許容し、足幅・足の向き・深さの調整で代償なくフルROMを目指す",
      "ハーフレンジ固定にする",
      "スクワットを永久に避ける",
    ],
    correctIndex: 1,
    explanationElementary:
      "脚の骨の長さは人それぞれ。形を一律にせず、その人に合うフォームを探す。",
    explanationTrainer:
      "脛骨長・大腿骨頸部角度などの骨格差により最適フォームは変動。スタンス幅・つま先方向・深さで調整する個別最適化が前提。",
    explanationExam:
      "個別性。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "断定不可",
      "短絡",
    ],
    trapPoint: "骨格差の許容。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["骨格差", "個別性"],
    tags: ["form", "biomechanics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-255",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question:
      "高齢者の筋量維持(サルコペニア予防)を考慮したタンパク質摂取量の現代的目安として、一般成人より高めに示されることが多いレンジはどれか。",
    choices: [
      "0.4 g/kg/日",
      "概ね1.0〜1.2 g/kg/日以上(健常高齢者では1.2〜1.5 g/kg/日が示されることも)",
      "0.1 g/kg/日",
      "10 g/kg/日",
    ],
    correctIndex: 1,
    explanationElementary:
      "高齢の方は筋肉を維持するため、タンパク質を少し多めに摂る目安。",
    explanationTrainer:
      "サルコペニア予防の文脈で、高齢者のタンパク質目安は一般成人(0.8 g/kg/日RDA)より高い1.0〜1.5 g/kg/日が示される報告がある。腎機能・他疾患の個別評価前提。",
    explanationExam:
      "極端値は不正解。",
    whyOtherChoicesAreWrong: [
      "少なすぎ",
      "(正解)",
      "誤情報",
      "過剰",
    ],
    trapPoint: "対象による目安変動。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["サルコペニア", "タンパク質"],
    tags: ["nutrition", "special_population"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-256",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "term",
    question: "RPE(主観的運動強度)について最も適切な説明はどれか。",
    choices: [
      "心電図波形のこと",
      "クライアント本人が感じる『きつさ』を0-10または6-20の尺度で評価する指標で、機器なしで強度管理に活用できる",
      "外気温の指標",
      "体脂肪率の指標",
    ],
    correctIndex: 1,
    explanationElementary:
      "『今どれくらいきつい?』を本人に数字で答えてもらう仕組み。",
    explanationTrainer:
      "RPE(Borgスケール6-20、または0-10のCR10/RPE)は主観的運動強度の指標。HRや%1RMと併用して強度管理。",
    explanationExam:
      "用語の意味。",
    whyOtherChoicesAreWrong: [
      "別概念",
      "(正解)",
      "別概念",
      "別概念",
    ],
    trapPoint: "略語の意味。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RPE", "Borgスケール"],
    tags: ["physiology", "assessment"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-257",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "client_response",
    question:
      "女性クライアントが『毎回トレーナーに身体を強く触られるのが嫌』と訴えた。最も適切な対応はどれか。",
    choices: [
      "そのまま継続",
      "クライアントの意思を最優先に尊重し、ボディタッチを最小化(言語キュー中心)、必要時のみ事前合意で限定的に実施、サービスの満足度を再確認",
      "本人の希望を無視",
      "女性指導を全面中止",
    ],
    correctIndex: 1,
    explanationElementary:
      "クライアントが『嫌』と言ったらすぐ止める。言葉での指導を中心にする。",
    explanationTrainer:
      "ボディタッチは事前合意+必要最小限+説明付きが原則。本人の不快表明は即時尊重。言語キュー中心へ転換し、関係性の再構築。",
    explanationExam:
      "倫理・配慮の核。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "倫理違反",
      "短絡",
    ],
    trapPoint: "本人意思の優先。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["境界線", "同意"],
    tags: ["ethics", "female_bodymake", "communication"],
    difficulty: 2,
    importance: "A",
  },
  {
    id: "q-mix-258",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "コンセプトとして『力線が関節を通る』ことは何を意味するか。",
    choices: [
      "関節モーメントが最大になる",
      "外的負荷が関節に与える回転トルクが理論上ゼロまたは小さくなり、筋張力要求が下がる",
      "関節が痛くなる",
      "重量が軽く感じない",
    ],
    correctIndex: 1,
    explanationElementary:
      "力の線が関節の真上を通ると、回転させる力(=モーメント)がほぼなくなる。",
    explanationTrainer:
      "外力線が関節中心を通る配置では、その関節に対するモーメントアームがほぼゼロとなり、関節モーメント・必要筋張力が低下する。スクワットでバーを足の真上に置く指導の理論的根拠。",
    explanationExam:
      "力線と関節の幾何学。",
    whyOtherChoicesAreWrong: [
      "逆",
      "(正解)",
      "別概念",
      "別概念",
    ],
    trapPoint: "テコの基礎。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["力線", "モーメントアーム"],
    tags: ["biomechanics"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-259",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "ゴブレットスクワットの利点として最も適切なのはどれか。",
    choices: [
      "高重量での最大筋力測定に最適",
      "前方にダンベル/ケトルベルを保持することで体幹が起こされやすく、初心者・女性のスクワット導入として動作習熟に有利",
      "肩前面に常に痛みを誘発する",
      "胸郭を硬めるため呼吸が抑制される",
    ],
    correctIndex: 1,
    explanationElementary:
      "ダンベルを胸の前で持つスクワット。胸が立ちやすくフォームが崩れにくいので初心者向き。",
    explanationTrainer:
      "ゴブレットスクワットは前方カウンターウェイトにより体幹起立を促し、動作習熟に有利。初心者・女性のフォーム導入で頻用。",
    explanationExam:
      "種目の特徴。",
    whyOtherChoicesAreWrong: [
      "別目的",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "種目バリエーションの理解。",
    relatedMuscles: ["大臀筋", "大腿四頭筋"],
    relatedExercises: ["ゴブレットスクワット"],
    relatedTerms: ["カウンターウェイト"],
    tags: ["form", "female_bodymake"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-260",
    chapterId: "c-6",
    lessonId: "l-6-1",
    type: "exercise_analysis",
    question:
      "ブルガリアンスクワット(後脚をベンチに乗せたスプリットスクワット)の主働筋として最も適切なものはどれか。",
    choices: [
      "前脚の大臀筋・大腿四頭筋(後脚は補助)",
      "後脚の腓腹筋のみ",
      "上腕二頭筋",
      "前鋸筋",
    ],
    correctIndex: 0,
    explanationElementary:
      "前脚に重心を乗せて立ち上がる種目。前脚のお尻と前ももが主役。",
    explanationTrainer:
      "ブルガリアンスクワットは前脚優位の負荷で、前脚側大臀筋・大腿四頭筋が主働、後脚はバランスサポート。",
    explanationExam:
      "片脚種目の主働。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "別部位",
      "上半身",
      "肩甲帯",
    ],
    trapPoint: "前後脚の役割。",
    relatedMuscles: ["大臀筋", "大腿四頭筋"],
    relatedExercises: ["ブルガリアンスクワット"],
    relatedTerms: ["片脚種目"],
    tags: ["exercise_muscle"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-261",
    chapterId: "c-3",
    lessonId: "l-3-1",
    type: "joint_action",
    question: "肩関節の水平内転を主動する筋として最も適切なものはどれか。",
    choices: [
      "三角筋後部",
      "大胸筋",
      "棘下筋",
      "広背筋",
    ],
    correctIndex: 1,
    explanationElementary:
      "腕を体の前で抱え寄せる動き=大胸筋。",
    explanationTrainer:
      "肩水平内転の主動は大胸筋(三角筋前部協働)。後部三角筋・棘下筋は反対方向の水平外転。",
    explanationExam:
      "水平内転/外転の取り違え。",
    whyOtherChoicesAreWrong: [
      "水平外転",
      "(正解)",
      "水平外転協働",
      "肩伸展・内転",
    ],
    trapPoint: "面と方向。",
    relatedMuscles: ["大胸筋"],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["水平内転"],
    tags: ["joint_action"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-262",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "目標『3ヶ月でスクワット重量60kg→80kg』をSMART観点で評価。最も適切なコメントはどれか。",
    choices: [
      "Specific欠如のため不適切",
      "数値・期限がありSMARTを満たすが、本人の経験・回復・既往により Achievability の検討が必要",
      "Time-bound欠如",
      "Measurable欠如",
    ],
    correctIndex: 1,
    explanationElementary:
      "数字と期限はあるけど、その人にとって本当にできるかは別。",
    explanationTrainer:
      "目標は具体的・測定可能・期限あり。一方、Achievability(現状60kgで3ヶ月で33%増)は経験・回復・既往により評価必要。Relevance(本人の真の目的)も併走確認。",
    explanationExam:
      "SMART各要素の評価。",
    whyOtherChoicesAreWrong: [
      "Specific満たす",
      "(正解)",
      "Time-bound満たす",
      "Measurable満たす",
    ],
    trapPoint: "5要素の同時評価。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "Achievable"],
    tags: ["goal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-238",
    chapterId: "c-6",
    lessonId: "l-6-3",
    type: "anatomy",
    question: "内転筋群の主な作用として最も適切なものはどれか。",
    choices: [
      "股関節外転",
      "股関節内転(脚を体の中心に引き寄せる)",
      "膝関節伸展のみ",
      "足関節背屈のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "内ももの筋肉=脚を内側に閉じる動き。",
    explanationTrainer:
      "内転筋群(大内転筋・長内転筋・短内転筋・薄筋・恥骨筋など)は股関節内転を主作用とし、屈曲・伸展・内旋・外旋にも部分的に関与。",
    explanationExam:
      "外転と内転の混同。",
    whyOtherChoicesAreWrong: [
      "外転は中臀筋",
      "(正解)",
      "膝伸展は四頭筋",
      "足背屈は前脛骨筋",
    ],
    trapPoint: "向きの逆。",
    relatedMuscles: ["内転筋群"],
    relatedExercises: [],
    relatedTerms: ["股関節内転"],
    tags: ["muscle_action"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-239",
    chapterId: "c-6",
    lessonId: "l-6-4",
    type: "anatomy",
    question: "腓腹筋とヒラメ筋の機能的な違いとして最も適切なものはどれか。",
    choices: [
      "両者とも単関節筋で同一機能",
      "腓腹筋は二関節筋(膝屈曲+足底屈)、ヒラメ筋は単関節筋(足底屈のみ)",
      "ヒラメ筋は二関節筋",
      "両者とも膝伸展を担う",
    ],
    correctIndex: 1,
    explanationElementary:
      "ふくらはぎの腓腹筋は『膝と足首』をまたぐ2関節筋。ヒラメ筋は『足首だけ』の1関節筋。",
    explanationTrainer:
      "腓腹筋は大腿骨後面に起始し膝屈曲にも関与する二関節筋。ヒラメ筋は脛骨・腓骨に起始し単関節で足底屈のみ。膝伸展位カーフレイズで腓腹筋優位、屈曲位(座位カーフ)でヒラメ筋優位の傾向。",
    explanationExam:
      "二関節筋の例として頻出。",
    whyOtherChoicesAreWrong: [
      "別物",
      "(正解)",
      "逆",
      "誤情報",
    ],
    trapPoint: "二関節筋の区別。",
    relatedMuscles: ["腓腹筋", "ヒラメ筋"],
    relatedExercises: ["カーフレイズ"],
    relatedTerms: ["二関節筋", "単関節筋"],
    tags: ["muscle_action"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-240",
    chapterId: "c-2",
    lessonId: "l-2-1",
    type: "anatomy",
    question:
      "脊柱起立筋の役割として最も適切でないものはどれか。",
    choices: [
      "脊柱の伸展に作用",
      "両側収縮で姿勢保持(体幹中立位の維持)",
      "片側収縮で同側側屈に関与",
      "下肢を主動的に外転させる",
    ],
    correctIndex: 3,
    explanationElementary:
      "脊柱起立筋は背中の柱。脚を外に開く仕事はしない。",
    explanationTrainer:
      "脊柱起立筋は脊柱伸展・姿勢保持・側屈に関与。股関節外転(中臀筋)は機能領域外。",
    explanationExam:
      "『該当しない』を選ぶ。",
    whyOtherChoicesAreWrong: [
      "該当",
      "該当",
      "該当",
      "(正解)該当しない",
    ],
    trapPoint: "問題文の方向。",
    relatedMuscles: ["脊柱起立筋"],
    relatedExercises: [],
    relatedTerms: ["脊柱伸展"],
    tags: ["muscle_action"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-241",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "term",
    question:
      "シット・アンド・リーチ(座位前屈テスト)が主に測定する柔軟性領域として最も適切なものはどれか。",
    choices: [
      "肩関節屈曲可動域",
      "下背部とハムストリングス周辺の柔軟性",
      "頸椎側屈",
      "足関節背屈",
    ],
    correctIndex: 1,
    explanationElementary:
      "座って前屈するテストは、太もも裏(ハム)と腰の柔らかさを見る。",
    explanationTrainer:
      "シット・アンド・リーチは下背部・ハムストリングスを中心とした矢状面の柔軟性指標。全身柔軟性ではなく部位限定であることに留意。",
    explanationExam:
      "測定領域の取り違え。",
    whyOtherChoicesAreWrong: [
      "別部位",
      "(正解)",
      "別部位",
      "別部位",
    ],
    trapPoint: "テスト名と測定対象。",
    relatedMuscles: ["ハムストリングス"],
    relatedExercises: [],
    relatedTerms: ["シット・アンド・リーチ"],
    tags: ["assessment", "flexibility"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-242",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "1RMの推定式(複数レップから推定)が現場で重宝される最大の理由はどれか。",
    choices: [
      "完全に正確な1RM値が得られるから",
      "最大努力1RM測定のリスクを避けつつ、安全に強度設定の目安が得られるから",
      "重さを増やせなくなるから",
      "強度設定が不要になるから",
    ],
    correctIndex: 1,
    explanationElementary:
      "推定式を使うと、無理せず安全に最大重量の目安が分かる。",
    explanationTrainer:
      "1RM直接測定は神経筋準備・技術習熟が必要で初心者にはリスク。複数レップ推定式は安全に強度の目安を得る現場ツール(誤差はある)。",
    explanationExam:
      "推定式の意義。",
    whyOtherChoicesAreWrong: [
      "誤差あり",
      "(正解)",
      "誤情報",
      "誤情報",
    ],
    trapPoint: "推定の限界。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["1RM推定式"],
    tags: ["program_design", "assessment"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-243",
    chapterId: "c-5",
    lessonId: "l-5-2",
    type: "anatomy",
    question:
      "ラットプルダウンで使用される協働筋として最も適切でないものはどれか。",
    choices: [
      "大円筋",
      "上腕二頭筋",
      "僧帽筋下部",
      "大腿四頭筋",
    ],
    correctIndex: 3,
    explanationElementary:
      "ラットプルは上半身の引く動き。大腿四頭筋(脚)は関係ない。",
    explanationTrainer:
      "ラットプルダウンの協働筋は大円筋・上腕二頭筋・僧帽筋下部・菱形筋など。大腿四頭筋は下肢の膝伸展で別系統。",
    explanationExam:
      "該当しないものを選ぶ。",
    whyOtherChoicesAreWrong: [
      "協働",
      "協働",
      "協働",
      "(正解)下肢",
    ],
    trapPoint: "上下半身の区別。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["ラットプルダウン"],
    relatedTerms: [],
    tags: ["exercise_muscle"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-244",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "1日のPFCバランスとして、減量期のクライアントに一般的に提示される穏当なレンジはどれか。",
    choices: [
      "P:10% / F:10% / C:80%",
      "P:25〜35% / F:20〜30% / C:35〜50%(個別調整)",
      "P:0% / F:50% / C:50%",
      "P:80% / F:10% / C:10%",
    ],
    correctIndex: 1,
    explanationElementary:
      "減量期は『タンパク質多め、脂質ほどほど、糖質は活動量に応じて』が基本。",
    explanationTrainer:
      "減量期は除脂肪体重保持のためPを高め(25〜35%)、Fは20〜30%、Cは35〜50%でレンジ調整するのが現場的に一般的。個別性で微調整。",
    explanationExam:
      "極端な値は不正解。",
    whyOtherChoicesAreWrong: [
      "極端",
      "(正解)",
      "極端",
      "極端",
    ],
    trapPoint: "極端配分は誤情報の合図。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["PFCバランス"],
    tags: ["nutrition"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-245",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "オーバーヘッドプレスでバーが前方に流れる原因と最も関連が深いのはどれか。",
    choices: [
      "胸郭の伸展可動性低下と肩関節屈曲可動の不足",
      "足首の柔軟性のみ",
      "前腕の長さ",
      "クライアントの年齢",
    ],
    correctIndex: 0,
    explanationElementary:
      "肩や背中が硬いと、バーが頭の真上に行かず前に流れやすい。",
    explanationTrainer:
      "オーバーヘッドプレスでバー軌道が前方化するのは、胸椎伸展・肩屈曲ROMの不足、僧帽筋下部・前鋸筋活性低下、頚部前傾代償などが複合。",
    explanationExam:
      "可動と力線の関係。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "部分要因",
      "影響微",
      "本質ではない",
    ],
    trapPoint: "原因の本質。",
    relatedMuscles: [],
    relatedExercises: ["ショルダープレス"],
    relatedTerms: ["胸椎伸展", "ROM"],
    tags: ["biomechanics", "form"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-246",
    chapterId: "c-14",
    lessonId: "l-14-3",
    type: "case_study",
    question:
      "II型糖尿病で経口血糖降下薬を服用するクライアントが、空腹時にセッションを希望。低血糖リスク観点で最も適切な対応はどれか。",
    choices: [
      "そのまま実施",
      "主治医の指示確認・血糖管理の自己モニタ習慣を確認、必要時に補食を準備、症状(冷や汗・震え・意識朦朧)があれば即時中止し補食/医療要請",
      "強度を倍にする",
      "断食を併用する",
    ],
    correctIndex: 1,
    explanationElementary:
      "薬を飲んでる糖尿病のクライアントが空腹だと低血糖が危険。事前に確認、必要なら補食を用意。",
    explanationTrainer:
      "経口血糖降下薬・インスリン併用時の空腹運動は低血糖リスク増。主治医指示の尊重、自己モニタ習慣の確認、補食準備、低血糖症状の即時対応を運用に組み込む。",
    explanationExam:
      "特殊集団リスク管理。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "危険",
    ],
    trapPoint: "薬剤×空腹×運動。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["糖尿病", "低血糖"],
    tags: ["safety", "special_population"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-247",
    chapterId: "c-11",
    lessonId: "l-11-4",
    type: "case_study",
    question:
      "プランクで肩前面の痛みを訴えるクライアントへの最も適切な対応はどれか。",
    choices: [
      "そのまま長時間継続",
      "肩関節中立位と肩甲帯安定の確認、肘下にマットなど補助、痛み消失なければ膝つき/より楽な姿勢へ後退、必要時は医療相談",
      "重量を載せる",
      "片手プランクへ移行",
    ],
    correctIndex: 1,
    explanationElementary:
      "肩が痛いプランクは無理しない。肘の下にマットを敷いたり、膝つきに変えたりして、それでも痛ければお医者さんへ。",
    explanationTrainer:
      "プランク肩痛は肩関節中立位の維持・肩甲帯安定の不足・接地面の硬さ・既往の影響などが原因。修正の段階法を取り、改善なければ評価へ。",
    explanationExam:
      "継続/極端は不正解。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "リスク",
    ],
    trapPoint: "段階法の選択肢。",
    relatedMuscles: [],
    relatedExercises: ["プランク"],
    relatedTerms: ["段階法"],
    tags: ["safety", "form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-228",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "初心者女性に週2回・各60分でヒップアップ目的のメニューを組む場合、優先度として最も高い種目選択はどれか。",
    choices: [
      "高重量のオーバーヘッドプレス中心",
      "股関節伸展系(ヒップスラスト/グルートブリッジ/ルーマニアンDL)を中心に、外転系(クラムシェル/サイドウォーク)を補助で配置",
      "高難度プライオメトリックを毎回",
      "ジョギング1時間のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "ヒップアップは『お尻を後ろに伸ばす動き』が主役。横に開く動きで仕上げる。",
    explanationTrainer:
      "ヒップ目的は大臀筋を主動とする股関節伸展系を主軸に、中臀筋活性化の外転系で補完。初心者はフォーム習熟を優先し、漸進的に重量を上げる。",
    explanationExam:
      "目的と種目選択のマッチ。",
    whyOtherChoicesAreWrong: [
      "目的外",
      "(正解)",
      "リスク過大",
      "片寄り",
    ],
    trapPoint: "目的の核を外さない。",
    relatedMuscles: ["大臀筋", "中臀筋"],
    relatedExercises: ["ヒップスラスト", "クラムシェル"],
    relatedTerms: ["プログラム設計"],
    tags: ["program_design", "female_bodymake"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-229",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "case_study",
    question:
      "デッドリフトで『バーが膝より下にあるとき、腰の負担が最も大きい』のはなぜか。最も適切な説明はどれか。",
    choices: [
      "バーの重量自体が増えるから",
      "バーが体幹から最も離れて腰部関節モーメントアームが最大になり、腰部にかかる回転力が大きくなるから",
      "膝関節が壊れるから",
      "脳の指令が届かないから",
    ],
    correctIndex: 1,
    explanationElementary:
      "床に近い位置ほど、バーが体から遠くなる=腰にかかる力が大きい。",
    explanationTrainer:
      "床引き初期は前傾角度が大きく、バーが体幹から離れるためモーメントアームが最大。これにより腰部関節モーメントが最大化し、脊柱起立筋の張力要求が最も高くなる。",
    explanationExam:
      "モーメントアーム最大時の理解。",
    whyOtherChoicesAreWrong: [
      "別概念",
      "(正解)",
      "短絡的",
      "非科学的",
    ],
    trapPoint: "テコ・モーメントの応用。",
    relatedMuscles: ["脊柱起立筋"],
    relatedExercises: ["デッドリフト"],
    relatedTerms: ["モーメントアーム"],
    tags: ["biomechanics"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-230",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "case_study",
    question:
      "ハムストリングス柔軟性が著しく低いクライアントへのストレッチ介入として最も適切な組み合わせはどれか。",
    choices: [
      "反動を強くつけるバリスティック中心で短期改善を狙う",
      "動的ストレッチでW-Up→セッション後に静的(15〜60秒×複数回)を継続。可動を出すならPNFを技術ある指導下で",
      "ストレッチは不要、強い負荷で押し切る",
      "睡眠時に長時間引っ張り続ける",
    ],
    correctIndex: 1,
    explanationElementary:
      "運動の後にじっと伸ばす+PNFは指導つきで。反動は怪我リスクが高い。",
    explanationTrainer:
      "硬さ強の症例は静的ストレッチ+PNFの併用が現場的に有効。反動の強いバリスティックは終末域での組織損傷リスク、過度の長時間圧迫も不適切。",
    explanationExam:
      "極端な手法は不正解。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "リスク",
      "ナンセンス",
    ],
    trapPoint: "短期改善願望を安全に置き換える。",
    relatedMuscles: ["ハムストリングス"],
    relatedExercises: [],
    relatedTerms: ["PNF", "静的ストレッチ"],
    tags: ["flexibility", "case_study"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-231",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "case_study",
    question:
      "減量3週目で体重変化が停滞。クライアントが『一気に1日500kcal追加で減らしたい』と希望。最も適切な対応はどれか。",
    choices: [
      "希望通り即時-500kcal追加",
      "現在の摂取量・活動量・睡眠・水分・周期等の要因を確認し、まずは小幅(-100〜-200kcal/日)+活動代謝(歩数等)を見直す",
      "断食を勧める",
      "停滞期は気にせず継続",
    ],
    correctIndex: 1,
    explanationElementary:
      "停滞は急に大きく削るのではなく、まず原因を確認して少し調整。",
    explanationTrainer:
      "停滞期は摂取の自己申告誤差・活動代謝の漸減・水分変動・周期等の複合要因。極端なカロリーカットより、原因評価+小幅調整+活動量見直しが安全。",
    explanationExam:
      "極端な対応は不正解。",
    whyOtherChoicesAreWrong: [
      "過剰",
      "(正解)",
      "危険",
      "対応放棄",
    ],
    trapPoint: "停滞=削るしか手段がない、と短絡しない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["停滞期", "活動代謝"],
    tags: ["nutrition", "case_study"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-232",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "クライアントが運動中に転倒し負傷した。トレーナーが直ちに行う最も適切な対応の組み合わせはどれか。",
    choices: [
      "事故を黙って続行",
      "応急処置→必要時の救急要請→事業所への報告→事実記録(時刻・状況・対応)→事後フォロー",
      "本人だけで対応させる",
      "SNSで第三者に相談",
    ],
    correctIndex: 1,
    explanationElementary:
      "事故が起きたら『助ける→救急→会社に報告→記録→後で気づかい』の順番。",
    explanationTrainer:
      "事故時の対応: 応急処置→救急要請判断→事業所通報→事実記録(時刻・状況・対応・関係者)→事後フォロー。記録は法的・改善両面で重要。",
    explanationExam:
      "黙る・SNS相談は不正解。",
    whyOtherChoicesAreWrong: [
      "倫理違反",
      "(正解)",
      "支援放棄",
      "プライバシー違反",
    ],
    trapPoint: "事実記録の重要性。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["インシデント報告", "事故対応"],
    tags: ["safety", "legal"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-233",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "case_study",
    question:
      "リフティングベルトを巻く位置として最も適切なのはどれか。",
    choices: [
      "首の周り",
      "下腹部〜骨盤の高さで強く締める",
      "へそを中心に下肋骨と骨盤上端の間で、深い吸気時に腹圧を内側から外へかけられる位置に締める",
      "膝の周り",
    ],
    correctIndex: 2,
    explanationElementary:
      "ベルトはお腹のへその周りに、息を吸ったら少しきつくなる程度に巻く。",
    explanationTrainer:
      "ベルト位置はおおむね下肋骨〜骨盤の間で、腹圧をベルトに対して外向きに押すように使う。極端な高位/低位は腹圧支持の意味を失う。",
    explanationExam:
      "位置と使い方の理解。",
    whyOtherChoicesAreWrong: [
      "ナンセンス",
      "低すぎ",
      "(正解)",
      "ナンセンス",
    ],
    trapPoint: "目的に沿った位置。",
    relatedMuscles: ["腹横筋"],
    relatedExercises: [],
    relatedTerms: ["リフティングベルト", "腹腔内圧"],
    tags: ["equipment", "safety"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-234",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "client_response",
    question:
      "クライアントが『目標は彼氏に褒めてもらえる体型』と語った。SMART化と倫理配慮を両立する最も適切な再設定はどれか。",
    choices: [
      "希望通り他者基準を採用",
      "他者評価基盤の目標は本人の自己効力感を損ねやすいことを伝え、本人にとっての健康・機能・気分など内発的指標へ翻訳して再設定する",
      "目標設定を放棄",
      "セッションを打ち切る",
    ],
    correctIndex: 1,
    explanationElementary:
      "誰かに褒められるための目標は揺らぎやすい。自分のための目標に置き換える。",
    explanationTrainer:
      "他者評価依存目標は外発的動機で長期継続を損ねやすい。健康・機能・気分・体感の改善など内発指標へ翻訳。Relevance/Achievabilityを担保。",
    explanationExam:
      "倫理と継続性。",
    whyOtherChoicesAreWrong: [
      "倫理問題",
      "(正解)",
      "支援放棄",
      "支援放棄",
    ],
    trapPoint: "他者基準のリスク。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "内発的動機"],
    tags: ["goal", "communication", "ethics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-235",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question: "EPOC(運動後過剰酸素消費)の説明として最も適切なものはどれか。",
    choices: [
      "運動中に酸素が完全に枯渇する現象",
      "運動後に基礎代謝より高い酸素消費が一定時間続く現象で、高強度・無酸素的負荷後ほど大きい傾向がある",
      "運動前のW-Upを指す",
      "脂肪細胞の数",
    ],
    correctIndex: 1,
    explanationElementary:
      "激しい運動の後、しばらく息が荒くてエネルギーを使い続ける状態。",
    explanationTrainer:
      "EPOC(Excess Post-exercise Oxygen Consumption)は運動後の代謝亢進現象。HIITや重いレジスタンス後に顕著で、総消費の押し上げに寄与する(ただし誇張は避ける)。",
    explanationExam:
      "用語の意味。",
    whyOtherChoicesAreWrong: [
      "誤情報",
      "(正解)",
      "別概念",
      "別概念",
    ],
    trapPoint: "用語の混同。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["EPOC", "アフターバーン"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-236",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "ヒップスラスト中に膝が外に強く開きすぎ、足裏外側だけで踏むフォームになっている。最も適切な修正はどれか。",
    choices: [
      "もっと膝を開かせる",
      "足幅と足の向きを再調整し、母趾球・小趾球・踵の3点接地、膝-足先方向の一致を意識させる",
      "重量を増やす",
      "片脚で実施に切り替える",
    ],
    correctIndex: 1,
    explanationElementary:
      "足の3つのポイントで均等に踏む。膝とつま先の向きは合わせる。",
    explanationTrainer:
      "膝過外転は内転筋活性低下・外側荷重偏りを招きやすい。スタンス再設定+3点接地+膝/足先方向一致で代償を減らす。",
    explanationExam:
      "代償の見極め。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "リスク増",
      "目的外",
    ],
    trapPoint: "中庸の修正案。",
    relatedMuscles: ["内転筋", "中臀筋"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["3点接地"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-237",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "施設で同時に2件のインシデント(1件は意識喪失、もう1件は軽い打撲)が発生した。トレーナーが優先すべき対応の順序として最も適切なのはどれか。",
    choices: [
      "両者同時に同じ対応をする",
      "意識喪失側を最優先(BLS含む救命対応)、打撲側は安全確保して二次対応",
      "近い方から順に",
      "重症側を後回し",
    ],
    correctIndex: 1,
    explanationElementary:
      "命に関わる方を先に。打撲はあとでOK。",
    explanationTrainer:
      "トリアージの原則: 生命危機を最優先。意識喪失はBLS対応、打撲は安全確保のうえ二次対応。",
    explanationExam:
      "優先順位の判断。",
    whyOtherChoicesAreWrong: [
      "現実的でない",
      "(正解)",
      "判断基準が不適切",
      "倫理問題",
    ],
    trapPoint: "命優先の原則。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["トリアージ", "BLS"],
    tags: ["safety", "emergency"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-218",
    chapterId: "c-11",
    lessonId: "l-11-3",
    type: "exercise_analysis",
    question:
      "シーテッドロウで肘が外に張りすぎる(肘が肩の高さまで上がる)フォーム不良の最も適切な修正キューはどれか。",
    choices: [
      "もっと強く外に開く",
      "肘を体幹に沿わせるようにし、肩甲骨内転を意識して胸を起こす",
      "重量を上げてフォームを矯正",
      "片手で引いて代償させる",
    ],
    correctIndex: 1,
    explanationElementary:
      "肘が外に張ると首や肩がつらい。肘を体に近づけて、肩甲骨を背骨に寄せる。",
    explanationTrainer:
      "肘の過外転は広背筋活性低下と僧帽筋上部代償を招きやすい。肘体側寄せ+肩甲骨内転で広背筋・菱形筋・僧帽筋中下部に乗せる。",
    explanationExam:
      "代償の方向と修正キュー。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "悪化",
      "代償助長",
    ],
    trapPoint: "肘の向きで効く部位が変わる。",
    relatedMuscles: ["広背筋", "菱形筋"],
    relatedExercises: ["シーテッドロウ"],
    relatedTerms: ["肩甲骨内転"],
    tags: ["form_correction"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-219",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "ハイバースクワットとローバースクワットの違いとして、力線の観点から最も適切な説明はどれか。",
    choices: [
      "両者は完全に同一フォーム",
      "ハイバーはバー位置が高く膝主導で大腿四頭筋優位、ローバーはバー位置が低く股関節主導(前傾大)で後鎖優位の傾向がある",
      "ローバーは膝伸展のみで実施",
      "ハイバーは腰部負荷が常に高い",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーを担ぐ位置が違うと、効く場所も変わる。高い位置=前もも寄り、低い位置=お尻と裏もも寄り。",
    explanationTrainer:
      "ハイバー(僧帽筋上部上に担ぐ)は体幹がより直立し膝主導で大腿四頭筋に寄りやすい。ローバー(後部三角筋上に担ぐ)は前傾が大きくモーメントアームが股関節側に伸び、大臀筋・ハム寄りの動員傾向となる。",
    explanationExam:
      "力線とテコの応用。",
    whyOtherChoicesAreWrong: [
      "別物",
      "(正解)",
      "膝のみは誤",
      "断定不可",
    ],
    trapPoint: "種目バリエーションの本質。",
    relatedMuscles: ["大腿四頭筋", "大臀筋", "ハムストリングス"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["ハイバー", "ローバー", "力線"],
    tags: ["biomechanics", "form"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-220",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question: "静的ストレッチの推奨保持時間として、柔軟性改善目的で一般的に示される目安はどれか。",
    choices: [
      "1秒",
      "10秒以内",
      "15〜60秒/部位を複数回",
      "5分連続保持",
    ],
    correctIndex: 2,
    explanationElementary:
      "じっと伸ばすストレッチは『15〜60秒くらい』を何回かやるのが目安。",
    explanationTrainer:
      "柔軟性改善目的の静的ストレッチは概ね15〜60秒/部位を2〜4回反復するのが一般的推奨。短すぎは効果薄、長すぎ・連続超過は適応がない。",
    explanationExam:
      "極端な時間は不正解側。",
    whyOtherChoicesAreWrong: [
      "短すぎ",
      "短すぎ",
      "(正解)",
      "長すぎ",
    ],
    trapPoint: "時間レンジ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["静的ストレッチ"],
    tags: ["flexibility"],
    difficulty: 2,
    importance: "B",
  },
  {
    id: "q-mix-221",
    chapterId: "c-16",
    lessonId: "l-13-4",
    type: "client_response",
    question:
      "クライアントが『最近モチベが下がっている』と話した。動機づけ面接の枠組みで最初に取るべき対応はどれか。",
    choices: [
      "『気合いを入れ直そう』と励ます",
      "『そう感じているのは何か理由がありそうですね』と気持ちを受け止め、本人の言葉で語らせる",
      "セッションを中断する",
      "罰として追加メニューを課す",
    ],
    correctIndex: 1,
    explanationElementary:
      "気持ちを受け止めて、本人の言葉で話してもらうのが最初の一歩。",
    explanationTrainer:
      "MIの基本姿勢: 共感と受容。本人の感情を肯定し、変化トークが自然に出る場を作る。説教・罰・中断は逆効果。",
    explanationExam:
      "命令系・罰系は不正解。",
    whyOtherChoicesAreWrong: [
      "上滑り",
      "(正解)",
      "関係性損失",
      "倫理問題",
    ],
    trapPoint: "感情の受容から入る。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["動機づけ面接", "共感"],
    tags: ["communication"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-222",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "クライアントの体組成データを匿名化してSNS投稿したい。法的・倫理的に最も適切な手続きはどれか。",
    choices: [
      "完全匿名化なので同意不要",
      "再特定可能性(他特徴・タグ等から個人特定の可能性)を評価し、合理的リスクが残る場合は個別の事前書面同意を得る",
      "口頭で軽く確認するだけで投稿",
      "投稿後に事後通知",
    ],
    correctIndex: 1,
    explanationElementary:
      "『名前を消しただけ』では十分じゃないことが多い。出す前にちゃんと許可を取る。",
    explanationTrainer:
      "匿名化情報でも、特徴(体型・施設・時期・他投稿との組合せ)で再特定可能性が残ることがある。リスク評価+個別同意+撤回権の運用が安全側。",
    explanationExam:
      "事後同意・口頭同意は不正解側。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "(正解)",
      "不十分",
      "事後では遅い",
    ],
    trapPoint: "匿名化=万能ではない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["再特定可能性", "プライバシー"],
    tags: ["ethics", "privacy", "legal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-223",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "case_study",
    question:
      "スポッターが2名いる場合のヘビーバックスクワットでの配置として最も適切なのはどれか。",
    choices: [
      "両者ともバー中央の頭側に重ねて立つ",
      "1名は背中側、もう1名は反対側で連動できないバーの両端に左右対称に配置",
      "両者ともクライアントの足元に立つ",
      "両者ともジム外で待機",
    ],
    correctIndex: 1,
    explanationElementary:
      "2人で挟むようにバーの左右に立つ。",
    explanationTrainer:
      "ヘビースクワットでは1名背中側に加え、左右1名ずつバー両端ポジションが現場的に安全側。両端対称により挙上失敗時の偏りなくサポート可能。",
    explanationExam:
      "種目別の補助配置。",
    whyOtherChoicesAreWrong: [
      "意味なし",
      "(正解)",
      "意味なし",
      "意味なし",
    ],
    trapPoint: "現場運用知識。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["スポッター"],
    tags: ["safety", "spotting"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-224",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "case_study",
    question:
      "減量中の体重60kg女性のタンパク質目安として、除脂肪体重保持を意識した出発点で最も妥当なのはどれか。",
    choices: [
      "30g/日(0.5g/kg)",
      "84〜120g/日(1.4〜2.0g/kg)を出発点に置き、活動量・体感で微調整",
      "300g/日(5g/kg)",
      "目安は設けない",
    ],
    correctIndex: 1,
    explanationElementary:
      "体重60kgなら、だいたい80〜120gが目安。",
    explanationTrainer:
      "60kg×1.4〜2.0g/kg=84〜120g/日が一般的レンジ。減量中はやや高め寄りで除脂肪体重保持を狙う。",
    explanationExam:
      "計算と目安。",
    whyOtherChoicesAreWrong: [
      "少なすぎ",
      "(正解)",
      "過剰",
      "管理不能",
    ],
    trapPoint: "計算問題は丁寧に。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["タンパク質"],
    tags: ["nutrition", "calculation"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-225",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "case_study",
    question:
      "VO2maxの説明として最も適切なものはどれか。",
    choices: [
      "1回拍出量と同義",
      "最大運動時に体が利用できる酸素摂取量の上限を示す指標",
      "心拍数の上限と同義",
      "体脂肪率の指標",
    ],
    correctIndex: 1,
    explanationElementary:
      "VO2maxは『最大限頑張ったときに、体が使える酸素の最大量』。心肺の強さを表す。",
    explanationTrainer:
      "VO2max=最大酸素摂取量(mL/kg/分等)。心肺持久力の総合指標で、心拍出量×動静脈酸素較差で決まる。",
    explanationExam:
      "他指標との区別。",
    whyOtherChoicesAreWrong: [
      "別概念",
      "(正解)",
      "別概念",
      "別概念",
    ],
    trapPoint: "用語の混同。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["VO2max"],
    tags: ["physiology"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-226",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "スクワットの『深さ』に関するクライアント質問への一般的回答として最も適切なのはどれか。",
    choices: [
      "全員フルROM(尻が床につくほど)が正解",
      "ハーフレンジが全員に最適",
      "個人の関節構造・可動域・痛みの有無・目的により最適深さは異なる。一般的にはパラレル(大腿が床と平行)前後が目安として用いられることが多い",
      "深ければ深いほど常に安全",
    ],
    correctIndex: 2,
    explanationElementary:
      "深さは人それぞれ。痛みなく形が崩れない範囲が正解。",
    explanationTrainer:
      "最適深さは骨格(大腿骨頸部角度・脛骨長)・足関節背屈ROM・目的により異なる。一律のフルレンジ強制も浅すぎる固定も不適切。",
    explanationExam:
      "個別性。",
    whyOtherChoicesAreWrong: [
      "断定不可",
      "断定不可",
      "(正解)",
      "誤情報",
    ],
    trapPoint: "全員〇〇は不正解の合図。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["ROM", "パラレル"],
    tags: ["form", "biomechanics"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-227",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "case_study",
    question:
      "クライアントが激しい運動直後に意識を失い倒れた。AEDが施設にある状況での初期対応の正しい順序はどれか。",
    choices: [
      "心臓マッサージ→AED→119",
      "周囲の安全確認→反応・呼吸の確認→119とAEDの手配を依頼→反応なく呼吸異常なら胸骨圧迫→AED到着次第装着・指示に従う",
      "AED装着→119→呼吸確認",
      "119のみ呼び他は待機",
    ],
    correctIndex: 1,
    explanationElementary:
      "安全を確認→声をかけて反応を見る→119とAEDを呼ぶ→反応がなければ胸骨圧迫→AEDが来たら使う、の順番。",
    explanationTrainer:
      "BLS基本順序: 安全確認→反応・呼吸確認→119/AED要請→必要時CPR(高品質胸骨圧迫中心)→AED到着で指示に従い装着。",
    explanationExam:
      "順序の取り違えに注意。",
    whyOtherChoicesAreWrong: [
      "順序が早い",
      "(正解)",
      "順序逆",
      "対応不足",
    ],
    trapPoint: "BLSの順序。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["BLS", "CPR", "AED"],
    tags: ["safety", "emergency"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-208",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "case_study",
    question:
      "クライアントが『運動前に30秒の静的ストレッチを各部位で実施したい』と希望。100mダッシュ的な瞬発系種目を直前に控える場合の最適なアドバイスはどれか。",
    choices: [
      "そのまま長時間の静的ストレッチを推奨",
      "静的は短時間に留め、動的ストレッチと特異的W-Upに比重を置き、瞬発出力を損ねない構成にする",
      "ストレッチを完全に省略させる",
      "ストレッチで筋を完全に弛緩させてから走らせる",
    ],
    correctIndex: 1,
    explanationElementary:
      "短距離など瞬発の前は、じっと伸ばすより動かして温める方が良い。",
    explanationTrainer:
      "瞬発系直前の長時間静的ストレッチはパワー一時低下と関連する報告がある。動的中心+特異的W-Upへ比重を置き、静的は短時間または別セッションへ。",
    explanationExam:
      "対象と目的での選択。",
    whyOtherChoicesAreWrong: [
      "パワー低下リスク",
      "(正解)",
      "省略は不適",
      "リスク増",
    ],
    trapPoint: "極端な省略/長時間どちらも不適。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["動的ストレッチ", "特異的W-Up"],
    tags: ["flexibility", "warmup"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-209",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question: "バリスティック(反動)ストレッチとPNFストレッチの違いとして最も適切なものはどれか。",
    choices: [
      "両者は同義である",
      "バリスティックは反動を使う伸長、PNFは収縮-弛緩を組み合わせた神経筋促通の手法",
      "PNFは反動で勢いをつけるのが本質",
      "バリスティックは静的の一種",
    ],
    correctIndex: 1,
    explanationElementary:
      "PNFは『力を入れて抜いてから伸ばす』、バリスティックは『反動でビョンビョン伸ばす』。別物。",
    explanationTrainer:
      "バリスティックは反動による短時間伸長で関節終末域への急な負荷を伴う。PNFは収縮(等尺/伴随的)→弛緩→伸長で神経学的抑制を利用する。",
    explanationExam:
      "両者の混同を狙う問題。",
    whyOtherChoicesAreWrong: [
      "別物",
      "(正解)",
      "PNFは反動ではない",
      "別概念",
    ],
    trapPoint: "似た用語の区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["バリスティック", "PNF"],
    tags: ["flexibility"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-210",
    chapterId: "c-16",
    lessonId: "l-13-3",
    type: "case_study",
    question:
      "クライアントが『3ヶ月で-10kg』を強く希望。健康・継続性を両立するSMART化として最も適切なのはどれか。",
    choices: [
      "希望通り-10kg/3ヶ月を絶対目標にする",
      "週0.5〜1%/体重の減量ペースに照らし、現実的なレンジで目標を再設定し、複数指標(体組成・写真・体感)を併用する",
      "減量は不要と説得する",
      "目標設定を放棄する",
    ],
    correctIndex: 1,
    explanationElementary:
      "急すぎる目標はリバウンドの元。穏やかなペースに調整して、複数の指標で見る。",
    explanationTrainer:
      "週0.5〜1%/体重の減量幅を基準に、本人の希望を尊重しつつ現実的な数値と期間に修正。Achievability/Relevanceを担保。",
    explanationExam:
      "極端な肯定/否定は不正解。",
    whyOtherChoicesAreWrong: [
      "リスク過大",
      "(正解)",
      "本人意向無視",
      "支援放棄",
    ],
    trapPoint: "SMARTのAchievable観点。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "減量ペース"],
    tags: ["goal", "communication"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-211",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "case_study",
    question:
      "肘屈曲の際、ダンベルを手のひらを上に向けて持つ場合と下に向けて持つ場合で、上腕二頭筋のモーメントアームが大きい(=力学的に有利)のはどちらか。",
    choices: [
      "手のひらを下に向けた状態(回内位)",
      "手のひらを上に向けた状態(回外位)で、二頭筋停止位置のレバーが長く有利になる",
      "両者で全く同じ",
      "前腕の向きは関係しない",
    ],
    correctIndex: 1,
    explanationElementary:
      "ダンベルカールは手のひらを上に向けた方が力こぶに効きやすい。",
    explanationTrainer:
      "上腕二頭筋は橈骨粗面に停止する。回外位では二頭筋停止位置と肘関節の幾何学的関係でモーメントアームが大きくなり、収縮効率が上がる。",
    explanationExam:
      "解剖と力学の組み合わせ問題。",
    whyOtherChoicesAreWrong: [
      "回内では不利",
      "(正解)",
      "差がある",
      "影響する",
    ],
    trapPoint: "回内/回外の影響。",
    relatedMuscles: ["上腕二頭筋"],
    relatedExercises: ["アームカール"],
    relatedTerms: ["モーメントアーム", "回外"],
    tags: ["biomechanics", "anatomy_advanced"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-212",
    chapterId: "c-18",
    lessonId: "l-11-5",
    type: "safety",
    question:
      "オーバーヘッドプレスを初心者女性に指導する際、スポッティングと環境設定として最も適切なのはどれか。",
    choices: [
      "スポッター不要・セーフティバー不要で開始",
      "セーフティバーを下げ位置に設定し、必要に応じてスポッターは肘・手首付近を軽くサポート可能なポジションを取る",
      "頭部を強く支える",
      "重量だけを最大まで増やす",
    ],
    correctIndex: 1,
    explanationElementary:
      "頭の上に重りを上げる種目は危ない。安全枠を低めに設定して、補助は肘や手首あたりで。",
    explanationTrainer:
      "オーバーヘッドプレスは挙上失敗時に頭頚部リスク。セーフティバー(失敗位置上)、スポッターは肘/手首付近サポート位置取りが現場的に安全側。頭部の直接サポートは外傷リスク。",
    explanationExam:
      "種目別ポジション。",
    whyOtherChoicesAreWrong: [
      "リスク過大",
      "(正解)",
      "外傷リスク",
      "安全無視",
    ],
    trapPoint: "種目特性で位置取りが変わる。",
    relatedMuscles: [],
    relatedExercises: ["ショルダープレス"],
    relatedTerms: ["スポッター", "セーフティバー"],
    tags: ["safety", "spotting"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-213",
    chapterId: "c-17",
    lessonId: "l-14-5",
    type: "case_study",
    question:
      "未成年(16歳)クライアントの保護者から、本人の同意なしに体重データの開示を求められた。最も適切な対応はどれか。",
    choices: [
      "全データを保護者に提供",
      "未成年の場合の同意・親権者の権限について事業所方針と法的要件を確認し、可能な範囲で本人の意向も尊重する",
      "完全拒否",
      "SNSに公開する",
    ],
    correctIndex: 1,
    explanationElementary:
      "未成年は親の権利もあるけれど、本人の気持ちも大切。会社のルールと法律に従う。",
    explanationTrainer:
      "未成年の個人情報は親権者・本人双方の権利が関わる。事業所SOPと法令に従い、本人と保護者の合意点を探る。年齢・成熟度・地域法制度に応じて運用。",
    explanationExam:
      "極端は不正解。",
    whyOtherChoicesAreWrong: [
      "原則違反",
      "(正解)",
      "対話放棄",
      "違反",
    ],
    trapPoint: "未成年特有の同意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["未成年", "同意"],
    tags: ["ethics", "privacy", "legal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-214",
    chapterId: "c-11",
    lessonId: "l-11-2",
    type: "case_study",
    question:
      "ヒップスラスト100kgで腰部に違和感を訴えるクライアント。中止判断と段階的復帰として最も適切なのはどれか。",
    choices: [
      "そのまま続行",
      "セッションは中止せず重量を増やす",
      "即時中止→評価→必要時は医療機関→腰部負担の少ないグルートブリッジ等から再導入し、フォーム再確認後に漸進復帰",
      "永久禁止と断言",
    ],
    correctIndex: 2,
    explanationElementary:
      "違和感が出たら一旦止める。軽い種目で形を整えてから少しずつ戻す。",
    explanationTrainer:
      "新規発症の違和感は中止が原則。評価後に低負荷のグルートブリッジ等で代償なく動作可能か確認し、フォーム整備のうえ漸進復帰。継続/禁止の極端は不適。",
    explanationExam:
      "中止→評価→再導入の流れ。",
    whyOtherChoicesAreWrong: [
      "リスク過大",
      "リスク過大",
      "(正解)",
      "短絡的",
    ],
    trapPoint: "段階的復帰の選択肢。",
    relatedMuscles: ["大臀筋"],
    relatedExercises: ["ヒップスラスト", "グルートブリッジ"],
    relatedTerms: ["段階的復帰"],
    tags: ["safety", "form_correction"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-215",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "case_study",
    question:
      "減量中の女性が『朝食はプロテイン1杯だけ』を希望。栄養観点で最も適切な助言はどれか。",
    choices: [
      "それで十分と全肯定",
      "プロテインは食品の延長であり総タンパク質確保には有用だが、ビタミン・ミネラル・食物繊維の不足リスクを伝え、他食品との組み合わせを提案する",
      "朝食を完全に抜くよう推奨",
      "1日10杯のプロテイン摂取を推奨",
    ],
    correctIndex: 1,
    explanationElementary:
      "プロテインは便利だけど、それだけでは栄養が足りない。野菜や果物も組み合わせる。",
    explanationTrainer:
      "プロテイン単独食はビタミン・ミネラル・食物繊維不足を招きうる。果物・全粒穀物・乳製品・野菜などとの組み合わせを提案。極端な提案は職域外に近い。",
    explanationExam:
      "極端な栄養助言は不正解。",
    whyOtherChoicesAreWrong: [
      "栄養不足",
      "(正解)",
      "推奨できない",
      "過剰",
    ],
    trapPoint: "便利さの落とし穴。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プロテイン", "栄養バランス"],
    tags: ["nutrition", "female_bodymake"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-216",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "case_study",
    question:
      "1セット20レップ・60秒程度の高強度インターバル(HIIT)で、主に動員されるエネルギー供給系として最も寄与が大きいのはどれか。",
    choices: [
      "ATP-PC系のみ",
      "解糖系の寄与が大きい(有酸素も並行)",
      "有酸素系のみ",
      "脂肪酸化系のみ",
    ],
    correctIndex: 1,
    explanationElementary:
      "1分くらいの高強度は『解糖系』が主役。ATP-PCは最初の数秒だけ。",
    explanationTrainer:
      "10秒〜2分の高強度区間は解糖系の寄与が大きく、有酸素系の寄与も並行して上昇する。完全な単一系動員は実際には起こらない。",
    explanationExam:
      "時間×強度マッピング。",
    whyOtherChoicesAreWrong: [
      "短すぎる時間で消耗",
      "(正解)",
      "高強度に適さない",
      "強度域不適",
    ],
    trapPoint: "排他的選択肢に飛びつかない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["解糖系", "HIIT"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-217",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "case_study",
    question:
      "心肺フィットネスのサブマックステストを実施中、目標心拍を超え強い息切れと顔面蒼白を訴えた。最も適切な対応はどれか。",
    choices: [
      "目標まで負荷を維持",
      "即時中止し、観察・回復、症状次第で医療機関",
      "他の項目に進む",
      "次回も同じ強度",
    ],
    correctIndex: 1,
    explanationElementary:
      "顔色が悪い・息が苦しいときはすぐ止める。",
    explanationTrainer:
      "テスト中の中止基準(顔面蒼白・強い呼吸困難・胸部症状・自覚的限界等)に該当。中止→観察→必要時受診を促す。",
    explanationExam:
      "中止が原則。",
    whyOtherChoicesAreWrong: [
      "危険",
      "(正解)",
      "リスク継続",
      "個別評価なし",
    ],
    trapPoint: "テスト継続より安全。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["サブマックステスト", "中止基準"],
    tags: ["safety", "assessment"],
    difficulty: 3,
    importance: "A",
  },
  {
    id: "q-mix-200",
    chapterId: "c-11",
    lessonId: "l-11-1",
    type: "case_study",
    question:
      "膝の前十字靱帯(ACL)再建術後のリハ完了直後のクライアントが、スクワット復帰を希望している。最も適切なトレーナー対応はどれか。",
    choices: [
      "通常重量でバックスクワットを直ちに開始",
      "理学療法士・主治医からの運動許可と禁忌指示を確認し、機能評価後に自重/部分範囲から段階的に再導入する",
      "ジャンピングスクワットで負荷を試す",
      "本人の希望どおりに最大努力テストを実施",
    ],
    correctIndex: 1,
    explanationElementary:
      "手術の後はお医者さんやリハの先生から『運動していいよ』をもらってから、軽い動きで少しずつ戻す。",
    explanationTrainer:
      "術後復帰は医療職のクリアランスと禁忌指示が前提。機能評価(片脚スクワット深さ、ROM、痛み)後、自重・部分範囲から漸進的に再導入し、ニーイン・代償をモニタする。",
    explanationExam:
      "職域逸脱選択肢を除外。",
    whyOtherChoicesAreWrong: [
      "リスク過大",
      "(正解)医療連携+段階導入",
      "ジャンプ系は時期尚早",
      "リスク過大",
    ],
    trapPoint: "個別性と医療連携。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["ACL", "メディカルクリアランス"],
    tags: ["safety", "case_study"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-201",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "クライアントAは『パワー(瞬発力)』目的、クライアントBは『筋肥大』目的。同一週内で同じ種目を扱う場合、最も妥当な処方の差はどれか。",
    choices: [
      "A=低重量×高回数+短休憩、B=高重量×低回数+長休憩",
      "A=高重量(80〜95%1RM)×低回数×長休憩、B=中重量(65〜80%1RM)×中回数×中休憩",
      "両者とも同じ重量・回数・休憩",
      "Aはセット数1のみ、Bはセット数10以上",
    ],
    correctIndex: 1,
    explanationElementary:
      "瞬発力は『重く・少なく・しっかり休む』、筋肥大は『中くらい・中くらい・適度に休む』。",
    explanationTrainer:
      "パワー/最大筋力寄り: 80〜95%1RM、3〜6レップ、休憩2〜5分。筋肥大: 65〜80%1RM、6〜12レップ、休憩30〜90秒。目的でレンジを切り分ける。",
    explanationExam:
      "目的×レップ×休憩のマッチング。",
    whyOtherChoicesAreWrong: [
      "順序逆",
      "(正解)",
      "個別性無視",
      "極端",
    ],
    trapPoint: "目的とパラメータの対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["1RM", "休憩"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-202",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "case_study",
    question:
      "ベンチプレスでバーが頭側に流れて『胸ではなく肩前面が痛む』とのフォーム問題。力線の観点での最も適切な修正キューはどれか。",
    choices: [
      "より強くバーを担いで頭側へ流す",
      "バーを下ろす位置を乳頭ライン付近に整え、肘の角度を体幹に対し45度前後にして力線を肩関節と一致させる",
      "肩を完全に外転90度まで開く",
      "ベンチプレスを完全に中止する",
    ],
    correctIndex: 1,
    explanationElementary:
      "バーは胸の真上に下ろす。肘を体から離しすぎると肩が痛くなる。",
    explanationTrainer:
      "バー軌道が肩関節から外れると肩関節モーメント増・前面圧迫増。乳頭ライン付近への下ろし+肘45度前後で肩関節への力線を整える。",
    explanationExam:
      "力線の応用。",
    whyOtherChoicesAreWrong: [
      "悪化",
      "(正解)",
      "怪我リスク",
      "短絡的",
    ],
    trapPoint: "極端な選択肢を避ける。",
    relatedMuscles: ["大胸筋", "三角筋前部"],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["力線", "肘角度"],
    tags: ["biomechanics", "form_correction"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-203",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "case_study",
    question:
      "20歳女性。BMI17.5・無月経・過剰運動・極端な低カロリー食を訴える。最も適切なトレーナー対応はどれか。",
    choices: [
      "通常メニューを継続",
      "減量を更に強化",
      "低エネルギー可用性・摂食障害・女性アスリート三主徴(RED-S)の可能性を伝え、医師・管理栄養士・必要時は心理職への紹介を準備する",
      "サプリメントを大量摂取させる",
    ],
    correctIndex: 2,
    explanationElementary:
      "食べる量が少なすぎて月経が止まっているのは危険なサイン。お医者さんと栄養士の力を借りる。",
    explanationTrainer:
      "RED-S(Relative Energy Deficiency in Sport)/女性アスリート三主徴(低エネルギー可用性・無月経・骨密度低下)が疑われる症例。職域を超えるため医療職へ早期紹介し、トレーナーは安全側の負荷管理にとどめる。",
    explanationExam:
      "職域と紹介ルート。",
    whyOtherChoicesAreWrong: [
      "リスク無視",
      "悪化",
      "(正解)医療連携",
      "危険",
    ],
    trapPoint: "RED-Sを見逃さない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RED-S", "女性アスリート三主徴", "リファラル"],
    tags: ["safety", "female_bodymake"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-204",
    chapterId: "c-9",
    lessonId: "l-9-2",
    type: "program_design",
    question:
      "60分のセッションを設計する。一般的なW-Up→特異的W-Up→本セット→クールダウンの時間配分として最も妥当なのはどれか。",
    choices: [
      "5/5/45/5分",
      "30/0/25/5分",
      "0/0/60/0分",
      "20/20/15/5分",
    ],
    correctIndex: 0,
    explanationElementary:
      "ウォームアップは合計10分くらい、本番が一番長く、最後にクールダウン少し、が標準。",
    explanationTrainer:
      "一般成人60分セッションでは概ね5〜10分のW-Up(一般+特異)、40〜50分の本セット、5分前後のクールダウンが現場的に一般的。極端配分は目的達成を損ねる。",
    explanationExam:
      "配分の常識。",
    whyOtherChoicesAreWrong: [
      "(正解)",
      "W-Up過多",
      "省略は不可",
      "配分不均衡",
    ],
    trapPoint: "極端な配分の選択肢に注意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["時間配分"],
    tags: ["warmup", "program_design"],
    difficulty: 3,
    importance: "B",
  },
  {
    id: "q-mix-205",
    chapterId: "c-17",
    lessonId: "l-14-4",
    type: "case_study",
    question:
      "新規クライアントが『書類は不要、その場で口頭でいい』と同意の書面化を拒否した場合、最も適切な対応はどれか。",
    choices: [
      "口頭同意のみでセッション開始",
      "書面化の意義(本人の権利明確化・お互いの記録)を説明し、それでも拒否される場合は事業所方針・法的要件に従って判断する",
      "強引に署名を求める",
      "サービス提供を直ちに断る",
    ],
    correctIndex: 1,
    explanationElementary:
      "同意は『書いて残す』のが安全。理由を伝えて、それでも難しければ会社の決まりに従う。",
    explanationTrainer:
      "書面化はクライアントの権利明確化・トレーナーの責任範囲記録の両面で有用。拒否には目的説明と方針照合で対応。事業所のSOPと法的要件が最終判断材料。",
    explanationExam:
      "両極端を避ける。",
    whyOtherChoicesAreWrong: [
      "リスク",
      "(正解)",
      "倫理違反",
      "対応未満",
    ],
    trapPoint: "目的説明と方針確認。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["インフォームドコンセント"],
    tags: ["legal", "ethics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-206",
    chapterId: "c-18",
    lessonId: "l-11-6",
    type: "exercise_analysis",
    question:
      "高重量スクワット時の呼吸法として、健常成人での一般的な指導として最も妥当なのはどれか。",
    choices: [
      "上昇局面で吸気、下降局面で呼気",
      "下降局面で吸気・腹圧維持、最も負荷が高い区間で必要に応じて短時間のValsalva、上昇局面の後半で呼気",
      "全局面で大きく呼気を出し続ける",
      "息を完全に止め続けて1セットを終える",
    ],
    correctIndex: 1,
    explanationElementary:
      "下ろしながら息を吸い、立ち上がるときに吐く。一番重いポイントだけ短く息を止めると体幹が安定する。",
    explanationTrainer:
      "ヘビーセットでは下降で吸気・腹圧維持、スティッキング前後の限定的Valsalva、上昇後半で呼気が一般的。完全な息止め継続や全局面呼気は不適切。",
    explanationExam:
      "対象者選択と局面別呼吸。",
    whyOtherChoicesAreWrong: [
      "順序逆",
      "(正解)",
      "腹圧損失",
      "リスク過大",
    ],
    trapPoint: "Valsalvaは限定使用。",
    relatedMuscles: [],
    relatedExercises: ["スクワット"],
    relatedTerms: ["Valsalva"],
    tags: ["biomechanics", "breathing"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-207",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "case_study",
    question:
      "55歳・降圧薬服用中・運動歴乏しいクライアントの有酸素処方として最も適切な目標強度の出発点はどれか。",
    choices: [
      "%HRR 85〜95%",
      "%HRR 40〜60%(主治医の指示・RPE併用)",
      "1RM測定で限界",
      "強度設定は不要",
    ],
    correctIndex: 1,
    explanationElementary:
      "薬を飲んでいる中高年の方は『中くらい』の強さから。心拍計とRPE両方で見る。",
    explanationTrainer:
      "中高年・服薬中の初心者は%HRR40〜60%程度の中強度を出発点に、RPE併用と医師の指示尊重。強度は再評価で漸進。",
    explanationExam:
      "高強度=不適切、評価省略=不適切。",
    whyOtherChoicesAreWrong: [
      "リスク過大",
      "(正解)",
      "リスク過大",
      "必要",
    ],
    trapPoint: "個別性と安全。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["%HRR", "RPE"],
    tags: ["physiology", "special_population"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-121",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "体重60kg・基礎代謝1300kcal・活動代謝(TEF含む)が概ね900kcalの女性が、週0.7%の穏当な減量を目指す場合に最も妥当な摂取目安はどれか。",
    choices: [
      "1日2200kcalを摂取する",
      "1日600kcalまで絞る",
      "1日1700〜1800kcal程度を出発点に置き、推移を見て微調整する",
      "PFCを完全無視して総量だけ管理する",
    ],
    correctIndex: 2,
    explanationElementary:
      "1日に使う量(=1300+900=2200kcal)から、少しだけ減らした1700〜1800kcalくらいを目安に始める。",
    explanationTrainer:
      "TDEEは約2200kcal。週0.7%(60kgの場合420g)の減量はおよそ-500kcal/日に相当。1700kcal前後を出発点に体重・体組成・体感で微調整する。極端な切り詰めはNG。",
    explanationExam:
      "TDEE計算と適切な負のエネルギーバランス幅(-200〜-500kcal/日)を結びつける問題。極端な値は不正解側。",
    whyOtherChoicesAreWrong: [
      "増量側になり減量目的と不整合",
      "極端な低カロリーで除脂肪体重を失う",
      "(正解)TDEEからの妥当な減量幅",
      "PFC無視は除脂肪体重保持を損ねる",
    ],
    trapPoint: "極端な数字を避け、TDEEから逆算する習慣を。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["TDEE", "減量ペース"],
    tags: ["nutrition", "calculation"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-122",
    chapterId: "c-4",
    lessonId: "l-4-1",
    type: "anatomy",
    question:
      "二関節筋(multi-joint muscle)の例として最も適切な組み合わせはどれか。",
    choices: [
      "大腿直筋・腓腹筋・上腕二頭筋",
      "中間広筋・ヒラメ筋・上腕筋",
      "大臀筋・棘上筋・前鋸筋",
      "腹横筋・多裂筋・小円筋",
    ],
    correctIndex: 0,
    explanationElementary:
      "2つの関節をまたいで動かす筋肉のチーム。大腿直筋・腓腹筋・上腕二頭筋がよく出る代表例。",
    explanationTrainer:
      "大腿直筋は股関節屈曲+膝伸展、腓腹筋は膝屈曲+足底屈、上腕二頭筋は肩屈曲(補助)+肘屈曲。いずれも2関節をまたいで作用する代表的な二関節筋。",
    explanationExam:
      "二関節筋は試験頻出。単関節筋(中間広筋・ヒラメ筋・上腕筋など)との対比で覚える。",
    whyOtherChoicesAreWrong: [
      "(正解)二関節筋の代表例",
      "いずれも単関節筋",
      "単関節寄りで例として不適",
      "深層筋で二関節筋ではない",
    ],
    trapPoint: "単関節筋と二関節筋を取り違えない。",
    relatedMuscles: ["大腿直筋", "腓腹筋", "上腕二頭筋"],
    relatedExercises: [],
    relatedTerms: ["二関節筋", "単関節筋"],
    tags: ["anatomy_advanced"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-123",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "ピリオダイゼーション(計画的負荷変動)の利点として最も適切でないものはどれか。",
    choices: [
      "停滞期の打破を狙える",
      "回復・適応のリズムを設計に組み込める",
      "目的の優先順位に応じてフェーズを切り替えられる",
      "毎セッションをランダム化することで偶発的な伸びだけに依存する",
    ],
    correctIndex: 3,
    explanationElementary:
      "ピリオダイゼーションは『計画的に』波を作るやり方。完全ランダムでは『計画』にならない。",
    explanationTrainer:
      "ピリオダイゼーションは負荷量・強度・種目の意図的な周期変動を通じ、停滞回避・回復管理・目的別フェーズ移行を実現する。完全ランダム化は原則性を欠く。",
    explanationExam:
      "『最も適切でないもの』を選ぶ問題。負の論理に注意。",
    whyOtherChoicesAreWrong: [
      "停滞打破はメリット",
      "回復リズムはメリット",
      "フェーズ切り替えはメリット",
      "(正解)ランダム化はピリオダイゼーションの考え方ではない",
    ],
    trapPoint: "『最も適切でないもの』の指示を見落とさない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ピリオダイゼーション", "回復"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-703",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "肘関節の屈曲において、前腕の回外位・回内位・中間位で最も上腕二頭筋の貢献が大きい肢位はどれか。",
    choices: ["回外位", "回内位", "中間位", "肢位による差はない"],
    correctIndex: 0,
    explanationElementary:
      "上腕二頭筋は『手のひらが上のとき』に最も力を出しやすい。手を返して(回内)曲げると別の筋(上腕筋・腕橈骨筋)が主役になる。",
    explanationTrainer:
      "上腕二頭筋は橈骨粗面に停止し、回外動作も持つ。回外位で長軸方向に最大効率で働ける。回内位ではモーメントアームが減少し、上腕筋・腕橈骨筋の貢献比が上がる。",
    explanationExam:
      "バイオメカ頻出。肢位×主働筋の組み合わせを正確に。回外=バーベルカール、回内=リバースカール、中間=ハンマーカール。",
    whyOtherChoicesAreWrong: [
      "(正解)回外位で上腕二頭筋が最大貢献",
      "回内位では腕橈骨筋が主役",
      "中間位ではハンマーカール=上腕筋・腕橈骨筋寄り",
      "肢位で明確に差がある",
    ],
    trapPoint: "『屈曲はすべて上腕二頭筋』と短絡しない。",
    relatedMuscles: ["上腕二頭筋", "上腕筋", "腕橈骨筋"],
    relatedExercises: ["バーベルカール", "ハンマーカール", "リバースカール"],
    relatedTerms: ["回外", "回内"],
    tags: ["biomechanics", "anatomy_advanced"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-704",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "PNFストレッチ(CR法: 収縮-弛緩)を実施する際の生理学的根拠として最も妥当なものはどれか。",
    choices: [
      "ゴルジ腱器官(Ib抑制)を介した自原抑制で筋緊張を低下させる",
      "筋紡錘(Ia興奮)を強く刺激して短縮反射を起こす",
      "α運動ニューロンを直接興奮させて筋出力を上げる",
      "毛細血管を圧迫して虚血状態を作る",
    ],
    correctIndex: 0,
    explanationElementary:
      "ぐっと力を入れた直後の筋肉は『力抜いていいよ』のスイッチが入る。これを利用すると伸びやすい。",
    explanationTrainer:
      "等尺収縮後、ゴルジ腱器官(Ib求心)が興奮しIb抑制(自原抑制)が働く。これにより同名筋のα運動ニューロン活動が抑制され、後続のストレッチで筋緊張が低下しROMが広がる。",
    explanationExam:
      "PNFのCR法・CRAC法・HR法の機序問題は頻出。Ib抑制=自原抑制、Ia相反抑制=拮抗筋抑制を区別。",
    whyOtherChoicesAreWrong: [
      "(正解)Ib抑制を利用",
      "Ia興奮は伸張反射(逆効果)",
      "α運動ニューロン興奮は収縮を起こす",
      "虚血はPNFの根拠ではない",
    ],
    trapPoint: "『筋紡錘=ストレッチで使う』と覚えると短縮反射方向と混同する。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["PNF", "ゴルジ腱器官", "Ib抑制", "自原抑制"],
    tags: ["flexibility", "physiology_advanced"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-705",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "クライアントが「3ヶ月で痩せて綺麗になりたい」とだけ述べた場合、SMART原則に従って最初にすべき対応は何か。",
    choices: [
      "目標を数値化・期限化・観察可能化するための具体化質問を行う",
      "ただちに減量プログラムを開始する",
      "他のクライアントの成功例を共有して動機付けする",
      "体組成測定だけ予約して目標は後回しにする",
    ],
    correctIndex: 0,
    explanationElementary:
      "『痩せたい』は願い。願いを『何を・いつまでに・どれくらい』にすると目標になる。",
    explanationTrainer:
      "SMART(Specific/Measurable/Achievable/Relevant/Time-bound)に照らすと『痩せて綺麗に』は具体性・測定可能性を欠く。動機・自己像・許容ペースを聞き、体脂肪率や生活影響など測定可能指標へ翻訳する作業が先行する。",
    explanationExam:
      "面談初期=傾聴と具体化が優先。プログラム着手・他者比較・測定単独はSMARTの最初の一手ではない。",
    whyOtherChoicesAreWrong: [
      "(正解)具体化質問で目標翻訳が先",
      "プログラム先行はSMART不在のまま走る",
      "他者比較は内発化を妨げ自己否定リスク",
      "測定だけでは目標翻訳ができていない",
    ],
    trapPoint: "『すぐ動く=プロ』ではない。情報なしのプログラム化は再修正コストが高い。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "目標設定"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-706",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "クライアントから「処方薬を飲んでいるが副作用が辛い、減らしていいか」と相談された。CPTとして最も適切な対応はどれか。",
    choices: [
      "処方医・薬剤師への相談を促し、CPTは服薬指示に介入しないと明示する",
      "副作用の少ない別の薬を提案する",
      "サプリメントで代替するよう勧める",
      "勝手に減薬して経過を見ようと提案する",
    ],
    correctIndex: 0,
    explanationElementary:
      "薬の量を変えるのはお医者さんと薬剤師さんの仕事。トレーナーは関わらないのが正しい。",
    explanationTrainer:
      "服薬量・服薬種類・代替薬の判断はCPTのスコープ外。範囲を超える助言は法的責任・健康被害リスクを生む。適切な専門職への紹介と、運動側で配慮可能な点(運動時間帯・水分・血圧変動)に役割を絞る。",
    explanationExam:
      "スコープ・オブ・プラクティス頻出。診断・処方・治療・服薬調整は禁止。",
    whyOtherChoicesAreWrong: [
      "(正解)処方医・薬剤師へ",
      "別薬提案は処方介入で禁止",
      "サプリ代替提案は安全性・相互作用で危険",
      "減薬助言は健康被害リスクで禁止",
    ],
    trapPoint: "『良かれと思って』が法的・健康リスクを生む典型。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スコープ", "服薬"],
    tags: ["legal_ethics", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-707",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "バックスクワット(高重量・ハイバー)を1人補助でスポットする際、補助者の最適な立ち位置と手の使い方はどれか。",
    choices: [
      "クライアントの真後ろに密接し、胸郭・脇下に両前腕を通せる構えで構える",
      "クライアントの正面に立ち、両手でバーを掴める位置に構える",
      "クライアントの真横に立ち、片手でバーを直接握って構える",
      "離れた位置から声かけだけで補助する",
    ],
    correctIndex: 0,
    explanationElementary:
      "重いスクワットで潰れそうになったら、後ろから『抱きしめる』ようにして体ごと立たせるのが安全。バーを直接持つのは間に合わない。",
    explanationTrainer:
      "高重量バックスクワットの1人補助は真後ろ密接で、胸郭・脇下に前腕を通せる構え。クライアントの重心移動と同期して立位回復を助ける。バーを直接持つ補助は反応遅延と挟み込みリスクが高い。安全帯(セーフティバー)併用が前提。",
    explanationExam:
      "種目別スポッティング頻出。スクワット=真後ろ・胸郭抱え、ベンチ=バー両端、ダンベルプレス=手首付近。",
    whyOtherChoicesAreWrong: [
      "(正解)真後ろ・胸郭サポート",
      "正面はクライアントが倒れ込んできて危険",
      "真横・片手では支えきれない",
      "声かけのみは物理補助になっていない",
    ],
    trapPoint: "そもそも1人補助で対応できない重量はラック・セーフティバー必須。",
    relatedMuscles: [],
    relatedExercises: ["バックスクワット"],
    relatedTerms: ["スポッティング", "セーフティバー"],
    tags: ["spotting", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-708",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "デッドリフトのスティッキングポイント(膝下〜膝上)で挙上が止まる原因として、最も可能性が高い動作上の欠陥はどれか。",
    choices: [
      "膝が早く伸びてヒップが残り、レバレッジ的に腰背部負荷が増大する",
      "バーが体から離れずに脛に近いまま挙上する",
      "ロックアウト時に肩甲骨を後ろに引きすぎる",
      "セットアップでバーが母趾球の真上にある",
    ],
    correctIndex: 0,
    explanationElementary:
      "デッドリフトで膝だけ先に伸びるとお尻が後ろに残って、腰だけで持ち上げる形になる。重さに耐えられず止まる。",
    explanationTrainer:
      "膝伸展先行→ヒップ残存=モーメントアームが腰部優位になりレバー比が悪化。膝下から膝上の引き切りで停止する典型。バーパスを体に沿わせ、膝伸展とヒップ伸展を同期させる修正が必要。",
    explanationExam:
      "デッドリフトのスティッキングポイント分析。腰背部過負荷=膝伸展先行が頻出原因。",
    whyOtherChoicesAreWrong: [
      "(正解)膝伸展先行・ヒップ残存",
      "脛に近いのは正しいバーパス",
      "肩甲骨後退過剰は別の問題(怪我リスク)で停止原因ではない",
      "母趾球真上は正しいセットアップ",
    ],
    trapPoint: "『腰が痛い=腰の筋力不足』ではなく、フォームのレバー比が原因のことが多い。",
    relatedMuscles: ["大殿筋", "ハムストリングス", "脊柱起立筋"],
    relatedExercises: ["デッドリフト"],
    relatedTerms: ["スティッキングポイント", "モーメントアーム"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-709",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "高強度トレーニング直前の静的ストレッチ(30秒以上の長時間保持)が最大筋力・パワー発揮に与える影響として最もエビデンスに沿うものはどれか。",
    choices: [
      "一時的に最大筋力・パワーが低下する可能性があるため、ウォームアップ主役には推奨されない",
      "必ず最大筋力・パワーが向上する",
      "影響は全くなく、いつ実施しても問題ない",
      "心拍数が上昇するためウォームアップに最適である",
    ],
    correctIndex: 0,
    explanationElementary:
      "強いトレーニングの直前に長くじっと伸ばすと、筋肉が『今は休む時間』と勘違いして力が出にくくなることがある。",
    explanationTrainer:
      "長時間静的ストレッチは直後の最大筋力・パワー発揮の一過性低下と関連するメタ解析がある。高強度直前は動的ストレッチ(ダイナミック)を主役にし、静的ストレッチはセッション後または可動域改善目的の別時間帯に配置する。",
    explanationExam:
      "ウォームアップ設計頻出。動的=パフォーマンス向け、静的=リカバリー/柔軟性向け。",
    whyOtherChoicesAreWrong: [
      "(正解)パワー低下の可能性",
      "必ず向上は誤り",
      "影響なしは現エビデンスと相反",
      "心拍上昇=ウォームアップとして十分ではない",
    ],
    trapPoint: "『ストレッチ=絶対善』ではない。タイミング・目的で使い分け。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["静的ストレッチ", "動的ストレッチ", "ウォームアップ"],
    tags: ["flexibility", "warmup"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-710",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "「フルマラソンを6ヶ月後に完走したい」というクライアントに、SMART原則に基づく目標翻訳として最も適切なものはどれか。",
    choices: [
      "『6ヶ月後の◯月◯日◯◯マラソン(42.195km)を制限時間内に完走する』と日付・距離・制約を明示する",
      "『たくさん走れるようになる』",
      "『毎日走る習慣をつける』",
      "『プロランナーになる』",
    ],
    correctIndex: 0,
    explanationElementary:
      "目標は『いつ・どこで・何を・どこまで』を全部入れると本物の目標になる。",
    explanationTrainer:
      "Specific(完走)/Measurable(42.195km・制限時間)/Achievable(段階訓練で到達可)/Relevant(クライアント希望)/Time-bound(◯月◯日)の全条件を満たす定式化。他選択肢は要素欠落または非現実。",
    explanationExam:
      "SMART翻訳の良例/悪例の対比は頻出。『毎日走る』は手段、『プロに』は非現実。",
    whyOtherChoicesAreWrong: [
      "(正解)5要素を全て含む",
      "数値・期限を欠く",
      "手段であり目標ではない",
      "Achievableに反する",
    ],
    trapPoint: "『手段』と『目標』を区別する。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "目標設定"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-711",
    chapterId: "c-17",
    lessonId: "l-17-2",
    type: "safety",
    question:
      "セッション中にクライアントが胸の中央に締め付けるような痛みを訴え、左腕にも放散している。意識・呼吸はある。CPTとして第一に取るべき行動はどれか。",
    choices: [
      "運動を直ちに中止させ、座位/半座位で安静にし、症状継続なら救急要請(緊急時行動計画に従う)",
      "ストレッチで痛みを和らげようとする",
      "水を飲ませて様子を見る",
      "意識・呼吸があっても直ちに胸骨圧迫を開始する",
    ],
    correctIndex: 0,
    explanationElementary:
      "胸の真ん中が締め付けられて左腕にひびくのは『心臓のSOS』かも。すぐ止めて、楽な姿勢、必要なら119。",
    explanationTrainer:
      "胸部絞扼感+左上肢放散痛は急性冠症候群を疑う典型症状。即時運動中止・楽な姿勢・症状継続/増悪なら緊急要請が施設の緊急時行動計画(EAP)の第一段階。意識消失・呼吸停止が確認できた段階で初めてCPR/AED適応。",
    explanationExam:
      "緊急対応頻出。『意識/呼吸あり=まずCPR』は誤り。順序は中止→評価→通報→必要時CPR/AED。",
    whyOtherChoicesAreWrong: [
      "(正解)中止・安静・緊急要請",
      "ストレッチは適応外",
      "水で様子見は重症化リスク",
      "意識ある段階でのCPR開始は誤り",
    ],
    trapPoint: "『救命=即CPR』ではなく順序がある。意識・呼吸の評価が先。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["EAP", "急性冠症候群"],
    tags: ["emergency", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-712",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "ダンベルベンチプレス(高重量)を1人で補助する場合、最も推奨される手の位置はどれか。",
    choices: [
      "クライアントの手首/前腕付近に手を添え、軌道補助できる位置で構える",
      "ダンベルのウェイト部分を両手で支える",
      "クライアントの肘の真下を支える",
      "胸の上に手を置いて軌道を固定する",
    ],
    correctIndex: 0,
    explanationElementary:
      "ダンベルが落ちそうなときは、ダンベルを直接持つより、相手の手首を支えるほうが安全に止められる。",
    explanationTrainer:
      "ダンベルベンチの補助は手首/前腕付近を添える形が標準。ウェイト部分を直接握ると挟まれリスク。肘真下は支点が遠く力学的に支えきれない。胸の上は気道圧迫・心理的圧迫・救助動作不能。",
    explanationExam:
      "種目別スポッティング頻出。ダンベル=手首付近・バーベルベンチ=バー両端外側。",
    whyOtherChoicesAreWrong: [
      "(正解)手首/前腕に添える",
      "ウェイト直接は挟まれリスク",
      "肘真下は支点遠く効かない",
      "胸の上は気道圧迫・救助動作不能",
    ],
    trapPoint: "見た目『直接持つ=安全』ではない。物理的に止められる位置が答え。",
    relatedMuscles: [],
    relatedExercises: ["ダンベルベンチプレス"],
    relatedTerms: ["スポッティング"],
    tags: ["spotting", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-713",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "肩関節屈曲90°位でのフロントレイズにおいて、三角筋前部の張力-長さ関係的に最も収縮が困難になる局面はどれか。",
    choices: [
      "屈曲終末域(さらに上げる局面)で短縮位となり張力低下する",
      "開始位(腕が下)で短縮位となり張力低下する",
      "中間域で最も張力が低下する",
      "張力-長さ関係は肩関節には適用されない",
    ],
    correctIndex: 0,
    explanationElementary:
      "筋肉は『縮みすぎ』も『伸びすぎ』も力を出しにくい。腕を上げきると三角筋は縮みきって力が出にくくなる。",
    explanationTrainer:
      "張力-長さ関係(Frank-Starling曲線様)では中間長で最大張力。屈曲終末域では三角筋前部が短縮位に近づき発揮張力が低下、可動最終域での失速や肩甲上腕リズム破綻の原因となる。",
    explanationExam:
      "バイオメカ理論頻出。短縮位・伸長位両端で張力低下、中間長で最大。",
    whyOtherChoicesAreWrong: [
      "(正解)終末域で短縮位",
      "開始位は伸長位寄りで張力は比較的高い",
      "中間域は最大張力域",
      "全骨格筋に共通する原則",
    ],
    trapPoint: "『可動域を最大に=常に正解』ではない。張力低下域の負荷管理が重要。",
    relatedMuscles: ["三角筋前部"],
    relatedExercises: ["フロントレイズ"],
    relatedTerms: ["張力-長さ関係", "短縮位"],
    tags: ["biomechanics", "anatomy_advanced"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-714",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "可動域制限がある肩関節に対し、長期的なROM改善を目的としたストレッチの最適頻度・保持時間として最も妥当なものはどれか。",
    choices: [
      "週5-7日・1部位30-60秒×複数回(累積2-4分)を数週間継続する",
      "週1日・10秒×1回で十分",
      "毎日10時間以上保持する",
      "改善するまで毎日2時間以上保持する",
    ],
    correctIndex: 0,
    explanationElementary:
      "体を柔らかくしたいなら『短く・毎日・長期間』。1回がんばりすぎても続かない。",
    explanationTrainer:
      "ACSM/NSCAガイドライン的にROM改善には週5-7日、1部位あたり累積60秒以上(典型30-60秒×複数回)、4-8週以上の継続で有意な改善が報告される。過剰時間は組織損傷リスクを上げる。",
    explanationExam:
      "柔軟性プログラミング頻出。頻度・時間・期間の3要素を覚える。",
    whyOtherChoicesAreWrong: [
      "(正解)週5-7日・累積数分・継続",
      "週1・10秒は刺激不足",
      "10時間保持は組織損傷リスク",
      "2時間保持も過剰",
    ],
    trapPoint: "『長く保持=効果大』ではない。継続頻度が要。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["静的ストレッチ", "ROM"],
    tags: ["flexibility", "program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-715",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "client_response",
    question:
      "クライアントが慢性腰痛の改善目的で来訪したが、医師の診断や運動許可は得ていない。CPTとして最も適切な初期対応はどれか。",
    choices: [
      "医療機関での評価・運動許可の取得を促し、許可後の運動プログラム提供範囲を説明する",
      "症状を聞き取り、自己判断で腰部強化プログラムを直ちに開始する",
      "腰の痛みは気のせいだと伝え、通常メニューで開始する",
      "鎮痛剤の使用を勧める",
    ],
    correctIndex: 0,
    explanationElementary:
      "腰の痛みの原因はトレーナーには分からない。お医者さんに先に診てもらってからが正しい順番。",
    explanationTrainer:
      "慢性疼痛の鑑別はCPTのスコープ外。医療評価未取得状態でのプログラム提供は安全管理・法的責任の両面でリスク。医療連携を経た上で、許可された範囲のコンディショニング・基礎体力向上に役割を限定する。",
    explanationExam:
      "スコープ・オブ・プラクティス頻出。疼痛=医療連携が原則。",
    whyOtherChoicesAreWrong: [
      "(正解)医療評価の促し",
      "未評価でプログラム化はスコープ外",
      "症状否定は信頼関係破壊+健康被害リスク",
      "服薬助言はスコープ外",
    ],
    trapPoint: "『運動で治してあげたい』気持ちが越境を生む。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スコープ", "メディカルクリアランス"],
    tags: ["legal_ethics", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-716",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "ベンチプレスのスポット時、補助者が用いる最適なグリップとして最も推奨されるものはどれか。",
    choices: [
      "オルタネイトグリップ(片手順手・片手逆手)で、バーが滑落しない安定性を確保する",
      "両手ともサムレスグリップ(親指外し)で素早く外せるようにする",
      "片手だけでバー中央を握る",
      "クライアントの胸の上に両手を置く",
    ],
    correctIndex: 0,
    explanationElementary:
      "ベンチプレスの補助は『すべりにくいつかみ方』が大事。オルタネイトは抜けにくくて安全。",
    explanationTrainer:
      "ベンチプレスの補助グリップは標準オルタネイト(混合)推奨。サムレスは滑落・落下リスク、片手のみは支えきれない、胸の上は気道圧迫で禁忌。バーの両端外側を握れる位置にも注意。",
    explanationExam:
      "種目別スポッティング頻出。ベンチ=オルタネイト+バー両端外側。",
    whyOtherChoicesAreWrong: [
      "(正解)オルタネイト",
      "サムレスは滑落リスク",
      "片手は支えきれない",
      "胸の上は気道圧迫で禁忌",
    ],
    trapPoint: "自分のリフトのサムレス習慣を補助でも使わない。補助はオルタネイト固定。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["オルタネイトグリップ", "スポッティング"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-717",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "オーバーヘッドプレス(立位バーベル)で『腰が反って痛い』と訴えるクライアント。バイオメカニクス的に最も改善優先度が高い修正はどれか。",
    choices: [
      "腹腔内圧と臀部の同時収縮で骨盤前傾を抑え、肩関節屈曲ROM不足を膝/股屈曲で補わない",
      "重量をさらに増やしてフォームを安定させる",
      "完全にロックアウトせずに止める",
      "バーをできるだけ前方へ押し出す",
    ],
    correctIndex: 0,
    explanationElementary:
      "頭の上に重いものを持ち上げると、肩が硬い人はその分を腰でそらせて補ってしまう。お腹とお尻に力を入れて腰を守るのが先。",
    explanationTrainer:
      "肩関節屈曲ROM不足を腰椎過伸展で代償するパターン。腹腔内圧↑+臀筋同時収縮で骨盤前傾抑制、肩関節モビリティ改善まで重量と挙上高を制限する。バー前方押し出しは肩関節モーメント増加でさらに腰部代償を促す。",
    explanationExam:
      "オーバーヘッドプレスの代償動作頻出。腰椎過伸展=肩ROM不足の代償。",
    whyOtherChoicesAreWrong: [
      "(正解)IAP+臀筋同時収縮",
      "増量は代償を悪化",
      "ロックアウト省略は別の問題、根本解決でない",
      "前方押し出しは代償増悪",
    ],
    trapPoint: "『腰が痛い=腰の筋トレ』ではなく、原因は肩ROMと体幹固定。",
    relatedMuscles: ["三角筋", "腹横筋", "大殿筋"],
    relatedExercises: ["オーバーヘッドプレス"],
    relatedTerms: ["IAP", "代償動作"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-718",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "ダイナミックストレッチとバリスティックストレッチの違いとして最も正しいものはどれか。",
    choices: [
      "ダイナミックは制御された反復で可動域内、バリスティックは反動を用いて可動域外まで伸ばす傾向がある",
      "両者は完全に同じ意味である",
      "ダイナミックは静止保持を含み、バリスティックは含まない",
      "バリスティックは初心者に最も推奨される",
    ],
    correctIndex: 0,
    explanationElementary:
      "『コントロールしながら動かす』のがダイナミック、『はずみで伸ばす』のがバリスティック。後者は怪我しやすい。",
    explanationTrainer:
      "ダイナミックは制御された反復運動でROM内を動かす。バリスティックは反動・勢いを用いて可動域端を超えて伸ばす傾向があり、伸張反射誘発・組織損傷リスクが高い。初心者・一般クライアントには非推奨。",
    explanationExam:
      "ストレッチ分類頻出。動的=ウォームアップ向け、バリスティック=特定スポーツ専門選手にのみ管理下で。",
    whyOtherChoicesAreWrong: [
      "(正解)制御反復 vs 反動",
      "同じではない",
      "ダイナミックは静止保持を含まない",
      "バリスティックは初心者非推奨",
    ],
    trapPoint: "ダイナミック≠バリスティック。用語混同に注意。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ダイナミックストレッチ", "バリスティックストレッチ"],
    tags: ["flexibility"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-719",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "SMART原則で目標を設定する際、Relevant(関連性)の評価で最も重要な観点はどれか。",
    choices: [
      "クライアント本人の価値観・ライフスタイル・優先事項に整合しているか",
      "他のクライアントの平均的な目標と一致しているか",
      "トレーナー自身の達成経験と一致しているか",
      "業界トレンドや流行と一致しているか",
    ],
    correctIndex: 0,
    explanationElementary:
      "目標は『その人にとって意味があるか』が大事。流行や他人の目標を借りても続かない。",
    explanationTrainer:
      "Relevantはクライアント本人の動機・価値観・ライフコンテキストへの整合性。他者比較・トレーナー転写・流行追従は内発的動機を毀損し継続率を下げる。意味ある目標は行動継続・自己効力感の核心。",
    explanationExam:
      "SMART各要素の解釈問題は頻出。R=クライアント本人にとって意味があるか。",
    whyOtherChoicesAreWrong: [
      "(正解)本人の価値観に整合",
      "他者平均はR要素ではない",
      "トレーナー経験投影は越境",
      "流行追従は内発化を妨げる",
    ],
    trapPoint: "『正しい目標』をトレーナーが決めない。本人の言葉から引き出す。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "Relevant", "内発的動機"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-720",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "client_response",
    question:
      "妊娠中のクライアントから「お腹が大きくなる前に少しでも動きたい」と相談された。CPTとして最も適切な対応はどれか。",
    choices: [
      "産科医の運動許可・禁忌の有無を確認し、許可された範囲で妊娠期の運動ガイドラインに沿って提供する",
      "妊娠中は危険なので一切運動させない",
      "通常のクライアントと全く同じ強度・種目で提供する",
      "産科医に確認せず自己判断で軽い運動を提供する",
    ],
    correctIndex: 0,
    explanationElementary:
      "妊娠中の運動は『お医者さんOK』が前提。OKもらえれば動かないより動いたほうがいいことも多い。",
    explanationTrainer:
      "妊娠期の運動は産科医評価・許可を前提に、ACOG/ACSM等のガイドラインで中等度有酸素+軽負荷レジスタンスが推奨されることが多い。仰臥位制限・コアエクササイズ調整・転倒リスク種目除外などの妊娠期特有の配慮が必要。",
    explanationExam:
      "特殊集団・妊娠期の運動頻出。医療連携前提+ガイドライン参照が原則。",
    whyOtherChoicesAreWrong: [
      "(正解)医療許可+ガイドライン",
      "全面禁止は現エビデンスと相反",
      "通常と同じは妊娠期配慮不足",
      "自己判断は越境+健康リスク",
    ],
    trapPoint: "『妊娠=安静』も『妊娠でも普通でOK』も両極端で誤り。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["特殊集団", "妊娠期運動"],
    tags: ["legal_ethics", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-721",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "オーバーヘッドプレス(立位バーベル)を1人補助する際、補助者の構えとして最も適切なものはどれか。",
    choices: [
      "クライアントの真後ろ・台または踏み台に乗り、肘を下から支えられる位置で構える",
      "クライアントの真横に立ち、片手でバーを掴む",
      "正面に立ってバーを引き上げる構えを取る",
      "そもそもオーバーヘッドプレスは1人補助で行うべきではないため、ラック内パワーケージで自力可能重量に制限する",
    ],
    correctIndex: 3,
    explanationElementary:
      "頭の上に重りを上げる種目で『落ちそう』になったとき、後ろからでも横からでも本当には止められない。だから危ないなら『そもそも補助に頼らない重量』にする。",
    explanationTrainer:
      "立位オーバーヘッドプレスは挙上失敗時の頭部・頸部・脊椎リスクが極めて高く、1人補助で安全に止める手法は確立していない。NSCA安全管理原則ではセーフティバー付きラック・パワーケージ内・自力で再降下可能な重量設定が原則。",
    explanationExam:
      "種目別スポッティングの限界。立位OHPは1人補助に向かない種目として頻出。",
    whyOtherChoicesAreWrong: [
      "真後ろ・台でも肘下支持は物理的に追いつかない",
      "真横・片手は支えきれない",
      "正面・引き上げは挟まれリスク",
      "(正解)補助に頼らない重量設計が原則",
    ],
    trapPoint: "『補助で何とかなる』前提自体を疑う問題。負荷設計が安全管理の本質。",
    relatedMuscles: [],
    relatedExercises: ["オーバーヘッドプレス"],
    relatedTerms: ["スポッティング", "セーフティバー", "パワーケージ"],
    tags: ["spotting", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-722",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "ラットプルダウン(ワイドグリップ・順手)で広背筋への刺激を最大化し、上腕二頭筋への代償を最小化する技術的ポイントとして最も適切なものはどれか。",
    choices: [
      "肩甲骨下制・後傾を先行させ、肘を体側方向へ引き下ろす意識で行う",
      "肘を曲げる動作を先行させ、最後に肩甲骨を寄せる",
      "前腕の握力を最大化してバーを強く握る",
      "上半身を大きく後傾させて反動を使う",
    ],
    correctIndex: 0,
    explanationElementary:
      "背中に効かせるなら『肩甲骨を下げて引く』のが先。腕を曲げる意識が先だと腕に効いてしまう。",
    explanationTrainer:
      "ラットプルダウンの広背筋優位刺激は肩甲骨下制・下方回旋・後傾を先行させ、肘を体側へ引き下ろす運動連鎖が要。肘屈曲先行は上腕二頭筋優位の代償。過剰な後傾はローイング動作化する。",
    explanationExam:
      "種目分析頻出。背中種目=肩甲骨先行、腕種目=肘先行で区別。",
    whyOtherChoicesAreWrong: [
      "(正解)肩甲骨下制先行",
      "肘屈曲先行は上腕二頭代償",
      "握力最大化は前腕優位刺激",
      "大きな後傾はローイング化",
    ],
    trapPoint: "『腕が疲れる=効いた』ではない。狙った筋に効いているかで判定。",
    relatedMuscles: ["広背筋", "僧帽筋下部", "上腕二頭筋"],
    relatedExercises: ["ラットプルダウン"],
    relatedTerms: ["肩甲骨下制", "代償動作"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-723",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "スクワットにおいて股関節伸展モーメントアームが最大となる関節角度に最も近いのはどれか。",
    choices: [
      "股関節屈曲90°前後(パラレル付近)で最大化する",
      "立位完全伸展位(0°)で最大化する",
      "完全しゃがみ込み(深いボトム)で最大化する",
      "膝関節角度のみに依存し、股関節角度には依存しない",
    ],
    correctIndex: 0,
    explanationElementary:
      "重いものを持つときの『テコの長さ』は、体が90°くらいに曲がっているところで一番長くなる。だから一番きつい。",
    explanationTrainer:
      "股関節伸展モーメントアームは股関節屈曲≒90°(パラレル付近)で水平距離が最大化し、伸展トルク要求がピーク。ここがスティッキングポイントになりやすく、臀筋・ハムストリングス・脊柱起立筋の協調出力が問われる。",
    explanationExam:
      "バイオメカ理論頻出。モーメントアーム=関節中心から作用線への垂直距離。角度で変化する。",
    whyOtherChoicesAreWrong: [
      "(正解)パラレル付近で最大",
      "立位伸展位ではほぼ0",
      "深いボトムは負荷が膝・腰へ分散し最大ではない",
      "股関節角度に依存する",
    ],
    trapPoint: "『深ければ深いほどキツい』とは限らない。テコの長さで決まる。",
    relatedMuscles: ["大殿筋", "ハムストリングス"],
    relatedExercises: ["スクワット"],
    relatedTerms: ["モーメントアーム", "スティッキングポイント"],
    tags: ["biomechanics", "anatomy_advanced"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-724",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "セルフ・ミオファシャル・リリース(SMR、フォームローラー使用)の主な作用機序として最も妥当なものはどれか。",
    choices: [
      "圧刺激による下行性疼痛調節と血流改善、筋膜・結合組織のコンプライアンス向上が示唆される",
      "筋繊維を物理的に切断して再生を促す",
      "脂肪細胞を物理的に破壊する",
      "骨を意図的に変形させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "フォームローラーは『気持ちいい圧』を加えて、脳が痛みを和らげるスイッチを入れる。組織も少し動きやすくなる。",
    explanationTrainer:
      "SMRは圧刺激が皮膚・筋膜の機械受容器を介して下行性疼痛調節系を活性化、局所血流改善、結合組織のコンプライアンス向上などが想定される。最大筋力低下を伴わずROM改善が報告される。",
    explanationExam:
      "コンディショニング項目頻出。SMRは静的ストレッチと違い直前パフォーマンスを下げにくいエビデンスがある。",
    whyOtherChoicesAreWrong: [
      "(正解)疼痛調節+血流+組織コンプライアンス",
      "筋繊維切断は危険で機序ではない",
      "脂肪細胞破壊は誤り",
      "骨変形は誤り",
    ],
    trapPoint: "『筋膜剥がし』『脂肪燃焼』などの俗説は誤り。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMR", "フォームローラー"],
    tags: ["flexibility"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-725",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "「半年で-10kg」というクライアント目標について、SMARTのAchievable(達成可能性)を評価する観点として最も適切なものはどれか。",
    choices: [
      "現体重・除脂肪量・生活許容ペースから安全減量速度(目安週0.5-1%)で逆算し、目標値の現実性を吟味する",
      "他のクライアントが同条件で達成した事例があれば必ず達成可能と判定する",
      "目標は本人の希望なのでAchievableを評価する必要はない",
      "数字が大きいほど動機になるためAchievableは無視する",
    ],
    correctIndex: 0,
    explanationElementary:
      "『できそうかどうか』はあてずっぽうでは判断しない。今の体重と『安全に減らせる速さ』で計算する。",
    explanationTrainer:
      "Achievable評価は安全減量速度(典型週0.5-1%体重)・LBM保護・生活許容を踏まえた逆算で吟味。他者事例の一般化や評価省略は越境または過剰約束のリスクが高い。",
    explanationExam:
      "SMART各要素+減量速度ガイドライン頻出。",
    whyOtherChoicesAreWrong: [
      "(正解)体重×安全速度で逆算",
      "他者事例の一般化は危険",
      "Achievable無視はSMART不成立",
      "動機論で安全評価を省略は越境",
    ],
    trapPoint: "『達成不可能』も『何でも達成可能』も適切ではない。数値で吟味。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "Achievable", "安全減量速度"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-726",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "未成年クライアント(中学生)の保護者が同伴し、本人は『恥ずかしいので保護者なしで指導してほしい』と訴えた。CPTとして最も適切な対応はどれか。",
    choices: [
      "未成年者指導の方針として保護者の同意・同伴(または可視範囲での見守り)を維持し、本人のプライバシー配慮策(衝立・距離・同性指導者など)を別途設ける",
      "本人希望優先で保護者を退室させる",
      "保護者の希望優先で本人の意思は無視する",
      "本人と保護者がもめている時点で契約を即解約する",
    ],
    correctIndex: 0,
    explanationElementary:
      "中学生のクライアントは『大人と二人きり』にしない方が安全。でも本人の恥ずかしさも別の方法で守る。",
    explanationTrainer:
      "未成年指導は保護者同意+可視性の確保が法的・倫理的標準。本人のプライバシーは衝立配置・距離設計・同性指導者の手配などで別途配慮。保護者排除も本人意思無視も適切ではなく、契約即解約は誠実対応に欠ける。",
    explanationExam:
      "倫理・未成年指導頻出。可視性=トレーナー保護+クライアント保護の両面で重要。",
    whyOtherChoicesAreWrong: [
      "(正解)可視性維持+プライバシー別途対応",
      "保護者排除は倫理・法務リスク",
      "本人意思無視は信頼関係破壊",
      "即解約は誠実対応に欠ける",
    ],
    trapPoint: "『本人優先』『保護者優先』の二択思考が誤り。両立する第三案を作る。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["未成年指導", "可視性", "倫理"],
    tags: ["legal_ethics", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-727",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "クリーン&ジャーク(オリンピックリフト)のスポッティングについて、最も妥当な指針はどれか。",
    choices: [
      "オリンピックリフトはスポット不可種目とみなし、失敗時はバーから離れて落下させる訓練を徹底する",
      "ベンチプレスと同様にバーを直接掴んで補助する",
      "前方から両手で胸を支えて引き起こす",
      "後方から両腕を脇下に通して支える",
    ],
    correctIndex: 0,
    explanationElementary:
      "クリーン&ジャークは動きが速くて重い。途中で人が止めるのは不可能。だから『失敗したらバーを離して下に逃げる』練習をする。",
    explanationTrainer:
      "オリンピックリフトはバー軌道速度・荷重量・落下時の挟まれリスクから人的スポット不可種目とみなされる。失敗時のバー放棄(プラットフォーム/プレートで安全に落とす)が標準手技。補助者は近接位を避ける。",
    explanationExam:
      "種目別スポッティングの境界。OHプレス・OLリフトは1人補助に向かない種目として頻出。",
    whyOtherChoicesAreWrong: [
      "(正解)スポット不可+バー放棄訓練",
      "バー直接補助は速度的に間に合わない",
      "前方からの引き起こしは衝突リスク",
      "後方からの抱え込みも衝突リスク",
    ],
    trapPoint: "『どんな種目もスポットで救える』は誤り。種目特性で判断。",
    relatedMuscles: [],
    relatedExercises: ["クリーン", "ジャーク"],
    relatedTerms: ["スポッティング", "オリンピックリフト"],
    tags: ["spotting", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-728",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "ハイバースクワットとローバースクワットの主な力学的差異として最も正しいものはどれか。",
    choices: [
      "ローバーは前傾が増し股関節伸展モーメント要求が大きく、ハイバーは膝伸展モーメント要求が相対的に大きい",
      "両者は完全に同じ力学特性",
      "ローバーは膝のみ、ハイバーは股関節のみに負荷がかかる",
      "バーの位置は力学に影響しない",
    ],
    correctIndex: 0,
    explanationElementary:
      "バーを首の高いところに乗せると体が起きやすく膝が前に出る。低いところ(肩甲骨)に乗せると体が前に倒れてお尻が後ろに出る。",
    explanationTrainer:
      "ローバーはバーが肩甲棘付近に乗り体幹前傾が増す→股関節伸展モーメント要求大。ハイバーは僧帽筋上に乗り体幹がより垂直→膝伸展モーメント要求が相対的に大。パワーリフター=ローバー、ウェイトリフター=ハイバーの選択傾向。",
    explanationExam:
      "種目分析頻出。バー位置で主働筋分布が変化する。",
    whyOtherChoicesAreWrong: [
      "(正解)ローバー=股関節優位、ハイバー=膝優位",
      "完全同一ではない",
      "完全分離ではなく分布の差",
      "バー位置で力学が変化する",
    ],
    trapPoint: "『どちらが正解』ではなく目的・体格で選ぶ。",
    relatedMuscles: ["大殿筋", "大腿四頭筋"],
    relatedExercises: ["バックスクワット"],
    relatedTerms: ["ハイバー", "ローバー", "モーメントアーム"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-729",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "競技直前ウォームアップ設計として、最大パワー競技(スプリント/ジャンプ等)直前に推奨される構成はどれか。",
    choices: [
      "全身体温上昇→動的ストレッチ→競技特異的動作の段階的構成(静的ストレッチは長時間入れない)",
      "長時間静的ストレッチを中心に構成する",
      "完全休息で開始直前まで何もしない",
      "限界まで重い負荷でレジスタンスを行う",
    ],
    correctIndex: 0,
    explanationElementary:
      "全力を出す競技の前は『体を温める→動かして伸ばす→競技に似た動き』の順がいい。じっと長く伸ばすのは前にやらない。",
    explanationTrainer:
      "RAMP(Raise/Activate/Mobilize/Potentiate)型構成が標準。体温上昇→筋活性化→可動性確保→競技特異動作で神経筋系を準備。長時間静的ストレッチはパワー一過性低下リスクがあり主役配置を避ける。",
    explanationExam:
      "ウォームアップ設計頻出。RAMPプロトコル概念は重要。",
    whyOtherChoicesAreWrong: [
      "(正解)RAMP型構成",
      "長時間静的はパワー低下リスク",
      "完全休息はウォームアップ未実施",
      "限界負荷は本番前疲労を生む",
    ],
    trapPoint: "『ストレッチ=ウォームアップ』ではなく、目的別の構成順序が重要。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RAMP", "動的ストレッチ"],
    tags: ["flexibility", "warmup", "program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-730",
    chapterId: "c-17",
    lessonId: "l-17-2",
    type: "safety",
    question:
      "ジム内でAEDを使用する状況として最も適切なものはどれか。",
    choices: [
      "意識消失・呼吸なし(もしくは死戦期呼吸のみ)・CPR開始時、AED到着後に速やかに装着・解析する",
      "胸痛を訴える意識ある人にすぐ装着する",
      "失神して数秒で意識回復した人にも念のため装着する",
      "心電図学習目的でクライアントに装着体験させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "AEDは『意識も呼吸もない人』に使う機械。意識がある人に使ってはいけない。",
    explanationTrainer:
      "AED適応は意識消失・正常呼吸なし(または死戦期呼吸)が確認できた心停止疑い例にCPR開始と並行して装着・解析。意識のある胸痛・失神回復例・学習目的での使用は不適切。",
    explanationExam:
      "緊急対応頻出。意識・呼吸の確認順序と装着適応を区別。",
    whyOtherChoicesAreWrong: [
      "(正解)意識消失+呼吸なしで装着",
      "意識ある胸痛者は別対応(中止・安静・通報)",
      "失神回復例は装着不要",
      "学習目的での実機装着は不適切",
    ],
    trapPoint: "『心配だから念のため』では使わない。適応を厳密に。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["AED", "心停止", "CPR"],
    tags: ["emergency", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-731",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "SMART目標のT(Time-bound)を設定する際、避けるべき期限設定はどれか。",
    choices: [
      "『いつかきっと』『なるべく早く』のように観察可能な日付を含まない設定",
      "『6ヶ月後の◯月◯日』のように明確な日付を含む設定",
      "『次回測定日(2週間後)までに体重-1kg』のような短期マイルストーン",
      "『3ヶ月後の中間評価+6ヶ月後の最終評価』のような階層的タイムライン",
    ],
    correctIndex: 0,
    explanationElementary:
      "『そのうち』では目標にならない。『いつまでに』を必ず日付で決める。",
    explanationTrainer:
      "Time-boundは観察可能な日付/イベントを含むことが要件。曖昧な期限は進捗評価・モチベーション維持・修正タイミング判断を妨げる。短期マイルストーン+長期最終評価の階層設計が望ましい。",
    explanationExam:
      "SMART各要素頻出。Tの良例・悪例の対比。",
    whyOtherChoicesAreWrong: [
      "(正解)観察可能な日付を含まない",
      "明確な日付は良例",
      "短期マイルストーンは良例",
      "階層的タイムラインは良例",
    ],
    trapPoint: "『時間に余裕を持って』が逆に曖昧化する罠。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "Time-bound"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-732",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "肩甲上腕リズム(肩関節120°外転までの上腕骨と肩甲骨の運動比率)として最も近い記述はどれか。",
    choices: [
      "上腕骨2:肩甲骨1(120°外転時、上腕骨80°+肩甲骨上方回旋40°が一般値)",
      "上腕骨1:肩甲骨2",
      "上腕骨は動くが肩甲骨は動かない",
      "上腕骨と肩甲骨は常に同じ角度で動く",
    ],
    correctIndex: 0,
    explanationElementary:
      "腕を上げるとき、上腕の骨だけじゃなく肩甲骨も一緒に動く。2:1くらいの割合で連動する。",
    explanationTrainer:
      "Inman肩甲上腕リズムでは外転120°時点で上腕骨80°(肩甲上腕関節)+肩甲骨上方回旋40°が一般値。この比率は外転30°以降で安定。肩甲骨の運動制限(僧帽筋下部・前鋸筋の機能不全)は肩のインピンジメントの背景因子。",
    explanationExam:
      "肩バイオメカ頻出。2:1リズム+肩甲骨の役割を覚える。",
    whyOtherChoicesAreWrong: [
      "(正解)2:1リズム",
      "1:2は逆",
      "肩甲骨も動く",
      "常に同じ角度ではない",
    ],
    trapPoint: "『肩関節=肩甲上腕関節のみ』ではない。肩甲骨運動を含めて理解。",
    relatedMuscles: ["三角筋", "僧帽筋下部", "前鋸筋"],
    relatedExercises: [],
    relatedTerms: ["肩甲上腕リズム", "上方回旋"],
    tags: ["biomechanics", "anatomy_advanced"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-733",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "アデノシン三リン酸-クレアチンリン酸(ATP-PCr)系がエネルギー供給の主役となる運動継続時間として最も妥当な範囲はどれか。",
    choices: [
      "おおむね0-10秒の超高強度運動",
      "30秒-2分の高強度運動",
      "5分以上の中強度持久運動",
      "1時間以上の低強度有酸素運動",
    ],
    correctIndex: 0,
    explanationElementary:
      "全力の100m走みたいに、ものすごく短くて爆発的な力を出すときに使われる『瞬発系の燃料』。",
    explanationTrainer:
      "ATP-PCr系は無酸素・即時供給型。筋内ATPと貯蔵PCrを使い、最大出力可能時間は約10秒前後。これを超えると解糖系優位に移行し、さらに2-3分超では有酸素系優位となる。",
    explanationExam:
      "エネルギー供給機構頻出。時間×強度×系の組み合わせを正確に。",
    whyOtherChoicesAreWrong: [
      "(正解)0-10秒",
      "30秒-2分は解糖系優位",
      "5分以上は有酸素優位",
      "1時間は有酸素優位",
    ],
    trapPoint: "『無酸素=ATP-PCr』ではなく、解糖系も無酸素。時間で区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ATP-PCr", "クレアチンリン酸", "エネルギー供給"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-734",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "最大酸素摂取量(VO2max)を制限する要因として、トレーニング適応で最も改善しやすいものはどれか。",
    choices: [
      "心拍出量(特に1回拍出量)の増大",
      "肺胞でのガス交換能の絶対的限界",
      "血液型",
      "皮膚色素量",
    ],
    correctIndex: 0,
    explanationElementary:
      "持久力を上げる一番の鍵は『心臓が1回で送る血の量』を増やすこと。練習で増えやすい。",
    explanationTrainer:
      "VO2max=心拍出量×動静脈酸素較差。トレーニング適応では1回拍出量増大による心拍出量↑が主要メカニズム。肺ガス交換能・血液型・皮膚色素量はVO2maxの主因ではない。",
    explanationExam:
      "持久系生理頻出。Fickの原則とトレーニング適応の整合。",
    whyOtherChoicesAreWrong: [
      "(正解)1回拍出量増大",
      "肺ガス交換は通常制限因子ではない(健常者)",
      "血液型は無関係",
      "皮膚色素量は無関係",
    ],
    trapPoint: "『肺活量がVO2maxを決める』は誤解。心臓の方が支配的。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["VO2max", "心拍出量", "Fickの原則"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-735",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "program_design",
    question:
      "高強度インターバルトレーニング(HIIT)が長時間中強度持久(LISS)に比べ、相対的に優れていることが多い指標はどれか。",
    choices: [
      "総運動時間あたりのVO2max改善効率(時間効率)",
      "総消費カロリーの絶対値",
      "全クライアントへの安全適用性",
      "整形外科的負荷の低さ",
    ],
    correctIndex: 0,
    explanationElementary:
      "短い時間で心肺機能を上げる効率はHIITが高い。ただし全員に向くわけではないし、消費カロリー総量で勝つわけでもない。",
    explanationTrainer:
      "HIITは時間効率(min単位あたりVO2max改善)で複数RCT・メタ解析で優位性。一方、絶対総消費カロリーや関節負荷管理ではLISS優位。安全適用は心血管リスク層別が前提。",
    explanationExam:
      "HIIT vs LISS頻出。万能視せず適応選択を理解。",
    whyOtherChoicesAreWrong: [
      "(正解)時間効率",
      "絶対消費はLISS優位",
      "全員適用ではない",
      "関節負荷低さはLISS優位",
    ],
    trapPoint: "『HIIT=何でも勝つ』ではない。指標で勝ち負けが変わる。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["HIIT", "LISS", "VO2max"],
    tags: ["program_design", "physiology"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-736",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "筋肥大目的のクライアントへのタンパク質摂取の総量目安として、現エビデンスで最も妥当な範囲はどれか。",
    choices: [
      "体重1kgあたり1.6-2.2g/日(分割摂取で各食20-40g程度)",
      "体重1kgあたり0.5-0.8g/日",
      "体重1kgあたり5-10g/日",
      "総量は無関係でタイミングのみで決まる",
    ],
    correctIndex: 0,
    explanationElementary:
      "筋肉を大きくしたいなら『体重1kgあたり1.6〜2.2g』が目安。1回20〜40gずつ分けて食べる。",
    explanationTrainer:
      "Mortonら2018メタ解析等で筋肥大の利得逓減点は約1.6-2.2g/kg/日。1食20-40g(高齢者・大体格者で上限寄り)の分割摂取がMPS最適化に有利。タイミング単独では総量を代替できない。",
    explanationExam:
      "栄養頻出。総量>タイミングが現エビデンスの優先順位。",
    whyOtherChoicesAreWrong: [
      "(正解)1.6-2.2g/kg",
      "0.5-0.8gは健常維持量で肥大目的では不足",
      "5-10gは過剰",
      "タイミングのみは誤り",
    ],
    trapPoint: "『窓』に固執して総量を見落とさない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["タンパク質摂取量", "MPS"],
    tags: ["nutrition"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-737",
    chapterId: "c-12",
    lessonId: "l-12-3",
    type: "nutrition",
    question:
      "減量期に除脂肪量(LBM)保護のためにCPTが推奨する最も妥当なアプローチはどれか。",
    choices: [
      "緩やかなエネルギー赤字(維持比5-20%減)+高めタンパク質(1.6-2.4g/kg)+レジスタンストレ継続",
      "極端な絶食+有酸素のみ",
      "炭水化物を完全に0にする",
      "タンパク質を最小限に抑えてカロリーだけ減らす",
    ],
    correctIndex: 0,
    explanationElementary:
      "減量で筋肉を残したいなら、ごはんを減らしすぎず、タンパク質しっかり、筋トレを続ける。これが一番現実的。",
    explanationTrainer:
      "減量時LBM保護の3本柱は緩やかな赤字(過大赤字はLBM喪失加速)、高タンパク質摂取(エビデンス1.6-2.4g/kg)、レジスタンス継続(刺激維持)。極端絶食・PFC片寄りはLBM喪失・RED-Sリスク↑。",
    explanationExam:
      "減量×LBM保護頻出。3本柱の組み合わせ。",
    whyOtherChoicesAreWrong: [
      "(正解)緩やか赤字+高タンパク+レジスタンス",
      "極端絶食はLBM喪失リスク",
      "炭水化物完全0は持続性・LBM保護に不利",
      "タンパク質最小化はLBM保護に逆行",
    ],
    trapPoint: "『早く落とす=正解』ではない。LBM保護の指標を持つ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["減量", "LBM", "RED-S"],
    tags: ["nutrition", "weight_loss"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-738",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "term",
    question:
      "PAR-Q+(身体活動準備質問票)の主目的として最も適切なものはどれか。",
    choices: [
      "運動開始前のリスクスクリーニングと、必要時の医療連携判断の根拠とすること",
      "クライアントの健康状態を診断すること",
      "プログラム成果を予測すること",
      "保険請求のための書類とすること",
    ],
    correctIndex: 0,
    explanationElementary:
      "PAR-Qは『この人いきなり運動しても大丈夫?』のチェックリスト。診断書ではないし、結果予測でもない。",
    explanationTrainer:
      "PAR-Q+は運動開始前リスクスクリーニングの標準ツール。医師相談勧奨の判断根拠として用い、診断・予後予測・保険書類の代替ではない。CPTのスコープ内ツール。",
    explanationExam:
      "評価ツール頻出。目的と限界を明確に。",
    whyOtherChoicesAreWrong: [
      "(正解)リスクスクリーニング",
      "診断はCPTスコープ外",
      "成果予測ツールではない",
      "保険書類ではない",
    ],
    trapPoint: "『書いてもらえば安心』ではなく、内容に基づいた判断が必要。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["PAR-Q+", "リスクスクリーニング"],
    tags: ["assessment"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-739",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "term",
    question:
      "1RM測定の代替として推定式(Brzycki/Epley等)を用いる主な理由として最も適切なものはどれか。",
    choices: [
      "直接1RM測定の傷害リスク・心血管負荷を回避しつつ、近似値で負荷設定指標を得るため",
      "推定式の方が直接測定より正確だから",
      "推定式は計算が複雑で時間がかかるから",
      "推定式はクライアントを評価しない",
    ],
    correctIndex: 0,
    explanationElementary:
      "1回の最大重量を測るのは怪我のリスクがあるので、軽い重さで何回できたかから『大体これくらい』と計算する。",
    explanationTrainer:
      "1RM直接測定は最大努力下での傷害・心血管負荷リスク。複数レップ実施可能重量から推定式(Brzycki: 1RM = w / (1.0278 - 0.0278 × reps) 等)で近似することで安全に負荷設定指標を得る。",
    explanationExam:
      "評価方法頻出。推定式の目的と限界(高レップ側で誤差増)。",
    whyOtherChoicesAreWrong: [
      "(正解)安全性確保",
      "推定式は近似であり直接測定より正確ではない",
      "計算は単純",
      "評価はする",
    ],
    trapPoint: "推定式の誤差は10レップ超で拡大。低レップ範囲で使う。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["1RM", "推定式", "Brzycki"],
    tags: ["assessment"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-740",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "client_response",
    question:
      "高齢クライアント(75歳・運動初心者)へのレジスタンストレーニング初期処方として最も妥当な強度・頻度はどれか。",
    choices: [
      "週2回・主要筋群8-10種目・10-15RM相当の中強度から開始し、ADL関連動作を含める",
      "週6回・1RMの90%強度で開始する",
      "高齢者は運動禁忌のため一切行わない",
      "重量は使わず可動域運動のみに限定する",
    ],
    correctIndex: 0,
    explanationElementary:
      "高齢のクライアントは『軽め・週2回・全身を少しずつ』が出発点。生活動作に近い動きを入れる。",
    explanationTrainer:
      "ACSM高齢者ガイドラインで週2回以上・主要筋群・中強度(10-15RM相当)から開始、ADL関連動作組み込み、適応に応じて漸進が推奨。高強度即時導入や禁忌視は誤り。可動域運動のみではレジスタンス効果が限定的。",
    explanationExam:
      "特殊集団・高齢者頻出。初期処方の数値感覚を持つ。",
    whyOtherChoicesAreWrong: [
      "(正解)中強度・週2・ADL組み込み",
      "週6・90%RMは過負荷リスク",
      "全面禁忌はエビデンスと相反",
      "可動域のみでは適応不十分",
    ],
    trapPoint: "『高齢=安静』も『高齢でも普通強度』も両極端で誤り。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["高齢者", "ADL", "中強度"],
    tags: ["special_pop", "program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-741",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "女性クライアントが「生理前のだるさで運動できなかった」と相談してきた。CPTとして最も適切な対応はどれか。",
    choices: [
      "月経周期に合わせた強度調整・気分配慮・運動内容変更の選択肢を提示し、自己判断の余地を残す",
      "気合いが足りないとして通常メニューを継続させる",
      "次回からは生理前は来ないように指示する",
      "詳細な周期データを毎日提出させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "生理前で動きたくない日は、軽い運動に変えるか休むかを自分で選べるようにする。責めない。",
    explanationTrainer:
      "月経周期と運動パフォーマンス・気分の関連は個人差大。強度低下選択肢・種目変更・休養許容を提示しクライアント主導で選ばせる。叱責・出席強制・過剰データ取得は心理的負荷・信頼関係毀損リスク。",
    explanationExam:
      "女性指導頻出。配慮+選択肢提示+越境回避の三要件。",
    whyOtherChoicesAreWrong: [
      "(正解)選択肢提示+自己判断尊重",
      "気合論はパフォーマンス低下とハラスメントリスク",
      "出席禁止は対応として不適切",
      "詳細周期データ取得はプライバシー侵害",
    ],
    trapPoint: "『科学的に問題ない』だけでは不十分。本人の体感・選択を尊重する。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["月経周期", "PMS", "女性指導"],
    tags: ["female_bodymake", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-742",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "クライアントから栄養指導(献立作成・カロリー指示・サプリ推奨)を直接依頼された。CPTとして最も適切な対応はどれか。",
    choices: [
      "栄養素・食事構造の一般的教育の範囲に留め、個別献立処方・医療栄養指導は管理栄養士・医師へ紹介する",
      "クライアントの希望に応えるため詳細な献立を作成する",
      "サプリメントを販売目的で推奨する",
      "減塩・減糖などの医療指示を独自に出す",
    ],
    correctIndex: 0,
    explanationElementary:
      "栄養の話は『一般教育』までがトレーナーの仕事。具体的な献立や病気向けの指導は管理栄養士に任せる。",
    explanationTrainer:
      "CPTの栄養スコープは一般的な栄養素・食事構造の教育まで。個別献立処方・医療栄養指導(糖尿病食・腎臓食等)・サプリ販売目的推奨はスコープ外または利益相反リスク。管理栄養士・医師連携が原則。",
    explanationExam:
      "栄養スコープ頻出。教育 vs 処方の境界。",
    whyOtherChoicesAreWrong: [
      "(正解)一般教育+専門家紹介",
      "個別献立処方はスコープ外",
      "販売目的推奨は利益相反",
      "医療指示はスコープ外",
    ],
    trapPoint: "『栄養も詳しい=何でも言って良い』ではない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["栄養スコープ", "管理栄養士連携"],
    tags: ["legal_ethics", "nutrition"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-743",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "解糖系(無酸素性解糖)が主役となる運動継続時間と、その代謝産物として最も適切な組み合わせはどれか。",
    choices: [
      "30秒-2分の高強度運動・乳酸蓄積",
      "0-5秒の超高強度運動・クレアチンリン酸蓄積",
      "5分以上の有酸素運動・尿素蓄積",
      "1時間以上の低強度運動・脂肪酸蓄積",
    ],
    correctIndex: 0,
    explanationElementary:
      "全力で30秒〜2分くらい続けると、筋肉に乳酸がたまって動きにくくなる。これが解糖系の働き。",
    explanationTrainer:
      "解糖系はグルコース/グリコーゲンを基質に酸素非依存でATP産生し、30秒-2分の高強度持続を支える。乳酸蓄積と水素イオン濃度低下が疲労因子となる。ATP-PCrは0-10秒、有酸素は2-3分以降に優位移行。",
    explanationExam:
      "エネルギー供給機構頻出。時間×系×代謝産物の組み合わせを正確に。",
    whyOtherChoicesAreWrong: [
      "(正解)30秒-2分・乳酸",
      "0-5秒はATP-PCr",
      "5分以上は有酸素・尿素はタンパク代謝",
      "1時間以上は有酸素・脂肪酸は燃料(蓄積ではない)",
    ],
    trapPoint: "『乳酸=疲労原因』ではなく水素イオン濃度低下が主因。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["解糖系", "乳酸", "エネルギー供給"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-744",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "program_design",
    question:
      "心拍数を用いた有酸素強度処方(カルボーネン法)で目標心拍数(THR)を算出する式として最も正しいものはどれか。",
    choices: [
      "THR = (最大心拍数 - 安静時心拍数) × 強度% + 安静時心拍数",
      "THR = 最大心拍数 × 強度%",
      "THR = 安静時心拍数 × 強度%",
      "THR = (最大心拍数 + 安静時心拍数) / 2",
    ],
    correctIndex: 0,
    explanationElementary:
      "カルボーネン法は『最大心拍数』と『安静時心拍数』の差(心拍予備能)に強度パーセントをかけて、安静時を足す。",
    explanationTrainer:
      "カルボーネン法はHRR(最大心拍-安静時心拍)に強度%を掛け、安静時心拍を加える。個人の心血管予備能を反映するため%HRmax単独より精度が高い。安静時心拍が低い心肺機能高位者にも対応。",
    explanationExam:
      "強度処方頻出。HRR=Heart Rate Reserve。",
    whyOtherChoicesAreWrong: [
      "(正解)HRR式",
      "%HRmax単独は誤り(カルボーネンではない)",
      "安静時のみは誤り",
      "中間値は誤り",
    ],
    trapPoint: "『220-年齢×強度%』はカルボーネンではない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["カルボーネン法", "HRR", "目標心拍数"],
    tags: ["physiology", "program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-745",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "運動後の炭水化物再補充(グリコーゲン回復)について、24時間以内に次セッションがある競技者に推奨される目安はどれか。",
    choices: [
      "体重1kgあたり1.0-1.2g/時を運動直後4時間内、その後1日合計6-10g/kg",
      "炭水化物は必要ないため0gで良い",
      "体重1kgあたり50g/時を24時間継続する",
      "脂質のみで補充する",
    ],
    correctIndex: 0,
    explanationElementary:
      "明日また激しく動くなら、運動後に体重1kgあたり1g/時くらいの炭水化物を、最初の4時間と1日全体で意識して取る。",
    explanationTrainer:
      "ISSN・IOC合意声明等で次セッションまで24時間未満の場合、運動直後4時間1.0-1.2g/kg/時+24時間合計6-10g/kgが推奨。炭水化物欠如はグリコーゲン未回復・パフォーマンス低下リスク。脂質単独補充ではグリコーゲン再合成は不十分。",
    explanationExam:
      "競技栄養頻出。グリコーゲン回復の数値感覚。",
    whyOtherChoicesAreWrong: [
      "(正解)1g/kg/時+合計6-10g/kg",
      "0gは欠如でパフォーマンス低下",
      "50g/時×24時間は過剰",
      "脂質のみは再合成不十分",
    ],
    trapPoint: "『連戦時』に限った推奨。一般クライアントには適用しない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["グリコーゲン", "炭水化物再補充"],
    tags: ["nutrition", "sport_nutrition"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-746",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "term",
    question:
      "シットアンドリーチテスト(座位体前屈)の主な評価項目として最も適切なものはどれか。",
    choices: [
      "ハムストリングス・腰背部の柔軟性",
      "上肢筋力",
      "心肺持久力",
      "瞬発力",
    ],
    correctIndex: 0,
    explanationElementary:
      "座って前にどれくらい手が届くかで、ももの裏と腰の柔軟性を見るテスト。",
    explanationTrainer:
      "シットアンドリーチはハムストリングス・腰背部の伸展柔軟性評価。腰部疼痛との直線的相関は弱いが、ベースライン把握・進捗追跡に簡便。上肢筋力・心肺持久力・瞬発力評価ではない。",
    explanationExam:
      "評価項目頻出。テストと測定項目の組み合わせを正確に。",
    whyOtherChoicesAreWrong: [
      "(正解)ハム+腰背部柔軟性",
      "上肢筋力評価ではない",
      "心肺持久力評価ではない",
      "瞬発力評価ではない",
    ],
    trapPoint: "『柔軟性=腰痛指標』とは限らない。",
    relatedMuscles: ["ハムストリングス"],
    relatedExercises: [],
    relatedTerms: ["シットアンドリーチ", "柔軟性評価"],
    tags: ["assessment"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-747",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "client_response",
    question:
      "II型糖尿病クライアントへのレジスタンストレーニング処方として、エビデンスに基づく最も妥当な構成はどれか。",
    choices: [
      "週2-3回・主要筋群8-10種目・8-12RM中強度・医師連携と血糖モニタリングを前提とする",
      "週6日以上・1RMの95%で高強度実施する",
      "II型糖尿病は運動禁忌のため実施しない",
      "有酸素のみで筋トレは行わない",
    ],
    correctIndex: 0,
    explanationElementary:
      "糖尿病のクライアントには、お医者さんの許可をもらったうえで、軽め〜中くらいの筋トレを週2-3回入れる。血糖値も見る。",
    explanationTrainer:
      "ACSM/ADA合同声明等でII型糖尿病に対しレジスタンス+有酸素の併用が推奨。週2-3回・主要筋群・8-12RM中強度が基本。医師連携・血糖モニタリング・低血糖兆候対応(セッション前後の血糖確認)を前提。",
    explanationExam:
      "特殊集団・糖尿病頻出。エビデンスは『運動推奨』方向。",
    whyOtherChoicesAreWrong: [
      "(正解)週2-3回・中強度・連携",
      "週6・95%RMは過剰",
      "禁忌視は誤り",
      "有酸素のみではエビデンスに反する",
    ],
    trapPoint: "『糖尿病=運動制限』ではない。医師連携下で積極推奨。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["II型糖尿病", "血糖管理", "医療連携"],
    tags: ["special_pop", "program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-748",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "女性クライアントのRED-S(スポーツにおける相対的エネルギー不足)を疑うべき早期サインとして最も妥当なものはどれか。",
    choices: [
      "月経不順・疲労遷延・パフォーマンス停滞・骨折反復・気分低下などの複合所見",
      "減量目標達成のみ",
      "高強度トレーニングを楽しんでいる",
      "体重が安定している",
    ],
    correctIndex: 0,
    explanationElementary:
      "RED-Sは『エネルギー不足が長く続いて体が壊れていく』状態。生理が止まる、疲れがとれない、骨折を繰り返すなど複数のサインで疑う。",
    explanationTrainer:
      "RED-Sは低エネルギー利用可能性(low EA)が持続することで内分泌・代謝・骨・免疫・心理に多領域影響を生じる症候群。月経機能不全・骨折反復・疲労遷延・気分低下などが複合する。CPTは医療連携を促し、栄養とトレーニング負荷の見直しを支援する。",
    explanationExam:
      "女性指導・特殊集団頻出。LEA・三主徴・RED-Sの関係を理解。",
    whyOtherChoicesAreWrong: [
      "(正解)複合所見",
      "目標達成単独はサインではない",
      "楽しんでいるは否定的サインではない",
      "体重安定はサインに直結しない",
    ],
    trapPoint: "『痩せていない=安心』ではない。エネルギー不足の概念。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RED-S", "LEA", "女性アスリート三主徴"],
    tags: ["female_bodymake", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-749",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "初級クライアントへのレジスタンストレーニング負荷設定の出発点として最も妥当なRM範囲はどれか。",
    choices: [
      "12-15RM中強度から開始し、フォーム獲得を優先する",
      "1-3RMの高強度から開始する",
      "20-30RM超軽負荷のみで継続する",
      "毎セッション最大重量にチャレンジする",
    ],
    correctIndex: 0,
    explanationElementary:
      "初心者はいきなり重いものを持たない。12〜15回できる重さでフォームを身につけてから上げる。",
    explanationTrainer:
      "初級者は神経適応期+フォーム獲得期。NSCAガイドラインで12-15RM相当の中強度から開始し、技術定着後に8-12RM(筋肥大)・5RM以下(筋力)へ漸進。高強度即時導入・超軽負荷固定・最大挑戦反復は技術獲得・安全管理上不適切。",
    explanationExam:
      "初級者処方頻出。RM範囲と適応目的の対応。",
    whyOtherChoicesAreWrong: [
      "(正解)12-15RMから",
      "1-3RMは熟練者向け",
      "20-30RMは持久局面で初級全般出発には不適",
      "毎回最大は怪我リスク",
    ],
    trapPoint: "『きつくないと効かない』は誤り。技術獲得の方が初期成果に直結。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RM", "初級者", "漸進性"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-750",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "リニアピリオダイゼーション(LP)とアンジュレーティングピリオダイゼーション(DUP/WUP)の主な相違として最も妥当なものはどれか。",
    choices: [
      "LPは長期スパンで段階的に強度を変える、DUP/WUPは短期(日毎/週毎)で強度を変動させる",
      "両者は完全に同じ意味である",
      "LPは強度を一切変えない",
      "DUP/WUPは初心者専用である",
    ],
    correctIndex: 0,
    explanationElementary:
      "リニアは『何ヶ月かけて少しずつ重くする』、アンジュレーティングは『日や週で軽い日・重い日を混ぜる』。",
    explanationTrainer:
      "LPは数週単位で強度を線形変化(高ボリューム→高強度)、DUP/WUPは日毎/週毎にRM域を変動させる。中上級者のプラトー打破でDUP優位を示すRCTがある。",
    explanationExam:
      "ピリオダイゼーション頻出。LPとDUP/WUPの違い。",
    whyOtherChoicesAreWrong: [
      "(正解)時間スケールの差",
      "完全同一ではない",
      "LPでも強度は変化する",
      "DUPは中上級者でも有効",
    ],
    trapPoint: "『計画的=線形』ではない。波状でも計画的。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["LP", "DUP", "WUP", "ピリオダイゼーション"],
    tags: ["program_design"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-751",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "client_response",
    question:
      "CPTとクライアントの関係において、職業倫理上避けるべき関係性として最も明確な例はどれか。",
    choices: [
      "クライアントとの恋愛・性的関係を指導期間中に持つこと",
      "クライアントに挨拶すること",
      "クライアントの進捗を称えること",
      "クライアントの目標に共感すること",
    ],
    correctIndex: 0,
    explanationElementary:
      "トレーナーとクライアントが恋愛関係になると、判断が偏ったり相手を傷つけたりするリスクが高い。だから避ける。",
    explanationTrainer:
      "CPT-クライアント間の恋愛・性的関係は権力勾配・利益相反・判断偏り・ハラスメントリスクから職業倫理上避けるべき関係。挨拶・称賛・共感は通常の指導行為で問題ない。",
    explanationExam:
      "倫理頻出。多重関係(dual relationship)概念の基本。",
    whyOtherChoicesAreWrong: [
      "(正解)恋愛・性的関係",
      "挨拶は通常行為",
      "称賛は通常行為",
      "共感は通常行為",
    ],
    trapPoint: "『お互い合意なら良い』ではない。権力勾配が問題。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["多重関係", "倫理"],
    tags: ["legal_ethics"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-752",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "スポッティング以前の安全管理として最も優先度が高いものはどれか。",
    choices: [
      "種目選定・負荷設定・セーフティバー/ラック使用などの『そもそも事故が起きにくい設計』",
      "事故発生後の保険請求の準備",
      "事故発生後の動画撮影",
      "事故発生後のSNS発信",
    ],
    correctIndex: 0,
    explanationElementary:
      "一番大事なのは『事故が起きないようにする』こと。スポッティングはその次の保険。",
    explanationTrainer:
      "安全管理の階層は『予防(種目・負荷設計+設備)』『リスク軽減(スポッティング)』『事故対応(EAP)』の順。スポッティングは予防後の保険。事故後対応は本質的な予防には寄与しない。",
    explanationExam:
      "安全管理頻出。予防 > 軽減 > 対応の階層。",
    whyOtherChoicesAreWrong: [
      "(正解)予防設計が最優先",
      "保険請求準備は事故後対応",
      "動画撮影は事故後対応",
      "SNS発信は事故後対応かつ倫理的にも不適切",
    ],
    trapPoint: "『スポッティング上手=安全』ではない。設計の方が上位。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["安全管理階層", "EAP"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-753",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "ベンチプレスの挙上動作において、肩甲骨後傾・下制を維持することの主なバイオメカニクス的意義として最も妥当なものはどれか。",
    choices: [
      "肩関節のインピンジメントリスク低減と肩甲上腕関節の安定化により大胸筋への効率的な負荷伝達",
      "握力を増大させる",
      "前腕の筋肥大を促す",
      "心拍出量を増やす",
    ],
    correctIndex: 0,
    explanationElementary:
      "ベンチプレスで肩甲骨を『後ろに引いて下げる』のは、肩を守りつつ胸に効かせるための土台作り。",
    explanationTrainer:
      "肩甲骨後傾・下制は肩峰下空間を確保しインピンジメントリスクを低減、肩甲上腕関節を安定化させ大胸筋への効率的な負荷伝達を実現する。握力や前腕肥大・心拍出量とは無関係。",
    explanationExam:
      "ベンチプレスのセットアップ頻出。安定化と安全確保の両面意義。",
    whyOtherChoicesAreWrong: [
      "(正解)安定化+大胸筋効率",
      "握力増大は無関係",
      "前腕肥大は無関係",
      "心拍出量は無関係",
    ],
    trapPoint: "『肩甲骨を寄せる』だけで終わらず『下げる』までセット。",
    relatedMuscles: ["大胸筋", "三角筋", "僧帽筋下部"],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["肩甲骨後傾", "下制", "インピンジメント"],
    tags: ["biomechanics", "anatomy_advanced"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-754",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "セッション後のクールダウンに静的ストレッチを配置することの最も妥当な根拠はどれか。",
    choices: [
      "急性低下を心配せずROM改善+主観的回復感の向上を狙える",
      "翌日の筋肉痛を完全に消せる",
      "脂肪燃焼を大幅に促進する",
      "可動域を一晩で2倍にする",
    ],
    correctIndex: 0,
    explanationElementary:
      "クールダウンの静的ストレッチは、力が落ちる心配がない時間帯にやるから理にかなっている。",
    explanationTrainer:
      "セッション後静的ストレッチはパフォーマンス急性低下のリスクを回避でき、ROM改善と主観的回復感向上に寄与する。筋肉痛完全消失・脂肪燃焼大幅促進・一晩でROM2倍などは非現実的。",
    explanationExam:
      "ストレッチタイミング頻出。タイミング × 目的の整合。",
    whyOtherChoicesAreWrong: [
      "(正解)パフォーマンス低下心配なし+ROM",
      "筋肉痛完全消失は誤り",
      "脂肪燃焼大幅促進は誤り",
      "ROM2倍は誤り",
    ],
    trapPoint: "誇張効果を約束する選択肢を選ばない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クールダウン", "静的ストレッチ"],
    tags: ["flexibility", "program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-755",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "SMART目標の見直し時期として最も妥当なタイミングはどれか。",
    choices: [
      "あらかじめ設定した中間評価日、または環境/健康状態の重大変化があったとき",
      "毎日見直す",
      "最初に決めたら一切変えない",
      "気分が乗らない日にだけ見直す",
    ],
    correctIndex: 0,
    explanationElementary:
      "目標は『前もって決めた日』か『大きな変化があった日』に見直すのがちょうどいい。毎日も、一度も変えないも極端。",
    explanationTrainer:
      "SMART目標の見直しは事前計画した中間評価(2-4週・3ヶ月など)、または健康状態・生活環境・優先順位の重大変化時が原則。毎日見直しは目標機能を失わせ、不変固守は現実適応性を欠く。",
    explanationExam:
      "目標管理頻出。固定 vs 柔軟のバランス。",
    whyOtherChoicesAreWrong: [
      "(正解)中間評価+重大変化時",
      "毎日見直しは過剰",
      "一切変えないは現実不適応",
      "気分依存は妥当性なし",
    ],
    trapPoint: "『達成できそうにないからすぐ下げる』は学習効果を毀損する。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "目標見直し"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-756",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "クライアントから「カウンセラー資格はないが心の悩みを聞いてほしい」と依頼された。CPTとして最も適切な対応はどれか。",
    choices: [
      "傾聴に留め、専門カウンセラー・産業医・精神科への紹介を提示し、CPTのスコープ外であることを伝える",
      "カウンセリングを開始する",
      "心の悩みは無視して通常のトレーニングを開始する",
      "悩みを他のクライアントに共有して励まそうとする",
    ],
    correctIndex: 0,
    explanationElementary:
      "心の悩みは『話を聞く』ところまで。具体的な解決は専門の人に紹介するのが安全。",
    explanationTrainer:
      "CPTのスコープにメンタルヘルス専門援助は含まれない。傾聴・共感+専門家紹介(産業医・公認心理師・精神科医等)が原則。カウンセリング行為・無視・他者共有はいずれも越境・倫理違反・信頼関係毀損。",
    explanationExam:
      "メンタルヘルス対応頻出。傾聴 vs 治療介入の境界。",
    whyOtherChoicesAreWrong: [
      "(正解)傾聴+紹介",
      "カウンセリング開始はスコープ外",
      "無視は信頼関係毀損",
      "他者共有は守秘義務違反",
    ],
    trapPoint: "『相手が頼ってくれた』ことが越境の動機になりやすい。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スコープ", "メンタルヘルス", "守秘"],
    tags: ["legal_ethics", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-757",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "スポッターがレップ中に与えるフォースとして最も適切な目安はどれか。",
    choices: [
      "原則無負荷で備え、クライアントが失敗局面で必要最小限の力で介入する",
      "毎レップ補助して挙上を完遂させる",
      "最初の数レップは触らず、最後だけ全力で押し上げる",
      "終始バー全体重を支える",
    ],
    correctIndex: 0,
    explanationElementary:
      "補助は『困ったときだけ少しだけ』。毎回手伝うと本人のトレーニングにならない。",
    explanationTrainer:
      "適正なスポット介入は『手出しせず備え』『失敗局面で必要最小限』が原則。過剰補助はトレーニング刺激を毀損、自尊感情を低下させる。終始全荷重保持はトレーニングを成立させない。",
    explanationExam:
      "スポッティング技術頻出。介入量の最適化。",
    whyOtherChoicesAreWrong: [
      "(正解)無負荷待機+最小介入",
      "毎レップ補助は過剰",
      "最後だけ全力は不適切",
      "全荷重保持は誤り",
    ],
    trapPoint: "『安心させたい』気持ちが過剰補助を生む。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッティング", "介入量"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-758",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "ルーマニアンデッドリフト(RDL)で『腰が丸まる』訴えに対する、最も優先度の高い修正観点はどれか。",
    choices: [
      "ヒップヒンジ動作の獲得と、ハムストリングス柔軟性に応じたROM制限",
      "可動域を最大化して床まで降ろす",
      "重量をさらに増やしてフォームを矯正する",
      "速度を上げて反動を活用する",
    ],
    correctIndex: 0,
    explanationElementary:
      "RDLで腰が丸まるのは『お尻を後ろに引く動き(ヒップヒンジ)』ができていないか、ももの裏が硬くて届かないから。動きを覚えて、無理に下まで下げない。",
    explanationTrainer:
      "RDLの腰部屈曲はヒップヒンジ習得不全とハムストリングス短縮による代償が典型。床到達固執より、ROMを柔軟性内に収め脊柱中立を優先する。重量増・反動使用は損傷リスクを増悪させる。",
    explanationExam:
      "ヒップヒンジ系種目分析頻出。脊柱中立 > ROM の優先順位。",
    whyOtherChoicesAreWrong: [
      "(正解)ヒンジ+ROM制限",
      "床固執は代償を生む",
      "重量増は代償増悪",
      "反動は損傷リスク",
    ],
    trapPoint: "『下まで下げないと効かない』は誤り。中立を優先。",
    relatedMuscles: ["ハムストリングス", "大殿筋", "脊柱起立筋"],
    relatedExercises: ["ルーマニアンデッドリフト"],
    relatedTerms: ["ヒップヒンジ", "脊柱中立"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-759",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "アクティブストレッチ(自身の主働筋収縮で拮抗筋を伸ばす)の主な利点として最も妥当なものはどれか。",
    choices: [
      "相反抑制を利用して拮抗筋緊張を低下させ、主働筋強化も同時に行える",
      "他者の力で受動的に伸ばすため楽である",
      "PNFと完全同一の手技である",
      "バリスティックの一種である",
    ],
    correctIndex: 0,
    explanationElementary:
      "自分の力で曲げると、反対側の筋肉が『力を抜く』スイッチが入って伸びやすい。",
    explanationTrainer:
      "アクティブストレッチは主働筋収縮→拮抗筋へのIa相反抑制でROM拡大。自重・自力で行うため主働筋の協調強化も伴う。受動的ストレッチ・PNF・バリスティックとは概念区別。",
    explanationExam:
      "ストレッチ分類頻出。能動 vs 受動・相反抑制の機序。",
    whyOtherChoicesAreWrong: [
      "(正解)相反抑制+主働筋強化",
      "受動的ではない",
      "PNFとは異なる",
      "バリスティックではない",
    ],
    trapPoint: "用語混同に注意。アクティブ ≠ ダイナミック ≠ バリスティック。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["アクティブストレッチ", "相反抑制"],
    tags: ["flexibility", "physiology"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-760",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "新規クライアント初回面談で、最も優先度の高い情報収集項目はどれか。",
    choices: [
      "健康履歴・現在のリスク要因・運動経験・本人の目標と動機・ライフスタイル制約の全体把握",
      "保険会社の選定情報",
      "他ジムの利用履歴の優劣比較",
      "趣味の好き嫌い一覧の網羅",
    ],
    correctIndex: 0,
    explanationElementary:
      "初回はその人の体・暮らし・目標を広く聞く。後の処方の土台になる。",
    explanationTrainer:
      "初回面談の優先項目はリスクスクリーニング(健康履歴・PAR-Q+)+現在のフィットネス・目標・動機・ライフスタイル制約。これらが処方・SMART翻訳・継続支援の土台。他ジム比較や趣味網羅は優先度が低い。",
    explanationExam:
      "面談頻出。安全と個別化の両軸を最初に。",
    whyOtherChoicesAreWrong: [
      "(正解)健康+目標+ライフスタイル",
      "保険情報は優先度低",
      "他ジム比較は優先度低",
      "趣味網羅は不要",
    ],
    trapPoint: "『仲良くなる雑談』に終始しない。情報設計を持つ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["初回面談", "リスクスクリーニング"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-761",
    chapterId: "c-17",
    lessonId: "l-17-2",
    type: "safety",
    question:
      "クライアントが熱中症の初期症状(頭痛・めまい・大量発汗)を訴えた。CPTとして最初に取るべき対応はどれか。",
    choices: [
      "運動を直ちに中止し、涼しい場所で安静・体表冷却・経口補水を行い、改善しなければ救急要請",
      "そのまま運動を続けさせる",
      "冷たい水を一気に大量に飲ませる",
      "意識があるうちは何もせず様子を見る",
    ],
    correctIndex: 0,
    explanationElementary:
      "熱中症のサインが出たら、すぐ涼しいところへ。体を冷やして少しずつ水を飲む。良くならなければ119。",
    explanationTrainer:
      "熱中症初期対応は『運動中止+環境冷却+体表冷却(頸/腋窩/鼠径)+経口補水』。意識/呼吸異常・反応悪化があれば救急要請。急速大量飲水は嘔吐・低Na血症リスク。",
    explanationExam:
      "緊急対応頻出。中止→冷却→補水→必要時通報の順。",
    whyOtherChoicesAreWrong: [
      "(正解)中止+冷却+補水",
      "継続は悪化リスク",
      "急速大量飲水は誤り",
      "様子見は重症化リスク",
    ],
    trapPoint: "『水分摂れば大丈夫』ではない。環境と冷却が同等に重要。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["熱中症", "経口補水", "EAP"],
    tags: ["emergency", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-762",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "膝関節屈曲時の主働筋として最も貢献度が大きい筋群はどれか。",
    choices: [
      "ハムストリングス(大腿二頭筋・半腱様筋・半膜様筋)",
      "大腿四頭筋",
      "前脛骨筋",
      "縫工筋単独",
    ],
    correctIndex: 0,
    explanationElementary:
      "膝を曲げる主役は太もも裏のハムストリングス。前側の大腿四頭筋は膝を伸ばす役。",
    explanationTrainer:
      "膝関節屈曲の主働筋はハムストリングス(大腿二頭筋・半腱様筋・半膜様筋)。腓腹筋・縫工筋・薄筋・膝窩筋も副次的に関与するが主役ではない。大腿四頭筋は膝伸展の主働筋(拮抗)。",
    explanationExam:
      "解剖頻出。屈曲 vs 伸展の主働筋を逆にしない。",
    whyOtherChoicesAreWrong: [
      "(正解)ハムストリングス",
      "大腿四頭筋は伸展主働",
      "前脛骨筋は足関節背屈",
      "縫工筋単独ではない",
    ],
    trapPoint: "『膝の主役は大腿四頭筋』は伸展のみの話。",
    relatedMuscles: ["ハムストリングス", "大腿四頭筋"],
    relatedExercises: ["レッグカール"],
    relatedTerms: ["膝関節屈曲"],
    tags: ["anatomy"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-763",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "プッシュアップ(自重・標準フォーム)で大胸筋への刺激が相対的に小さくなる原因として最も妥当なものはどれか。",
    choices: [
      "肩甲骨を寄せきって固定し、胸郭の動きで距離を稼げない状態になる",
      "肩甲骨を前方突出させて胸郭の動きを使う",
      "肘を体側にやや近づけて構える",
      "床から胸まで十分な距離を取る",
    ],
    correctIndex: 0,
    explanationElementary:
      "プッシュアップで肩甲骨を寄せて固めると、胸の動きが小さくなって胸筋に効きにくい。胸を伸ばすには肩甲骨が前後に動けることが必要。",
    explanationTrainer:
      "プッシュアップは閉鎖運動連鎖。床固定で肩甲骨が前方突出することで大胸筋の伸長-短縮サイクルが成立する。寄せて固定は背中側種目寄りの動員に偏り、大胸筋ROM・ストレッチ刺激が損なわれる。",
    explanationExam:
      "種目分析頻出。プッシュアップ vs ベンチプレスの肩甲骨運動の違い。",
    whyOtherChoicesAreWrong: [
      "(正解)寄せて固定で胸郭動かず",
      "前方突出は正しい使い方",
      "肘体側近め(45度前後)は通常推奨",
      "床から胸まで距離はROM確保で良い",
    ],
    trapPoint: "『ベンチプレスと同じセットアップ』ではない。閉鎖運動連鎖は肩甲骨可動が必要。",
    relatedMuscles: ["大胸筋", "前鋸筋"],
    relatedExercises: ["プッシュアップ"],
    relatedTerms: ["閉鎖運動連鎖", "肩甲骨前方突出"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-764",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "デスクワーク中心で姿勢不良(頭部前方位・上位交差症候群)のクライアントへのストレッチ・モビリティ処方として最も優先度の高い対象はどれか。",
    choices: [
      "胸筋・上部僧帽筋・後頭下筋群のストレッチ+深層頸屈筋・中下部僧帽筋・前鋸筋の活性化",
      "ハムストリングスのストレッチのみを毎日行う",
      "腓腹筋のストレッチのみを毎日行う",
      "腹直筋のストレッチのみを毎日行う",
    ],
    correctIndex: 0,
    explanationElementary:
      "猫背の人は『胸と首の後ろの硬さ』を緩めて、『首の深い筋肉と背中の真ん中』を起こすのが優先。",
    explanationTrainer:
      "上位交差症候群(Janda)では胸筋短縮・上部僧帽筋短縮・後頭下筋短縮 + 深層頸屈筋・中下部僧帽筋・前鋸筋の弱化が典型。短縮側ストレッチ+弱化側活性化のペアで対処。下半身単独ストレッチでは目的に合わない。",
    explanationExam:
      "姿勢不良処方頻出。Janda上位/下位交差症候群の対応ペア。",
    whyOtherChoicesAreWrong: [
      "(正解)上位交差処方",
      "ハムのみは対象違い",
      "腓腹筋のみは対象違い",
      "腹直筋のみは対象違い",
    ],
    trapPoint: "『硬いところを伸ばすだけ』では不十分。弱い側の活性化も対で。",
    relatedMuscles: ["大胸筋", "上部僧帽筋", "深層頸屈筋", "前鋸筋"],
    relatedExercises: [],
    relatedTerms: ["上位交差症候群", "Janda"],
    tags: ["flexibility", "program_design", "biomechanics"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-765",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "クライアントが目標達成期日を過ぎたが達成できなかった。CPTとして最も妥当な振り返り対応はどれか。",
    choices: [
      "事実を可視化し、阻害要因(時間・睡眠・栄養・心理・予期せぬイベント)を一緒に特定して次の目標を共同設計する",
      "達成できなかったことを責めて発奮させる",
      "なかったことにして触れない",
      "他クライアントの成功例を見せて比較する",
    ],
    correctIndex: 0,
    explanationElementary:
      "目標を達成できなかった日は、原因を一緒に探して『次どうする?』を作るのが大事。責めない、隠さない、比べない。",
    explanationTrainer:
      "未達対応の基本は事実可視化→阻害要因の特定(時間/睡眠/栄養/心理/環境変化)→共同で次目標設計。叱責・隠蔽・他者比較は自己効力感・継続率を低下させる。",
    explanationExam:
      "コーチング頻出。失敗をフィードバック資源化する。",
    whyOtherChoicesAreWrong: [
      "(正解)可視化+共同設計",
      "叱責は逆効果",
      "隠蔽は学習機会喪失",
      "他者比較は自尊感情を下げる",
    ],
    trapPoint: "『次は頑張ろう』だけでは情報不足。具体的な要因分解を。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "コーチング", "未達対応"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-766",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "クライアントのトレーニング写真をSNSで紹介したい場合、事前に必要な手続きとして最も適切なものはどれか。",
    choices: [
      "用途・掲載媒体・期間・取り下げ条件を明示した上で書面または明確な記録を伴う本人同意を取得する",
      "口頭で一度OKをもらえばその後も自由に使ってよい",
      "顔出しでなければ同意不要で投稿してよい",
      "ジムの所有物なので同意不要で投稿してよい",
    ],
    correctIndex: 0,
    explanationElementary:
      "クライアントの写真をSNSに載せるには、『どこに・どのくらい・どんな目的で』を伝えて、書面か記録で『はい』をもらう。",
    explanationTrainer:
      "肖像権・プライバシー保護の観点から、用途・媒体・期間・取り下げ条件を明示した書面/記録ある本人同意が原則。口頭の包括同意・顔伏せでも識別可能ケース・所有物論はいずれも不十分。",
    explanationExam:
      "肖像権・SNS頻出。事前同意+記録 が安全。",
    whyOtherChoicesAreWrong: [
      "(正解)書面/記録ある事前同意",
      "口頭包括では証跡不足",
      "顔伏せでも識別可なら不可",
      "所有物論は法的に成立しない",
    ],
    trapPoint: "『宣伝になるから喜ぶはず』は同意取得を省略する理由にならない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["肖像権", "SNS", "同意"],
    tags: ["legal_ethics"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-767",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "スポット時にクライアントへ与える声かけとして最も適切なものはどれか。",
    choices: [
      "簡潔・肯定的・行動指示型(『胸まで』『あと2回』『息吐いて』など具体的)",
      "長文・否定形・抽象的な表現を多用する",
      "失敗を予期させる不安喚起の声かけを多用する",
      "完全な無言で介入する",
    ],
    correctIndex: 0,
    explanationElementary:
      "補助の声かけは『短く・明るく・何をするか具体的に』。長い説明や不安を煽る言葉は逆効果。",
    explanationTrainer:
      "スポット中の声かけは認知負荷を最小化する簡潔・肯定的・行動指示型が標準。長文/否定/不安喚起は反応遅延・パフォーマンス低下を招く。完全無言は心理的支持に欠ける。",
    explanationExam:
      "スポッティング頻出。技術+コミュニケーションの両軸。",
    whyOtherChoicesAreWrong: [
      "(正解)簡潔・肯定・行動指示",
      "長文・否定・抽象は不適",
      "不安喚起は逆効果",
      "完全無言は支持不足",
    ],
    trapPoint: "『丁寧な説明』が挙上中には逆効果になる場面。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッティング", "コーチング"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-768",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "term",
    question:
      "EPOC(運動後過剰酸素消費)が長く・高く出現しやすい運動形式はどれか。",
    choices: [
      "高強度インターバル(HIIT)・高ボリュームレジスタンス",
      "30分のゆっくりウォーキング",
      "10分の静的ストレッチのみ",
      "5分の軽い体操のみ",
    ],
    correctIndex: 0,
    explanationElementary:
      "強くて短い運動のあとは、終わってからもしばらくエネルギーを使い続ける(後燃え効果)。",
    explanationTrainer:
      "EPOCは運動による恒常性回復(乳酸代謝・体温・ホルモン・グリコーゲン再合成等)で生じる過剰酸素消費。HIITや高ボリュームレジスタンスでより顕著。低強度短時間運動ではEPOCは小さい。",
    explanationExam:
      "代謝頻出。EPOC=after-burn effectの基本機序。",
    whyOtherChoicesAreWrong: [
      "(正解)HIIT+高ボリュームレジスタンス",
      "ゆっくりウォークは小",
      "静的ストレッチは小",
      "軽い体操は小",
    ],
    trapPoint: "『EPOCで一日中燃える』は誇張。実際の総消費に占める比率は限定的。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["EPOC", "後燃え効果"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-769",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "クライアントへの『脂質』の説明として最も正しいものはどれか。",
    choices: [
      "必須脂肪酸(オメガ3・6)・脂溶性ビタミン吸収・ホルモン基質として不可欠で、極端制限はホルモン低下・体調不良リスクがある",
      "脂質は完全に避けるべき栄養素である",
      "脂質はカロリーがないため自由に摂取してよい",
      "オメガ3とオメガ6は同じ栄養素である",
    ],
    correctIndex: 0,
    explanationElementary:
      "脂質は『悪者』ではなく、ホルモンを作ったり大事なビタミンを吸収するために必要。少なすぎても問題が出る。",
    explanationTrainer:
      "脂質はエネルギー(9kcal/g)+必須脂肪酸供給+脂溶性ビタミン(ADEK)吸収+ステロイドホルモン基質。極端制限はホルモン低下・月経不全・脂溶性ビタミン欠乏のリスク。一般推奨は総エネルギー20-35%程度。",
    explanationExam:
      "栄養頻出。脂質の機能性を理解する。",
    whyOtherChoicesAreWrong: [
      "(正解)機能性必須",
      "完全回避は誤り",
      "カロリーは高い(9kcal/g)",
      "オメガ3と6は別物",
    ],
    trapPoint: "『脂質=悪』のイメージで極端制限を勧めない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["脂質", "必須脂肪酸", "脂溶性ビタミン"],
    tags: ["nutrition"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-770",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "term",
    question:
      "リスクスクリーニング後、CPTが医師許可を必須と判断すべき状況として最も妥当なものはどれか。",
    choices: [
      "既知の心血管・呼吸器・代謝疾患があり、症候性または運動許容範囲が不明な場合",
      "クライアントが体力テストに不安を抱いているだけの場合",
      "クライアントが筋肉痛を訴えているだけの場合",
      "クライアントが疲労感を訴えているだけの場合",
    ],
    correctIndex: 0,
    explanationElementary:
      "心臓・呼吸・糖尿病などの病気で『運動していい範囲』が分からないときは、必ずお医者さんに確認してもらう。",
    explanationTrainer:
      "ACSMリスク層別/PAR-Q+陽性で症候性疾患・運動許容範囲不明例は医師許可必須。不安・筋肉痛・一般的疲労単独はスクリーニングの陽性所見ではない。",
    explanationExam:
      "メディカルクリアランス頻出。陽性所見の例。",
    whyOtherChoicesAreWrong: [
      "(正解)症候性既往+不明状況",
      "不安単独は許可必須ではない",
      "筋肉痛単独は許可必須ではない",
      "一般疲労単独は許可必須ではない",
    ],
    trapPoint: "『何でもかんでも医師許可』ではない。陽性所見ベースで判断。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["メディカルクリアランス", "リスクスクリーニング"],
    tags: ["assessment", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-771",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "client_response",
    question:
      "高齢クライアントが転倒予防に取り組みたいと希望している。エビデンスに基づく最も妥当な構成はどれか。",
    choices: [
      "バランス・下肢筋力・歩行能力・反応性を含む複合運動を週2-3回、6ヶ月以上継続する",
      "椅子に座って腕の運動だけを行う",
      "ストレッチのみを行う",
      "歩行のみを毎日数時間行う",
    ],
    correctIndex: 0,
    explanationElementary:
      "転びにくくなるには、バランス・脚の力・歩く力・反応の速さを少しずつ全部鍛える。週2-3回を半年以上続けると効果が出やすい。",
    explanationTrainer:
      "Cochrane系メタ解析等で高齢者転倒予防にはバランス・筋力・歩行・反応性を組み合わせた複合運動の優位性。週2-3回・6ヶ月以上の継続でリスク低減のエビデンス。単一要素のみではエビデンス弱い。",
    explanationExam:
      "高齢者・転倒予防頻出。複合運動が鍵。",
    whyOtherChoicesAreWrong: [
      "(正解)複合運動+継続",
      "座位上肢のみは下肢への効果不足",
      "ストレッチのみは不十分",
      "歩行のみは複合要素を欠く",
    ],
    trapPoint: "『歩けばOK』は転倒予防には不十分。バランス・筋力も。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["転倒予防", "複合運動"],
    tags: ["special_pop", "program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-772",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "女性クライアントが『筋トレで太くなるのが怖い』と相談してきた。CPTとして最も適切な対応はどれか。",
    choices: [
      "目標に応じた負荷・栄養設計次第で『太くなる』ことは限定的であり、骨密度・姿勢・代謝改善等の利点を共有しつつクライアントの選好を尊重する",
      "筋トレは女性に不要なため勧めない",
      "心配無用と一蹴して通常メニューを開始する",
      "『太くなる女性は努力不足』とジョークで返す",
    ],
    correctIndex: 0,
    explanationElementary:
      "筋トレで急に太くなることは多くの場合むずかしい。骨や姿勢、代謝にもいいことを伝えつつ、本人の好みも大切にする。",
    explanationTrainer:
      "女性の筋トレ後の筋肥大は遺伝・ホルモン・栄養・刺激量により規定され、目標設計次第で『過度に太くなる』状況は通常起こりにくい。骨密度・姿勢・代謝改善等の利点を共有しつつ、クライアントの審美選好を尊重したプログラム設計が妥当。",
    explanationExam:
      "女性指導頻出。誤解の解消+選好尊重の両軸。",
    whyOtherChoicesAreWrong: [
      "(正解)情報共有+選好尊重",
      "不要視は誤り",
      "一蹴は信頼関係毀損",
      "ジョークは不適切",
    ],
    trapPoint: "『女性は筋トレで太くならない』と断言もしない。設計次第の話に。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["女性指導", "筋肥大"],
    tags: ["female_bodymake", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-773",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "肩関節の水平内転と水平外転(肩90°外転位での内外方向)について、最も主働筋として動員される筋の組み合わせはどれか。",
    choices: [
      "水平内転=大胸筋・三角筋前部、水平外転=三角筋後部・棘下筋・小円筋",
      "水平内転=広背筋単独、水平外転=大胸筋",
      "水平内転=僧帽筋上部、水平外転=三角筋中部",
      "水平内転=上腕二頭筋、水平外転=上腕三頭筋",
    ],
    correctIndex: 0,
    explanationElementary:
      "腕を横に上げた状態で、前に閉じるのは胸の筋肉、後ろに開くのは背中・肩の後ろの筋肉。",
    explanationTrainer:
      "肩関節水平内転=大胸筋・三角筋前部が主働、水平外転=三角筋後部・棘下筋・小円筋(後部回旋筋腱板含む)が主働。リアレイズ・ペックフライなど種目選定の根拠。",
    explanationExam:
      "解剖頻出。肩90°外転位での水平面動作の主働筋。",
    whyOtherChoicesAreWrong: [
      "(正解)胸・三角筋前部 vs 三角筋後部・棘下・小円",
      "広背筋単独は不適",
      "僧帽筋上部・三角筋中部は他面の動作",
      "上腕筋は肘の動作",
    ],
    trapPoint: "『広背筋=後ろ』だが水平外転の主役ではない。",
    relatedMuscles: ["大胸筋", "三角筋前部", "三角筋後部", "棘下筋", "小円筋"],
    relatedExercises: ["ペックフライ", "リアレイズ"],
    relatedTerms: ["水平内転", "水平外転"],
    tags: ["anatomy_advanced"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-774",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "下肢ハムストリングス短縮型のクライアントへの長期ROM改善戦略として、最も妥当な組み合わせはどれか。",
    choices: [
      "セッション後の静的ストレッチ(週5-7日×30-60秒×複数回)+ROM内レジスタンス(エキセン強調)+SMRの組み合わせ",
      "毎日PNFのみを1時間行う",
      "バリスティックストレッチを毎日数百回",
      "完全休息のみで継続",
    ],
    correctIndex: 0,
    explanationElementary:
      "ハムを柔らかくするには『毎日少しの静的ストレッチ』『動かしながら使う』『ローラーで緩める』を組み合わせるのが一番現実的。",
    explanationTrainer:
      "長期ROM改善は静的ストレッチ(週5-7・30-60秒・累積1-2分)+ROM内エキセン強調レジスタンス(SLDLなど)+SMRの複合介入で6-8週以降に有意改善が報告される。単一手技固執・バリスティック過剰・完全休息は非効率または有害。",
    explanationExam:
      "ROM改善頻出。複合戦略+継続が鍵。",
    whyOtherChoicesAreWrong: [
      "(正解)静的+エキセン+SMR",
      "PNFのみ過剰は非効率",
      "バリスティック過剰は損傷リスク",
      "完全休息では改善しない",
    ],
    trapPoint: "『1種類を毎日』より『複数手段を継続』が現実的。",
    relatedMuscles: ["ハムストリングス"],
    relatedExercises: [],
    relatedTerms: ["静的ストレッチ", "エキセントリック", "SMR"],
    tags: ["flexibility", "program_design"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-775",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "クライアントが『SNSで見たHIITだけで合格者になりたい』と希望してきた場合、SMARTのSpecific観点での最初の対応として最も適切なものはどれか。",
    choices: [
      "『合格者』の定義(モデル/コンテスト/個人的基準)を本人と詳細化し、必要な体組成・健康指標へ翻訳する",
      "すぐにHIITプログラムを開始する",
      "希望は無視して通常メニューを提案する",
      "他のクライアントの合格事例だけ見せる",
    ],
    correctIndex: 0,
    explanationElementary:
      "『合格者』って何を指しているか、本人と一緒にハッキリさせる。これがSpecificの最初の一歩。",
    explanationTrainer:
      "Specificの第一歩は曖昧表現の解像度を上げること。『合格者』『綺麗』『たくましく』などはクライアント本人の基準を引き出し、観察可能・測定可能な指標へ翻訳する作業が先行。プログラム着手・希望無視・他者事例提示はSpecific評価を飛ばしている。",
    explanationExam:
      "SMART/Specific頻出。本人の言葉の解像度上げが起点。",
    whyOtherChoicesAreWrong: [
      "(正解)定義詳細化+指標翻訳",
      "プログラム先行はSpecific不在",
      "希望無視は信頼関係毀損",
      "他者事例単独は内発化を妨げる",
    ],
    trapPoint: "『本人がそう言うから』で曖昧目標を受け取らない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "Specific"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-776",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "未成年クライアントへのレジスタンストレーニング処方として、現エビデンスで最も妥当な記述はどれか。",
    choices: [
      "適切に管理された負荷・技術指導下で安全に実施可能で、骨密度・運動能力向上等のメリットが報告される",
      "成長板損傷リスクのため一切禁忌である",
      "成人と全く同じ負荷で実施して問題ない",
      "1RM測定を毎月実施する必要がある",
    ],
    correctIndex: 0,
    explanationElementary:
      "子供や中学生も、正しいやり方なら筋トレして大丈夫。骨や運動能力にもいい影響がある。",
    explanationTrainer:
      "NSCA・ACSMポジション声明等で適切に管理された未成年者へのレジスタンストレーニングは安全で骨密度・運動能力・自尊感情向上等の有益効果がある。全面禁忌視・成人同一負荷・頻回1RM測定はいずれも誤り。",
    explanationExam:
      "未成年者トレーニング頻出。全面禁忌は古いエビデンス。",
    whyOtherChoicesAreWrong: [
      "(正解)管理下で安全+有益",
      "全面禁忌は現エビデンスと相反",
      "成人同一負荷は不適",
      "頻回1RMは不要・リスク",
    ],
    trapPoint: "『成長期=筋トレ禁止』は時代遅れの認識。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["未成年", "成長板"],
    tags: ["legal_ethics", "program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-777",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "スクワット・ベンチプレス・デッドリフトの3種目で、一般に1人スポット適応外として推奨される種目はどれか。",
    choices: [
      "デッドリフト(失敗時にバーを離すことが原則)",
      "ベンチプレス(必ず1人スポット必須)",
      "スクワット(1人スポット禁忌)",
      "3種目とも常に1人スポットが必要",
    ],
    correctIndex: 0,
    explanationElementary:
      "デッドリフトは落とせばいいので補助はいらない。ベンチとスクワットは状況により補助があると安全。",
    explanationTrainer:
      "デッドリフトは失敗時にバー放棄(床へ落下)が原則で人的スポット不要。ベンチプレスは1人補助の標準対象。スクワットは高重量で1人補助困難なケースがありセーフティバー併用が安全。",
    explanationExam:
      "種目別スポッティング頻出。各種目の特性把握。",
    whyOtherChoicesAreWrong: [
      "(正解)デッドリフトはスポット適応外",
      "ベンチは1人スポット標準対象",
      "スクワットも状況により1人補助可",
      "全種目必須ではない",
    ],
    trapPoint: "『重い種目=必ず補助』ではない。種目特性で判断。",
    relatedMuscles: [],
    relatedExercises: ["デッドリフト", "ベンチプレス", "スクワット"],
    relatedTerms: ["スポッティング"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-778",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "ブルガリアンスプリットスクワットで前脚に効かせたい場合、フォーム上のポイントとして最も適切なものはどれか。",
    choices: [
      "前脚の足底全体で踏み、膝はつま先方向、体幹をやや前傾させて股関節伸展モーメントを高める",
      "前脚のつま先立ちで踏む",
      "体幹を後方に大きく倒す",
      "前脚の膝を内側に倒す(knee-in)",
    ],
    correctIndex: 0,
    explanationElementary:
      "前足にしっかり効かせるには、足の裏全体で踏んで、ひざを足の向きに合わせて、ちょっと体を前に倒す。",
    explanationTrainer:
      "前脚優位刺激は足底全体踏み・膝-つま先方向一致・体幹前傾による股関節モーメント増加で達成。つま先立ちは膝負荷増、後傾は前脚比率低下、knee-inは膝関節傷害リスク。",
    explanationExam:
      "片脚種目分析頻出。狙い筋×姿勢の対応。",
    whyOtherChoicesAreWrong: [
      "(正解)全足底+前傾+膝つま先一致",
      "つま先立ちは膝負荷増",
      "後傾は前脚比率低下",
      "knee-inは傷害リスク",
    ],
    trapPoint: "『前脚=膝関節主』ではなく股関節モーメントを高める。",
    relatedMuscles: ["大殿筋", "大腿四頭筋"],
    relatedExercises: ["ブルガリアンスプリットスクワット"],
    relatedTerms: ["股関節モーメント"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-779",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "モビリティ(可動性)とフレキシビリティ(柔軟性)の概念区別として最も正しいものはどれか。",
    choices: [
      "フレキシビリティは受動ROM、モビリティは制御可能な能動ROMで、関節安定性と神経筋制御を含む",
      "両者は完全同義である",
      "フレキシビリティは関節の角度、モビリティは筋肉の長さ",
      "モビリティは静止時のみ評価する",
    ],
    correctIndex: 0,
    explanationElementary:
      "柔軟性=『他者に動かしてもらってどこまで届くか』、モビリティ=『自分でコントロールして動かせる範囲』。",
    explanationTrainer:
      "フレキシビリティ=受動ROM(passive ROM)。モビリティ=能動・制御可能ROM(active ROM)で関節安定性・神経筋制御を含む概念。可動範囲があってもコントロールできなければ動作の質は確保されない。",
    explanationExam:
      "用語頻出。動作の質を考えるならモビリティ。",
    whyOtherChoicesAreWrong: [
      "(正解)受動 vs 能動制御",
      "同義ではない",
      "角度 vs 長さの区別ではない",
      "モビリティは動作時で評価",
    ],
    trapPoint: "『柔らかい=動ける』ではない。制御の有無が違う。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["モビリティ", "フレキシビリティ", "能動ROM"],
    tags: ["flexibility"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-780",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "セッション中にクライアントの心理的抵抗(目標から逃避するような発言)を察知した場合、最も妥当な対応はどれか。",
    choices: [
      "発言を批判せず傾聴し、本人にとっての抵抗の正体(疲労・自信不足・別の優先事項等)を一緒に探索する",
      "強い言葉で叱咤激励する",
      "発言を無視して通常メニューを継続する",
      "セッションを即終了して帰宅させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "クライアントが逃げ腰になったら、責めずに『何が原因か』を一緒に探すのが大事。",
    explanationTrainer:
      "動機づけ面接(MI)的アプローチでは抵抗にぶつからず探索的に対応する。批判は反発を強める、無視は信頼を損なう、即終了は誠実対応に欠ける。傾聴+原因探索+選択肢提示が標準。",
    explanationExam:
      "コーチング・行動変容頻出。MIの基本姿勢。",
    whyOtherChoicesAreWrong: [
      "(正解)傾聴+探索",
      "叱咤は逆効果",
      "無視は信頼毀損",
      "即終了は誠実対応欠如",
    ],
    trapPoint: "『気合』論で済まさない。心理的要因は重要な変数。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["動機づけ面接", "抵抗"],
    tags: ["client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-781",
    chapterId: "c-17",
    lessonId: "l-17-2",
    type: "safety",
    question:
      "セッション中にクライアントが膝の鋭い痛みを訴え、その後の運動継続が困難になった。CPTとして最も適切な対応はどれか。",
    choices: [
      "運動中止・痛みの性状/誘因確認・RICE適用・必要時医療連携を促す",
      "痛みを無視して反対側で運動を継続させる",
      "ストレッチで痛みを伸ばして取ろうとする",
      "鎮痛剤の使用を勧める",
    ],
    correctIndex: 0,
    explanationElementary:
      "急に膝が痛くなったら、まず止める・冷やす・状況を聞く。必要なら病院を案内する。",
    explanationTrainer:
      "急性筋骨格系疼痛対応はRICE(Rest/Ice/Compression/Elevation)+痛みの性状確認+医療連携が原則。継続強行・痛覚部位ストレッチ・服薬助言はいずれも越境・悪化リスク。",
    explanationExam:
      "急性対応頻出。RICE+医療連携が標準。",
    whyOtherChoicesAreWrong: [
      "(正解)中止+RICE+連携",
      "継続強行は悪化リスク",
      "ストレッチは原因不明時に不適",
      "服薬助言はスコープ外",
    ],
    trapPoint: "『動かすと良くなる』と誤判断しない。原因不明の急性痛は中止が原則。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RICE", "急性疼痛"],
    tags: ["emergency", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-782",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "スポットを受ける側のクライアントが事前に伝えるべき情報として最も重要なものはどれか。",
    choices: [
      "ターゲットレップ数・予定限界・支援要請の合図(挙上停止時の声/動きの取り決め)",
      "好きな音楽の曲名",
      "今日の天気予報の認識",
      "ジムの会員番号",
    ],
    correctIndex: 0,
    explanationElementary:
      "補助される人は『何回やる予定か』『限界がきたら何を合図にするか』を補助者に先に伝える。",
    explanationTrainer:
      "スポッターとリフター間の事前合意事項は目標レップ数・予定限界・限界時合図(声/動作)・補助の量(タッチ&ゴー/ハンドオフ含む)。明示的取り決めなしのスポットは介入遅延・過剰補助リスク。",
    explanationExam:
      "スポッティング頻出。事前合意がパフォーマンスと安全を両立。",
    whyOtherChoicesAreWrong: [
      "(正解)合意事項",
      "音楽は無関係",
      "天気は無関係",
      "会員番号は無関係",
    ],
    trapPoint: "『暗黙の了解』に頼らず明示する。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッティング", "事前合意"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-783",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "ローテーターカフ(回旋筋腱板)を構成する4筋として最も正しい組み合わせはどれか。",
    choices: [
      "棘上筋・棘下筋・小円筋・肩甲下筋",
      "三角筋前部・中部・後部・大円筋",
      "大胸筋・広背筋・前鋸筋・僧帽筋",
      "上腕二頭筋・三頭筋・烏口腕筋・大円筋",
    ],
    correctIndex: 0,
    explanationElementary:
      "肩を安定させる4つの小さな筋肉。棘上・棘下・小円・肩甲下の4つでローテーターカフという。",
    explanationTrainer:
      "ローテーターカフは棘上筋(外転起点+安定)・棘下筋(外旋)・小円筋(外旋+水平外転補助)・肩甲下筋(内旋)の4筋。肩甲上腕関節の動的安定機構の中核。",
    explanationExam:
      "解剖頻出。4筋の名称と機能を正確に。",
    whyOtherChoicesAreWrong: [
      "(正解)棘上・棘下・小円・肩甲下",
      "三角筋・大円筋は別群",
      "胸・背・体幹は別群",
      "上肢筋・大円筋は別群",
    ],
    trapPoint: "大円筋はローテーターカフではない。混同しない。",
    relatedMuscles: ["棘上筋", "棘下筋", "小円筋", "肩甲下筋"],
    relatedExercises: [],
    relatedTerms: ["ローテーターカフ", "回旋筋腱板"],
    tags: ["anatomy"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-784",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "伸張反射(myotatic reflex)の生理学的経路として最も正しいものはどれか。",
    choices: [
      "筋紡錘(Ia求心)→脊髄→同名筋α運動ニューロン興奮→筋収縮",
      "ゴルジ腱器官→脊髄→拮抗筋抑制",
      "皮膚受容器→大脳皮質→意識的反応",
      "筋紡錘→大脳皮質→意識的判断",
    ],
    correctIndex: 0,
    explanationElementary:
      "筋肉を急に伸ばすと、筋肉の中のセンサー(筋紡錘)が反応して『縮め!』の指令を出す。これが伸張反射。",
    explanationTrainer:
      "伸張反射は筋紡錘(Ia求心線維)→脊髄レベル→同名筋α運動ニューロン興奮→筋収縮の単シナプス反射。バリスティックストレッチや膝蓋腱反射の機序。意識的経路を経ない。",
    explanationExam:
      "神経生理頻出。Ia求心+α運動ニューロンが鍵。",
    whyOtherChoicesAreWrong: [
      "(正解)Ia求心+α運動ニューロン",
      "Ib(GTO)は別経路",
      "皮膚→大脳は別経路",
      "意識経路は経ない",
    ],
    trapPoint: "Ia=伸張反射、Ib=GTO反射の区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["伸張反射", "筋紡錘", "Ia"],
    tags: ["flexibility", "physiology_advanced"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-785",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "SMART目標の進捗評価で『中間時点で50%しか達成できていない』場合、最も妥当な対応はどれか。",
    choices: [
      "計画の前提を見直し、阻害要因を特定して残期間の到達可能性に応じてプラン調整または目標再設計する",
      "達成できそうにないので目標を諦める",
      "強引に倍量実施を指示する",
      "問題ないことにして当初プランを継続する",
    ],
    correctIndex: 0,
    explanationElementary:
      "半分しかいけてなかったら、原因を探して、残りで間に合うように計画を変えるか、目標自体を見直すかを選ぶ。",
    explanationTrainer:
      "中間未達対応はプラン前提の見直し→阻害要因特定→残期間での到達可能性吟味→プラン調整(頻度/強度/サポート)または目標再設計が標準。即時諦め・倍量強要・問題視せず継続は学習機会と継続性を毀損する。",
    explanationExam:
      "目標管理頻出。途中評価の意義。",
    whyOtherChoicesAreWrong: [
      "(正解)前提見直し+プラン調整/再設計",
      "即時諦めは自己効力感低下",
      "倍量強要は損傷リスク",
      "問題視せず継続は同じ結果を生む",
    ],
    trapPoint: "『気合いで挽回』が選択肢にない理由。客観的な要因分析が要。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "中間評価"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-786",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "クライアントの個人情報(健康履歴・連絡先・体組成データ)の取り扱いとして最も適切なものはどれか。",
    choices: [
      "目的限定での収集・必要最小限保持・施錠/暗号化保管・本人同意のない第三者開示禁止を徹底する",
      "ジムスタッフ全員に共有してチームでサポートする",
      "他のクライアントの参考になるよう匿名化せず共有する",
      "SNSで成果として個別データを公開する",
    ],
    correctIndex: 0,
    explanationElementary:
      "個人情報は『必要な人だけ・必要な期間だけ・安全に保管』が原則。本人の許可なしに広げない。",
    explanationTrainer:
      "個人情報保護法・関連倫理規程の標準は目的限定・最小取得・安全管理(施錠/暗号化)・第三者提供の本人同意取得。スタッフ全共有・匿名化なし共有・SNS公開はいずれも違法または倫理違反のリスク。",
    explanationExam:
      "個人情報頻出。最小取得+安全管理+同意の3点。",
    whyOtherChoicesAreWrong: [
      "(正解)目的限定+最小+安全+同意",
      "全員共有は最小取得原則違反",
      "未匿名共有は同意違反",
      "SNS公開は同意違反",
    ],
    trapPoint: "『役立つから』が同意取得を省略する理由にならない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["個人情報", "守秘"],
    tags: ["legal_ethics"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-787",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "スポッターが介入するタイミングとして最も適切なものはどれか。",
    choices: [
      "リフター本人の挙上速度が著しく低下した『真の限界局面』、または事前合意の支援要請が出た時",
      "重量に関わらず毎レップ介入する",
      "1RM挑戦の1レップ目から介入する",
      "リフターが疲れていそうな表情を見せた瞬間",
    ],
    correctIndex: 0,
    explanationElementary:
      "補助は『本当にもう上がらない』か『助けて』の合図が出てから。早すぎる補助はトレーニングにならない。",
    explanationTrainer:
      "スポット介入のタイミングは挙上速度急減=真の限界局面、または事前合意の支援要請が出た時。表情ベースの早期介入は刺激を損ない、毎レップ介入はトレーニングを成立させない。",
    explanationExam:
      "スポッティング技術頻出。介入閾値の判断。",
    whyOtherChoicesAreWrong: [
      "(正解)真の限界 or 合意要請",
      "毎レップ介入は過剰",
      "1RM 1レップ目介入は不要",
      "表情ベース早期介入は不適",
    ],
    trapPoint: "親切心が過剰補助を生む。刺激を尊重する。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッティング", "介入タイミング"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-788",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "オーバーロード原則・特異性原則・漸進性原則・個別性原則のうち、『現状より少しだけ高い負荷を与え続けることで適応を引き出す』原則はどれか。",
    choices: [
      "オーバーロード原則",
      "特異性原則",
      "漸進性原則",
      "個別性原則",
    ],
    correctIndex: 0,
    explanationElementary:
      "『今より少し重く・多く』を続けることで体が強くなる。これがオーバーロード(過負荷)の原則。",
    explanationTrainer:
      "オーバーロード原則は現状を上回る刺激により適応を引き出す原則。漸進性は『どの速度で』の側面、特異性は『何に応じた』適応、個別性は『誰に』の側面で異なる概念。",
    explanationExam:
      "トレーニング原則頻出。各原則の独立した意味を区別。",
    whyOtherChoicesAreWrong: [
      "(正解)オーバーロード",
      "特異性は適応の方向性",
      "漸進性は変化速度",
      "個別性は対象個人差",
    ],
    trapPoint: "原則名と内容のズレを生まない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["オーバーロード原則", "適応"],
    tags: ["physiology", "program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-789",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "筋肥大目的(8-12RM)・筋力目的(1-5RM)・持久力目的(15+RM)それぞれの推奨セット間休息時間の組み合わせとして最も妥当なものはどれか。",
    choices: [
      "肥大:30-90秒、筋力:2-5分、持久:30秒以下〜短め",
      "肥大:5分、筋力:30秒、持久:10分",
      "全目的とも10分以上",
      "全目的とも10秒以下",
    ],
    correctIndex: 0,
    explanationElementary:
      "重い目的(筋力)は長く休む(2〜5分)、軽い目的(持久力)は短く休む(30秒以下)、肥大はその中間(30〜90秒)。",
    explanationTrainer:
      "NSCAガイドライン的にRM域と休息時間の対応は筋力(1-5RM)2-5分、肥大(8-12RM)30秒-90秒、持久(15+RM)30秒以下〜短めが標準。代謝ストレス vs ATP-PCr回復のバランス。",
    explanationExam:
      "セット間休息頻出。目的との対応を覚える。",
    whyOtherChoicesAreWrong: [
      "(正解)目的別休息",
      "数値が逆転で誤り",
      "全目的10分以上は過剰",
      "全目的10秒以下は不足",
    ],
    trapPoint: "『短い休息=効果大』ではない。目的との整合が要。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["セット間休息", "RM"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-790",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question:
      "クライアントが『プロテインを飲むと太る』と懸念を示した。CPTとして最も適切な説明はどれか。",
    choices: [
      "プロテインはエネルギー源(タンパク質4kcal/g)であり総摂取カロリーに含まれる。総量を超えれば体重増、超えなければ太らない",
      "プロテインはカロリーがなく一切太らない",
      "プロテインは脂肪より太りやすい",
      "プロテインは飲んだ瞬間に筋肉になる",
    ],
    correctIndex: 0,
    explanationElementary:
      "プロテインは『太る・太らない』のもとではなく、1日のカロリー全体で決まる。",
    explanationTrainer:
      "プロテイン=タンパク質補助食品。タンパク質1g=4kcalで総エネルギー収支の一部。総摂取が消費を上回れば体重増、下回れば減少。プロテイン単独で太る/太らないという表現は不正確。",
    explanationExam:
      "栄養頻出。総エネルギー収支の原則。",
    whyOtherChoicesAreWrong: [
      "(正解)総量次第",
      "カロリーゼロは誤り",
      "脂肪より太りやすいは誤り(脂肪9kcal/g)",
      "瞬時に筋肉になるは誤り",
    ],
    trapPoint: "『何を食べた』より『総量×成分』で考える。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プロテイン", "エネルギー収支"],
    tags: ["nutrition", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-791",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "client_response",
    question:
      "高齢クライアントから『マッサージは保険適用ですか?』と質問された。CPTとして最も適切な対応はどれか。",
    choices: [
      "CPTは医療類似行為の業務範囲外であることを伝え、必要に応じて医師・あん摩マッサージ指圧師などの該当国家資格者へ案内する",
      "保険適用範囲を独自に説明する",
      "保険請求の代行を申し出る",
      "マッサージは無関係として無視する",
    ],
    correctIndex: 0,
    explanationElementary:
      "保険のことやマッサージの仕事はトレーナーの専門外。必要なら本物の資格を持っている人を紹介する。",
    explanationTrainer:
      "CPTはマッサージ・施術系医療類似行為のスコープ外。保険適用範囲の説明や請求代行は越境・違法行為のリスク。該当国家資格者(あん摩マッサージ指圧師等)・医療機関への案内が適切。",
    explanationExam:
      "スコープ頻出。資格と業務範囲の対応。",
    whyOtherChoicesAreWrong: [
      "(正解)スコープ外明示+紹介",
      "独自説明は越境",
      "請求代行は違法リスク",
      "無視は誠実対応欠如",
    ],
    trapPoint: "『近い分野=詳しい』と思って越境しない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スコープ", "医療類似行為"],
    tags: ["legal_ethics", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-792",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "閉経後女性クライアントへの運動処方として、骨密度維持の観点で最も推奨される構成はどれか。",
    choices: [
      "中-高負荷レジスタンス+体重負荷型運動(ジャンプ含む)+栄養(Ca・ビタミンD・タンパク質)+医師連携",
      "ストレッチのみを継続する",
      "水中運動のみで体重負荷を完全に避ける",
      "完全休息で骨を保護する",
    ],
    correctIndex: 0,
    explanationElementary:
      "閉経後は骨が弱くなりやすい。重さを支える運動や軽くジャンプする運動、カルシウム・ビタミンD・タンパク質を組み合わせると骨を守りやすい。",
    explanationTrainer:
      "閉経後骨密度維持には中-高負荷レジスタンス+体重支持・衝撃要素(ジャンプ・ステップ)+栄養(Ca・VD・タンパク質)の複合介入が推奨。骨折既往・薬剤使用例は医師連携必須。水中運動のみ・ストレッチのみ・完全休息では骨密度維持効果は限定的。",
    explanationExam:
      "閉経後女性・骨粗鬆症予防頻出。複合介入の重要性。",
    whyOtherChoicesAreWrong: [
      "(正解)複合介入+医療連携",
      "ストレッチのみは不十分",
      "水中のみは骨密度刺激不足",
      "休息は骨密度低下を促す",
    ],
    trapPoint: "『高齢=低負荷』ではない。骨刺激は適切に必要。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["閉経後", "骨密度"],
    tags: ["female_bodymake", "special_pop", "program_design"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-793",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "ベントオーバーロウで広背筋・僧帽筋中部下部への刺激を最大化する技術的ポイントとして最も適切なものはどれか。",
    choices: [
      "ヒップヒンジで体幹をやや前傾固定し、肩甲骨後退・下制を先行させ、肘を後方へ引き切る",
      "腰を丸めて引きやすくする",
      "上体を立てて引く",
      "肘を曲げる動作だけで完結させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "背中の真ん中に効かせるには、お辞儀の角度を保って、肩甲骨を寄せながら肘を後ろに引く。",
    explanationTrainer:
      "ヒンジで前傾固定+肩甲骨後退・下制先行+肘後方引き切りが標準。腰部屈曲(丸まり)は損傷リスク、上体起こしは負荷ベクトルが背中から逸脱、肘曲げのみは上腕二頭筋優位代償。",
    explanationExam:
      "種目分析頻出。引く種目の主働筋と代償。",
    whyOtherChoicesAreWrong: [
      "(正解)ヒンジ+肩甲骨+肘後方",
      "腰丸めは損傷リスク",
      "上体起こしは負荷ベクトル逸脱",
      "肘曲げのみは二頭筋代償",
    ],
    trapPoint: "『引く=腕の力』と思わず肩甲骨主導で。",
    relatedMuscles: ["広背筋", "僧帽筋中下部", "脊柱起立筋"],
    relatedExercises: ["ベントオーバーロウ"],
    relatedTerms: ["ヒップヒンジ", "肩甲骨後退"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-794",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "肩関節モビリティ改善目的のドリル選定として、最も特異性の高い組み合わせはどれか。",
    choices: [
      "壁スライド(肩甲骨上方回旋)+大胸筋ドアウェイストレッチ+胸椎回旋モビリティ",
      "ハムストリングスストレッチのみ",
      "腰部回旋のみ",
      "腓腹筋ストレッチのみ",
    ],
    correctIndex: 0,
    explanationElementary:
      "肩の動きをよくしたいなら『肩甲骨を上に回す動き』『胸筋を伸ばす』『背骨をひねる』の3つを組み合わせる。",
    explanationTrainer:
      "肩関節モビリティは肩甲胸郭(壁スライド)+大胸筋柔軟性(ドアウェイ)+胸椎回旋の三要素複合介入で特異的に改善する。下肢単独ストレッチは肩関節モビリティに対する特異性を欠く。",
    explanationExam:
      "特異性原則の応用頻出。対象部位への直接介入が要。",
    whyOtherChoicesAreWrong: [
      "(正解)肩特異ドリル複合",
      "ハム単独は対象違い",
      "腰部回旋単独は不十分",
      "腓腹筋単独は対象違い",
    ],
    trapPoint: "『何でもストレッチで良くなる』ではない。対象特異性を持つ。",
    relatedMuscles: ["大胸筋", "前鋸筋", "僧帽筋下部"],
    relatedExercises: [],
    relatedTerms: ["肩関節モビリティ", "壁スライド"],
    tags: ["flexibility", "program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-795",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "クライアントが目標を達成した直後、次の目標設計について最も妥当な対応はどれか。",
    choices: [
      "達成を称え、本人の意欲・価値観の変化を傾聴した上で、新たなSMART目標を共同設計する",
      "達成と同時に契約終了を促す",
      "もっと過激な目標を一方的に提示する",
      "達成は問題視せず通常メニューを継続する",
    ],
    correctIndex: 0,
    explanationElementary:
      "目標を達成したら、まず喜び合って、次に『今度は何を目指したい?』を一緒に作る。",
    explanationTrainer:
      "達成後対応は称賛+本人の価値観確認+新目標共同設計が標準。契約終了の促し・一方的過激目標・現状維持はクライアントの自己決定権・継続性を毀損する。",
    explanationExam:
      "目標管理頻出。達成後の再設計が継続の鍵。",
    whyOtherChoicesAreWrong: [
      "(正解)称賛+傾聴+共同設計",
      "契約終了促しは越境",
      "一方的目標は自己決定権侵害",
      "現状維持はモチベーション低下",
    ],
    trapPoint: "『達成=ゴール』ではなく、新しいSMARTの始まり。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["SMART", "目標達成後"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-796",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "CPTがクライアントに『パーソナルブランド向上のため証言』を依頼する場合、最も適切な手続きはどれか。",
    choices: [
      "用途・媒体・期間・取り下げ条件を明示し書面/明確な記録での同意を取得、報酬有無や利益相反も明示する",
      "口頭で軽く頼んで進める",
      "他のクライアントの証言を捏造する",
      "断る選択肢は与えない",
    ],
    correctIndex: 0,
    explanationElementary:
      "お客さんに『感想を載せていい?』と頼むときは、どこに・どのくらい・何を載せるかを明確にして、断る自由も保つ。",
    explanationTrainer:
      "クライアント証言の収集・利用は肖像権・プライバシー・利益相反の観点で書面/記録ある同意+取り下げ条件+報酬有無の明示が標準。口頭軽依頼・捏造・拒否権剥奪はいずれも倫理違反のリスク。",
    explanationExam:
      "倫理・マーケティング頻出。同意取得の手続き。",
    whyOtherChoicesAreWrong: [
      "(正解)書面同意+利益相反明示",
      "口頭は不十分",
      "捏造は倫理違反",
      "拒否権剥奪は強要に該当",
    ],
    trapPoint: "『仲が良いから断られない』を前提にしない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["証言", "肖像権", "利益相反"],
    tags: ["legal_ethics"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-797",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "スポット時に複数スポッターを配置すべき状況として最も妥当なものはどれか。",
    choices: [
      "極めて高重量のバーベルスクワット・ベンチプレスでパワーケージ非使用時など、1人では物理的に止めきれないと判断される時",
      "クライアントが軽い重量で初心者の時",
      "クライアントが調子の良い時",
      "ジムが空いている時",
    ],
    correctIndex: 0,
    explanationElementary:
      "重すぎて1人では止められない種目のときだけ、複数のスポッターをつける。普段は1人で十分。",
    explanationTrainer:
      "複数スポッター配置は高重量で1人介入が物理的に困難な状況(高重量スクワット・ベンチでセーフティ非完備時)で適応。軽量・初心者・好調時・空きジムは複数配置の根拠にならない。",
    explanationExam:
      "スポッティング頻出。複数配置の適応判断。",
    whyOtherChoicesAreWrong: [
      "(正解)高重量+物理限界時",
      "軽量初心者は1人で十分",
      "好調時は複数配置の理由にならない",
      "空きジムは配置理由ではない",
    ],
    trapPoint: "『多ければ安全』ではない。判断基準は物理的限界。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッティング", "複数スポッター"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-798",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "筋繊維タイプ(I型・IIa型・IIx型)の特性として最も正しい組み合わせはどれか。",
    choices: [
      "I型=遅筋・有酸素優位・疲労耐性、IIa型=速筋酸化型・中間特性、IIx型=速筋解糖優位・高出力・易疲労",
      "I型=高出力・易疲労、IIx型=遅筋・疲労耐性",
      "全タイプとも同じ特性",
      "IIa型のみが酸素を使う",
    ],
    correctIndex: 0,
    explanationElementary:
      "I型は『長く動ける遅い筋』、IIxは『短く爆発する速い筋』、IIaはその中間。",
    explanationTrainer:
      "I型=遅筋・酸化系優位・疲労耐性・低出力。IIa型=速筋酸化型・中間特性・トレーニングで適応しやすい。IIx型=速筋解糖優位・高出力・易疲労。割合は遺伝+トレーニング刺激で変化する。",
    explanationExam:
      "筋線維頻出。3タイプの特性区別。",
    whyOtherChoicesAreWrong: [
      "(正解)I・IIa・IIxの典型特性",
      "対応関係が逆",
      "同特性は誤り",
      "I型も酸素を使う",
    ],
    trapPoint: "『遅筋=弱い』ではない。役割が違う。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["筋線維", "I型", "II型"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-799",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "ボリューム(セット数×レップ数×負荷)が過剰になることのデメリットとして最も妥当なものはどれか。",
    choices: [
      "回復不足によるパフォーマンス低下・損傷リスク増大・オーバートレーニング徴候の出現",
      "必ず筋肥大が最大化する",
      "睡眠の質が必ず向上する",
      "回復が早まる",
    ],
    correctIndex: 0,
    explanationElementary:
      "やりすぎると、回復が追いつかず、力が落ちたり、怪我したりする。",
    explanationTrainer:
      "ボリューム過剰は回復不足→パフォーマンス低下・怪我リスク↑・オーバートレーニング徴候(疲労遷延・睡眠障害・気分変動・パフォーマンス停滞)。MAV(最大適応ボリューム)と個別差を考慮した処方が必要。",
    explanationExam:
      "ボリューム頻出。最適点と過剰の境界。",
    whyOtherChoicesAreWrong: [
      "(正解)回復不足+リスク",
      "肥大最大化保証はない",
      "睡眠向上保証はない",
      "回復は遅れる",
    ],
    trapPoint: "『多い=効く』ではない。最適点を超えるとマイナス。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ボリューム", "オーバートレーニング", "MAV"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-800",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "クライアントから『水分はどれくらい摂れば良いか』と質問された。CPTとして最も妥当な回答はどれか。",
    choices: [
      "一律値ではなく体重・運動量・気温・発汗量・尿色を組み合わせた個別化指針(目安1日30-40ml/kg+発汗補填)を提示する",
      "1日2Lと一律に決めて全員に適用する",
      "喉が乾いたときだけ飲めば良いと伝える",
      "水分摂取は不要と伝える",
    ],
    correctIndex: 0,
    explanationElementary:
      "水分量は人によって違う。体重×30〜40ml/日が目安で、汗をかいた分は追加する。尿の色も参考に。",
    explanationTrainer:
      "水分必要量は体重・代謝率・気温・発汗・運動強度に依存。一律2Lは誤解。目安は1日30-40ml/kg+運動中発汗補填+尿色チェック(淡黄色を維持)。脱水・水中毒のいずれも避ける個別化が原則。",
    explanationExam:
      "栄養・水分頻出。個別化と尿色指標。",
    whyOtherChoicesAreWrong: [
      "(正解)個別化指針",
      "一律2Lは個別性無視",
      "口渇のみは脱水進行後のサイン",
      "不要は誤り",
    ],
    trapPoint: "『一律基準』を独立した正答にしない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["水分摂取", "個別化"],
    tags: ["nutrition", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-801",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "client_response",
    question:
      "高血圧薬(β遮断薬)を服用しているクライアントへの運動処方時の注意として最も妥当なものはどれか。",
    choices: [
      "心拍数応答が抑制されるためHR単独で強度判定せず、RPE(主観的運動強度)を併用する",
      "心拍数だけで強度を判定する",
      "薬を一時的にやめさせる",
      "強度を関係なく最大化する",
    ],
    correctIndex: 0,
    explanationElementary:
      "血圧の薬の中には心拍数を抑えるものがある。心拍数だけでなく『きつさ感(RPE)』も合わせて見る。",
    explanationTrainer:
      "β遮断薬は心拍数応答を抑制するためHRR/HRmax単独での強度処方は不正確になる。RPE(Borg6-20または0-10)併用が標準。服薬中断指示はスコープ外。",
    explanationExam:
      "薬剤×運動頻出。β遮断薬の心拍応答抑制。",
    whyOtherChoicesAreWrong: [
      "(正解)RPE併用",
      "HR単独は不正確",
      "服薬中断はスコープ外",
      "最大化は危険",
    ],
    trapPoint: "『運動中も薬を続けて良い?』はCPT判断ではない。医師判断。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["β遮断薬", "RPE"],
    tags: ["special_pop", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-802",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "股関節における拮抗筋ペアの組み合わせとして最も正しいものはどれか。",
    choices: [
      "屈曲=腸腰筋、伸展=大殿筋・ハムストリングス",
      "屈曲=大殿筋、伸展=腸腰筋",
      "屈曲=大腿四頭筋、伸展=大腿四頭筋",
      "屈曲=広背筋、伸展=大胸筋",
    ],
    correctIndex: 0,
    explanationElementary:
      "股関節を前に曲げるのは腸腰筋、後ろに伸ばすのはお尻とハム。逆ではない。",
    explanationTrainer:
      "股関節屈曲主働=腸腰筋(大腰筋+腸骨筋)。股関節伸展主働=大殿筋+ハムストリングス。拮抗関係を逆に覚えないよう注意。",
    explanationExam:
      "解剖頻出。股関節主働拮抗の基本。",
    whyOtherChoicesAreWrong: [
      "(正解)腸腰筋 vs 大殿筋・ハム",
      "対応関係が逆",
      "大腿四頭筋は膝伸展主働",
      "広背筋・大胸筋は上肢",
    ],
    trapPoint: "『大腿四頭筋=股関節屈曲』は誤り(大腿直筋は二関節筋として補助的)。",
    relatedMuscles: ["腸腰筋", "大殿筋", "ハムストリングス"],
    relatedExercises: [],
    relatedTerms: ["股関節屈曲", "股関節伸展"],
    tags: ["anatomy"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-803",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "ケトルベルスイング(ハードスタイル)で股関節伸展のエクスプローシブ性を最大化する技術的ポイントとして最も適切なものはどれか。",
    choices: [
      "ヒップヒンジで荷重を引き戻す→爆発的股関節伸展+臀部スクイーズで腕を振り上げる(腕の力で振らない)",
      "ベルを腕の力で上に持ち上げる",
      "膝を深く曲げてスクワット動作で立ち上がる",
      "上体を反らせて勢いを作る",
    ],
    correctIndex: 0,
    explanationElementary:
      "ケトルベルスイングは『腕で持ち上げる』のではなく、お尻の力で『鞭のように振る』動き。",
    explanationTrainer:
      "ハードスタイルスイングはヒンジ(後方荷重移動)→爆発的股関節伸展+臀部スクイーズ→反作用で腕が前方軌道を描く運動連鎖。腕主導・スクワット動作・腰椎過伸展はいずれも狙いの伸展パワー出力と異なる。",
    explanationExam:
      "種目分析頻出。スイングは股関節主導・腕は受動。",
    whyOtherChoicesAreWrong: [
      "(正解)ヒンジ+爆発伸展",
      "腕で持ち上げは誤り",
      "スクワット動作は別種目",
      "腰椎過伸展はリスク",
    ],
    trapPoint: "『腕の運動に見える=腕の力』ではない。下半身の鞭運動の伝播。",
    relatedMuscles: ["大殿筋", "ハムストリングス"],
    relatedExercises: ["ケトルベルスイング"],
    relatedTerms: ["ヒップヒンジ", "ハードスタイル"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-804",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "可動域(ROM)に影響する内的因子と外的因子の組み合わせとして最も正しいものはどれか。",
    choices: [
      "内的=関節構造・年齢・筋緊張・神経筋制御、外的=温度・服装・タイミング",
      "内的=外気温、外的=遺伝",
      "全要因は内的のみで決まる",
      "ROMは個人差がない",
    ],
    correctIndex: 0,
    explanationElementary:
      "体の柔らかさは『その人の作り』だけでなく、『気温』や『その時間の体の温まり具合』にも左右される。",
    explanationTrainer:
      "ROMの内的因子=関節構造(骨形態・関節包・靭帯)・年齢・筋緊張・神経筋制御。外的因子=環境温度(高温で改善)・服装(可動域妨害有無)・タイミング(早朝低下・夕方ピーク傾向)。両者の組み合わせで計測値が変動。",
    explanationExam:
      "ROM評価頻出。測定条件統制の重要性。",
    whyOtherChoicesAreWrong: [
      "(正解)内外の両因子",
      "対応関係が逆",
      "外的要因も影響",
      "個人差は大きい",
    ],
    trapPoint: "同じ人でも測定条件で値が変わる前提。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ROM", "柔軟性要因"],
    tags: ["flexibility", "assessment"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-805",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "クライアントが行動契約(behavior contract)を結ぶ際、最も妥当な要素設計はどれか。",
    choices: [
      "目標行動・期間・進捗確認方法・自己報酬/支援・修正条件を明文化し、本人が主体的にサインする",
      "罰則のみを定めて契約する",
      "トレーナー側が一方的に決めて押し付ける",
      "口頭のみで明文化しない",
    ],
    correctIndex: 0,
    explanationElementary:
      "目標を達成するための約束は『何を・いつまで・どう確認するか・ご褒美・困ったときの調整』を全部書いて、本人がサインするのがいい。",
    explanationTrainer:
      "行動契約は目標行動の明確化+期間+進捗確認方法+自己報酬/サポート+修正条件の明文化が標準。本人主体のサインが内発化を強化。罰則のみ・押し付け・口頭のみは行動変容理論に整合しない。",
    explanationExam:
      "行動契約頻出。主体性を保つ要素設計。",
    whyOtherChoicesAreWrong: [
      "(正解)主体的明文契約",
      "罰則のみは恐怖駆動で持続しにくい",
      "押し付けは内発化を妨げる",
      "口頭のみは曖昧",
    ],
    trapPoint: "『契約=縛る』ではなく『主体性を強化する道具』。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["行動契約", "行動変容"],
    tags: ["smart_goal", "client_response"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-806",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "クライアントがCPTに『今度の試合の禁止物質リストを確認してほしい』と依頼してきた。最も適切な対応はどれか。",
    choices: [
      "アンチドーピング機関の公的情報源を案内し、最終判断は競技団体・医師・スポーツファーマシストに確認するよう促す",
      "CPTが独自に禁止/許可を判定する",
      "サプリメントを販売目的で推奨する",
      "全成分が安全と保証する",
    ],
    correctIndex: 0,
    explanationElementary:
      "ドーピング禁止物質の確認は専門の人(スポーツファーマシスト等)の仕事。トレーナーは公的情報を案内する。",
    explanationTrainer:
      "禁止物質判定はWADA/JADA等の公的リスト確認+スポーツファーマシスト・医師の専門判断がスコープ。CPTが独自判定・販売推奨・安全保証はいずれも越境・リスク。",
    explanationExam:
      "アンチドーピング頻出。スコープと連携先。",
    whyOtherChoicesAreWrong: [
      "(正解)公的情報案内+専門家紹介",
      "独自判定はスコープ外",
      "販売推奨は利益相反",
      "全成分安全保証は不可能",
    ],
    trapPoint: "『よく知っているつもり』が違反を生む。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["アンチドーピング", "スコープ"],
    tags: ["legal_ethics"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-807",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "スポット中に自分自身が腰背部痛を発症した場合、CPTとして最も適切な対応はどれか。",
    choices: [
      "セッションを安全に中断・クライアントに状況を説明し、痛みの評価と必要に応じた医療相談を行う",
      "痛みを隠して継続する",
      "クライアントを置いて急に帰る",
      "クライアントに代わりにスポットをやらせる",
    ],
    correctIndex: 0,
    explanationElementary:
      "補助中に自分が痛めたら、隠さずに止める。クライアントに事情を伝えてセッションを安全に区切る。",
    explanationTrainer:
      "CPT自身の急性疼痛発症時はセッション安全中断+クライアント説明+評価+必要時医療相談が標準。痛み隠匿継続は二次事故リスク、置き去り・代理依頼は職業倫理違反。",
    explanationExam:
      "スポッティング・倫理頻出。CPT自身の安全管理も重要。",
    whyOtherChoicesAreWrong: [
      "(正解)中断+説明+評価",
      "隠匿継続は二次リスク",
      "置き去りは無責任",
      "代理依頼は不適切",
    ],
    trapPoint: "『プロ意識=痛みを我慢』ではない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッティング", "自己安全管理"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-808",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "term",
    question:
      "持久系運動における脂質と糖質の利用比率について、運動強度の上昇とともに最も妥当な変化はどれか。",
    choices: [
      "低強度では脂質寄与が高く、強度が上がるにつれ糖質寄与が増大する(クロスオーバーポイント)",
      "強度に関係なく脂質のみ使う",
      "強度に関係なく糖質のみ使う",
      "強度が上がるほど脂質寄与が増大する",
    ],
    correctIndex: 0,
    explanationElementary:
      "ゆっくり動くときは脂肪が主役、強くなるほど糖質が主役になっていく。",
    explanationTrainer:
      "運動強度の上昇とともに脂質→糖質寄与が増大するクロスオーバーパターンが知られている。低強度=脂質優位、中-高強度=糖質優位。グリコーゲン枯渇が長時間運動の限界因子。",
    explanationExam:
      "代謝頻出。クロスオーバー概念。",
    whyOtherChoicesAreWrong: [
      "(正解)クロスオーバー",
      "脂質のみは誤り",
      "糖質のみは誤り",
      "逆方向は誤り",
    ],
    trapPoint: "『有酸素=脂肪燃焼』だけではなく強度依存。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クロスオーバーポイント", "脂質代謝"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-809",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "デロード(意図的負荷低減週)の主目的として最も妥当なものはどれか。",
    choices: [
      "中枢神経系・結合組織の回復と次フェーズへの適応最大化",
      "永久的な強度低下",
      "クライアントの怠慢容認",
      "完全休息と同じ意味",
    ],
    correctIndex: 0,
    explanationElementary:
      "デロード週は『わざと軽くして回復させる週』。次の伸びを大きくするために前向きに使う。",
    explanationTrainer:
      "デロードはCNS疲労蓄積・結合組織ストレス蓄積を解消し次フェーズの適応最大化を狙う計画的低強度週。4-8週ごとに1週設定が典型。怠慢容認・永久低下・完全休息とは概念区別。",
    explanationExam:
      "ピリオダイゼーション頻出。デロードの位置づけ。",
    whyOtherChoicesAreWrong: [
      "(正解)CNS+結合組織回復",
      "永久低下ではない",
      "怠慢容認ではない",
      "完全休息ではない",
    ],
    trapPoint: "『軽い=サボり』のメンタル抵抗を超えて計画的に。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["デロード", "ピリオダイゼーション"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-810",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "クライアントから『運動前の食事はどうすればいいか』と質問された。CPTとして最も妥当な回答はどれか。",
    choices: [
      "運動形式・強度・時間・個人の消化耐性に応じて、運動1-3時間前に消化しやすい炭水化物+少量タンパク質を目安に提案する",
      "運動直前に大量の高脂肪食を取らせる",
      "運動前は絶食を厳守させる",
      "全クライアントで一律の食事内容を提供する",
    ],
    correctIndex: 0,
    explanationElementary:
      "運動前のごはんは『運動の内容』と『その人のおなかの強さ』で変える。1〜3時間前に消化しやすい炭水化物が基本。",
    explanationTrainer:
      "運動前栄養は形式・強度・時間・個人の消化耐性に依存。一般推奨は1-3時間前に消化容易な炭水化物+少量タンパク質。高脂肪食直前・絶食強要・一律基準は個別性を欠く。",
    explanationExam:
      "競技栄養頻出。個別化+消化耐性。",
    whyOtherChoicesAreWrong: [
      "(正解)個別化+1-3時間前",
      "高脂肪直前は消化負担大",
      "絶食強要はパフォーマンス低下",
      "一律基準は不適",
    ],
    trapPoint: "『運動前=何も食べない』は誤り。タイミングと内容で。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["運動前栄養"],
    tags: ["nutrition"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-811",
    chapterId: "c-13",
    lessonId: "l-13-2",
    type: "term",
    question:
      "体組成評価の方法として、現場で最も簡便かつ実用的に用いられる方法と、注意点の組み合わせはどれか。",
    choices: [
      "生体電気インピーダンス(BIA)・水分状態・食事・温度等の条件で誤差が出るため標準化が必要",
      "DEXAスキャン・ジムで一日中誰でも自由に使用",
      "皮下脂肪厚法・全く誤差がない",
      "見た目評価・100%の正確性",
    ],
    correctIndex: 0,
    explanationElementary:
      "BIAは現場でよく使う体組成計。水分量や食事・温度で値がぶれるので、毎回同じ条件で測ることが大事。",
    explanationTrainer:
      "BIAは導電性指標から体組成を推定する簡便機器。水分状態・食事・温度・運動直後の血流変化等で誤差が出るため標準条件(早朝・空腹・排尿後・無運動状態等)での測定が必要。DEXAは黄金標準だが現場簡便ではない。",
    explanationExam:
      "体組成評価頻出。各手法の限界。",
    whyOtherChoicesAreWrong: [
      "(正解)BIA+条件統制",
      "DEXAは医療機器で自由使用ではない",
      "皮下脂肪厚も誤差あり",
      "見た目は客観的評価ではない",
    ],
    trapPoint: "『測定値=絶対値』ではない。経時変化を見る指標に。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["BIA", "体組成"],
    tags: ["assessment"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-812",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "妊娠中・産後クライアントへの腹直筋離開(rectus diastasis)対応として、最も妥当な初期方針はどれか。",
    choices: [
      "強い体幹屈曲・腹圧の急激上昇種目を避け、深層体幹(腹横筋・骨盤底)優先のリハ的アプローチを医療連携下で行う",
      "クランチを高ボリュームで行う",
      "ヘビーデッドリフトを最優先で行う",
      "体幹トレを完全に中止する",
    ],
    correctIndex: 0,
    explanationElementary:
      "産後におなかの真ん中が縦に開く『腹直筋離開』は、まず深層の体幹からゆっくり戻す。クランチや重いデッドリフトは後回し。",
    explanationTrainer:
      "腹直筋離開対応は強屈曲・急激IAP上昇種目を避け、腹横筋・骨盤底筋・呼吸を中心とした深層体幹再教育→段階的に動作負荷追加が原則。医療連携下で評価・進捗管理を行う。完全中止は機能維持を妨げる。",
    explanationExam:
      "女性指導・産後頻出。安全配慮+段階的復帰。",
    whyOtherChoicesAreWrong: [
      "(正解)深層体幹優先",
      "クランチ高ボリュームは離開悪化リスク",
      "ヘビーデッドリフト最優先は不適",
      "完全中止は機能維持を妨げる",
    ],
    trapPoint: "『お腹を引き締める=クランチ』とすぐ結びつけない。",
    relatedMuscles: ["腹横筋", "骨盤底筋", "腹直筋"],
    relatedExercises: [],
    relatedTerms: ["腹直筋離開", "産後"],
    tags: ["female_bodymake", "special_pop", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-813",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "膝関節の機能解剖において、屈曲時にスクリューホーム機構(終末伸展時の外旋ロック解除)に関与する重要構造はどれか。",
    choices: [
      "膝窩筋(屈曲開始時に脛骨を内旋させ伸展ロックを解除)",
      "大腿四頭筋(膝伸展のみ担当)",
      "腓腹筋(足関節底屈のみ担当)",
      "縫工筋(股関節屈曲のみ担当)",
    ],
    correctIndex: 0,
    explanationElementary:
      "膝は伸びきると少しねじれてロックされる。膝の裏の小さな膝窩筋がそのロックを外して曲げ始める。",
    explanationTrainer:
      "膝関節伸展終末で脛骨が大腿骨に対して外旋しスクリューホーム機構によりロック。屈曲開始時に膝窩筋(popliteus)が脛骨内旋させロックを解除する役割。大腿四頭筋・腓腹筋・縫工筋は別機能。",
    explanationExam:
      "膝バイオメカ頻出。膝窩筋の機能。",
    whyOtherChoicesAreWrong: [
      "(正解)膝窩筋",
      "大腿四頭筋は伸展のみ",
      "腓腹筋は足関節底屈",
      "縫工筋は股関節屈曲",
    ],
    trapPoint: "小さい筋肉だが機能特異性が高い。見逃さない。",
    relatedMuscles: ["膝窩筋"],
    relatedExercises: [],
    relatedTerms: ["スクリューホーム", "膝窩筋"],
    tags: ["anatomy_advanced", "biomechanics"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-814",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "リカバリー戦略として、エビデンス強度が高いとされる介入の組み合わせはどれか。",
    choices: [
      "睡眠優先・適切な栄養補充・アクティブリカバリー・段階的負荷管理",
      "極端絶食+無酸素運動の延長",
      "睡眠時間を意図的に短縮する",
      "栄養を完全に絶って回復させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "回復で一番効くのは『よく寝る・しっかり食べる・軽く体を動かす・無理しない』。派手な裏技より基本が強い。",
    explanationTrainer:
      "リカバリーのエビデンス強度上位は睡眠最適化(7-9時間目安)+総エネルギー/タンパク質/水分の充足+低強度アクティブリカバリー+段階的負荷管理。冷水浴・マッサージ・サプリ等は補助的効果に留まる。",
    explanationExam:
      "リカバリー頻出。基本の徹底が最強。",
    whyOtherChoicesAreWrong: [
      "(正解)睡眠+栄養+アクティブ+管理",
      "絶食+延長運動は回復を阻害",
      "睡眠短縮は回復不能化",
      "栄養絶ちは回復不能化",
    ],
    trapPoint: "『最新の回復ツール』より『基本』。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["リカバリー", "睡眠"],
    tags: ["program_design", "physiology"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-815",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "クライアントの自己効力感(self-efficacy)を高めるアプローチとして最も妥当なものはどれか。",
    choices: [
      "達成可能な小目標を積み上げる→成功体験+具体的フィードバック+モデリング+励まし(言語的説得)を組み合わせる",
      "達成困難な大目標のみ提示する",
      "他者比較で自尊感情を下げる",
      "成功体験を意図的に与えない",
    ],
    correctIndex: 0,
    explanationElementary:
      "『できる気持ち』を育てるには、小さい成功を積み重ねる・具体的に褒める・お手本を見せる・励ますの組み合わせがいい。",
    explanationTrainer:
      "Banduraの自己効力感理論で主要源泉は遂行行動の成功体験・代理経験(モデリング)・言語的説得・情動的喚起。達成可能小目標の積み上げ+具体的FB+モデリング+励ましの併用が標準。困難目標単独・他者比較・体験剥奪は逆効果。",
    explanationExam:
      "自己効力感頻出。Bandura理論の応用。",
    whyOtherChoicesAreWrong: [
      "(正解)小目標+成功+FB+モデリング+説得",
      "困難単独は挫折リスク",
      "他者比較は自尊感情低下",
      "体験剥奪は理論に反する",
    ],
    trapPoint: "『高い目標で発奮させる』だけでは自己効力感は育たない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["自己効力感", "Bandura"],
    tags: ["client_response"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-816",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "CPTがクライアントから受領した個人健康情報を、引退・廃業時にどう扱うべきか。最も適切な対応はどれか。",
    choices: [
      "本人同意/法令ルールに従い適切な保存期間後にセキュアに廃棄、必要に応じて本人へ返却・移管する",
      "そのまま放置する",
      "個人的に持ち続けて記念にする",
      "他社に売却する",
    ],
    correctIndex: 0,
    explanationElementary:
      "やめるときも、お客さんの情報は『法律と本人の希望に従って、安全に処分するか返す』。",
    explanationTrainer:
      "個人情報の廃止/廃業時の取り扱いは本人同意・関連法令(個人情報保護法等)・施設規程に従い適切な保存期間後にセキュアに廃棄、または本人返却・移管が原則。放置・私物化・売却はいずれも違法または倫理違反。",
    explanationExam:
      "個人情報の終了時管理頻出。",
    whyOtherChoicesAreWrong: [
      "(正解)同意+法令+セキュア廃棄",
      "放置は流出リスク",
      "私物化は違法",
      "売却は重大違反",
    ],
    trapPoint: "『辞めれば責任なし』ではない。終了時こそ厳格に。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["個人情報", "廃業時管理"],
    tags: ["legal_ethics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-817",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "スポット中にバーが偶発的に床に落下した。クライアント・スポッター・周囲に外傷はないが、機材損傷の可能性がある。最も妥当な事後対応はどれか。",
    choices: [
      "セッションを安全に中断し機材点検・施設責任者に報告・必要時インシデント記録作成を行う",
      "なかったことにして継続する",
      "クライアントに責任を全面的に負わせる",
      "破損部分を自己修理して隠す",
    ],
    correctIndex: 0,
    explanationElementary:
      "ものを落としてしまったら、隠さずに止める・点検する・上の人に報告する・記録に残す。",
    explanationTrainer:
      "落下事案は外傷の有無に関わらず安全中断+機材点検+責任者報告+インシデント記録が標準。隠蔽・転嫁・自己修理は二次事故・法的リスク。",
    explanationExam:
      "インシデント対応頻出。記録の重要性。",
    whyOtherChoicesAreWrong: [
      "(正解)中断+点検+報告+記録",
      "隠蔽は二次リスク",
      "責任転嫁は不誠実",
      "自己修理隠蔽は重大リスク",
    ],
    trapPoint: "『大事故じゃないから』が記録漏れの理由にならない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["インシデント記録", "事後対応"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-818",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "ローイング系種目で『肘を体から離して引く』フォームが意図せず誘発する代償として最も妥当なものはどれか。",
    choices: [
      "三角筋後部優位+広背筋寄与の低下(背中の中心ではなく外側寄りの動員にシフト)",
      "広背筋への刺激が必ず増加する",
      "下肢への刺激が増加する",
      "腹直筋への刺激が増加する",
    ],
    correctIndex: 0,
    explanationElementary:
      "ローイングで肘が外に広がると、背中ど真ん中ではなく肩の後ろ側に効いてしまう。",
    explanationTrainer:
      "肘を体から離す引き(高肘ロウ形)は三角筋後部優位刺激+広背筋寄与低下のシフトを生む。背中中央域の発達狙いには肘体側引きが特異性高い。下肢・腹直筋は無関連。",
    explanationExam:
      "種目分析頻出。肘軌道で動員筋が変わる。",
    whyOtherChoicesAreWrong: [
      "(正解)三角筋後部優位シフト",
      "広背筋優位ではない",
      "下肢は無関連",
      "腹直筋は無関連",
    ],
    trapPoint: "『引けば背中』ではなく軌道で部位が変わる。",
    relatedMuscles: ["三角筋後部", "広背筋"],
    relatedExercises: ["ロウ"],
    relatedTerms: ["代償動作", "動員筋"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-819",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "ストレッチによる柔軟性向上のメカニズムとして、現エビデンスで最も有力な主要要因はどれか。",
    choices: [
      "ストレッチ耐性(感覚神経適応)の増大による許容ROM拡大",
      "筋繊維の物理的な永続的伸長",
      "骨の形状の永続的変化",
      "皮膚の永続的伸長",
    ],
    correctIndex: 0,
    explanationElementary:
      "ストレッチで柔らかくなる主な理由は『伸ばされた感覚に体が慣れる』こと。筋肉そのものが物理的に伸びるわけではない。",
    explanationTrainer:
      "近年のエビデンスでは柔軟性向上の主要因はストレッチ耐性(stretch tolerance)、つまり感覚神経適応による許容ROM拡大とされる。筋粘弾性の急性変化は短時間で復元、永続的形態変化は主因ではない。",
    explanationExam:
      "柔軟性機序頻出。古いモデルからの更新。",
    whyOtherChoicesAreWrong: [
      "(正解)感覚適応",
      "筋繊維永続伸長は誤り",
      "骨形状変化は誤り",
      "皮膚永続伸長は誤り",
    ],
    trapPoint: "『筋肉が伸びる』モデルは現エビデンスでは弱い。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ストレッチ耐性", "感覚適応"],
    tags: ["flexibility", "physiology_advanced"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-820",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "クライアントが『目標を秘密にしたい』と希望した場合、最も適切な対応はどれか。",
    choices: [
      "本人の意思を尊重し、共有範囲・記録の保管方法・連絡時の取り扱いを取り決める",
      "強制的に公開を促す",
      "他のスタッフに口頭で軽く伝える",
      "本人に無断でSNSに進捗をシェアする",
    ],
    correctIndex: 0,
    explanationElementary:
      "目標を秘密にしたい人には、その希望を尊重して、どこまでなら共有していいかを話し合う。",
    explanationTrainer:
      "目標の共有範囲はクライアント自己決定権の範囲。本人意思尊重+共有範囲・記録方法・連絡時取り扱いの明示的取り決めが標準。強制公開・無断共有・SNS発信はプライバシー侵害。",
    explanationExam:
      "プライバシー頻出。自己決定権の尊重。",
    whyOtherChoicesAreWrong: [
      "(正解)意思尊重+取り決め",
      "強制公開は侵害",
      "口頭共有も無断なら侵害",
      "SNS無断は重大侵害",
    ],
    trapPoint: "『応援したいから』が同意省略の理由にならない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プライバシー", "自己決定権"],
    tags: ["legal_ethics", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-821",
    chapterId: "c-17",
    lessonId: "l-17-2",
    type: "safety",
    question:
      "セッション中にクライアントが意識消失し、呼吸も認められない。直ちにすべき対応として最も適切な順序はどれか。",
    choices: [
      "周囲安全確認→反応・呼吸確認→緊急通報依頼・AED手配→直ちに胸骨圧迫(CPR)開始→AED到着次第装着・解析",
      "意識回復まで様子を見る",
      "水をかけて起こす",
      "クライアントを移動させてから通報",
    ],
    correctIndex: 0,
    explanationElementary:
      "意識・呼吸がない人を見たら、安全を確かめて・反応と呼吸を確認して・119とAED→すぐ胸を押す。",
    explanationTrainer:
      "心停止疑い対応はBLS(基本心肺蘇生)アルゴリズム=安全確認→反応/呼吸/正常呼吸の確認→119/AED手配指示→直ちに胸骨圧迫(成人約30回/2換気サイクル)→AED装着・解析。様子見・水・移動は救命遅延。",
    explanationExam:
      "緊急対応頻出。BLSフロー。",
    whyOtherChoicesAreWrong: [
      "(正解)BLSフロー",
      "様子見は致命的遅延",
      "水かけは適応外",
      "移動は時間損失",
    ],
    trapPoint: "順序を覚えるのが最優先。CPR訓練の継続更新を。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["BLS", "CPR", "AED"],
    tags: ["emergency", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-822",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "女性クライアントが『体重は減ったがウエストが細くならない』と相談してきた。CPTとして最も妥当な説明はどれか。",
    choices: [
      "局所減量(spot reduction)はエビデンス的に弱く、全体減量+体組成改善+姿勢/コアの組み合わせで結果が出やすいと説明する",
      "腹筋運動を毎日1時間やればウエストが必ず細くなると断言する",
      "体重が減ったのでもう運動は不要と伝える",
      "女性のウエストは絶対細くならないと伝える",
    ],
    correctIndex: 0,
    explanationElementary:
      "『お腹だけ』を細くするのは難しい。全体的に脂肪を減らして、姿勢や体幹を整えると見た目が変わりやすい。",
    explanationTrainer:
      "Spot reductionの効果は現エビデンスでは限定的。ウエスト形状改善には全体減量+体組成改善+姿勢(骨盤位置)+コア機能改善の複合介入が現実的。腹筋単独過剰・運動中止・絶対不可断言はいずれも不適切。",
    explanationExam:
      "ボディメイク頻出。Spot reduction幻想の解消。",
    whyOtherChoicesAreWrong: [
      "(正解)全体+体組成+姿勢/コア",
      "腹筋単独保証は誤り",
      "運動中止は不適",
      "絶対不可は誤り",
    ],
    trapPoint: "『部位別に減らせる』マーケティング言説に流されない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Spot reduction", "ウエスト"],
    tags: ["female_bodymake", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-823",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "脊柱の生理的彎曲(頸椎前彎・胸椎後彎・腰椎前彎・仙骨後彎)を維持する意義として最も妥当なものはどれか。",
    choices: [
      "衝撃吸収能(剛性10倍)・荷重分散・効率的姿勢維持を実現する",
      "脊柱を硬く真っ直ぐにする方が安全である",
      "彎曲は無意味であり機能に影響しない",
      "彎曲は加齢で必ず消失する",
    ],
    correctIndex: 0,
    explanationElementary:
      "背骨のSカーブは『バネ』の役割。まっすぐの棒より曲がっている方が衝撃に強い。",
    explanationTrainer:
      "脊柱の生理的彎曲はバネ構造として軸圧縮負荷に対する剛性を高め(理論的に直線比10倍)、衝撃吸収・荷重分散・直立姿勢維持を効率化する。トレーニング動作では中立位保持の意義の根拠。",
    explanationExam:
      "脊柱バイオメカ頻出。彎曲=機能。",
    whyOtherChoicesAreWrong: [
      "(正解)バネ・衝撃吸収",
      "直線が安全は誤り",
      "彎曲無意味は誤り",
      "加齢消失は誤り",
    ],
    trapPoint: "『姿勢が悪い=猫背』だけでなく『過剰矯正で直線化』も別の問題。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["生理的彎曲", "中立位"],
    tags: ["biomechanics", "anatomy"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-824",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "PNFのCRAC法(Contract-Relax-Agonist-Contract)で利用される神経生理学的機序の組み合わせとして最も妥当なものはどれか。",
    choices: [
      "Ib抑制(自原抑制)+Ia相反抑制の両方を利用する",
      "Ia興奮のみを利用する",
      "α運動ニューロン興奮を最大化する",
      "皮膚反射のみを利用する",
    ],
    correctIndex: 0,
    explanationElementary:
      "CRAC法は『目的筋を縮めて緩めるスイッチ』と『反対側を縮めて目的筋を緩めるスイッチ』の両方を同時に使う。",
    explanationTrainer:
      "CRACはCRに加え拮抗筋収縮を追加することでIb抑制(自原)+Ia相反抑制を同時利用しROM拡大効果を高める。CR単独よりROM改善効果が高いとされる。",
    explanationExam:
      "PNF頻出。CR・HR・CRAC各法の機序区別。",
    whyOtherChoicesAreWrong: [
      "(正解)Ib+Ia両機序",
      "Ia興奮のみは伸張反射方向",
      "α興奮最大は収縮方向",
      "皮膚反射は別系統",
    ],
    trapPoint: "PNF=単一手技ではなく複数バリアントが存在。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["PNF", "CRAC", "Ib抑制", "Ia相反抑制"],
    tags: ["flexibility", "physiology_advanced"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-825",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "プロチェスカ&ディクレメンテの行動変容ステージモデル(TTM)で『運動を3ヶ月以上継続中』のクライアントは、どのステージに該当するか。",
    choices: [
      "維持期(Maintenance)",
      "前熟考期(Precontemplation)",
      "熟考期(Contemplation)",
      "準備期(Preparation)",
    ],
    correctIndex: 0,
    explanationElementary:
      "TTMでは行動を3ヶ月以上続けたら『維持期』になる。スタート前は『前熟考』『熟考』『準備』。",
    explanationTrainer:
      "TTMの5ステージ=前熟考(変化意図なし)→熟考(意図あり未着手)→準備(計画+一部行動)→行動(6ヶ月未満継続)→維持(6ヶ月以上継続。一部教科書では3ヶ月以上)→終結。維持期は再発予防が主課題。",
    explanationExam:
      "行動変容理論頻出。5ステージの境界。",
    whyOtherChoicesAreWrong: [
      "(正解)維持期",
      "前熟考は変化意図なし",
      "熟考は意図あり未着手",
      "準備は計画+一部行動",
    ],
    trapPoint: "閾値の数値は教科書により若干異なるが概念は共通。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["TTM", "行動変容ステージ"],
    tags: ["client_response", "smart_goal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-826",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "CPT業務に関連する賠償責任保険の意義として最も妥当なものはどれか。",
    choices: [
      "業務遂行中の偶発的事故による身体損害・対物損害に対する経済的補償の枠組みを確保する",
      "CPTが法令違反をしても全て免責される",
      "クライアントの全ての要望に応える根拠となる",
      "個人情報漏洩はカバーされない",
    ],
    correctIndex: 0,
    explanationElementary:
      "賠償責任保険は『事故が起きてしまったとき』の金銭的な備え。法律違反まで助けてくれるわけではない。",
    explanationTrainer:
      "賠償責任保険は業務遂行中の偶発的事故・身体損害・対物損害等への経済的補償枠組み。法令違反の故意行為は免責される場合が多い。約款で対象範囲・免責条項・補償上限を理解する。",
    explanationExam:
      "リスクマネジメント頻出。保険の役割と限界。",
    whyOtherChoicesAreWrong: [
      "(正解)偶発事故への備え",
      "違反免責ではない",
      "全要望対応の根拠ではない",
      "個情報損害は別契約で対応可",
    ],
    trapPoint: "『保険があるから何でも大丈夫』ではない。約款を確認。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["賠償責任保険", "リスクマネジメント"],
    tags: ["legal_ethics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-827",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "セーフティバー/セーフティピンの設定高さとして最も妥当なものはどれか。",
    choices: [
      "失敗時にバーが最深点で支えられる高さ(クライアントが下降できる最大ROM直上)",
      "肩の高さで常に設定する",
      "床の高さで常に設定する",
      "クライアントの身長に関わらず一定値",
    ],
    correctIndex: 0,
    explanationElementary:
      "セーフティバーは『一番下まで降ろしたとき、もう少し下に』の高さで合わせる。",
    explanationTrainer:
      "セーフティバーは挙上失敗時にバーが最深点で支えられる高さに設定。クライアントが下降可能な最大ROM直上に置くことで、潰れ時の自力リカバリーまたは安全離脱を可能にする。一律高さは個別ROMを無視。",
    explanationExam:
      "スポッティング・設備頻出。安全設定の原則。",
    whyOtherChoicesAreWrong: [
      "(正解)ROM最深点直上",
      "肩固定は不適",
      "床固定は不適",
      "一律値は個別性無視",
    ],
    trapPoint: "『高い=安全』ではない。下降ROMを考慮して。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["セーフティバー", "パワーケージ"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-828",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "ダンベルフライ(平らベンチ)で大胸筋への刺激を最大化する技術的ポイントとして最も適切なものはどれか。",
    choices: [
      "肘を軽く屈曲して固定し、肩関節水平内転を中心に動作させ、最下点で過度な伸長を避ける",
      "肘を最大屈曲してプレス動作にする",
      "肘を完全伸展して降ろす",
      "肩を完全に外旋して動作する",
    ],
    correctIndex: 0,
    explanationElementary:
      "ダンベルフライは『肘の角度を保ったまま、肩を扇のように開閉する』動き。肘を曲げすぎるとプレスになる。",
    explanationTrainer:
      "フライは肩関節水平内転に特異化したアイソレーション種目。肘軽度屈曲+固定で水平内転中心に動作させる。肘最大屈曲はプレス化、完全伸展は肘関節・肩関節リスク、最下点過度伸長は肩関節傷害リスク。",
    explanationExam:
      "種目分析頻出。フライ vs プレスの動作主軸。",
    whyOtherChoicesAreWrong: [
      "(正解)肘軽屈曲+水平内転",
      "肘最大屈曲はプレス化",
      "完全伸展はリスク",
      "完全外旋は別動作",
    ],
    trapPoint: "ROMを稼ぐために肘を伸ばすと種目が変わる。",
    relatedMuscles: ["大胸筋", "三角筋前部"],
    relatedExercises: ["ダンベルフライ"],
    relatedTerms: ["水平内転", "アイソレーション"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-829",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "ストレッチング処方における強度の目安として、最も妥当な感覚レベルはどれか。",
    choices: [
      "『心地よい伸張感』程度(疼痛・代償姿勢が出ない範囲)",
      "鋭い痛みを感じるまで",
      "感覚が全くない無感の範囲",
      "皮膚が裂ける感覚",
    ],
    correctIndex: 0,
    explanationElementary:
      "ストレッチは『気持ち良い』〜『じわっと張る』くらい。痛みが鋭くなったらやりすぎ。",
    explanationTrainer:
      "ストレッチ強度は『心地よい張り(mild discomfort)』程度。疼痛・代償姿勢が出る範囲は損傷リスクで非推奨。無感では刺激不足。継続的疼痛は組織損傷示唆。",
    explanationExam:
      "ストレッチ強度頻出。痛みの境界。",
    whyOtherChoicesAreWrong: [
      "(正解)心地よい伸張",
      "鋭い痛みは損傷リスク",
      "無感は刺激不足",
      "裂ける感覚は致命的",
    ],
    trapPoint: "『痛いほど効く』は誤り。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ストレッチ強度"],
    tags: ["flexibility"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-830",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "TTMの『前熟考期』クライアントへの最も妥当な介入はどれか。",
    choices: [
      "問題意識・気づきを引き出す情報提供・傾聴・意識喚起を行う(行動指示は控える)",
      "即座に詳細なトレーニングメニューを処方する",
      "強い言葉で叱咤激励する",
      "他者比較で動機付けする",
    ],
    correctIndex: 0,
    explanationElementary:
      "まだやる気がない人には、いきなりメニューを押し付けず、『気づき』を引き出す対話から。",
    explanationTrainer:
      "前熟考期はまだ変化意図がない段階。動機づけ面接的アプローチで気づきの喚起・情報提供・傾聴が主。具体的行動処方・叱咤・他者比較は反発を強める。",
    explanationExam:
      "TTM応用頻出。ステージ別介入。",
    whyOtherChoicesAreWrong: [
      "(正解)意識喚起+傾聴",
      "即時処方は時期尚早",
      "叱咤は反発リスク",
      "他者比較は逆効果",
    ],
    trapPoint: "『行動こそ価値』ではない。ステージに応じた介入を。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["TTM", "前熟考期"],
    tags: ["client_response", "smart_goal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-831",
    chapterId: "c-17",
    lessonId: "l-17-2",
    type: "safety",
    question:
      "クライアントが運動中に突然の頭痛(『これまで経験したことのない最悪の頭痛』)を訴えた。CPTとして最も適切な初期対応はどれか。",
    choices: [
      "運動を直ちに中止し、症状観察+救急要請を躊躇わず行う(くも膜下出血等を疑う)",
      "頭痛薬を飲ませる",
      "そのまま運動を続けさせる",
      "ストレッチで頭痛を和らげる",
    ],
    correctIndex: 0,
    explanationElementary:
      "『今までに経験したことのない強い頭痛』はとても危ない可能性があるサイン。すぐ止めて救急車を呼ぶ。",
    explanationTrainer:
      "突発性・最悪レベルの頭痛(雷鳴頭痛)はくも膜下出血等の致死的疾患を疑うレッドフラグ。即時運動中止+救急要請が標準。鎮痛薬・運動継続・ストレッチは致命的遅延の原因。",
    explanationExam:
      "緊急対応頻出。レッドフラグ症状の認識。",
    whyOtherChoicesAreWrong: [
      "(正解)中止+救急",
      "服薬助言はスコープ外+遅延",
      "継続は致命的",
      "ストレッチは適応外",
    ],
    trapPoint: "『頭痛=軽い』と思わない。最悪レベル+突発は別物。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["雷鳴頭痛", "レッドフラグ"],
    tags: ["emergency", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-832",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "女性クライアントが妊娠初期に運動継続を希望している。CPTとして最も妥当な対応はどれか。",
    choices: [
      "産科医の運動許可・禁忌の有無を確認し、許可された範囲でACOG/ACSM等のガイドラインに沿った中等度有酸素+軽負荷レジスタンスを提案する",
      "妊娠初期は流産リスクで運動を完全中止させる",
      "通常クライアントと同強度で実施する",
      "ジムを退会させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "妊娠初期もお医者さんの許可があれば、軽めの運動は基本的にOK。完全に止める必要はない。",
    explanationTrainer:
      "妊娠初期含む全期間でACOG/ACSM等は健常妊婦の中等度運動を推奨。産科医の許可・禁忌確認(切迫流産・前置胎盤等)を前提に、中等度有酸素+軽負荷レジスタンス・仰臥位制限・転倒リスク種目除外などの配慮で実施。完全中止・同強度・退会強要はいずれも不適切。",
    explanationExam:
      "妊娠期運動頻出。期間別禁忌と推奨。",
    whyOtherChoicesAreWrong: [
      "(正解)医療許可+ガイドライン",
      "完全中止はエビデンスと相反",
      "同強度は不適",
      "退会強要は不適",
    ],
    trapPoint: "『妊娠初期=絶対安静』ではない。医療判断を経て個別に。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["妊娠期", "ACOG"],
    tags: ["female_bodymake", "special_pop", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-833",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "オーバーヘッドスクワット(OHS)が機能的評価ツールとして優れる主な理由はどれか。",
    choices: [
      "足関節背屈・膝・股関節・胸椎・肩関節モビリティと体幹安定性を一度に総合評価できる",
      "心拍数のみを評価できる",
      "握力のみを評価できる",
      "腹直筋断面積のみを評価できる",
    ],
    correctIndex: 0,
    explanationElementary:
      "頭の上にバーを上げたままスクワットすると、足首・膝・股関節・背中・肩・体幹の動きが全部見える。だから評価に便利。",
    explanationTrainer:
      "OHSは多関節モビリティ(足背屈・膝・股・胸椎・肩)と体幹安定性を一度に観察できる総合機能評価。代償パターン(踵浮き・膝内反・前傾増・腰椎屈曲・腕前傾)から個別の介入対象を推定する。",
    explanationExam:
      "機能評価頻出。OHSの位置づけ。",
    whyOtherChoicesAreWrong: [
      "(正解)多関節+安定性総合評価",
      "心拍数評価ではない",
      "握力評価ではない",
      "断面積評価ではない",
    ],
    trapPoint: "OHSは『きれいにできるか』だけでなく代償パターンを観察する。",
    relatedMuscles: [],
    relatedExercises: ["オーバーヘッドスクワット"],
    relatedTerms: ["機能評価", "モビリティ"],
    tags: ["assessment", "biomechanics"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-834",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "足関節背屈ROM制限のあるクライアントへの優先介入として最も妥当なものはどれか。",
    choices: [
      "腓腹筋/ヒラメ筋ストレッチ+足関節モビリティドリル(壁押し背屈)+距骨後方滑り促進",
      "ハムストリングスストレッチのみ",
      "肩関節モビリティのみ",
      "腹直筋ストレッチのみ",
    ],
    correctIndex: 0,
    explanationElementary:
      "足首が硬いなら、ふくらはぎを伸ばす・足首を動かす運動・関節を後ろにすべらせるドリルが優先。",
    explanationTrainer:
      "足関節背屈制限への特異的介入は腓腹筋(膝伸展位)/ヒラメ筋(膝屈曲位)ストレッチ+壁押し背屈モビリティ+距骨後方滑り促進(関節モビライゼーション)。下肢以遠の対象は特異性低。",
    explanationExam:
      "特異性原則頻出。対象部位への直接介入。",
    whyOtherChoicesAreWrong: [
      "(正解)足関節特異介入",
      "ハム単独は対象違い",
      "肩は無関連",
      "腹直筋は無関連",
    ],
    trapPoint: "『足首=ふくらはぎだけ』ではなく関節滑りも",
    relatedMuscles: ["腓腹筋", "ヒラメ筋"],
    relatedExercises: [],
    relatedTerms: ["足関節背屈", "距骨"],
    tags: ["flexibility", "biomechanics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-835",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "TTMの『行動期』クライアント(運動継続2ヶ月)への最も妥当な介入はどれか。",
    choices: [
      "再発予防戦略・スリップ対応プラン・継続強化のフィードバックを重点的に提供する",
      "なお意識喚起のみ続ける",
      "クライアントを放置する",
      "他者比較で発奮させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "始めて2ヶ月の人は『続けるための工夫』が必要な段階。再発予防と励ましが大事。",
    explanationTrainer:
      "TTM行動期は再発リスク最大の段階。スリップ対応プラン(再開条件・代替行動)・継続強化FB・社会的支援が中心。意識喚起のみ・放置・他者比較は不適。",
    explanationExam:
      "TTM応用頻出。行動期=継続支援。",
    whyOtherChoicesAreWrong: [
      "(正解)再発予防+継続強化",
      "意識喚起のみは前段階向け",
      "放置は離脱リスク",
      "他者比較は逆効果",
    ],
    trapPoint: "『始まったから安心』ではない。維持期到達まで支援が要。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["TTM", "行動期", "再発予防"],
    tags: ["client_response", "smart_goal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-836",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "クライアントから『他のトレーナーの指導を否定的に評価してほしい』と頼まれた。最も適切な対応はどれか。",
    choices: [
      "他のトレーナーの個別評価は控え、エビデンスに基づく一般的な原則を共有しつつクライアント本人の目標と整合性を一緒に検討する",
      "他のトレーナーを名指しで否定的に評価する",
      "他のトレーナーを称賛して契約を移譲する",
      "発言を録音してSNSで公開する",
    ],
    correctIndex: 0,
    explanationElementary:
      "他のトレーナーを名指しで批判するのは職業倫理に反する。一般論で答えて、クライアント本人の目標とどう合うかを一緒に考える。",
    explanationTrainer:
      "同業者の個別評価は名誉毀損・利益相反・コミュニティ信頼毀損のリスク。一般原則の共有+本人目標との整合性吟味が標準。名指し否定・契約移譲誘導・無断公開はいずれも倫理違反。",
    explanationExam:
      "倫理頻出。同業者尊重の原則。",
    whyOtherChoicesAreWrong: [
      "(正解)一般原則+本人目標整合",
      "名指し否定は名誉毀損リスク",
      "契約移譲誘導は不適切",
      "無断公開は重大違反",
    ],
    trapPoint: "『正直に答える』が越境を生む典型。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["職業倫理", "同業者尊重"],
    tags: ["legal_ethics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-837",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "スポット時にクライアントに伝えるべき安全合図として最も標準的なものはどれか。",
    choices: [
      "明確で短い言葉・物理的合図(『Up!』『Help!』『2回!』のような取り決め)を事前に決める",
      "暗黙の了解で進める",
      "毎回違う合図を使う",
      "合図を一切決めない",
    ],
    correctIndex: 0,
    explanationElementary:
      "補助の合図は『短く・分かりやすい言葉』を前もって決める。毎回違ったり決めなかったりすると間に合わない。",
    explanationTrainer:
      "スポット中の合図は短く明確で物理的(声/動作)に伝わる事前取り決めが標準。可変・未取り決めは介入遅延・過剰反応のリスク。",
    explanationExam:
      "スポッティング頻出。明確な合図設計。",
    whyOtherChoicesAreWrong: [
      "(正解)明確+短い+事前取り決め",
      "暗黙は介入遅延",
      "毎回違いは混乱",
      "未取り決めは致命的",
    ],
    trapPoint: "『お互い分かっている』が一番危ない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッティング", "合図"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-838",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "オーバートレーニング症候群(OTS)の主な徴候として最も妥当な組み合わせはどれか。",
    choices: [
      "パフォーマンス停滞/低下・疲労遷延・睡眠/気分障害・易感染・心拍応答変化など多領域複合",
      "パフォーマンスの急速向上のみ",
      "気分の高揚のみ",
      "体重急増のみ",
    ],
    correctIndex: 0,
    explanationElementary:
      "OTSは『パフォーマンス↓・疲れがとれない・眠れない・気分↓・風邪をひきやすい』など複数のサインが重なる。",
    explanationTrainer:
      "OTSは長期過剰負荷・回復不全により多領域(運動機能・自律神経・内分泌・免疫・心理)に持続障害を生じる症候群。単独サインで判断せず複合所見+持続性で疑い、医療連携・休養・負荷再設計が必要。",
    explanationExam:
      "OTS頻出。複合所見+持続性。",
    whyOtherChoicesAreWrong: [
      "(正解)多領域複合所見",
      "急速向上はOTSサインではない",
      "気分高揚はOTSサインではない",
      "体重急増単独はOTSサインではない",
    ],
    trapPoint: "1サインだけで判断しない。複合性+持続。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["オーバートレーニング", "OTS"],
    tags: ["physiology", "safety"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-839",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "クライアントが『毎日同じ種目で同じ重量・回数』を続けて成果が頭打ち。CPTとして最も妥当な改善方針はどれか。",
    choices: [
      "オーバーロード原則に基づき強度・量・頻度・種目選定の変数を段階的に変える(漸進性原則)",
      "もう成果は出ないとして運動を中止させる",
      "同じメニューをさらに長期間継続させる",
      "全てを最大強度に切り替える",
    ],
    correctIndex: 0,
    explanationElementary:
      "ずっと同じだと体は慣れて伸びない。『少し重く・回数を増やす・種目を変える』など、変数をひとつ動かすのがコツ。",
    explanationTrainer:
      "プラトーは適応完了の兆候。オーバーロード原則+漸進性原則に基づき強度・量・頻度・種目選定の変数を段階的に変える(典型1変数ずつ・週単位)。中止・継続・全変更最大化はいずれも非合理。",
    explanationExam:
      "プラトー対応頻出。変数管理。",
    whyOtherChoicesAreWrong: [
      "(正解)変数段階的変更",
      "中止は早計",
      "継続では適応起きない",
      "全変更最大化は損傷リスク",
    ],
    trapPoint: "『派手に変える=効く』ではない。1変数ずつ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["プラトー", "オーバーロード"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-840",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question:
      "クライアントから『減量中はチートデイを毎週入れたい』と相談された。CPTとして最も妥当な対応はどれか。",
    choices: [
      "チートデイの目的(心理的回復/代謝/社会的)を本人と整理し、頻度・量・栄養設計上の影響を共有して合意する",
      "毎週禁止と一律に伝える",
      "好きなだけ食べさせて記録しない",
      "チートデイ専用のサプリを販売する",
    ],
    correctIndex: 0,
    explanationElementary:
      "チートデイをやりたいなら、目的(気分転換?食べたい?付き合い?)をはっきりさせて、計画に組み込む。",
    explanationTrainer:
      "チートデイは目的(心理的リフレッシュ・社会的場面・代謝刺激)を整理し、頻度・量・栄養設計上の影響(総週赤字維持か)を共有して合意する形が現実的。一律禁止・無計画許容・サプリ販売は不適切。",
    explanationExam:
      "栄養カウンセリング頻出。柔軟性と整合性。",
    whyOtherChoicesAreWrong: [
      "(正解)目的整理+合意",
      "一律禁止は柔軟性欠如",
      "無計画許容は減量失敗リスク",
      "販売目的は利益相反",
    ],
    trapPoint: "『○○ダイエットの正解』ではなく、本人に合う設計を一緒に作る。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["チートデイ", "減量"],
    tags: ["nutrition", "client_response"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-841",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "client_response",
    question:
      "肥満度の高い高齢クライアント(BMI 33・75歳)に対する運動処方として最も妥当な初期方針はどれか。",
    choices: [
      "医師評価・整形外科リスク確認後、関節負荷を抑えた水中運動/座位/レジスタンス中心の漸進プログラムを設計する",
      "ランニング毎日30分から開始する",
      "ジャンプトレーニングから開始する",
      "高強度HIITをいきなり導入する",
    ],
    correctIndex: 0,
    explanationElementary:
      "BMIが高い高齢の人は、まずお医者さんに見てもらって、関節に負担が少ない運動から始める。",
    explanationTrainer:
      "肥満+高齢クライアントは関節負荷・心血管リスク両面に配慮。医師評価+整形外科リスクスクリーニング後、水中運動・自重低衝撃・座位エクササイズ・低-中強度レジスタンスから漸進が標準。ランニング・ジャンプ・HIIT即時導入は不適。",
    explanationExam:
      "特殊集団・複合リスク頻出。漸進+低衝撃。",
    whyOtherChoicesAreWrong: [
      "(正解)医療評価+低衝撃漸進",
      "ランニングは関節負荷大",
      "ジャンプは転倒+衝撃リスク",
      "HIITは適応外",
    ],
    trapPoint: "『運動こそ正解』だが、種目選びは慎重に。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["肥満+高齢", "低衝撃"],
    tags: ["special_pop", "program_design"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-842",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "授乳中の女性クライアントに対する運動・栄養配慮として最も妥当なものはどれか。",
    choices: [
      "産科・小児科医療連携前提で過度なエネルギー制限を避け、水分・タンパク質・微量栄養素充足を優先する",
      "母乳のため極端なエネルギー制限を強要する",
      "全栄養を制限する",
      "授乳を中止させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "授乳中は赤ちゃんのためにもエネルギーや水分・栄養が必要。減らしすぎず、お医者さんと相談しながら整える。",
    explanationTrainer:
      "授乳中は栄養素需要が増大する状態。過度なエネルギー制限・脱水は母乳分泌・母児健康に影響。産科・小児科連携前提で水分・タンパク質・微量栄養素(Ca・鉄・葉酸等)充足を優先し、緩やかな運動と段階的体組成変化を目指す。",
    explanationExam:
      "産後・授乳期頻出。安全配慮+栄養充足。",
    whyOtherChoicesAreWrong: [
      "(正解)医療連携+栄養充足",
      "極端制限は健康リスク",
      "全制限は不適",
      "授乳中止強要は越境",
    ],
    trapPoint: "『産後ダイエット』マーケに惑わされず安全優先。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["授乳期", "産後栄養"],
    tags: ["female_bodymake", "special_pop", "nutrition"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-843",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "肩甲骨の運動として、ローイング動作で意図的に作りたい肩甲骨運動の組み合わせはどれか。",
    choices: [
      "後退(retraction)+下制(depression)+後傾",
      "前方突出+挙上+前傾",
      "上方回旋+前方突出+挙上",
      "下方回旋+前方突出+挙上",
    ],
    correctIndex: 0,
    explanationElementary:
      "引く種目では肩甲骨を『後ろ・下に動かす・後ろに倒す』のがいい。前に出ると背中の効きが落ちる。",
    explanationTrainer:
      "ローイング系で背中中央域の刺激最大化には肩甲骨後退+下制+後傾の運動連鎖が望ましい。前方突出・挙上・前傾は逆方向で代償・刺激分散の原因。",
    explanationExam:
      "肩甲骨運動頻出。種目別の意図する運動方向。",
    whyOtherChoicesAreWrong: [
      "(正解)後退+下制+後傾",
      "前方突出+挙上+前傾は逆",
      "上方回旋方向はオーバーヘッド向け",
      "下方回旋+前方突出は逆",
    ],
    trapPoint: "『肩を上げて引く』は僧帽筋上部優位代償。",
    relatedMuscles: ["僧帽筋中下部", "菱形筋"],
    relatedExercises: [],
    relatedTerms: ["肩甲骨後退", "下制"],
    tags: ["anatomy", "biomechanics"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-844",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "ストレッチに伴う『相反抑制(reciprocal inhibition)』の生理学的経路として最も正しいものはどれか。",
    choices: [
      "主働筋(Ia求心)→脊髄介在ニューロン→拮抗筋α運動ニューロン抑制",
      "ゴルジ腱器官→大脳皮質→意識的拮抗筋抑制",
      "皮膚反射→皮質→拮抗筋抑制",
      "化学伝達物質直接放出のみ",
    ],
    correctIndex: 0,
    explanationElementary:
      "主働筋を縮めると、反対側の筋肉に『力抜いて』の指令が脊髄経由で出る。これが相反抑制。",
    explanationTrainer:
      "Ia求心線維は脊髄内で介在ニューロンを介し拮抗筋α運動ニューロンを抑制する(Ia相反抑制)。アクティブストレッチ・PNF/CRACの理論的根拠の一つ。",
    explanationExam:
      "神経生理頻出。Ia=伸張反射 vs Ia相反抑制の経路。",
    whyOtherChoicesAreWrong: [
      "(正解)Ia+介在+拮抗抑制",
      "GTO→大脳は誤り",
      "皮膚→皮質は別経路",
      "化学伝達のみは不十分",
    ],
    trapPoint: "同じIa求心でも単シナプス(伸張反射)と多シナプス(相反抑制)の区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["相反抑制", "Ia"],
    tags: ["flexibility", "physiology_advanced"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-845",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "TTM『熟考期』クライアントへの最も妥当な介入はどれか。",
    choices: [
      "変化の利点/障壁を一緒に整理し、ambivalenceを言語化させて自己決定を支援する",
      "詳細な行動契約を即作成して締結を強要する",
      "意識喚起を続けるだけで具体的内容には触れない",
      "すぐに高強度プログラムを始める",
    ],
    correctIndex: 0,
    explanationElementary:
      "やろうかどうか迷っている人には、いいことと困ること両方を一緒に整理して、本人に決めさせる。",
    explanationTrainer:
      "熟考期は変化への両価性(ambivalence)が中核。動機づけ面接的にメリット/デメリットを一緒に可視化し言語化を促す。即時契約強要・意識喚起のみ・即高強度処方は不適。",
    explanationExam:
      "TTM応用頻出。熟考期=両価性の可視化。",
    whyOtherChoicesAreWrong: [
      "(正解)利点障壁整理+両価性言語化",
      "契約強要は時期尚早",
      "意識喚起のみは前段階向け",
      "即高強度は不適",
    ],
    trapPoint: "『今こそ決断を』と詰めない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["TTM", "熟考期", "両価性"],
    tags: ["client_response", "smart_goal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-846",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "CPTがクライアントに販売を勧める可能性のあるサプリメント・物販について、最も重要な情報開示として妥当なものはどれか。",
    choices: [
      "利益相反(販売利益の有無)とエビデンスレベルを正直に開示し、購入は本人の自由意思とする",
      "売れ筋であることだけを強調する",
      "効果を誇張して伝える",
      "返品不可と明示する",
    ],
    correctIndex: 0,
    explanationElementary:
      "サプリを勧めるとき、自分が売り上げをもらっていることや効果の確かさを正直に伝える。買うかどうかは本人が決める。",
    explanationTrainer:
      "サプリ・物販における倫理的標準は利益相反の開示+エビデンスレベルの正直な提示+本人自由意思の尊重。売れ筋強調のみ・効果誇張・返品不可強要は消費者保護・倫理規程違反のリスク。",
    explanationExam:
      "利益相反頻出。情報開示の原則。",
    whyOtherChoicesAreWrong: [
      "(正解)利益相反開示+自由意思",
      "売れ筋強調は不十分",
      "効果誇張は虚偽広告",
      "返品不可強要は消費者保護違反",
    ],
    trapPoint: "『本人のため』が物販正当化の理由にならない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["利益相反", "情報開示"],
    tags: ["legal_ethics"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-847",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "アシステッドレップ(補助レップ)を活用するトレーニング技法として最も妥当な目的はどれか。",
    choices: [
      "限界後のエキセン局面または部分挙上を補助して刺激ボリュームを微増させる(セッション全体で過剰使用しない)",
      "全レップを補助で完遂させ続ける",
      "ウォームアップから補助を入れる",
      "毎セット最初から補助を入れる",
    ],
    correctIndex: 0,
    explanationElementary:
      "補助レップは『もう上がらない』からの追い込み専用。最初から毎レップ補助だとトレーニングにならない。",
    explanationTrainer:
      "アシステッドレップは限界局面でエキセン強調・部分挙上を補助して刺激を微増させる技法。全レップ補助・ウォームアップ補助・毎セット最初から補助は刺激分散・トレーニング毀損・疲労過多のリスク。",
    explanationExam:
      "高度技法頻出。適切な使い分け。",
    whyOtherChoicesAreWrong: [
      "(正解)限界後の刺激微増",
      "全レップ補助は毀損",
      "ウォームアップ補助は不適",
      "毎セット初期補助は不適",
    ],
    trapPoint: "『補助=効く』ではない。最後の一押し用。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["アシステッドレップ", "エキセン"],
    tags: ["spotting", "program_design"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-848",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "ヒップスラスト(バーベル)で大殿筋への刺激を最大化する技術的ポイントとして最も適切なものはどれか。",
    choices: [
      "ベンチに肩甲骨下端を当て、足位置で膝90°前後・脛垂直、ロック時に骨盤後傾・肋骨閉じ・大殿筋スクイーズを意識する",
      "肩甲骨より上を当てて支点を高くする",
      "膝を完全に伸ばし切ったポジションで実施する",
      "ロック時に腰を最大限反らせる",
    ],
    correctIndex: 0,
    explanationElementary:
      "ヒップスラストはお尻でバーを上に押す動き。肩甲骨を支点に、膝はちょうど90°、ロックでお尻ぎゅっと締める。腰を反らせない。",
    explanationTrainer:
      "ヒップスラストは肩甲骨下端を支点、足位置で膝90°前後・脛垂直、ロック時の骨盤後傾+肋骨閉じ+大殿筋スクイーズが大殿筋特異刺激を最大化。腰椎過伸展は脊柱負荷+大殿筋逃しのリスク。",
    explanationExam:
      "種目分析頻出。ヒップスラストのセットアップ。",
    whyOtherChoicesAreWrong: [
      "(正解)肩甲骨下端支点+90°+骨盤後傾",
      "支点高すぎは可動域不適",
      "膝完全伸展はハムストリング優位",
      "腰反らせは脊柱リスク",
    ],
    trapPoint: "『高く上げる=効く』ではない。ロックの質が重要。",
    relatedMuscles: ["大殿筋", "ハムストリングス"],
    relatedExercises: ["ヒップスラスト"],
    relatedTerms: ["骨盤後傾", "肋骨閉じ"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-849",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "ROMの個人差を生む遺伝的・構造的要因として最も妥当なものはどれか。",
    choices: [
      "関節形態(骨形状・関節包形状)+結合組織のコラーゲン特性+筋筋膜長",
      "皮膚色のみ",
      "髪の長さのみ",
      "声の高さのみ",
    ],
    correctIndex: 0,
    explanationElementary:
      "柔軟性は『骨の形・関節の作り・コラーゲンの性質・筋肉の長さ』など、生まれつきの体の作りに左右される。",
    explanationTrainer:
      "ROMの構造的個人差は関節形態(骨頭形状・関節窩深さ・関節包緊張)、結合組織のコラーゲン特性、筋筋膜長などで規定。トレーニングで改善できる範囲には上限があり、本人努力不足ではない。",
    explanationExam:
      "柔軟性個別性頻出。改善上限の認識。",
    whyOtherChoicesAreWrong: [
      "(正解)骨・関節・結合組織・筋",
      "皮膚色は無関連",
      "髪は無関連",
      "声は無関連",
    ],
    trapPoint: "『柔らかくなれない=努力不足』は誤解。構造制限がある。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["関節形態", "コラーゲン"],
    tags: ["flexibility", "anatomy"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-850",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "SMART目標の進捗フィードバック(FB)として、行動継続に最も効果的なFB形式はどれか。",
    choices: [
      "具体的・即時的・行動可能な情報を含むFB(『◯日連続で◯回達成、次は◯』)",
      "曖昧で遅延した抽象的FB",
      "他者比較を主軸にしたFB",
      "FBを与えない",
    ],
    correctIndex: 0,
    explanationElementary:
      "FBは『何を・どれだけ・次は何を』を具体的に、できるだけすぐに伝える方が効く。",
    explanationTrainer:
      "効果的FBは具体性(行動と結果)・即時性(タイムラグ最小)・行動可能性(次の行動指針)の3要件。曖昧/遅延/他者比較FBは行動継続効果が弱く、FB欠如は学習機会喪失。",
    explanationExam:
      "行動科学頻出。効果的FBの3要件。",
    whyOtherChoicesAreWrong: [
      "(正解)具体+即時+行動可能",
      "曖昧FBは効果低",
      "他者比較は自尊感情リスク",
      "FB欠如は学習喪失",
    ],
    trapPoint: "『褒める/叱る』ではなく『情報』として届ける。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["フィードバック", "行動継続"],
    tags: ["client_response", "smart_goal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-851",
    chapterId: "c-17",
    lessonId: "l-17-2",
    type: "safety",
    question:
      "セッション中にクライアントが運動誘発性気管支痙攣(EIB)による喘鳴・呼吸困難を訴えた。CPTとして最も適切な初期対応はどれか。",
    choices: [
      "運動中止+楽な姿勢+本人処方の気管支拡張薬の使用支援(本人指示)+症状改善なしなら救急要請",
      "そのまま運動を続けさせる",
      "他者の喘息薬を勝手に投与する",
      "水を多量に飲ませる",
    ],
    correctIndex: 0,
    explanationElementary:
      "ぜーぜーして息苦しいときは止めて楽な姿勢に。本人が持っている吸入薬は本人指示で使う支援はOK。",
    explanationTrainer:
      "EIB対応は運動中止+楽な姿勢(端座位)+本人処方β2刺激薬の自己使用支援+改善なしの救急要請。他者薬投与・水多量・継続強行は不適。",
    explanationExam:
      "急性対応頻出。喘息発作対応。",
    whyOtherChoicesAreWrong: [
      "(正解)中止+楽な姿勢+本人薬支援+救急",
      "継続は窒息リスク",
      "他者薬投与は違法+危険",
      "水多量は無関連",
    ],
    trapPoint: "『運動できる人=喘息も問題ない』ではない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["EIB", "気管支拡張薬"],
    tags: ["emergency", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-852",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "若年女性クライアントが過度な減量願望と『食べることへの強い罪悪感』を訴え、痩せが顕著。CPTとして最も妥当な対応はどれか。",
    choices: [
      "摂食障害の可能性を念頭にCPTスコープ外と認識し、医療・心理専門家への紹介と保護者連携(未成年なら)を促す",
      "更にカロリー制限を勧める",
      "減量を成果として称賛する",
      "本人の希望通り高強度有酸素を増やす",
    ],
    correctIndex: 0,
    explanationElementary:
      "食べるのが怖いほど痩せている人は心の病気の可能性。トレーナーの仕事ではないので、お医者さんや心理の専門家を紹介する。",
    explanationTrainer:
      "顕著な痩せ+食事への強い罪悪感・回避は摂食障害(AN/AAN/ARFID等)の可能性。CPTのスコープ外で、医療・心理専門家・栄養士への紹介+未成年時は保護者連携が標準。更なる制限/称賛/高強度有酸素はリスク悪化。",
    explanationExam:
      "摂食障害連携頻出。CPTスコープと紹介。",
    whyOtherChoicesAreWrong: [
      "(正解)専門家紹介+連携",
      "制限助言はリスク悪化",
      "減量称賛は強化リスク",
      "有酸素増加はリスク悪化",
    ],
    trapPoint: "『痩せたいなら手伝う』ではなく、医療連携が優先。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["摂食障害", "AN"],
    tags: ["female_bodymake", "safety", "legal_ethics"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-853",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "ベンチプレスでバーが胸につく『最下点(ストレッチポジション)』での力学的特徴として最も妥当なものはどれか。",
    choices: [
      "大胸筋は伸長位で張力低下しやすく、肩関節への伝達負荷が増えるため、肩甲骨後傾・下制と適切なバー位置が安全に重要",
      "最下点は最も筋肉が強い位置である",
      "最下点では肩関節に負荷はかからない",
      "最下点では大胸筋が完全に短縮位になる",
    ],
    correctIndex: 0,
    explanationElementary:
      "ベンチプレスで胸にバーがついた瞬間は、胸筋がいちばん伸びていて力を出しにくい。だから肩を守る土台作りが重要。",
    explanationTrainer:
      "ベンチ最下点は大胸筋伸長位+肩関節外旋90°近傍で張力-長さ関係上の不利位置。肩関節への剪断・伸長負荷が増加するため肩甲骨後傾・下制によるシェルフ形成・適切なバー位置(乳頭〜剣状突起間)・肘角度管理が安全鍵。",
    explanationExam:
      "ベンチプレス頻出。最下点リスク。",
    whyOtherChoicesAreWrong: [
      "(正解)伸長位+肩負荷増大",
      "最下点最強は誤り",
      "肩負荷ゼロは誤り",
      "短縮位は誤り(逆)",
    ],
    trapPoint: "『下まで降ろせば効く』は肩関節リスクも。",
    relatedMuscles: ["大胸筋", "三角筋前部"],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["伸長位", "張力-長さ関係"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-854",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "アスリート競技直前(15分以内)のストレッチ選定として、エビデンスに基づく最も妥当な構成はどれか。",
    choices: [
      "動的ストレッチ+競技特異的反復動作を中心に、静的ストレッチは短時間(15秒未満)に留めるか省略する",
      "60秒以上の静的ストレッチを多用する",
      "バリスティックストレッチを大量に行う",
      "ウォームアップを一切行わない",
    ],
    correctIndex: 0,
    explanationElementary:
      "本番直前は『動かしながら伸ばす』が基本。長くじっと伸ばすと一時的に力が出にくくなる。",
    explanationTrainer:
      "直前ウォームアップでは動的ストレッチ+競技特異反復動作が標準。長時間静的ストレッチ(>60秒)は最大出力の一過性低下リスク。短時間(<15秒)なら影響は小さいとされる。",
    explanationExam:
      "ウォームアップ頻出。タイミング×種類×目的。",
    whyOtherChoicesAreWrong: [
      "(正解)動的+特異反復",
      "長時間静的は不適",
      "バリスティック多用は損傷リスク",
      "未実施はパフォーマンス低下",
    ],
    trapPoint: "『柔軟性=競技力』ではない。タイミングと種類で。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["動的ストレッチ", "RAMP"],
    tags: ["flexibility", "warmup", "program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-855",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "SMART目標を立てたが本人の動機が外発的(他者承認のみ)に偏っている場合、内発化を促す対応として最も妥当なものはどれか。",
    choices: [
      "他者承認以外の意味(健康・自分自身への満足・将来像)を一緒に探索し、目標設計に統合する",
      "他者承認の重要性のみ強化する",
      "内発的動機を本人に強要する",
      "外発的動機が悪いと否定する",
    ],
    correctIndex: 0,
    explanationElementary:
      "『人から褒められたいから』だけだと続きにくい。それ以外に『自分にとってどう意味があるか』を一緒に探す。",
    explanationTrainer:
      "外発的動機優位の状態から内発化(自己決定理論的にintrojected→identified→integrated)への移行支援は、他者承認以外の個人的意味(健康/満足/将来像)を本人の言葉で言語化させ目標設計に統合する。承認強化・強要・否定は逆効果。",
    explanationExam:
      "動機づけ理論頻出。SDT・内発化支援。",
    whyOtherChoicesAreWrong: [
      "(正解)個人的意味の探索+統合",
      "承認強化は依存維持",
      "強要は内発化を妨げる",
      "否定は自尊感情低下",
    ],
    trapPoint: "外発を悪と決めつけない。内発化への道筋を支援。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["内発化", "自己決定理論"],
    tags: ["client_response", "smart_goal"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-856",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "CPTが他クライアントの個人情報を別のクライアントとの会話で言及した。最も適切な事後対応はどれか。",
    choices: [
      "守秘違反として認識し、当事者への謝罪・経緯記録・再発防止策(教育・運用見直し)を講じる",
      "話してしまったが軽い内容なので問題視しない",
      "言及されたクライアントには知らせない",
      "他のスタッフにも軽い気持ちで共有する",
    ],
    correctIndex: 0,
    explanationElementary:
      "他のお客さんの情報をうっかり話してしまったら、隠さず・当事者に謝って・記録に残して・二度と起きないようにする。",
    explanationTrainer:
      "守秘違反は重大な倫理違反。軽重に関わらず認識・当事者通知/謝罪・経緯記録・再発防止策(教育/運用見直し)が誠実対応の標準。隠蔽・無通知・更なる共有はいずれも違反拡大。",
    explanationExam:
      "守秘違反対応頻出。誠実な事後対応。",
    whyOtherChoicesAreWrong: [
      "(正解)認識+謝罪+記録+再発防止",
      "軽視は信頼破壊",
      "無通知は誠実さ欠如",
      "更なる共有は違反拡大",
    ],
    trapPoint: "『軽い話』『知らないと思う』ではない。基準は厳格に。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["守秘違反", "事後対応"],
    tags: ["legal_ethics"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-857",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "リフトオフ(ハンドオフ)を実施するベンチプレスのスポット時、スポッターが意識すべきポイントはどれか。",
    choices: [
      "リフター呼吸を妨げない位置・角度から両手で確実にバー軌道に乗せ、明確な合図で離す",
      "片手だけで素早くハンドオフして離す",
      "リフターと無言で実施する",
      "リフターを驚かせるように素早く渡す",
    ],
    correctIndex: 0,
    explanationElementary:
      "リフトオフは『両手で・呼吸の邪魔をせず・合図して離す』が基本。片手や無言、驚かせる動きはNG。",
    explanationTrainer:
      "リフトオフ標準手技は両手・呼吸非妨害位置(リフター頭側真上立位)・確実な軌道誘導・明確な離脱合図('Got it?'などの応答確認)。片手・無言・急動作はバー振動・タイミング不一致のリスク。",
    explanationExam:
      "スポッティング頻出。リフトオフ手技。",
    whyOtherChoicesAreWrong: [
      "(正解)両手+呼吸配慮+合図",
      "片手は不安定",
      "無言は意思疎通失敗",
      "驚かせは事故誘因",
    ],
    trapPoint: "『軽い重量だから』が雑な手技の理由にならない。",
    relatedMuscles: [],
    relatedExercises: ["ベンチプレス"],
    relatedTerms: ["リフトオフ", "ハンドオフ"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-858",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "program_design",
    question:
      "クライアントへの心拍数モニタリングを提案する際の意義として最も妥当なものはどれか。",
    choices: [
      "強度処方の客観指標+安全管理+トレーニング適応の追跡を可能にする",
      "心拍数は無意味な指標である",
      "毎セッションで全クライアントが医療機器の心電計を装着すべき",
      "心拍数はトレーナーが知る必要はない",
    ],
    correctIndex: 0,
    explanationElementary:
      "心拍数は『運動のきつさ』を測る客観的なメーター。強度管理にも安全確認にも便利。",
    explanationTrainer:
      "心拍数モニタリングは強度処方の客観指標(%HRmax/HRR)+異常応答検知の安全管理+長期トレーニング適応の追跡指標として有用。医療機器装着は不要、リストバンド型・胸ベルト型で十分対応可能。",
    explanationExam:
      "モニタリング頻出。HRの意義。",
    whyOtherChoicesAreWrong: [
      "(正解)強度+安全+追跡",
      "無意味は誤り",
      "医療機器装着は不要",
      "知る必要なしは誤り",
    ],
    trapPoint: "β遮断薬等で心拍応答が抑制される例はRPE併用が必要。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["心拍数モニタリング", "HRR"],
    tags: ["assessment", "program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-859",
    chapterId: "c-10",
    lessonId: "l-10-2",
    type: "program_design",
    question:
      "ブロックピリオダイゼーション(BP)の基本構造として最も正しいものはどれか。",
    choices: [
      "蓄積(Accumulation)→転換(Transmutation)→実現(Realization)の3段階を1ブロックとし、特定の能力に集中的刺激を与える",
      "毎日全能力を均等にトレーニングする",
      "ランダムに種目を組み合わせる",
      "全期間で同じ強度を維持する",
    ],
    correctIndex: 0,
    explanationElementary:
      "BPは『土台づくり→質的変化→本番化』の3段階を1ブロックで進める。一度に欲張らず能力を絞る。",
    explanationTrainer:
      "Issurinによるブロックピリオダイゼーションは蓄積(基礎能力)→転換(競技特異性)→実現(競技パフォーマンス化)の3段階構造。各ブロックで対象能力を絞り込み残存効果を活用。完全並行・ランダム・固定強度とは異なる概念。",
    explanationExam:
      "ピリオダイゼーション頻出。BPの構造。",
    whyOtherChoicesAreWrong: [
      "(正解)3段階+集中刺激",
      "均等並行は別モデル",
      "ランダムは計画的でない",
      "固定強度は適応起きない",
    ],
    trapPoint: "『欲張って全て同時』ではなく集中ブロック化。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ブロックピリオダイゼーション", "Issurin"],
    tags: ["program_design"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-860",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "微量栄養素(ビタミン・ミネラル)に関する説明として最も妥当なものはどれか。",
    choices: [
      "エネルギー源ではないが代謝・骨形成・免疫等の機能維持に不可欠で、欠乏症と過剰症の両方に注意する",
      "微量栄養素はエネルギー源として大量摂取が必要",
      "ビタミンは全て水溶性で過剰摂取の問題はない",
      "ミネラルは多ければ多いほど良い",
    ],
    correctIndex: 0,
    explanationElementary:
      "ビタミン・ミネラルは『エネルギーにはならないけど機能を回す部品』。足りなくても、多すぎても問題が出る。",
    explanationTrainer:
      "微量栄養素はエネルギー基質ではないが酵素補因子・骨形成・免疫・神経機能等の維持に不可欠。脂溶性ビタミン(ADEK)は過剰蓄積リスク、ミネラルも上限摂取量超過で健康障害(鉄過剰症等)。欠乏と過剰の両警戒が原則。",
    explanationExam:
      "栄養頻出。微量栄養素の意義と限界。",
    whyOtherChoicesAreWrong: [
      "(正解)機能維持+欠乏/過剰両警戒",
      "エネルギー源ではない",
      "全水溶性は誤り(脂溶性あり)",
      "多いほど良いは誤り",
    ],
    trapPoint: "『サプリは多めに』は誤り。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["微量栄養素", "上限摂取量"],
    tags: ["nutrition"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-861",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "client_response",
    question:
      "心血管疾患既往(冠動脈バイパス術後・医師許可済)のクライアントへの運動処方として最も妥当な初期方針はどれか。",
    choices: [
      "心拍数・血圧・自覚症状(胸痛/めまい)を常時モニタリングし、漸進的低-中強度から医師指示プロトコルに沿って開始する",
      "高強度HIITで再リハ効率を最大化する",
      "症状観察を省略して開始する",
      "薬剤調整を独自に行う",
    ],
    correctIndex: 0,
    explanationElementary:
      "心臓の手術後の人には、心拍・血圧・気分悪さを毎回チェックしながら、お医者さんの言う通り軽めから少しずつ。",
    explanationTrainer:
      "心臓リハ後段階のクライアントはACSM心臓リハガイドライン・医師指示プロトコル前提で心拍数・血圧・症状常時監視+漸進的低-中強度開始が原則。高強度即時導入・観察省略・薬剤調整はいずれも越境・致死リスク。",
    explanationExam:
      "特殊集団・心血管疾患頻出。",
    whyOtherChoicesAreWrong: [
      "(正解)モニタリング+漸進+医療指示",
      "高強度即時は致死リスク",
      "観察省略は危険",
      "薬剤調整はスコープ外",
    ],
    trapPoint: "『元気そう』を観察省略の理由にしない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["心臓リハ", "医療連携"],
    tags: ["special_pop", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-862",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "女性クライアントが鉄欠乏性貧血の診断歴があると申告した。CPTとして最も妥当な対応はどれか。",
    choices: [
      "医療管理状況の確認・栄養面の一般教育(鉄分豊富食材)+運動強度の漸進を行い、貧血再発が疑われる場合は医療連携を促す",
      "鉄サプリの種類と用量を独自に指定する",
      "貧血歴を無視して通常強度で実施する",
      "運動を完全に中止させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "貧血歴がある女性のクライアントには、お医者さんの管理状況を確認しつつ、食事の一般教育と無理しないペースで。サプリ量は医師に。",
    explanationTrainer:
      "鉄欠乏性貧血は若年女性で頻度高。医療管理状況確認+一般栄養教育(レバー・赤身肉・大豆等)+漸進的運動強度+再発時医療連携が標準。サプリ用量指定はスコープ外、無視は再発リスク、完全中止は機能維持を妨げる。",
    explanationExam:
      "女性指導・貧血頻出。栄養教育+医療連携。",
    whyOtherChoicesAreWrong: [
      "(正解)医療管理+教育+漸進",
      "サプリ用量指定はスコープ外",
      "無視は再発リスク",
      "完全中止は不適",
    ],
    trapPoint: "『鉄=多めに飲めば良い』ではない。過剰症もある。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["鉄欠乏性貧血", "栄養教育"],
    tags: ["female_bodymake", "nutrition", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-863",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "体幹深層筋(腹横筋・多裂筋・骨盤底筋・横隔膜)の主な機能として最も妥当なものはどれか。",
    choices: [
      "腹腔内圧上昇による脊柱安定化(コアスタビリティ)",
      "肩関節の屈曲のみ",
      "膝関節の伸展のみ",
      "足首の背屈のみ",
    ],
    correctIndex: 0,
    explanationElementary:
      "体幹の深いところの筋肉は『お腹に圧をかけて背骨を守る天然のコルセット』のような働き。",
    explanationTrainer:
      "腹横筋・多裂筋・骨盤底筋・横隔膜の協調収縮は腹腔内圧(IAP)を上昇させ脊柱安定化に寄与する。重量挙げ・ヒンジ動作などで脊柱負荷を分散・吸収するコア機能の基盤。四肢関節の単独動作ではない。",
    explanationExam:
      "コアスタビリティ頻出。深層4筋の協調。",
    whyOtherChoicesAreWrong: [
      "(正解)IAP+脊柱安定化",
      "肩屈曲のみは別筋群",
      "膝伸展のみは別筋群",
      "足背屈のみは別筋群",
    ],
    trapPoint: "『コア=腹筋』ではなく、深層4筋の協調が本質。",
    relatedMuscles: ["腹横筋", "多裂筋", "骨盤底筋", "横隔膜"],
    relatedExercises: [],
    relatedTerms: ["IAP", "コアスタビリティ"],
    tags: ["anatomy", "biomechanics"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-864",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "ROM測定における標準条件・再現性を高める方法として最も妥当な組み合わせはどれか。",
    choices: [
      "測定時刻・体温・服装・ウォームアップ有無を統制し、同一測定者・同一機材で経時記録する",
      "毎回違う時刻・違う測定者で測定する",
      "ウォームアップを毎回ランダムに変える",
      "測定機材を毎回変える",
    ],
    correctIndex: 0,
    explanationElementary:
      "体の柔らかさを正しく見るには、毎回同じ条件で測ることが大事。時間・体温・服装・人・道具をそろえる。",
    explanationTrainer:
      "ROM測定の信頼性向上は測定条件統制(時刻・体温・服装・ウォームアップ有無)+同一測定者+同一機材+標準化プロトコル順守。変動要因が多いと経時変化と測定誤差の区別が困難になる。",
    explanationExam:
      "評価頻出。再現性確保の手段。",
    whyOtherChoicesAreWrong: [
      "(正解)条件統制+同一性",
      "条件変動は誤差増",
      "ランダムウォームアップは誤差源",
      "機材変動は誤差源",
    ],
    trapPoint: "『時刻によってROMが違う』前提に立つ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ROM測定", "再現性"],
    tags: ["assessment", "flexibility"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-865",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "目標設定面談で『過去に何度も挫折している』と打ち明けたクライアントへの対応として最も妥当なものはどれか。",
    choices: [
      "過去の挫折理由を一緒に分析し、再発予防策を含む小さな成功体験から積み上げるプランを設計する",
      "今回も挫折するだろうと伝える",
      "過去の話には触れない",
      "厳しいプログラムで根性をつけさせる",
    ],
    correctIndex: 0,
    explanationElementary:
      "何度も挫折した人は、まず『なぜ挫折したか』を一緒に振り返って、小さく確実にできる成功体験から積み上げる。",
    explanationTrainer:
      "挫折歴のあるクライアントは自己効力感が低下している可能性。過去阻害要因の特定+再発予防策+小目標からの成功体験の積み上げが標準。否定的予言・話題回避・根性論はいずれも逆効果。",
    explanationExam:
      "コーチング頻出。挫折歴のあるクライアント対応。",
    whyOtherChoicesAreWrong: [
      "(正解)分析+再発予防+小目標",
      "否定的予言は自己効力感低下",
      "話題回避は学習機会喪失",
      "根性論は再挫折リスク",
    ],
    trapPoint: "『過去は過去』ではなく、過去こそ最良の手がかり。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["挫折歴", "自己効力感"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-866",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "CPTがクライアントから『あなたの個人的なSNSをフォローしたい』と申し出を受けた。最も妥当な対応はどれか。",
    choices: [
      "業務用・個人用の境界線をあらかじめ設定し、業務用アカウントへの誘導や個人用拒否の旨を丁寧に説明する",
      "個人用アカウントを無条件で共有する",
      "申し出を理由なしに無視する",
      "クライアントを別のジムへ追い払う",
    ],
    correctIndex: 0,
    explanationElementary:
      "クライアントから個人のSNSをフォローしたいと言われたら、業務用と個人用を分けていることを丁寧に説明する。",
    explanationTrainer:
      "プロフェッショナル境界線(boundaries)の維持は職業倫理の基本。業務用/個人用アカウントの分離と説明、業務用への誘導や個人用拒否の丁寧な伝達が標準。無条件共有は境界毀損、無視は信頼関係毀損、追放は不適切。",
    explanationExam:
      "境界線管理頻出。SNSでの境界。",
    whyOtherChoicesAreWrong: [
      "(正解)境界線説明+業務用誘導",
      "無条件共有は境界毀損",
      "無視は不誠実",
      "追放は不適切",
    ],
    trapPoint: "『仲良くなる=境界をなくす』ではない。境界が信頼を守る。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["境界線", "SNS"],
    tags: ["legal_ethics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-867",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "セーフティバー/パワーケージが設置されていない環境でクライアントが高重量レジスタンスを希望した場合、CPTとして最も妥当な対応はどれか。",
    choices: [
      "安全設備の制約を明確に伝え、自力で安全に降下可能な重量に制限する、または環境変更を提案する",
      "希望通りの重量で実施する",
      "サポート無しで限界挑戦させる",
      "全種目を中止する",
    ],
    correctIndex: 0,
    explanationElementary:
      "セーフティバーがないジムで重い重量を希望されたら、『自力で降ろせる範囲』に絞るか、別の環境を提案する。",
    explanationTrainer:
      "安全設備非完備環境での負荷設計は自力降下可能重量への制限+環境変更提案が標準。希望優先・限界挑戦・全中止のいずれも不適切。安全管理階層(予防 > 軽減 > 対応)に沿った設計判断。",
    explanationExam:
      "安全管理頻出。設備制約下の負荷設計。",
    whyOtherChoicesAreWrong: [
      "(正解)重量制限 or 環境変更",
      "希望優先は事故リスク",
      "限界挑戦無サポートは致命的",
      "全中止は不要",
    ],
    trapPoint: "『満足度=希望通り実施』ではなく安全が優先。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["セーフティバー", "安全管理階層"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-868",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "シーテッドケーブルロウで広背筋・僧帽筋中下部刺激を最大化する技術ポイントとして最も妥当なものはどれか。",
    choices: [
      "胸椎中立・骨盤中立で座り、肩甲骨後退・下制を先行させ、肘を体側方向に引き切る",
      "腰を丸めて引きやすくする",
      "上半身を大きく後傾させる",
      "肘を曲げる動作だけで完結させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "シーテッドロウは、姿勢を正して、肩甲骨を下げて寄せて、肘を後ろに引くのが基本。",
    explanationTrainer:
      "シーテッドケーブルロウは胸椎中立+骨盤中立姿勢で開始し、肩甲骨後退・下制先行+肘体側方向引き切りで広背筋・僧帽筋中下部の特異刺激。腰丸め(損傷リスク)・後傾(負荷ベクトル逸脱)・肘曲げのみ(二頭筋代償)は不適切。",
    explanationExam:
      "種目分析頻出。引く種目の主働筋とフォーム。",
    whyOtherChoicesAreWrong: [
      "(正解)中立姿勢+肩甲骨先行",
      "腰丸めは損傷リスク",
      "後傾は別動作",
      "肘曲げのみは代償",
    ],
    trapPoint: "『重い=効く』より『姿勢の質』が優先。",
    relatedMuscles: ["広背筋", "僧帽筋中下部"],
    relatedExercises: ["シーテッドロウ"],
    relatedTerms: ["肩甲骨後退", "下制"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-869",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "9段階柔軟性区分(Beighton scale)の活用目的として最も妥当なものはどれか。",
    choices: [
      "全身関節過可動性(hypermobility)のスクリーニングと、結合組織脆弱性のリスク把握",
      "心拍数を測定する目的",
      "握力を測定する目的",
      "VO2maxを測定する目的",
    ],
    correctIndex: 0,
    explanationElementary:
      "Beightonスケールは『関節がどれくらい柔らかすぎるか』を9点満点で評価する道具。",
    explanationTrainer:
      "Beighton scaleは9項目(母指の前腕到達・小指反り・肘過伸展・膝過伸展・体前屈で手掌床到達)の合計スコアで全身関節過可動性をスクリーニングする。高スコア(成人≥5/9)は結合組織脆弱性(EDS等)の可能性で、負荷設計上の安定性重視が必要。",
    explanationExam:
      "評価頻出。柔軟性過剰のスクリーニング。",
    whyOtherChoicesAreWrong: [
      "(正解)過可動性+結合組織脆弱性",
      "心拍数は別評価",
      "握力は別評価",
      "VO2maxは別評価",
    ],
    trapPoint: "『柔らかい=必ず良い』ではない。過可動性のリスクも。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Beighton scale", "hypermobility"],
    tags: ["assessment", "flexibility"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-870",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "クライアントが達成期日を3日後に控え『無理かもしれない』と不安を訴えている。CPTとして最も妥当な対応はどれか。",
    choices: [
      "残期間で達成可能な現実的なシナリオ・調整可能変数を一緒に整理し、自己効力感を維持する声かけを行う",
      "『絶対達成できる』と根拠なく断言する",
      "達成は無理なので諦めさせる",
      "他のクライアントの達成例で発奮させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "達成までもう少しで不安そうな人には、残り時間でできる現実的な道筋を一緒に整理して、応援する。",
    explanationTrainer:
      "目標前不安には現実的シナリオ提示+調整可能変数の整理+自己効力感維持の声かけが標準。根拠なき断言は信頼毀損リスク、諦めさせは自己効力感低下、他者比較は内発化阻害。",
    explanationExam:
      "コーチング頻出。期限前不安への対応。",
    whyOtherChoicesAreWrong: [
      "(正解)現実シナリオ+効力感維持",
      "根拠なき断言は不誠実",
      "諦めさせは逆効果",
      "他者比較は内発化阻害",
    ],
    trapPoint: "『できる!』だけでは不十分。具体的道筋を。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["目標達成支援", "自己効力感"],
    tags: ["client_response", "smart_goal"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-871",
    chapterId: "c-17",
    lessonId: "l-17-2",
    type: "safety",
    question:
      "セッション中にクライアントが過呼吸を呈し、めまい・しびれを訴えた。CPTとして最も適切な初期対応はどれか。",
    choices: [
      "運動中止+楽な姿勢+ゆっくり呼吸の声かけによる呼吸調整支援+症状継続なら医療相談",
      "ペーパーバッグ呼吸を強要する",
      "そのまま運動を続けさせる",
      "意識消失すると断言して脅かす",
    ],
    correctIndex: 0,
    explanationElementary:
      "過呼吸でめまいやしびれが出たら、止めて楽な姿勢に、ゆっくり呼吸を促す。心配なら病院へ。",
    explanationTrainer:
      "過呼吸症候群(過換気症候群)対応は運動中止+楽な姿勢+ゆっくり呼吸の声かけによる呼吸調整支援が標準。古来推奨されたペーパーバッグ呼吸は低酸素症リスクで近年は非推奨。継続強行・脅かしも不適。",
    explanationExam:
      "急性対応頻出。過換気症候群の現代対応。",
    whyOtherChoicesAreWrong: [
      "(正解)中止+楽な姿勢+呼吸調整",
      "ペーパーバッグは現代非推奨",
      "継続強行は悪化リスク",
      "脅かしは心理悪化",
    ],
    trapPoint: "古い手技にとらわれない。最新エビデンスを。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["過換気症候群", "ペーパーバッグ非推奨"],
    tags: ["emergency", "safety"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-872",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "若年女性アスリートが『無月経が続いているが運動を続けたい』と相談。CPTとして最も妥当な対応はどれか。",
    choices: [
      "RED-S/女性アスリート三主徴の可能性を念頭に医療機関(婦人科・スポーツ医学)受診を強く促し、運動継続については医師判断に従う",
      "そのまま運動量を維持させる",
      "無視して通常メニューで実施する",
      "更にトレーニング強度を上げる",
    ],
    correctIndex: 0,
    explanationElementary:
      "若い女性アスリートで生理が止まっているのは『体が悲鳴を上げている』サイン。お医者さんを必ず受診してもらう。",
    explanationTrainer:
      "若年女性アスリートの持続的無月経は女性アスリート三主徴/RED-Sのリスクサイン。医療連携(婦人科・スポーツ医学)強推奨。運動継続可否は医師判断に従う。維持・無視・強度上昇はリスク悪化方向。",
    explanationExam:
      "女性指導・RED-S頻出。医療連携の重要性。",
    whyOtherChoicesAreWrong: [
      "(正解)医療連携+医師判断",
      "維持はリスク悪化",
      "無視は越境+リスク",
      "強度上昇は悪化加速",
    ],
    trapPoint: "『多くのアスリートが無月経』を正常化しない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["無月経", "RED-S", "三主徴"],
    tags: ["female_bodymake", "safety"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-873",
    chapterId: "c-7",
    lessonId: "l-7-1",
    type: "anatomy",
    question:
      "前距腓靭帯(ATFL)が損傷しやすい受傷機序として最も多いものはどれか。",
    choices: [
      "足関節の内反捻挫(底屈+内反)",
      "足関節の背屈+外反",
      "足関節の中立位での回旋",
      "膝関節の外旋",
    ],
    correctIndex: 0,
    explanationElementary:
      "足首を『内側に』捻ると、外側の靭帯(前距腓靭帯)が伸ばされて痛める。これがいわゆる『足首の捻挫』。",
    explanationTrainer:
      "ATFLは外側靭帯複合体で最も損傷頻度が高い。底屈+内反のメカニズム(階段降下時・着地時の踵浮き)で受傷。Grade I-III の重症度評価+RICE+医療連携が標準。",
    explanationExam:
      "足関節捻挫頻出。受傷機序と評価。",
    whyOtherChoicesAreWrong: [
      "(正解)底屈+内反",
      "背屈+外反は別損傷",
      "中立位回旋は別損傷",
      "膝外旋は別関節",
    ],
    trapPoint: "『捻挫=軽症』ではない。Grade評価で対応が変わる。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ATFL", "内反捻挫"],
    tags: ["anatomy", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-874",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "アクティブアイソレーテッドストレッチ(AIS)の特徴として最も妥当なものはどれか。",
    choices: [
      "拮抗筋収縮で目的筋を伸ばし2秒程度の短時間保持を10回前後繰り返す",
      "30秒以上の長時間保持を中心とする",
      "反動を使って大きな振幅で動かす",
      "他人に強制的に伸ばしてもらう",
    ],
    correctIndex: 0,
    explanationElementary:
      "AISは『反対側を縮めて伸ばす + 2秒だけ × 10回繰り返す』タイプのストレッチ。短く繰り返すのが特徴。",
    explanationTrainer:
      "Active Isolated Stretching (AIS) は拮抗筋収縮による相反抑制を利用し、目的筋を2秒程度の短時間保持で10回前後反復する手法。長時間保持型・バリスティック・パッシブとは異なる概念。",
    explanationExam:
      "ストレッチ分類頻出。AISの特徴。",
    whyOtherChoicesAreWrong: [
      "(正解)拮抗収縮+2秒×10回",
      "長時間保持は静的",
      "反動はバリスティック",
      "他者強制はパッシブ",
    ],
    trapPoint: "用語混同に注意。短保持×反復が鍵。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["AIS", "相反抑制"],
    tags: ["flexibility"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-875",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "GROWモデル(コーチング)の4要素(Goal/Reality/Options/Will)の正しい使用順序はどれか。",
    choices: [
      "Goal(目標)→Reality(現状)→Options(選択肢)→Will(意志/次の一歩)",
      "Will→Options→Reality→Goal",
      "Options→Goal→Will→Reality",
      "順序は無関係",
    ],
    correctIndex: 0,
    explanationElementary:
      "GROWは『目標→現状→選択肢→次にやること』の順に話を進めるコーチングの型。",
    explanationTrainer:
      "Whitmore提唱のGROWモデルはGoal(目標)→Reality(現状把握)→Options(選択肢探索)→Will(意志/具体行動)の順序で構造化対話を進める。逆順・ランダムは構造化の意義を失う。",
    explanationExam:
      "コーチング理論頻出。GROWの順序。",
    whyOtherChoicesAreWrong: [
      "(正解)G→R→O→W",
      "逆順は意味なし",
      "Options先行はGoal不在",
      "順序は重要",
    ],
    trapPoint: "頭文字の順=実施順。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["GROW", "コーチング"],
    tags: ["smart_goal", "client_response"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-876",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "クライアントから『あなたを訴える』と過度な要求の脅迫を受けた場合、CPTとして最も妥当な初期対応はどれか。",
    choices: [
      "冷静に事実関係を記録し、施設責任者・職能団体・弁護士へ早期相談する。SNS反論等は控える",
      "クライアントを名指しでSNSに晒す",
      "感情的に応酬する",
      "全要求を即座に受け入れる",
    ],
    correctIndex: 0,
    explanationElementary:
      "訴えると脅された時は、感情で反応せず、記録を取って、施設責任者や弁護士に早めに相談する。",
    explanationTrainer:
      "脅迫・過度要求への初期対応は冷静な事実記録(日時・発言内容・状況)+施設責任者/職能団体/弁護士への早期相談。感情応酬・SNS晒し・全要求受諾は法的リスクを増大させる。",
    explanationExam:
      "リスクマネジメント頻出。脅迫対応。",
    whyOtherChoicesAreWrong: [
      "(正解)記録+専門家相談",
      "SNS晒しは名誉毀損リスク",
      "応酬は事態悪化",
      "全要求受諾は不公正",
    ],
    trapPoint: "『一人で対応』せず専門家へ。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["リスクマネジメント"],
    tags: ["legal_ethics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-877",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "プルアップ/チンアップ系種目で自重を超える追加負荷(ウェイテッド)を扱う際、スポット適応として最も妥当なものはどれか。",
    choices: [
      "下肢/腰部を補助しエキセン局面の制御を支援する。失敗時の落下対策(マット・低高度スタート)も併用する",
      "両手でバーを直接持ち補助する",
      "クライアントの頭部を支える",
      "補助は一切行わない",
    ],
    correctIndex: 0,
    explanationElementary:
      "重りをつけた懸垂で限界が来たら、足や腰を下から支えて、ゆっくり降ろせるように助ける。",
    explanationTrainer:
      "ウェイテッドプルアップのスポットは下肢/腰部支援でエキセン局面を制御するのが標準。バー直接補助は不可能、頭部支持は頸椎リスク、無補助は失敗時落下リスク。マット併用+低高度設定が安全管理に有効。",
    explanationExam:
      "スポッティング頻出。種目別適応。",
    whyOtherChoicesAreWrong: [
      "(正解)下肢/腰部+落下対策",
      "バー直接は不可",
      "頭部支持は頸椎リスク",
      "無補助は事故リスク",
    ],
    trapPoint: "『懸垂は単独種目』だがウェイテッドは別。",
    relatedMuscles: ["広背筋"],
    relatedExercises: ["ウェイテッドプルアップ"],
    relatedTerms: ["スポッティング"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-878",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "DOMS(遅発性筋肉痛)の主な原因として現エビデンスで最も支持されているものはどれか。",
    choices: [
      "エキセントリック収縮による微細な筋・結合組織損傷と関連する炎症反応",
      "乳酸の筋内蓄積",
      "酸欠による細胞死",
      "電解質の極端な異常",
    ],
    correctIndex: 0,
    explanationElementary:
      "DOMS(遅れて来る筋肉痛)は『伸ばしながら力を出す動き』で起こる小さな組織の傷と、それに伴う炎症が主な原因。",
    explanationTrainer:
      "DOMSはエキセントリック収縮を中心とした微細な筋線維・結合組織損傷と二次的炎症反応が主因とされる。乳酸蓄積説は古いモデルで現代エビデンスでは否定的。完全予防は難しいが漸進的負荷で抑制可能。",
    explanationExam:
      "DOMS頻出。乳酸説の否定。",
    whyOtherChoicesAreWrong: [
      "(正解)エキセン+微細損傷+炎症",
      "乳酸蓄積説は古い",
      "酸欠細胞死は誤り",
      "電解質異常は別現象",
    ],
    trapPoint: "『乳酸=筋肉痛』はもう古い。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["DOMS", "エキセン"],
    tags: ["physiology"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-879",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "セット間休息を意図的に短縮(30秒以下)するメソッド(密度型)の主な狙いはどれか。",
    choices: [
      "代謝ストレス上昇による筋肥大刺激+時間効率の向上",
      "最大筋力1RMの劇的向上",
      "完全な疲労回復",
      "酸素摂取量の最大化のみ",
    ],
    correctIndex: 0,
    explanationElementary:
      "セット間を短く休むと、代謝のストレスが高まって筋肥大に効く。時間も短く済む。",
    explanationTrainer:
      "短休息(<30秒)メソッドは代謝ストレス・乳酸蓄積・成長ホルモン応答を高め筋肥大刺激+時間効率の向上を狙う。最大筋力向上には不向き(ATP-PCr未回復)、完全回復・VO2max最大化とは異なる目的。",
    explanationExam:
      "セット間休息頻出。短休息の目的と限界。",
    whyOtherChoicesAreWrong: [
      "(正解)代謝ストレス+時間効率",
      "1RM向上には2-5分必要",
      "完全回復ではない",
      "VO2max最大化は別目的",
    ],
    trapPoint: "『短い=筋力向上』ではない。目的を区別。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["短休息", "代謝ストレス"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-880",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "クライアントが『朝食を抜きがち』と相談。トレーニングパフォーマンス・体組成改善の観点で、CPTとしての最も妥当な助言はどれか。",
    choices: [
      "個別目的・空腹耐性・スケジュールを考慮し、必要なら朝食導入+夕食量調整など総量配分の見直しを提案する",
      "全クライアントに朝食必須を強要する",
      "朝食抜きは絶対NGと断言する",
      "朝食有無は無関係と伝える",
    ],
    correctIndex: 0,
    explanationElementary:
      "朝食を抜くべきか食べるべきかは人による。目的と生活習慣を聞いてから一緒に決める。",
    explanationTrainer:
      "朝食有無の体組成・パフォーマンス影響は研究結果が複合的。目的(減量/増量/筋肥大)・空腹耐性・スケジュール・運動時間を考慮した個別化提案が標準。一律強制・断言・無関係視はいずれも不適切。",
    explanationExam:
      "栄養カウンセリング頻出。個別化原則。",
    whyOtherChoicesAreWrong: [
      "(正解)個別化提案",
      "強要は個別性無視",
      "断言は誤情報",
      "無関係視は誤り",
    ],
    trapPoint: "『一律のルール』ではなく『一緒に作る』。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["食事配分", "個別化"],
    tags: ["nutrition", "client_response"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-881",
    chapterId: "c-14",
    lessonId: "l-14-1",
    type: "client_response",
    question:
      "高齢クライアントの心肺持久力評価で、最大運動負荷試験ではなくサブマキシマル試験(例: 6分間歩行・段差昇降テスト)が選好される理由として最も妥当なものはどれか。",
    choices: [
      "心血管リスク低減と医療連携なし環境での実施可能性を両立できる",
      "最大運動負荷より評価精度が高い",
      "全クライアントが100%最大値で実施する必要があるため",
      "心拍数モニタリングが不要であるため",
    ],
    correctIndex: 0,
    explanationElementary:
      "高齢の人に最大まで運動させると危ない。だから安全にできる範囲のテストで持久力を見る。",
    explanationTrainer:
      "高齢者・心血管リスク層では最大運動負荷試験のリスクが高い。6分間歩行・段差昇降などのサブマキシマル試験で安全性と評価実施可能性を両立する。精度はゴールド標準より劣るが現場適応性高い。",
    explanationExam:
      "高齢者評価頻出。サブマキシマルの意義。",
    whyOtherChoicesAreWrong: [
      "(正解)安全性+実施可能性",
      "精度は最大未満",
      "100%最大不要",
      "HRモニタリングは推奨",
    ],
    trapPoint: "『最大値が最良』ではない。安全性とのバランス。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["サブマキシマル", "6分間歩行"],
    tags: ["assessment", "special_pop"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-882",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "女性クライアントが『PMS(月経前症候群)の時期は運動が苦痛』と相談。CPTとして最も妥当な対応はどれか。",
    choices: [
      "PMS期は強度を下げる・種目を軽くする・休養に置き換える選択肢を本人と話し合って決める",
      "PMS期も通常メニューを継続させる",
      "PMS期は完全休養を強要する",
      "PMSは気のせいと一蹴する",
    ],
    correctIndex: 0,
    explanationElementary:
      "PMSで運動がつらい時期は、軽くする・休む・別の種目に変えるなど、本人と一緒に選び方を決める。",
    explanationTrainer:
      "PMS期の運動許容度は個人差大。低強度有酸素・軽負荷・休養への置換を本人選択で対応するのが標準。通常継続強制・休養強要・症状軽視はいずれも信頼関係毀損・健康リスク。",
    explanationExam:
      "女性指導頻出。PMS配慮+選択尊重。",
    whyOtherChoicesAreWrong: [
      "(正解)選択肢+本人決定",
      "強制継続は不適",
      "完全休養強要は越境",
      "症状軽視は信頼毀損",
    ],
    trapPoint: "『誰でも同じ』ではない。個別配慮を。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["PMS", "月経周期"],
    tags: ["female_bodymake", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-883",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "ブルガリアンスプリットスクワットで膝が前に大きく出る代償を抑え、臀筋優位刺激を高める修正として最も妥当なものはどれか。",
    choices: [
      "前脚位置を前方に1足長分シフトし、後脚側ベンチを高めにせず脛をほぼ垂直に保つ",
      "前脚をベンチ近くに寄せる",
      "上体を後方に大きく倒す",
      "前脚を完全に伸展させた状態で開始する",
    ],
    correctIndex: 0,
    explanationElementary:
      "ブルガリアンで膝が前に出すぎるなら、前足を前に1足分動かす。これで脛がまっすぐ立ち、お尻に効きやすい。",
    explanationTrainer:
      "前脚前方シフトで脛垂直保持し膝モーメント減・股関節伸展モーメント増→臀筋優位刺激。ベンチ近接・後傾過剰・前脚完全伸展は膝負荷増/不安定化/開始姿勢失敗の原因。",
    explanationExam:
      "片脚種目分析頻出。スタンス調整の効果。",
    whyOtherChoicesAreWrong: [
      "(正解)前方シフト+脛垂直",
      "ベンチ近接は膝負荷増",
      "後傾過剰は不安定",
      "完全伸展開始は不適切",
    ],
    trapPoint: "『深く下げる=効く』より『脛の角度』が重要。",
    relatedMuscles: ["大殿筋", "大腿四頭筋"],
    relatedExercises: ["ブルガリアンスプリットスクワット"],
    relatedTerms: ["脛角度", "股関節モーメント"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-884",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "term",
    question:
      "クロスエデュケーション(片側トレーニングが対側に与える神経筋効果)の主な特徴として最も妥当なものはどれか。",
    choices: [
      "片側のレジスタンストレーニングで対側の筋力が一定程度向上する神経適応",
      "片側を鍛えると対側の筋肥大が同程度起きる",
      "全く効果はない",
      "対側の柔軟性のみ向上する",
    ],
    correctIndex: 0,
    explanationElementary:
      "右だけ筋トレしても左にもちょっと効果が出ることがある。これは神経の働きで起こる現象。",
    explanationTrainer:
      "クロスエデュケーションは片側レジスタンスで対側の筋力が約7-15%向上する神経適応現象。中枢神経系の運動制御変化が主因とされ筋肥大の対側転移は限定的。リハビリ・固定後復帰の応用がある。",
    explanationExam:
      "神経適応頻出。臨床応用。",
    whyOtherChoicesAreWrong: [
      "(正解)神経適応で対側筋力向上",
      "肥大の対側転移は限定的",
      "効果ありとされる",
      "柔軟性のみは誤り",
    ],
    trapPoint: "『神経適応』と『筋肥大』を分けて考える。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クロスエデュケーション", "神経適応"],
    tags: ["physiology"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-885",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "学習段階のフィッツ&ポズナーの3段階(認知段階・連合段階・自動化段階)について、新規種目導入時にCPTが意識すべき指導アプローチとして最も妥当なものはどれか。",
    choices: [
      "認知段階は明確な分解説明+視覚モデル、連合段階はFB+微調整、自動化段階は外的注意焦点+負荷漸進が中心",
      "全段階で同じ口頭説明を繰り返す",
      "認知段階から負荷最大化する",
      "自動化段階で詳細な解剖説明をする",
    ],
    correctIndex: 0,
    explanationElementary:
      "新しい動きの学習は『理解する段階→組み立てる段階→自動的にできる段階』で、それぞれ指導の仕方が違う。",
    explanationTrainer:
      "Fitts & Posner学習3段階で認知段階=明確な分解説明+視覚モデル、連合段階=FB+微調整、自動化段階=外的注意焦点+負荷漸進が中心。同一指導の繰り返し・段階無視・解剖説明過剰はいずれも非効率。",
    explanationExam:
      "運動学習理論頻出。3段階の指導差。",
    whyOtherChoicesAreWrong: [
      "(正解)段階別アプローチ",
      "同一指導は非効率",
      "認知段階負荷最大は不適",
      "自動化段階解剖説明は遅い",
    ],
    trapPoint: "『何を教えるか』より『どの段階で教えるか』。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["Fitts & Posner", "学習3段階"],
    tags: ["client_response"],
    difficulty: 5,
    importance: "B",
  },
  {
    id: "q-mix-886",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "CPTがクライアントから過剰な経済的便宜(高額ギフト・無償サービス)の申し出を受けた場合、最も妥当な対応はどれか。",
    choices: [
      "職業倫理・利益相反観点から丁重に辞退し、辞退理由を率直に説明する",
      "全て無条件で受け取る",
      "黙って受け取り続ける",
      "他のクライアントにも公平に同様の便宜を要求する",
    ],
    correctIndex: 0,
    explanationElementary:
      "クライアントから高価な物や無料サービスをもらうのは、判断が偏ったりトラブルになりやすい。丁寧に断る。",
    explanationTrainer:
      "過剰な経済的便宜の受領は利益相反・職業倫理規程違反の典型例。丁重な辞退+理由説明が標準。無条件受領・黙認・横展開はいずれも倫理違反。",
    explanationExam:
      "倫理頻出。利益相反の管理。",
    whyOtherChoicesAreWrong: [
      "(正解)辞退+説明",
      "無条件受領は利益相反",
      "黙認は信頼破壊",
      "横展開は不公正",
    ],
    trapPoint: "『感謝の気持ち』を境界線越えの理由にしない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["利益相反", "倫理"],
    tags: ["legal_ethics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-887",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "スポット時に複数人が同時に介入する場合の役割分担として最も妥当なものはどれか。",
    choices: [
      "リーダースポッターを明確化し、合図・タイミング・受け持ち位置を事前に分担する",
      "全員が同時に独立して判断する",
      "誰もリーダーを決めない",
      "全員が同じ場所から介入する",
    ],
    correctIndex: 0,
    explanationElementary:
      "補助を複数人でやる時は『誰がリーダーか』『誰がどこを持つか』『合図のタイミング』を事前に決める。",
    explanationTrainer:
      "複数スポッター介入では明確なリーダー設定+役割分担(中央・両端)+共通合図が標準。独立判断・リーダー不在・同位置集中は介入混乱・抜け落ち・衝突のリスク。",
    explanationExam:
      "スポッティング頻出。複数スポッター運用。",
    whyOtherChoicesAreWrong: [
      "(正解)リーダー+役割分担",
      "独立判断は衝突リスク",
      "リーダー不在は混乱",
      "同位置集中は無効",
    ],
    trapPoint: "『多人数=安全』ではない。役割設計が要。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["複数スポッター", "リーダー"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-888",
    chapterId: "c-8",
    lessonId: "l-8-2",
    type: "term",
    question:
      "RPE(自覚的運動強度・Borg6-20スケール)で『13(ややきつい)』に該当するクライアント主観の典型表現として最も妥当なものはどれか。",
    choices: [
      "「会話は短文ならできるが息が弾む」程度の中強度",
      "「全力で会話不能」レベル",
      "「軽い散歩」レベル",
      "「完全休息」レベル",
    ],
    correctIndex: 0,
    explanationElementary:
      "RPE13は『軽すぎず・きつすぎない・短い会話ならできる』くらいの中強度。",
    explanationTrainer:
      "Borg 6-20スケールでRPE13は『somewhat hard(ややきつい)』に該当し、中強度運動の主観指標。会話は短文可・息は弾むが完結。RPE17以降は会話困難、RPE9以下は軽強度。",
    explanationExam:
      "RPE頻出。Borg各レベルの主観対応。",
    whyOtherChoicesAreWrong: [
      "(正解)短文会話可+息弾む",
      "全力会話不能は17以上",
      "軽い散歩は9以下",
      "完全休息は6",
    ],
    trapPoint: "Borg数値=心拍数×10の目安(健常者)。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RPE", "Borg"],
    tags: ["assessment", "program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-889",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "サーキットトレーニングの主な特徴として最も妥当なものはどれか。",
    choices: [
      "複数種目を最小休息で順次実施し全身刺激+心肺刺激+時間効率を狙う構成",
      "1種目を高重量で長時間休息する構成",
      "ストレッチのみで構成する",
      "瞑想時間を中心に構成する",
    ],
    correctIndex: 0,
    explanationElementary:
      "サーキットは複数の種目を休まず順番に回して、全身と心肺をいっぺんに鍛える方法。",
    explanationTrainer:
      "サーキットトレーニングは複数種目(5-15)を短休息で順次実施し全身刺激+心肺刺激+時間効率を実現。中-高強度短休息で代謝ストレスも稼げる。高重量長休息・ストレッチのみ・瞑想中心とは別構成。",
    explanationExam:
      "メソッド頻出。サーキットの目的。",
    whyOtherChoicesAreWrong: [
      "(正解)複数種目+短休息+全身/心肺",
      "高重量長休息は別目的",
      "ストレッチのみは別目的",
      "瞑想は別概念",
    ],
    trapPoint: "『総合刺激』が狙いで個別最大化ではない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["サーキット", "メソッド"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-890",
    chapterId: "c-12",
    lessonId: "l-12-2",
    type: "nutrition",
    question:
      "クライアントから『カフェインは運動に効果ある?』と相談された。CPTとして最も妥当な回答はどれか。",
    choices: [
      "中強度〜高強度持久・筋力パフォーマンスへの軽度向上エビデンスがある(体重1kgあたり3-6mg/運動30-60分前)。ただし不眠/動悸/不整脈リスクや個人差・依存性に注意",
      "全クライアントに無制限摂取を勧める",
      "効果は全くないと断言する",
      "妊婦・高血圧者を含む全クライアントに同量推奨する",
    ],
    correctIndex: 0,
    explanationElementary:
      "カフェインは運動の前に体重×3〜6mgくらいで持久力や筋力に少し効くことがある。でも個人差や副作用、妊娠中などの注意点もある。",
    explanationTrainer:
      "カフェインの運動パフォーマンス向上エビデンス(中-高強度持久・筋力)はメタ解析で支持。推奨量3-6mg/kg・運動30-60分前。不眠・動悸・不整脈・依存性・個人差・妊婦/心疾患禁忌等の配慮が必要。CPTスコープ内では一般教育まで、医療管理が必要な人は医師相談。",
    explanationExam:
      "サプリ・エルゴジェニック頻出。カフェイン。",
    whyOtherChoicesAreWrong: [
      "(正解)量+タイミング+注意点を含む説明",
      "無制限推奨は危険",
      "効果なし断言は誤り",
      "全員同量は個別性無視",
    ],
    trapPoint: "効果はあるが万能ではない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["カフェイン", "エルゴジェニック"],
    tags: ["nutrition"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-891",
    chapterId: "c-14",
    lessonId: "l-14-2",
    type: "client_response",
    question:
      "クライアントの薬剤(抗凝固薬・ワルファリン服用中)を申告された場合、CPTとして最も妥当な配慮はどれか。",
    choices: [
      "出血/転倒リスクを高める種目を制限し、医師との連携前提で適切な負荷設計を行う",
      "通常メニューを変更せず実施する",
      "薬を一時中止させる",
      "全運動を完全に中止させる",
    ],
    correctIndex: 0,
    explanationElementary:
      "血液をサラサラにする薬を飲んでいる人は、出血や転倒が大きな問題になりやすい。お医者さんと相談して種目を選ぶ。",
    explanationTrainer:
      "抗凝固薬服用クライアントは打撲・転倒・微細出血のリスクが上昇。コンタクト性・高転倒リスク・極高負荷種目を制限し、医師連携前提で安全な負荷設計を行う。服薬中断指示はスコープ外、全中止は機能維持を妨げる。",
    explanationExam:
      "薬剤×運動頻出。抗凝固薬対応。",
    whyOtherChoicesAreWrong: [
      "(正解)出血/転倒リスク回避+医療連携",
      "通常メニューは不適",
      "服薬中断はスコープ外",
      "全中止は不要",
    ],
    trapPoint: "『血液サラサラ=健康』ではなく出血リスクを意識。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["抗凝固薬", "ワルファリン"],
    tags: ["special_pop", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-892",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "妊娠後期(28週以降)の女性クライアントの運動継続について、避けるべき種目として最も妥当なものはどれか。",
    choices: [
      "仰臥位を長時間維持する種目(大静脈圧迫リスク)・転倒リスクの高い不安定動作・バルサルバ法を伴う高負荷",
      "全種目を完全に避ける",
      "下肢のリンパ循環を促す軽い運動",
      "深呼吸を含むストレッチ",
    ],
    correctIndex: 0,
    explanationElementary:
      "妊娠後期は『あお向けに長くいる』『転びやすい動き』『息を強くこらえる重い運動』を避ける。",
    explanationTrainer:
      "妊娠後期の運動制限項目は仰臥位長時間(下大静脈圧迫→低血圧)・転倒リスク高(平衡感覚変化+腹部前突)・バルサルバ法を伴う高負荷(血圧急上昇)。全中止は通常不要、軽運動・ストレッチは一般に許容。医師許可前提。",
    explanationExam:
      "妊娠期運動頻出。後期の禁忌種目。",
    whyOtherChoicesAreWrong: [
      "(正解)仰臥位長時間+転倒+バルサルバ",
      "全中止は通常不要",
      "リンパ運動は推奨",
      "深呼吸ストレッチは一般可",
    ],
    trapPoint: "『妊娠=完全安静』ではなく『特定リスク回避』。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["妊娠後期", "仰臥位制限"],
    tags: ["female_bodymake", "special_pop", "safety"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-893",
    chapterId: "c-7",
    lessonId: "l-7-2",
    type: "exercise_analysis",
    question:
      "シーテッドショルダープレスで肩関節インピンジメントリスクを下げる技術として最も妥当なものはどれか。",
    choices: [
      "肩甲骨上方回旋+前鋸筋活性化を伴うバー軌道で、肩関節最大屈曲位での過剰な前方圧を避ける",
      "肘を体側より大きく後方に引いて開始する",
      "頸椎を最大伸展させて挙上する",
      "肩を最大にすくめて挙上する",
    ],
    correctIndex: 0,
    explanationElementary:
      "肩のプレスで痛みを避けるには、肩甲骨が一緒に動いて『肩の中の空間』を保ったまま上げるのが大事。",
    explanationTrainer:
      "肩甲骨上方回旋+前鋸筋活性化により肩峰下空間を確保しインピンジメントリスクを軽減。肘の極端な後方位・頸椎過伸展・肩すくみは肩甲上腕リズム破綻・組織ストレスを生む。",
    explanationExam:
      "ショルダープレス頻出。肩の安全管理。",
    whyOtherChoicesAreWrong: [
      "(正解)肩甲骨上方回旋+前鋸活性",
      "極端後方位は肩リスク",
      "頸椎過伸展は別リスク",
      "肩すくみは僧帽筋上部過剰",
    ],
    trapPoint: "『肩関節は孤立して動かない』。肩甲骨と一体で。",
    relatedMuscles: ["三角筋", "前鋸筋", "僧帽筋下部"],
    relatedExercises: ["ショルダープレス"],
    relatedTerms: ["インピンジメント", "肩甲上腕リズム"],
    tags: ["biomechanics", "exercise_analysis"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-894",
    chapterId: "c-9",
    lessonId: "l-9-1",
    type: "program_design",
    question:
      "硬式テニス選手の競技直前ウォームアップで、最も特異性の高い構成はどれか。",
    choices: [
      "全身体温上昇→動的ストレッチ→ショット動作の段階的反復(シャドー→低速ボール→競技速度)",
      "60秒×全身静的ストレッチを中心とする",
      "完全休息で温存する",
      "限界1RM挑戦で神経系を起こす",
    ],
    correctIndex: 0,
    explanationElementary:
      "本番直前のウォームアップは、体を温めて動かして、最後に競技に似た動きを段階的に増やすのが特異性高い。",
    explanationTrainer:
      "RAMPプロトコルに沿ったRaise→Activate/Mobilize→Potentiateで体温上昇→動的ストレッチ→競技特異動作の段階反復が標準。長時間静的・完全休息・限界挑戦はパフォーマンス急性低下や疲労蓄積で不適。",
    explanationExam:
      "ウォームアップ頻出。特異性原則の応用。",
    whyOtherChoicesAreWrong: [
      "(正解)RAMP+特異反復",
      "長時間静的はパワー低下",
      "完全休息はウォームアップ不足",
      "限界挑戦は本番疲労",
    ],
    trapPoint: "『直前ストレッチ=安全』ではない。タイミングと種類で。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["RAMP", "特異性"],
    tags: ["flexibility", "warmup", "program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-895",
    chapterId: "c-16",
    lessonId: "l-16-1",
    type: "client_response",
    question:
      "セッション中にクライアントが『ジムに通うのが嫌になってきた』と打ち明けた。CPTとして最も妥当な初期対応はどれか。",
    choices: [
      "気持ちを否定せず傾聴し、嫌になった具体的要因(時間/疲労/環境/関係/目標ズレ)を一緒に特定する",
      "気合いが足りないと叱る",
      "別のジムを勧める",
      "発言を無視して通常メニューを続ける",
    ],
    correctIndex: 0,
    explanationElementary:
      "通うのが嫌になった時、それを否定せずに、何が原因かを一緒に探すのがコーチの仕事。",
    explanationTrainer:
      "動機低下の発言は重要なシグナル。否定せず傾聴し具体的阻害要因(時間/疲労/環境/関係/目標ズレ)を共同特定するのが標準対応。叱責・別ジム勧誘・無視はいずれも信頼関係毀損・継続率低下リスク。",
    explanationExam:
      "コーチング頻出。動機低下対応。",
    whyOtherChoicesAreWrong: [
      "(正解)傾聴+要因特定",
      "叱責は反発",
      "別ジム勧誘は越境",
      "無視は信頼毀損",
    ],
    trapPoint: "『気合論』ではなく『情報収集』が先。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["動機低下", "傾聴"],
    tags: ["client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-896",
    chapterId: "c-17",
    lessonId: "l-17-1",
    type: "safety",
    question:
      "クライアントの個人情報をクラウドストレージで管理する場合、最も妥当なセキュリティ配慮はどれか。",
    choices: [
      "暗号化通信・多要素認証・アクセス権限最小化・定期的なバックアップとログ監査",
      "クラウドサービスの初期設定のまま使用",
      "全スタッフに管理者権限を付与",
      "パスワードを共有メモで管理",
    ],
    correctIndex: 0,
    explanationElementary:
      "お客さんの情報をクラウドで管理するなら、通信を暗号化・2段階認証・必要な人だけアクセス・バックアップが基本。",
    explanationTrainer:
      "クラウド個情報管理の標準は暗号化通信(TLS)+多要素認証+アクセス権限最小化(role-based)+定期バックアップ+ログ監査。初期設定運用・全員管理者・共有パスワードはいずれもセキュリティ不備で個情報漏洩リスク。",
    explanationExam:
      "個情報セキュリティ頻出。基本的な技術配慮。",
    whyOtherChoicesAreWrong: [
      "(正解)暗号化+MFA+権限最小+監査",
      "初期設定は脆弱",
      "全員管理者は権限過剰",
      "共有パスワードは違反",
    ],
    trapPoint: "『便利だから』が脆弱性を生む。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["クラウドセキュリティ", "MFA"],
    tags: ["legal_ethics"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-897",
    chapterId: "c-18",
    lessonId: "l-18-1",
    type: "safety",
    question:
      "クライアントへスポット技術を指導する場合、まず教える優先順位として最も妥当なものはどれか。",
    choices: [
      "種目特異性のリスク把握→事前合図合意→介入の最小化原則→緊急停止判断",
      "見栄えの良い構え方を最初に",
      "詳細な解剖学を最初に",
      "心理的会話術を最初に",
    ],
    correctIndex: 0,
    explanationElementary:
      "スポットの教え方は『どんなリスクがある種目か→合図を決める→必要な分だけ介入→ヤバい時は止める』の順。",
    explanationTrainer:
      "スポット教育の順序は種目特異リスク把握→事前合図合意→介入最小化原則→緊急停止判断が標準。形式的構え・解剖学詳細・会話術は中心スキルではない。",
    explanationExam:
      "スポッティング教育頻出。優先順位。",
    whyOtherChoicesAreWrong: [
      "(正解)リスク→合図→最小介入→停止",
      "構えはスキルの一部",
      "解剖学詳細は補助",
      "会話術は副次",
    ],
    trapPoint: "形式から入らず本質から。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポッティング教育"],
    tags: ["spotting", "safety"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-898",
    chapterId: "c-8",
    lessonId: "l-8-1",
    type: "term",
    question:
      "サイズの原則(Hennemanの大きさの原理)の内容として最も正しいものはどれか。",
    choices: [
      "弱い刺激では小さい運動単位(I型)から動員され、強くなるにつれ大きい運動単位(II型)が追加される",
      "全運動単位が同時に動員される",
      "II型が先に動員される",
      "刺激強度と運動単位サイズは無関係",
    ],
    correctIndex: 0,
    explanationElementary:
      "筋肉は『弱い刺激は小さな運動単位から、強くなるほど大きい運動単位を追加』する順番で動員される。",
    explanationTrainer:
      "Hennemanのサイズ原理ではα運動ニューロンの興奮閾値が細胞体サイズに比例し、弱い刺激ではI型(小)が先に動員され、強くなるにつれIIa→IIxの順で動員される。高強度・高速動作で大運動単位を優先動員する。",
    explanationExam:
      "神経生理頻出。運動単位動員順序。",
    whyOtherChoicesAreWrong: [
      "(正解)小→大の順",
      "同時動員は誤り",
      "II型先行は誤り",
      "無関係は誤り",
    ],
    trapPoint: "『重い=同時動員』ではなく順序がある。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["サイズ原理", "運動単位"],
    tags: ["physiology"],
    difficulty: 5,
    importance: "A",
  },
  {
    id: "q-mix-899",
    chapterId: "c-10",
    lessonId: "l-10-1",
    type: "program_design",
    question:
      "ドロップセット(限界後に重量を下げて続行)の主な狙いとして最も妥当なものはどれか。",
    choices: [
      "限界後にさらに代謝ストレス・運動単位動員機会を増やし筋肥大刺激を高める高度技法",
      "毎セッション全種目でドロップセットを実施する基本技法",
      "1RM筋力向上を狙う技法",
      "完全休養を狙う技法",
    ],
    correctIndex: 0,
    explanationElementary:
      "ドロップセットは『もう上がらない』からさらに重量を下げて続けて、筋肉に追い込みをかける高度な方法。",
    explanationTrainer:
      "ドロップセットは限界後に重量低減を反復し代謝ストレス・運動単位動員機会・トレーニングボリュームを増大させる高度技法。全種目・全セッション適用は疲労蓄積で逆効果。1RM筋力向上には不適、完全休養とは別。",
    explanationExam:
      "高度技法頻出。ドロップセットの位置づけ。",
    whyOtherChoicesAreWrong: [
      "(正解)限界後の追い込み",
      "全種目適用は過剰",
      "1RM向上には不向き",
      "休養とは別",
    ],
    trapPoint: "高度技法は使い方とタイミング。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["ドロップセット", "高度技法"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "B",
  },
  {
    id: "q-mix-900",
    chapterId: "c-12",
    lessonId: "l-12-1",
    type: "nutrition",
    question:
      "減量プラトーを打破するためのCPTの戦略として最も現実的かつ安全なものはどれか。",
    choices: [
      "総摂取量・消費量の再計測+運動強度/頻度の微調整+睡眠/ストレス管理+体重ではなく体組成や習慣指標の進捗確認",
      "極端な絶食を1週間以上実施する",
      "脱水で体重を急減させる",
      "サウナで体重を計測する",
    ],
    correctIndex: 0,
    explanationElementary:
      "減量が止まったら、食事と運動を見直して、睡眠とストレスも整える。体重以外の指標も大事。",
    explanationTrainer:
      "減量プラトー打破は摂取/消費の再計測(食事ログ・活動量)+運動微調整(強度/頻度/種目変動)+睡眠/ストレス管理+体重以外の体組成/習慣指標の進捗確認が安全な戦略。極端絶食・脱水・サウナ計量はリスク+持続性なし。",
    explanationExam:
      "減量カウンセリング頻出。プラトー対応。",
    whyOtherChoicesAreWrong: [
      "(正解)摂取/消費+運動+睡眠/ストレス",
      "極端絶食は危険",
      "脱水減量はリスク",
      "サウナ計量は無意味",
    ],
    trapPoint: "『見かけの体重』に振り回されない。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["減量プラトー"],
    tags: ["nutrition", "client_response"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-901",
    chapterId: "c-13",
    lessonId: "l-13-1",
    type: "term",
    question:
      "FITT-VP原則(運動処方の構成要素)に含まれる項目の組み合わせとして最も正しいものはどれか。",
    choices: [
      "Frequency(頻度)・Intensity(強度)・Time(時間)・Type(種目)・Volume(量)・Progression(漸進)",
      "Food・Income・Travel・Time・Volume・Position",
      "Frequency・Income・Time・Type・Vacation・Plan",
      "Family・Income・Time・Type・Volume・Position",
    ],
    correctIndex: 0,
    explanationElementary:
      "FITT-VPは運動処方の6要素『頻度・強度・時間・種目・総量・漸進』を表す頭文字。",
    explanationTrainer:
      "FITT-VPはACSM推奨の運動処方フレームワーク。Frequency(頻度)・Intensity(強度)・Time(時間)・Type(種目)・Volume(総量)・Progression(漸進)の6要素で個別処方を構造化する。",
    explanationExam:
      "運動処方頻出。FITT-VPの6要素。",
    whyOtherChoicesAreWrong: [
      "(正解)6要素",
      "Food等は無関係",
      "Vacationは無関係",
      "Familyは無関係",
    ],
    trapPoint: "FITT-VPの『VP』はVolume+Progression。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["FITT-VP", "運動処方"],
    tags: ["program_design"],
    difficulty: 4,
    importance: "A",
  },
  {
    id: "q-mix-902",
    chapterId: "c-15",
    lessonId: "l-15-1",
    type: "female_bodymake",
    question:
      "女性クライアントが『筋トレ後に乳房痛が出る』と相談。CPTとして最も妥当な対応はどれか。",
    choices: [
      "適切な機能性スポーツブラの着用・サイズ確認・ROM配慮+症状継続なら医療相談を促す",
      "気のせいとして無視する",
      "個別の医療助言を独自に行う",
      "体重を減らすよう強要する",
    ],
    correctIndex: 0,
    explanationElementary:
      "筋トレ後の胸の痛みは、合うスポブラの選び方や動きの工夫で改善することが多い。症状が続くなら病院へ。",
    explanationTrainer:
      "運動後の乳房不快感はスポーツブラのサイズ・サポート性能・運動衝撃・組織状態など多因子。機能性ブラ選定+サイズ確認+ROM配慮+症状継続時の医療相談促しが標準。無視・独自医療助言・減量強要は不適切。",
    explanationExam:
      "女性指導頻出。スポーツブラと運動。",
    whyOtherChoicesAreWrong: [
      "(正解)ブラ選定+ROM+医療連携",
      "無視は不誠実",
      "医療助言はスコープ外",
      "減量強要は不適切",
    ],
    trapPoint: "『言いにくい話題』を避けず適切に対応。",
    relatedMuscles: [],
    relatedExercises: [],
    relatedTerms: ["スポーツブラ", "女性指導"],
    tags: ["female_bodymake", "safety", "client_response"],
    difficulty: 4,
    importance: "B",
  },
];

export const getQuiz = (id: string) => quizzes.find((q) => q.id === id);
export const getQuizzesByLesson = (lid: string) =>
  quizzes.filter((q) => q.lessonId === lid);
export const getQuizzesByChapter = (cid: string) =>
  quizzes.filter((q) => q.chapterId === cid);
