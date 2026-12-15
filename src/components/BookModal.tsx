import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type * as pdfjsLib from 'pdfjs-dist';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  X,
  ZoomIn,
  ZoomOut
} from 'lucide-react';
import { getCachedPdfDocument, PDF_DOCS, type PdfDocumentKey } from '../utils/pdfCache';

interface BookModalProps {
  open: boolean;
  docKey: PdfDocumentKey;
  page: number;
  initialScope?: 'chapter' | 'all';
  titleHint?: string;
  onClose: () => void;
  onChangeDoc: (doc: PdfDocumentKey, initialPage: number) => void;
  onChangePage: (page: number) => void;
  onBookCached?: () => void;
}

const BOOK_CHAPTERS_INDEX = [
  { ch: 1, title: 'Ch. 1: Preliminaries', bookPage: 1, pdfPage: 22, pdfEnd: 55 },
  { ch: 2, title: 'Ch. 2: Evolution of Major Languages', bookPage: 35, pdfPage: 56, pdfEnd: 132 },
  { ch: 3, title: 'Ch. 3: Describing Syntax & Semantics', bookPage: 113, pdfPage: 134, pdfEnd: 187 },
  { ch: 4, title: 'Ch. 4: Lexical & Syntax Analysis', bookPage: 167, pdfPage: 188, pdfEnd: 223 },
  { ch: 5, title: 'Ch. 5: Names, Bindings, and Scopes', bookPage: 203, pdfPage: 224, pdfEnd: 263 },
  { ch: 6, title: 'Ch. 6: Data Types', bookPage: 243, pdfPage: 264, pdfEnd: 337 },
  { ch: 7, title: 'Ch. 7: Expressions & Assignment', bookPage: 317, pdfPage: 338, pdfEnd: 367 },
  { ch: 8, title: 'Ch. 8: Statement-Level Control', bookPage: 347, pdfPage: 368, pdfEnd: 407 },
  { ch: 9, title: 'Ch. 9: Subprograms', bookPage: 387, pdfPage: 408, pdfEnd: 461 },
  { ch: 10, title: 'Ch. 10: Implementing Subprograms', bookPage: 441, pdfPage: 462, pdfEnd: 493 },
  { ch: 11, title: 'Ch. 11: Abstract Data Types', bookPage: 473, pdfPage: 494, pdfEnd: 543 },
  { ch: 12, title: 'Ch. 12: Object-Oriented Programming', bookPage: 523, pdfPage: 544, pdfEnd: 595 },
  { ch: 13, title: 'Ch. 13: Concurrency', bookPage: 575, pdfPage: 596, pdfEnd: 649 },
  { ch: 14, title: 'Ch. 14: Exception & Event Handling', bookPage: 629, pdfPage: 650, pdfEnd: 691 },
  { ch: 15, title: 'Ch. 15: Functional Programming', bookPage: 671, pdfPage: 692, pdfEnd: 747 },
  { ch: 16, title: 'Ch. 16: Logic Programming', bookPage: 727, pdfPage: 748, pdfEnd: 816 }
];

function findChapterForPdfPage(pdfPage: number): number | 'all' {
  if (pdfPage < 22) return 'all';
  for (let i = BOOK_CHAPTERS_INDEX.length - 1; i >= 0; i--) {
    if (pdfPage >= BOOK_CHAPTERS_INDEX[i].pdfPage) {
      return BOOK_CHAPTERS_INDEX[i].ch;
    }
  }
  return 1;
}

interface PdfPageSlotProps {
  pdf: pdfjsLib.PDFDocumentProxy;
  docKey: PdfDocumentKey;
  pageNumber: number;
  containerWidth: number;
  scale: number;
  defaultRatio: number;
  isActive: boolean;
  isNearViewport: boolean;
  registerSlotRef: (pageNumber: number, el: HTMLDivElement | null) => void;
}

