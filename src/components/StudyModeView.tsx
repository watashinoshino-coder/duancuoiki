import { useMemo, useState } from 'react';
import {
  AlertCircle,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  Layers,
  Sparkles,
  XCircle,
} from 'lucide-react';
import {
  GrammarTopic,
  Question,
  QuestionType,
  UnitId,
  UnitMeta,
  VocabItem,
} from '../types/study';

interface StudyModeViewProps {
  units: readonly UnitMeta[];
  vocabulary: readonly VocabItem[];
  grammarTopics: readonly GrammarTopic[];
  questions: readonly Question[];
  wrongQuestionIds: string[];
  onRecordQuestion: (
    questionId: string,
    questionType: QuestionType,
    unitId: UnitId,
    isCorrect: boolean
  ) => void;
  onGoToPractice: () => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export function StudyModeView({
  units,
  vocabulary,
  grammarTopics,
  questions,
  wrongQuestionIds,
  onRecordQuestion,
  onGoToPractice,
}: StudyModeViewProps) {
  const [subTab, setSubTab] = useState<'vocab' | 'formulas' | 'confusions' | 'summary' | 'wrong'>(
    wrongQuestionIds.length > 0 ? 'wrong' : 'vocab'
  );
  const [unitFilter, setUnitFilter] = useState<UnitId | 'all'>('all');
  const [hideMeanings, setHideMeanings] = useState(true);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);
  const [retryAnswers, setRetryAnswers] = useState<Record<string, number>>({});

  const filteredVocab = useMemo(
    () => vocabulary.filter((v) => unitFilter === 'all' || v.unit === unitFilter),
    [vocabulary, unitFilter]
  );

  const wrongQuestions = useMemo(
    () => questions.filter((q) => wrongQuestionIds.includes(q.id)),
    [questions, wrongQuestionIds]
  );

