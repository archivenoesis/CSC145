import type { SearchResultItem } from '../types';
import { TEXTBOOK_CHAPTERS } from './textbook';
import { COMPARISON_TABLES } from './comparisons';
import { PAST_EXAMS } from './pastExams';
import { CREATED_PRACTICE_MCQS, ESSAY_DIAGRAM_PROMPTS } from './practiceBank';

export function buildSearchIndex(): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  for (const ch of TEXTBOOK_CHAPTERS) {
    for (const sec of ch.sections) {
      items.push({
        id: `sec-${sec.id}`,
        kind: 'section',
        title: `Ch. ${sec.number} — ${sec.title}`,
        subtitle: `Lesson · Chapter ${ch.number} (Book p.${sec.bookPage})`,
        snippet: sec.summary,
        targetTab: 'lesson',
        chapter: ch.number,
        sectionId: sec.id,
        anchorId: sec.id
      });

      for (const blk of sec.blocks) {
        const joined = blk.paragraphs.join(' ');
        items.push({
          id: `blk-${blk.id}`,
          kind: 'block',
          title: blk.heading,
          subtitle: `Lesson ${sec.number} (${sec.title})`,
          snippet: joined.slice(0, 180) + (joined.length > 180 ? '…' : ''),
          targetTab: 'lesson',
          chapter: ch.number,
          sectionId: sec.id,
          anchorId: blk.id
        });

        for (const def of blk.definitions ?? []) {
          items.push({
            id: `def-${blk.id}-${def.term}`,
            kind: 'definition',
            title: def.term,
            subtitle: `Definition · Lesson ${sec.number}`,
            snippet: def.meaning,
            targetTab: 'lesson',
            chapter: ch.number,
            sectionId: sec.id,
            anchorId: blk.id
          });
        }

        for (const fm of blk.formulas ?? []) {
          items.push({
            id: `fm-${blk.id}-${fm.label}`,
            kind: 'definition',
            title: fm.label,
            subtitle: `Formal Rule / Formula · Lesson ${sec.number}`,
            snippet: `${fm.expression} — ${fm.variables.map((v) => `${v.symbol}: ${v.meaning}`).join('; ')}`,
            targetTab: 'lesson',
            chapter: ch.number,
            sectionId: sec.id,
            anchorId: blk.id
          });
        }
      }

      for (const wt of sec.walkthroughs) {
        items.push({
          id: `wt-${wt.id}`,
          kind: 'walkthrough',
          title: wt.title,
          subtitle: `Worked Walkthrough · Lesson ${sec.number}`,
          snippet: `${wt.prompt} -> ${wt.finalAnswer}`,
          targetTab: 'lesson',
          chapter: ch.number,
          sectionId: sec.id,
          anchorId: wt.id
        });
      }
    }
  }

  for (const tbl of COMPARISON_TABLES) {
    const cellText = tbl.rows
      .flatMap((r) => [r.criterion, ...r.cells.map((c) => `${c.text} ${c.analogyTitle} ${c.analogyBody}`)])
      .join(' ');
    items.push({
      id: `cmp-${tbl.id}`,
      kind: 'comparison',
      title: tbl.title,
      subtitle: `Side-by-Side Comparison · Ch. ${tbl.chapterRefs.join(', ')}`,
      snippet: `${tbl.literalDifference} ${cellText.slice(0, 140)}`,
      targetTab: 'lesson',
      comparisonId: tbl.id,
      anchorId: `cmp-${tbl.id}`
    });
  }

  for (const exam of PAST_EXAMS) {
    for (const q of exam.questions) {
      items.push({
        id: `past-${exam.id}-${q.number}`,
        kind: 'past-exam',
        title: `${exam.id === 'exam-1' ? 'Exam 1' : exam.id === 'exam-2' ? 'Exam 2' : 'Exam 3'} Q${q.number}: ${q.question}`,
        subtitle: `Official Past Exam (${exam.dateLabel}) · Answer: ${q.correctAnswer} · ${q.topicTag}`,
        snippet: `${q.options[q.correctAnswer]} — ${q.explanation}`,
        targetTab: 'exams',
        examId: exam.id,
        questionNumber: q.number,
        anchorId: `past-${exam.id}-q${q.number}`
      });
    }
  }

  for (const pq of CREATED_PRACTICE_MCQS) {
    items.push({
      id: `prac-${pq.id}`,
      kind: 'practice',
      title: `Created Exam Drill (${pq.topic}): ${pq.question}`,
      subtitle: `Created Mock Exam · Chapter ${pq.chapter} · ${pq.difficulty}`,
      snippet: `${pq.options[pq.correctAnswer]} — ${pq.rationale}`,
      targetTab: 'exams',
      chapter: pq.chapter,
      anchorId: pq.id
    });
  }

  for (const ep of ESSAY_DIAGRAM_PROMPTS) {
    items.push({
      id: `essay-${ep.id}`,
      kind: 'practice',
      title: ep.title,
      subtitle: `Laboratory Proof Rubric · Chapter ${ep.chapter}`,
      snippet: ep.prompt,
      targetTab: 'laboratory',
      chapter: ep.chapter,
      anchorId: ep.id
    });
  }

  return items;
}

export const SEARCH_INDEX: SearchResultItem[] = buildSearchIndex();
