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
  HelpCircle,
  Pause,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  SkipBack,
  SkipForward,
  Terminal,
  Trophy,
  XCircle
} from 'lucide-react';
import { ESSAY_DIAGRAM_PROMPTS } from '../data/practiceBank';
import { ConceptDiagram } from './diagrams/ConceptDiagram';
import {
  buildExperimentExprTrees,
  compileAndRunL1,
  computeSymbolicWp,
  evaluateNumericAst,
  expandEbnfToBnf,
  generateSampleSentences,
  layoutSvgTree,
  parseBnfText,
  runConcreteWpCheck,
  testCfgMembership,
  verifyWpAnswer,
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
    shortTitle: '1. CFG Problem Solver',
    title: 'CFG Grammar Problem Solver & Parse Tree Sandbox',
    subtitle: 'Write BNF grammars from scratch to solve formal language problems, run automated accept/reject test suites, or freely experiment.',
    icon: <Terminal className="w-3.5 h-3.5" />
  },
  {
    id: 'lab-bnf-ebnf',
    shortTitle: '2. BNF ↔ EBNF Solver',
    title: 'BNF ↔ EBNF Translation & Counterexample Lab',
    subtitle: 'Translate BNF into EBNF (or repair broken EBNF rules), verify language equivalence automatically, and fuzz for mismatches.',
    icon: <Sparkles className="w-3.5 h-3.5" />
  },
  {
    id: 'lab-parse-tree',
    shortTitle: '3. Precedence & Trees',
    title: 'Precedence, Associativity & Ambiguity Solver',
    subtitle: 'Configure grammar rules to force exact operator associativity/precedence, compute numeric AST values, or trigger ambiguity.',
    icon: <GitBranch className="w-3.5 h-3.5" />
  },
  {
    id: 'lab-attribute-grammar',
    shortTitle: '4. Attribute Rules',
    title: 'Static Semantics & Attribute Type-Check Solver',
    subtitle: 'Solve type-mismatch bugs by configuring symbol tables, assignment operands, and widening vs. strict policies.',
    icon: <ShieldCheck className="w-3.5 h-3.5" />
  },
  {
    id: 'lab-stack-bin',
    shortTitle: '5. L1 Coding & VM',
    title: 'L1 Programming Challenges, Stack Machine & M_bin',
    subtitle: 'Write real L1 imperative programs (`:=`, `while`, `repeat-until`, `if-else`) to solve tasks, verify final memory, and trace M_bin.',
    icon: <Cpu className="w-3.5 h-3.5" />
  },
  {
    id: 'lab-wp-hoare',
    shortTitle: '6. WP & Proofs',
    title: 'Weakest Precondition & Loop Invariant Problem Lab',
    subtitle: 'Solve backward Hoare WP inequalities yourself, submit concrete counterexamples, and prove loop invariants.',
    icon: <Calculator className="w-3.5 h-3.5" />
  }
];

/* ---------------- Problem Suites ---------------- */

interface CfgProblem {
  id: string;
  title: string;
  prompt: string;
  starterGrammar: string;
  hint: string;
  acceptTests: string[];
  rejectTests: string[];
}

const CFG_PROBLEMS: CfgProblem[] = [
  {
    id: 'cfg-p1',
    title: 'Problem 1: Even Number of Zeros',
    prompt: 'Write a BNF grammar over {0, 1} accepting ONLY strings with an EVEN number of 0s (including empty string e and strings of 1s).',
    starterGrammar: `<S> ::= 1<S> | e\n// Complete the 0-pairing rule!`,
    hint: 'Whenever you emit a 0, switch or wrap with <A>0<S> where <A> skips 1s until the matching 0: <S> ::= 1<S> | 0<A>0<S> | e and <A> ::= 1<A> | e.',
    acceptTests: ['', '11', '00', '10101', '011000'],
    rejectTests: ['0', '10', '011', '000', '10100']
  },
  {
    id: 'cfg-p2',
    title: 'Problem 2: 0^a 1^b 0^c where a + c = b',
    prompt: 'Build BNF rules so every leading 0 matches a 1, and every trailing 0 matches a 1 (Exam 3 Q6). Use start symbol <S> ::= <T><U>.',
    starterGrammar: `<S> ::= <T><U>\n<T> ::= ?\n<U> ::= ?`,
    hint: '<T> matches a leading 0 with a 1: `<T> ::= 0<T>1 | e`. <U> matches a 1 with a trailing 0: `<U> ::= 1<U>0 | e`.',
    acceptTests: ['', '01', '10', '0110', '001110'],
    rejectTests: ['0', '1', '010', '110', '0010']
  },
  {
    id: 'cfg-p3',
    title: 'Problem 3: Balanced Parentheses',
    prompt: 'Write a BNF grammar generating all properly nested & concatenated parentheses over ( and ), including empty string e.',
    starterGrammar: `<P> ::= (<P>) | e`,
    hint: 'Notice `(<P>)` alone rejects `()()`. Add concatenation `<P><P>`: `<P> ::= (<P>)<P> | e`.',
    acceptTests: ['', '()', '(())', '()()', '(()())'],
    rejectTests: ['(', ')', ')(', '(()', '())']
  },
  {
    id: 'cfg-p4',
    title: 'Problem 4: Binary Palindromes (Exam 3 Q7)',
    prompt: 'Write a BNF grammar over {0, 1} generating ALL strings that read the same forward and backward (including e, 0, and 1).',
    starterGrammar: `<P> ::= 0<P>0 | e`,
    hint: 'Include both base cases `0 | 1 | e` and both symmetric wrappers `0<P>0 | 1<P>1`.',
    acceptTests: ['', '0', '1', '00', '101', '0110'],
    rejectTests: ['01', '10', '001', '0100', '110']
  },
  {
    id: 'cfg-p5',
    title: 'Problem 5: Binary Non-Palindromes (Exam 3 Q5)',
    prompt: 'Write a BNF grammar over {0, 1} accepting ONLY strings that are NOT palindromes. Hint: define <A> ::= 0<A> | 1<A> | e.',
    starterGrammar: `<N> ::= 0<A>1 | 1<A>0\n<A> ::= 0<A> | 1<A> | e`,
    hint: 'A non-palindrome either mismatches at the outer ends (`0<A>1 | 1<A>0`) OR matches outer ends around an inner non-palindrome (`0<N>0 | 1<N>1`).',
    acceptTests: ['01', '10', '0010', '01101'],
    rejectTests: ['', '0', '1', '00', '101', '0110']
  },
  {
    id: 'cfg-p6',
    title: 'Problem 6: Pattern 0^n 1^(2n)',
    prompt: 'Write a BNF grammar accepting n zeros followed by 2n ones (twice as many 1s as 0s), including e.',
    starterGrammar: `<S> ::= 0<S>1 | e`,
    hint: 'Every time you prepend one `0`, append two `1`s on the right: `<S> ::= 0<S>11 | e`.',
    acceptTests: ['', '011', '001111'],
    rejectTests: ['0', '1', '01', '0011', '0111']
  }
];

interface EbnfProblem {
  id: string;
  title: string;
  prompt: string;
  targetBnf: string;
  starterEbnf: string;
  hint: string;
  acceptTests: string[];
  rejectTests: string[];
}

