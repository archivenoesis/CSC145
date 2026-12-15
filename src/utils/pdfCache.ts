import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export type PdfDocumentKey = 'book' | 'exam1' | 'exam2' | 'exam3';

export const PDF_DOCS: Record<PdfDocumentKey, { label: string; path: string; defaultPage: number; note: string }> = {
  book: {
    label: 'Sebesta 10th Ed. Textbook (Chapters 1–16)',
    path: './assets/aistudio/Book_10th_Ed_f54a1d29.pdf',
    defaultPage: 22,
    note: 'Book p. 1 = PDF p. 22 · Full 816-page PDF (Ch. 1: PDF 22–55 · Ch. 2: PDF 56–132 · Ch. 3: PDF 134–187)'
  },
  exam1: {
    label: 'Official Past Exam 1 — Oct 20, 2026',
    path: './assets/aistudio/csc145-exam-1-2026-2027-1_d96c8c2f.pdf',
    defaultPage: 1,
    note: '100 Questions · 16 Pages (Original Questionnaire DN0 PDF)'
  },
  exam2: {
    label: 'Official Past Exam — Nov 26, 2026',
    path: './assets/aistudio/csc145-exam2-nov-26-2026-qn00_bd7df2a5.pdf',
    defaultPage: 1,
    note: '75 Questions · 13 Pages (Original Questionnaire PDF)'
  },
  exam3: {
    label: 'Official Past Exam — Dec 18, 2025',
    path: './assets/aistudio/csc145-exam3-2025-12-18-qn00-3-1_e8e7133d.pdf',
    defaultPage: 1,
    note: '50 Questions · 9 Pages (Original Questionnaire PDF)'
  }
};

const CACHE_NAME = 'csc145-offline-pdfs-v1';

const inMemoryDocs = new Map<PdfDocumentKey, Promise<pdfjsLib.PDFDocumentProxy>>();
const cachedStatus = new Set<PdfDocumentKey>();

export function isDocCachedInMemory(docKey: PdfDocumentKey): boolean {
  return cachedStatus.has(docKey);
}

export async function isBookCachedOffline(): Promise<boolean> {
  if (cachedStatus.has('book')) return true;
  if (typeof caches === 'undefined') return false;
  try {
    const cache = await caches.open(CACHE_NAME);
    const match = await cache.match(PDF_DOCS.book.path);
    if (match) {
      cachedStatus.add('book');
      return true;
    }
  } catch {
    return false;
  }
  return false;
}

async function fetchPdfBytesWithOfflineCache(path: string): Promise<ArrayBuffer> {
  if (typeof caches !== 'undefined') {
    try {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(path);
      if (cached) {
        return await cached.arrayBuffer();
      }
      const response = await fetch(path);
      if (!response.ok) {
        throw new Error(`Failed to load PDF (${response.status})`);
      }
      const cloneForCache = response.clone();
      await cache.put(path, cloneForCache);
      return await response.arrayBuffer();
    } catch {
      // Fallback to direct fetch if Cache Storage is unavailable in restricted context
    }
  }

  const response = await fetch(path);
  if (!response.ok) {
    throw new Error(`Failed to load PDF (${response.status})`);
  }
  return await response.arrayBuffer();
}

export function getCachedPdfDocument(docKey: PdfDocumentKey): Promise<pdfjsLib.PDFDocumentProxy> {
  const existing = inMemoryDocs.get(docKey);
  if (existing) {
    return existing;
  }

  const promise = (async () => {
    const bytes = await fetchPdfBytesWithOfflineCache(PDF_DOCS[docKey].path);
    const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(bytes) });
    const doc = await loadingTask.promise;
    cachedStatus.add(docKey);
    return doc;
  })().catch((err) => {
    inMemoryDocs.delete(docKey);
    throw err;
  });

  inMemoryDocs.set(docKey, promise);
  return promise;
}
