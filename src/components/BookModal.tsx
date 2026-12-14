import React, { useCallback, useEffect, useRef, useState } from 'react';
import type * as pdfjsLib from 'pdfjs-dist';
import { BookOpen, CheckCircle2, ChevronLeft, ChevronRight, Download, X, ZoomIn, ZoomOut } from 'lucide-react';
import { getCachedPdfDocument, PDF_DOCS, type PdfDocumentKey } from '../utils/pdfCache';

interface BookModalProps {
  open: boolean;
  docKey: PdfDocumentKey;
  page: number;
  titleHint?: string;
  onClose: () => void;
  onChangeDoc: (doc: PdfDocumentKey, initialPage: number) => void;
  onChangePage: (page: number) => void;
  onBookCached?: () => void;
}

interface PdfPageSlotProps {
  pdf: pdfjsLib.PDFDocumentProxy;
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
  ({ pdf, pageNumber, containerWidth, scale, defaultRatio, isActive, isNearViewport, registerSlotRef }) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const renderTaskRef = useRef<pdfjsLib.RenderTask | null>(null);
    const [pageDims, setPageDims] = useState<{ w: number; h: number } | null>(null);
    const [rendered, setRendered] = useState(false);

    const estBaseWidth = 612;
    const estBaseHeight = Math.round(estBaseWidth * defaultRatio);
    const display = computeDisplaySize(
      pageDims?.w ?? estBaseWidth,
      pageDims?.h ?? estBaseHeight,
      containerWidth,
      scale
    );

    useEffect(() => {
      if (!isNearViewport) {
        setRendered(false);
        return;
      }

      let cancelled = false;
      pdf.getPage(pageNumber).then((pdfPage) => {
        if (cancelled) return;
        const unscaled = pdfPage.getViewport({ scale: 1 });
        setPageDims((prev) =>
          prev && prev.w === unscaled.width && prev.h === unscaled.height
            ? prev
            : { w: unscaled.width, h: unscaled.height }
        );

        const canvas = canvasRef.current;
        if (!canvas) return;

        if (renderTaskRef.current) {
          renderTaskRef.current.cancel();
        }

        const { fitScale } = computeDisplaySize(unscaled.width, unscaled.height, containerWidth, scale);
        const dpr = window.devicePixelRatio || 1;
        const viewport = pdfPage.getViewport({ scale: fitScale * dpr });

        canvas.width = Math.floor(viewport.width);
        canvas.height = Math.floor(viewport.height);
        canvas.style.width = `${Math.floor(viewport.width / dpr)}px`;
        canvas.style.height = `${Math.floor(viewport.height / dpr)}px`;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const task = pdfPage.render({ canvasContext: ctx, viewport, canvas });
        renderTaskRef.current = task;
        task.promise
          .then(() => {
            if (!cancelled) setRendered(true);
          })
          .catch((err) => {
            if (err?.name !== 'RenderingCancelledException') {
              // ignore interrupted render when scrolling fast
            }
          });
      });

      return () => {
        cancelled = true;
        if (renderTaskRef.current) {
          renderTaskRef.current.cancel();
          renderTaskRef.current = null;
        }
      };
    }, [pdf, pageNumber, containerWidth, scale, isNearViewport]);

    return (
      <div
        ref={(el) => registerSlotRef(pageNumber, el)}
        data-page={pageNumber}
        style={{ width: `${display.width}px`, minHeight: `${display.height}px` }}
        className={`relative mx-auto bg-white shadow-md rounded-xs overflow-hidden transition-shadow ${
          isActive ? 'ring-2 ring-emerald-500/70' : ''
        }`}
      >
        {isNearViewport ? (
          <>
            <canvas ref={canvasRef} className="block bg-white" />
            {!rendered && (
              <div className="absolute inset-0 flex items-center justify-center bg-neutral-100 text-xs font-mono text-neutral-400">
                Page {pageNumber}…
              </div>
            )}
          </>
        ) : (
          <div
            style={{ width: `${display.width}px`, height: `${display.height}px` }}
            className="flex items-center justify-center bg-neutral-100 text-xs font-mono text-neutral-400"
          >
            Page {pageNumber}
          </div>
        )}
        <div className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/55 text-white font-mono text-[10px] tabular-nums pointer-events-none">
          p. {pageNumber}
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
  titleHint,
  onClose,
  onChangeDoc,
  onChangePage,
  onBookCached
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const slotRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);
  const lastSelfReportedPageRef = useRef<number | null>(null);
  const suppressSpyUntilRef = useRef<number>(0);
  const pendingInitialJumpRef = useRef<number | null>(null);