function computeDisplaySize(unscaledWidth: number, unscaledHeight: number, containerWidth: number, scale: number) {
  const usableWidth = Math.max(260, containerWidth - 28);
  const fitScale = Math.min(scale, (usableWidth / unscaledWidth) * (scale > 1.25 ? scale / 1.25 : 1));
  const width = Math.floor(unscaledWidth * fitScale);
  const height = Math.floor(unscaledHeight * fitScale);
  return { fitScale, width, height };
}

const PdfPageSlot: React.FC<PdfPageSlotProps> = React.memo(
  ({ pdf, docKey, pageNumber, containerWidth, scale, defaultRatio, isActive, isNearViewport, registerSlotRef }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const renderTaskRef = useRef<pdfjsLib.RenderTask | null>(null);
    const [pageDims, setPageDims] = useState<{ w: number; h: number } | null>(null);
    const [hasBitmap, setHasBitmap] = useState(false);

    const estBaseWidth = 612;
    const estBaseHeight = Math.round(estBaseWidth * defaultRatio);
    const display = computeDisplaySize(
      pageDims?.w ?? estBaseWidth,
      pageDims?.h ?? estBaseHeight,
      containerWidth,
      scale
    );

    const slotRefCallback = useCallback(
      (el: HTMLDivElement | null) => {
        registerSlotRef(pageNumber, el);
      },
      [pageNumber, registerSlotRef]
    );

    useEffect(() => {
      if (!isNearViewport) {
        setHasBitmap(false);
        return;
      }

      let cancelled = false;
      pdf
        .getPage(pageNumber)
        .then((pdfPage) => {
          if (cancelled) return;
          const unscaled = pdfPage.getViewport({ scale: 1 });
          setPageDims((prev) =>
            prev && prev.w === unscaled.width && prev.h === unscaled.height
              ? prev
              : { w: unscaled.width, h: unscaled.height }
          );

          if (renderTaskRef.current) {
            renderTaskRef.current.cancel();
            renderTaskRef.current = null;
          }

          const { fitScale } = computeDisplaySize(unscaled.width, unscaled.height, containerWidth, scale);
          const dpr = window.devicePixelRatio || 1;
          const viewport = pdfPage.getViewport({ scale: fitScale * dpr });

          // Render offscreen first so resizing/zooming never flashes blank white
          const offscreen = document.createElement('canvas');
          offscreen.width = Math.max(1, Math.floor(viewport.width));
          offscreen.height = Math.max(1, Math.floor(viewport.height));
          const offCtx = offscreen.getContext('2d');
          if (!offCtx) return;

          const task = pdfPage.render({ canvasContext: offCtx, viewport, canvas: offscreen });
          renderTaskRef.current = task;
          task.promise
            .then(() => {
              if (cancelled) return;
              const targetCanvas = canvasRef.current;
              if (!targetCanvas) return;
              targetCanvas.width = offscreen.width;
              targetCanvas.height = offscreen.height;
              targetCanvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
              targetCanvas.style.height = `${Math.floor(viewport.height / dpr)}px`;
              const targetCtx = targetCanvas.getContext('2d');
              if (targetCtx) {
                targetCtx.drawImage(offscreen, 0, 0);
              }
              setHasBitmap(true);
            })
            .catch((err) => {
              if (err?.name !== 'RenderingCancelledException') {
                // ignore interrupted renders while scrolling rapidly
              }
            });
        })
        .catch(() => {
          // ignore page fetch race on unmount
        });

      return () => {
        cancelled = true;
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel();
          renderTaskRef.current = null;
        }
      };
    }, [pdf, pageNumber, containerWidth, scale, isNearViewport]);

    const badgeLabel =
      docKey === 'book' && pageNumber >= 22 ? `Book p. ${pageNumber - 21} · PDF ${pageNumber}` : `p. ${pageNumber}`;

    return (
      <div
        ref={slotRefCallback}
        data-page={pageNumber}
        style={{ width: `${display.width}px`, minHeight: `${display.height}px` }}
        className={`relative mx-auto bg-white shadow-md rounded-xs overflow-hidden transition-shadow ${
          isActive ? 'ring-2 ring-emerald-500/70' : ''
        }`}
      >
        {isNearViewport ? (
          <>
            <canvas
              ref={canvasRef}
              style={{ width: `${display.width}px`, height: `${display.height}px` }}
              className="block bg-white"
            />
            {!hasBitmap && (
              <div className="absolute inset-0 flex items-center justify-center bg-neutral-100 text-xs font-mono text-neutral-400">
                {badgeLabel}…
              </div>
            )}
          </>
        ) : (
          <div
            style={{ width: `${display.width}px`, height: `${display.height}px` }}
            className="flex items-center justify-center bg-neutral-100 text-xs font-mono text-neutral-400"
          >
            {badgeLabel}
          </div>
        )}
        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/60 text-white font-mono text-[10px] tabular-nums pointer-events-none">
          {badgeLabel}
        </div>
      </div>
    );
  }
);

