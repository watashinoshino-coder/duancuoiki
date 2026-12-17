import {
  ExamAttemptRecord,
  PracticeConfig,
  Question,
  QuestionType,
  UnitId,
  UnitMeta,
  UserProgress,
  VocabItem,
} from '../types/study';

export function shuffleArray<T>(items: readonly T[], rng: () => number = Math.random): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function filterVocabulary(
  items: readonly VocabItem[],
  unit: UnitId | 'all',
  searchQuery: string
): VocabItem[] {
  const q = searchQuery.trim().toLowerCase();
  return items.filter((item) => {
    const matchesUnit = unit === 'all' || item.unit === unit;
    if (!matchesUnit) return false;
    if (!q) return true;
    return (
      item.word.toLowerCase().includes(q) ||
      item.meaning.toLowerCase().includes(q) ||
      item.partOfSpeech.toLowerCase().includes(q) ||
      item.example.toLowerCase().includes(q)
    );
  });
}

export function buildPracticeSet(
  questions: readonly Question[],
  config: PracticeConfig,
  rng: () => number = Math.random
): Question[] {
  const filtered = questions.filter((q) => {
    if (config.unit !== 'all' && q.unit !== config.unit) return false;
    if (config.category !== 'all' && q.category !== config.category) return false;
    if (config.questionType !== 'all' && q.type !== config.questionType) return false;
    if (config.difficulty !== 'all' && q.difficulty !== config.difficulty) return false;
    return true;
  });

  const shuffled = shuffleArray(filtered, rng);
  return shuffled.slice(0, Math.min(config.count, shuffled.length));
}

export function buildMockExamSet(
  questions: readonly Question[],
  totalCount: number,
  rng: () => number = Math.random
): Question[] {
  const unitIds: UnitId[] = [1, 2, 3, 4, 5];
  const perUnitBase = Math.floor(totalCount / unitIds.length);
  const remainder = totalCount % unitIds.length;

  const selected: Question[] = [];
  const usedIds = new Set<string>();

  unitIds.forEach((uid, idx) => {
    const targetForUnit = perUnitBase + (idx < remainder ? 1 : 0);
    const pool = shuffleArray(
      questions.filter((q) => q.unit === uid),
      rng
    );
    const picked = pool.slice(0, targetForUnit);
    for (const q of picked) {
      selected.push(q);
      usedIds.add(q.id);
    }
  });

  if (selected.length < totalCount) {
    const remainingPool = shuffleArray(
      questions.filter((q) => !usedIds.has(q.id)),
      rng
    );
    selected.push(...remainingPool.slice(0, totalCount - selected.length));
  }

  return shuffleArray(selected, rng);
}

export interface QuizGradeResult {
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  score10: number;
  accuracyPercent: number;
  unitBreakdown: Record<UnitId, { correct: number; total: number }>;
  wrongQuestionIds: string[];
  topicErrorIncrements: Partial<Record<QuestionType, number>>;
  unitErrorIncrements: Partial<Record<UnitId, number>>;
}

export function gradeQuiz(
  questions: readonly Question[],
  answers: Record<string, number>
): QuizGradeResult {
  const unitBreakdown: Record<UnitId, { correct: number; total: number }> = {
    1: { correct: 0, total: 0 },
    2: { correct: 0, total: 0 },
    3: { correct: 0, total: 0 },
    4: { correct: 0, total: 0 },
    5: { correct: 0, total: 0 },
  };

  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;
  const wrongQuestionIds: string[] = [];
  const topicErrorIncrements: Partial<Record<QuestionType, number>> = {};
  const unitErrorIncrements: Partial<Record<UnitId, number>> = {};

  for (const q of questions) {
    unitBreakdown[q.unit].total += 1;
    const chosen = answers[q.id];
    if (chosen === undefined) {
      unansweredCount += 1;
      wrongQuestionIds.push(q.id);
      topicErrorIncrements[q.type] = (topicErrorIncrements[q.type] ?? 0) + 1;
      unitErrorIncrements[q.unit] = (unitErrorIncrements[q.unit] ?? 0) + 1;
    } else if (chosen === q.correctIndex) {
      correctCount += 1;
      unitBreakdown[q.unit].correct += 1;
    } else {
      incorrectCount += 1;
      wrongQuestionIds.push(q.id);
      topicErrorIncrements[q.type] = (topicErrorIncrements[q.type] ?? 0) + 1;
      unitErrorIncrements[q.unit] = (unitErrorIncrements[q.unit] ?? 0) + 1;
    }
  }

  const totalQuestions = questions.length;
  const score10 =
    totalQuestions === 0 ? 0 : Math.round(((correctCount / totalQuestions) * 10) * 10) / 10;
  const accuracyPercent =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);

  return {
    totalQuestions,
    correctCount,
    incorrectCount,
    unansweredCount,
    score10,
    accuracyPercent,
    unitBreakdown,
    wrongQuestionIds,
    topicErrorIncrements,
    unitErrorIncrements,
  };
}

