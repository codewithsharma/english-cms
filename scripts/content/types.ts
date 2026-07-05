/**
 * Shared curriculum types for Strapi content loading.
 */
export type VocabularyItem = {
  word: string;
  meaningLocal: string;
  exampleSentence: string;
};

export type QuizConfigItem = {
  gameType:
    | "TranslatePhrase"
    | "TrueFalse"
    | "WordMatch"
    | "DragTheWord"
    | "SentenceScramble"
    | "OddOneOut";
  data: Record<string, unknown>;
};

export type LessonContent = {
  lessonNumber: number;
  levelTier: string;
  vocabulary: VocabularyItem[];
  grammarPoint: string;
  grammarExplanation: string;
  exampleSentences: string[];
  speakingPrompt: string;
  targetReferenceText: string;
  passThresholdUI: number | null;
  quizConfig: QuizConfigItem[];
};

export type TopicContent = {
  slug: string;
  title: string;
  levelTier: string;
  order: number;
  lessons: LessonContent[];
};

export type CourseTopicsLoad = {
  courseSlug: string;
  topics: TopicContent[];
};

export type CourseRecord = {
  slug: string;
  title: string;
  description: string;
  order: number;
  unlockLevel: number;
};

export type FullCourseLoad = {
  course: CourseRecord;
  topics: TopicContent[];
};
