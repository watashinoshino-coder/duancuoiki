import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileCheck2,
  Flag,
  Info,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { ExamAttemptRecord, Question, UnitId, UnitMeta } from '../types/study';
import { buildMockExamSet, gradeQuiz, QuizGradeResult } from '../utils/studyEngine';

interface MockExamViewProps {
  units: readonly UnitMeta[];
  questions: readonly Question[];
  onSaveExamResult: (
    examRecord: ExamAttemptRecord,
    grade: QuizGradeResult,
    questionIds: string[]
  ) => void;
}

const OPTION_LABELS = ['A', 'B', 'C', 'D'] as const;

const EXAM_PRESETS = [
  { id: 'quick', label: 'Đề luyện nhanh', count: 20, minutes: 20, desc: '4 câu / Unit · 20 phút' },
  { id: 'standard', label: 'Đề chuẩn học kỳ', count: 40, minutes: 45, desc: '8 câu / Unit · 45 phút' },
  { id: 'full', label: 'Đề nâng cao tổng hợp', count: 50, minutes: 60, desc: '10 câu / Unit · 60 phút' },
] as const;

function formatTimer(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function MockExamView({ units, questions, onSaveExamResult }: MockExamViewProps) {
  const [selectedPresetId, setSelectedPresetId] = useState<'quick' | 'standard' | 'full'>('standard');
  const [stage, setStage] = useState<'intro' | 'active' | 'result'>('intro');
  const [examQuestions, setExamQuestions] = useState<Question[]>([]);
  const [durationMinutes, setDurationMinutes] = useState(45);
  const [secondsLeft, setSecondsLeft] = useState(45 * 60);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [flaggedIds, setFlaggedIds] = useState<string[]>([]);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [lastGrade, setLastGrade] = useState<QuizGradeResult | null>(null);
  const [wasAutoSubmitted, setWasAutoSubmitted] = useState(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong' | 'flagged'>('all');

  const submitExam = useCallback(
    (auto = false) => {
      if (stage !== 'active') return;
      const grade = gradeQuiz(examQuestions, answers);
      const totalSeconds = durationMinutes * 60;
      const spent = Math.max(0, totalSeconds - secondsLeft);
      const record: ExamAttemptRecord = {
        id: `exam-${Date.now()}`,
        dateISO: new Date().toISOString(),
        durationMinutes,
        timeSpentSeconds: spent,
        totalQuestions: grade.totalQuestions,
        correctCount: grade.correctCount,
        incorrectCount: grade.incorrectCount,
        unansweredCount: grade.unansweredCount,
        score10: grade.score10,
        accuracyPercent: grade.accuracyPercent,
        unitBreakdown: grade.unitBreakdown,
      };
      onSaveExamResult(
        record,
        grade,
        examQuestions.map((q) => q.id)
      );
      setLastGrade(grade);
      setWasAutoSubmitted(auto);
      setConfirmOpen(false);
      setReviewFilter('all');
      setStage('result');
    },
    [stage, examQuestions, answers, durationMinutes, secondsLeft, onSaveExamResult]
  );

  // Countdown tick
  useEffect(() => {
    if (stage !== 'active') return;
    if (secondsLeft <= 0) {
      submitExam(true);
      return;
    }
    const timer = window.setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [stage, secondsLeft, submitExam]);

  const startExam = (presetId = selectedPresetId) => {
    const preset = EXAM_PRESETS.find((p) => p.id === presetId) ?? EXAM_PRESETS[1];
    const picked = buildMockExamSet(questions, preset.count);
    setExamQuestions(picked);
    setDurationMinutes(preset.minutes);
    setSecondsLeft(preset.minutes * 60);
    setCurrentIdx(0);
    setAnswers({});
    setFlaggedIds([]);
    setConfirmOpen(false);
    setLastGrade(null);
    setWasAutoSubmitted(false);
    setStage('active');
  };

  const toggleFlag = (qId: string) => {
    setFlaggedIds((prev) =>
      prev.includes(qId) ? prev.filter((id) => id !== qId) : [...prev, qId]
    );
  };

  const answeredCount = Object.keys(answers).length;
  const unansweredCount = examQuestions.length - answeredCount;

  const reviewQuestions = useMemo(() => {
    if (reviewFilter === 'wrong') {
      return examQuestions.filter((q) => answers[q.id] !== q.correctIndex);
    }
    if (reviewFilter === 'flagged') {
      return examQuestions.filter((q) => flaggedIds.includes(q.id));
    }
    return examQuestions;
  }, [examQuestions, answers, flaggedIds, reviewFilter]);

  if (stage === 'intro') {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center shrink-0">
              <FileCheck2 className="w-6 h-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold text-blue-700">Phòng thi thử trực tuyến</p>
              <h1 className="font-display text-2xl font-bold text-slate-900 mt-0.5">
                Thi Thử Cuối Học Kỳ 1 – Tiếng Anh 11
              </h1>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                Hệ thống tạo ngẫu nhiên một đề thi cân bằng từ 5 Unit với đồng hồ đếm ngược, bảng
                điều hướng câu hỏi, đánh dấu câu xem lại và tự động nộp bài khi hết giờ.
              </p>
            </div>
          </div>

          {/* Explicit System-Generated Exam Disclaimer */}
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong>Lưu ý về cấu trúc đề:</strong> Đây là <strong>đề luyện tập do hệ thống tạo</strong>{' '}
              từ ngân hàng câu hỏi ôn tập 5 Unit (không phải đề thi chính thức của trường hay Sở GD&ĐT),
              được thiết kế linh hoạt để bạn rèn tốc độ và độ chính xác trước kỳ thi.
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-sm font-bold text-slate-900">Chọn cấu trúc đề thi thử:</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {EXAM_PRESETS.map((preset) => {
                const active = selectedPresetId === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedPresetId(preset.id)}
                    className={`text-left p-4 rounded-xl border transition-colors ${
                      active
                        ? 'bg-blue-50 border-blue-400 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <p className="font-display font-bold text-sm">{preset.label}</p>
                    <p className="text-base font-bold text-blue-700 tabular-nums mt-1">
                      {preset.count} câu · {preset.minutes} phút
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{preset.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => startExam(selectedPresetId)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              <FileCheck2 className="w-4 h-4" aria-hidden="true" />
              <span>Bắt đầu làm bài thi</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (stage === 'result' && lastGrade) {
    return (
      <div className="space-y-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
            <div>
              <p className="text-xs font-semibold text-violet-700">
                {wasAutoSubmitted ? 'Hết giờ · Hệ thống đã tự động nộp bài' : 'Đã nộp bài thi thử'}
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 mt-1">
                Kết Quả Bài Thi Thử
              </h2>
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setStage('intro')}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Chọn đề khác
              </button>
              <button
                type="button"
                onClick={() => startExam(selectedPresetId)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Làm đề mới khác</span>
              </button>
            </div>
          </div>

          {/* Score Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4">
              <p className="text-xs text-blue-800">Điểm thang 10</p>
              <p className="font-display text-3xl font-extrabold text-blue-700 tabular-nums mt-1">
                {lastGrade.score10}/10
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
              <p className="text-xs text-emerald-800">Số câu đúng</p>
              <p className="font-display text-3xl font-extrabold text-emerald-700 tabular-nums mt-1">
                {lastGrade.correctCount}/{lastGrade.totalQuestions}
              </p>
            </div>
            <div className="rounded-xl bg-rose-50 border border-rose-200 p-4">
              <p className="text-xs text-rose-800">Sai / Bỏ trống</p>
              <p className="font-display text-3xl font-extrabold text-rose-700 tabular-nums mt-1">
                {lastGrade.incorrectCount + lastGrade.unansweredCount}
              </p>
            </div>
            <div className="rounded-xl bg-violet-50 border border-violet-200 p-4">
              <p className="text-xs text-violet-800">Tỷ lệ chính xác</p>
              <p className="font-display text-3xl font-extrabold text-violet-700 tabular-nums mt-1">
                {lastGrade.accuracyPercent}%
              </p>
            </div>
          </div>

          {/* Unit Breakdown */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900">Phân tích theo từng Unit</h3>
            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              {units.map((u) => {
                const stat = lastGrade.unitBreakdown[u.id];
                const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
                return (
                  <div
                    key={u.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 space-y-1"
                  >
                    <p className="text-xs font-bold text-slate-800">{u.code}</p>
                    <p className="text-sm font-bold text-blue-700 tabular-nums">
                      {stat.correct}/{stat.total} ({pct}%)
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Detailed Review List */}
          <div className="space-y-4 pt-2 border-t border-slate-100">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-display font-bold text-base text-slate-900">
                Xem lại từng câu & giải thích chi tiết
              </h3>
              <div className="inline-flex p-1 bg-slate-100 rounded-xl">
                {(
                  [
                    { id: 'all', label: `Tất cả (${examQuestions.length})` },
                    {
                      id: 'wrong',
                      label: `Câu sai (${lastGrade.incorrectCount + lastGrade.unansweredCount})`,
                    },
                    { id: 'flagged', label: `Đã đánh dấu (${flaggedIds.length})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReviewFilter(tab.id)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                      reviewFilter === tab.id
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {reviewQuestions.length === 0 ? (
              <p className="text-sm text-slate-500 py-6 text-center">
                Không có câu hỏi nào trong mục lọc này.
              </p>
            ) : (
              <div className="space-y-3">
                {reviewQuestions.map((q) => {
                  const origNum = examQuestions.findIndex((item) => item.id === q.id) + 1;
                  const userAns = answers[q.id];
                  const isCorrect = userAns === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className={`rounded-xl border p-4 space-y-2 ${
                        isCorrect
                          ? 'border-emerald-200 bg-emerald-50/25'
                          : 'border-rose-200 bg-rose-50/25'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold text-slate-900">
                          <span className="tabular-nums mr-1.5">Câu {origNum}.</span>
                          {q.question}
                        </p>
                        <span
                          className={`inline-flex items-center gap-1 text-xs font-bold shrink-0 ${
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
                              <span>{userAns === undefined ? 'Chưa làm' : 'Sai'}</span>
                            </>
                          )}
                        </span>
                      </div>

                      <div className="text-xs text-slate-700 flex flex-wrap gap-x-4 gap-y-1">
                        <span>
                          Unit {q.unit} · {q.type}
                        </span>
                        <span>
                          Bạn chọn:{' '}
                          <strong className={isCorrect ? 'text-emerald-700' : 'text-rose-700'}>
                            {userAns !== undefined
                              ? `${OPTION_LABELS[userAns]}. ${q.options[userAns]}`
                              : 'Không chọn'}
                          </strong>
                        </span>
                        {!isCorrect && (
                          <span>
                            Đáp án đúng:{' '}
                            <strong className="text-emerald-700">
                              {OPTION_LABELS[q.correctIndex]}. {q.options[q.correctIndex]}
                            </strong>
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-slate-700 leading-relaxed">
                        <strong>Giải thích:</strong> {q.explanation}
                      </p>
                      <p className="text-xs text-slate-500">
                        <strong>Lưu ý gây nhầm lẫn:</strong> {q.distractorNotes}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Active Timed Exam Screen
  const currentQ = examQuestions[currentIdx];
  const isFlagged = currentQ ? flaggedIds.includes(currentQ.id) : false;
  const lowTime = secondsLeft <= 120;

  return (
    <div className="space-y-6">
      {/* Top Exam Status Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:px-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-sm">
          <div
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono font-bold tabular-nums ${
              lowTime ? 'bg-rose-50 text-rose-700 border border-rose-200' : 'bg-blue-50 text-blue-800 border border-blue-200'
            }`}
          >
            <Clock className="w-4 h-4" aria-hidden="true" />
            <span>{formatTimer(secondsLeft)}</span>
          </div>

          <div className="text-xs sm:text-sm text-slate-600 tabular-nums">
            Đã làm <strong className="text-slate-900">{answeredCount}</strong>/{examQuestions.length} ·
            Chưa làm <strong className="text-slate-900">{unansweredCount}</strong>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setConfirmOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap"
        >
          Nộp bài
        </button>
      </div>

      {/* Main Split: Question Area + Question Grid Palette */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Current Question */}
        {currentQ && (
          <div className="lg:col-span-8 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <p className="text-xs font-semibold text-blue-700 tabular-nums">
                  Câu {currentIdx + 1} / {examQuestions.length} · Unit {currentQ.unit} · {currentQ.type}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleFlag(currentQ.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold transition-colors whitespace-nowrap ${
                  isFlagged
                    ? 'bg-amber-50 border-amber-300 text-amber-800'
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isFlagged ? 'Đã đánh dấu xem lại' : 'Đánh dấu xem lại'}</span>
              </button>
            </div>

            <h2 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-relaxed">
              {currentQ.question}
            </h2>

            <div className="space-y-3">
              {currentQ.options.map((opt, idx) => {
                const chosen = answers[currentQ.id] === idx;
                return (
                  <button
                    key={`${currentQ.id}-exam-opt-${idx}`}
                    type="button"
                    onClick={() =>
                      setAnswers((prev) => ({
                        ...prev,
                        [currentQ.id]: idx,
                      }))
                    }
                    className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base font-medium transition-colors flex items-start gap-3 ${
                      chosen
                        ? 'bg-blue-50 border-blue-500 text-blue-950'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-blue-300 hover:bg-slate-50'
                    }`}
                  >
                    <span className="font-mono font-bold shrink-0">{OPTION_LABELS[idx]}.</span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Question Navigation */}
            <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Câu trước</span>
              </button>

              {currentIdx + 1 < examQuestions.length ? (
                <button
                  type="button"
                  onClick={() =>
                    setCurrentIdx((i) => Math.min(examQuestions.length - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
                >
                  <span>Câu tiếp theo</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmOpen(true)}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
                >
                  Hoàn tất & Nộp bài
                </button>
              )}
            </div>
          </div>
        )}

        {/* Right: Question Palette */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm text-slate-900">Bảng câu hỏi</h3>
            <span className="text-xs text-slate-500 tabular-nums">
              {answeredCount}/{examQuestions.length} đã chọn
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-8 lg:grid-cols-5 gap-2">
            {examQuestions.map((q, idx) => {
              const isCurrent = idx === currentIdx;
              const isDone = answers[q.id] !== undefined;
              const isMarked = flaggedIds.includes(q.id);

              let cellClass = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';
              if (isDone) {
                cellClass = 'bg-blue-50 border-blue-300 text-blue-800';
              }
              if (isMarked) {
                cellClass = 'bg-amber-50 border-amber-400 text-amber-900';
              }
              if (isCurrent) {
                cellClass = `${cellClass} ring-2 ring-blue-600 ring-offset-1`;
              }

              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(idx)}
                  aria-label={`Câu ${idx + 1}${isDone ? ', đã làm' : ', chưa làm'}${
                    isMarked ? ', đã đánh dấu xem lại' : ''
                  }`}
                  className={`h-9 rounded-lg border text-xs font-mono font-semibold tabular-nums transition-colors relative ${cellClass}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-3 gap-2 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-blue-100 border border-blue-400 inline-block" />
              Đã làm
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-100 border border-amber-400 inline-block" />
              Xem lại
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-slate-100 border border-slate-300 inline-block" />
              Chưa làm
            </span>
          </div>
        </aside>
      </div>

      {/* Confirm Submit Modal */}
      {confirmOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submit-exam-title"
        >
          <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-blue-600 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h3 id="submit-exam-title" className="font-display font-bold text-lg text-slate-900">
                  Xác nhận nộp bài thi?
                </h3>
                <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                  Bạn đã trả lời <strong className="tabular-nums">{answeredCount}</strong>/
                  <strong className="tabular-nums">{examQuestions.length}</strong> câu.
                  {unansweredCount > 0 && (
                    <span>
                      {' '}
                      Còn <strong className="text-rose-700 tabular-nums">{unansweredCount}</strong> câu
                      chưa chọn đáp án.
                    </span>
                  )}
                  {flaggedIds.length > 0 && (
                    <span>
                      {' '}
                      Có <strong className="text-amber-700 tabular-nums">{flaggedIds.length}</strong> câu
                      đang đánh dấu xem lại.
                    </span>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                Quay lại làm tiếp
              </button>
              <button
                type="button"
                onClick={() => submitExam(false)}
                className="px-5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
              >
                Chắc chắn nộp bài
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
