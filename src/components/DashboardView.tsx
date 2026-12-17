import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  FileCheck2,
  Layers,
  Sparkles,
} from 'lucide-react';
import { NavSection, UnitId, UnitMeta, UserProgress } from '../types/study';
import { getLatestScore, getOverallProgressPercent } from '../utils/studyEngine';
import { getUnitAccentClasses, UnitIcon } from './UnitIcon';

interface DashboardViewProps {
  units: readonly UnitMeta[];
  totalVocabCount: number;
  totalQuestionCount: number;
  totalGrammarFlashcards: number;
  vocabCountsByUnit: Record<UnitId, number>;
  questionCountsByUnit: Record<UnitId, number>;
  progress: UserProgress;
  onUpdateName: (name: string) => void;
  onNavigate: (section: NavSection) => void;
  onOpenUnitTheory: (unit: UnitId) => void;
  onOpenUnitFlashcards: (unit: UnitId) => void;
  onOpenUnitPractice: (unit: UnitId) => void;
}

export function DashboardView({
  units,
  totalVocabCount,
  totalQuestionCount,
  totalGrammarFlashcards,
  vocabCountsByUnit,
  questionCountsByUnit,
  progress,
  onUpdateName,
  onNavigate,
  onOpenUnitTheory,
  onOpenUnitFlashcards,
  onOpenUnitPractice,
}: DashboardViewProps) {
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(progress.studentName);
  const [heroImageFailed, setHeroImageFailed] = useState(false);

  const overallPercent = getOverallProgressPercent(
    progress,
    totalVocabCount,
    totalGrammarFlashcards
  );
  const latestScore = getLatestScore(progress);

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (trimmed) {
      onUpdateName(trimmed);
    }
    setEditingName(false);
  };

  return (
    <div className="space-y-8">
      {/* Hero Banner Split */}
      <section className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
                <span>Xin chào,</span>
                {editingName ? (
                  <form onSubmit={handleSaveName} className="inline-flex items-center gap-2">
                    <label htmlFor="student-name-input" className="sr-only">
                      Tên học sinh
                    </label>
                    <input
                      id="student-name-input"
                      type="text"
                      value={nameInput}
                      onChange={(e) => setNameInput(e.target.value)}
                      className="px-2.5 py-1 text-sm border border-blue-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      maxLength={32}
                      autoFocus
                    />
                    <button
                      type="submit"
                      className="px-2.5 py-1 text-xs font-semibold bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                    >
                      Lưu
                    </button>
                  </form>
                ) : (
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900">
                    <span>{progress.studentName}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setNameInput(progress.studentName);
                        setEditingName(true);
                      }}
                      aria-label="Đổi tên hiển thị"
                      className="p-1 text-slate-400 hover:text-blue-600 rounded transition-colors"
                    >
                      <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </span>
                )}
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true">·</span>
                  <span>Ôn thi Cuối Học kỳ 1</span>
                </span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 text-balance">
                ENGLISH 11 – FINAL EXAM REVIEW
              </h1>
              <p className="text-base font-medium text-blue-700">
                “Learn Smart – Practice More – Achieve Your Goals!”
              </p>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                Hệ thống hóa toàn bộ từ vựng và chuyên đề ngữ pháp từ Unit 1 đến Unit 5, kết hợp
                Flashcards 2 chiều, luyện tập trắc nghiệm giải thích chi tiết và đề thi thử tính giờ.
              </p>
            </div>

            {/* Quick Access Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('practice')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap"
              >
                <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                <span>Luyện trắc nghiệm ngay</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('theory')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-50 text-blue-700 text-sm font-semibold hover:bg-blue-100 transition-colors whitespace-nowrap"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Xem lý thuyết</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('flashcards')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-violet-50 text-violet-700 text-sm font-semibold hover:bg-violet-100 transition-colors whitespace-nowrap"
              >
                <Layers className="w-4 h-4" aria-hidden="true" />
                <span>Học Flashcards</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-blue-50 via-indigo-50 to-violet-50 border-t lg:border-t-0 lg:border-l border-slate-100 min-h-[200px] flex items-center justify-center overflow-hidden">
            {!heroImageFailed ? (
              <img
                src="/src/assets/images/hero_english_study_1796892613002.jpg"
                alt="Minh họa bàn học Tiếng Anh lớp 11 với sách và thẻ ghi nhớ"
                referrerPolicy="no-referrer"
                onError={() => setHeroImageFailed(true)}
                className="w-full h-full object-cover lg:h-full"
              />
            ) : (
              <div className="p-8 text-center space-y-2">
                <BookOpen className="w-10 h-10 text-blue-600 mx-auto" aria-hidden="true" />
                <p className="font-display font-bold text-slate-800">5 Units · Term 1 Review</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4-Column Summary KPI Strip */}
      <section aria-label="Thống kê tổng quan" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Chương trình ôn tập</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {units.length} Units
          </p>
          <p className="mt-1 text-xs text-slate-600 tabular-nums">
            Đã học {progress.studiedUnits.length}/{units.length} Unit
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Tổng số từ vựng</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {totalVocabCount} từ
          </p>
          <p className="mt-1 text-xs text-slate-600 tabular-nums">
            Đã nhớ {progress.memorizedVocabIds.length} từ
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Ngân hàng câu hỏi</p>
          <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
            {totalQuestionCount} câu
          </p>
          <p className="mt-1 text-xs text-slate-600 tabular-nums">
            Đã luyện {progress.practicedQuestionIds.length} câu
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5">
          <p className="text-xs font-medium text-slate-500">Tiến độ & Điểm gần nhất</p>
          <div className="mt-2 flex items-baseline gap-2.5">
            <span className="font-display text-2xl font-bold text-blue-700 tabular-nums">
              {overallPercent}%
            </span>
            <span className="text-xs text-slate-400">·</span>
            <span className="text-sm font-semibold text-violet-700 tabular-nums">
              {latestScore !== null ? `${latestScore}/10 điểm` : 'Chưa thi'}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 rounded-full transition-all duration-300"
              style={{ width: `${overallPercent}%` }}
            />
          </div>
        </div>
      </section>

      {/* 5 Unit Cards */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-900">
              5 Unit Trọng Tâm Học Kỳ 1
            </h2>
            <p className="text-sm text-slate-600">
              Chọn một Unit để học lý thuyết chi tiết, lật thẻ Flashcards hoặc làm bài trắc nghiệm.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('study')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-700 hover:text-violet-800 whitespace-nowrap self-start sm:self-auto"
          >
            <Sparkles className="w-4 h-4" aria-hidden="true" />
            <span>Mở chế độ ôn tập nhanh</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {units.map((unit) => {
            const accent = getUnitAccentClasses(unit.id);
            const isStudied = progress.studiedUnits.includes(unit.id);
            const vocabCount = vocabCountsByUnit[unit.id];
            const questionCount = questionCountsByUnit[unit.id];

            return (
              <article
                key={unit.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-blue-300 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-10 h-10 rounded-xl ${accent.iconBg} ${accent.iconText} flex items-center justify-center shrink-0`}
                      >
                        <UnitIcon unit={unit.id} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-slate-500">
                          {unit.code} · {vocabCount} từ · {questionCount} câu
                        </p>
                        <h3 className="font-display font-bold text-base text-slate-900 leading-snug">
                          {unit.title}
                        </h3>
                      </div>
                    </div>

                    {isStudied && (
                      <span
                        className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 shrink-0"
                        title="Đã hoàn thành lý thuyết"
                      >
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Đã học</span>
                      </span>
                    )}
                  </div>

                  <p className="text-xs font-medium text-blue-700">{unit.vietnameseTitle}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{unit.description}</p>

                  <div className="pt-1 border-t border-slate-100">
                    <p className="text-xs font-semibold text-slate-700 mb-1.5">Ngữ pháp chính:</p>
                    <ul className="space-y-1">
                      {unit.grammarFocus.slice(0, 3).map((point) => (
                        <li key={point} className="text-xs text-slate-600 leading-snug">
                          · {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => onOpenUnitTheory(unit.id)}
                    className="flex-1 px-3 py-2 rounded-xl bg-blue-50 text-blue-700 text-xs font-semibold hover:bg-blue-100 transition-colors whitespace-nowrap"
                  >
                    Lý thuyết
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenUnitFlashcards(unit.id)}
                    className="flex-1 px-3 py-2 rounded-xl bg-violet-50 text-violet-700 text-xs font-semibold hover:bg-violet-100 transition-colors whitespace-nowrap"
                  >
                    Flashcards
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenUnitPractice(unit.id)}
                    className="flex-1 px-3 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors whitespace-nowrap"
                  >
                    Luyện tập
                  </button>
                </div>
              </article>
            );
          })}

          {/* Quick Mock Exam Action Card in the 6th grid slot */}
          <article className="bg-gradient-to-br from-blue-50 via-white to-violet-50 border border-blue-200 rounded-2xl p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                <FileCheck2 className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-semibold text-violet-700">
                  Tổng hợp 5 Unit · Tự động chấm điểm
                </p>
                <h3 className="font-display font-bold text-lg text-slate-900 mt-0.5">
                  Đề Thi Thử Cuối Học Kỳ 1
                </h3>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Trải nghiệm phòng thi thử với đồng hồ đếm ngược, bảng theo dõi câu hỏi, đánh dấu
                câu cần xem lại và chấm điểm thang 10 kèm giải thích chi tiết.
              </p>
            </div>

            <div className="pt-2 flex items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigate('exam')}
                className="w-full px-4 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors inline-flex items-center justify-center gap-2"
              >
                <span>Bắt đầu thi thử</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
