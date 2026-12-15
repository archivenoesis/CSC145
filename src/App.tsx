import React, { useEffect, useState } from 'react';
import {
  BookMarked,
  BookOpen,
  FileCheck2,
  FlaskConical,
  LayoutDashboard,
  Moon,
  Search,
  Sun
} from 'lucide-react';
import { ALL_SECTIONS } from './data/textbook';
import type { AppTab, SearchResultItem } from './types';
import { OverviewView } from './components/OverviewView';
import { LessonView } from './components/LessonView';
import { LaboratoryView } from './components/LaboratoryView';
import { QuickSheetView } from './components/QuickSheetView';
import { ExamsView, type ExamPickerId } from './components/ExamsView';
import { BookModal } from './components/BookModal';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { getCachedPdfDocument, isBookCachedOffline, type PdfDocumentKey } from './utils/pdfCache';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('csc145_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  const [activeTab, setActiveTab] = useState<AppTab>('overview');
  const [lessonSubMode, setLessonSubMode] = useState<'lessons' | 'comparisons'>('lessons');
  const [activeSectionId, setActiveSectionId] = useState<string>(ALL_SECTIONS[0].id);

  const [reviewedIds, setReviewedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('csc145_reviewed_sections');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [completedLabIds, setCompletedLabIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('csc145_labs_completed');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [examBestScores, setExamBestScores] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem('csc145_exam_best_scores') ?? localStorage.getItem('csc145_past_exam_best');
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const [selectedExamId, setSelectedExamId] = useState<ExamPickerId>('exam-1');
  const [focusedQuestionNumber, setFocusedQuestionNumber] = useState<number | null>(null);
  const [focusedComparisonId, setFocusedComparisonId] = useState<string | null>(null);

  // Floating Book/PDF Modal state
  const [bookModalOpen, setBookModalOpen] = useState(false);
  const [pdfDocKey, setPdfDocKey] = useState<PdfDocumentKey>('book');
  const [pdfPage, setPdfPage] = useState<number>(22);
  const [pdfTitleHint, setPdfTitleHint] = useState<string | undefined>(undefined);
  const [bookScope, setBookScope] = useState<'chapter' | 'all'>('chapter');
  const [bookCachedOffline, setBookCachedOffline] = useState<boolean>(false);
  const [preloadingBook, setPreloadingBook] = useState<boolean>(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [highlightAnchorId, setHighlightAnchorId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('csc145_theme', darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    isBookCachedOffline().then(setBookCachedOffline);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const triggerHighlightScroll = (anchorId?: string) => {
    if (!anchorId) return;
    setHighlightAnchorId(anchorId);
    window.setTimeout(() => {
      const el = document.getElementById(anchorId);
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 90);
    window.setTimeout(() => {
      setHighlightAnchorId((curr) => (curr === anchorId ? null : curr));
    }, 2600);
  };

  const handleToggleReviewed = (sectionId: string) => {
    setReviewedIds((prev) => {
      const next = prev.includes(sectionId) ? prev.filter((id) => id !== sectionId) : [...prev, sectionId];
      try {
        localStorage.setItem('csc145_reviewed_sections', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleToggleLabComplete = (labId: string) => {
    setCompletedLabIds((prev) => {
      const next = prev.includes(labId) ? prev.filter((id) => id !== labId) : [...prev, labId];
      try {
        localStorage.setItem('csc145_labs_completed', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleMarkLabComplete = (labId: string) => {
    setCompletedLabIds((prev) => {
      if (prev.includes(labId)) return prev;
      const next = [...prev, labId];
      try {
        localStorage.setItem('csc145_labs_completed', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  const handleRecordBestScore = (examId: ExamPickerId, score: number) => {
    setExamBestScores((prev) => {
      const updated = { ...prev, [examId]: Math.max(prev[examId] ?? 0, score) };
      try {
        localStorage.setItem('csc145_exam_best_scores', JSON.stringify(updated));
      } catch {
        // ignore storage errors
      }
      return updated;
    });
  };

  const handlePreloadBook = async () => {
    if (preloadingBook || bookCachedOffline) return;
    setPreloadingBook(true);
    try {
      await getCachedPdfDocument('book');
      setBookCachedOffline(true);
    } finally {
      setPreloadingBook(false);
    }
  };

  const handleOpenBookModal = (
    docKey: PdfDocumentKey,
    pageNumber: number,
    titleHint?: string,
    scope: 'chapter' | 'all' = 'chapter'
  ) => {
    setPdfDocKey(docKey);
    setPdfPage(pageNumber);
    setPdfTitleHint(titleHint);
    setBookScope(scope);
    setBookModalOpen(true);
  };

  const handleOpenComparison = (comparisonId: string) => {
    setFocusedComparisonId(comparisonId);
    setActiveTab('lesson');
    setLessonSubMode('comparisons');
    triggerHighlightScroll(`cmp-${comparisonId}`);
  };

  const handleSearchNavigate = (item: SearchResultItem) => {
    setActiveTab(item.targetTab);
    if (item.targetTab === 'lesson') {
      if (item.comparisonId) {
        setLessonSubMode('comparisons');
        setFocusedComparisonId(item.comparisonId);
      } else {
        setLessonSubMode('lessons');
        if (item.sectionId) setActiveSectionId(item.sectionId);
      }
    }
    if (item.targetTab === 'exams') {
      if (item.examId) {
        setSelectedExamId(item.examId);
        setFocusedQuestionNumber(item.questionNumber ?? null);
      } else {
        setSelectedExamId('created-exam');
        setFocusedQuestionNumber(null);
      }
    }
    triggerHighlightScroll(item.anchorId);
  };

  const navItems: { id: AppTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-3.5 h-3.5" /> },
    { id: 'lesson', label: 'Lesson', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { id: 'laboratory', label: 'Laboratory', icon: <FlaskConical className="w-3.5 h-3.5" /> },
    { id: 'quick-sheet', label: 'Quick Sheet', icon: <BookMarked className="w-3.5 h-3.5" /> },
    { id: 'exams', label: 'Exams', icon: <FileCheck2 className="w-3.5 h-3.5" /> }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 dark:bg-[#0f0f10] text-neutral-900 dark:text-neutral-100">
      {/* Top Navigation Header — Title: CSC 145, Main Nav: Overview | Lesson | Laboratory | Exams */}
      <header className="sticky top-0 z-30 border-b border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-[#16171a]/95 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className="flex items-center gap-2 text-left min-w-0 shrink-0"
          >
            <span className="w-7 h-7 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-display font-bold text-sm flex items-center justify-center shrink-0">
              C
            </span>
            <span className="font-display font-bold text-sm sm:text-base text-neutral-900 dark:text-neutral-50 truncate">
              CSC 145
            </span>
          </button>

          {/* Desktop 4-Item Main Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id === 'lesson') setLessonSubMode('lessons');
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                      : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#242528]'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Theme Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#242528] text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-[#2f3034]"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile 4-Item Horizontal Tab Strip */}
        <div className="md:hidden border-t border-neutral-100 dark:border-neutral-800 bg-white dark:bg-[#16171a]">
          <div className="max-w-7xl mx-auto px-3 py-1.5 flex items-center justify-between gap-1 overflow-x-auto">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id === 'lesson') setLessonSubMode('lessons');
                  }}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                      : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#242528]'
                  }`}
                >
                  {item.icon}
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Container (extra bottom padding so centered locked search never occludes content) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-5 sm:py-7 pb-24">
        {activeTab === 'overview' && (
          <OverviewView
            reviewedIds={reviewedIds}
            labCompletedIds={completedLabIds}
            examBestScores={examBestScores}
            bookCachedOffline={bookCachedOffline}
            preloadingBook={preloadingBook}
            onPreloadBook={handlePreloadBook}
            onOpenEntireBook={() => handleOpenBookModal('book', 22, 'Sebesta 10th Ed. · Full Textbook', 'all')}
            onNavigateTab={(tab, secId) => {
              setActiveTab(tab);
              if (tab === 'lesson') {
                setLessonSubMode('lessons');
                if (secId) setActiveSectionId(secId);
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenComparisons={() => {
              setActiveTab('lesson');
              setLessonSubMode('comparisons');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'lesson' && (
          <LessonView
            subMode={lessonSubMode}
            onChangeSubMode={setLessonSubMode}
            activeSectionId={activeSectionId}
            onSelectSection={(id) => {
              setActiveSectionId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            reviewedIds={reviewedIds}
            onToggleReviewed={handleToggleReviewed}
            onOpenBookPdf={(page, hint) => handleOpenBookModal('book', page, hint, 'chapter')}
            bookCachedOffline={bookCachedOffline}
            focusedComparisonId={focusedComparisonId}
            onOpenComparison={handleOpenComparison}
            highlightAnchorId={highlightAnchorId}
          />
        )}

        {activeTab === 'laboratory' && (
          <LaboratoryView
            completedLabIds={completedLabIds}
            onToggleLabComplete={handleToggleLabComplete}
            onMarkLabComplete={handleMarkLabComplete}
            highlightAnchorId={highlightAnchorId}
          />
        )}

        {activeTab === 'quick-sheet' && <QuickSheetView />}

        {activeTab === 'exams' && (
          <ExamsView
            selectedExamId={selectedExamId}
            onSelectExamId={setSelectedExamId}
            bestScores={examBestScores}
            onRecordBestScore={handleRecordBestScore}
            focusedQuestionNumber={focusedQuestionNumber}
            highlightAnchorId={highlightAnchorId}
          />
        )}
      </main>

      <footer className="border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#16171a] pt-5 pb-20 px-4 text-center text-xs text-neutral-500 dark:text-neutral-400">
        CSC 145 · Programming Languages · Sebesta Chapters 1–3 · Official Past Exams (1-to-1) Separate From Created Mock Exam
      </footer>

      {/* Bottom-Centered Locked Search Bar */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-1.5rem)] max-w-md pointer-events-none">
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="pointer-events-auto w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white/95 dark:bg-[#202124]/95 backdrop-blur-md shadow-xl hover:bg-neutral-50 dark:hover:bg-[#28292c] text-xs text-neutral-700 dark:text-neutral-200 transition-colors"
        >
          <span className="inline-flex items-center gap-2.5 min-w-0">
            <Search className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span className="truncate font-medium">Search CSC 145 lessons, exams, formulas…</span>
          </span>
          <kbd className="shrink-0 px-1.5 py-0.5 text-[10px] rounded border border-neutral-300 dark:border-neutral-600 bg-neutral-100 dark:bg-[#141517] font-mono text-neutral-600 dark:text-neutral-300">
            Ctrl+K
          </kbd>
        </button>
      </div>

      {/* Floating Textbook PDF Modal */}
      <BookModal
        open={bookModalOpen}
        docKey={pdfDocKey}
        page={pdfPage}
        initialScope={bookScope}
        titleHint={pdfTitleHint}
        onClose={() => setBookModalOpen(false)}
        onChangeDoc={(doc, initialPage) => {
          setPdfDocKey(doc);
          setPdfPage(initialPage);
          setPdfTitleHint(undefined);
        }}
        onChangePage={setPdfPage}
        onBookCached={() => setBookCachedOffline(true)}
      />

      <GlobalSearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleSearchNavigate}
      />
    </div>
  );
}
