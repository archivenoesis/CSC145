import React, { useEffect, useMemo, useState } from 'react';
import {
  Binary,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Eye,
  EyeOff,
  FlaskConical,
  GitBranch,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  SkipBack,
  SkipForward,
  Sparkles,
  Terminal,
  XCircle
} from 'lucide-react';
import { ESSAY_DIAGRAM_PROMPTS } from '../data/practiceBank';
import { ConceptDiagram } from './diagrams/ConceptDiagram';
import {
  buildExperimentExprTrees,
  compileAndRunL1,
  computeSymbolicWp,
  expandEbnfToBnf,
  generateSampleSentences,
  layoutSvgTree,
  parseBnfText,
  runConcreteWpCheck,
  testCfgMembership,
  type DerivationTreeNode
} from '../utils/labEngines';

interface LaboratoryViewProps {
  completedLabIds: string[];
  onToggleLabComplete: (labId: string) => void;
  onMarkLabComplete: (labId: string) => void;
  highlightAnchorId?: string | null;
}

type LabModuleId =
  | 'lab-grammar-sandbox'
  | 'lab-bnf-ebnf'
  | 'lab-parse-tree'
  | 'lab-attribute-grammar'
  | 'lab-stack-bin'
  | 'lab-wp-hoare';

interface LabMeta {
  id: LabModuleId;
  shortTitle: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

const LAB_MODULES: LabMeta[] = [
  {
    id: 'lab-grammar-sandbox',
    shortTitle: '1. CFG Playground',
    title: 'Interactive BNF / CFG Sandbox & Parse Tree Visualizer',
    subtitle: 'Write or edit BNF grammars, generate sample sentences, and trace Earley derivations on any test string.',
    icon: <Terminal className="w-3.5 h-3.5" />
  },
  {
    id: 'lab-bnf-ebnf',
    shortTitle: '2. BNF ↔ EBNF',
    title: 'BNF vs. EBNF Live Equivalence & Fuzzer Workbench',
    subtitle: 'Edit BNF and EBNF grammars side-by-side, inspect desugared rules, and fuzz for counterexamples.',
    icon: <Sparkles className="w-3.5 h-3.5" />
  },
  {
    id: 'lab-parse-tree',
    shortTitle: '3. Parse Trees',
    title: 'Expression Precedence, Associativity & Ambiguity Explorer',
    subtitle: 'Type any arithmetic expression, toggle stratification & associativity rules, and inspect live SVG parse trees.',
    icon: <GitBranch className="w-3.5 h-3.5" />
  },
  {
    id: 'lab-attribute-grammar',
    shortTitle: '4. Attribute Rules',
    title: 'Interactive Attribute Grammar & Type-Coercion Workbench',
    subtitle: 'Modify symbol-table declarations, expressions, and coercion policies to inspect intrinsic/inherited/synthesized attributes.',
    icon: <ShieldCheck className="w-3.5 h-3.5" />
  },
  {
    id: 'lab-stack-bin',
    shortTitle: '5. L1 Stack VM',
    title: 'Live While / L1 Compiler, Stack Machine & M_bin Workbench',
    subtitle: 'Write real L1 code (`:=`, `while`, `repeat-until`, `if-else`), watch opcodes execute, and trace M_bin.',
    icon: <Cpu className="w-3.5 h-3.5" />
  },
  {
    id: 'lab-wp-hoare',
    shortTitle: '6. Hoare & WP',
    title: 'Symbolic Weakest Precondition & Loop Invariant Playground',
    subtitle: 'Enter custom assignments and postconditions to compute symbolic backward WP, test concrete inputs, and trace loops.',
    icon: <Calculator className="w-3.5 h-3.5" />
  }
];

/* Reusable Crisp SVG Tree Renderer */
const SvgDerivationTree: React.FC<{ tree: DerivationTreeNode; title?: string }> = ({ tree, title }) => {
  const { nodes, height } = useMemo(() => layoutSvgTree(tree, 640, 26, 56), [tree]);
  return (
    <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] p-3">
      {title && <div className="text-[11px] font-semibold text-neutral-600 dark:text-neutral-400 mb-2">{title}</div>}
      <svg viewBox={`0 0 640 ${height}`} className="w-full h-auto max-h-80 select-none">
        {nodes.map((n) =>
          n.parentX !== undefined && n.parentY !== undefined ? (
            <line
              key={`edge-${n.id}`}
              x1={n.parentX}
              y1={n.parentY + 12}
              x2={n.x}
              y2={n.y - 12}
              className="stroke-neutral-400 dark:stroke-neutral-600"
              strokeWidth="1.5"
            />
          ) : null
        )}
        {nodes.map((n) => {
          const boxW = Math.max(30, n.label.length * 7.5 + 14);
          return (
            <g key={`node-${n.id}`}>
              <rect
                x={n.x - boxW / 2}
                y={n.y - 12}
                width={boxW}
                height={24}
                rx={n.isTerminal ? 6 : 12}
                className={
                  n.isTerminal
                    ? 'fill-emerald-50 dark:fill-emerald-950/70 stroke-emerald-600 dark:stroke-emerald-500'
                    : 'fill-white dark:fill-[#1f2024] stroke-neutral-400 dark:stroke-neutral-600'
                }
                strokeWidth="1.4"
              />
              <text
                x={n.x}
                y={n.y + 4}
                textAnchor="middle"
                className={`text-[11px] font-mono font-semibold ${
                  n.isTerminal ? 'fill-emerald-900 dark:fill-emerald-200' : 'fill-neutral-900 dark:fill-neutral-100'
                }`}
              >
                {n.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

/* Presets */
const CFG_PRESETS = [
  {
    label: 'Even Zeros (Exam 2 Q30)',
    grammar: `<S> ::= 1<S> | 0<A>0<S> | e\n<A> ::= 1<A> | e`,
    sample: '10101'
  },
  {
    label: 'Non-Palindromes (Exam 3 Q5)',
    grammar: `<N> ::= 0<A>1 | 1<A>0 | 0<N>0 | 1<N>1\n<A> ::= 0<A> | 1<A> | e`,
    sample: '0010'
  },
  {
    label: '0^a 1^b 0^c, a+c=b (Exam 3 Q6)',
    grammar: `<S> ::= <T><U>\n<T> ::= 0<T>1 | e\n<U> ::= 1<U>0 | e`,
    sample: '0110'
  },
  {
    label: 'Balanced Parentheses',
    grammar: `<P> ::= (<P>)<P> | e`,
    sample: '(()())'
  },
  {
    label: 'Simple Arithmetic',
    grammar: `<expr> ::= <expr> + <term> | <term>\n<term> ::= <term> * <factor> | <factor>\n<factor> ::= a | b | c | (<expr>)`,
    sample: 'a+b*c'
  }
];

const BNF_EBNF_PRESETS = [
  {
    label: 'Matched a^n b^n vs Trap {a}{b}',
    bnf: `<S> ::= a <S> b | e`,
    ebnf: `<S> ::= {a}{b}`
  },
  {
    label: 'Addition List (Equivalent)',
    bnf: `<E> ::= <E> + a | a`,
    ebnf: `<E> ::= a {+ a}`
  },
  {
    label: '0-or-1 Else vs Infinite Else',
    bnf: `<I> ::= if b then s | if b then s else s`,
    ebnf: `<I> ::= if b then s [else s]`
  }
];

const L1_PRESETS = [
  {
    label: 'While Loop Counter',
    code: `while x < y do\n  s := s + x;\n  x := x + 1\nend`,
    mem: { x: 1, y: 5, s: 0, z: 0 }
  },
  {
    label: 'Repeat-Until Desugaring',
    code: `repeat\n  x := x + 1;\n  s := s + 10\nuntil x >= y`,
    mem: { x: 1, y: 4, s: 0, z: 0 }
  },
  {
    label: '3-Step Swap (Exam 2 Q74)',
    code: `z := x;\nx := y;\ny := z`,
    mem: { x: 7, y: 19, s: 0, z: 0 }
  },
  {
    label: 'If-Then-Else Branch',
    code: `if x < y then\n  z := y - x\nelse\n  z := x - y\nend`,
    mem: { x: 3, y: 11, s: 0, z: 0 }
  }
];

export const LaboratoryView: React.FC<LaboratoryViewProps> = ({
  completedLabIds,
  onToggleLabComplete,
  onMarkLabComplete,
  highlightAnchorId
}) => {
  const initialTab: LabModuleId = highlightAnchorId?.startsWith('essay-') ? 'lab-wp-hoare' : 'lab-grammar-sandbox';
  const [activeLab, setActiveLab] = useState<LabModuleId>(initialTab);

  /* ---------------- Lab 1: CFG Playground ---------------- */
  const [cfgText, setCfgText] = useState(CFG_PRESETS[0].grammar);
  const [cfgTestInput, setCfgTestInput] = useState(CFG_PRESETS[0].sample);
  const [generatedSamples, setGeneratedSamples] = useState<string[]>([]);

  const parsedCfg = useMemo(() => parseBnfText(cfgText), [cfgText]);
  const cfgRecognition = useMemo(() => testCfgMembership(cfgTestInput, parsedCfg), [cfgTestInput, parsedCfg]);

  /* ---------------- Lab 2: BNF <-> EBNF Fuzzer ---------------- */
  const [cmpBnfText, setCmpBnfText] = useState(BNF_EBNF_PRESETS[0].bnf);
  const [cmpEbnfText, setCmpEbnfText] = useState(BNF_EBNF_PRESETS[0].ebnf);
  const [probeString, setProbeString] = useState('aaab');
  const [fuzzResult, setFuzzResult] = useState<{
    tested: number;
    bnfOnly: string[];
    ebnfOnly: string[];
    both: string[];
  } | null>(null);

  const parsedCmpBnf = useMemo(() => parseBnfText(cmpBnfText), [cmpBnfText]);
  const parsedCmpEbnf = useMemo(() => expandEbnfToBnf(cmpEbnfText), [cmpEbnfText]);
  const bnfProbe = useMemo(() => testCfgMembership(probeString, parsedCmpBnf), [probeString, parsedCmpBnf]);
  const ebnfProbe = useMemo(() => testCfgMembership(probeString, parsedCmpEbnf), [probeString, parsedCmpEbnf]);

  const runEquivalenceFuzzer = () => {
    const pool = new Set<string>(['', 'a', 'b', 'ab', 'ba', 'aab', 'abb', 'aabb', 'aaab', 'abbb', 'aaabbb', 'a+a', 'a+a+a', 'if b then s', 'if b then s else s', 'if b then s else s else s']);
    generateSampleSentences(parsedCmpBnf, 35).forEach((s) => pool.add(s === 'ε' ? '' : s));
    generateSampleSentences(parsedCmpEbnf, 35).forEach((s) => pool.add(s === 'ε' ? '' : s));

    const bnfOnly: string[] = [];
    const ebnfOnly: string[] = [];
    const both: string[] = [];
    let tested = 0;

    for (const candidate of pool) {
      tested++;
      const inBnf = testCfgMembership(candidate, parsedCmpBnf).accepted;
      const inEbnf = testCfgMembership(candidate, parsedCmpEbnf).accepted;
      const label = candidate === '' ? 'ε' : candidate;
      if (inBnf && !inEbnf) bnfOnly.push(label);
      else if (!inBnf && inEbnf) ebnfOnly.push(label);
      else if (inBnf && inEbnf) both.push(label);
    }
    setFuzzResult({ tested, bnfOnly: bnfOnly.slice(0, 8), ebnfOnly: ebnfOnly.slice(0, 8), both: both.slice(0, 8) });
    onMarkLabComplete('lab-bnf-ebnf');
  };

  /* ---------------- Lab 3: Expression Parse Tree Explorer ---------------- */
  const [exprInput, setExprInput] = useState('A + B * C ** D');
  const [stratified, setStratified] = useState(true);
  const [minusAssoc, setMinusAssoc] = useState<'left' | 'right'>('left');
  const [expAssoc, setExpAssoc] = useState<'right' | 'left'>('right');
  const [showDanglingCompare, setShowDanglingCompare] = useState(false);

  const exprTreesResult = useMemo(
    () => buildExperimentExprTrees(exprInput, { stratified, minusAssoc, expAssoc }),
    [exprInput, stratified, minusAssoc, expAssoc]
  );

  /* ---------------- Lab 4: Attribute Grammar Workbench ---------------- */
  const [symTable, setSymTable] = useState<Record<string, 'int' | 'real'>>({ A: 'real', B: 'int', C: 'int' });
  const [attrLhs, setAttrLhs] = useState<'A' | 'B' | 'C'>('A');
  const [attrOp1, setAttrOp1] = useState<'A' | 'B' | 'C'>('B');
  const [attrOp2, setAttrOp2] = useState<'A' | 'B' | 'C'>('C');
  const [attrOperator, setAttrOperator] = useState<'+' | '*'>('+');
  const [allowWidening, setAllowWidening] = useState<boolean>(false);

  const expectedType = symTable[attrLhs];
  const actualType: 'int' | 'real' = symTable[attrOp1] === 'int' && symTable[attrOp2] === 'int' ? 'int' : 'real';
  const attrPasses = allowWidening ? !(expectedType === 'int' && actualType === 'real') : actualType === expectedType;

  /* ---------------- Lab 5: Editable L1 Compiler / Stack VM & M_bin ---------------- */
  const [l1Code, setL1Code] = useState(L1_PRESETS[0].code);
  const [l1InitMem, setL1InitMem] = useState<Record<string, number>>(L1_PRESETS[0].mem);
  const [vmStepIdx, setVmStepIdx] = useState(0);
  const [vmPlaying, setVmPlaying] = useState(false);
  const [binInput, setBinInput] = useState('1011');

  const compiledVm = useMemo(() => compileAndRunL1(l1Code, l1InitMem), [l1Code, l1InitMem]);
  const vmTotalSteps = compiledVm.steps.length;
  const activeVmStep = compiledVm.steps[Math.min(vmStepIdx, Math.max(0, vmTotalSteps - 1))];

  useEffect(() => {
    if (!vmPlaying || vmTotalSteps === 0) return;
    const t = window.setInterval(() => {
      setVmStepIdx((prev) => {
        if (prev + 1 >= vmTotalSteps) {
          setVmPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 650);
    return () => window.clearInterval(t);
  }, [vmPlaying, vmTotalSteps]);

  const mBinTrace = useMemo(() => {
    const clean = binInput.replace(/[^01]/g, '').slice(0, 12);
    if (!clean) return { valid: false, steps: [], value: 0 };
    const steps: { prefix: string; formula: string; val: number }[] = [];
    let acc = 0;
    for (let i = 0; i < clean.length; i++) {
      const bit = clean[i];
      const prefix = clean.slice(0, i + 1);
      if (i === 0) {
        acc = bit === '1' ? 1 : 0;
        steps.push({ prefix, formula: `M_bin("${bit}") = ${acc}`, val: acc });
      } else {
        const prevAcc = acc;
        acc = bit === '1' ? 2 * prevAcc + 1 : 2 * prevAcc;
        steps.push({
          prefix,
          formula:
            bit === '1'
              ? `M_bin("${prefix}") = 2 × M_bin("${clean.slice(0, i)}") + 1 = 2(${prevAcc}) + 1 = ${acc}`
              : `M_bin("${prefix}") = 2 × M_bin("${clean.slice(0, i)}") = 2(${prevAcc}) = ${acc}`,
          val: acc
        });
      }
    }
    return { valid: true, steps, value: acc };
  }, [binInput]);

  /* ---------------- Lab 6: Symbolic WP + Concrete State Tester + Loop Invariant ---------------- */
  const [wpProgram, setWpProgram] = useState('x := x + 2;\ny := 3 * x');
  const [wpPost, setWpPost] = useState('y > 12');
  const [concreteEnv, setConcreteEnv] = useState<Record<string, number>>({ x: 3, y: 0, a: 2, b: 3, sum: 0 });
  const [loopTargetX, setLoopTargetX] = useState(4);
  const [loopInitY, setLoopInitY] = useState(1);
  const [loopInvChoice, setLoopInvChoice] = useState<'y <= x' | 'y < x' | 'y == x'>('y <= x');
  const [showProofRubrics, setShowProofRubrics] = useState(Boolean(highlightAnchorId?.startsWith('essay-')));
  const [essayRevealed, setEssayRevealed] = useState<Record<string, boolean>>({});

  const wpAnalysis = useMemo(() => computeSymbolicWp(wpProgram, wpPost), [wpProgram, wpPost]);
  const concreteRun = useMemo(() => runConcreteWpCheck(wpProgram, wpPost, concreteEnv), [wpProgram, wpPost, concreteEnv]);

  // Variables appearing in wpProgram or wpPost for concrete inputs
  const wpDetectedVars = useMemo(() => {
    const matches = `${wpProgram} ${wpPost}`.match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) ?? [];
    return Array.from(new Set(matches)).slice(0, 5);
  }, [wpProgram, wpPost]);

  // Loop invariant obligations live evaluator for `while y <> x do y := y + 1 {y == x}`
  const loopEval = useMemo(() => {
    const checkI = (yVal: number) =>
      loopInvChoice === 'y <= x' ? yVal <= loopTargetX : loopInvChoice === 'y < x' ? yVal < loopTargetX : yVal === loopTargetX;
    const initHolds = checkI(loopInitY);
    const trace: { iter: number; yBefore: number; guardB: boolean; yAfter: number; invAfter: boolean }[] = [];
    let curY = loopInitY;
    for (let it = 0; it < 10 && curY !== loopTargetX; it++) {
      const nextY = curY + 1;
      trace.push({
        iter: it + 1,
        yBefore: curY,
        guardB: curY !== loopTargetX,
        yAfter: nextY,
        invAfter: checkI(nextY)
      });
      curY = nextY;
    }
    const terminated = curY === loopTargetX;
    const exitImpliesQ =
      loopInvChoice === 'y <= x' || loopInvChoice === 'y == x'
        ? true
        : false; // (y < x && y == x) is contradictory, never reached from true loop exit!
    return { initHolds, trace, terminated, finalY: curY, exitImpliesQ };
  }, [loopTargetX, loopInitY, loopInvChoice]);

  const activeMeta = LAB_MODULES.find((l) => l.id === activeLab) ?? LAB_MODULES[0];
  const isLabCompleted = completedLabIds.includes(activeLab);

  return (
    <div className="space-y-6">
      {/* Header + 6-Workbench Picker */}
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <FlaskConical className="w-4 h-4" /> Experimental Laboratory · {completedLabIds.length}/6 Workbenches Explored
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-1">
              {activeMeta.title}
            </h1>
            <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1.5 max-w-3xl">{activeMeta.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => onToggleLabComplete(activeLab)}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
              isLabCompleted
                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                : 'border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2f3034]'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            {isLabCompleted ? 'Explored' : 'Mark Explored'}
          </button>
        </div>

        <div className="mt-5 pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-wrap gap-2">
          {LAB_MODULES.map((m) => {
            const active = activeLab === m.id;
            const done = completedLabIds.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setActiveLab(m.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                    : 'bg-neutral-100 dark:bg-[#242528] text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-[#2f3034]'
                }`}
              >
                {done ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : m.icon}
                {m.shortTitle}
              </button>
            );
          })}
        </div>
      </div>

      {/* ==================================================================== */}
      {/* LAB 1: FREE-EDIT CFG GRAMMAR PLAYGROUND & TREE VISUALIZER            */}
      {/* ==================================================================== */}
      {activeLab === 'lab-grammar-sandbox' && (
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mr-1">Load Preset:</span>
            {CFG_PRESETS.map((p) => (
              <button
                key={p.label}
                type="button"
                onClick={() => {
                  setCfgText(p.grammar);
                  setCfgTestInput(p.sample);
                  setGeneratedSamples([]);
                  onMarkLabComplete('lab-grammar-sandbox');
                }}
                className="px-2.5 py-1 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2f3034]"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left: Grammar Editor + Generator */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Edit BNF Rules (first LHS is Start Symbol; use <code>e</code> for empty string):
                </label>
                <textarea
                  rows={6}
                  value={cfgText}
                  onChange={(e) => {
                    setCfgText(e.target.value);
                    onMarkLabComplete('lab-grammar-sandbox');
                  }}
                  spellCheck={false}
                  className="w-full p-3.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#111214] font-mono text-xs sm:text-sm text-neutral-900 dark:text-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                />
                {parsedCfg.errors.length > 0 && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">{parsedCfg.errors[0]}</p>
                )}
              </div>

              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                    Random Sentence Generator
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setGeneratedSamples(generateSampleSentences(parsedCfg, 6));
                      onMarkLabComplete('lab-grammar-sandbox');
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold"
                  >
                    <RefreshCw className="w-3 h-3" /> Generate 6
                  </button>
                </div>
                {generatedSamples.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {generatedSamples.map((s, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCfgTestInput(s === 'ε' ? '' : s)}
                        className="px-2.5 py-1 rounded-md border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#1e1f23] font-mono text-xs text-neutral-900 dark:text-neutral-100 hover:border-emerald-500"
                      >
                        {s === 'ε' ? 'ε (empty)' : `"${s}"`}
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">
                    Click Generate to sample strings from your current BNF grammar, or click any generated string to parse it.
                  </p>
                )}
              </div>
            </div>

            {/* Right: Live String Parser + Leftmost Derivation + Parse Tree SVG */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Test Any String Against Your Grammar (blank tests empty string <code>e</code>):
                </label>
                <input
                  type="text"
                  value={cfgTestInput}
                  onChange={(e) => {
                    setCfgTestInput(e.target.value);
                    onMarkLabComplete('lab-grammar-sandbox');
                  }}
                  placeholder="Type any string e.g. 10101 or a+b*c"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111214] font-mono text-sm text-neutral-900 dark:text-neutral-100"
                />
              </div>

              <div
                className={`rounded-xl border p-3.5 text-xs ${
                  cfgRecognition.accepted
                    ? 'border-emerald-400 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-950 dark:text-emerald-100'
                    : 'border-rose-400 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30 text-rose-950 dark:text-rose-100'
                }`}
              >
                <div className="font-semibold flex items-center gap-1.5 text-xs sm:text-sm">
                  {cfgRecognition.accepted ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <XCircle className="w-4 h-4 text-rose-500" />
                  )}
                  {cfgRecognition.reason}
                </div>
              </div>

              {cfgRecognition.derivation.length > 0 && (
                <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] p-3.5">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-2">
                    Leftmost Derivation Trace
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                    {cfgRecognition.derivation.map((step, i) => (
                      <React.Fragment key={i}>
                        <span className="px-2 py-1 rounded bg-white dark:bg-[#1c1d20] border border-neutral-200 dark:border-neutral-800">
                          {step}
                        </span>
                        {i < cfgRecognition.derivation.length - 1 && <span className="text-neutral-400">⇒</span>}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}

              {cfgRecognition.tree && <SvgDerivationTree tree={cfgRecognition.tree} title="Live Parse Tree (Derived From Your Rules)" />}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* LAB 2: BNF VS EBNF LIVE EQUIVALENCE & COUNTEREXAMPLE FUZZER          */}
      {/* ==================================================================== */}
      {activeLab === 'lab-bnf-ebnf' && (
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mr-1">Experiments:</span>
              {BNF_EBNF_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setCmpBnfText(p.bnf);
                    setCmpEbnfText(p.ebnf);
                    setFuzzResult(null);
                  }}
                  className="px-2.5 py-1 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2f3034]"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={runEquivalenceFuzzer}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" /> Fuzz &amp; Compare Languages
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                Grammar A (Pure BNF)
              </label>
              <textarea
                rows={4}
                value={cmpBnfText}
                onChange={(e) => {
                  setCmpBnfText(e.target.value);
                  setFuzzResult(null);
                  onMarkLabComplete('lab-bnf-ebnf');
                }}
                spellCheck={false}
                className="w-full p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#111214] font-mono text-xs sm:text-sm text-neutral-900 dark:text-emerald-300"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                Grammar B (EBNF supporting <code>{'{rep}'}</code>, <code>{'[opt]'}</code>, <code>(a|b)</code>)
              </label>
              <textarea
                rows={4}
                value={cmpEbnfText}
                onChange={(e) => {
                  setCmpEbnfText(e.target.value);
                  setFuzzResult(null);
                  onMarkLabComplete('lab-bnf-ebnf');
                }}
                spellCheck={false}
                className="w-full p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#111214] font-mono text-xs sm:text-sm text-neutral-900 dark:text-amber-300"
              />
            </div>
          </div>

          {/* Live String Probe Against Both */}
          <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] p-4 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 shrink-0">
                Test Custom String on Both:
              </label>
              <input
                type="text"
                value={probeString}
                onChange={(e) => {
                  setProbeString(e.target.value);
                  onMarkLabComplete('lab-bnf-ebnf');
                }}
                placeholder="e.g. aaab or a+a+a"
                className="flex-1 px-3 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#1a1a1c] font-mono text-xs sm:text-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div
                className={`p-3 rounded-lg border ${
                  bnfProbe.accepted
                    ? 'border-emerald-500/70 bg-emerald-50/50 dark:bg-emerald-950/25'
                    : 'border-rose-500/70 bg-rose-50/50 dark:bg-rose-950/25'
                }`}
              >
                <span className="font-semibold">Grammar A (BNF):</span> {bnfProbe.accepted ? 'ACCEPTED' : 'REJECTED'}
              </div>
              <div
                className={`p-3 rounded-lg border ${
                  ebnfProbe.accepted
                    ? 'border-emerald-500/70 bg-emerald-50/50 dark:bg-emerald-950/25'
                    : 'border-rose-500/70 bg-rose-50/50 dark:bg-rose-950/25'
                }`}
              >
                <span className="font-semibold">Grammar B (EBNF):</span> {ebnfProbe.accepted ? 'ACCEPTED' : 'REJECTED'}
              </div>
            </div>
          </div>

          {fuzzResult && (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] p-4 space-y-3 text-xs">
              <div className="font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">
                Fuzzer tested {fuzzResult.tested} candidate strings across both grammars:
              </div>
              {fuzzResult.bnfOnly.length === 0 && fuzzResult.ebnfOnly.length === 0 ? (
                <div className="text-emerald-700 dark:text-emerald-400 font-semibold">
                  No mismatches found across {fuzzResult.tested} sample strings — Grammar A and Grammar B matched on every tested case!
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="rounded-lg border border-amber-400/60 bg-amber-50/50 dark:bg-amber-950/20 p-3">
                    <div className="font-semibold text-amber-800 dark:text-amber-300 mb-1">
                      Counterexamples Accepted ONLY by BNF ({fuzzResult.bnfOnly.length})
                    </div>
                    <div className="font-mono">{fuzzResult.bnfOnly.join(', ') || 'None'}</div>
                  </div>
                  <div className="rounded-lg border border-rose-400/60 bg-rose-50/50 dark:bg-rose-950/20 p-3">
                    <div className="font-semibold text-rose-800 dark:text-rose-300 mb-1">
                      Counterexamples Accepted ONLY by EBNF ({fuzzResult.ebnfOnly.length})
                    </div>
                    <div className="font-mono">{fuzzResult.ebnfOnly.join(', ') || 'None'}</div>
                  </div>
                </div>
              )}
              <div className="text-neutral-600 dark:text-neutral-400">
                <span className="font-semibold">Accepted by Both:</span>{' '}
                <span className="font-mono">{fuzzResult.both.join(', ') || 'None'}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================================================================== */}
      {/* LAB 3: LIVE EXPRESSION & DANGLING-ELSE PARSE TREE BUILDER            */}
      {/* ==================================================================== */}
      {activeLab === 'lab-parse-tree' && (
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
            <div className="lg:col-span-5">
              <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                Enter Any Arithmetic Expression (<code>+</code>, <code>-</code>, <code>*</code>, <code>/</code>, <code>**</code>, <code>()</code>):
              </label>
              <input
                type="text"
                value={exprInput}
                onChange={(e) => {
                  setExprInput(e.target.value);
                  onMarkLabComplete('lab-parse-tree');
                }}
                placeholder="e.g. A + B * C ** D"
                className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111214] font-mono text-sm"
              />
            </div>
            <div className="lg:col-span-7 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  setStratified((s) => !s);
                  onMarkLabComplete('lab-parse-tree');
                }}
                className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap ${
                  stratified
                    ? 'bg-emerald-700 text-white'
                    : 'bg-amber-600 text-white'
                }`}
              >
                {stratified ? 'Grammar: Stratified (* > +)' : 'Grammar: Flat Ambiguous (<E> op <E>)'}
              </button>
              <button
                type="button"
                disabled={!stratified}
                onClick={() => setMinusAssoc((a) => (a === 'left' ? 'right' : 'left'))}
                className="px-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-xs font-semibold text-neutral-800 dark:text-neutral-200 disabled:opacity-40 whitespace-nowrap"
              >
                +/- Assoc: {minusAssoc === 'left' ? 'Left-Recursive' : 'Right-Recursive'}
              </button>
              <button
                type="button"
                disabled={!stratified}
                onClick={() => setExpAssoc((a) => (a === 'right' ? 'left' : 'right'))}
                className="px-3 py-2 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-xs font-semibold text-neutral-800 dark:text-neutral-200 disabled:opacity-40 whitespace-nowrap"
              >
                ** Assoc: {expAssoc === 'right' ? 'Right-Recursive' : 'Left-Recursive'}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-neutral-500 dark:text-neutral-400 mr-1">Try Expressions:</span>
            {['A + B * C', '10 - 4 - 2', 'A ** B ** C', '(A + B) * C', 'A + B * C ** D'].map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => {
                  setExprInput(ex);
                  if (ex.includes('(')) setStratified(true);
                  onMarkLabComplete('lab-parse-tree');
                }}
                className="px-2.5 py-1 rounded-md border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] font-mono text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2f3034]"
              >
                {ex}
              </button>
            ))}
          </div>

          {exprTreesResult.error ? (
            <div className="rounded-xl border border-rose-400 bg-rose-50/70 dark:bg-rose-950/30 p-3.5 text-xs text-rose-900 dark:text-rose-200">
              {exprTreesResult.error}
            </div>
          ) : (
            <div className={`grid grid-cols-1 ${exprTreesResult.astTrees.length > 1 ? 'lg:grid-cols-2' : ''} gap-4`}>
              {exprTreesResult.astTrees.map((item, i) => (
                <div key={i} className="space-y-2">
                  <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] px-3.5 py-2 flex items-center justify-between text-xs">
                    <span className="font-semibold text-neutral-700 dark:text-neutral-300">{item.title}</span>
                    <code className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{item.evaluated}</code>
                  </div>
                  <SvgDerivationTree tree={item.tree} />
                </div>
              ))}
            </div>
          )}

          <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800">
            <button
              type="button"
              onClick={() => setShowDanglingCompare((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
            >
              <ChevronDown className={`w-4 h-4 transition-transform ${showDanglingCompare ? 'rotate-180' : ''}`} />
              {showDanglingCompare ? 'Hide Dangling-Else Structural Diagram' : 'Compare Dangling-Else Parse Trees (`<matched>` vs `<unmatched>`)'}
            </button>
            {showDanglingCompare && (
              <ConceptDiagram
                diagramId="dangling-else-trees"
                caption="Ambiguous vs. matched/unmatched resolution for `if c1 then if c2 then s1 else s2`."
              />
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* LAB 4: ATTRIBUTE GRAMMAR SYMBOL TABLE & RULE POLICY WORKBENCH        */}
      {/* ==================================================================== */}
      {activeLab === 'lab-attribute-grammar' && (
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Symbol Table Config */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] p-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  1. Edit Symbol Table Declarations
                </div>
                {(['A', 'B', 'C'] as const).map((v) => (
                  <div key={v} className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-neutral-900 dark:text-neutral-100">var {v} :</span>
                    <div className="flex gap-1.5">
                      {(['int', 'real'] as const).map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => {
                            setSymTable((s) => ({ ...s, [v]: t }));
                            onMarkLabComplete('lab-attribute-grammar');
                          }}
                          className={`px-3 py-1 rounded-lg font-mono text-xs font-semibold ${
                            symTable[v] === t
                              ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                              : 'border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#242528] text-neutral-600 dark:text-neutral-300'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] p-4 space-y-3">
                <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  2. Build Assignment Expression &amp; Policy
                </div>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                  {(['A', 'B', 'C'] as const).map((v) => (
                    <button
                      key={`lhs-${v}`}
                      type="button"
                      onClick={() => setAttrLhs(v)}
                      className={`px-2 py-1 rounded border ${
                        attrLhs === v ? 'bg-emerald-700 text-white border-emerald-700' : 'border-neutral-300 dark:border-neutral-700'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                  <span className="font-bold">=</span>
                  <button
                    type="button"
                    onClick={() => setAttrOp1((o) => (o === 'A' ? 'B' : o === 'B' ? 'C' : 'A'))}
                    className="px-2.5 py-1 rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#242528] font-bold"
                    title="Click to cycle operand 1"
                  >
                    {attrOp1} ({symTable[attrOp1]})
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttrOperator((op) => (op === '+' ? '*' : '+'))}
                    className="px-2.5 py-1 rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#242528] font-bold"
                  >
                    {attrOperator}
                  </button>
                  <button
                    type="button"
                    onClick={() => setAttrOp2((o) => (o === 'A' ? 'B' : o === 'B' ? 'C' : 'A'))}
                    className="px-2.5 py-1 rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#242528] font-bold"
                    title="Click to cycle operand 2"
                  >
                    {attrOp2} ({symTable[attrOp2]})
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setAllowWidening((w) => !w)}
                  className={`w-full px-3 py-2 rounded-lg text-xs font-semibold text-left border transition-colors ${
                    allowWidening
                      ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                      : 'border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#242528] text-neutral-700 dark:text-neutral-300'
                  }`}
                >
                  Semantic Rule Policy: {allowWidening ? 'Widening Allowed (int → real OK)' : 'Strict Sebesta Ex 3.6 (actual == expected)'}
                </button>
              </div>
            </div>

            {/* Right: Live Decorated Tree Output */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] p-4 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-base font-bold text-neutral-900 dark:text-neutral-100">
                    {attrLhs} = {attrOp1} {attrOperator} {attrOp2}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-lg font-mono text-xs font-bold ${
                      attrPasses ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
                    }`}
                  >
                    {attrPasses ? 'STATIC CHECK: PASS' : 'STATIC CHECK: TYPE ERROR'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-3">
                    <div className="text-neutral-500 dark:text-neutral-400">1. Intrinsic Lookups</div>
                    <div className="font-mono mt-1 space-y-0.5 text-neutral-900 dark:text-neutral-100">
                      <div>{'<var>[LHS].actual = '}{symTable[attrLhs]}</div>
                      <div>{'<var>[2].actual = '}{symTable[attrOp1]}</div>
                      <div>{'<var>[3].actual = '}{symTable[attrOp2]}</div>
                    </div>
                  </div>
                  <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/20 p-3">
                    <div className="text-amber-800 dark:text-amber-300 font-semibold">2. Inherited Flow</div>
                    <div className="font-mono mt-1 text-neutral-900 dark:text-neutral-100">
                      {'<expr>.expected_type'}
                      <div className="font-bold">← {expectedType}</div>
                    </div>
                  </div>
                  <div className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/20 p-3">
                    <div className="text-emerald-800 dark:text-emerald-300 font-semibold">3. Synthesized Flow</div>
                    <div className="font-mono mt-1 text-neutral-900 dark:text-neutral-100">
                      {'<expr>.actual_type'}
                      <div className="font-bold">= {actualType}</div>
                    </div>
                  </div>
                </div>

                <div className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
                  <strong>Why:</strong> Rule 2 synthesizes <code className="font-mono">{actualType}</code> because{' '}
                  {symTable[attrOp1] === 'int' && symTable[attrOp2] === 'int'
                    ? 'both operands are int.'
                    : 'at least one operand is real, widening the expression result to real.'}{' '}
                  {attrPasses
                    ? allowWidening && actualType !== expectedType
                      ? 'Widening `int` result into `real` target passes under your widening policy.'
                      : 'Matches expected LHS target type cleanly.'
                    : expectedType === 'int' && actualType === 'real'
                    ? 'Fails predicate: assigning a `real` expression into an `int` variable loses precision (illegal narrowing).'
                    : 'Fails strict Sebesta equality (`int != real`): enable Widening Policy to allow `int` → `real`.'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* LAB 5: EDITABLE L1 / WHILE COMPILER, VM & M_BIN EVALUATOR            */}
      {/* ==================================================================== */}
      {activeLab === 'lab-stack-bin' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {L1_PRESETS.map((pr) => (
                  <button
                    key={pr.label}
                    type="button"
                    onClick={() => {
                      setL1Code(pr.code);
                      setL1InitMem(pr.mem);
                      setVmStepIdx(0);
                      setVmPlaying(false);
                      onMarkLabComplete('lab-stack-bin');
                    }}
                    className="px-2.5 py-1 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2f3034]"
                  >
                    {pr.label}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                {(['x', 'y', 'z', 's'] as const).map((k) => (
                  <label key={k} className="inline-flex items-center gap-1 text-neutral-600 dark:text-neutral-400">
                    <span>{k}:</span>
                    <input
                      type="number"
                      value={l1InitMem[k] ?? 0}
                      onChange={(e) => {
                        setL1InitMem((m) => ({ ...m, [k]: Number(e.target.value) || 0 }));
                        setVmStepIdx(0);
                        setVmPlaying(false);
                      }}
                      className="w-12 px-1.5 py-1 rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111214] font-mono text-xs tabular-nums"
                    />
                  </label>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Source Editor */}
              <div className="lg:col-span-4 space-y-2">
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  L1 / While Source Program:
                </label>
                <textarea
                  rows={8}
                  value={l1Code}
                  onChange={(e) => {
                    setL1Code(e.target.value);
                    setVmStepIdx(0);
                    setVmPlaying(false);
                    onMarkLabComplete('lab-stack-bin');
                  }}
                  spellCheck={false}
                  className="w-full p-3.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#111214] font-mono text-xs sm:text-sm text-neutral-900 dark:text-emerald-300"
                />
                {compiledVm.error && <div className="text-xs text-rose-500">{compiledVm.error}</div>}
              </div>

              {/* Compiled Stack Machine Opcodes */}
              <div className="lg:col-span-4">
                <div className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-2">
                  Compiled Operational Opcodes ({compiledVm.instructions.length})
                </div>
                <div className="max-h-56 overflow-y-auto rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#111214] p-2.5 space-y-1 font-mono text-xs">
                  {compiledVm.instructions.map((inst, idx) => {
                    const isActive = activeVmStep && activeVmStep.pc === idx && activeVmStep.step > 0;
                    return (
                      <div
                        key={idx}
                        className={`px-2 py-1 rounded flex items-center gap-2 ${
                          isActive ? 'bg-emerald-600 text-white font-bold' : 'text-neutral-300'
                        }`}
                      >
                        <span className="text-neutral-500 w-5 tabular-nums">{idx}</span>
                        <span>{inst.text}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Live Stack & Memory State */}
              <div className="lg:col-span-4 space-y-3">
                {activeVmStep && (
                  <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-[#111214] p-4 space-y-3 font-mono text-xs text-neutral-100">
                    <div className="flex items-center justify-between text-neutral-400">
                      <span className="tabular-nums">
                        Step {vmStepIdx} / {Math.max(0, vmTotalSteps - 1)}
                      </span>
                      <span className="text-emerald-400">{activeVmStep.executedText}</span>
                    </div>
                    <div className="rounded-lg bg-[#1a1b1f] p-2.5 border border-neutral-800">
                      <div className="text-[10px] text-neutral-400">OPERAND STACK (top on right)</div>
                      <div className="mt-1 tabular-nums">[{activeVmStep.stack.join(', ') || 'empty'}]</div>
                    </div>
                    <div className="rounded-lg bg-[#1a1b1f] p-2.5 border border-neutral-800">
                      <div className="text-[10px] text-neutral-400">MEMORY CELLS</div>
                      <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 tabular-nums">
                        {Object.entries(activeVmStep.mem).map(([k, v]) => (
                          <span key={k}>
                            {k}={v}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-xs font-sans text-amber-300">{activeVmStep.note}</div>
                  </div>
                )}

                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    disabled={vmStepIdx === 0}
                    onClick={() => { setVmPlaying(false); setVmStepIdx((s) => Math.max(0, s - 1)); }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs disabled:opacity-40"
                  >
                    <SkipBack className="w-3.5 h-3.5" /> Back
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (vmStepIdx >= vmTotalSteps - 1) setVmStepIdx(0);
                      setVmPlaying((p) => !p);
                      onMarkLabComplete('lab-stack-bin');
                    }}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold"
                  >
                    {vmPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {vmPlaying ? 'Pause' : 'Run'}
                  </button>
                  <button
                    type="button"
                    disabled={vmStepIdx >= vmTotalSteps - 1}
                    onClick={() => { setVmPlaying(false); setVmStepIdx((s) => Math.min(vmTotalSteps - 1, s + 1)); }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs disabled:opacity-40"
                  >
                    Step <SkipForward className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => { setVmPlaying(false); setVmStepIdx(0); }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* M_bin Live Trace */}
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Binary className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <h2 className="font-display text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Denotational M_bin Live Recursive Tracer
                </h2>
              </div>
              <span className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                {mBinTrace.valid ? `Result = ${mBinTrace.value} ∈ ℕ` : 'Enter bits'}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={binInput}
                onChange={(e) => {
                  setBinInput(e.target.value.replace(/[^01]/g, '').slice(0, 12));
                  onMarkLabComplete('lab-stack-bin');
                }}
                placeholder="Type any binary string e.g. 10110"
                className="flex-1 min-w-0 px-3 py-2 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111214] font-mono text-sm"
              />
              <button
                type="button"
                onClick={() => setBinInput((Math.floor(Math.random() * 120) + 3).toString(2))}
                className="px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium whitespace-nowrap"
              >
                Random Bits
              </button>
            </div>
            {mBinTrace.valid && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {mBinTrace.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#121315] px-3 py-2 font-mono text-xs text-neutral-800 dark:text-neutral-200 overflow-x-auto"
                  >
                    {st.formula}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* LAB 6: SYMBOLIC WP CALCULATOR, CONCRETE PROBER & LOOP INVARIANT      */}
      {/* ==================================================================== */}
      {activeLab === 'lab-wp-hoare' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Symbolic Backward Substitution Workbench */}
            <div className="lg:col-span-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Symbolic Hoare Assignment Calculus
                </h2>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: 'Seq 1', prog: 'x := x + 2;\ny := 3 * x', post: 'y > 12' },
                    { label: 'Sebesta Ex', prog: 'a := 2 * (b - 1) - 1;\nb := b + 3', post: 'a > 0 && b > 4' },
                    { label: 'Exam 3 Q9', prog: 'k := k + 1', post: 'k > 0' }
                  ].map((pr) => (
                    <button
                      key={pr.label}
                      type="button"
                      onClick={() => {
                        setWpProgram(pr.prog);
                        setWpPost(pr.post);
                        onMarkLabComplete('lab-wp-hoare');
                      }}
                      className="px-2.5 py-1 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-xs font-medium"
                    >
                      {pr.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Statements (`;` or newline):
                  </label>
                  <textarea
                    rows={3}
                    value={wpProgram}
                    onChange={(e) => {
                      setWpProgram(e.target.value);
                      onMarkLabComplete('lab-wp-hoare');
                    }}
                    spellCheck={false}
                    className="w-full p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#111214] font-mono text-xs text-neutral-900 dark:text-amber-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Desired Postcondition {'{ Q }'}:
                  </label>
                  <textarea
                    rows={3}
                    value={wpPost}
                    onChange={(e) => {
                      setWpPost(e.target.value);
                      onMarkLabComplete('lab-wp-hoare');
                    }}
                    spellCheck={false}
                    className="w-full p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#111214] font-mono text-xs text-neutral-900 dark:text-emerald-300"
                  />
                </div>
              </div>

              {wpAnalysis.error ? (
                <div className="text-xs text-rose-500">{wpAnalysis.error}</div>
              ) : (
                <div className="space-y-2.5">
                  <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 text-xs">
                    <div className="font-semibold text-emerald-800 dark:text-emerald-300">
                      Computed Weakest Precondition (Working Backward):
                    </div>
                    <div className="font-mono text-sm font-bold text-neutral-900 dark:text-neutral-50 mt-1">
                      {'{ '}{wpAnalysis.finalWp}{' }'}
                      {wpAnalysis.simplified && wpAnalysis.simplified !== wpAnalysis.finalWp && (
                        <span className="ml-2 text-emerald-700 dark:text-emerald-400">
                          ≡ {'{ '}{wpAnalysis.simplified}{' }'}
                        </span>
                      )}
                    </div>
                  </div>

                  {wpAnalysis.trace.map((step, i) => (
                    <div
                      key={i}
                      className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] px-3 py-2 font-mono text-xs space-y-1"
                    >
                      <div className="text-neutral-500 dark:text-neutral-400">
                        Step {i + 1} · {step.statement} ({step.ruleApplied})
                      </div>
                      <div className="text-neutral-900 dark:text-neutral-100">
                        {'{'}{step.beforeAssertion}{'}'} ⇐ {'{'}{step.afterAssertion}{'}'}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Concrete Initial State Prober + Loop Invariant Tester */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 space-y-3">
                <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-neutral-100">
                  Test Concrete Initial Values
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Try boundary numbers (like <code>x = 2</code> vs <code>x = 3</code>) to see why strict preconditions reject edge cases!
                </p>
                <div className="flex flex-wrap gap-2">
                  {wpDetectedVars.map((v) => (
                    <label key={v} className="inline-flex items-center gap-1.5 text-xs font-mono">
                      <span>{v}:</span>
                      <input
                        type="number"
                        value={concreteEnv[v] ?? 0}
                        onChange={(e) => setConcreteEnv((env) => ({ ...env, [v]: Number(e.target.value) || 0 }))}
                        className="w-16 px-2 py-1 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111214] tabular-nums"
                      />
                    </label>
                  ))}
                </div>

                <div
                  className={`rounded-xl border p-3 text-xs ${
                    concreteRun.postHolds === true
                      ? 'border-emerald-500 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                      : concreteRun.postHolds === false
                      ? 'border-rose-500 bg-rose-50/70 dark:bg-rose-950/30 text-rose-900 dark:text-rose-200'
                      : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214]'
                  }`}
                >
                  <div className="font-semibold">
                    {concreteRun.postHolds === true
                      ? 'Postcondition HOLDS on this run'
                      : concreteRun.postHolds === false
                      ? 'Postcondition FAILS on this run (Counterexample!)'
                      : concreteRun.error ?? 'State executed'}
                  </div>
                  <div className="font-mono mt-1 tabular-nums">
                    Final state:{' '}
                    {wpDetectedVars.map((v) => `${v}=${concreteRun.finalVars[v] ?? 0}`).join(', ')}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 space-y-3">
                <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-neutral-100">
                  Loop Invariant Probe (`while y {'<>'} x do y := y + 1`)
                </h3>
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                  <label className="inline-flex items-center gap-1">
                    y₀:
                    <input
                      type="number"
                      value={loopInitY}
                      onChange={(e) => setLoopInitY(Number(e.target.value) || 0)}
                      className="w-14 px-2 py-1 rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111214]"
                    />
                  </label>
                  <label className="inline-flex items-center gap-1">
                    x:
                    <input
                      type="number"
                      value={loopTargetX}
                      onChange={(e) => setLoopTargetX(Number(e.target.value) || 0)}
                      className="w-14 px-2 py-1 rounded border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111214]"
                    />
                  </label>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(['y <= x', 'y < x', 'y == x'] as const).map((cand) => (
                    <button
                      key={cand}
                      type="button"
                      onClick={() => setLoopInvChoice(cand)}
                      className={`px-2.5 py-1 rounded-lg font-mono text-xs font-semibold ${
                        loopInvChoice === cand
                          ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                          : 'bg-neutral-100 dark:bg-[#242528] text-neutral-700 dark:text-neutral-300'
                      }`}
                    >
                      I: {cand}
                    </button>
                  ))}
                </div>
                <div className="text-xs space-y-1">
                  <div>
                    1. Init (`P ⇒ I`):{' '}
                    <span className={loopEval.initHolds ? 'text-emerald-600 font-semibold' : 'text-rose-500 font-semibold'}>
                      {loopEval.initHolds ? 'TRUE' : 'FALSE'}
                    </span>
                  </div>
                  <div>
                    2. Termination:{' '}
                    <span className={loopEval.terminated ? 'text-emerald-600 font-semibold' : 'text-rose-500 font-semibold'}>
                      {loopEval.terminated ? `Terminates at y=${loopEval.finalY}` : 'Diverges (>10 steps — y passed x!)'}
                    </span>
                  </div>
                  <div>
                    3. Exit (`I ∧ ¬B ⇒ y == x`):{' '}
                    <span className={loopEval.exitImpliesQ ? 'text-emerald-600 font-semibold' : 'text-rose-500 font-semibold'}>
                      {loopEval.exitImpliesQ ? 'Holds on exit' : 'Fails preservation on last step!'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Collapsible Exam Proof Prompt Reference (preserves search anchor IDs) */}
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5">
            <button
              type="button"
              onClick={() => setShowProofRubrics((s) => !s)}
              className="w-full flex items-center justify-between text-sm font-semibold text-neutral-900 dark:text-neutral-100"
            >
              <span>Written Proof &amp; Diagram Reference Prompts ({ESSAY_DIAGRAM_PROMPTS.length})</span>
              <ChevronDown className={`w-4 h-4 transition-transform ${showProofRubrics ? 'rotate-180' : ''}`} />
            </button>
            {showProofRubrics && (
              <div className="mt-4 space-y-4">
                {ESSAY_DIAGRAM_PROMPTS.map((ep) => {
                  const openModel = !!essayRevealed[ep.id];
                  return (
                    <div
                      key={ep.id}
                      id={ep.id}
                      className={`rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] p-4 ${
                        highlightAnchorId === ep.id ? 'search-highlight-flash ring-2 ring-emerald-500' : ''
                      }`}
                    >
                      <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                        {ep.type} · Chapter {ep.chapter}
                      </div>
                      <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 mt-0.5">{ep.title}</h4>
                      <p className="text-xs text-neutral-700 dark:text-neutral-300 mt-1">{ep.prompt}</p>
                      <button
                        type="button"
                        onClick={() => setEssayRevealed((r) => ({ ...r, [ep.id]: !openModel }))}
                        className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold"
                      >
                        {openModel ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        {openModel ? 'Hide Reference Solution' : 'Inspect Reference Solution'}
                      </button>
                      {openModel && (
                        <div className="mt-3 text-xs text-neutral-700 dark:text-neutral-300 whitespace-pre-line leading-relaxed border-t border-neutral-200 dark:border-neutral-800 pt-3">
                          {ep.modelAnswer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
