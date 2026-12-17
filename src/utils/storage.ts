import {
  ExamAttemptRecord,
  PracticeAttemptRecord,
  QuestionType,
  UnitId,
  UserProgress,
} from '../types/study';
import { QuizGradeResult } from './studyEngine';

export const STORAGE_KEY = 'eng11_final_review_v1';

export function createInitialProgress(): UserProgress {
  return {
    studentName: 'Học sinh lớp 11',
    studiedUnits: [],
    memorizedVocabIds: [],
    unrememberedVocabIds: [],
    memorizedGrammarIds: [],
    unrememberedGrammarIds: [],
    practicedQuestionIds: [],
    wrongQuestionIds: [],
    topicErrors: {},
    unitErrors: {},
    practiceHistory: [],
    examHistory: [],
  };
}

export function loadProgress(): UserProgress {
  if (typeof window === 'undefined') return createInitialProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      ...createInitialProgress(),
      ...parsed,
      studiedUnits: Array.isArray(parsed.studiedUnits) ? parsed.studiedUnits : [],
      memorizedVocabIds: Array.isArray(parsed.memorizedVocabIds) ? parsed.memorizedVocabIds : [],
      unrememberedVocabIds: Array.isArray(parsed.unrememberedVocabIds)
        ? parsed.unrememberedVocabIds
        : [],
      memorizedGrammarIds: Array.isArray(parsed.memorizedGrammarIds)
        ? parsed.memorizedGrammarIds
        : [],
      unrememberedGrammarIds: Array.isArray(parsed.unrememberedGrammarIds)
        ? parsed.unrememberedGrammarIds
        : [],
      practicedQuestionIds: Array.isArray(parsed.practicedQuestionIds)
        ? parsed.practicedQuestionIds
        : [],
      wrongQuestionIds: Array.isArray(parsed.wrongQuestionIds) ? parsed.wrongQuestionIds : [],
      topicErrors: parsed.topicErrors ?? {},
      unitErrors: parsed.unitErrors ?? {},
      practiceHistory: Array.isArray(parsed.practiceHistory) ? parsed.practiceHistory : [],
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    };
  } catch {
    return createInitialProgress();
  }
}

export function saveProgress(progress: UserProgress): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors safely
  }
}

export function applyCardStatus(
  progress: UserProgress,
  deck: 'vocab' | 'grammar',
  cardId: string,
  status: 'remembered' | 'unremembered'
): UserProgress {
  if (deck === 'vocab') {
    const mem = new Set(progress.memorizedVocabIds);
    const unmem = new Set(progress.unrememberedVocabIds);
    if (status === 'remembered') {
      mem.add(cardId);
      unmem.delete(cardId);
    } else {
      mem.delete(cardId);
      unmem.add(cardId);
    }
    return {
      ...progress,
      memorizedVocabIds: [...mem],
      unrememberedVocabIds: [...unmem],
    };
  }

  const mem = new Set(progress.memorizedGrammarIds);
  const unmem = new Set(progress.unrememberedGrammarIds);
  if (status === 'remembered') {
    mem.add(cardId);
    unmem.delete(cardId);
  } else {
    mem.delete(cardId);
    unmem.add(cardId);
  }
  return {
    ...progress,
    memorizedGrammarIds: [...mem],
    unrememberedGrammarIds: [...unmem],
  };
}

export function toggleUnitStudied(progress: UserProgress, unitId: UnitId): UserProgress {
  const exists = progress.studiedUnits.includes(unitId);
  const studiedUnits = exists
    ? progress.studiedUnits.filter((id) => id !== unitId)
    : [...progress.studiedUnits, unitId].sort((a, b) => a - b);
  return { ...progress, studiedUnits };
}

export function recordPracticeQuestionResult(
  progress: UserProgress,
  questionId: string,
  questionType: QuestionType,
  unitId: UnitId,
  isCorrect: boolean
): UserProgress {
  const practiced = new Set(progress.practicedQuestionIds);
  practiced.add(questionId);

  const wrong = new Set(progress.wrongQuestionIds);
  const topicErrors = { ...progress.topicErrors };
  const unitErrors = { ...progress.unitErrors };

  if (isCorrect) {
    wrong.delete(questionId);
  } else {
    wrong.add(questionId);
    topicErrors[questionType] = (topicErrors[questionType] ?? 0) + 1;
    unitErrors[unitId] = (unitErrors[unitId] ?? 0) + 1;
  }

  return {
    ...progress,
    practicedQuestionIds: [...practiced],
    wrongQuestionIds: [...wrong],
    topicErrors,
    unitErrors,
  };
}

export function recordPracticeSession(
  progress: UserProgress,
  record: PracticeAttemptRecord
): UserProgress {
  return {
    ...progress,
    practiceHistory: [...progress.practiceHistory, record].slice(-30),
  };
}

export function recordExamResult(
  progress: UserProgress,
  examRecord: ExamAttemptRecord,
  grade: QuizGradeResult,
  questionIds: string[]
): UserProgress {
  const practiced = new Set(progress.practicedQuestionIds);
  questionIds.forEach((id) => practiced.add(id));

  const wrong = new Set(progress.wrongQuestionIds);
  const wrongInExam = new Set(grade.wrongQuestionIds);
  for (const qId of questionIds) {
    if (wrongInExam.has(qId)) {
      wrong.add(qId);
    } else {
      wrong.delete(qId);
    }
  }

  const topicErrors = { ...progress.topicErrors };
  for (const [topic, inc] of Object.entries(grade.topicErrorIncrements)) {
    const key = topic as QuestionType;
    topicErrors[key] = (topicErrors[key] ?? 0) + (inc ?? 0);
  }

  const unitErrors = { ...progress.unitErrors };
  for (const [unitStr, inc] of Object.entries(grade.unitErrorIncrements)) {
    const key = Number(unitStr) as UnitId;
    unitErrors[key] = (unitErrors[key] ?? 0) + (inc ?? 0);
  }

  return {
    ...progress,
    practicedQuestionIds: [...practiced],
    wrongQuestionIds: [...wrong],
    topicErrors,
    unitErrors,
    examHistory: [...progress.examHistory, examRecord].slice(-20),
  };
}
