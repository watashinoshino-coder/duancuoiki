export type UnitId = 1 | 2 | 3 | 4 | 5;

export type NavSection =
  | 'dashboard'
  | 'theory'
  | 'flashcards'
  | 'practice'
  | 'exam'
  | 'progress'
  | 'study';

export type QuestionType =
  | 'Vocabulary'
  | 'Word Form'
  | 'Grammar'
  | 'Tenses'
  | 'Modal Verbs'
  | 'Stative and Action Verbs'
  | 'Gerunds'
  | 'Participle Clauses'
  | 'Sentence Completion'
  | 'Error Identification';

export type Difficulty = 'easy' | 'medium' | 'hard';

export interface UnitMeta {
  id: UnitId;
  code: string;
  title: string;
  vietnameseTitle: string;
  description: string;
  grammarFocus: string[];
  coreTakeaways: string[];
  commonConfusions: {
    title: string;
    pairA: string;
    pairB: string;
    distinction: string;
    example: string;
  }[];
}

export interface VocabItem {
  id: string;
  unit: UnitId;
  word: string;
  ipa: string;
  partOfSpeech: string;
  meaning: string;
  example: string;
  exampleTranslation: string;
}

export interface GrammarComparisonRow {
  criterion: string;
  left: string;
  right: string;
}

export interface GrammarExample {
  en: string;
  vi: string;
  note?: string;
}

export interface GrammarTopic {
  id: string;
  unit: UnitId;
  title: string;
  definition: string;
  formulas: string[];
  usages: string[];
  signals?: string[];
  examples: GrammarExample[];
  comparison?: {
    leftHeader: string;
    rightHeader: string;
    rows: GrammarComparisonRow[];
  };
  commonMistakes: {
    wrong: string;
    correct: string;
    reason: string;
  }[];
  quickMemo: string;
}

export interface GrammarFlashcard {
  id: string;
  unit: UnitId;
  topic: string;
  question: string;
  answer: string;
  example: string;
}

export interface Question {
  id: string;
  unit: UnitId;
  category: 'vocabulary' | 'grammar';
  type: QuestionType;
  difficulty: Difficulty;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  distractorNotes: string;
}

export interface PracticeConfig {
  unit: UnitId | 'all';
  category: 'all' | 'vocabulary' | 'grammar';
  questionType: QuestionType | 'all';
  difficulty: Difficulty | 'all';
  count: 10 | 20 | 30 | 50;
}

export interface PracticeAttemptRecord {
  id: string;
  dateISO: string;
  unit: UnitId | 'all';
  category: 'all' | 'vocabulary' | 'grammar';
  totalQuestions: number;
  correctCount: number;
  score10: number;
  accuracyPercent: number;
}

export interface ExamAttemptRecord {
  id: string;
  dateISO: string;
  durationMinutes: number;
  timeSpentSeconds: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  score10: number;
  accuracyPercent: number;
  unitBreakdown: Record<UnitId, { correct: number; total: number }>;
}

export interface UserProgress {
  studentName: string;
  studiedUnits: UnitId[];
  memorizedVocabIds: string[];
  unrememberedVocabIds: string[];
  memorizedGrammarIds: string[];
  unrememberedGrammarIds: string[];
  practicedQuestionIds: string[];
  wrongQuestionIds: string[];
  topicErrors: Partial<Record<QuestionType, number>>;
  unitErrors: Partial<Record<UnitId, number>>;
  practiceHistory: PracticeAttemptRecord[];
  examHistory: ExamAttemptRecord[];
}
