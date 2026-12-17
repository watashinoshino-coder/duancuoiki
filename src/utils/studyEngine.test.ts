import test from 'node:test';
import assert from 'node:assert/strict';
import { UNITS } from '../data/units';
import { VOCABULARY } from '../data/vocabulary';
import { GRAMMAR_TOPICS, GRAMMAR_FLASHCARDS } from '../data/grammar';
import { QUESTIONS } from '../data/questions';
import {
  buildMockExamSet,
  buildPracticeSet,
  filterVocabulary,
  getOverallProgressPercent,
  getStudyRecommendations,
  gradeQuiz,
} from './studyEngine';
import {
  applyCardStatus,
  createInitialProgress,
  recordExamResult,
  recordPracticeQuestionResult,
  toggleUnitStudied,
} from './storage';

function seededRng(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

test('curriculum integrity: exact 5 units, vocabulary, grammar, and 100 valid unique questions', () => {
  assert.equal(UNITS.length, 5);
  assert.deepEqual(
    UNITS.map((u) => u.id),
    [1, 2, 3, 4, 5]
  );

  // Every unit has vocabulary & grammar
  for (const unit of UNITS) {
    const unitVocab = VOCABULARY.filter((v) => v.unit === unit.id);
    const unitGrammar = GRAMMAR_TOPICS.filter((g) => g.unit === unit.id);
    const unitQuestions = QUESTIONS.filter((q) => q.unit === unit.id);
    assert.ok(unitVocab.length >= 20, `Unit ${unit.id} should have at least 20 vocab items`);
    assert.ok(unitGrammar.length >= 1, `Unit ${unit.id} should have grammar topics`);
    assert.equal(unitQuestions.length, 20, `Unit ${unit.id} should have 20 questions`);
  }

  // Unique question IDs & prompts, 4 distinct options, valid correctIndex, balanced A/B/C/D
  const seenIds = new Set<string>();
  const seenPrompts = new Set<string>();
  const dist = [0, 0, 0, 0];

  for (const q of QUESTIONS) {
    assert.ok(!seenIds.has(q.id), `Duplicate question ID: ${q.id}`);
    seenIds.add(q.id);
    assert.ok(!seenPrompts.has(q.question), `Duplicate question prompt: ${q.id}`);
    seenPrompts.add(q.question);
    assert.equal(q.options.length, 4);
    assert.ok([0, 1, 2, 3].includes(q.correctIndex), `Invalid correctIndex on ${q.id}`);
    assert.ok(q.explanation.length > 10, `Missing explanation on ${q.id}`);
    assert.ok(q.distractorNotes.length > 5, `Missing distractorNotes on ${q.id}`);
    dist[q.correctIndex] += 1;
  }

  // Verify answers are not concentrated on a single option
  for (let i = 0; i < 4; i += 1) {
    assert.ok(dist[i] >= 15, `Option ${i} has too few correct answers (${dist[i]})`);
  }
});

test('filterVocabulary filters accurately by unit and search text', () => {
  const u1Balanced = filterVocabulary(VOCABULARY, 1, 'balanced');
  assert.ok(u1Balanced.length >= 1);
  assert.ok(u1Balanced.every((v) => v.unit === 1));

  const viSearch = filterVocabulary(VOCABULARY, 'all', 'nóng lên toàn cầu');
  assert.ok(viSearch.some((v) => v.unit === 5 && v.word === 'global warming'));
});

test('buildPracticeSet respects unit, category, difficulty, and count without duplicates', () => {
  const rng = seededRng(42);
  const u2Grammar = buildPracticeSet(
    QUESTIONS,
    {
      unit: 2,
      category: 'grammar',
      questionType: 'all',
      difficulty: 'all',
      count: 10,
    },
    rng
  );

  assert.equal(u2Grammar.length, 10);
  assert.ok(u2Grammar.every((q) => q.unit === 2 && q.category === 'grammar'));
  assert.equal(new Set(u2Grammar.map((q) => q.id)).size, 10);

  const mixed50 = buildPracticeSet(
    QUESTIONS,
    {
      unit: 'all',
      category: 'all',
      questionType: 'all',
      difficulty: 'all',
      count: 50,
    },
    rng
  );
  assert.equal(mixed50.length, 50);
  assert.equal(new Set(mixed50.map((q) => q.id)).size, 50);
});

test('buildMockExamSet balances questions across all 5 units', () => {
  const exam40 = buildMockExamSet(QUESTIONS, 40, seededRng(99));
  assert.equal(exam40.length, 40);
  assert.equal(new Set(exam40.map((q) => q.id)).size, 40);

  for (const unit of UNITS) {
    const count = exam40.filter((q) => q.unit === unit.id).length;
    assert.equal(count, 8, `Unit ${unit.id} should have 8 questions in a 40-question mock exam`);
  }
});

test('gradeQuiz computes 10-point score, accuracy, and error increments', () => {
  const sample = QUESTIONS.slice(0, 10);
  const answers: Record<string, number> = {};
  sample.forEach((q, idx) => {
    if (idx < 7) {
      answers[q.id] = q.correctIndex;
    } else if (idx < 9) {
      answers[q.id] = (q.correctIndex + 1) % 4;
    }
    // idx 9 left unanswered
  });

  const result = gradeQuiz(sample, answers);
  assert.equal(result.totalQuestions, 10);
  assert.equal(result.correctCount, 7);
  assert.equal(result.incorrectCount, 2);
  assert.equal(result.unansweredCount, 1);
  assert.equal(result.score10, 7);
  assert.equal(result.accuracyPercent, 70);
  assert.equal(result.wrongQuestionIds.length, 3);
});

test('progress state updates and recommendations respond to real errors', () => {
  let progress = createInitialProgress();
  progress = toggleUnitStudied(progress, 1);
  assert.deepEqual(progress.studiedUnits, [1]);

  progress = applyCardStatus(progress, 'vocab', 'u1-v1', 'remembered');
  assert.ok(progress.memorizedVocabIds.includes('u1-v1'));

  progress = recordPracticeQuestionResult(progress, 'q2-10', 'Modal Verbs', 2, false);
  assert.ok(progress.wrongQuestionIds.includes('q2-10'));
  assert.equal(progress.topicErrors['Modal Verbs'], 1);

  // Answering the missed question correctly removes it from wrongQuestionIds
  progress = recordPracticeQuestionResult(progress, 'q2-10', 'Modal Verbs', 2, true);
  assert.ok(!progress.wrongQuestionIds.includes('q2-10'));

  const examSet = buildMockExamSet(QUESTIONS, 20, seededRng(7));
  const answers: Record<string, number> = {};
  examSet.forEach((q, idx) => {
    answers[q.id] = idx < 12 ? q.correctIndex : (q.correctIndex + 1) % 4;
  });
  const grade = gradeQuiz(examSet, answers);
  progress = recordExamResult(
    progress,
    {
      id: 'exam-1',
      dateISO: '2026-12-10T01:00:00Z',
      durationMinutes: 20,
      timeSpentSeconds: 600,
      totalQuestions: grade.totalQuestions,
      correctCount: grade.correctCount,
      incorrectCount: grade.incorrectCount,
      unansweredCount: grade.unansweredCount,
      score10: grade.score10,
      accuracyPercent: grade.accuracyPercent,
      unitBreakdown: grade.unitBreakdown,
    },
    grade,
    examSet.map((q) => q.id)
  );

  assert.equal(progress.examHistory.length, 1);
  assert.equal(progress.examHistory[0].score10, 6);

  const pct = getOverallProgressPercent(progress, VOCABULARY.length, GRAMMAR_FLASHCARDS.length);
  assert.ok(pct > 0 && pct <= 100);

  const recs = getStudyRecommendations(progress, UNITS, VOCABULARY.length);
  assert.ok(recs.length >= 2);
});