  const [numPages, setNumPages] = useState<number>(0);
  const [defaultRatio, setDefaultRatio] = useState<number>(1.294);
  const [containerWidth, setContainerWidth] = useState<number>(780);
  const [scale, setScale] = useState<number>(1.25);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [activePage, setActivePage] = useState<number>(page);
  const [pageInput, setPageInput] = useState<string>(String(page));
  const [visibleSet, setVisibleSet] = useState<Set<number>>(() => new Set([page]));

  const docMeta = PDF_DOCS[docKey];

  const registerSlotRef = useCallback((pageNum: number, el: HTMLDivElement | null) => {
    if (el) {
      slotRefs.current.set(pageNum, el);
    } else {
      slotRefs.current.delete(pageNum);
    }
  }, []);

  const scrollToPage = useCallback(
    (targetPage: number, smooth = true) => {
      const clamped = Math.max(1, Math.min(numPages || targetPage, targetPage));
      const container = containerRef.current;
      const slotEl = slotRefs.current.get(clamped);

      // Ensure nearby pages mount immediately
      setVisibleSet((prev) => {
        const next = new Set(prev);
        for (let p = Math.max(1, clamped - 2); p <= Math.min(numPages || clamped + 2, clamped + 2); p++) {
          next.add(p);
        }
        return next;
      });

      setActivePage(clamped);
      setPageInput(String(clamped));
      lastSelfReportedPageRef.current = clamped;
      onChangePage(clamped);

      if (container && slotEl) {
        suppressSpyUntilRef.current = performance.now() + (smooth ? 420 : 120);
        container.scrollTo({
          top: Math.max(0, slotEl.offsetTop - 16),
          behavior: smooth ? 'smooth' : 'auto'
        });
      }
    },
    [numPages, onChangePage]
  );

  // Escape key closes modal
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Track container width dynamically for responsive page sizing
  useEffect(() => {
    if (!open) return;
    const el = containerRef.current;
    if (!el) return;
    const updateWidth = () => {
      if (el.clientWidth > 0) {
        setContainerWidth(el.clientWidth);
      }
    };
    updateWidth();
    const ro = new ResizeObserver(updateWidth);
    ro.observe(el);
    return () => ro.disconnect();
  }, [open, loading]);

  // Load & cache PDF when modal opens or docKey switches
  useEffect(() => {
    if (!open) return;
    let cancelled = false;
    setLoading(true);
    setError(null);
    setNumPages(0);
    slotRefs.current.clear();
    pendingInitialJumpRef.current = page;

    getCachedPdfDocument(docKey)
      .then(async (pdf) => {
        if (cancelled) return;
        pdfDocRef.current = pdf;
        const firstPage = await pdf.getPage(1);
        if (cancelled) return;
        const vp = firstPage.getViewport({ scale: 1 });
        setDefaultRatio(vp.height / vp.width || 1.294);
        const clampedInitial = Math.max(1, Math.min(pdf.numPages, page));
        setActivePage(clampedInitial);
        setPageInput(String(clampedInitial));
        setVisibleSet(new Set([Math.max(1, clampedInitial - 1), clampedInitial, Math.min(pdf.numPages, clampedInitial + 1)]));
        setNumPages(pdf.numPages);
        setLoading(false);
        if (docKey === 'book') {
          onBookCached?.();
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
  }, [open, docKey, onBookCached]);

  // Perform initial scroll once slots are mounted
  useEffect(() => {
    if (!open || loading || numPages === 0) return;
    if (pendingInitialJumpRef.current !== null) {
      const target = pendingInitialJumpRef.current;
      pendingInitialJumpRef.current = null;
      requestAnimationFrame(() => {
        scrollToPage(target, false);
      });
    }
  }, [open, loading, numPages, scrollToPage]);

  // Jump when external `page` prop changes (e.g. clicking View Page in Book from another section)
  useEffect(() => {
    if (!open || loading || numPages === 0) return;
    if (lastSelfReportedPageRef.current === page) return;
    scrollToPage(page, false);
  }, [open, loading, numPages, page, scrollToPage]);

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
      { root, rootMargin: '750px 0px', threshold: 0.01 }
    );

    slotRefs.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [open, loading, numPages, scale, containerWidth]);

  // Update active page indicator smoothly while user scrolls
  useEffect(() => {
    if (!open || loading || numPages === 0) return;
    const root = containerRef.current;
    if (!root) return;

    let rafId = 0;
    const handleScroll = () => {
      if (performance.now() < suppressSpyUntilRef.current) return;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const focusY = root.scrollTop + root.clientHeight * 0.32;
        let closestPage = activePage;
        let minDist = Infinity;

        slotRefs.current.forEach((el, pNum) => {
          const mid = el.offsetTop + el.offsetHeight * 0.5;
          const dist = Math.abs(mid - focusY);
          if (dist < minDist) {
            minDist = dist;
            closestPage = pNum;
          }
        });

        if (closestPage !== activePage) {
          setActivePage(closestPage);
          setPageInput(String(closestPage));
          lastSelfReportedPageRef.current = closestPage;
          onChangePage(closestPage);
        }
      });
    };

    root.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      root.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [open, loading, numPages, activePage, onChangePage]);

