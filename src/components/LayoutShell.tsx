import { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  FileCheck2,
  GraduationCap,
  Home,
  Layers,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';
import { NavSection } from '../types/study';

interface LayoutShellProps {
  activeSection: NavSection;
  onNavigate: (section: NavSection) => void;
  wrongCount: number;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: NavSection; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'dashboard', label: 'Trang chủ', icon: Home },
  { id: 'theory', label: 'Lý thuyết', icon: BookOpen },
  { id: 'flashcards', label: 'Flashcards', icon: Layers },
  { id: 'practice', label: 'Luyện tập', icon: ClipboardCheck },
  { id: 'exam', label: 'Thi thử cuối kỳ', icon: FileCheck2 },
  { id: 'study', label: 'Ôn tập nhanh', icon: Sparkles },
  { id: 'progress', label: 'Tiến độ', icon: BarChart3 },
];

export function LayoutShell({
  activeSection,
  onNavigate,
  wrongCount,
  children,
}: LayoutShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelect = (section: NavSection) => {
    onNavigate(section);
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-white border-r border-slate-200 sticky top-0 h-screen">
        <div className="px-6 py-5 border-b border-slate-100 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
            <GraduationCap className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="font-display font-bold text-sm text-slate-900 truncate">
              ENGLISH 11
            </p>
            <p className="text-xs text-slate-500 truncate">Ôn tập Học kỳ 1</p>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Điều hướng chính">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-3 whitespace-nowrap">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400'}`}
                    aria-hidden="true"
                  />
                  <span>{item.label}</span>
                </span>
                {item.id === 'study' && wrongCount > 0 && (
                  <span className="text-xs font-mono tabular-nums text-violet-700 font-semibold">
                    {wrongCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="rounded-xl bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-100 p-3.5">
            <p className="text-xs font-semibold text-slate-800">Phạm vi ôn tập</p>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Đầy đủ 5 Unit trọng tâm học kỳ 1 môn Tiếng Anh 11.
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <button
            type="button"
            aria-label="Đóng menu điều hướng"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-[1px]"
          />
          <aside className="relative w-72 max-w-[80vw] bg-white h-full border-r border-slate-200 flex flex-col z-10">
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                  <GraduationCap className="w-4 h-4" aria-hidden="true" />
                </div>
                <span className="font-display font-bold text-sm text-slate-900">
                  ENGLISH 11
                </span>
              </div>
              <button
                type="button"
                aria-label="Đóng menu"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto" aria-label="Điều hướng di động">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors text-left ${
                      isActive
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400'}`}
                        aria-hidden="true"
                      />
                      <span>{item.label}</span>
                    </span>
                    {item.id === 'study' && wrongCount > 0 && (
                      <span className="text-xs font-mono tabular-nums text-violet-700 font-semibold">
                        {wrongCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean 3-Zone Top Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
            {/* Zone 1: Mobile Menu Trigger + Single-line Wordmark */}
            <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
              <button
                type="button"
                aria-label="Mở menu điều hướng"
                onClick={() => setMobileMenuOpen(true)}
                className="lg:hidden p-2 -ml-2 rounded-lg text-slate-600 hover:bg-slate-100 shrink-0"
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleSelect('dashboard')}
                className="font-display font-bold text-sm sm:text-lg tracking-tight text-slate-900 whitespace-nowrap truncate min-w-0 text-left hover:text-blue-700 transition-colors"
              >
                <span className="sm:hidden">ENGLISH 11 · REVIEW</span>
                <span className="hidden sm:inline">ENGLISH 11 – FINAL EXAM REVIEW</span>
              </button>
            </div>

            {/* Zone 2: Concise Top Nav Links (Desktop) */}
            <nav
              className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600"
              aria-label="Truy cập nhanh"
            >
              <button
                type="button"
                onClick={() => handleSelect('theory')}
                className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors ${
                  activeSection === 'theory' ? 'text-blue-700 underline underline-offset-8 decoration-2' : ''
                }`}
              >
                Lý thuyết
              </button>
              <button
                type="button"
                onClick={() => handleSelect('flashcards')}
                className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors ${
                  activeSection === 'flashcards' ? 'text-blue-700 underline underline-offset-8 decoration-2' : ''
                }`}
              >
                Flashcards
              </button>
              <button
                type="button"
                onClick={() => handleSelect('practice')}
                className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors ${
                  activeSection === 'practice' ? 'text-blue-700 underline underline-offset-8 decoration-2' : ''
                }`}
              >
                Luyện tập
              </button>
              <button
                type="button"
                onClick={() => handleSelect('progress')}
                className={`whitespace-nowrap shrink-0 hover:text-slate-900 transition-colors ${
                  activeSection === 'progress' ? 'text-blue-700 underline underline-offset-8 decoration-2' : ''
                }`}
              >
                Tiến độ
              </button>
            </nav>

            {/* Zone 3: Single Primary CTA */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => handleSelect('exam')}
                className="px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Thi thử ngay
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Viewport */}
        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {children}
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-slate-200 bg-white mt-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
            <span>ENGLISH 11 – FINAL EXAM REVIEW · Learn Smart – Practice More – Achieve Your Goals!</span>
            <span>Dữ liệu tiến độ được lưu tự động trên trình duyệt</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