const EBNF_PROBLEMS: EbnfProblem[] = [
  {
    id: 'ebnf-p1',
    title: 'Problem 1: Left-Recursive Addition to EBNF',
    prompt: 'Translate the left-recursive BNF on the left into equivalent non-recursive EBNF using braces { ... }.',
    targetBnf: `<E> ::= <E> + a | a`,
    starterEbnf: `<E> ::= a`,
    hint: 'One `a` followed by zero or more `+ a` pairs: `<E> ::= a {+ a}`.',
    acceptTests: ['a', 'a+a', 'a+a+a'],
    rejectTests: ['', '+a', 'a+', 'aa', 'a++a']
  },
  {
    id: 'ebnf-p2',
    title: 'Problem 2: Fix the {a}{b} Trap to Match a^n b^n',
    prompt: 'Grammar B currently uses `{a}{b}` (which accepts aab!). Rewrite Grammar B so it matches Grammar A (`a^n b^n`).',
    targetBnf: `<S> ::= a <S> b | e`,
    starterEbnf: `<S> ::= {a}{b}`,
    hint: 'Paired growth `a^n b^n` is context-free nesting that cannot be flattened into independent `{a}{b}` loops; write `<S> ::= [a <S> b]`.',
    acceptTests: ['', 'ab', 'aabb', 'aaabbb'],
    rejectTests: ['a', 'b', 'aab', 'abb', 'ba']
  },
  {
    id: 'ebnf-p3',
    title: 'Problem 3: Optional Else Statement',
    prompt: 'Write an EBNF rule for `if b then s` with an OPTIONAL `else s` branch using `[ ... ]`.',
    targetBnf: `<I> ::= if b then s | if b then s else s`,
    starterEbnf: `<I> ::= if b then s`,
    hint: 'Wrap the optional tail in brackets: `<I> ::= if b then s [else s]`.',
    acceptTests: ['if b then s', 'if b then s else s'],
    rejectTests: ['if b then', 'else s', 'if b then s else s else s']
  },
  {
    id: 'ebnf-p4',
    title: 'Problem 4: Comma-Separated List',
    prompt: 'Write an EBNF rule for one or more `a` items separated by commas (no leading or trailing comma).',
    targetBnf: `<L> ::= <L> , a | a`,
    starterEbnf: `<L> ::= {a ,}`,
    hint: 'Put the required leading `a` outside braces: `<L> ::= a {, a}`.',
    acceptTests: ['a', 'a,a', 'a,a,a'],
    rejectTests: ['', ',a', 'a,', 'aa', 'a,,a']
  },
  {
    id: 'ebnf-p5',
    title: 'Problem 5: Signed Binary Literal',
    prompt: 'Write an EBNF rule for an OPTIONAL `+` or `-` followed by ONE OR MORE binary digits (`0` or `1`).',
    targetBnf: `<B> ::= + <D> | - <D> | <D>\n<D> ::= 0<D> | 1<D> | 0 | 1`,
    starterEbnf: `<B> ::= [+|-]{0|1}`,
    hint: 'Your starter allows empty digits! Require at least one digit: `<B> ::= [+|-](0|1){0|1}`.',
    acceptTests: ['0', '1', '+1', '-101', '0110'],
    rejectTests: ['', '+', '-', '0+1', '1-0']
  },
  {
    id: 'ebnf-p6',
    title: 'Problem 6: Interleaved a/b Strings',
    prompt: 'Write an EBNF rule accepting ANY sequence of `a` and `b` in any order (including empty string e).',
    targetBnf: `<S> ::= a <S> | b <S> | e`,
    starterEbnf: `<S> ::= {a}{b}`,
    hint: 'Put `a | b` INSIDE a single pair of repetition braces: `<S> ::= {a | b}`.',
    acceptTests: ['', 'a', 'b', 'aba', 'babab'],
    rejectTests: ['c', 'ac', 'ba1']
  }
];

interface L1Problem {
  id: string;
  title: string;
  prompt: string;
  starterCode: string;
  initMem: Record<string, number>;
  hint: string;
  verify: (finalMem: Record<string, number>) => { ok: boolean; detail: string };
}

const L1_PROBLEMS: L1Problem[] = [
  {
    id: 'l1-p1',
    title: 'Problem 1: Swap x and y Using Temp z',
    prompt: 'Starting with x = 7, y = 19, z = 0, write an L1 sequence so that after execution x = 19 and y = 7.',
    starterCode: `// Swap x and y using z\nx := y`,
    initMem: { x: 7, y: 19, z: 0, s: 0 },
    hint: 'Save `x` first before overwriting it: `z := x; x := y; y := z`.',
    verify: (m) => ({
      ok: m.x === 19 && m.y === 7,
      detail: m.x === 19 && m.y === 7 ? 'x=19 and y=7! Clean 3-step swap verified.' : `Got x=${m.x}, y=${m.y} (expected x=19, y=7).`
    })
  },
  {
    id: 'l1-p2',
    title: 'Problem 2: Loop Sum 1 + 2 + 3 + 4 into s',
    prompt: 'Starting with x = 1, y = 5, s = 0, write a `while` or `repeat-until` loop that accumulates 1 + 2 + 3 + 4 = 10 into `s`.',
    starterCode: `while x < y do\n  // add x to s and advance x\n  x := x + 1\nend`,
    initMem: { x: 1, y: 5, z: 0, s: 0 },
    hint: 'Inside `while x < y do ... end`, update `s := s + x; x := x + 1`.',
    verify: (m) => ({
      ok: m.s === 10,
      detail: m.s === 10 ? 'Loop terminated with s = 10!' : `Got s=${m.s} (expected s=10).`
    })
  },
  {
    id: 'l1-p3',
    title: 'Problem 3: Compute max(x, y) into z',
    prompt: 'Starting with x = 3, y = 11, write an `if ... then ... else ... end` command that stores the larger of x and y into `z`.',
    starterCode: `if x > y then\n  z := 0\nelse\n  z := 0\nend`,
    initMem: { x: 3, y: 11, z: 0, s: 0 },
    hint: 'If `x > y` then `z := x` else `z := y`.',
    verify: (m) => ({
      ok: m.z === 11,
      detail: m.z === 11 ? 'Correct! z stores max(3, 11) = 11.' : `Got z=${m.z} (expected z=11).`
    })
  },
  {
    id: 'l1-p4',
    title: 'Problem 4: Factorial (4! = 24) via Repeat-Until',
    prompt: 'Starting with x = 1, y = 4, s = 1, write a `repeat ... until ...` loop computing 4! = 24 into `s`.',
    starterCode: `repeat\n  s := s * x;\n  x := x + 1\nuntil x > 1`,
    initMem: { x: 1, y: 4, z: 0, s: 1 },
    hint: 'Stop once `x > y` (`until x > y`). With `x=1..4`, `s` becomes `1*1*2*3*4 = 24`.',
    verify: (m) => ({
      ok: m.s === 24,
      detail: m.s === 24 ? 'Correct! repeat-until computed 4! = 24.' : `Got s=${m.s} (expected s=24).`
    })
  },
  {
    id: 'l1-p5',
    title: 'Problem 5: Integer Quotient & Remainder (do-while)',
    prompt: 'Starting with x = 10, y = 3, s = 0, repeatedly subtract `y` from `x` and increment `s` using `do ... while ...` until `x < y` (so final x = 1, s = 3).',
    starterCode: `do\n  x := x - y\nwhile x >= y`,
    initMem: { x: 10, y: 3, z: 0, s: 0 },
    hint: 'Add `s := s + 1;` inside the `do ... while x >= y` body.',
    verify: (m) => ({
      ok: m.x === 1 && m.s === 3,
      detail: m.x === 1 && m.s === 3 ? 'Verified! 10 / 3 gives quotient s=3, remainder x=1.' : `Got x=${m.x}, s=${m.s} (expected x=1, s=3).`
    })
  },
  {
    id: 'l1-p6',
    title: 'Problem 6: Absolute Difference |x - y| into z',
    prompt: 'Starting with x = 4, y = 15, write an `if ... then ... else ... end` block that stores `|x - y|` = 11 in `z`.',
    starterCode: `if x >= y then\n  z := 0\nelse\n  z := 0\nend`,
    initMem: { x: 4, y: 15, z: 0, s: 0 },
    hint: 'If `x >= y` then `z := x - y` else `z := y - x`.',
    verify: (m) => ({
      ok: m.z === 11,
      detail: m.z === 11 ? 'Correct! |4 - 15| = 11.' : `Got z=${m.z} (expected z=11).`
    })
  }
];

interface WpProblem {
  id: string;
  title: string;
  prompt: string;
  program: string;
  post: string;
  expectedWp: string;
  hint: string;
}

