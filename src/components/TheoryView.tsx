import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookmarkCheck,
  BookOpen,
  Check,
  CheckCircle2,
  Lightbulb,
  Search,
  Volume2,
} from 'lucide-react';
import { GrammarTopic, UnitId, UnitMeta, VocabItem } from '../types/study';
import { filterVocabulary } from '../utils/studyEngine';
import { UnitIcon, getUnitAccentClasses } from './UnitIcon';

interface TheoryViewProps {
  units: readonly UnitMeta[];
  vocabulary: readonly VocabItem[];
  grammarTopics: readonly GrammarTopic[];
  selectedUnit: UnitId;
  onSelectUnit: (unit: UnitId) => void;
  studiedUnits: UnitId[];
  onToggleUnitStudied: (unit: UnitId) => void;
  memorizedVocabIds: string[];
  onToggleVocabMemorized: (vocabId: string) => void;
}

export function TheoryView({
  units,
  vocabulary,
  grammarTopics,
  selectedUnit,
  onSelectUnit,
  studiedUnits,
  onToggleUnitStudied,
  memorizedVocabIds,
  onToggleVocabMemorized,
}: TheoryViewProps) {
  const [activeTab, setActiveTab] = useState<'vocab' | 'grammar'>('vocab');
  const [vocabFilterScope, setVocabFilterScope] = useState<'current' | 'all'>('current');
  const [searchQuery, setSearchQuery] = useState('');

  const currentUnitMeta = units.find((u) => u.id === selectedUnit) ?? units[0];
  const isStudied = studiedUnits.includes(selectedUnit);
  const accent = getUnitAccentClasses(selectedUnit);

  const filteredVocab = useMemo(() => {
    const scopeUnit = vocabFilterScope === 'all' ? 'all' : selectedUnit;
    return filterVocabulary(vocabulary, scopeUnit, searchQuery);
  }, [vocabulary, vocabFilterScope, selectedUnit, searchQuery]);

  const unitGrammar = useMemo(
    () => grammarTopics.filter((g) => g.unit === selectedUnit),
    [grammarTopics, selectedUnit]
  );

  const speakWord = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-GB';
      utterance.rate = 0.92;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header & Unit Selector */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-blue-700">Hệ thống kiến thức chuẩn đề cương</p>
            <h1 className="font-display text-2xl font-bold text-slate-900 mt-1">
              Lý Thuyết Từ Vựng & Ngữ Pháp
            </h1>
          </div>

          <button
            type="button"
            onClick={() => onToggleUnitStudied(selectedUnit)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap self-start md:self-auto ${
              isStudied
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
            <span>{isStudied ? `Đã học ${currentUnitMeta.code}` : `Đánh dấu đã học ${currentUnitMeta.code}`}</span>
          </button>
        </div>

        {/* Unit Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2" role="tablist" aria-label="Chọn Unit">
          {units.map((u) => {
            const active = u.id === selectedUnit;
            const unitDone = studiedUnits.includes(u.id);
            return (
              <button
                key={u.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectUnit(u.id)}
                className={`px-3 py-2.5 rounded-xl border text-left transition-colors flex items-center justify-between gap-2 ${
                  active
                    ? 'bg-blue-50 border-blue-300 text-blue-800'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold">{u.code}</p>
                  <p className="text-xs truncate opacity-80">{u.title}</p>
                </div>
                {unitDone && (
                  <Check className="w-4 h-4 text-emerald-600 shrink-0" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Unit Summary Bar */}
        <div className={`rounded-xl border ${accent.border} ${accent.softBg} p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4`}>
          <div className="flex items-start gap-3">
            <div className={`w-10 h-10 rounded-xl ${accent.iconBg} ${accent.iconText} flex items-center justify-center shrink-0`}>
              <UnitIcon unit={selectedUnit} className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-display font-bold text-base sm:text-lg text-slate-900">
                {currentUnitMeta.code}: {currentUnitMeta.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600">
                {currentUnitMeta.vietnameseTitle} · {currentUnitMeta.description}
              </p>
            </div>
          </div>

          {/* Vocab / Grammar Switcher */}
          <div className="inline-flex p-1 bg-white border border-slate-200 rounded-xl shrink-0 self-start sm:self-center">
            <button
              type="button"
              onClick={() => setActiveTab('vocab')}
              className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'vocab'
                  ? 'bg-blue-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              A. Từ vựng (Vocabulary)
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('grammar')}
              className={`px-4 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'grammar'
                  ? 'bg-violet-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              B. Ngữ pháp (Grammar)
            </button>
          </div>
        </div>
      </div>

      {/* SECTION A: VOCABULARY */}
      {activeTab === 'vocab' && (
        <section className="space-y-4">
          {/* Search & Scope Filter Bar */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <label htmlFor="vocab-search" className="sr-only">
                Tìm kiếm từ vựng
              </label>
              <input
                id="vocab-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm từ tiếng Anh, nghĩa tiếng Việt, từ loại hoặc ví dụ..."
                className="w-full pl-10 pr-4 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="inline-flex p-1 bg-slate-100 rounded-xl">
                <button
                  type="button"
                  onClick={() => setVocabFilterScope('current')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    vocabFilterScope === 'current'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Chỉ {currentUnitMeta.code}
                </button>
                <button
                  type="button"
                  onClick={() => setVocabFilterScope('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    vocabFilterScope === 'all'
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Tất cả 5 Unit
                </button>
              </div>

              <span className="text-xs font-mono tabular-nums text-slate-500 px-2">
                {filteredVocab.length} từ
              </span>
            </div>
          </div>

          {filteredVocab.length === 0 ? (
            <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
              <BookOpen className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
              <p className="font-semibold text-slate-800">Không tìm thấy từ vựng phù hợp</p>
              <p className="text-sm text-slate-500">
                Thử xóa bộ lọc tìm kiếm hoặc chuyển sang chế độ “Tất cả 5 Unit”.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredVocab.map((item) => {
                const isMemorized = memorizedVocabIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    className={`bg-white border rounded-2xl p-5 flex flex-col justify-between gap-3 transition-colors ${
                      isMemorized ? 'border-emerald-200 bg-emerald-50/20' : 'border-slate-200'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-baseline gap-2">
                            <h3 className="font-display font-bold text-lg text-slate-900">
                              {item.word}
                            </h3>
                            <span className="font-mono text-xs text-blue-700">{item.ipa}</span>
                            <span className="text-xs text-slate-500">· {item.partOfSpeech}</span>
                            {vocabFilterScope === 'all' && (
                              <span className="text-xs text-violet-700 font-medium">
                                · Unit {item.unit}
                              </span>
                            )}
                          </div>
                          <p className="text-sm font-semibold text-slate-800 mt-1">
                            {item.meaning}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => speakWord(item.word)}
                            aria-label={`Phát âm ${item.word}`}
                            className="p-2 rounded-lg text-slate-500 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                          >
                            <Volume2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleVocabMemorized(item.id)}
                            aria-label={
                              isMemorized
                                ? `Bỏ đánh dấu đã nhớ ${item.word}`
                                : `Đánh dấu đã nhớ ${item.word}`
                            }
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                              isMemorized
                                ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                : 'bg-slate-100 text-slate-700 hover:bg-blue-50 hover:text-blue-700'
                            }`}
                          >
                            <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{isMemorized ? 'Đã nhớ' : 'Ghi nhớ'}</span>
                          </button>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-100 space-y-1">
                        <p className="text-sm text-slate-700 italic">“{item.example}”</p>
                        <p className="text-xs text-slate-500">{item.exampleTranslation}</p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* SECTION B: GRAMMAR */}
      {activeTab === 'grammar' && (
        <section className="space-y-6">
          {unitGrammar.map((topic, index) => (
            <article
              key={topic.id}
              className="bg-white border border-slate-200 rounded-2xl p-6 space-y-6"
            >
              {/* Topic Title & Definition */}
              <div className="space-y-2 border-b border-slate-100 pb-4">
                <p className="text-xs font-semibold text-violet-700">
                  Chuyên đề 0{index + 1} · {currentUnitMeta.code}
                </p>
                <h3 className="font-display text-xl font-bold text-slate-900">{topic.title}</h3>
                <p className="text-sm text-slate-700 leading-relaxed">{topic.definition}</p>
              </div>

              {/* Formulas */}
              <div className="space-y-2.5">
                <h4 className="text-sm font-bold text-slate-900">1. Công thức (Formulas)</h4>
                <div className="space-y-2">
                  {topic.formulas.map((f) => (
                    <div
                      key={f}
                      className="rounded-xl bg-blue-50/70 border border-blue-200 px-4 py-3 font-mono text-xs sm:text-sm text-slate-900 leading-relaxed"
                    >
                      {f}
                    </div>
                  ))}
                </div>
              </div>

              {/* Usages & Signals */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <h4 className="text-sm font-bold text-slate-900">2. Cách sử dụng</h4>
                  <ul className="space-y-2">
                    {topic.usages.map((u) => (
                      <li key={u} className="text-sm text-slate-700 leading-relaxed flex gap-2">
                        <span className="text-blue-600 font-bold shrink-0">·</span>
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4">
                  {topic.signals && topic.signals.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-bold text-slate-900">3. Dấu hiệu nhận biết</h4>
                      <div className="rounded-xl bg-violet-50/70 border border-violet-200 p-4 space-y-2">
                        {topic.signals.map((s) => (
                          <p key={s} className="text-sm text-slate-800 leading-relaxed">
                            {s}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-slate-900">Ví dụ minh họa</h4>
                    <div className="space-y-2.5">
                      {topic.examples.map((ex) => (
                        <div
                          key={ex.en}
                          className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
                        >
                          <p className="text-sm font-semibold text-slate-900">{ex.en}</p>
                          <p className="text-xs text-slate-600 mt-1">{ex.vi}</p>
                          {ex.note && (
                            <p className="text-xs text-blue-700 font-medium mt-1">→ {ex.note}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Comparison Table */}
              {topic.comparison && (
                <div className="space-y-2.5">
                  <h4 className="text-sm font-bold text-slate-900">Bảng so sánh phân biệt</h4>
                  <div className="overflow-x-auto border border-slate-200 rounded-xl">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200">
                          <th className="py-3 px-4 font-semibold text-slate-700 w-1/4">Tiêu chí</th>
                          <th className="py-3 px-4 font-semibold text-blue-800 bg-blue-50/60 w-[37.5%]">
                            {topic.comparison.leftHeader}
                          </th>
                          <th className="py-3 px-4 font-semibold text-violet-800 bg-violet-50/60 w-[37.5%]">
                            {topic.comparison.rightHeader}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {topic.comparison.rows.map((row) => (
                          <tr key={row.criterion} className="hover:bg-slate-50/60">
                            <td className="py-3 px-4 font-medium text-slate-800 align-top">
                              {row.criterion}
                            </td>
                            <td className="py-3 px-4 text-slate-700 align-top">{row.left}</td>
                            <td className="py-3 px-4 text-slate-700 align-top">{row.right}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Common Mistakes & Quick Memo */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div className="rounded-xl border border-rose-200 bg-rose-50/50 p-4 space-y-3">
                  <div className="flex items-center gap-2 text-rose-800 font-bold text-sm">
                    <AlertTriangle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Lỗi thường gặp cần tránh</span>
                  </div>
                  <div className="space-y-2.5">
                    {topic.commonMistakes.map((m) => (
                      <div key={m.wrong} className="text-xs sm:text-sm space-y-1">
                        <p className="text-rose-700 line-through">{m.wrong}</p>
                        <p className="text-emerald-700 font-semibold">✓ {m.correct}</p>
                        <p className="text-slate-600 text-xs">{m.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 space-y-2">
                  <div className="flex items-center gap-2 text-blue-800 font-bold text-sm">
                    <Lightbulb className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Ghi nhớ nhanh (Quick Memo)</span>
                  </div>
                  <p className="text-sm text-slate-800 leading-relaxed">{topic.quickMemo}</p>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </div>
  );
}
