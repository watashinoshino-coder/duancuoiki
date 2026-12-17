import { useEffect, useMemo, useState } from 'react';
import { UNITS } from './data/units';
import { VOCABULARY } from './data/vocabulary';
import { GRAMMAR_FLASHCARDS, GRAMMAR_TOPICS } from './data/grammar';
import { QUESTIONS } from './data/questions';
import { NavSection, QuestionType, UnitId, UserProgress } from './types/study';
import {
  applyCardStatus,
  createInitialProgress,
  loadProgress,
  recordExamResult,
  recordPracticeQuestionResult,
  recordPracticeSession,
  saveProgress,
  toggleUnitStudied,
} from './utils/storage';
import { LayoutShell } from './components/LayoutShell';
import { DashboardView } from './components/DashboardView';
import { TheoryView } from './components/TheoryView';
import { FlashcardsView } from './components/FlashcardsView';
import { PracticeView } from './components/PracticeView';
import { MockExamView } from './components/MockExamView';
import { ProgressView } from './components/ProgressView';
import { StudyModeView } from './components/StudyModeView';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('dashboard');
  const [selectedTheoryUnit, setSelectedTheoryUnit] = useState<UnitId>(1);
  const [flashcardUnitFilter, setFlashcardUnitFilter] = useState<UnitId | 'all'>('all');
  const [practiceUnitFilter, setPracticeUnitFilter] = useState<UnitId | 'all'>('all');
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const vocabCountsByUnit = useMemo(() => {
    const counts: Record<UnitId, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const v of VOCABULARY) counts[v.unit] += 1;
    return counts;
  }, []);

  const questionCountsByUnit = useMemo(() => {
    const counts: Record<UnitId, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
    for (const q of QUESTIONS) counts[q.unit] += 1;
    return counts;
  }, []);

  const handleOpenUnitTheory = (unit: UnitId) => {
    setSelectedTheoryUnit(unit);
    setActiveSection('theory');
  };

  const handleOpenUnitFlashcards = (unit: UnitId) => {
    setFlashcardUnitFilter(unit);
    setActiveSection('flashcards');
  };

  const handleOpenUnitPractice = (unit: UnitId) => {
    setPracticeUnitFilter(unit);
    setActiveSection('practice');
  };

  const handleToggleVocabMemorized = (vocabId: string) => {
    setProgress((prev) => {
      const isMem = prev.memorizedVocabIds.includes(vocabId);
      return applyCardStatus(prev, 'vocab', vocabId, isMem ? 'unremembered' : 'remembered');
    });
  };

  const handleRecordQuestion = (
    questionId: string,
    questionType: QuestionType,
    unitId: UnitId,
    isCorrect: boolean
  ) => {
    setProgress((prev) =>
      recordPracticeQuestionResult(prev, questionId, questionType, unitId, isCorrect)
    );
  };

  return (
    <LayoutShell
      activeSection={activeSection}
      onNavigate={setActiveSection}
      wrongCount={progress.wrongQuestionIds.length}
    >
      {activeSection === 'dashboard' && (
        <DashboardView
          units={UNITS}
          totalVocabCount={VOCABULARY.length}
          totalQuestionCount={QUESTIONS.length}
          totalGrammarFlashcards={GRAMMAR_FLASHCARDS.length}
          vocabCountsByUnit={vocabCountsByUnit}
          questionCountsByUnit={questionCountsByUnit}
          progress={progress}
          onUpdateName={(name) => setProgress((prev) => ({ ...prev, studentName: name }))}
          onNavigate={setActiveSection}
          onOpenUnitTheory={handleOpenUnitTheory}
          onOpenUnitFlashcards={handleOpenUnitFlashcards}
          onOpenUnitPractice={handleOpenUnitPractice}
        />
      )}

      {activeSection === 'theory' && (
        <TheoryView
          units={UNITS}
          vocabulary={VOCABULARY}
          grammarTopics={GRAMMAR_TOPICS}
          selectedUnit={selectedTheoryUnit}
          onSelectUnit={setSelectedTheoryUnit}
          studiedUnits={progress.studiedUnits}
          onToggleUnitStudied={(unitId) =>
            setProgress((prev) => toggleUnitStudied(prev, unitId))
          }
          memorizedVocabIds={progress.memorizedVocabIds}
          onToggleVocabMemorized={handleToggleVocabMemorized}
        />
      )}

      {activeSection === 'flashcards' && (
        <FlashcardsView
          units={UNITS}
          vocabulary={VOCABULARY}
          grammarFlashcards={GRAMMAR_FLASHCARDS}
          initialUnitFilter={flashcardUnitFilter}
          memorizedVocabIds={progress.memorizedVocabIds}
          unrememberedVocabIds={progress.unrememberedVocabIds}
          memorizedGrammarIds={progress.memorizedGrammarIds}
          unrememberedGrammarIds={progress.unrememberedGrammarIds}
          onMarkCard={(deck, id, status) =>
            setProgress((prev) => applyCardStatus(prev, deck, id, status))
          }
        />
      )}

      {activeSection === 'practice' && (
        <PracticeView
          units={UNITS}
          questions={QUESTIONS}
          initialUnit={practiceUnitFilter}
          onRecordQuestion={handleRecordQuestion}
          onCompleteSession={(summary) =>
            setProgress((prev) =>
              recordPracticeSession(prev, {
                id: `practice-${Date.now()}`,
                dateISO: new Date().toISOString(),
                ...summary,
              })
            )
          }
        />
      )}

      {activeSection === 'exam' && (
        <MockExamView
          units={UNITS}
          questions={QUESTIONS}
          onSaveExamResult={(record, grade, qIds) =>
            setProgress((prev) => recordExamResult(prev, record, grade, qIds))
          }
        />
      )}

      {activeSection === 'progress' && (
        <ProgressView
          units={UNITS}
          totalVocabCount={VOCABULARY.length}
          totalGrammarFlashcards={GRAMMAR_FLASHCARDS.length}
          progress={progress}
          onNavigate={setActiveSection}
          onResetProgress={() => setProgress(createInitialProgress())}
        />
      )}

      {activeSection === 'study' && (
        <StudyModeView
          units={UNITS}
          vocabulary={VOCABULARY}
          grammarTopics={GRAMMAR_TOPICS}
          questions={QUESTIONS}
          wrongQuestionIds={progress.wrongQuestionIds}
          onRecordQuestion={handleRecordQuestion}
          onGoToPractice={() => setActiveSection('practice')}
        />
      )}
    </LayoutShell>
  );
}
