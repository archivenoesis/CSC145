import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  XCircle
} from 'lucide-react';
import { PAST_EXAMS } from '../data/pastExams';
import { CREATED_PRACTICE_MCQS } from '../data/practiceBank';
import type { ChapterNumber, OptionLetter } from '../types';
import type { PdfDocumentKey } from '../utils/pdfCache';

export type ExamPickerId = 'exam-2' | 'exam-3' | 'created-exam';

interface ExamsViewProps {
  selectedExamId: ExamPickerId;
  onSelectExamId: (id: ExamPickerId) => void;
  bestScores: Record<string, number>;
  onRecordBestScore: (examId: ExamPickerId, score: number) => void;
  focusedQuestionNumber?: number | null;
  highlightAnchorId?: string | null;
  onOpenExamPdf: (docKey: PdfDocumentKey, page?: number, titleHint?: string) => void;
}

type ExamMode = 'study' | 'timed' | 'answer-key';

const OPTION_LETTERS: OptionLetter[] = ['A', 'B', 'C', 'D'];

interface NormalizedQuestion {
  key: string;
  anchorId: string;
  number: number;
  chapterRef: ChapterNumber;
  topicTag: string;
  question: string;
  codeSnippet?: string;
  options: Record<OptionLetter, string>;
  correctAnswer: OptionLetter;
  explanation: string;
  distractorNotes: Partial<Record<OptionLetter, string>>;
  pageInPdf?: number;
}

