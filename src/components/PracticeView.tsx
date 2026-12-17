import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  SlidersHorizontal,
  XCircle,
} from 'lucide-react';
import {
  Difficulty,
  PracticeConfig,
  Question,
  QuestionType,
  UnitId,
  UnitMeta,
} from '../types/study';
import { buildPracticeSet, gradeQuiz } from '../utils/studyEngine';

interface PracticeViewProps {
  units: readonly UnitMeta[];
  questions: readonly Question[];
  initialUnit: UnitId | 'all';
  onRecordQuestion: (
    questionId: string,
    questionType: QuestionType,
    unitId: UnitId,
    isCorrect: boolean
  ) => void;
  onCompleteSession: (summary: {
    unit: UnitId | 'all';
    category: 'all' | 'vocabulary' | 'grammar';
    totalQuestions: number;
    correctCount: number;
    score10: number;
    accuracyPercent: number;
  }) => void;
}

const QUESTION_TYPES: QuestionType[] = [
  'Vocabulary',
  'Word Form',
  'Grammar',
  'Tenses',
  'Modal Verbs',
  'Stative and Action Verbs',
  'Gerunds',
  'Participle Clauses',
  'Sentence Completion',
  'Error Identification',
];

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

export function PracticeView({
  units,
  questions,
  initialUnit,
  onRecordQuestion,
  onCompleteSession,
}: PracticeViewProps) {
  const [config, setConfig] = useState<PracticeConfig>({
    unit: initialUnit,
    category: 'all',
    questionType: 'all',
    difficulty: 'all',
    count: 10,
  });

  const [stage, setStage] = useState<'setup' | 'active' | 'summary'>('setup');
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setConfig((prev) => ({ ...prev, unit: initialUnit }));
  }, [initialUnit]);

  const availableMatchingCount = useMemo(() => {
    return questions.filter((q) => {
      if (config.unit !== 'all' && q.unit !== config.unit) return false;
      if (config.category !== 'all' && q.category !== config.category) return false;
      if (config.questionType !== 'all' && q.type !== config.questionType) return false;
      if (config.difficulty !== 'all' && q.difficulty !== config.difficulty) return false;
      return true;
    }).length;
  }, [questions, config]);

  const startPractice = () => {
    const selected = buildPracticeSet(questions, config);
    if (selected.length === 0) return;
    setQuizQuestions(selected);
    setCurrentIdx(0);
    setAnswers({});
    setStage('active');
  };

  const currentQuestion = quizQuestions[currentIdx];
  const selectedOption = currentQuestion ? answers[currentQuestion.id] : undefined;
  const isAnswered = selectedOption !== undefined;

  const handleSelectOption = (optionIdx: number) => {
    if (!currentQuestion || isAnswered) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optionIdx }));
    onRecordQuestion(
      currentQuestion.id,
      currentQuestion.type,
      currentQuestion.unit,
      optionIdx === currentQuestion.correctIndex
    );
  };

  const handleNextOrFinish = () => {
    if (currentIdx + 1 < quizQuestions.length) {
      setCurrentIdx((i) => i + 1);
      return;
    }
    const grade = gradeQuiz(quizQuestions, answers);
    onCompleteSession({
      unit: config.unit,
      category: config.category,
      totalQuestions: grade.totalQuestions,
      correctCount: grade.correctCount,
      score10: grade.score10,
      accuracyPercent: grade.accuracyPercent,
    });
    setStage('summary');
  };

  if (stage === 'setup') {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6">
          <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-semibold text-blue-700">Ngân hàng câu hỏi chuẩn đề cương</p>
              <h1 className="font-display text-2xl font-bold text-slate-900 mt-1">
                Luyện Tập Trắc Nghiệm Tương Tác
              </h1>
              <p className="text-sm text-slate-600 mt-1">
                Chọn phạm vi Unit, chuyên đề, độ khó và số lượng câu. Hệ thống chấm điểm ngay và
                giải thích rõ từng đáp án gây nhiễu.
              </p>
            </div>
            <div className="hidden sm:flex w-11 h-11 rounded-xl bg-blue-50 text-blue-700 items-center justify-center shrink-0">
              <SlidersHorizontal className="w-5 h-5" aria-hidden="true" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Unit Scope */}
            <div className="space-y-2">
              <label htmlFor="practice-unit" className="block text-sm font-semibold text-slate-800">
                1. Phạm vi Unit
              </label>
              <select
                id="practice-unit"
                value={config.unit}
                onChange={(e) => {
                  const val = e.target.value === 'all' ? 'all' : (Number(e.target.value) as UnitId);
                  setConfig((prev) => ({ ...prev, unit: val }));
                }}
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Tổng hợp cả 5 Unit ({questions.length} câu)</option>
                {units.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.code}: {u.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <span className="block text-sm font-semibold text-slate-800">
                2. Chế độ nội dung
              </span>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'all', label: 'Tổng hợp' },
                    { id: 'vocabulary', label: 'Chỉ Từ vựng' },
                    { id: 'grammar', label: 'Chỉ Ngữ pháp' },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() =>
                      setConfig((prev) => ({
                        ...prev,
                        category: cat.id,
                        questionType: 'all',
                      }))
                    }
                    className={`px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      config.category === cat.id
                        ? 'bg-blue-600 border-blue-600 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Specific Question Type */}
            <div className="space-y-2">
              <label htmlFor="practice-type" className="block text-sm font-semibold text-slate-800">
                3. Dạng câu hỏi cụ thể
              </label>
              <select
                id="practice-type"
                value={config.questionType}
                onChange={(e) =>
                  setConfig((prev) => ({
                    ...prev,
                    questionType: e.target.value as QuestionType | 'all',
                  }))
                }
                className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Tất cả dạng bài</option>
                {QUESTION_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty */}
            <div className="space-y-2">
              <span className="block text-sm font-semibold text-slate-800">4. Độ khó</span>
              <div className="grid grid-cols-4 gap-2">
                {(
                  [
                    { id: 'all', label: 'Tất cả' },
                    { id: 'easy', label: 'Dễ' },
                    { id: 'medium', label: 'Trung bình' },
                    { id: 'hard', label: 'Khó' },
                  ] as const
                ).map((d) => (
                  <button
                    key={d.id}
                    type="button"
                    onClick={() => setConfig((prev) => ({ ...prev, difficulty: d.id as Difficulty | 'all' }))}
                    className={`px-2.5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      config.difficulty === d.id
                        ? 'bg-violet-600 border-violet-600 text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {d.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Count Selector */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <span className="block text-sm font-semibold text-slate-800">5. Số lượng câu hỏi</span>
            <div className="flex flex-wrap items-center gap-2.5">
              {([10, 20, 30, 50] as const).map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setConfig((prev) => ({ ...prev, count: cnt }))}
                  className={`px-4 py-2 rounded-xl border text-sm font-semibold tabular-nums transition-colors ${
                    config.count === cnt
                      ? 'bg-blue-50 border-blue-400 text-blue-800'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {cnt} câu
                </button>
              ))}
              <span className="text-xs text-slate-500 ml-2 tabular-nums">
                Hiện có <strong>{availableMatchingCount}</strong> câu phù hợp với bộ lọc.
              </span>
            </div>
          </div>

          {/* Start Action */}
          <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {availableMatchingCount === 0 ? (
              <p className="text-sm text-rose-600 font-medium">
                Không có câu hỏi nào khớp bộ lọc này. Hãy chọn “Tất cả dạng bài” hoặc “Tất cả Unit”.
              </p>
            ) : (
              <p className="text-sm text-slate-600">
                Bài luyện tập sẽ lấy ngẫu nhiên{' '}
                <strong className="tabular-nums text-slate-900">
                  {Math.min(config.count, availableMatchingCount)}
                </strong>{' '}
                câu hỏi không trùng lặp.
              </p>
            )}

            <button
              type="button"
              disabled={availableMatchingCount === 0}
              onClick={startPractice}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
            >
              <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
              <span>Bắt đầu luyện tập</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'summary') {
    const grade = gradeQuiz(quizQuestions, answers);
    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-semibold text-blue-700">Kết quả luyện tập</p>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                Hoàn thành {grade.totalQuestions} câu hỏi
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStage('setup')}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Đổi cấu hình
              </button>
              <button
                type="button"
                onClick={startPractice}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Luyện lượt mới</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
              <p className="text-xs text-blue-800">Điểm quy đổi</p>
              <p className="font-display text-2xl font-bold text-blue-700 tabular-nums mt-1">
                {grade.score10}/10
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <p className="text-xs text-emerald-800">Số câu đúng</p>
              <p className="font-display text-2xl font-bold text-emerald-700 tabular-nums mt-1">
                {grade.correctCount}
              </p>
            </div>
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4">
              <p className="text-xs text-rose-800">Số câu sai</p>
              <p className="font-display text-2xl font-bold text-rose-700 tabular-nums mt-1">
                {grade.incorrectCount}
              </p>
            </div>
            <div className="rounded-xl bg-violet-50 border border-violet-200 p-4">
              <p className="text-xs text-violet-800">Tỷ lệ chính xác</p>
              <p className="font-display text-2xl font-bold text-violet-700 tabular-nums mt-1">
                {grade.accuracyPercent}%
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-display font-bold text-base text-slate-900">
              Xem lại chi tiết bài làm
            </h3>
            {quizQuestions.map((q, idx) => {
              const userAns = answers[q.id];
              const isCorrect = userAns === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-xl border p-4 space-y-2 ${
                    isCorrect
                      ? 'border-emerald-200 bg-emerald-50/30'
                      : 'border-rose-200 bg-rose-50/30'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="text-sm font-semibold text-slate-900">
                      <span className="tabular-nums mr-1.5">Câu {idx + 1}.</span>
                      {q.question}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          <span>Đúng</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          <span>Sai</span>
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700">
                    Đáp án của bạn:{' '}
                    <strong className={isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                      {userAns !== undefined
                        ? `${OPTION_LABELS[userAns]}. ${q.options[userAns]}`
                        : 'Chưa chọn'}
                    </strong>
                    {!isCorrect && (
                      <>
                        {' '}
                        · Đáp án đúng:{' '}
                        <strong className="text-emerald-700">
                          {OPTION_LABELS[q.correctIndex]}. {q.options[q.correctIndex]}
                        </strong>
                      </>
                    )}
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">{q.explanation}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // Active Quiz View
  const progressPct = Math.round(((currentIdx + (isAnswered ? 1 : 0)) / quizQuestions.length) * 100);

  return (
    <div className="max-w-3xl mx-auto space-y-5">
      {/* Top Progress Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center justify-between gap-4 text-xs sm:text-sm">
          <span className="font-semibold text-slate-800 tabular-nums">
            Câu {currentIdx + 1} / {quizQuestions.length}
          </span>
          <span className="text-slate-500">
            Unit {currentQuestion.unit} · {currentQuestion.type} ·{' '}
            {currentQuestion.difficulty === 'easy'
              ? 'Dễ'
              : currentQuestion.difficulty === 'medium'
                ? 'Trung bình'
                : 'Khó'}
          </span>
          <button
            type="button"
            onClick={() => setStage('setup')}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800"
          >
            Thoát bài
          </button>
        </div>

        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-600 rounded-full transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
        <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
          {currentQuestion.question}
        </h2>

        <div className="space-y-3">
          {currentQuestion.options.map((opt, idx) => {
            const isChosen = selectedOption === idx;
            const isCorrectOpt = currentQuestion.correctIndex === idx;

            let styleClass =
              'bg-white border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-blue-50/40';
            if (isAnswered) {
              if (isCorrectOpt) {
                styleClass = 'bg-emerald-50 border-emerald-500 text-emerald-950';
              } else if (isChosen && !isCorrectOpt) {
                styleClass = 'bg-rose-50 border-rose-400 text-rose-950';
              } else {
                styleClass = 'bg-slate-50/60 border-slate-200 text-slate-400';
              }
            }

            return (
              <button
                key={`${currentQuestion.id}-opt-${idx}`}
                type="button"
                disabled={isAnswered}
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base font-medium transition-colors flex items-center justify-between gap-3 ${styleClass}`}
              >
                <span className="flex items-start gap-3">
                  <span className="font-mono font-bold shrink-0">{OPTION_LABELS[idx]}.</span>
                  <span>{opt}</span>
                </span>
                {isAnswered && isCorrectOpt && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 shrink-0">
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    <span>Đúng</span>
                  </span>
                )}
                {isAnswered && isChosen && !isCorrectOpt && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-700 shrink-0">
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    <span>Sai</span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Detailed Explanation Panel */}
        {isAnswered && (
          <div
            className={`rounded-xl border p-5 space-y-3 ${
              selectedOption === currentQuestion.correctIndex
                ? 'bg-emerald-50/70 border-emerald-200'
                : 'bg-rose-50/70 border-rose-200'
            }`}
          >
            <div className="flex items-center gap-2 font-bold text-sm">
              {selectedOption === currentQuestion.correctIndex ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-emerald-700" aria-hidden="true" />
                  <span className="text-emerald-800">Chính xác!</span>
                </>
              ) : (
                <>
                  <XCircle className="w-5 h-5 text-rose-700" aria-hidden="true" />
                  <span className="text-rose-800">
                    Chưa đúng — Đáp án chính xác là {OPTION_LABELS[currentQuestion.correctIndex]}.{' '}
                    {currentQuestion.options[currentQuestion.correctIndex]}
                  </span>
                </>
              )}
            </div>

            <div className="space-y-1.5 text-sm text-slate-800">
              <p>
                <strong>Giải thích:</strong> {currentQuestion.explanation}
              </p>
              <p className="text-xs text-slate-600">
                <strong>Phân biệt đáp án dễ nhầm:</strong> {currentQuestion.distractorNotes}
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={handleNextOrFinish}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
              >
                <span>
                  {currentIdx + 1 < quizQuestions.length ? 'Câu tiếp theo' : 'Xem tổng kết'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