  const displayedRetryQuestions = useMemo(
    () =>
      questions.filter(
        (q) => wrongQuestionIds.includes(q.id) || retryAnswers[q.id] !== undefined
      ),
    [questions, wrongQuestionIds, retryAnswers]
  );

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Sub-Navigation */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div>
          <p className="text-xs font-semibold text-violet-700">Chế độ ôn tập cấp tốc</p>
          <h1 className="font-display text-2xl font-bold text-slate-900 mt-1">
            Study Mode – Ôn Tập Nhanh Trọng Tâm
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Tổng hợp công thức, điểm dễ nhầm lẫn, tóm tắt 5 Unit và làm lại ngay các câu đã trả lời
            sai.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'vocab', label: 'Ôn từ vựng nhanh' },
              { id: 'formulas', label: 'Công thức ngữ pháp' },
              { id: 'confusions', label: 'Kiến thức dễ nhầm' },
              { id: 'summary', label: 'Trọng tâm 5 Unit' },
              { id: 'wrong', label: `Câu hỏi đã sai (${wrongQuestions.length})` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id)}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                subTab === t.id
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. Quick Vocab Drill */}
      {subTab === 'vocab' && (
        <section className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <label htmlFor="study-vocab-unit" className="text-xs font-semibold text-slate-600">
                Unit:
              </label>
              <select
                id="study-vocab-unit"
                value={unitFilter}
                onChange={(e) =>
                  setUnitFilter(e.target.value === 'all' ? 'all' : (Number(e.target.value) as UnitId))
                }
                className="px-3 py-1.5 text-sm border border-slate-200 rounded-xl bg-white"
              >
                <option value="all">Tất cả 5 Unit ({vocabulary.length} từ)</option>
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.code}: {u.title}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => {
                setHideMeanings((h) => !h);
                setRevealedIds([]);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-50 text-violet-700 text-xs font-semibold hover:bg-violet-100"
            >
              {hideMeanings ? (
                <>
                  <Eye className="w-4 h-4" aria-hidden="true" />
                  <span>Hiện toàn bộ nghĩa</span>
                </>
              ) : (
                <>
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                  <span>Ẩn nghĩa để tự kiểm tra</span>
                </>
              )}
            </button>
          </div>

          <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
            {filteredVocab.map((v) => {
              const isShown = !hideMeanings || revealedIds.includes(v.id);
              return (
                <div
                  key={v.id}
                  className="px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-50"
                >
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span className="font-semibold text-sm text-slate-900">{v.word}</span>
                    <span className="font-mono text-xs text-blue-700">{v.ipa}</span>
                    <span className="text-xs text-slate-500">· {v.partOfSpeech}</span>
                    <span className="text-xs text-slate-400">· U{v.unit}</span>
                  </div>

                  <div className="flex items-center gap-3">
                    {isShown ? (
                      <span className="text-sm font-medium text-emerald-800">{v.meaning}</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleReveal(v.id)}
                        className="text-xs font-semibold text-blue-700 hover:underline"
                      >
                        Nhấn để xem nghĩa
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 2. Grammar Formulas Cheat Sheet */}
      {subTab === 'formulas' && (
        <section className="space-y-4">
          {grammarTopics.map((topic) => (
            <div key={topic.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="font-display font-bold text-base sm:text-lg text-slate-900">
                  Unit {topic.unit} · {topic.title}
                </h2>
              </div>
              <div className="space-y-2">
                {topic.formulas.map((f) => (
                  <div
                    key={f}
                    className="rounded-xl bg-blue-50/70 border border-blue-200 px-4 py-2.5 font-mono text-xs sm:text-sm text-slate-900"
                  >
                    {f}
                  </div>
                ))}
              </div>
              <p className="text-xs sm:text-sm text-slate-700">
                <strong className="text-violet-700">Ghi nhớ nhanh:</strong> {topic.quickMemo}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* 3. Easily Confused Knowledge */}
      {subTab === 'confusions' && (
        <section className="space-y-4">
          {units.map((u) => (
            <div key={u.id} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-slate-900">
                {u.code}: {u.title}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {u.commonConfusions.map((c) => (
                  <div
                    key={c.title}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
                  >
                    <p className="font-bold text-sm text-violet-800">{c.title}</p>
                    <div className="text-xs space-y-1">
                      <p className="text-blue-800 font-medium">• {c.pairA}</p>
                      <p className="text-purple-800 font-medium">• {c.pairB}</p>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{c.distinction}</p>
                    <p className="text-xs text-slate-500 italic pt-1 border-t border-slate-200">
                      Ví dụ: {c.example}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}

      {/* 4. Core Summary per Unit */}
      {subTab === 'summary' && (
        <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {units.map((u) => (
            <article key={u.id} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-2 text-blue-700 text-xs font-bold">
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>{u.code}</span>
              </div>
              <h2 className="font-display font-bold text-lg text-slate-900">
                {u.title} ({u.vietnameseTitle})
              </h2>
              <ul className="space-y-2 pt-1">
                {u.coreTakeaways.map((point) => (
                  <li key={point} className="text-sm text-slate-700 leading-relaxed flex gap-2">
                    <span className="text-blue-600 font-bold shrink-0">·</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      )}

      {/* 5. Wrong Questions Interactive Retry */}
      {subTab === 'wrong' && (
        <section className="space-y-4">
          {displayedRetryQuestions.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
              <Sparkles className="w-8 h-8 text-emerald-600 mx-auto" aria-hidden="true" />
              <h2 className="font-display font-bold text-lg text-slate-900">
                Chưa có câu hỏi sai cần ôn lại
              </h2>
              <p className="text-sm text-slate-600 max-w-md mx-auto">
                Mỗi khi bạn trả lời sai trong Luyện tập hoặc Thi thử, câu hỏi sẽ tự động lưu tại đây
                để bạn luyện lại cho đến khi trả lời đúng.
              </p>
              <button
                type="button"
                onClick={onGoToPractice}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
              >
                Vào Luyện tập ngay
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {wrongQuestions.length > 0 ? (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 flex items-center gap-3 text-sm text-amber-900">
                  <AlertCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>
                    Bạn đang có <strong className="tabular-nums">{wrongQuestions.length}</strong> câu
                    đã từng trả lời sai. Chọn lại đáp án đúng để đánh dấu đã khắc phục!
                  </span>
                </div>
              ) : (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 flex items-center gap-3 text-sm text-emerald-900">
                  <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <span>
                    Tuyệt vời! Bạn đã khắc phục toàn bộ các câu hỏi sai trong phiên ôn tập này.
                  </span>
                </div>
              )}

              {displayedRetryQuestions.map((q) => {
                const chosen = retryAnswers[q.id];
                const answered = chosen !== undefined;
                const isCorrect = chosen === q.correctIndex;

                return (
                  <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>
                        Unit {q.unit} · {q.type}
                      </span>
                      <BookOpen className="w-4 h-4 text-slate-400" aria-hidden="true" />
                    </div>

                    <p className="font-display font-bold text-base text-slate-900">{q.question}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt, idx) => {
                        const isPicked = chosen === idx;
                        const isRight = q.correctIndex === idx;
                        let style =
                          'bg-white border-slate-200 text-slate-800 hover:border-blue-300';
                        if (answered) {
                          if (isRight) style = 'bg-emerald-50 border-emerald-500 text-emerald-900';
                          else if (isPicked) style = 'bg-rose-50 border-rose-400 text-rose-900';
                        }

                        return (
                          <button
                            key={`${q.id}-retry-${idx}`}
                            type="button"
                            disabled={answered}
                            onClick={() => {
                              setRetryAnswers((prev) => ({ ...prev, [q.id]: idx }));
                              onRecordQuestion(q.id, q.type, q.unit, idx === q.correctIndex);
                            }}
                            className={`text-left px-3.5 py-2.5 rounded-xl border text-sm font-medium flex items-center justify-between gap-2 ${style}`}
                          >
                            <span>
                              <strong className="font-mono mr-1.5">{OPTION_LABELS[idx]}.</strong>
                              {opt}
                            </span>
                            {answered && isRight && (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                            )}
                            {answered && isPicked && !isRight && (
                              <XCircle className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {answered && (
                      <div className="text-xs text-slate-700 bg-slate-50 rounded-xl p-3 space-y-1">
                        <p className={isCorrect ? 'text-emerald-700 font-semibold' : 'text-rose-700 font-semibold'}>
                          {isCorrect
                            ? 'Chính xác! Câu này đã được gỡ khỏi danh sách câu sai.'
                            : `Chưa đúng. Đáp án đúng là ${OPTION_LABELS[q.correctIndex]}.`}
                        </p>
                        <p>{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
