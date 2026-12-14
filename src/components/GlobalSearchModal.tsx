import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Columns3, FileCheck2, FlaskConical, Search, X } from 'lucide-react';
import { SEARCH_INDEX } from '../data/searchIndex';
import type { SearchResultItem } from '../types';

interface GlobalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (item: SearchResultItem) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({ open, onClose, onNavigate }) => {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setSelectedIdx(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return SEARCH_INDEX.slice(0, 10);
    }
    const terms = q.split(/\s+/).filter(Boolean);
    const scored: { item: SearchResultItem; score: number }[] = [];
    for (const item of SEARCH_INDEX) {
      const titleLower = item.title.toLowerCase();
      const subLower = item.subtitle.toLowerCase();
      const snipLower = item.snippet.toLowerCase();
      const haystack = `${titleLower} ${subLower} ${snipLower}`;
      if (!terms.every((t) => haystack.includes(t))) continue;

      let score = 0;
      if (titleLower.includes(q)) score += 12;
      if (subLower.includes(q)) score += 6;
      for (const t of terms) {
        if (titleLower.includes(t)) score += 4;
        if (snipLower.includes(t)) score += 1;
      }
      scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 24).map((s) => s.item);
  }, [query]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIdx((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter' && results[selectedIdx]) {
      e.preventDefault();
      onNavigate(results[selectedIdx]);
      onClose();
    }
  };

  const getIcon = (kind: SearchResultItem['kind']) => {
    if (kind === 'comparison') return <Columns3 className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />;
    if (kind === 'past-exam') return <FileCheck2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />;
    if (kind === 'practice') return <FlaskConical className="w-4 h-4 text-violet-600 dark:text-violet-400 shrink-0" />;
    return <BookOpen className="w-4 h-4 text-neutral-700 dark:text-neutral-300 shrink-0" />;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 backdrop-blur-xs p-3 sm:p-6 pt-12 sm:pt-20"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div
        className="w-full max-w-2xl rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3 border-b border-neutral-200 dark:border-neutral-800">
          <Search className="w-4 h-4 text-neutral-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Chapters 1–3, definitions, formulas, analogies, Exam 2/3, or mock exam…"
            className="w-full bg-transparent text-sm text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1 rounded-lg text-neutral-400 hover:bg-neutral-100 dark:hover:bg-[#28292c]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto divide-y divide-neutral-100 dark:divide-neutral-800">
          {results.length === 0 ? (
            <div className="py-12 px-4 text-center text-sm text-neutral-500 dark:text-neutral-400">
              No matches found for "{query}". Try terms like "orthogonality", "EBNF", "Plankalkul", "loop invariant", or "Exam 2".
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onNavigate(item);
                  onClose();
                }}
                className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors ${
                  idx === selectedIdx
                    ? 'bg-neutral-100 dark:bg-[#28292c]'
                    : 'hover:bg-neutral-50 dark:hover:bg-[#222326]'
                }`}
              >
                <div className="mt-0.5">{getIcon(item.kind)}</div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 truncate">{item.title}</div>
                  <div className="text-xs text-emerald-700 dark:text-emerald-400 mt-0.5">{item.subtitle}</div>
                  <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 line-clamp-2">{item.snippet}</p>
                </div>
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-[#141517] flex items-center justify-between text-[11px] text-neutral-500 dark:text-neutral-400">
          <span>↑↓ Navigate · Enter to Jump · Esc to Close</span>
          <span className="tabular-nums">{results.length} results shown</span>
        </div>
      </div>
    </div>
  );
};