export function getLatestScore(progress: UserProgress): number | null {
  const latestExam = progress.examHistory[progress.examHistory.length - 1];
  const latestPractice = progress.practiceHistory[progress.practiceHistory.length - 1];
  if (latestExam && latestPractice) {
    return latestExam.dateISO >= latestPractice.dateISO
      ? latestExam.score10
      : latestPractice.score10;
  }
  if (latestExam) return latestExam.score10;
  if (latestPractice) return latestPractice.score10;
  return null;
}

export function getOverallProgressPercent(
  progress: UserProgress,
  totalVocabCount: number,
  totalGrammarFlashcards: number
): number {
  const unitRatio = progress.studiedUnits.length / 5;
  const vocabRatio =
    totalVocabCount > 0 ? Math.min(1, progress.memorizedVocabIds.length / totalVocabCount) : 0;
  const flashcardRatio =
    totalGrammarFlashcards > 0
      ? Math.min(1, progress.memorizedGrammarIds.length / totalGrammarFlashcards)
      : 0;
  const practiceRatio = Math.min(1, progress.practicedQuestionIds.length / 40);
  const weighted = unitRatio * 0.25 + vocabRatio * 0.3 + flashcardRatio * 0.15 + practiceRatio * 0.3;
  return Math.round(weighted * 100);
}

export interface StudyRecommendation {
  title: string;
  description: string;
  actionLabel: string;
  targetSection: 'theory' | 'flashcards' | 'practice' | 'exam' | 'study';
  priority: 'high' | 'medium' | 'low';
}

export function getStudyRecommendations(
  progress: UserProgress,
  units: readonly UnitMeta[],
  totalVocabCount: number
): StudyRecommendation[] {
  const recs: StudyRecommendation[] = [];

  if (progress.wrongQuestionIds.length > 0) {
    recs.push({
      title: `Ôn lại ${progress.wrongQuestionIds.length} câu đã làm sai`,
      description:
        'Làm lại các câu sai giúp khắc phục trực tiếp lỗ hổng kiến thức trước kỳ thi cuối kỳ.',
      actionLabel: 'Vào Ôn câu sai',
      targetSection: 'study',
      priority: 'high',
    });
  }

  const sortedTopics = Object.entries(progress.topicErrors)
    .filter(([, count]) => (count ?? 0) > 0)
    .sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0));

  if (sortedTopics.length > 0) {
    const [weakestTopic, errorCount] = sortedTopics[0];
    recs.push({
      title: `Củng cố chuyên đề "${weakestTopic}"`,
      description: `Bạn đã gặp ${errorCount} lỗi ở dạng bài ${weakestTopic}. Hãy xem lại bảng so sánh ngữ pháp và luyện thêm 10 câu chuyên đề này.`,
      actionLabel: 'Luyện tập ngay',
      targetSection: 'practice',
      priority: 'high',
    });
  }

  const unstudiedUnits = units.filter((u) => !progress.studiedUnits.includes(u.id));
  if (unstudiedUnits.length > 0) {
    recs.push({
      title: `Hoàn thành lý thuyết ${unstudiedUnits[0].code}`,
      description: `Bạn vẫn còn ${unstudiedUnits.length} Unit chưa đánh dấu đã học (${unstudiedUnits[0].title}).`,
      actionLabel: 'Học Lý thuyết',
      targetSection: 'theory',
      priority: 'medium',
    });
  }

  if (progress.memorizedVocabIds.length < Math.round(totalVocabCount * 0.4)) {
    recs.push({
      title: 'Tăng tốc ghi nhớ từ vựng bằng Flashcards',
      description: `Hiện bạn mới đánh dấu nhớ ${progress.memorizedVocabIds.length}/${totalVocabCount} từ vựng. Hãy bật chế độ Kiểm tra ghi nhớ.`,
      actionLabel: 'Mở Flashcards',
      targetSection: 'flashcards',
      priority: 'medium',
    });
  }

  if (progress.examHistory.length === 0) {
    recs.push({
      title: 'Thử sức với 1 đề thi thử tính giờ',
      description:
        'Làm đề thi thử tổng hợp giúp kiểm tra phân bổ thời gian và phát hiện điểm yếu trên toàn bộ 5 Unit.',
      actionLabel: 'Làm đề thi thử',
      targetSection: 'exam',
      priority: 'low',
    });
  } else {
    const lastExam: ExamAttemptRecord = progress.examHistory[progress.examHistory.length - 1];
    if (lastExam.score10 < 8) {
      recs.push({
        title: `Nâng điểm thi thử từ ${lastExam.score10}/10 lên 8.5+`,
        description:
          'Xem lại phần giải thích chi tiết từng câu trong bài thi thử gần nhất và ôn kỹ bảng kiến thức dễ nhầm lẫn.',
        actionLabel: 'Xem kiến thức dễ nhầm',
        targetSection: 'study',
        priority: 'medium',
      });
    }
  }

  return recs.slice(0, 4);
}
