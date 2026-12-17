import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  RotateCcw,
  TrendingUp,
} from 'lucide-react';
import { NavSection, UnitMeta, UserProgress } from '../types/study';
import { getStudyRecommendations } from '../utils/studyEngine';

interface ProgressViewProps {
  units: readonly UnitMeta[];
  totalVocabCount: number;
  totalGrammarFlashcards: number;
  progress: UserProgress;
  onNavigate: (section: NavSection) => void;
  onResetProgress: () => void;
}

export function ProgressView({
  units,
  totalVocabCount,
  totalGrammarFlashcards,
  progress,
  onNavigate,
  onResetProgress,
}: ProgressViewProps) {
  const [confirmReset, setConfirmReset] = useState(false);

  const recommendations = useMemo(
    () => getStudyRecommendations(progress, units, totalVocabCount),
    [progress, units, totalVocabCount]
  );

  // Merge practice + exam history chronologically for chart
  const chartPoints = useMemo(() => {
    const combined = [
      ...progress.practiceHistory.map((p) => ({
        id: p.id,
        label: 'Luyện tập',
        dateISO: p.dateISO,
        score10: p.score10,
      })),
      ...progress.examHistory.map((e) => ({
        id: e.id,
        label: 'Thi thử',
        dateISO: e.dateISO,
        score10: e.score10,
      })),
    ].sort((a, b) => a.dateISO.localeCompare(b.dateISO));

    return combined.slice(-12);
  }, [progress.practiceHistory, progress.examHistory]);

  const sortedTopicErrors = useMemo(() => {
    return Object.entries(progress.topicErrors)
      .filter(([, count]) => (count ?? 0) > 0)
      .sort((a, b) => (b[1] ?? 0) - (a[1] ?? 0));
  }, [progress.topicErrors]);

  // SVG chart geometry
  const svgWidth = 640;
  const svgHeight = 220;
  const padLeft = 36;
  const padRight = 24;
  const padTop = 20;
  const padBottom = 34;
  const plotW = svgWidth - padLeft - padRight;
  const plotH = svgHeight - padTop - padBottom;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-700">Thống kê học tập cá nhân</p>
          <h1 className="font-display text-2xl font-bold text-slate-900 mt-1">
            Theo Dõi Tiến Độ & Đề Xuất Ôn Tập
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Dữ liệu của <strong>{progress.studentName}</strong> được lưu tự động trên thiết bị này.
          </p>
        </div>

        <div className="shrink-0">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-200 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Đặt lại tiến độ</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 bg-rose-50 border border-rose-200 rounded-xl p-2">
              <span className="text-xs font-semibold text-rose-800 px-1">Xóa toàn bộ?</span>
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700"
              >
                Xác nhận
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-1 rounded-lg bg-white text-slate-700 text-xs font-semibold border border-slate-200"
              >
                Hủy
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 5 Key Progress Metrics */}
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <p className="text-xs text-slate-500">Unit đã học</p>
          <p className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-1">
            {progress.studiedUnits.length}/5
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <p className="text-xs text-slate-500">Từ vựng đã nhớ</p>
          <p className="font-display text-2xl font-bold text-blue-700 tabular-nums mt-1">
            {progress.memorizedVocabIds.length}/{totalVocabCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <p className="text-xs text-slate-500">Flashcards ngữ pháp</p>
          <p className="font-display text-2xl font-bold text-violet-700 tabular-nums mt-1">
            {progress.memorizedGrammarIds.length}/{totalGrammarFlashcards}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <p className="text-xs text-slate-500">Câu đã luyện tập</p>
          <p className="font-display text-2xl font-bold text-slate-900 tabular-nums mt-1">
            {progress.practicedQuestionIds.length}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-4">
          <p className="text-xs text-slate-500">Số lần thi thử</p>
          <p className="font-display text-2xl font-bold text-emerald-700 tabular-nums mt-1">
            {progress.examHistory.length}
          </p>
        </div>
      </section>

      {/* Score Progression Chart + Weak Topics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Progress Line Chart */}
        <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" aria-hidden="true" />
              <h2 className="font-display font-bold text-lg text-slate-900">
                Biểu đồ tiến bộ điểm số (Thang 10)
              </h2>
            </div>
            <span className="text-xs text-slate-500 tabular-nums">
              {chartPoints.length} lượt gần nhất
            </span>
          </div>

          {chartPoints.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-10 text-center space-y-3">
              <BarChart3 className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
              <p className="text-sm font-semibold text-slate-700">
                Chưa có dữ liệu luyện tập hoặc thi thử
              </p>
              <p className="text-xs text-slate-500">
                Hoàn thành ít nhất 1 bài luyện tập hoặc bài thi thử để biểu đồ hiển thị tiến trình.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700"
              >
                Làm bài luyện tập đầu tiên
              </button>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${svgWidth} ${svgHeight}`}
                className="w-full h-auto min-w-[420px]"
                role="img"
                aria-label="Biểu đồ điểm số qua các lần luyện tập và thi thử"
              >
                {/* Horizontal gridlines */}
                {[0, 2.5, 5, 7.5, 10].map((val) => {
                  const y = padTop + plotH - (val / 10) * plotH;
                  return (
                    <g key={val}>
                      <line
                        x1={padLeft}
                        y1={y}
                        x2={svgWidth - padRight}
                        y2={y}
                        stroke="#e2e8f0"
                        strokeDasharray={val === 0 ? undefined : '4 4'}
                      />
                      <text
                        x={padLeft - 8}
                        y={y + 4}
                        textAnchor="end"
                        className="fill-slate-400 text-[11px] font-mono"
                      >
                        {val}
                      </text>
                    </g>
                  );
                })}

                {/* Connecting polyline */}
                {chartPoints.length > 1 && (
                  <polyline
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth={2.5}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    points={chartPoints
                      .map((pt, idx) => {
                        const x =
                          padLeft +
                          (idx / Math.max(1, chartPoints.length - 1)) * plotW;
                        const y = padTop + plotH - (pt.score10 / 10) * plotH;
                        return `${x},${y}`;
                      })
                      .join(' ')}
                  />
                )}

                {/* Data nodes */}
                {chartPoints.map((pt, idx) => {
                  const x =
                    chartPoints.length === 1
                      ? padLeft + plotW / 2
                      : padLeft + (idx / (chartPoints.length - 1)) * plotW;
                  const y = padTop + plotH - (pt.score10 / 10) * plotH;
                  const isExam = pt.label === 'Thi thử';
                  return (
                    <g key={pt.id}>
                      <circle
                        cx={x}
                        cy={y}
                        r={5}
                        fill={isExam ? '#7c3aed' : '#2563eb'}
                        stroke="#ffffff"
                        strokeWidth={2}
                      />
                      <text
                        x={x}
                        y={y - 10}
                        textAnchor="middle"
                        className="fill-slate-800 text-[11px] font-mono font-semibold"
                      >
                        {pt.score10}
                      </text>
                      <text
                        x={x}
                        y={svgHeight - 10}
                        textAnchor="middle"
                        className="fill-slate-500 text-[10px]"
                      >
                        #{idx + 1} {isExam ? 'Thi' : 'LT'}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}
        </section>

        {/* Weak Topics */}
        <section className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-violet-700" aria-hidden="true" />
            <h2 className="font-display font-bold text-lg text-slate-900">
              Chủ điểm thường trả lời sai
            </h2>
          </div>

          {sortedTopicErrors.length === 0 ? (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 text-center text-sm text-slate-600">
              Chưa ghi nhận lỗi sai theo chuyên đề. Khi bạn luyện tập hoặc thi thử, các dạng bài dễ
              nhầm sẽ được thống kê tại đây.
            </div>
          ) : (
            <div className="space-y-3">
              {sortedTopicErrors.slice(0, 6).map(([topic, count]) => {
                const maxVal = sortedTopicErrors[0][1] ?? 1;
                const widthPct = Math.max(12, Math.round(((count ?? 0) / maxVal) * 100));
                return (
                  <div key={topic} className="space-y-1">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-medium text-slate-800">{topic}</span>
                      <span className="font-mono font-semibold text-rose-700 tabular-nums">
                        {count} lỗi
                      </span>
                    </div>
                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-rose-400 rounded-full"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Recommendations + Mock Exam History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Personalized Recommendations */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-display font-bold text-lg text-slate-900">
            Đề xuất lộ trình ôn tập tiếp theo
          </h2>
          <div className="space-y-3">
            {recommendations.map((rec) => (
              <div
                key={rec.title}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <p className="text-sm font-bold text-slate-900">{rec.title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{rec.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(rec.targetSection)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 whitespace-nowrap shrink-0 self-start sm:self-center"
                >
                  <span>{rec.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Mock Exam History Table */}
        <section className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 space-y-4">
          <h2 className="font-display font-bold text-lg text-slate-900">Lịch sử điểm thi thử</h2>
          {progress.examHistory.length === 0 ? (
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-6 text-center space-y-3">
              <p className="text-sm text-slate-600">Bạn chưa thực hiện bài thi thử nào.</p>
              <button
                type="button"
                onClick={() => onNavigate('exam')}
                className="px-4 py-2 rounded-xl bg-violet-600 text-white text-xs font-semibold hover:bg-violet-700"
              >
                Vào phòng thi thử
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto border border-slate-200 rounded-xl">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-slate-600">
                    <th className="py-2.5 px-3 font-semibold">Lần thi</th>
                    <th className="py-2.5 px-3 font-semibold">Số câu</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Đúng</th>
                    <th className="py-2.5 px-3 font-semibold text-right">Điểm</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {[...progress.examHistory].reverse().map((ex, idx) => (
                    <tr key={ex.id} className="hover:bg-slate-50">
                      <td className="py-2.5 px-3 text-slate-700">
                        Lần #{progress.examHistory.length - idx}
                      </td>
                      <td className="py-2.5 px-3 text-slate-600 tabular-nums">
                        {ex.totalQuestions} câu ({ex.durationMinutes}p)
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono tabular-nums text-slate-700">
                        {ex.correctCount}/{ex.totalQuestions} ({ex.accuracyPercent}%)
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold tabular-nums text-blue-700">
                        {ex.score10}/10
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
