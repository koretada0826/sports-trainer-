export type Importance = "A" | "B" | "C";
export type Difficulty = 1 | 2 | 3 | 4 | 5;
export type StudyPlan = "15min" | "30min" | "60min" | "90min" | "120min";

export type LessonCategory =
  | "exam_overview"
  | "anatomy"
  | "joint"
  | "physiology"
  | "exercise"
  | "nutrition"
  | "programming"
  | "assessment"
  | "safety"
  | "female_bodymake";

export type QuizType =
  | "term"
  | "anatomy"
  | "joint_action"
  | "exercise_analysis"
  | "program_design"
  | "nutrition"
  | "safety"
  | "client_response"
  | "female_bodymake"
  | "trap"
  | "case_study";

export type MistakeReason =
  | "unknown_term"
  | "term_confusion"
  | "muscle_action"
  | "joint_action"
  | "exercise_muscle_link"
  | "safety_priority"
  | "nutrition_concept"
  | "misread_question"
  | "trap_fall"
  | "field_application";

export type VisualType = "muscle" | "joint" | "exercise" | "concept";

export type Chapter = {
  id: string;
  title: string;
  description: string;
  order: number;
  importance: Importance;
  requiredScore: number;
  lessonIds: string[];
  bossQuizIds: string[];
};

export type Lesson = {
  id: string;
  chapterId: string;
  order: number;
  title: string;
  category: LessonCategory;
  difficulty: Difficulty;
  importance: Importance;
  examFrequency: 1 | 2 | 3 | 4 | 5;
  practicalValue: 1 | 2 | 3 | 4 | 5;
  bodyMakeValue: 1 | 2 | 3 | 4 | 5;
  unlockedBy: string[];
  requiredScore: number;
  goals: string[];
  elementaryExplanation: string;
  trainerExplanation: string;
  examExplanation: string;
  visualType: VisualType;
  visualKey?: string;
  relatedMuscles: string[];
  relatedJoints: string[];
  relatedExercises: string[];
  relatedTerms: string[];
  bodyMakeApplication: string;
  commonMistakes: string[];
  memoryTips: string[];
  keyPoints: string[];
  quizIds: string[];
  estimatedMinutes: number;
};

export type Quiz = {
  id: string;
  chapterId: string;
  lessonId: string;
  type: QuizType;
  question: string;
  choices: string[];
  correctIndex: 0 | 1 | 2 | 3;
  explanationElementary: string;
  explanationTrainer: string;
  explanationExam: string;
  whyOtherChoicesAreWrong: string[];
  trapPoint: string;
  relatedMuscles: string[];
  relatedExercises: string[];
  relatedTerms: string[];
  tags: string[];
  difficulty: Difficulty;
  importance: Importance;
};

export type Muscle = {
  id: string;
  name: string;
  reading: string;
  english: string;
  region: "upper" | "lower" | "core" | "rotator_cuff";
  location: string;
  primaryActions: string[];
  relatedJoints: string[];
  relatedExercises: string[];
  bodyMakeUse: string;
  ngForms: string[];
  memoryTip: string;
  examPoints: string[];
  quizIds: string[];
};

export type Joint = {
  id: string;
  name: string;
  reading: string;
  primaryActions: string[];
  relatedMuscles: string[];
  relatedExercises: string[];
  commonErrors: string[];
  assessmentMethod: string;
  quizIds: string[];
};

export type Exercise = {
  id: string;
  name: string;
  reading: string;
  category: "lower" | "upper_push" | "upper_pull" | "core" | "hip" | "full_body";
  primaryMuscles: string[];
  secondaryMuscles: string[];
  jointActions: string[];
  formCues: string[];
  ngForms: string[];
  correctionCues: string[];
  beginnerNote: string;
  femaleBodyMakeUse: string;
  contraindications: string[];
  quizIds: string[];
};

export type QuizAttempt = {
  quizId: string;
  selectedIndex: number;
  correct: boolean;
  answeredAt: string;
  mistakeReason?: MistakeReason;
};

export type ReviewItem = {
  quizId: string;
  wrongCount: number;
  correctStreak: number;
  lastReviewedAt: string;
  nextReviewAt: string;
  intervalStage: 0 | 1 | 2 | 3 | 4;
  tags: string[];
  mistakeReasons: MistakeReason[];
};

export type MockExamResult = {
  id: string;
  type: "mini20" | "mid50" | "full100" | "boss";
  chapterId?: string;
  startedAt: string;
  finishedAt: string;
  totalQuestions: number;
  correctCount: number;
  byCategory: Record<string, { total: number; correct: number }>;
  byImportance: Record<Importance, { total: number; correct: number }>;
  weakTags: string[];
};

export type Progress = {
  studyPlan: StudyPlan;
  completedLessonIds: string[];
  unlockedLessonIds: string[];
  quizAttempts: QuizAttempt[];
  wrongQuizIds: string[];
  reviewItems: ReviewItem[];
  mockResults: MockExamResult[];
  studyStreak: number;
  totalStudyMinutes: number;
  lastStudiedAt: string | null;
  todayMinutes: number;
  todayDate: string | null;
  onboarded: boolean;
};
