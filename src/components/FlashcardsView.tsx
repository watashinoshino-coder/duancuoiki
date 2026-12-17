import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  Volume2,
  XCircle,
} from 'lucide-react';
import { GrammarFlashcard, UnitId, UnitMeta, VocabItem } from '../types/study';
import { shuffleArray } from '../utils/studyEngine';

interface FlashcardsViewProps {
  units: readonly UnitMeta[];
  vocabulary: readonly VocabItem[];
  grammarFlashcards: readonly GrammarFlashcard[];
  initialUnitFilter: UnitId | 'all';
  memorizedVocabIds: string[];
  unrememberedVocabIds: string[];
  memorizedGrammarIds: string[];
  unrememberedGrammarIds: string[];
  onMarkCard: (deck: 'vocab' | 'grammar', id: string, status: 'remembered' | 'unremembered') => void;
}

type CardItem =
  | {
      kind: 'vocab';
      id: string;
      unit: UnitId;
      front: string;
      ipa: string;
      pos: string;
      meaning: string;
      example: string;
    }
  | {
      kind: 'grammar';
      id: string;
      unit: UnitId;
      topic: string;
      front: string;
      answer: string;
      example: string;
    };

export function FlashcardsView({
  units,
  vocabulary,
  grammarFlashcards,
  initialUnitFilter,
  memorizedVocabIds,
  unrememberedVocabIds,
  memorizedGrammarIds,
  unrememberedGrammarIds,
  onMarkCard,
}: FlashcardsViewProps) {
  const [deckType, setDeckType] = useState<'vocab' | 'grammar'>('vocab');
  const [unitFilter, setUnitFilter] = useState<UnitId | 'all'>(initialUnitFilter);
  const [statusFilter, setStatusFilter] = useState<'all' | 'unremembered' | 'remembered'>('all');
  const [studyMode, setStudyMode] = useState<'flip' | 'quiz'>('flip');
  const [shuffleSeed, setShuffleSeed] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Recall quiz mode state
  const [quizChoiceIdx, setQuizChoiceIdx] = useState<number | null>(null);

  useEffect(() => {
    setUnitFilter(initialUnitFilter);
    setCurrentIndex(0);
    setIsFlipped(false);
    setQuizChoiceIdx(null);
  }, [initialUnitFilter]);

  const allDeckCards: CardItem[] = useMemo(() => {
    if (deckType === 'vocab') {
      return vocabulary.map((v) => ({
        kind: 'vocab',
        id: v.id,
        unit: v.unit,
        front: v.word,
        ipa: v.ipa,
        pos: v.partOfSpeech,
        meaning: v.meaning,
        example: v.example,
      }));
    }
    return grammarFlashcards.map((g) => ({
      kind: 'grammar',
      id: g.id,
      unit: g.unit,
      topic: g.topic,
      front: g.question,
      answer: g.answer,
      example: g.example,
    }));
  }, [deckType, vocabulary, grammarFlashcards]);

  const memorizedSet = useMemo(
    () => new Set(deckType === 'vocab' ? memorizedVocabIds : memorizedGrammarIds),
    [deckType, memorizedVocabIds, memorizedGrammarIds]
  );

  const unrememberedSet = useMemo(
    () => new Set(deckType === 'vocab' ? unrememberedVocabIds : unrememberedGrammarIds),
    [deckType, unrememberedVocabIds, unrememberedGrammarIds]
  );

  const deckCounts = useMemo(() => {
    const unitScoped = allDeckCards.filter((c) => unitFilter === 'all' || c.unit === unitFilter);
    const remembered = unitScoped.filter((c) => memorizedSet.has(c.id)).length;
    const unremembered = unitScoped.filter((c) => !memorizedSet.has(c.id)).length;
    return { total: unitScoped.length, remembered, unremembered };
  }, [allDeckCards, unitFilter, memorizedSet]);

  const activeCards = useMemo(() => {
    const filtered = allDeckCards.filter((card) => {
      if (unitFilter !== 'all' && card.unit !== unitFilter) return false;
      if (statusFilter === 'remembered') return memorizedSet.has(card.id);
      if (statusFilter === 'unremembered') return !memorizedSet.has(card.id);
      return true;
    });
    if (shuffleSeed === 0) return filtered;
    return shuffleArray(filtered);
  }, [allDeckCards, unitFilter, statusFilter, memorizedSet, shuffleSeed]);

  const safeIndex = activeCards.length === 0 ? 0 : Math.min(currentIndex, activeCards.length - 1);
  const currentCard = activeCards[safeIndex];

  // Build 4-option recall quiz choices for the current card
  const quizOptions = useMemo(() => {
    if (!currentCard || studyMode !== 'quiz') return null;
    const correctText =
      currentCard.kind === 'vocab' ? currentCard.meaning : currentCard.answer;
    const distractors = shuffleArray(
      allDeckCards.filter((c) => c.id !== currentCard.id)
    )
      .slice(0, 3)
      .map((c) => (c.kind === 'vocab' ? c.meaning : c.answer));

    const combined = [
      { text: correctText, isCorrect: true },
      ...distractors.map((t) => ({ text: t, isCorrect: false })),
    ];
    return shuffleArray(combined);
  }, [currentCard, allDeckCards, studyMode]);

  const goNext = () => {
    if (activeCards.length === 0) return;
    setIsFlipped(false);
    setQuizChoiceIdx(null);
    setCurrentIndex((prev) => (prev + 1) % activeCards.length);
  };

  const goPrev = () => {
    if (activeCards.length === 0) return;
    setIsFlipped(false);
    setQuizChoiceIdx(null);
    setCurrentIndex((prev) => (prev - 1 + activeCards.length) % activeCards.length);
  };

  const handleShuffle = () => {
    setShuffleSeed((s) => s + 1);
    setCurrentIndex(0);
    setIsFlipped(false);
    setQuizChoiceIdx(null);
  };

  const handleMarkAndAdvance = (status: 'remembered' | 'unremembered') => {
    if (!currentCard) return;
    onMarkCard(deckType, currentCard.id, status);
    if (activeCards.length > 1) {
      setIsFlipped(false);
      setQuizChoiceIdx(null);
      setCurrentIndex((prev) => (prev + 1) % activeCards.length);
    }
  };

  const speakWord = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-GB';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  };

  return (
    <div className="space-y-6">
      {/* Controls & Filters Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-violet-700">Học chủ động với thẻ ghi nhớ</p>
            <h1 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Flashcards Từ Vựng & Ngữ Pháp
            </h1>
          </div>

          {/* Deck Switcher */}
          <div className="inline-flex p-1 bg-slate-100 rounded-xl self-start md:self-auto">
            <button
              type="button"
              onClick={() => {
                setDeckType('vocab');
                setCurrentIndex(0);
                setIsFlipped(false);
                setQuizChoiceIdx(null);
              }}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                deckType === 'vocab'
                  ? 'bg-white text-blue-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Từ vựng ({vocabulary.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setDeckType('grammar');
                setCurrentIndex(0);
                setIsFlipped(false);
                setQuizChoiceIdx(null);
              }}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                deckType === 'grammar'
                  ? 'bg-white text-violet-700 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Ngữ pháp ({grammarFlashcards.length})
            </button>
          </div>
        </div>

        {/* Unit Filter + Mode + Status Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <label htmlFor="fc-unit-select" className="text-xs font-semibold text-slate-600">
              Lọc Unit:
            </label>
            <select
              id="fc-unit-select"
              value={unitFilter}
              onChange={(e) => {
                const val = e.target.value === 'all' ? 'all' : (Number(e.target.value) as UnitId);
                setUnitFilter(val);
                setCurrentIndex(0);
                setIsFlipped(false);
                setQuizChoiceIdx(null);
              }}
              className="px-3 py-1.5 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Tất cả 5 Unit</option>
              {units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.code}: {u.title}
                </option>
              ))}
            </select>

            <div className="inline-flex p-1 bg-slate-100 rounded-xl">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'unremembered', label: 'Chưa nhớ' },
                  { id: 'remembered', label: 'Đã nhớ' },
                ] as const
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => {
                    setStatusFilter(st.id);
                    setCurrentIndex(0);
                    setIsFlipped(false);
                    setQuizChoiceIdx(null);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    statusFilter === st.id
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>
          </div>

          {/* Study Mode Toggle */}
          <div className="inline-flex p-1 bg-blue-50 border border-blue-200 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setStudyMode('flip');
                setIsFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                studyMode === 'flip'
                  ? 'bg-blue-600 text-white'
                  : 'text-blue-800 hover:bg-blue-100'
              }`}
            >
              Chế độ lật thẻ
            </button>
            <button
              type="button"
              onClick={() => {
                setStudyMode('quiz');
                setQuizChoiceIdx(null);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                studyMode === 'quiz'
                  ? 'bg-violet-600 text-white'
                  : 'text-blue-800 hover:bg-blue-100'
              }`}
            >
              Kiểm tra ghi nhớ
            </button>
          </div>
        </div>

        {/* Tracking Counters */}
        <div className="grid grid-cols-3 gap-3 pt-2">
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-3">
            <p className="text-xs text-slate-500">Tổng số thẻ</p>
            <p className="font-display text-lg font-bold text-slate-900 tabular-nums mt-0.5">
              {deckCounts.total}
            </p>
          </div>
          <div className="rounded-xl bg-emerald-50/60 border border-emerald-200 px-4 py-3">
            <p className="text-xs text-emerald-800">Đã nhớ</p>
            <p className="font-display text-lg font-bold text-emerald-700 tabular-nums mt-0.5">
              {deckCounts.remembered}
            </p>
          </div>
          <div className="rounded-xl bg-violet-50/60 border border-violet-200 px-4 py-3">
            <p className="text-xs text-violet-800">Chưa nhớ</p>
            <p className="font-display text-lg font-bold text-violet-700 tabular-nums mt-0.5">
              {deckCounts.unremembered}
            </p>
          </div>
        </div>
      </div>

      {/* Active Flashcard Stage */}
      {!currentCard ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
          <p className="font-display font-bold text-lg text-slate-900">
            Không có thẻ nào trong bộ lọc này
          </p>
          <p className="text-sm text-slate-600">
            Chúc mừng nếu bạn đã nhớ hết! Hãy chuyển sang bộ lọc “Tất cả” hoặc chọn Unit khác.
          </p>
          <button
            type="button"
            onClick={() => setStatusFilter('all')}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
          >
            Hiện tất cả thẻ
          </button>
        </div>
      ) : studyMode === 'flip' ? (
        <div className="max-w-2xl mx-auto space-y-5">
          {/* Card Progress Line */}
          <div className="flex items-center justify-between text-xs text-slate-600">
            <span>
              Thẻ <strong className="tabular-nums text-slate-900">{safeIndex + 1}</strong> /{' '}
              <span className="tabular-nums">{activeCards.length}</span> · Unit {currentCard.unit}
              {currentCard.kind === 'grammar' ? ` · ${currentCard.topic}` : ''}
            </span>
            <span>
              Trạng thái:{' '}
              {memorizedSet.has(currentCard.id) ? (
                <strong className="text-emerald-700">Đã nhớ</strong>
              ) : unrememberedSet.has(currentCard.id) ? (
                <strong className="text-amber-700">Cần ôn thêm</strong>
              ) : (
                <span className="text-slate-500">Chưa đánh dấu</span>
              )}
            </span>
          </div>

          {/* 3D Flip Card */}
          <div className="perspective-1000">
            <button
              type="button"
              onClick={() => setIsFlipped((f) => !f)}
              aria-label={isFlipped ? 'Lật lại mặt trước' : 'Nhấn để lật xem đáp án mặt sau'}
              className="w-full text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600 rounded-2xl"
            >
              <div
                className={`relative w-full min-h-[290px] transition-transform duration-500 transform-style-3d ${
                  isFlipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front Face */}
                <div className="absolute inset-0 backface-hidden bg-white border border-slate-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-4">
                  <span className="text-xs font-semibold text-blue-700">
                    {currentCard.kind === 'vocab'
                      ? `Mặt trước · Từ vựng Unit ${currentCard.unit}`
                      : `Mặt trước · Câu hỏi ngữ pháp Unit ${currentCard.unit}`}
                  </span>
                  <p
                    className={`font-display font-bold text-slate-900 text-balance ${
                      currentCard.kind === 'vocab' ? 'text-3xl sm:text-4xl' : 'text-lg sm:text-xl max-w-lg leading-relaxed'
                    }`}
                  >
                    {currentCard.front}
                  </p>
                  <p className="text-xs text-slate-400 mt-2">Nhấn vào thẻ để lật xem mặt sau</p>
                </div>

                {/* Back Face */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-gradient-to-br from-blue-50 via-white to-violet-50 border border-blue-200 rounded-2xl p-8 flex flex-col items-center justify-center text-center gap-3">
                  <span className="text-xs font-semibold text-violet-700">Mặt sau · Giải nghĩa</span>

                  {currentCard.kind === 'vocab' ? (
                    <>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="font-mono text-blue-700">{currentCard.ipa}</span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-700 font-medium">{currentCard.pos}</span>
                      </div>
                      <p className="font-display text-2xl font-bold text-slate-900">
                        {currentCard.meaning}
                      </p>
                      <p className="text-sm text-slate-600 italic max-w-md mt-1">
                        “{currentCard.example}”
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-display text-base sm:text-lg font-bold text-slate-900 max-w-lg leading-relaxed">
                        {currentCard.answer}
                      </p>
                      <p className="text-sm text-blue-800 italic max-w-lg mt-1">
                        Ví dụ: {currentCard.example}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </button>
          </div>

          {/* Card Action Buttons */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleShuffle}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
              >
                <Shuffle className="w-4 h-4" aria-hidden="true" />
                <span>Xáo trộn</span>
              </button>
              {currentCard.kind === 'vocab' && (
                <button
                  type="button"
                  onClick={() => speakWord(currentCard.front)}
                  aria-label={`Nghe phát âm ${currentCard.front}`}
                  className="p-2.5 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                >
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleMarkAndAdvance('unremembered')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold hover:bg-rose-100 transition-colors"
              >
                <XCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chưa nhớ</span>
              </button>
              <button
                type="button"
                onClick={() => handleMarkAndAdvance('remembered')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
              >
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                <span>Đã nhớ</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Recall Quiz Mode */
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>
              Kiểm tra ghi nhớ · Thẻ <strong className="tabular-nums text-slate-900">{safeIndex + 1}</strong> /{' '}
              <span className="tabular-nums">{activeCards.length}</span> · Unit {currentCard.unit}
            </span>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex items-center gap-1 text-blue-700 font-semibold hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Đổi thứ tự</span>
            </button>
          </div>

          <div className="text-center py-4 border-y border-slate-100 space-y-2">
            <p className="text-xs font-semibold text-violet-700">
              {currentCard.kind === 'vocab'
                ? 'Chọn nghĩa tiếng Việt đúng của từ sau:'
                : 'Chọn công thức / giải thích đúng cho câu hỏi sau:'}
            </p>
            <p
              className={`font-display font-bold text-slate-900 ${
                currentCard.kind === 'vocab' ? 'text-2xl sm:text-3xl' : 'text-lg'
              }`}
            >
              {currentCard.front}
            </p>
            {currentCard.kind === 'vocab' && (
              <p className="font-mono text-xs text-slate-500">
                {currentCard.ipa} · {currentCard.pos}
              </p>
            )}
          </div>

          <div className="space-y-2.5">
            {quizOptions?.map((opt, idx) => {
              const selected = quizChoiceIdx === idx;
              const revealed = quizChoiceIdx !== null;
              let btnStyle = 'bg-white border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
              if (revealed) {
                if (opt.isCorrect) {
                  btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900';
                } else if (selected && !opt.isCorrect) {
                  btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                } else {
                  btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                }
              }

              return (
                <button
                  key={`${currentCard.id}-opt-${idx}`}
                  type="button"
                  disabled={revealed}
                  onClick={() => {
                    setQuizChoiceIdx(idx);
                    onMarkCard(
                      deckType,
                      currentCard.id,
                      opt.isCorrect ? 'remembered' : 'unremembered'
                    );
                  }}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 ${btnStyle}`}
                >
                  <span>{opt.text}</span>
                  {revealed && opt.isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                  )}
                  {revealed && selected && !opt.isCorrect && (
                    <XCircle className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>

          {quizChoiceIdx !== null && (
            <div className="flex items-center justify-between pt-2 border-t border-slate-100">
              <p className="text-xs text-slate-600 italic">Ví dụ: {currentCard.example}</p>
              <button
                type="button"
                onClick={goNext}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 shrink-0"
              >
                Thẻ tiếp theo
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
