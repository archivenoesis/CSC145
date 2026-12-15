export type AppTab = 'overview' | 'lesson' | 'laboratory' | 'quick-sheet' | 'exams';

export type ChapterNumber = 1 | 2 | 3;

export interface DefinitionEntry {
  term: string;
  symbol?: string;
  meaning: string;
}

export interface FormulaBlock {
  label: string;
  expression: string;
  variables: { symbol: string; meaning: string }[];
  notes?: string;
}

export interface WalkthroughStep {
  title: string;
  whatHappens: string;
  whyItWorks: string;
  snapshot?: string;
}

export interface WorkedWalkthrough {
  id: string;
  sectionId: string;
  title: string;
  prompt: string;
  initialSetup: string;
  steps: WalkthroughStep[];
  finalAnswer: string;
}

export type DiagramId =
  | 'eval-criteria-triangle'
  | 'von-neumann'
  | 'layered-vm'
  | 'compilation-pipeline'
  | 'interpretation-vs-hybrid'
  | 'lisp-list-nodes'
  | 'language-genealogy'
  | 'chomsky-hierarchy'
  | 'parse-tree-ambiguous'
  | 'precedence-parse-tree'
  | 'dangling-else-trees'
  | 'decorated-attribute-tree'
  | 'denotational-mbin'
  | 'operational-stack-machine'
  | 'axiomatic-hoare-loop';

export type SimulationId =
  | 'fetch-execute-sim'
  | 'derivation-parse-sim'
  | 'attribute-decorator-sim'
  | 'wp-loop-sim'
  | 'stack-machine-sim';

export interface ContentBlock {
  id: string;
  heading: string;
  kind: 'intuition' | 'mechanics' | 'derivation' | 'edge-cases' | 'exam-trap';
  paragraphs: string[];
  codeBlock?: {
    caption?: string;
    code: string;
  };
  definitions?: DefinitionEntry[];
  formulas?: FormulaBlock[];
}

export interface TextbookSection {
  id: string;
  chapter: ChapterNumber;
  number: string;
  title: string;
  bookPage: number;
  pdfPage: number;
  summary: string;
  blocks: ContentBlock[];
  diagramId?: DiagramId;
  diagramCaption?: string;
  secondaryDiagramId?: DiagramId;
  secondaryDiagramCaption?: string;
  simulationId?: SimulationId;
  walkthroughs: WorkedWalkthrough[];
  relatedComparisonIds: string[];
}

export interface TextbookChapter {
  number: ChapterNumber;
  title: string;
  subtitle: string;
  bookPageStart: number;
  bookPageEnd: number;
  pdfPageStart: number;
  pdfPageEnd: number;
  overview: string;
  sections: TextbookSection[];
}

export interface ComparisonCell {
  id: string;
  text: string;
  analogyTitle: string;
  analogyBody: string;
  takeaway: string;
}

export interface ComparisonRow {
  criterion: string;
  cells: ComparisonCell[];
}

export interface ComparisonTable {
  id: string;
  title: string;
  chapterRefs: ChapterNumber[];
  sectionRefIds: string[];
  columns: string[];
  literalDifference: string;
  examWatchOut: string;
  rows: ComparisonRow[];
}

export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export interface PastExamQuestion {
  number: number;
  pageInPdf: number;
  question: string;
  codeSnippet?: string;
  options: Record<OptionLetter, string>;
  correctAnswer: OptionLetter;
  explanation: string;
  distractorNotes: Partial<Record<OptionLetter, string>>;
  topicTag: string;
  chapterRef: ChapterNumber;
}

export interface PastExamPaper {
  id: 'exam-1' | 'exam-2' | 'exam-3';
  title: string;
  course: string;
  dateLabel: string;
  timeAndRoom: string;
  questionnaireCode: string;
  pdfPath: string;
  totalQuestions: number;
  durationMinutes: number;
  instructions: string[];
  questions: PastExamQuestion[];
}

export interface CreatedMcqQuestion {
  id: string;
  chapter: ChapterNumber;
  sectionId: string;
  topic: string;
  difficulty: 'Core' | 'Applied' | 'Exam-Hard';
  question: string;
  codeSnippet?: string;
  options: Record<OptionLetter, string>;
  correctAnswer: OptionLetter;
  rationale: string;
  distractorRationales: Partial<Record<OptionLetter, string>>;
}

export interface EssayDiagramPrompt {
  id: string;
  chapter: ChapterNumber;
  sectionId: string;
  title: string;
  prompt: string;
  type: 'Short Essay' | 'Diagram & Derivation';
  rubricPoints: { criterion: string; points: number; expectation: string }[];
  modelAnswer: string;
}

export interface SearchResultItem {
  id: string;
  kind: 'section' | 'block' | 'definition' | 'comparison' | 'walkthrough' | 'past-exam' | 'practice';
  title: string;
  subtitle: string;
  snippet: string;
  targetTab: AppTab;
  chapter?: ChapterNumber;
  sectionId?: string;
  anchorId?: string;
  comparisonId?: string;
  examId?: 'exam-1' | 'exam-2' | 'exam-3';
  questionNumber?: number;
}
