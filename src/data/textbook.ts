import type { TextbookChapter, TextbookSection } from '../types';
import { CHAPTER_1 } from './chapter1';
import { CHAPTER_2 } from './chapter2';
import { CHAPTER_3 } from './chapter3';

export const TEXTBOOK_CHAPTERS: TextbookChapter[] = [CHAPTER_1, CHAPTER_2, CHAPTER_3];

export const ALL_SECTIONS: TextbookSection[] = TEXTBOOK_CHAPTERS.flatMap((ch) => ch.sections);

export function getSectionById(sectionId: string): TextbookSection | undefined {
  return ALL_SECTIONS.find((s) => s.id === sectionId);
}