export const ExamsView: React.FC<ExamsViewProps> = ({
  selectedExamId,
  onSelectExamId,
  bestScores,
  onRecordBestScore,
  focusedQuestionNumber,
  highlightAnchorId,
  onOpenExamPdf
}) => {
  const [mode, setMode] = useState<ExamMode>('study');
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterNumber>('all');
  const [studyAnswers, setStudyAnswers] = useState<Record<string, Record<number, OptionLetter>>>({});
  const [revealAllStudy, setRevealAllStudy] = useState(false);

  // Timed simulator state per exam
  const [timedAnswers, setTimedAnswers] = useState<Record<string, Record<number, OptionLetter>>>({});
  const [timedSubmitted, setTimedSubmitted] = useState<Record<string, boolean>>({});
  const [timedFilterMissed, setTimedFilterMissed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(90 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  const pastPaper = useMemo(
    () => (selectedExamId === 'exam-2' || selectedExamId === 'exam-3' ? PAST_EXAMS.find((e) => e.id === selectedExamId) : undefined),
    [selectedExamId]
  );

  const examMeta = useMemo(() => {
    if (selectedExamId === 'created-exam') {
      return {
        id: 'created-exam' as const,
        isOfficialPast: false,
        title: 'Created Mock Exam — CSC 145 (Chapters 1–3)',
        subtitle: 'Balanced 25-Question Exam · Styled After Past Exams',
        durationMinutes: 40,
        totalQuestions: CREATED_PRACTICE_MCQS.length,
        description:
          'Custom-built mock exam matching the exact technical depth and problem style of the official CSC 145 past exams—with carefully balanced answer lengths and distractor plausibility.'
      };
    }
    const paper = pastPaper ?? PAST_EXAMS[0];
    return {
      id: paper.id as ExamPickerId,
      isOfficialPast: true,
      title: paper.title,
      subtitle: `${paper.course} · ${paper.timeAndRoom} · ${paper.questionnaireCode}`,
      durationMinutes: paper.durationMinutes,
      totalQuestions: paper.totalQuestions,
      description:
        'Verbatim 1-to-1 transcription of the official PDF questionnaire with verified answer keys and distractor explanations, kept strictly separate from created mock exams.'
    };
  }, [selectedExamId, pastPaper]);

  const normalizedQuestions: NormalizedQuestion[] = useMemo(() => {
    if (selectedExamId === 'created-exam') {
      return CREATED_PRACTICE_MCQS.map((q, idx) => ({
        key: q.id,
        anchorId: q.id,
        number: idx + 1,
        chapterRef: q.chapter,
        topicTag: `${q.topic} · ${q.difficulty}`,
        question: q.question,
        codeSnippet: q.codeSnippet,
        options: q.options,
        correctAnswer: q.correctAnswer,
        explanation: q.rationale,
        distractorNotes: q.distractorRationales
      }));
    }
    const paper = pastPaper ?? PAST_EXAMS[0];
    return paper.questions.map((q) => ({
      key: `past-${paper.id}-${q.number}`,
      anchorId: `past-${paper.id}-q${q.number}`,
      number: q.number,
      chapterRef: q.chapterRef,
      topicTag: q.topicTag,
      question: q.question,
      codeSnippet: q.codeSnippet,
      options: q.options,
      correctAnswer: q.correctAnswer,
      explanation: q.explanation,
      distractorNotes: q.distractorNotes,
      pageInPdf: q.pageInPdf
    }));
  }, [selectedExamId, pastPaper]);

  useEffect(() => {
    if (!timerRunning || mode !== 'timed' || timedSubmitted[examMeta.id]) return;
    const id = window.setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, mode, timedSubmitted, examMeta.id]);

  const currentStudyMap = studyAnswers[examMeta.id] ?? {};
  const currentTimedMap = timedAnswers[examMeta.id] ?? {};
  const isTimedDone = !!timedSubmitted[examMeta.id];

  const handleSelectExam = (id: ExamPickerId) => {
    onSelectExamId(id);
    setTimerRunning(false);
    setChapterFilter('all');
    setTimedFilterMissed(false);
    const dur = id === 'created-exam' ? 40 : 90;
    setSecondsLeft(dur * 60);
  };

  const handleStudyPick = (qNum: number, letter: OptionLetter) => {
    setStudyAnswers((prev) => ({
      ...prev,
      [examMeta.id]: { ...(prev[examMeta.id] ?? {}), [qNum]: letter }
    }));
  };

  const handleTimedPick = (qNum: number, letter: OptionLetter) => {
    if (isTimedDone) return;
    setTimedAnswers((prev) => ({
      ...prev,
      [examMeta.id]: { ...(prev[examMeta.id] ?? {}), [qNum]: letter }
    }));
  };

  const submitTimedExam = () => {
    const score = normalizedQuestions.reduce(
      (acc, q) => (currentTimedMap[q.number] === q.correctAnswer ? acc + 1 : acc),
      0
    );
    setTimedSubmitted((prev) => ({ ...prev, [examMeta.id]: true }));
    setTimerRunning(false);
    onRecordBestScore(examMeta.id, score);
  };

  const resetTimedExam = () => {
    setTimedAnswers((prev) => ({ ...prev, [examMeta.id]: {} }));
    setTimedSubmitted((prev) => ({ ...prev, [examMeta.id]: false }));
    setTimedFilterMissed(false);
    setSecondsLeft(examMeta.durationMinutes * 60);
    setTimerRunning(false);
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const timedScore = useMemo(() => {
    return normalizedQuestions.reduce(
      (acc, q) => (currentTimedMap[q.number] === q.correctAnswer ? acc + 1 : acc),
      0
    );
  }, [normalizedQuestions, currentTimedMap]);

  const timedAnsweredCount = Object.keys(currentTimedMap).length;

  const displayedStudyQuestions = useMemo(() => {
    if (chapterFilter === 'all') return normalizedQuestions;
    return normalizedQuestions.filter((q) => q.chapterRef === chapterFilter);
  }, [normalizedQuestions, chapterFilter]);

  const displayedTimedQuestions = useMemo(() => {
    if (!isTimedDone || !timedFilterMissed) return normalizedQuestions;
    return normalizedQuestions.filter((q) => currentTimedMap[q.number] !== q.correctAnswer);
  }, [normalizedQuestions, isTimedDone, timedFilterMissed, currentTimedMap]);

  const pickerCards: { id: ExamPickerId; label: string; sub: string; meta: string }[] = [
    {
      id: 'exam-2',
      label: 'Past Exam · Nov 26, 2026',
      sub: 'Official Questionnaire No. 00 (1-to-1)',
      meta: '75 Questions · Ch. 1–3'
    },
    {
      id: 'exam-3',
      label: 'Past Exam · Dec 18, 2025',
      sub: 'Official Questionnaire No. 00 (1-to-1)',
      meta: '50 Questions · Ch. 1–3'
    },
    {
      id: 'created-exam',
      label: 'Created Mock Exam · Chapters 1–3',
      sub: 'Styled After Past Exams · Balanced Choices',
      meta: '25 Questions · 40 min'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Exams Header */}
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div
              className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
                examMeta.isOfficialPast
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-700 dark:text-amber-400'
              }`}
            >
              {examMeta.isOfficialPast ? <ShieldCheck className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
              {examMeta.isOfficialPast
                ? 'Official Past Exam Archive · Exact 1-to-1 Copy'
                : 'Created Mock Exam · Balanced Exam-Style Practice'}
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
              {examMeta.title}
            </h1>
            <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 mt-1.5">
              {examMeta.subtitle} · <span className="tabular-nums font-medium">{examMeta.totalQuestions} Questions</span>
            </p>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-2 max-w-3xl">{examMeta.description}</p>
          </div>

          {examMeta.isOfficialPast && (
            <button
              type="button"
              onClick={() =>
                onOpenExamPdf(
                  selectedExamId === 'exam-2' ? 'exam2' : 'exam3',
                  1,
                  examMeta.title
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-xs font-semibold text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-[#2f3034] whitespace-nowrap"
            >
              <FileText className="w-4 h-4" /> View Original Exam PDF
            </button>
          )}
        </div>

        {/* Exam Picker Below Header */}
        <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-3">
          <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Select Exam Paper
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
            {pickerCards.map((card) => {
              const active = selectedExamId === card.id;
              const best = bestScores[card.id];
              const total = card.id === 'exam-2' ? 75 : card.id === 'exam-3' ? 50 : 25;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => handleSelectExam(card.id)}
                  className={`text-left rounded-xl border p-3.5 transition-colors ${
                    active
                      ? 'border-neutral-900 dark:border-neutral-200 bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                      : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#121315] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#242528]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-semibold">{card.label}</span>
                    {best !== undefined && (
                      <span
                        className={`text-[11px] font-mono font-bold tabular-nums ${
                          active ? 'text-emerald-300 dark:text-emerald-700' : 'text-emerald-700 dark:text-emerald-400'
                        }`}
                      >
                        Best {best}/{total}
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-[11px] mt-1 ${
                      active ? 'text-neutral-300 dark:text-neutral-700' : 'text-neutral-500 dark:text-neutral-400'
                    }`}
                  >
                    {card.sub} · {card.meta}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Exam Interaction Mode Switcher */}
          <div className="pt-2 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'study' as const, label: 'Study & Instant Check' },
                { id: 'timed' as const, label: 'Timed Exam Simulator' },
                { id: 'answer-key' as const, label: 'Complete Answer Key' }
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => {
                    setMode(m.id);
                    if (m.id === 'timed' && !isTimedDone) setTimerRunning(true);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    mode === m.id
                      ? 'bg-emerald-700 dark:bg-emerald-600 text-white'
                      : 'border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-[#242528]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {mode === 'study' && (
              <div className="flex flex-wrap items-center gap-1.5">
                {(['all', 1, 2, 3] as const).map((f) => (
                  <button
                    key={String(f)}
                    type="button"
                    onClick={() => setChapterFilter(f)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
                      chapterFilter === f
                        ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                        : 'bg-neutral-100 dark:bg-[#242528] text-neutral-600 dark:text-neutral-300'
                    }`}
                  >
                    {f === 'all' ? 'All Ch.' : `Ch. ${f}`}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mode: Study & Instant Check */}
      {mode === 'study' && (
        <div className="space-y-4">
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-neutral-600 dark:text-neutral-300 tabular-nums">
              Answered <strong className="font-semibold">{Object.keys(currentStudyMap).length}</strong> /{' '}
              {examMeta.totalQuestions} · Click any choice to verify immediately
            </div>
            <div className="flex items-center gap-2">
              {Object.keys(currentStudyMap).length > 0 && (
                <button
                  type="button"
                  onClick={() => setStudyAnswers((prev) => ({ ...prev, [examMeta.id]: {} }))}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-[#242528] whitespace-nowrap"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Reset Picks
                </button>
              )}
              <button
                type="button"
                onClick={() => setRevealAllStudy((r) => !r)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold whitespace-nowrap"
              >
                {revealAllStudy ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {revealAllStudy ? 'Hide Unanswered Keys' : 'Reveal All Answers'}
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {displayedStudyQuestions.map((q) => {
              const picked = currentStudyMap[q.number];
              const showKey = !!picked || revealAllStudy;
              const isFocus =
                (examMeta.isOfficialPast && focusedQuestionNumber === q.number) || highlightAnchorId === q.anchorId;

              return (
                <div
                  key={q.key}
                  id={q.anchorId}
                  className={`rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-4 sm:p-5 ${
                    isFocus ? 'search-highlight-flash ring-2 ring-emerald-500' : ''
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 tabular-nums">
                      Question {q.number} · [1 pt] · {q.topicTag} · Ch. {q.chapterRef}
                    </span>
                    {q.pageInPdf && (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenExamPdf(
                            selectedExamId === 'exam-2' ? 'exam2' : 'exam3',
                            q.pageInPdf,
                            `${examMeta.title} — Q${q.number}`
                          )
                        }
                        className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 hover:underline whitespace-nowrap"
                      >
                        PDF p.{q.pageInPdf}
                      </button>
                    )}
                  </div>

                  <p className="text-sm sm:text-[15px] font-medium text-neutral-900 dark:text-neutral-100 leading-relaxed">
                    {q.question}
                  </p>

                  {q.codeSnippet && (
                    <pre className="mt-3 p-3 rounded-xl bg-[#111214] border border-neutral-800 text-neutral-100 text-xs font-mono overflow-x-auto leading-relaxed">
                      <code>{q.codeSnippet}</code>
                    </pre>
                  )}

                  <div className="mt-3.5 grid grid-cols-1 gap-2">
                    {OPTION_LETTERS.map((letter) => {
                      const isPicked = picked === letter;
                      const isCorrect = q.correctAnswer === letter;
                      let cls =
                        'border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#121315] hover:bg-neutral-100 dark:hover:bg-[#242528] text-neutral-800 dark:text-neutral-200';
                      if (showKey && isCorrect) {
                        cls =
                          'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/45 text-emerald-950 dark:text-emerald-100';
                      } else if (isPicked && !isCorrect) {
                        cls =
                          'border-rose-500 bg-rose-50 dark:bg-rose-950/45 text-rose-950 dark:text-rose-100';
                      }
                      return (
                        <button
                          key={letter}
                          type="button"
                          onClick={() => handleStudyPick(q.number, letter)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 transition-colors ${cls}`}
                        >
                          <span className="font-mono font-bold shrink-0">{letter})</span>
                          <span className="flex-1 leading-snug break-words">{q.options[letter]}</span>
                          {showKey && isCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          )}
                          {isPicked && !isCorrect && (
                            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {showKey && (
                    <div className="mt-3.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#121315] p-3.5 text-xs space-y-2">
                      <div>
                        <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                          Correct Answer ({q.correctAnswer}):
                        </span>{' '}
                        <span className="text-neutral-700 dark:text-neutral-300 leading-relaxed">{q.explanation}</span>
                      </div>
                      {Object.entries(q.distractorNotes).length > 0 && (
                        <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 space-y-1 text-neutral-600 dark:text-neutral-400">
                          {OPTION_LETTERS.filter((l) => l !== q.correctAnswer && q.distractorNotes[l]).map((l) => (
                            <div key={l}>
                              <strong className="font-mono text-neutral-700 dark:text-neutral-300">{l}:</strong>{' '}
                              {q.distractorNotes[l]}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mode: Timed Exam Simulator */}
      {mode === 'timed' && (
        <div className="space-y-4">
          <div className="sticky top-16 z-20 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-[#1a1a1c]/95 backdrop-blur-sm px-4 py-3 flex flex-wrap items-center justify-between gap-3 shadow-xs">
            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1.5 font-mono text-sm font-bold text-neutral-900 dark:text-neutral-100 tabular-nums">
                <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                {formatTimer(secondsLeft)}
              </div>
              <span className="text-xs text-neutral-600 dark:text-neutral-400 tabular-nums">
                {timedAnsweredCount}/{examMeta.totalQuestions} answered
              </span>
              {bestScores[examMeta.id] !== undefined && (
                <span className="text-xs font-medium text-emerald-700 dark:text-emerald-400 tabular-nums">
                  Best: {bestScores[examMeta.id]}/{examMeta.totalQuestions}
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {!isTimedDone ? (
                <>
                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-700 dark:text-neutral-200 whitespace-nowrap"
                  >
                    {timerRunning ? 'Pause Timer' : 'Resume Timer'}
                  </button>
                  <button
                    type="button"
                    onClick={submitTimedExam}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap"
                  >
                    Submit &amp; Grade Exam
                  </button>
                </>
              ) : (
                <>
                  <span className="text-xs font-bold text-neutral-900 dark:text-neutral-100 tabular-nums">
                    Score: {timedScore}/{examMeta.totalQuestions} ({Math.round((timedScore / examMeta.totalQuestions) * 100)}%)
                  </span>
                  <button
                    type="button"
                    onClick={() => setTimedFilterMissed((m) => !m)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                      timedFilterMissed
                        ? 'bg-rose-600 text-white'
                        : 'border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-200'
                    }`}
                  >
                    {timedFilterMissed ? 'Showing Missed Only' : 'Filter Missed Questions'}
                  </button>
                  <button
                    type="button"
                    onClick={resetTimedExam}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Retake
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="space-y-4">
            {displayedTimedQuestions.map((q) => {
              const picked = currentTimedMap[q.number];
              return (
                <div
                  key={q.key}
                  className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-4 sm:p-5"
                >
                  <div className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 tabular-nums mb-2">
                    Question {q.number} of {examMeta.totalQuestions}
                  </div>
                  <p className="text-sm sm:text-[15px] font-medium text-neutral-900 dark:text-neutral-100 leading-relaxed">
                    {q.question}
                  </p>
                  {q.codeSnippet && (
                    <pre className="mt-3 p-3 rounded-xl bg-[#111214] border border-neutral-800 text-neutral-100 text-xs font-mono overflow-x-auto leading-relaxed">
                      <code>{q.codeSnippet}</code>
                    </pre>
                  )}
                  <div className="mt-3 grid grid-cols-1 gap-2">
                    {OPTION_LETTERS.map((letter) => {
                      const isPicked = picked === letter;
                      const isCorrect = q.correctAnswer === letter;
                      let cls = isPicked
                        ? 'border-neutral-900 dark:border-neutral-200 bg-neutral-100 dark:bg-[#28292c] text-neutral-950 dark:text-neutral-50'
                        : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#121315] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#242528]';
                      if (isTimedDone) {
                        if (isCorrect) {
                          cls =
                            'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/45 text-emerald-950 dark:text-emerald-100';
                        } else if (isPicked && !isCorrect) {
                          cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/45 text-rose-950 dark:text-rose-100';
                        }
                      }
                      return (
                        <button
                          key={letter}
                          type="button"
                          disabled={isTimedDone}
                          onClick={() => handleTimedPick(q.number, letter)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm flex items-start gap-2.5 transition-colors ${cls}`}
                        >
                          <span className="font-mono font-bold shrink-0">{letter})</span>
                          <span className="flex-1 leading-snug break-words">{q.options[letter]}</span>
                        </button>
                      );
                    })}
                  </div>
                  {isTimedDone && (
                    <div className="mt-3 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#121315] p-3 text-xs text-neutral-700 dark:text-neutral-300">
                      <strong className="text-emerald-700 dark:text-emerald-400">Answer {q.correctAnswer}:</strong>{' '}
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Mode: Complete Verified Answer Key */}
      {mode === 'answer-key' && (
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] overflow-hidden">
          <div className="px-5 py-4 border-b border-neutral-100 dark:border-neutral-800 flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
            <h2 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
              Complete Verified Answer Key ({examMeta.totalQuestions} Questions)
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-neutral-50 dark:bg-[#141517] border-b border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">
                  <th className="py-2.5 px-4 w-16">#</th>
                  <th className="py-2.5 px-4 w-20">Key</th>
                  <th className="py-2.5 px-4 w-48">Topic</th>
                  <th className="py-2.5 px-4">Verified Rationale</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800 text-xs">
                {normalizedQuestions.map((q) => (
                  <tr key={q.key} className="align-top hover:bg-neutral-50/70 dark:hover:bg-[#222326]">
                    <td className="py-3 px-4 font-mono font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">
                      {q.number}
                    </td>
                    <td className="py-3 px-4 font-mono font-bold text-emerald-700 dark:text-emerald-400">
                      {q.correctAnswer}
                    </td>
                    <td className="py-3 px-4 text-neutral-600 dark:text-neutral-300">{q.topicTag}</td>
                    <td className="py-3 px-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
                      <span className="font-medium text-neutral-900 dark:text-neutral-100">{q.options[q.correctAnswer]}</span>
                      {' — '}
                      {q.explanation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
