import React, { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Lightbulb, Sparkles, X } from 'lucide-react';
import { COMPARISON_TABLES } from '../data/comparisons';
import type { ChapterNumber, ComparisonCell, ComparisonTable } from '../types';

interface ComparisonsViewProps {
  focusedComparisonId?: string | null;
  highlightAnchorId?: string | null;
  onJumpToSection: (sectionId: string) => void;
}

interface ModalSelection {
  table: ComparisonTable;
  flatCells: { rowCriterion: string; colTitle: string; cell: ComparisonCell }[];
  index: number;
}

export const ComparisonsView: React.FC<ComparisonsViewProps> = ({
  focusedComparisonId,
  highlightAnchorId,
  onJumpToSection
}) => {
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterNumber>('all');
  const [modalSelection, setModalSelection] = useState<ModalSelection | null>(null);

  const tables = useMemo(() => {
    if (chapterFilter === 'all') return COMPARISON_TABLES;
    return COMPARISON_TABLES.filter((t) => t.chapterRefs.includes(chapterFilter));
  }, [chapterFilter]);

  const openCellModal = (table: ComparisonTable, cellId: string) => {
    const flatCells: ModalSelection['flatCells'] = [];
    for (const row of table.rows) {
      row.cells.forEach((cell, colIdx) => {
        flatCells.push({
          rowCriterion: row.criterion,
          colTitle: table.columns[colIdx] ?? '',
          cell
        });
      });
    }
    const idx = Math.max(0, flatCells.findIndex((f) => f.cell.id === cellId));
    setModalSelection({ table, flatCells, index: idx });
  };

  const currentModalItem = modalSelection ? modalSelection.flatCells[modalSelection.index] : null;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              All High-Yield Comparisons · Chapters 1–3
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
              Literal Side-by-Side Comparisons
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-2 max-w-3xl">
              Every classic "X vs. Y" distinction tested in CSC 145—showing exact core differences, exam traps, and an{' '}
              <strong className="font-semibold text-neutral-800 dark:text-neutral-100">Example</strong> button inside every single cell for instant relatable analogies.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(['all', 1, 2, 3] as const).map((f) => (
              <button
                key={String(f)}
                type="button"
                onClick={() => setChapterFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  chapterFilter === f
                    ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                    : 'bg-neutral-100 dark:bg-[#242528] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-[#2f3034]'
                }`}
              >
                {f === 'all' ? `All (${COMPARISON_TABLES.length})` : `Chapter ${f}`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tables */}
      <div className="space-y-6">
        {tables.map((table) => {
          const isFocused = focusedComparisonId === table.id || highlightAnchorId === `cmp-${table.id}`;
          return (
            <section
              key={table.id}
              id={`cmp-${table.id}`}
              className={`rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] overflow-hidden ${
                isFocused ? 'search-highlight-flash ring-2 ring-emerald-500' : ''
              }`}
            >
              <div className="p-5 border-b border-neutral-100 dark:border-neutral-800">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="font-display text-lg sm:text-xl font-semibold text-neutral-900 dark:text-neutral-100">
                    {table.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                      Ch. {table.chapterRefs.join(', ')}
                    </span>
                    {table.sectionRefIds[0] && (
                      <button
                        type="button"
                        onClick={() => onJumpToSection(table.sectionRefIds[0])}
                        className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                      >
                        Read Full Lesson →
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs leading-relaxed">
                  <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#121315] p-3">
                    <span className="block font-semibold text-neutral-900 dark:text-neutral-100 mb-0.5">
                      Literal Core Difference
                    </span>
                    <span className="text-neutral-700 dark:text-neutral-300">{table.literalDifference}</span>
                  </div>
                  <div className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/60 dark:bg-amber-950/20 p-3">
                    <span className="block font-semibold text-amber-800 dark:text-amber-300 mb-0.5">
                      Exam Watch-Out
                    </span>
                    <span className="text-neutral-700 dark:text-neutral-300">{table.examWatchOut}</span>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-neutral-50 dark:bg-[#141517] border-b border-neutral-200 dark:border-neutral-800">
                      <th className="py-3 px-4 text-xs font-semibold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider w-40">
                        Dimension
                      </th>
                      {table.columns.map((col) => (
                        <th key={col} className="py-3 px-4 text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                    {table.rows.map((row) => (
                      <tr key={row.criterion} className="align-top">
                        <th className="py-3.5 px-4 text-xs font-semibold text-neutral-700 dark:text-neutral-300 bg-neutral-50/40 dark:bg-[#16171a]">
                          {row.criterion}
                        </th>
                        {row.cells.map((cell) => (
                          <td key={cell.id} className="py-3.5 px-4 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300">
                            <p className="leading-relaxed mb-2.5">{cell.text}</p>
                            <button
                              type="button"
                              onClick={() => openCellModal(table, cell.id)}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-[11px] font-semibold text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2f3034] whitespace-nowrap transition-colors"
                            >
                              <Lightbulb className="w-3 h-3 text-amber-500" /> Example
                            </button>
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>

      {/* Per-Cell Relatable Example Modal (Bottom-sheet on mobile, centered on desktop) */}
      {modalSelection && currentModalItem && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/70 backdrop-blur-xs sm:p-4"
          onClick={() => setModalSelection(null)}
        >
          <div
            className="w-full sm:max-w-lg rounded-t-2xl sm:rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-neutral-100 dark:border-neutral-800 flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {modalSelection.table.title}
                </div>
                <div className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                  {currentModalItem.rowCriterion} · {currentModalItem.colTitle}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setModalSelection(null)}
                aria-label="Close analogy modal"
                className="p-1.5 rounded-lg text-neutral-400 hover:bg-neutral-100 dark:hover:bg-[#28292c]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="rounded-xl border border-amber-200 dark:border-amber-900/70 bg-amber-50/70 dark:bg-amber-950/25 p-4">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" /> Everyday Analogy: {currentModalItem.cell.analogyTitle}
                </div>
                <p className="text-sm text-neutral-800 dark:text-neutral-200 mt-2 leading-relaxed">
                  {currentModalItem.cell.analogyBody}
                </p>
              </div>

              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#121315] p-3.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Technical Concept
                </div>
                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 mt-1">{currentModalItem.cell.text}</p>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-2">
                  Exam Takeaway: {currentModalItem.cell.takeaway}
                </p>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-[#141517] flex items-center justify-between gap-2">
              <button
                type="button"
                disabled={modalSelection.index === 0}
                onClick={() =>
                  setModalSelection((m) => (m ? { ...m, index: Math.max(0, m.index - 1) } : null))
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#242528] text-xs font-medium text-neutral-700 dark:text-neutral-200 disabled:opacity-40 whitespace-nowrap"
              >
                <ChevronLeft className="w-4 h-4" /> Prev Cell
              </button>
              <span className="text-xs text-neutral-500 dark:text-neutral-400 tabular-nums">
                Cell {modalSelection.index + 1} / {modalSelection.flatCells.length}
              </span>
              <button
                type="button"
                disabled={modalSelection.index >= modalSelection.flatCells.length - 1}
                onClick={() =>
                  setModalSelection((m) =>
                    m ? { ...m, index: Math.min(m.flatCells.length - 1, m.index + 1) } : null
                  )
                }
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold disabled:opacity-40 whitespace-nowrap"
              >
                Next Cell <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