PdfPageSlot.displayName = 'PdfPageSlot';

export const BookModal: React.FC<BookModalProps> = ({
  open,
  docKey,
  page,
  initialScope = 'chapter',
  titleHint,
  onClose,
  onChangeDoc,
  onChangePage,
  onBookCached
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const slotRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);

  const onChangePageRef = useRef(onChangePage);
  onChangePageRef.current = onChangePage;
  const onBookCachedRef = useRef(onBookCached);
  onBookCachedRef.current = onBookCached;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const latestPropPageRef = useRef(page);
  latestPropPageRef.current = page;
  const latestScopeRef = useRef(initialScope);
  latestScopeRef.current = initialScope;

  const activePageRef = useRef<number>(page);
  const lastSelfReportedPageRef = useRef<number | null>(null);
  const suppressSpyUntilRef = useRef<number>(0);
  const pendingInitialJumpRef = useRef<number | null>(null);

  const [numPages, setNumPages] = useState<number>(0);
  const [defaultRatio, setDefaultRatio] = useState<number>(1.294);
  const [containerWidth, setContainerWidth] = useState<number>(780);
  const [scale, setScale] = useState<number>(1.25);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedChapter, setSelectedChapter] = useState<number | 'all'>(() =>
    initialScope === 'all' ? 'all' : findChapterForPdfPage(page)
  );
  const [activePage, setActivePage] = useState<number>(page);
  const [pageInput, setPageInput] = useState<string>(String(page));
  const [visibleSet, setVisibleSet] = useState<Set<number>>(() => new Set([page]));
  const [chaptersMenuOpen, setChaptersMenuOpen] = useState<boolean>(false);

  const docMeta = PDF_DOCS[docKey];

  const selectedChapterMeta = useMemo(() => {
    if (docKey !== 'book' || selectedChapter === 'all') return null;
    return BOOK_CHAPTERS_INDEX.find((c) => c.ch === selectedChapter) ?? null;
  }, [docKey, selectedChapter]);

  const rangeStart = selectedChapterMeta ? selectedChapterMeta.pdfPage : 1;
  const rangeEnd = useMemo(() => {
    if (!numPages) return selectedChapterMeta ? selectedChapterMeta.pdfEnd : 1;
    if (!selectedChapterMeta) return numPages;
    return Math.min(numPages, selectedChapterMeta.pdfEnd);
  }, [numPages, selectedChapterMeta]);

  const registerSlotRef = useCallback((pageNum: number, el: HTMLDivElement | null) => {
    if (el) {
      slotRefs.current.set(pageNum, el);
    } else {
      slotRefs.current.delete(pageNum);
    }
  }, []);

  const scrollToPage = useCallback(
    (targetPage: number) => {
      const clamped = Math.max(rangeStart, Math.min(rangeEnd || targetPage, targetPage));
      const container = containerRef.current;
      const slotEl = slotRefs.current.get(clamped);

      setVisibleSet((prev) => {
        const next = new Set(prev);
        for (let p = Math.max(rangeStart, clamped - 3); p <= Math.min(rangeEnd || clamped + 3, clamped + 3); p++) {
          next.add(p);
        }
        return next;
      });

      activePageRef.current = clamped;
      setActivePage(clamped);
      setPageInput(String(clamped));
      lastSelfReportedPageRef.current = clamped;
      onChangePageRef.current(clamped);

      if (container && slotEl) {
        suppressSpyUntilRef.current = performance.now() + 260;
        container.scrollTo({
          top: Math.max(0, slotEl.offsetTop - 16),
          behavior: 'auto'
        });
      }
    },
    [rangeStart, rangeEnd]
  );

  const switchChapterScope = useCallback(
    (targetScope: number | 'all', customTargetPage?: number) => {
      setChaptersMenuOpen(false);
      const targetMeta =
        targetScope === 'all' ? null : BOOK_CHAPTERS_INDEX.find((c) => c.ch === targetScope) ?? BOOK_CHAPTERS_INDEX[0];
      const nextStart = targetMeta ? targetMeta.pdfPage : 22;
      const nextEnd = targetMeta ? Math.min(numPages || targetMeta.pdfEnd, targetMeta.pdfEnd) : numPages || 816;
      const jumpTarget =
        customTargetPage !== undefined ? Math.max(nextStart, Math.min(nextEnd, customTargetPage)) : nextStart;

      slotRefs.current.clear();
      pendingInitialJumpRef.current = jumpTarget;
      activePageRef.current = jumpTarget;
      setActivePage(jumpTarget);
      setPageInput(String(jumpTarget));
      lastSelfReportedPageRef.current = jumpTarget;
      onChangePageRef.current(jumpTarget);
      setVisibleSet(
        new Set([
          Math.max(nextStart, jumpTarget - 2),
          Math.max(nextStart, jumpTarget - 1),
          jumpTarget,
          Math.min(nextEnd, jumpTarget + 1),
          Math.min(nextEnd, jumpTarget + 2)
        ])
      );
      setSelectedChapter(targetScope);
    },
    [numPages]
  );

  // Escape key closes dropdown first, then modal
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (chaptersMenuOpen) {
          setChaptersMenuOpen(false);
        } else {
          onCloseRef.current();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, chaptersMenuOpen]);

  // Track container width dynamically with a deadzone so scrollbar toggles don't blink pages
  useEffect(() => {
    if (!open) return;
    const el = containerRef.current;
    if (!el) return;
    const updateWidth = () => {
      const nextWidth = el.clientWidth;
      if (nextWidth > 0) {
        setContainerWidth((prev) => (Math.abs(nextWidth - prev) >= 8 ? nextWidth : prev));
      }
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, loading]);

  // Load & cache PDF ONLY when modal opens or docKey changes
  useEffect(() => {
    if (!open) {
      setChaptersMenuOpen(false);
      return;
    }

    let cancelled = false;
    const initialTarget = latestPropPageRef.current;
    const initialChapterScope: number | 'all' =
      docKey !== 'book' || latestScopeRef.current === 'all' ? 'all' : findChapterForPdfPage(initialTarget);

    setLoading(true);
    setError(null);
    setNumPages(0);
    setChaptersMenuOpen(false);
    setSelectedChapter(initialChapterScope);
    slotRefs.current.clear();
    lastSelfReportedPageRef.current = null;
    pendingInitialJumpRef.current = initialTarget;

    getCachedPdfDocument(docKey)
      .then(async (pdf) => {
        if (cancelled) return;
        pdfDocRef.current = pdf;
        const firstPage = await pdf.getPage(1);
        if (cancelled) return;
        const vp = firstPage.getViewport({ scale: 1 });
        setDefaultRatio(vp.height / vp.width || 1.294);
        const clampedInitial = Math.max(1, Math.min(pdf.numPages, initialTarget));
        activePageRef.current = clampedInitial;
        setActivePage(clampedInitial);
        setPageInput(String(clampedInitial));
        setVisibleSet(
          new Set([
            Math.max(1, clampedInitial - 2),
            Math.max(1, clampedInitial - 1),
            clampedInitial,
            Math.min(pdf.numPages, clampedInitial + 1),
            Math.min(pdf.numPages, clampedInitial + 2)
          ])
        );
        setNumPages(pdf.numPages);
        setLoading(false);
        if (docKey === 'book') {
          onBookCachedRef.current?.();
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Unable to load PDF document.');
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [open, docKey]);

  // Perform pending initial or chapter-switch scroll once slots are committed
  useEffect(() => {
    if (!open || loading || numPages === 0) return;
    if (pendingInitialJumpRef.current !== null) {
      const target = pendingInitialJumpRef.current;
      pendingInitialJumpRef.current = null;
      requestAnimationFrame(() => {
        scrollToPage(target);
      });
    }
  }, [open, loading, numPages, selectedChapter, scrollToPage]);

  // Handle external `page` prop changes while modal stays open
  useEffect(() => {
    if (!open || loading || numPages === 0) return;
    if (pendingInitialJumpRef.current !== null) return;
    if (lastSelfReportedPageRef.current === page || activePageRef.current === page) return;
    if (docKey === 'book' && page < rangeStart) {
      switchChapterScope(findChapterForPdfPage(page), page);
    } else if (docKey === 'book' && page > rangeEnd) {
      switchChapterScope(findChapterForPdfPage(page), page);
    } else {
      scrollToPage(page);
    }
  }, [open, loading, numPages, page, docKey, rangeStart, rangeEnd, scrollToPage, switchChapterScope]);

  // Lazy mount/unmount pages near viewport via IntersectionObserver
  useEffect(() => {
    if (!open || loading || numPages === 0) return;
    const root = containerRef.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleSet((prev) => {
          let changed = false;
          const next = new Set(prev);
          for (const entry of entries) {
            const pAttr = (entry.target as HTMLElement).dataset.page;
            if (!pAttr) continue;
            const pNum = parseInt(pAttr, 10);
            if (entry.isIntersecting) {
              if (!next.has(pNum)) {
                next.add(pNum);
                changed = true;
              }
            } else if (next.has(pNum)) {
              next.delete(pNum);
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },
      { root, rootMargin: '1100px 0px', threshold: 0.01 }
    );

    slotRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [open, loading, numPages, selectedChapter]);

  // Update active page indicator cleanly while user scrolls manually
  useEffect(() => {
    if (!open || loading || numPages === 0) return;
    const root = containerRef.current;
    if (!root) return;

    let rafId = 0;
    const handleScroll = () => {
      if (performance.now() < suppressSpyUntilRef.current) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        if (performance.now() < suppressSpyUntilRef.current) return;
        const focusY = root.scrollTop + root.clientHeight * 0.32;
        let closestPage = activePageRef.current;
        let minDist = Infinity;

        slotRefs.current.forEach((el, pNum) => {
          const mid = el.offsetTop + el.offsetHeight * 0.5;
          const dist = Math.abs(mid - focusY);
          if (dist < minDist) {
            minDist = dist;
            closestPage = pNum;
          }
        });

        if (closestPage !== activePageRef.current) {
          activePageRef.current = closestPage;
          setActivePage(closestPage);
          setPageInput(String(closestPage));
          lastSelfReportedPageRef.current = closestPage;
          onChangePageRef.current(closestPage);
        }
      });
    };

    root.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      root.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [open, loading, numPages, selectedChapter]);

  if (!open) return null;

  const handleJumpInput = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(pageInput, 10);
    if (!Number.isNaN(parsed) && numPages > 0) {
      scrollToPage(Math.max(rangeStart, Math.min(rangeEnd, parsed)));
    }
  };

  const pdf = pdfDocRef.current;
  const pageNumbers =
    numPages > 0 && rangeEnd >= rangeStart
      ? Array.from({ length: rangeEnd - rangeStart + 1 }, (_, i) => rangeStart + i)
      : [];

  const activeBookChapter =
    docKey === 'book'
      ? BOOK_CHAPTERS_INDEX.reduce((acc, ch) => (activePage >= ch.pdfPage ? ch : acc), BOOK_CHAPTERS_INDEX[0])
      : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-xs sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-5xl h-[92vh] sm:h-[90vh] flex flex-col rounded-t-2xl sm:rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#202124] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              <BookOpen className="w-3.5 h-3.5" />
              <span className="truncate">{titleHint || docMeta.label}</span>
              {!loading && !error && (
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 normal-case font-medium whitespace-nowrap">
                  · <CheckCircle2 className="w-3 h-3" /> Cached Offline
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
              {selectedChapterMeta
                ? `${selectedChapterMeta.title} Only · Book pp. ${selectedChapterMeta.pdfPage - 21}–${
                    rangeEnd - 21
                  } (PDF ${rangeStart}–${rangeEnd})`
                : docMeta.note}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href={docMeta.path}
              download
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#28292c] text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#323337] whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" /> Save PDF
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close book modal"
              className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#28292c] text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-[#323337]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Chapter Isolation & Navigation Bar */}
        <div className="px-4 py-2 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (docKey !== 'book') {
                  lastSelfReportedPageRef.current = null;
                  onChangeDoc('book', PDF_DOCS.book.defaultPage);
                } else {
                  switchChapterScope('all', 22);
                }
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                docKey === 'book' && selectedChapter === 'all'
                  ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                  : 'bg-neutral-100 dark:bg-[#28292c] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-[#343539]'
              }`}
            >
              Entire Textbook
            </button>

            {docKey === 'book' && (
              <>
                <span className="text-neutral-300 dark:text-neutral-700 mx-1">|</span>
                {[1, 2, 3].map((chNum) => {
                  const ch = BOOK_CHAPTERS_INDEX[chNum - 1];
                  const isActiveCh = selectedChapter === ch.ch;
                  return (
                    <button
                      key={ch.ch}
                      type="button"
                      onClick={() => switchChapterScope(ch.ch)}
                      className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap border transition-colors ${
                        isActiveCh
                          ? 'border-neutral-900 dark:border-neutral-100 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                          : 'border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-[#28292c]'
                      }`}
                    >
                      Ch. {ch.ch} (p.{ch.bookPage})
                    </button>
                  );
                })}

                {/* Custom Chapter 1-16 Selector */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setChaptersMenuOpen((o) => !o)}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap border ${
                      typeof selectedChapter === 'number' && selectedChapter >= 4
                        ? 'border-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300'
                        : 'border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-[#28292c]'
                    }`}
                  >
                    <span>
                      {typeof selectedChapter === 'number' && selectedChapter >= 4
                        ? `Ch. ${selectedChapter}`
                        : 'Ch. 1–16'}
                    </span>
                    <ChevronDown className="w-3 h-3" />
                  </button>

                  {chaptersMenuOpen && (
                    <div className="absolute left-0 top-full mt-1.5 z-30 w-64 max-h-72 overflow-y-auto rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#202124] shadow-xl p-1.5">
                      <button
                        type="button"
                        onClick={() => switchChapterScope('all', 22)}
                        className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 mb-1 border-b border-neutral-100 dark:border-neutral-800 ${
                          selectedChapter === 'all'
                            ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-semibold'
                            : 'text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2d2e33]'
                        }`}
                      >
                        <span>All Chapters (Entire Book)</span>
                        <span className="font-mono text-[10px] opacity-75">816 pp.</span>
                      </button>
                      {BOOK_CHAPTERS_INDEX.map((ch) => {
                        const isCurr =
                          selectedChapter === ch.ch || (selectedChapter === 'all' && activeBookChapter?.ch === ch.ch);
                        return (
                          <button
                            key={ch.ch}
                            type="button"
                            onClick={() => switchChapterScope(ch.ch)}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 ${
                              isCurr
                                ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-semibold'
                                : 'text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2d2e33]'
                            }`}
                          >
                            <span className="truncate">{ch.title}</span>
                            <span className="font-mono text-[10px] opacity-75 shrink-0">p.{ch.bookPage}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          {/* Page Navigation & Zoom */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              disabled={activePage <= rangeStart}
              onClick={() => scrollToPage(Math.max(rangeStart, activePage - 1))}
              className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-700 dark:text-neutral-200 disabled:opacity-40 whitespace-nowrap"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> Prev
            </button>
            <form onSubmit={handleJumpInput} className="flex items-center gap-1 text-xs">
              <input
                type="text"
                inputMode="numeric"
                value={pageInput}
                onChange={(e) => setPageInput(e.target.value)}
                aria-label="PDF page number"
                className="w-12 px-1.5 py-1 rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#121214] text-center font-mono text-xs tabular-nums"
              />
              <span className="text-neutral-500 dark:text-neutral-400 tabular-nums">/ {rangeEnd || '…'}</span>
            </form>
            <button
              type="button"
              disabled={numPages > 0 && activePage >= rangeEnd}
              onClick={() => scrollToPage(Math.min(rangeEnd || activePage + 1, activePage + 1))}
              className="inline-flex items-center gap-0.5 px-2 py-1 rounded-md border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-700 dark:text-neutral-200 disabled:opacity-40 whitespace-nowrap"
            >
              Next <ChevronRight className="w-3.5 h-3.5" />
            </button>

            <span className="text-neutral-300 dark:text-neutral-700 mx-0.5">|</span>
            <button
              type="button"
              onClick={() => setScale((s) => Math.max(0.75, +(s - 0.15).toFixed(2)))}
              aria-label="Zoom out"
              className="p-1 rounded border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono tabular-nums text-neutral-600 dark:text-neutral-300 w-10 text-center">
              {Math.round(scale * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setScale((s) => Math.min(2.2, +(s + 0.15).toFixed(2)))}
              aria-label="Zoom in"
              className="p-1 rounded border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Continuous Scrollable PDF Container */}
        <div
          ref={containerRef}
          onClick={() => {
            if (chaptersMenuOpen) setChaptersMenuOpen(false);
          }}
          className="relative flex-1 overflow-y-auto overflow-x-auto bg-neutral-200/80 dark:bg-[#0c0c0d] p-3 sm:p-5"
        >
          {loading ? (
            <div className="py-20 text-center space-y-2">
              <div className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
                Loading &amp; caching book locally for offline study…
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                After this one-time load, every chapter opens instantaneously without internet.
              </div>
            </div>
          ) : error ? (
            <div className="py-20 text-center space-y-3">
              <p className="text-sm text-rose-600 dark:text-rose-400">{error}</p>
              <a
                href={docMeta.path}
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold"
              >
                <Download className="w-4 h-4" /> Save PDF Directly
              </a>
            </div>
          ) : (
            pdf && (
              <div className="flex flex-col items-center gap-4 pb-6">
                {pageNumbers.map((pNum) => (
                  <PdfPageSlot
                    key={`${docKey}-${selectedChapter}-${pNum}`}
                    pdf={pdf}
                    docKey={docKey}
                    pageNumber={pNum}
                    containerWidth={containerWidth}
                    scale={scale}
                    defaultRatio={defaultRatio}
                    isActive={activePage === pNum}
                    isNearViewport={visibleSet.has(pNum) || Math.abs(pNum - activePage) <= 3}
                    registerSlotRef={registerSlotRef}
                  />
                ))}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};