  if (!open) return null;

  const handleJumpInput = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(pageInput, 10);
    if (!Number.isNaN(parsed) && numPages > 0) {
      scrollToPage(Math.max(1, Math.min(numPages, parsed)), true);
    }
  };

  const pdf = pdfDocRef.current;
  const pageNumbers = numPages > 0 ? Array.from({ length: numPages }, (_, i) => i + 1) : [];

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
              <span>{titleHint || docMeta.label}</span>
              {!loading && !error && (
                <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 normal-case font-medium">
                  · <CheckCircle2 className="w-3 h-3" /> Cached Offline · Scrollable
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">{docMeta.note}</p>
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

        {/* Document & Chapter Jump Bar */}
        <div className="px-4 py-2 border-b border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div className="flex flex-wrap items-center gap-1.5">
            {(Object.keys(PDF_DOCS) as PdfDocumentKey[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  lastSelfReportedPageRef.current = null;
                  onChangeDoc(key, PDF_DOCS[key].defaultPage);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap transition-colors ${
                  docKey === key
                    ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                    : 'bg-neutral-100 dark:bg-[#28292c] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-[#343539]'
                }`}
              >
                {key === 'book' ? 'Entire Textbook' : key === 'exam2' ? 'Exam 2 PDF' : 'Exam 3 PDF'}
              </button>
            ))}

            {docKey === 'book' && (
              <>
                <span className="text-neutral-300 dark:text-neutral-700 mx-1">|</span>
                {[
                  { label: 'Ch. 1 (p.1)', pdfPage: 22, nextPdfPage: 56 },
                  { label: 'Ch. 2 (p.35)', pdfPage: 56, nextPdfPage: 134 },
                  { label: 'Ch. 3 (p.113)', pdfPage: 134, nextPdfPage: 999 }
                ].map((ch) => {
                  const inRange = activePage >= ch.pdfPage && activePage < ch.nextPdfPage;
                  return (
                    <button
                      key={ch.pdfPage}
                      type="button"
                      onClick={() => scrollToPage(ch.pdfPage, true)}
                      className={`px-2 py-1 rounded-md text-xs font-medium whitespace-nowrap border ${
                        inRange
                          ? 'border-neutral-900 dark:border-neutral-300 bg-neutral-100 dark:bg-[#2e2f33] text-neutral-900 dark:text-white'
                          : 'border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-[#28292c]'
                      }`}
                    >
                      {ch.label}
                    </button>
                  );
                })}
              </>
            )}
          </div>

          {/* Page Navigation & Zoom */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              disabled={activePage <= 1}
              onClick={() => scrollToPage(Math.max(1, activePage - 1), true)}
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
              <span className="text-neutral-500 dark:text-neutral-400 tabular-nums">/ {numPages || '…'}</span>
            </form>
            <button
              type="button"
              disabled={numPages > 0 && activePage >= numPages}
              onClick={() => scrollToPage(Math.min(numPages || activePage + 1, activePage + 1), true)}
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

        {/* Continuous Scrollable Multi-Page PDF Container */}
        <div
          ref={containerRef}
          className="relative flex-1 overflow-y-auto overflow-x-auto bg-neutral-200/80 dark:bg-[#0c0c0d] p-3 sm:p-5"
        >
          {loading ? (
            <div className="py-20 text-center space-y-2">
              <div className="text-sm font-medium text-neutral-700 dark:text-neutral-200">
                Loading &amp; caching book locally for offline study…
              </div>
              <div className="text-xs text-neutral-500 dark:text-neutral-400">
                After this one-time load, every sub-lesson opens instantaneously without internet.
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
                    key={`${docKey}-${pNum}`}
                    pdf={pdf}
                    pageNumber={pNum}
                    containerWidth={containerWidth}
                    scale={scale}
                    defaultRatio={defaultRatio}
                    isActive={activePage === pNum}
                    isNearViewport={visibleSet.has(pNum) || Math.abs(pNum - activePage) <= 2}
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
