import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  CheckCircle2,
  DownloadCloud,
  FileCheck2,
  FlaskConical,
  HardDriveDownload
} from 'lucide-react';
import { ALL_SECTIONS, TEXTBOOK_CHAPTERS } from '../data/textbook';
import type { AppTab } from '../types';

interface OverviewViewProps {
  reviewedIds: string[];
  labCompletedIds: string[];
  examBestScores: Record<string, number>;
  bookCachedOffline: boolean;
  preloadingBook: boolean;
  onPreloadBook: () => void;
  onOpenEntireBook: () => void;
  onNavigateTab: (tab: AppTab, sectionId?: string) => void;
  onOpenComparisons: () => void;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  reviewedIds,
  labCompletedIds,
  examBestScores,
  bookCachedOffline,
  preloadingBook,
  onPreloadBook,
  onOpenEntireBook,
  onNavigateTab,
  onOpenComparisons
}) => {
  const totalLessons = ALL_SECTIONS.length;
  const completedLessons = reviewedIds.filter((id) => ALL_SECTIONS.some((s) => s.id === id)).length;
  const lessonPct = Math.round((completedLessons / totalLessons) * 100);

  const totalLabs = 6;
  const completedLabs = labCompletedIds.length;
  const labPct = Math.round((completedLabs / totalLabs) * 100);

  const exam1Best = examBestScores['exam-1'];
  const exam2Best = examBestScores['exam-2'];
  const exam3Best = examBestScores['exam-3'];
  const createdBest = examBestScores['created-exam'];

  return (
    <div className="space-y-6">
      {/* Hero + View Entire Book */}
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-7">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              CSC 145 · Programming Languages · Chapters 1–3
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
              Course Overview &amp; Study Statistics
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-2 leading-relaxed">
              Track your lesson mastery across Sebesta Chapters 1–3, launch interactive grammar and semantics lab exercises, practice on verbatim 1-to-1 past exams, or read the full textbook in the floating offline book viewer.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onOpenEntireBook}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs sm:text-sm font-semibold hover:opacity-90 whitespace-nowrap transition-opacity"
            >
              <BookOpen className="w-4 h-4" /> View Entire Book
            </button>
            <button
              type="button"
              onClick={onPreloadBook}
              disabled={bookCachedOffline || preloadingBook}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-xs font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2d2e32] disabled:opacity-75 whitespace-nowrap"
            >
              {bookCachedOffline ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" /> Book Cached Offline
                </>
              ) : preloadingBook ? (
                <>
                  <DownloadCloud className="w-4 h-4 animate-pulse" /> Caching Book…
                </>
              ) : (
                <>
                  <HardDriveDownload className="w-4 h-4" /> Cache Book for Offline
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Primary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5">
          <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Lessons Reviewed</div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 tabular-nums">
              {completedLessons} / {totalLessons}
            </span>
            <span className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {lessonPct}%
            </span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-neutral-100 dark:bg-[#28292c] mt-3 overflow-hidden">
            <div
              className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all"
              style={{ width: `${lessonPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5">
          <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Laboratory Exercises</div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 tabular-nums">
              {completedLabs} / {totalLabs}
            </span>
            <span className="text-xs font-semibold text-amber-700 dark:text-amber-400 tabular-nums">{labPct}%</span>
          </div>
          <div className="w-full h-1.5 rounded-full bg-neutral-100 dark:bg-[#28292c] mt-3 overflow-hidden">
            <div
              className="h-full bg-amber-600 dark:bg-amber-500 transition-all"
              style={{ width: `${labPct}%` }}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5">
          <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Past Exams Best</div>
          <div className="mt-2 space-y-1 text-xs text-neutral-700 dark:text-neutral-300 tabular-nums">
            <div className="flex justify-between">
              <span>Oct 20, 2026 (100 Qs):</span>
              <span className="font-bold text-neutral-900 dark:text-neutral-50">
                {exam1Best !== undefined ? `${exam1Best}/100` : 'Not taken'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Nov 26, 2026 (75 Qs):</span>
              <span className="font-bold text-neutral-900 dark:text-neutral-50">
                {exam2Best !== undefined ? `${exam2Best}/75` : 'Not taken'}
              </span>
            </div>
            <div className="flex justify-between">
              <span>Dec 18, 2025 (50 Qs):</span>
              <span className="font-bold text-neutral-900 dark:text-neutral-50">
                {exam3Best !== undefined ? `${exam3Best}/50` : 'Not taken'}
              </span>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5">
          <div className="text-xs font-medium text-neutral-500 dark:text-neutral-400">Created Mock Exam</div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-2xl font-bold text-neutral-900 dark:text-neutral-50 tabular-nums">
              {createdBest !== undefined ? `${createdBest} / 25` : '— / 25'}
            </span>
            <span className="text-xs text-neutral-500 dark:text-neutral-400">Balanced</span>
          </div>
          <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-2">
            25 balanced questions styled after past exams
          </p>
        </div>
      </div>

      {/* Chapter-by-Chapter Lesson Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {TEXTBOOK_CHAPTERS.map((ch) => {
          const chDone = ch.sections.filter((s) => reviewedIds.includes(s.id)).length;
          const chPct = Math.round((chDone / ch.sections.length) * 100);
          return (
            <div
              key={ch.number}
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                  <span>
                    Chapter {ch.number} · Book pp. {ch.bookPageStart}–{ch.bookPageEnd}
                  </span>
                  <span className="font-semibold text-neutral-900 dark:text-neutral-100">
                    {chDone}/{ch.sections.length} ({chPct}%)
                  </span>
                </div>
                <h2 className="font-display text-lg font-semibold text-neutral-900 dark:text-neutral-50 mt-1">
                  {ch.title}
                </h2>
                <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1.5 leading-relaxed">{ch.overview}</p>
              </div>

              <div className="space-y-2">
                <div className="w-full h-1.5 rounded-full bg-neutral-100 dark:bg-[#28292c] overflow-hidden">
                  <div
                    className="h-full bg-neutral-900 dark:bg-neutral-200 transition-all"
                    style={{ width: `${chPct}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateTab('lesson', ch.sections[0].id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-900 dark:text-neutral-100 hover:underline"
                >
                  Open Chapter {ch.number} Lessons <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Destinations */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <button
          type="button"
          onClick={onOpenComparisons}
          className="text-left rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] hover:bg-neutral-50 dark:hover:bg-[#222326] p-5 transition-colors"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
            Reference Matrix
          </div>
          <div className="text-base font-semibold text-neutral-900 dark:text-neutral-50 mt-1">
            All Comparisons (15)
          </div>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
            Every X vs. Y concept with per-cell everyday analogies inside Lessons.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('laboratory')}
          className="text-left rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] hover:bg-neutral-50 dark:hover:bg-[#222326] p-5 transition-colors"
        >
          <div className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            <FlaskConical className="w-3.5 h-3.5" /> Interactive Lab
          </div>
          <div className="text-base font-semibold text-neutral-900 dark:text-neutral-50 mt-1">
            6 Open-Ended Labs
          </div>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
            CFG Earley parser, BNF↔EBNF fuzzer, parse trees, attributes, stack VM &amp; wp.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('quick-sheet')}
          className="text-left rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] hover:bg-neutral-50 dark:hover:bg-[#222326] p-5 transition-colors"
        >
          <div className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-sky-400">
            <BookMarked className="w-3.5 h-3.5" /> Cheat Sheet
          </div>
          <div className="text-base font-semibold text-neutral-900 dark:text-neutral-50 mt-1">
            Ch. 1–3 Quick Sheet
          </div>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
            Every criteria, language era, grammar, and semantics rule in shortest terms.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigateTab('exams')}
          className="text-left rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] hover:bg-neutral-50 dark:hover:bg-[#222326] p-5 transition-colors"
        >
          <div className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300">
            <FileCheck2 className="w-3.5 h-3.5" /> Exam Center
          </div>
          <div className="text-base font-semibold text-neutral-900 dark:text-neutral-50 mt-1">
            3 Past Exams + Mock
          </div>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
            Switch between official Oct 2026 / Nov 2026 / Dec 2025 past exams and our balanced 25-Q mock exam.
          </p>
        </button>
      </div>
    </div>
  );
};