const WP_PROBLEMS: WpProblem[] = [
  {
    id: 'wp-p1',
    title: 'Problem 1: Single Assignment WP (Exam 3 Q11 Style)',
    prompt: 'Solve for the weakest precondition of `y := 2 * x + 1` given `{y > 9}`.',
    program: 'y := 2 * x + 1',
    post: 'y > 9',
    expectedWp: 'x > 4',
    hint: 'Substitute `2 * x + 1` for `y` in `y > 9` → `2x + 1 > 9` → `2x > 8` → `x > 4`.',
  },
  {
    id: 'wp-p2',
    title: 'Problem 2: Two-Step Sequence WP',
    prompt: 'Work strictly backward across `x := x - 3; y := 2 * x` to find the weakest precondition guaranteeing `{y >= 10}`.',
    program: 'x := x - 3;\ny := 2 * x',
    post: 'y >= 10',
    expectedWp: 'x >= 8',
    hint: 'Step 1 (last stmt): `2 * x >= 10` (`x >= 5`). Step 2 (first stmt): `(x - 3) >= 5` → `x >= 8`.',
  },
  {
    id: 'wp-p3',
    title: 'Problem 3: Negative Coefficient Flip',
    prompt: 'Solve for the weakest precondition of `k := 10 - 2 * k` given `{k <= 4}`.',
    program: 'k := 10 - 2 * k',
    post: 'k <= 4',
    expectedWp: 'k >= 3',
    hint: 'Substitute: `10 - 2k <= 4` → `-2k <= -6` → divide by `-2` and FLIP `<=` to `>=` → `k >= 3`.',
  },
  {
    id: 'wp-p4',
    title: 'Problem 4: Exam 3 Q11 Exact (`sum := 2 * x + 1`)',
    prompt: 'Find the weakest precondition for `sum := 2 * x + 1` with postcondition `{sum > 1}`.',
    program: 'sum := 2 * x + 1',
    post: 'sum > 1',
    expectedWp: 'x > 0',
    hint: 'Replace `sum` with `2 * x + 1`: `2 * x + 1 > 1` → `2 * x > 0` → `x > 0`.',
  },
  {
    id: 'wp-p5',
    title: 'Problem 5: Exam 3 Q9 Precondition (`k := k + 1`)',
    prompt: 'Find the exact mathematical weakest precondition for `k := k + 1` given `{k > 0}`.',
    program: 'k := k + 1',
    post: 'k > 0',
    expectedWp: 'k > -1',
    hint: 'Substitute `k + 1` for `k` in `k > 0` → `k + 1 > 0` → `k > -1` (note: on integers, `k >= 0` is equivalent!).',
  },
  {
    id: 'wp-p6',
    title: 'Problem 6: Reverse-Sequence Substitution',
    prompt: 'Work backward through `y := x + 4; z := 3 * y` to guarantee `{z <= 18}`.',
    program: 'y := x + 4;\nz := 3 * y',
    post: 'z <= 18',
    expectedWp: 'x <= 2',
    hint: 'First: `3 * y <= 18` (`y <= 6`). Next: `x + 4 <= 6` → `x <= 2`.',
  }
];

/* ---------------- Reusable Crisp SVG Tree Renderer ---------------- */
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

