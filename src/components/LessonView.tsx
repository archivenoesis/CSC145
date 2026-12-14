import React, { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Columns3,
  ExternalLink,
  PanelLeftClose,
  PanelLeftOpen
} from 'lucide-react';
import { ALL_SECTIONS, TEXTBOOK_CHAPTERS } from '../data/textbook';
import { COMPARISON_TABLES } from '../data/comparisons';
import { ConceptDiagram } from './diagrams/ConceptDiagram';
import { InteractiveSimulation } from './simulations/InteractiveSimulation';
import { WorkedWalkthroughCard } from './WorkedWalkthroughCard';
import { ComparisonsView } from './ComparisonsView';

interface LessonViewProps {
  subMode: 'lessons' | 'comparisons';
  onChangeSubMode: (mode: 'lessons' | 'comparisons') => void;
  activeSectionId: string;
  onSelectSection: (sectionId: string) => void;
  reviewedIds: string[];
  onToggleReviewed: (sectionId: string) => void;
  onOpenBookPdf: (pdfPage: number, titleHint?: string) => void;
  bookCachedOffline: boolean;
  focusedComparisonId: string | null;
  onOpenComparison: (comparisonId: string) => void;
  highlightAnchorId: string | null;
}

export const LessonView: React.FC<LessonViewProps> = ({
  subMode,
  onChangeSubMode,
  activeSectionId,
  onSelectSection,
  reviewedIds,
  onToggleReviewed,
  onOpenBookPdf,
  bookCachedOffline,
  focusedComparisonId,
  onOpenComparison,
  highlightAnchorId
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentIdx = useMemo(() => {
    const idx = ALL_SECTIONS.findIndex((s) => s.id === activeSectionId);
    return idx >= 0 ? idx : 0;
  }, [activeSectionId]);

  const section = ALL_SECTIONS[currentIdx];
  const chapter = TEXTBOOK_CHAPTERS.find((c) => c.number === section.chapter) ?? TEXTBOOK_CHAPTERS[0];
  const isReviewed = reviewedIds.includes(section.id);

  const prevSection = currentIdx > 0 ? ALL_SECTIONS[currentIdx - 1] : null;
  const nextSection = currentIdx < ALL_SECTIONS.length - 1 ? ALL_SECTIONS[currentIdx + 1] : null;

  const reviewedCount = reviewedIds.filter((id) => ALL_SECTIONS.some((s) => s.id === id)).length;
  const progressPct = Math.round((reviewedCount / ALL_SECTIONS.length) * 100);

  const relatedComparisons = COMPARISON_TABLES.filter((t) => section.relatedComparisonIds.includes(t.id));

  const kindLabel = (kind: string) => {
    switch (kind) {
      case 'intuition':
        return { text: 'First-Principles Intuition', cls: 'text-neutral-700 dark:text-neutral-300' };
      case 'derivation':
        return { text: 'Formal Mechanics & Derivation', cls: 'text-emerald-700 dark:text-emerald-400' };
      case 'exam-trap':
        return { text: 'Common Exam Trap & Watch-Out', cls: 'text-amber-700 dark:text-amber-400' };
      case 'edge-cases':
        return { text: 'Edge Cases & Caveats', cls: 'text-violet-700 dark:text-violet-400' };
      default:
        return { text: 'Core Rules & Mechanics', cls: 'text-neutral-500 dark:text-neutral-400' };
    }
  };

  return (
    <div className="space-y-5">
      {/* Lesson Top Bar: Sub-Mode Switcher + Chapters 1-3 Quick Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-neutral-200 dark:border-neutral-800">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChangeSubMode('lessons')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              subMode === 'lessons'
                ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                : 'bg-white dark:bg-[#1a1a1c] border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#242528]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" /> Lessons ({ALL_SECTIONS.length})
          </button>
          <button
            type="button"
            onClick={() => onChangeSubMode('comparisons')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              subMode === 'comparisons'
                ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                : 'bg-white dark:bg-[#1a1a1c] border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#242528]'
            }`}
          >
            <Columns3 className="w-3.5 h-3.5" /> All Comparisons ({COMPARISON_TABLES.length})
          </button>
        </div>

        {subMode === 'lessons' && (
          <div className="flex flex-wrap items-center gap-1.5">
            {TEXTBOOK_CHAPTERS.map((ch) => {
              const isActiveCh = currentSectionChapterMatch(section.chapter, ch.number);
              return (
                <button
                  key={ch.number}
                  type="button"
                  onClick={() => onSelectSection(ch.sections[0].id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    isActiveCh
                      ? 'bg-emerald-700 dark:bg-emerald-600 text-white'
                      : 'bg-white dark:bg-[#1a1a1c] border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#242528]'
                  }`}
                >
                  Ch. {ch.number}: {ch.title}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {subMode === 'comparisons' ? (
        <ComparisonsView
          focusedComparisonId={focusedComparisonId}
          highlightAnchorId={highlightAnchorId}
          onJumpToSection={(secId) => {
            onSelectSection(secId);
            onChangeSubMode('lessons');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      ) : (
        <div className="flex flex-col lg:flex-row gap-6 items-start">
          {/* Mobile Custom Smooth Dropdown (Replaces native <select>) */}
          <div className="w-full lg:hidden relative">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] text-left shadow-xs"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400">
                  Chapter {section.chapter} · {reviewedCount}/{ALL_SECTIONS.length} Reviewed ({progressPct}%)
                </div>
                <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                  {section.number} {section.title}
                </div>
              </div>
              <ChevronDown
                className={`w-4 h-4 text-neutral-500 shrink-0 transition-transform ${mobileMenuOpen ? 'rotate-180' : ''}`}
              />
            </button>

            {mobileMenuOpen && (
              <div className="mt-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] shadow-lg p-2 max-h-[60vh] overflow-y-auto space-y-3">
                {TEXTBOOK_CHAPTERS.map((ch) => (
                  <div key={ch.number}>
                    <div className="px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Chapter {ch.number}: {ch.title}
                    </div>
                    <div className="space-y-0.5 mt-1">
                      {ch.sections.map((sec) => {
                        const active = sec.id === section.id;
                        const done = reviewedIds.includes(sec.id);
                        return (
                          <button
                            key={sec.id}
                            type="button"
                            onClick={() => {
                              onSelectSection(sec.id);
                              setMobileMenuOpen(false);
                            }}
                            className={`w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center justify-between gap-2 ${
                              active
                                ? 'bg-neutral-100 dark:bg-[#28292c] text-neutral-900 dark:text-neutral-100 font-semibold'
                                : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-[#222326]'
                            }`}
                          >
                            <span className="truncate">
                              {sec.number} {sec.title}
                            </span>
                            {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Desktop Collapsible Syllabus Sidebar */}
          {sidebarOpen && (
            <aside className="hidden lg:block w-80 shrink-0 sticky top-20 max-h-[calc(100vh-7rem)] overflow-y-auto rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-neutral-100 dark:border-neutral-800">
                <div>
                  <div className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">Lessons · Chapters 1–3</div>
                  <div className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums mt-0.5">
                    {reviewedCount} of {ALL_SECTIONS.length} reviewed · {progressPct}%
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  title="Collapse lesson menu"
                  aria-label="Collapse lesson menu"
                  className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#28292c]"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>
              </div>

              <div className="w-full h-1.5 rounded-full bg-neutral-100 dark:bg-[#28292c] mt-3 mb-4 overflow-hidden">
                <div className="h-full bg-emerald-600 dark:bg-emerald-500 transition-all" style={{ width: `${progressPct}%` }} />
              </div>

              <div className="space-y-4">
                {TEXTBOOK_CHAPTERS.map((ch) => (
                  <div key={ch.number}>
                    <div className="flex items-center justify-between text-xs font-semibold text-neutral-900 dark:text-neutral-100 mb-1.5">
                      <span>
                        Ch. {ch.number}: {ch.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => onOpenBookPdf(ch.pdfPageStart, `Chapter ${ch.number}: ${ch.title}`)}
                        className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                      >
                        Book p.{ch.bookPageStart}
                      </button>
                    </div>
                    <div className="space-y-0.5">
                      {ch.sections.map((sec) => {
                        const active = sec.id === section.id;
                        const done = reviewedIds.includes(sec.id);
                        return (
                          <button
                            key={sec.id}
                            type="button"
                            onClick={() => onSelectSection(sec.id)}
                            className={`w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-start justify-between gap-2 transition-colors ${
                              active
                                ? 'bg-neutral-100 dark:bg-[#28292c] text-neutral-950 dark:text-neutral-50 font-semibold'
                                : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-[#222326] hover:text-neutral-900 dark:hover:text-neutral-200'
                            }`}
                          >
                            <span className="leading-snug">
                              <span className="font-mono text-[11px] mr-1.5">{sec.number}</span>
                              {sec.title}
                            </span>
                            {done && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          )}

          {/* Main Sub-Lesson Reader */}
          <article className="flex-1 min-w-0 w-full">
            {/* Sub-lesson Header Banner */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-7 mb-6">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2">
                  {!sidebarOpen && (
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(true)}
                      className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-[#242528] whitespace-nowrap"
                    >
                      <PanelLeftOpen className="w-3.5 h-3.5" /> Lessons Menu
                    </button>
                  )}
                  <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 tabular-nums">
                    Chapter {chapter.number}: {chapter.title} · Lesson {section.number} · Book p. {section.bookPage}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onOpenBookPdf(section.pdfPage, `Lesson ${section.number}: ${section.title}`)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-xs font-semibold text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-[#2f3034] whitespace-nowrap"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    View Page in Book (p. {section.bookPage})
                    {bookCachedOffline && (
                      <span className="text-[10px] font-medium text-emerald-700 dark:text-emerald-400">· Offline</span>
                    )}
                    <ExternalLink className="w-3 h-3 opacity-60" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleReviewed(section.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                      isReviewed
                        ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                        : 'border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#242528] text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-[#2f3034]'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {isReviewed ? 'Reviewed' : 'Mark Reviewed'}
                  </button>
                </div>
              </div>

              <h1
                id={section.id}
                className={`font-display text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-50 leading-tight ${
                  highlightAnchorId === section.id ? 'search-highlight-flash' : ''
                }`}
              >
                {section.number} {section.title}
              </h1>
              <p className="mt-3 text-sm sm:text-base text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-3xl">
                {section.summary}
              </p>
            </div>

            {/* Lesson Content Blocks */}
            <div className="space-y-5">
              {section.blocks.map((blk) => {
                const label = kindLabel(blk.kind);
                const isHighlighted = highlightAnchorId === blk.id;
                const trapStyle =
                  blk.kind === 'exam-trap'
                    ? 'border-amber-300 dark:border-amber-800/80 bg-amber-50/50 dark:bg-amber-950/20'
                    : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c]';

                return (
                  <section
                    key={blk.id}
                    id={blk.id}
                    className={`rounded-2xl border p-5 sm:p-6 ${trapStyle} ${
                      isHighlighted ? 'search-highlight-flash ring-2 ring-emerald-500' : ''
                    }`}
                  >
                    <div className={`text-xs font-semibold uppercase tracking-wider ${label.cls}`}>{label.text}</div>
                    <h2 className="font-display text-lg sm:text-xl font-semibold text-neutral-900 dark:text-neutral-100 mt-1 mb-3">
                      {blk.heading}
                    </h2>
                    <div className="space-y-3 text-sm sm:text-[15px] text-neutral-700 dark:text-neutral-300 leading-relaxed max-w-3xl">
                      {blk.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>

                    {blk.codeBlock && (
                      <div className="mt-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#111214] text-neutral-100 overflow-hidden">
                        {blk.codeBlock.caption && (
                          <div className="px-3.5 py-2 border-b border-neutral-800 bg-[#18191c] text-[11px] font-medium text-neutral-300">
                            {blk.codeBlock.caption}
                          </div>
                        )}
                        <pre className="p-3.5 text-xs font-mono overflow-x-auto leading-relaxed">
                          <code>{blk.codeBlock.code}</code>
                        </pre>
                      </div>
                    )}

                    {blk.formulas && blk.formulas.length > 0 && (
                      <div className="mt-4 space-y-3">
                        {blk.formulas.map((fm) => (
                          <div
                            key={fm.label}
                            className="rounded-xl border border-emerald-200 dark:border-emerald-900/70 bg-emerald-50/50 dark:bg-emerald-950/20 p-4"
                          >
                            <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300 mb-2">{fm.label}</div>
                            <pre className="p-3 rounded-lg bg-white dark:bg-[#111214] border border-emerald-100 dark:border-emerald-900/60 text-xs sm:text-sm font-mono text-neutral-900 dark:text-neutral-100 overflow-x-auto">
                              {fm.expression}
                            </pre>
                            <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                              {fm.variables.map((v) => (
                                <div key={v.symbol} className="flex items-start gap-2">
                                  <code className="px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-200 font-semibold shrink-0">
                                    {v.symbol}
                                  </code>
                                  <span className="text-neutral-700 dark:text-neutral-300 leading-snug">{v.meaning}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {blk.definitions && blk.definitions.length > 0 && (
                      <dl className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                        {blk.definitions.map((def) => (
                          <div
                            key={def.term}
                            className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#121315] p-3.5"
                          >
                            <dt className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{def.term}</dt>
                            <dd className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">{def.meaning}</dd>
                          </div>
                        ))}
                      </dl>
                    )}
                  </section>
                );
              })}
            </div>

            {/* Inline Vector Visuals */}
            {section.diagramId && <ConceptDiagram diagramId={section.diagramId} caption={section.diagramCaption} />}
            {section.secondaryDiagramId && (
              <ConceptDiagram diagramId={section.secondaryDiagramId} caption={section.secondaryDiagramCaption} />
            )}

            {/* Interactive Play/Pause/Step Simulation */}
            {section.simulationId && <InteractiveSimulation simulationId={section.simulationId} />}

            {/* Progressive Worked Walkthroughs */}
            {section.walkthroughs.length > 0 && (
              <div className="mt-6">
                {section.walkthroughs.map((wt) => (
                  <WorkedWalkthroughCard key={wt.id} walkthrough={wt} highlighted={highlightAnchorId === wt.id} />
                ))}
              </div>
            )}

            {/* Matching Comparisons Cross-Links */}
            {relatedComparisons.length > 0 && (
              <div className="mt-6 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  <Columns3 className="w-4 h-4 text-amber-600 dark:text-amber-400" /> Related Side-by-Side Comparisons
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {relatedComparisons.map((cmp) => (
                    <button
                      key={cmp.id}
                      type="button"
                      onClick={() => onOpenComparison(cmp.id)}
                      className="px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] hover:bg-neutral-100 dark:hover:bg-[#2f3034] text-xs font-medium text-neutral-800 dark:text-neutral-200 whitespace-nowrap transition-colors"
                    >
                      {cmp.title} →
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Footer Section Stepper */}
            <div className="mt-8 pt-6 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between gap-3">
              {prevSection ? (
                <button
                  type="button"
                  onClick={() => onSelectSection(prevSection.id)}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-[#242528] min-w-0"
                >
                  <ChevronLeft className="w-4 h-4 shrink-0" />
                  <span className="truncate">
                    {prevSection.number} {prevSection.title}
                  </span>
                </button>
              ) : (
                <div />
              )}

              {nextSection ? (
                <button
                  type="button"
                  onClick={() => onSelectSection(nextSection.id)}
                  className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-neutral-900 dark:bg-neutral-100 hover:opacity-90 text-xs font-semibold text-white dark:text-neutral-950 min-w-0"
                >
                  <span className="truncate">
                    {nextSection.number} {nextSection.title}
                  </span>
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              ) : (
                <div />
              )}
            </div>
          </article>
        </div>
      )}
    </div>
  );
};

function currentSectionChapterMatch(secChapter: number, chNumber: number): boolean {
  return secChapter === chNumber;
}