/* ---------------- Presets ---------------- */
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
    label: '3-Step Swap',
    code: `z := x;\nx := y;\ny := z`,
    mem: { x: 7, y: 19, s: 0, z: 0 }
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

  // Persistent solved problem IDs across all 6 labs
  const [solvedProblems, setSolvedProblems] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('csc145_lab_problems_solved');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const markProblemSolved = (probId: string, labId: LabModuleId) => {
    setSolvedProblems((prev) => {
      if (prev.includes(probId)) return prev;
      const next = [...prev, probId];
      try {
        localStorage.setItem('csc145_lab_problems_solved', JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    onMarkLabComplete(labId);
  };

  /* ---------------- Lab 1: CFG Problem Solver + Playground ---------------- */
  const [cfgProblemIdx, setCfgProblemIdx] = useState(0);
  const [cfgText, setCfgText] = useState(CFG_PROBLEMS[0].starterGrammar);
  const [cfgTestInput, setCfgTestInput] = useState('10101');
  const [cfgHintOpen, setCfgHintOpen] = useState(false);
  const [cfgSuiteReport, setCfgSuiteReport] = useState<{
    passed: boolean;
    cases: { str: string; expected: boolean; actual: boolean }[];
  } | null>(null);
  const [generatedSamples, setGeneratedSamples] = useState<string[]>([]);

  const activeCfgProblem = CFG_PROBLEMS[cfgProblemIdx];
  const parsedCfg = useMemo(() => parseBnfText(cfgText), [cfgText]);
  const cfgRecognition = useMemo(() => testCfgMembership(cfgTestInput, parsedCfg), [cfgTestInput, parsedCfg]);

  const runCfgProblemCheck = () => {
    const cases: { str: string; expected: boolean; actual: boolean }[] = [];
    let allPass = parsedCfg.errors.length === 0;
    for (const s of activeCfgProblem.acceptTests) {
      const res = testCfgMembership(s, parsedCfg);
      cases.push({ str: s || 'ε', expected: true, actual: res.accepted });
      if (!res.accepted) allPass = false;
    }
    for (const s of activeCfgProblem.rejectTests) {
      const res = testCfgMembership(s, parsedCfg);
      cases.push({ str: s || 'ε', expected: false, actual: res.accepted });
      if (res.accepted) allPass = false;
    }
    setCfgSuiteReport({ passed: allPass, cases });
    if (allPass) markProblemSolved(activeCfgProblem.id, 'lab-grammar-sandbox');
  };

  /* ---------------- Lab 2: BNF <-> EBNF Problem Solver + Fuzzer ---------------- */
  const [ebnfProblemIdx, setEbnfProblemIdx] = useState(0);
  const [cmpBnfText, setCmpBnfText] = useState(EBNF_PROBLEMS[0].targetBnf);
  const [cmpEbnfText, setCmpEbnfText] = useState(EBNF_PROBLEMS[0].starterEbnf);
  const [ebnfHintOpen, setEbnfHintOpen] = useState(false);
  const [probeString, setProbeString] = useState('a+a');
  const [ebnfCheckReport, setEbnfCheckReport] = useState<{
    passed: boolean;
    cases: { str: string; expected: boolean; actual: boolean }[];
  } | null>(null);
  const [fuzzResult, setFuzzResult] = useState<{
    tested: number;
    bnfOnly: string[];
    ebnfOnly: string[];
    both: string[];
  } | null>(null);

  const activeEbnfProblem = EBNF_PROBLEMS[ebnfProblemIdx];
  const parsedCmpBnf = useMemo(() => parseBnfText(cmpBnfText), [cmpBnfText]);
  const parsedCmpEbnf = useMemo(() => expandEbnfToBnf(cmpEbnfText), [cmpEbnfText]);
  const bnfProbe = useMemo(() => testCfgMembership(probeString, parsedCmpBnf), [probeString, parsedCmpBnf]);
  const ebnfProbe = useMemo(() => testCfgMembership(probeString, parsedCmpEbnf), [probeString, parsedCmpEbnf]);

  const runEbnfProblemCheck = () => {
    const cases: { str: string; expected: boolean; actual: boolean }[] = [];
    let allPass = parsedCmpEbnf.errors.length === 0;
    for (const s of activeEbnfProblem.acceptTests) {
      const res = testCfgMembership(s, parsedCmpEbnf);
      cases.push({ str: s || 'ε', expected: true, actual: res.accepted });
      if (!res.accepted) allPass = false;
    }
    for (const s of activeEbnfProblem.rejectTests) {
      const res = testCfgMembership(s, parsedCmpEbnf);
      cases.push({ str: s || 'ε', expected: false, actual: res.accepted });
      if (res.accepted) allPass = false;
    }
    setEbnfCheckReport({ passed: allPass, cases });
    if (allPass) markProblemSolved(activeEbnfProblem.id, 'lab-bnf-ebnf');
  };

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

  /* ---------------- Lab 3: Expression Parse Tree Solver ---------------- */
  const [treeChallengeIdx, setTreeChallengeIdx] = useState(0);
  const [exprInput, setExprInput] = useState('10 - 4 - 2');
  const [stratified, setStratified] = useState(true);
  const [minusAssoc, setMinusAssoc] = useState<'left' | 'right'>('right');
  const [expAssoc, setExpAssoc] = useState<'right' | 'left'>('left');
  const [treeCheckMsg, setTreeCheckMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [showDanglingCompare, setShowDanglingCompare] = useState(false);

  const exprTreesResult = useMemo(
    () => buildExperimentExprTrees(exprInput, { stratified, minusAssoc, expAssoc }),
    [exprInput, stratified, minusAssoc, expAssoc]
  );

  const TREE_CHALLENGES = [
    {
      id: 'tree-p1',
      title: 'Problem 1: Fix Wrong Subtraction Associativity',
      prompt: 'Right now `10 - 4 - 2` evaluates right-associatively to `8`! Reconfigure the grammar toggles so `10 - 4 - 2` equals `4`.',
      setupExpr: '10 - 4 - 2',
      check: () => {
        const val = exprTreesResult.astTrees[0] ? evaluateNumericAst(exprTreesResult.astTrees[0].tree) : null;
        return stratified && exprInput.replace(/\s+/g, '') === '10-4-2' && val === 4
          ? { ok: true, text: 'Solved! Left-recursive subtraction evaluates `(10 - 4) - 2 = 4`.' }
          : { ok: false, text: `Currently evaluates to ${val ?? 'ambiguous/none'}. Make grammar Stratified with +/- Left-Recursive.` };
      }
    },
    {
      id: 'tree-p2',
      title: 'Problem 2: Right-Associative Exponentiation',
      prompt: 'Configure the grammar so `2 ** 3 ** 2` computes `2 ** (3 ** 2) = 512` instead of `(2 ** 3) ** 2 = 64`.',
      setupExpr: '2 ** 3 ** 2',
      check: () => {
        const val = exprTreesResult.astTrees[0] ? evaluateNumericAst(exprTreesResult.astTrees[0].tree) : null;
        return stratified && exprInput.replace(/\s+/g, '') === '2**3**2' && val === 512
          ? { ok: true, text: 'Solved! Right-recursive `**` yields `2 ** (3 ** 2) = 512`.' }
          : { ok: false, text: `Currently yields ${val ?? 'none'}. Set ** Assoc to Right-Recursive.` };
      }
    },
    {
      id: 'tree-p3',
      title: 'Problem 3: Demonstrate Grammar Ambiguity',
      prompt: 'Enter a multi-operator expression (no parens) and toggle the grammar to expose at least 2 distinct parse trees for the exact same input.',
      setupExpr: 'A + B * C',
      check: () =>
        exprTreesResult.astTrees.length >= 2
          ? { ok: true, text: `Solved! Produced ${exprTreesResult.astTrees.length} distinct parse trees for "${exprInput}"—proving ambiguity.` }
          : { ok: false, text: 'Switch Grammar to "Flat Ambiguous (<E> op <E>)" with an expression containing 2+ operators.' }
    },
    {
      id: 'tree-p4',
      title: 'Problem 4: Left-Associative Exponentiation',
      prompt: 'Configure the grammar so `2 ** 3 ** 2` evaluates left-associatively as `(2 ** 3) ** 2 = 64`.',
      setupExpr: '2 ** 3 ** 2',
      check: () => {
        const val = exprTreesResult.astTrees[0] ? evaluateNumericAst(exprTreesResult.astTrees[0].tree) : null;
        return stratified && exprInput.replace(/\s+/g, '') === '2**3**2' && val === 64
          ? { ok: true, text: 'Solved! Left-recursive `**` evaluates `(2 ** 3) ** 2 = 64`.' }
          : { ok: false, text: `Currently yields ${val ?? 'none'}. Set Grammar Stratified and ** Assoc to Left-Recursive.` };
      }
    },
    {
      id: 'tree-p5',
      title: 'Problem 5: Precedence (* Before +)',
      prompt: 'Verify that `2 + 3 * 4` produces a single unambiguous tree evaluating to `14` (multiplication lower in tree than addition).',
      setupExpr: '2 + 3 * 4',
      check: () => {
        const val = exprTreesResult.astTrees[0] ? evaluateNumericAst(exprTreesResult.astTrees[0].tree) : null;
        return stratified && exprTreesResult.astTrees.length === 1 && exprInput.replace(/\s+/g, '') === '2+3*4' && val === 14
          ? { ok: true, text: 'Solved! Stratified grammar places `*` deeper than `+` → `2 + (3 * 4) = 14`.' }
          : { ok: false, text: 'Keep Stratified grammar enabled with `2 + 3 * 4`.' };
      }
    },
    {
      id: 'tree-p6',
      title: 'Problem 6: APL-Style Right-Assoc Subtraction',
      prompt: 'Reconfigure `+ / -` associativity so `10 - 4 - 2` evaluates right-to-left as `10 - (4 - 2) = 8`.',
      setupExpr: '10 - 4 - 2',
      check: () => {
        const val = exprTreesResult.astTrees[0] ? evaluateNumericAst(exprTreesResult.astTrees[0].tree) : null;
        return stratified && exprInput.replace(/\s+/g, '') === '10-4-2' && val === 8
          ? { ok: true, text: 'Solved! Right-recursive subtraction evaluates `10 - (4 - 2) = 8`.' }
          : { ok: false, text: `Currently yields ${val ?? 'none'}. Set Grammar Stratified and +/- Assoc to Right-Recursive.` };
      }
    }
  ];

  const activeTreeChallenge = TREE_CHALLENGES[treeChallengeIdx];

  /* ---------------- Lab 4: Attribute Grammar Solver ---------------- */
  const [attrChallengeIdx, setAttrChallengeIdx] = useState(0);
  const [symTable, setSymTable] = useState<Record<string, 'int' | 'real'>>({ A: 'int', B: 'real', C: 'int' });
  const [attrLhs, setAttrLhs] = useState<'A' | 'B' | 'C'>('A');
  const [attrOp1, setAttrOp1] = useState<'A' | 'B' | 'C'>('B');
  const [attrOp2, setAttrOp2] = useState<'A' | 'B' | 'C'>('C');
  const [attrOperator, setAttrOperator] = useState<'+' | '*'>('+');
  const [allowWidening, setAllowWidening] = useState<boolean>(false);
  const [attrCheckMsg, setAttrCheckMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const expectedType = symTable[attrLhs];
  const actualType: 'int' | 'real' = symTable[attrOp1] === 'int' && symTable[attrOp2] === 'int' ? 'int' : 'real';
  const attrPasses = allowWidening ? !(expectedType === 'int' && actualType === 'real') : actualType === expectedType;

  const ATTR_CHALLENGES = [
    {
      id: 'attr-p1',
      title: 'Problem 1: Fix Narrowing Type Error Without Changing B: real',
      prompt: 'Currently `A (int) = B (real) + C (int)` fails static checking because real → int narrows! Keep `B: real`, and fix the LHS declaration so `A = B + C` passes under Strict Sebesta rules.',
      check: () =>
        attrLhs === 'A' && symTable.B === 'real' && attrOp1 === 'B' && attrOp2 === 'C' && attrPasses && !allowWidening
          ? { ok: true, text: 'Solved! Changing `var A : real` satisfies strict `actual_type == expected_type`.' }
          : { ok: false, text: 'Keep `A = B + C`, keep `B: real`, keep Strict mode, and make the static check PASS.' }
    },
    {
      id: 'attr-p2',
      title: 'Problem 2: Allow Widening Coercion (int → real)',
      prompt: 'Set `A: real, B: int, C: int` for `A = B + C`, and enable the policy that lets an `int` expression assign into a `real` target.',
      check: () =>
        symTable.A === 'real' && symTable.B === 'int' && symTable.C === 'int' && attrLhs === 'A' && allowWidening && attrPasses
          ? { ok: true, text: 'Solved! Widening coercion (`int → real`) allows `A (real) = B (int) + C (int)`.' }
          : { ok: false, text: 'Set `A: real`, `B: int`, `C: int`, expression `A = B + C`, and toggle Widening Policy ON.' }
    },
    {
      id: 'attr-p3',
      title: 'Problem 3: Prove Widening Still Blocks Precision Loss',
      prompt: 'With Widening Policy ON, create an expression on `A = B * C` that STILL triggers `STATIC CHECK: TYPE ERROR` because of illegal narrowing.',
      check: () =>
        allowWidening && !attrPasses && expectedType === 'int' && actualType === 'real'
          ? { ok: true, text: 'Solved! Even with widening enabled, assigning a `real` expression to an `int` target is rejected.' }
          : { ok: false, text: 'Turn Widening ON, make LHS `int`, and make at least one RHS operand `real`.' }
    },
    {
      id: 'attr-p4',
      title: 'Problem 4: Strict Integer-Only Assignment (C = A * B)',
      prompt: 'Build `C = A * B` where every variable is `int` so strict Sebesta equality passes with `actual_type = int`.',
      check: () =>
        attrLhs === 'C' && attrOp1 === 'A' && attrOp2 === 'B' && attrOperator === '*' && symTable.A === 'int' && symTable.B === 'int' && symTable.C === 'int' && !allowWidening && attrPasses
          ? { ok: true, text: 'Solved! All operands and target are `int`, satisfying strict equality.' }
          : { ok: false, text: 'Set expression to `C = A * B`, declare A, B, C as `int`, and keep Strict mode.' }
    },
    {
      id: 'attr-p5',
      title: 'Problem 5: Mixed-Mode Real Synthesis (A = A + B)',
      prompt: 'Make `A` and `B` have DIFFERENT types on `A = A + B` while still passing Strict Sebesta equality (`actual == expected`).',
      check: () =>
        attrLhs === 'A' && attrOp1 === 'A' && attrOp2 === 'B' && symTable.A === 'real' && symTable.B === 'int' && !allowWidening && attrPasses
          ? { ok: true, text: 'Solved! With `A: real` and `B: int`, `A + B` synthesizes `real`, matching `expected = real`.' }
          : { ok: false, text: 'Set `A = A + B` with `A` and `B` having opposite types in Strict mode so static check PASSES.' }
    },
    {
      id: 'attr-p6',
      title: 'Problem 6: Self-Updating Real Accumulator (B = B + C)',
      prompt: 'Configure `B = B + C` with `B: real` and `C: int` under Strict mode and verify static check passes.',
      check: () =>
        attrLhs === 'B' && attrOp1 === 'B' && attrOp2 === 'C' && symTable.B === 'real' && symTable.C === 'int' && !allowWidening && attrPasses
          ? { ok: true, text: 'Solved! `B: real` + `C: int` synthesizes `real`, matching `B: real`.' }
          : { ok: false, text: 'Set LHS `B`, RHS `B + C`, `B: real`, `C: int`, Strict mode.' }
    }
  ];

  const activeAttrChallenge = ATTR_CHALLENGES[attrChallengeIdx];

  /* ---------------- Lab 5: L1 Problem Solver, Stack VM & M_bin ---------------- */
  const [l1ProblemIdx, setL1ProblemIdx] = useState(0);
  const [l1Code, setL1Code] = useState(L1_PROBLEMS[0].starterCode);
  const [l1InitMem, setL1InitMem] = useState<Record<string, number>>(L1_PROBLEMS[0].initMem);
  const [l1HintOpen, setL1HintOpen] = useState(false);
  const [l1CheckMsg, setL1CheckMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [vmStepIdx, setVmStepIdx] = useState(0);
  const [vmPlaying, setVmPlaying] = useState(false);
  const [binInput, setBinInput] = useState('1011');

  const activeL1Problem = L1_PROBLEMS[l1ProblemIdx];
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

  const runL1ProblemCheck = () => {
    if (compiledVm.error || compiledVm.steps.length === 0) {
      setL1CheckMsg({ ok: false, text: compiledVm.error ?? 'Program failed to compile.' });
      return;
    }
    const lastStep = compiledVm.steps[compiledVm.steps.length - 1];
    setVmStepIdx(compiledVm.steps.length - 1);
    setVmPlaying(false);
    const res = activeL1Problem.verify(lastStep.mem);
    setL1CheckMsg({ ok: res.ok, text: res.detail });
    if (res.ok) markProblemSolved(activeL1Problem.id, 'lab-stack-bin');
  };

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

  /* ---------------- Lab 6: WP Problem Solver + Concrete Counterexample + Loop Invariant ---------------- */
  const [wpProblemIdx, setWpProblemIdx] = useState(0);
  const [wpProgram, setWpProgram] = useState(WP_PROBLEMS[0].program);
  const [wpPost, setWpPost] = useState(WP_PROBLEMS[0].post);
  const [userWpAnswer, setUserWpAnswer] = useState('');
  const [wpHintOpen, setWpHintOpen] = useState(false);
  const [wpSolveResult, setWpSolveResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [showSymbolicWork, setShowSymbolicWork] = useState(false);
  const [concreteEnv, setConcreteEnv] = useState<Record<string, number>>({ x: 3, y: 0, k: 2, a: 2, b: 3 });
  const [loopTargetX, setLoopTargetX] = useState(4);
  const [loopInitY, setLoopInitY] = useState(1);
  const [loopInvChoice, setLoopInvChoice] = useState<'y <= x' | 'y < x' | 'y == x'>('y <= x');
  const [showProofRubrics, setShowProofRubrics] = useState(Boolean(highlightAnchorId?.startsWith('essay-')));
  const [essayRevealed, setEssayRevealed] = useState<Record<string, boolean>>({});

  const activeWpProblem = WP_PROBLEMS[wpProblemIdx];
  const wpAnalysis = useMemo(() => computeSymbolicWp(wpProgram, wpPost), [wpProgram, wpPost]);
  const concreteRun = useMemo(() => runConcreteWpCheck(wpProgram, wpPost, concreteEnv), [wpProgram, wpPost, concreteEnv]);

  const wpDetectedVars = useMemo(() => {
    const matches = `${wpProgram} ${wpPost}`.match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) ?? [];
    return Array.from(new Set(matches)).slice(0, 5);
  }, [wpProgram, wpPost]);

  const checkUserWpSolution = () => {
    const res = verifyWpAnswer(userWpAnswer, activeWpProblem.expectedWp);
    setWpSolveResult({ ok: res.valid, text: res.reason });
    if (res.valid) {
      setShowSymbolicWork(true);
      markProblemSolved(activeWpProblem.id, 'lab-wp-hoare');
    }
  };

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
    const exitImpliesQ = loopInvChoice === 'y <= x' || loopInvChoice === 'y == x';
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
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <FlaskConical className="w-4 h-4" /> Problem-Solving Laboratory ·{' '}
              <span className="tabular-nums">{solvedProblems.length}/36 Problems Solved</span> ·{' '}
              <span className="tabular-nums">{completedLabIds.length}/6 Labs</span>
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
            {isLabCompleted ? 'Lab Completed' : 'Mark Lab Done'}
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
      {/* LAB 1: CFG PROBLEM SOLVER & FREE GRAMMAR PLAYGROUND                  */}
      {/* ==================================================================== */}
      {activeLab === 'lab-grammar-sandbox' && (
        <div className="space-y-5">
          {/* Problem Mission Card */}
          <div className="rounded-2xl border border-emerald-300 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/15 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {CFG_PROBLEMS.map((p, idx) => {
                  const solved = solvedProblems.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setCfgProblemIdx(idx);
                        setCfgText(p.starterGrammar);
                        setCfgTestInput(p.acceptTests[1] ?? '');
                        setCfgSuiteReport(null);
                        setCfgHintOpen(false);
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                        cfgProblemIdx === idx
                          ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                          : 'border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#1e1f23] text-neutral-700 dark:text-neutral-200'
                      }`}
                    >
                      {solved ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Trophy className="w-3.5 h-3.5" />}
                      {p.title.split(':')[0]}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setCfgHintOpen((h) => !h)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#242528] text-xs font-medium"
                >
                  <HelpCircle className="w-3.5 h-3.5" /> {cfgHintOpen ? 'Hide Hint' : 'Hint'}
                </button>
                <button
                  type="button"
                  onClick={runCfgProblemCheck}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" /> Test My Solution
                </button>
              </div>
            </div>

            <div>
              <div className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">{activeCfgProblem.title}</div>
              <p className="text-xs text-neutral-700 dark:text-neutral-300 mt-0.5">{activeCfgProblem.prompt}</p>
            </div>

            {cfgHintOpen && (
              <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/25 px-3 py-2 text-xs text-amber-950 dark:text-amber-200">
                <strong>Hint:</strong> {activeCfgProblem.hint}
              </div>
            )}

            {cfgSuiteReport && (
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#16171a] p-3.5 space-y-2">
                <div
                  className={`text-xs font-bold flex items-center gap-1.5 ${
                    cfgSuiteReport.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {cfgSuiteReport.passed ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {cfgSuiteReport.passed
                    ? 'All 10 test strings passed! Grammar problem solved.'
                    : 'Some test cases failed — inspect counterexamples below and refine your BNF.'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cfgSuiteReport.cases.map((c, idx) => {
                    const ok = c.expected === c.actual;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCfgTestInput(c.str === 'ε' ? '' : c.str)}
                        className={`px-2 py-1 rounded-md border font-mono text-[11px] ${
                          ok
                            ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/25 text-emerald-800 dark:text-emerald-200'
                            : 'border-rose-400 dark:border-rose-700 bg-rose-50/60 dark:bg-rose-950/35 text-rose-800 dark:text-rose-200'
                        }`}
                      >
                        {c.str}: {c.expected ? 'should accept' : 'should reject'} ({ok ? 'OK' : `got ${c.actual ? 'ACCEPT' : 'REJECT'}`})
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 mr-1">Free Sandbox Presets:</span>
              {CFG_PRESETS.map((p) => (
                <button
                  key={p.label}
                  type="button"
                  onClick={() => {
                    setCfgText(p.grammar);
                    setCfgTestInput(p.sample);
                    setGeneratedSamples([]);
                    setCfgSuiteReport(null);
                  }}
                  className="px-2.5 py-1 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2f3034]"
                >
                  {p.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                    Your BNF Solution (first LHS = Start Symbol; <code>e</code> = empty string):
                  </label>
                  <textarea
                    rows={6}
                    value={cfgText}
                    onChange={(e) => {
                      setCfgText(e.target.value);
                      setCfgSuiteReport(null);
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
                      Sample Strings From Your Rules
                    </span>
                    <button
                      type="button"
                      onClick={() => setGeneratedSamples(generateSampleSentences(parsedCfg, 6))}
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
                      Generate strings from your BNF to check whether your grammar accidentally produces invalid outputs.
                    </p>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                    Live String Tester (blank tests empty string <code>e</code>):
                  </label>
                  <input
                    type="text"
                    value={cfgTestInput}
                    onChange={(e) => setCfgTestInput(e.target.value)}
                    placeholder="Type any string e.g. 10101 or (()())"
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

                {cfgRecognition.tree && <SvgDerivationTree tree={cfgRecognition.tree} title="Live Parse Tree" />}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* LAB 2: BNF VS EBNF SOLVER & EQUIVALENCE FUZZER                       */}
      {/* ==================================================================== */}
      {activeLab === 'lab-bnf-ebnf' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-emerald-300 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/15 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {EBNF_PROBLEMS.map((p, idx) => {
                  const solved = solvedProblems.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setEbnfProblemIdx(idx);
                        setCmpBnfText(p.targetBnf);
                        setCmpEbnfText(p.starterEbnf);
                        setProbeString(p.acceptTests[0] || '');
                        setEbnfCheckReport(null);
                        setFuzzResult(null);
                        setEbnfHintOpen(false);
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                        ebnfProblemIdx === idx
                          ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                          : 'border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#1e1f23] text-neutral-700 dark:text-neutral-200'
                      }`}
                    >
                      {solved ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Trophy className="w-3.5 h-3.5" />}
                      {p.title.split(':')[0]}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEbnfHintOpen((h) => !h)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#242528] text-xs font-medium"
                >
                  <HelpCircle className="w-3.5 h-3.5" /> {ebnfHintOpen ? 'Hide Hint' : 'Hint'}
                </button>
                <button
                  type="button"
                  onClick={runEbnfProblemCheck}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" /> Verify EBNF Solution
                </button>
              </div>
            </div>

            <div>
              <div className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">{activeEbnfProblem.title}</div>
              <p className="text-xs text-neutral-700 dark:text-neutral-300 mt-0.5">{activeEbnfProblem.prompt}</p>
            </div>

            {ebnfHintOpen && (
              <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/25 px-3 py-2 text-xs text-amber-950 dark:text-amber-200">
                <strong>Hint:</strong> {activeEbnfProblem.hint}
              </div>
            )}

            {ebnfCheckReport && (
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#16171a] p-3.5 space-y-2">
                <div
                  className={`text-xs font-bold flex items-center gap-1.5 ${
                    ebnfCheckReport.passed ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {ebnfCheckReport.passed ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                  {ebnfCheckReport.passed ? 'Equivalent! Your EBNF passed every test case.' : 'Mismatch found on test cases below:'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ebnfCheckReport.cases.map((c, idx) => {
                    const ok = c.expected === c.actual;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setProbeString(c.str === 'ε' ? '' : c.str)}
                        className={`px-2 py-1 rounded-md border font-mono text-[11px] ${
                          ok
                            ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/50 dark:bg-emerald-950/25 text-emerald-800 dark:text-emerald-200'
                            : 'border-rose-400 dark:border-rose-700 bg-rose-50/60 dark:bg-rose-950/35 text-rose-800 dark:text-rose-200'
                        }`}
                      >
                        {c.str}: {ok ? 'OK' : `FAIL (got ${c.actual ? 'ACCEPT' : 'REJECT'})`}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Grammar A (Reference BNF — editable for free comparison)
                </label>
                <textarea
                  rows={4}
                  value={cmpBnfText}
                  onChange={(e) => {
                    setCmpBnfText(e.target.value);
                    setFuzzResult(null);
                  }}
                  spellCheck={false}
                  className="w-full p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#111214] font-mono text-xs sm:text-sm text-neutral-900 dark:text-emerald-300"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Grammar B (Your EBNF Solution: <code>{'{rep}'}</code>, <code>{'[opt]'}</code>, <code>(a|b)</code>)
                </label>
                <textarea
                  rows={4}
                  value={cmpEbnfText}
                  onChange={(e) => {
                    setCmpEbnfText(e.target.value);
                    setFuzzResult(null);
                    setEbnfCheckReport(null);
                  }}
                  spellCheck={false}
                  className="w-full p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#111214] font-mono text-xs sm:text-sm text-neutral-900 dark:text-amber-300"
                />
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-1 min-w-[220px] items-center gap-2">
                  <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 shrink-0">
                    Probe String:
                  </label>
                  <input
                    type="text"
                    value={probeString}
                    onChange={(e) => setProbeString(e.target.value)}
                    placeholder="e.g. a+a or aaab"
                    className="flex-1 px-3 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#1a1a1c] font-mono text-xs sm:text-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={runEquivalenceFuzzer}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 text-xs font-semibold whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Fuzz A vs. B
                </button>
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
                  <span className="font-semibold">Grammar B (Your EBNF):</span> {ebnfProbe.accepted ? 'ACCEPTED' : 'REJECTED'}
                </div>
              </div>
            </div>

            {fuzzResult && (
              <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] p-4 space-y-3 text-xs">
                <div className="font-semibold text-neutral-900 dark:text-neutral-100 tabular-nums">
                  Fuzzer tested {fuzzResult.tested} candidate strings across Grammar A and Grammar B:
                </div>
                {fuzzResult.bnfOnly.length === 0 && fuzzResult.ebnfOnly.length === 0 ? (
                  <div className="text-emerald-700 dark:text-emerald-400 font-semibold">
                    Zero counterexamples across {fuzzResult.tested} strings — Grammars match!
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="rounded-lg border border-amber-400/60 bg-amber-50/50 dark:bg-amber-950/20 p-3">
                      <div className="font-semibold text-amber-800 dark:text-amber-300 mb-1">
                        Accepted ONLY by Grammar A ({fuzzResult.bnfOnly.length})
                      </div>
                      <div className="font-mono">{fuzzResult.bnfOnly.join(', ') || 'None'}</div>
                    </div>
                    <div className="rounded-lg border border-rose-400/60 bg-rose-50/50 dark:bg-rose-950/20 p-3">
                      <div className="font-semibold text-rose-800 dark:text-rose-300 mb-1">
                        Accepted ONLY by Grammar B ({fuzzResult.ebnfOnly.length})
                      </div>
                      <div className="font-mono">{fuzzResult.ebnfOnly.join(', ') || 'None'}</div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* LAB 3: PRECEDENCE, ASSOCIATIVITY & AMBIGUITY SOLVER                  */}
      {/* ==================================================================== */}
      {activeLab === 'lab-parse-tree' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-emerald-300 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/15 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {TREE_CHALLENGES.map((c, idx) => {
                  const solved = solvedProblems.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setTreeChallengeIdx(idx);
                        setExprInput(c.setupExpr);
                        if (idx === 0) { setStratified(true); setMinusAssoc('right'); }
                        if (idx === 1) { setStratified(true); setExpAssoc('left'); }
                        if (idx === 2) { setStratified(true); }
                        if (idx === 3) { setStratified(true); setExpAssoc('right'); }
                        if (idx === 4) { setStratified(false); }
                        if (idx === 5) { setStratified(true); setMinusAssoc('left'); }
                        setTreeCheckMsg(null);
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                        treeChallengeIdx === idx
                          ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                          : 'border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#1e1f23] text-neutral-700 dark:text-neutral-200'
                      }`}
                    >
                      {solved ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Trophy className="w-3.5 h-3.5" />}
                      {c.title.split(':')[0]}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  const res = activeTreeChallenge.check();
                  setTreeCheckMsg(res);
                  if (res.ok) markProblemSolved(activeTreeChallenge.id, 'lab-parse-tree');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" /> Check Configuration
              </button>
            </div>
            <div className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">{activeTreeChallenge.title}</div>
            <p className="text-xs text-neutral-700 dark:text-neutral-300">{activeTreeChallenge.prompt}</p>
            {treeCheckMsg && (
              <div
                className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                  treeCheckMsg.ok
                    ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                    : 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'
                }`}
              >
                {treeCheckMsg.text}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6 space-y-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
              <div className="lg:col-span-5">
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1.5">
                  Arithmetic Expression (supports numbers for live eval, or symbols):
                </label>
                <input
                  type="text"
                  value={exprInput}
                  onChange={(e) => {
                    setExprInput(e.target.value);
                    setTreeCheckMsg(null);
                  }}
                  placeholder="e.g. 10 - 4 - 2 or A + B * C ** D"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111214] font-mono text-sm"
                />
              </div>
              <div className="lg:col-span-7 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => setStratified((s) => !s)}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap ${
                    stratified ? 'bg-emerald-700 text-white' : 'bg-amber-600 text-white'
                  }`}
                >
                  {stratified ? 'Grammar: Stratified (** > * > +)' : 'Grammar: Flat Ambiguous (<E> op <E>)'}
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

            {exprTreesResult.error ? (
              <div className="rounded-xl border border-rose-400 bg-rose-50/70 dark:bg-rose-950/30 p-3.5 text-xs text-rose-900 dark:text-rose-200">
                {exprTreesResult.error}
              </div>
            ) : (
              <div className={`grid grid-cols-1 ${exprTreesResult.astTrees.length > 1 ? 'lg:grid-cols-2' : ''} gap-4`}>
                {exprTreesResult.astTrees.map((item, i) => {
                  const numVal = evaluateNumericAst(item.tree);
                  return (
                    <div key={i} className="space-y-2">
                      <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#111214] px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-neutral-700 dark:text-neutral-300">{item.title}</span>
                        <div className="flex items-center gap-2 font-mono">
                          <code className="font-bold text-emerald-700 dark:text-emerald-400">{item.evaluated}</code>
                          {numVal !== null && (
                            <span className="px-2 py-0.5 rounded bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950 font-bold tabular-nums">
                              = {numVal}
                            </span>
                          )}
                        </div>
                      </div>
                      <SvgDerivationTree tree={item.tree} />
                    </div>
                  );
                })}
              </div>
            )}

            <div className="pt-3 border-t border-neutral-100 dark:border-neutral-800">
              <button
                type="button"
                onClick={() => setShowDanglingCompare((v) => !v)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline"
              >
                <ChevronDown className={`w-4 h-4 transition-transform ${showDanglingCompare ? 'rotate-180' : ''}`} />
                {showDanglingCompare ? 'Hide Dangling-Else Trees' : 'Inspect Dangling-Else Parse Trees (`<matched>` vs `<unmatched>`)'}
              </button>
              {showDanglingCompare && (
                <ConceptDiagram
                  diagramId="dangling-else-trees"
                  caption="Ambiguous vs. matched/unmatched resolution for `if c1 then if c2 then s1 else s2`."
                />
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* LAB 4: ATTRIBUTE GRAMMAR SOLVER                                      */}
      {/* ==================================================================== */}
      {activeLab === 'lab-attribute-grammar' && (
        <div className="space-y-5">
          <div className="rounded-2xl border border-emerald-300 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/15 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {ATTR_CHALLENGES.map((c, idx) => {
                  const solved = solvedProblems.includes(c.id);
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setAttrChallengeIdx(idx);
                        if (idx === 0) {
                          setAttrLhs('A'); setAttrOp1('B'); setAttrOp2('C'); setAttrOperator('+');
                          setSymTable({ A: 'int', B: 'real', C: 'int' });
                          setAllowWidening(false);
                        } else if (idx === 1) {
                          setAttrLhs('A'); setAttrOp1('B'); setAttrOp2('C'); setAttrOperator('+');
                          setSymTable({ A: 'real', B: 'int', C: 'int' });
                          setAllowWidening(false);
                        } else if (idx === 2) {
                          setAttrLhs('A'); setAttrOp1('B'); setAttrOp2('C'); setAttrOperator('*');
                          setSymTable({ A: 'real', B: 'int', C: 'int' });
                          setAllowWidening(true);
                        } else if (idx === 3) {
                          setAttrLhs('C'); setAttrOp1('A'); setAttrOp2('B'); setAttrOperator('+');
                          setSymTable({ A: 'real', B: 'int', C: 'int' });
                          setAllowWidening(true);
                        } else if (idx === 4) {
                          setAttrLhs('A'); setAttrOp1('A'); setAttrOp2('B'); setAttrOperator('+');
                          setSymTable({ A: 'int', B: 'int', C: 'int' });
                          setAllowWidening(false);
                        } else {
                          setAttrLhs('B'); setAttrOp1('A'); setAttrOp2('C'); setAttrOperator('+');
                          setSymTable({ A: 'int', B: 'int', C: 'int' });
                          setAllowWidening(false);
                        }
                        setAttrCheckMsg(null);
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                        attrChallengeIdx === idx
                          ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                          : 'border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#1e1f23] text-neutral-700 dark:text-neutral-200'
                      }`}
                    >
                      {solved ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Trophy className="w-3.5 h-3.5" />}
                      {c.title.split(':')[0]}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => {
                  const res = activeAttrChallenge.check();
                  setAttrCheckMsg(res);
                  if (res.ok) markProblemSolved(activeAttrChallenge.id, 'lab-attribute-grammar');
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" /> Verify Solution
              </button>
            </div>
            <div className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">{activeAttrChallenge.title}</div>
            <p className="text-xs text-neutral-700 dark:text-neutral-300">{activeAttrChallenge.prompt}</p>
            {attrCheckMsg && (
              <div
                className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                  attrCheckMsg.ok
                    ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                    : 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'
                }`}
              >
                {attrCheckMsg.text}
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 sm:p-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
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
                              setAttrCheckMsg(null);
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
                    2. Expression &amp; Policy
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

              <div className="lg:col-span-7">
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
                        <div>{'<var>[LHS] = '}{symTable[attrLhs]}</div>
                        <div>{'<var>[2] = '}{symTable[attrOp1]}</div>
                        <div>{'<var>[3] = '}{symTable[attrOp2]}</div>
                      </div>
                    </div>
                    <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/60 dark:bg-amber-950/20 p-3">
                      <div className="text-amber-800 dark:text-amber-300 font-semibold">2. Inherited Flow</div>
                      <div className="font-mono mt-1 text-neutral-900 dark:text-neutral-100">
                        {'<expr>.expected'}
                        <div className="font-bold">← {expectedType}</div>
                      </div>
                    </div>
                    <div className="rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50/60 dark:bg-emerald-950/20 p-3">
                      <div className="text-emerald-800 dark:text-emerald-300 font-semibold">3. Synthesized Flow</div>
                      <div className="font-mono mt-1 text-neutral-900 dark:text-neutral-100">
                        {'<expr>.actual'}
                        <div className="font-bold">= {actualType}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* LAB 5: L1 CODING PROBLEMS, STACK VM & M_BIN                          */}
      {/* ==================================================================== */}
      {activeLab === 'lab-stack-bin' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-emerald-300 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/15 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {L1_PROBLEMS.map((p, idx) => {
                  const solved = solvedProblems.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setL1ProblemIdx(idx);
                        setL1Code(p.starterCode);
                        setL1InitMem(p.initMem);
                        setVmStepIdx(0);
                        setVmPlaying(false);
                        setL1CheckMsg(null);
                        setL1HintOpen(false);
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                        l1ProblemIdx === idx
                          ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                          : 'border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#1e1f23] text-neutral-700 dark:text-neutral-200'
                      }`}
                    >
                      {solved ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Trophy className="w-3.5 h-3.5" />}
                      {p.title.split(':')[0]}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setL1HintOpen((h) => !h)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#242528] text-xs font-medium"
                >
                  <HelpCircle className="w-3.5 h-3.5" /> {l1HintOpen ? 'Hide Hint' : 'Hint'}
                </button>
                <button
                  type="button"
                  onClick={runL1ProblemCheck}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5" /> Run &amp; Grade Program
                </button>
              </div>
            </div>
            <div className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">{activeL1Problem.title}</div>
            <p className="text-xs text-neutral-700 dark:text-neutral-300">{activeL1Problem.prompt}</p>
            {l1HintOpen && (
              <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/25 px-3 py-2 text-xs text-amber-950 dark:text-amber-200">
                <strong>Hint:</strong> {activeL1Problem.hint}
              </div>
            )}
            {l1CheckMsg && (
              <div
                className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                  l1CheckMsg.ok
                    ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                    : 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'
                }`}
              >
                {l1CheckMsg.text}
              </div>
            )}
          </div>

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
                      setL1CheckMsg(null);
                    }}
                    className="px-2.5 py-1 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-[#2f3034]"
                  >
                    Preset: {pr.label}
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
              <div className="lg:col-span-4 space-y-2">
                <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                  L1 / While Program Editor:
                </label>
                <textarea
                  rows={8}
                  value={l1Code}
                  onChange={(e) => {
                    setL1Code(e.target.value);
                    setVmStepIdx(0);
                    setVmPlaying(false);
                    setL1CheckMsg(null);
                  }}
                  spellCheck={false}
                  className="w-full p-3.5 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#111214] font-mono text-xs sm:text-sm text-neutral-900 dark:text-emerald-300"
                />
                {compiledVm.error && <div className="text-xs text-rose-500">{compiledVm.error}</div>}
              </div>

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
                      <div className="text-[10px] text-neutral-400">OPERAND STACK</div>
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
                onChange={(e) => setBinInput(e.target.value.replace(/[^01]/g, '').slice(0, 12))}
                placeholder="Type binary bits e.g. 10101"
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
      {/* LAB 6: WP PROBLEM SOLVER, COUNTEREXAMPLES & LOOP INVARIANT           */}
      {/* ==================================================================== */}
      {activeLab === 'lab-wp-hoare' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-emerald-300 dark:border-emerald-900/70 bg-emerald-50/40 dark:bg-emerald-950/15 p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-1.5">
                {WP_PROBLEMS.map((p, idx) => {
                  const solved = solvedProblems.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setWpProblemIdx(idx);
                        setWpProgram(p.program);
                        setWpPost(p.post);
                        setUserWpAnswer('');
                        setWpSolveResult(null);
                        setWpHintOpen(false);
                        setShowSymbolicWork(false);
                      }}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${
                        wpProblemIdx === idx
                          ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                          : 'border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#1e1f23] text-neutral-700 dark:text-neutral-200'
                      }`}
                    >
                      {solved ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Trophy className="w-3.5 h-3.5" />}
                      {p.title.split(':')[0]}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => setWpHintOpen((h) => !h)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#242528] text-xs font-medium"
              >
                <HelpCircle className="w-3.5 h-3.5" /> {wpHintOpen ? 'Hide Hint' : 'Hint'}
              </button>
            </div>

            <div className="font-semibold text-sm text-neutral-900 dark:text-neutral-100">{activeWpProblem.title}</div>
            <p className="text-xs text-neutral-700 dark:text-neutral-300">{activeWpProblem.prompt}</p>

            {wpHintOpen && (
              <div className="rounded-lg border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/25 px-3 py-2 text-xs text-amber-950 dark:text-amber-200">
                <strong>Hint:</strong> {activeWpProblem.hint}
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={userWpAnswer}
                onChange={(e) => {
                  setUserWpAnswer(e.target.value);
                  setWpSolveResult(null);
                }}
                placeholder="Type your simplified WP inequality, e.g. x > 4"
                className="flex-1 px-3.5 py-2 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-[#111214] font-mono text-sm"
              />
              <button
                type="button"
                onClick={checkUserWpSolution}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold whitespace-nowrap"
              >
                <Play className="w-3.5 h-3.5" /> Check My WP Answer
              </button>
            </div>

            {wpSolveResult && (
              <div
                className={`rounded-lg border px-3 py-2 text-xs font-semibold ${
                  wpSolveResult.ok
                    ? 'border-emerald-400 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-200'
                    : 'border-rose-400 bg-rose-50/70 dark:bg-rose-950/30 text-rose-800 dark:text-rose-200'
                }`}
              >
                {wpSolveResult.text}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Symbolic Backward Substitution Workbench */}
            <div className="lg:col-span-7 rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                  Hoare Backward Substitution Sandbox
                </h2>
                <button
                  type="button"
                  onClick={() => setShowSymbolicWork((s) => !s)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-semibold"
                >
                  {showSymbolicWork ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  {showSymbolicWork ? 'Hide Auto-WP Derivation' : 'Reveal Auto-WP Derivation'}
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-neutral-700 dark:text-neutral-300 mb-1">
                    Statements (`;` or newline):
                  </label>
                  <textarea
                    rows={3}
                    value={wpProgram}
                    onChange={(e) => setWpProgram(e.target.value)}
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
                    onChange={(e) => setWpPost(e.target.value)}
                    spellCheck={false}
                    className="w-full p-3 rounded-xl border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#111214] font-mono text-xs text-neutral-900 dark:text-emerald-300"
                  />
                </div>
              </div>

              {showSymbolicWork && !wpAnalysis.error && (
                <div className="space-y-2.5">
                  <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-3.5 text-xs">
                    <div className="font-semibold text-emerald-800 dark:text-emerald-300">
                      Weakest Precondition (Working Backward):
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
              {wpAnalysis.error && <div className="text-xs text-rose-500">{wpAnalysis.error}</div>}
            </div>

            {/* Concrete Initial State Prober + Loop Invariant Tester */}
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5 space-y-3">
                <h3 className="font-display text-base font-semibold text-neutral-900 dark:text-neutral-100">
                  Test Concrete Boundary Inputs
                </h3>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  Plug in numbers right around your solved boundary to verify where `{wpPost}` passes vs. fails!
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
                      ? 'Postcondition HOLDS on this input'
                      : concreteRun.postHolds === false
                      ? 'Postcondition FAILS on this input (Counterexample!)'
                      : concreteRun.error ?? 'State executed'}
                  </div>
                  <div className="font-mono mt-1 tabular-nums">
                    Final state: {wpDetectedVars.map((v) => `${v}=${concreteRun.finalVars[v] ?? 0}`).join(', ')}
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

          {/* Written Proof & Diagram Prompts */}
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-5">
            <button
              type="button"
              onClick={() => setShowProofRubrics((s) => !s)}
              className="w-full flex items-center justify-between text-sm font-semibold text-neutral-900 dark:text-neutral-100"
            >
              <span>Written Proof &amp; Diagram Exam Problems ({ESSAY_DIAGRAM_PROMPTS.length})</span>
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
                        {openModel ? 'Hide Solution' : 'Check Model Proof'}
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
