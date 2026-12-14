import React, { useMemo, useState } from 'react';
import { BookMarked, Search, X } from 'lucide-react';
import type { ChapterNumber } from '../types';

interface QuickItem {
  term: string;
  short: string;
}

interface QuickGroup {
  id: string;
  chapter: ChapterNumber;
  title: string;
  items: QuickItem[];
}

const QUICK_GROUPS: QuickGroup[] = [
  {
    id: 'qs-ch1-reasons-domains',
    chapter: 1,
    title: 'Ch. 1 · Why Study PL & Programming Domains',
    items: [
      { term: '6 Reasons', short: 'Express ideas, choose language, learn faster, know implementation cost, use full language, advance computing.' },
      { term: 'Sapir-Whorf', short: 'Language constructs shape the algorithms you think of (not Turing power).' },
      { term: 'Scientific', short: 'Floats, matrices, counting loops → Fortran, ALGOL 60.' },
      { term: 'Business', short: 'Decimal math, strings, reports → COBOL.' },
      { term: 'AI', short: 'Symbolic list/logic manipulation → LISP, Scheme, Prolog.' },
      { term: 'Systems', short: 'OS kernels, bit/memory speed, low overhead → C, BLISS, PL/S.' },
      { term: 'Web', short: 'Markup (HTML), client script (JS), server script (PHP/Python/Java).' }
    ]
  },
  {
    id: 'qs-ch1-criteria',
    chapter: 1,
    title: 'Ch. 1 · Language Evaluation Criteria & Table 1.1',
    items: [
      { term: 'Readability', short: 'Ease of reading/maintaining (post-1970s priority; maintenance = 2–4× dev cost).' },
      { term: 'Writability', short: 'Ease of writing code for a domain.' },
      { term: 'Reliability', short: 'Performs to spec under all conditions.' },
      { term: 'Simplicity', short: 'Few constructs; avoid feature multiplicity (i++, ++i, i+=1, i=i+1) & operator overloading.' },
      { term: 'Orthogonality', short: 'Small primitives combine freely in any valid way with uniform meaning (e.g., VAX ADDL).' },
      { term: 'Data Types & Syntax', short: 'Explicit booleans > int flags; readable end-words (end if > }); form matches meaning.' },
      { term: 'Abstraction', short: 'Process (subprograms) + Data (ADTs/classes); boosts Writability + Reliability.' },
      { term: 'Expressivity', short: 'Concise high-level forms (e.g., for loops, Perl/Python ops); Writability + Reliability.' },
      { term: 'Type Checking', short: 'Compile-time (static, cheaper) or run-time (dynamic) error checks; Reliability.' },
      { term: 'Exception Handling', short: 'Intercept runtime errors & recover gracefully; Reliability ONLY.' },
      { term: 'Restricted Aliasing', short: 'Avoid 2+ names/pointers to same memory cell (C unions/pointers); Reliability ONLY.' },
      { term: 'Table 1.1 Summary', short: 'Readability = 4 (Simp/Orth/Types/Syn); Writability = 6 (+Abstr/Expr); Reliability = all 9.' },
      { term: '7 Cost Factors', short: 'Training, writing, compiling, executing, implementation system, poor reliability, maintenance.' },
      { term: 'Secondary Criteria', short: 'Portability, Generality, Well-definedness.' }
    ]
  },
  {
    id: 'qs-ch1-arch-impl',
    chapter: 1,
    title: 'Ch. 1 · Influences & Implementation Systems',
    items: [
      { term: 'von Neumann Arch', short: 'Single memory holds instructions + data → drives Imperative variables & assignment.' },
      { term: 'von Neumann Bottleneck', short: 'Memory-to-CPU bus speed limits execution throughput.' },
      { term: 'Fetch-Execute Cycle', short: '1. Fetch instruction[PC] → 2. Increment PC → 3. Decode → 4. Execute → repeat.' },
      { term: 'Functional Roots', short: 'Mathematical recursive functions / lambda calculus → LISP, ML, Haskell.' },
      { term: 'Pure Compilation', short: 'Translate to machine code once; Lexer → Syntax → Semantic/ICG → Optimizer → Code Gen.' },
      { term: 'Symbol Table', short: 'Compile-time DB storing identifier names, types, scopes, attributes.' },
      { term: 'Pure Interpretation', short: 'Fetch/decode/run source directly; zero compile, easy debug, 10–100× slower, more RAM.' },
      { term: 'Hybrid / JIT', short: 'Compile to bytecode (IL), then interpret or JIT-compile hot blocks (Java, C#/.NET, Perl).' },
      { term: 'Preprocessor', short: 'Macro text substitution before compilation (#include, #define in C).' }
    ]
  },
  {
    id: 'qs-ch2-early',
    chapter: 2,
    title: 'Ch. 2 · Early Pioneers & First High-Level Languages (1945–1960)',
    items: [
      { term: '1945 · Plankalkül', short: 'Konrad Zuse; first high-level language design; never implemented; published 1972.' },
      { term: '1949 · Short Code', short: 'John Mauchly (BINAC); first implemented interpretive math-code system (01–99 codes).' },
      { term: '1953 · Speedcoding', short: 'John Backus (IBM 701); interpretive floating-point & pseudo-index registers.' },
      { term: '1957 · Fortran I', short: 'John Backus (IBM 704); first compiled HLL; proved compiled code rivals assembly; static storage.' },
      { term: 'Fortran II–95', short: 'II: independent compilation; IV/77: logical IF, fixed-length strings; 90: recursion/modules.' },
      { term: '1959 · LISP', short: 'John McCarthy (MIT); first functional language; AI list processing, atoms/lists, GC, recursion.' },
      { term: '1958 · ALGOL 58', short: 'Joint US/Europe committee; introduced compound statements & BNF (by Backus).' },
      { term: '1960 · ALGOL 60', short: 'Peter Naur edited; block structure, lexical scope, recursion, pass-by-value & name; no I/O.' },
      { term: '1960 · COBOL', short: 'Grace Hopper / FLOW-MATIC roots; DoD business standard; hierarchical records, English syntax.' }
    ]
  },
  {
    id: 'qs-ch2-modern',
    chapter: 2,
    title: 'Ch. 2 · Timesharing, OOP, Logic & Modern Era (1964–2000s)',
    items: [
      { term: '1964 · BASIC', short: 'Kemeny & Kurtz (Dartmouth); first widespread timesharing terminal teaching language.' },
      { term: '1964 · PL/I', short: 'IBM "everything" language (Fortran+COBOL+ALGOL); too huge, poor readability.' },
      { term: '1962/64 · APL & SNOBOL', short: 'APL (Iverson): array ops, unreadable symbols; SNOBOL: string pattern matching.' },
      { term: '1967 · SIMULA 67', short: 'Nygaard & Dahl; classes & coroutines; foundation of OOP.' },
      { term: '1968 · ALGOL 68', short: 'Extreme orthogonality, user-defined types, dynamic arrays; hard to read/describe.' },
      { term: '1971 · Pascal', short: 'Niklaus Wirth; clean structured teaching language; weak I/O & fixed array sizes.' },
      { term: '1972 · C', short: 'Dennis Ritchie (Bell Labs); UNIX systems language; BCPL/B roots, minimal type checks.' },
      { term: '1972 · Prolog', short: 'Colmerauer/Kowalski; logic programming (facts + Horn-clause rules + resolution).' },
      { term: '1983 · Ada', short: 'DoD (Jean Ichbiah); packages, generic units, exception handling, concurrency (tasks).' },
      { term: '1980 · Smalltalk', short: 'Alan Kay (Xerox PARC); first pure OOP language + GUI desktop; dynamic typing.' },
      { term: '1985 · C++', short: 'Bjarne Stroustrup; C + Simula classes; hybrid OOP + zero-overhead speed.' },
      { term: '1995 · Java', short: 'Sun (Gosling); C++ cleanup (no pointers/MI), single inheritance, JVM bytecode.' },
      { term: '1995 · JS / PHP', short: 'JS (Eich/Netscape): client browser scripting; PHP: HTML-embedded server scripting.' },
      { term: '2000 · C#', short: 'Microsoft (.NET); Java-like + properties, structs, delegates, events, CLR.' }
    ]
  },
  {
    id: 'qs-ch3-syntax',
    chapter: 3,
    title: 'Ch. 3 · Syntax, Chomsky Hierarchy & BNF/EBNF',
    items: [
      { term: 'Syntax vs Semantics', short: 'Syntax = valid form/structure; Semantics = meaning of expressions, statements, program units.' },
      { term: 'Lexeme vs Token', short: 'Lexeme = lowest-level character sequence (sum, 42); Token = category (ident, int_lit).' },
      { term: 'Recognizer vs Generator', short: 'Recognizer = parser checks membership; Generator = grammar produces valid sentences.' },
      { term: 'Chomsky Type 3', short: 'Regular grammar · FSM · lexical tokens (identifiers, numbers).' },
      { term: 'Chomsky Type 2', short: 'Context-Free (CFG/BNF) · Pushdown Automaton · program syntax (nesting/recursion).' },
      { term: 'Chomsky Type 1', short: 'Context-Sensitive · Linear Bounded Automaton.' },
      { term: 'Chomsky Type 0', short: 'Unrestricted · Turing Machine · recursively enumerable.' },
      { term: 'BNF Metasymbols', short: '::= (is defined as), | (or), <nonterminal>, terminal literals; uses recursion for repetition.' },
      { term: 'EBNF Additions', short: '[optional], {0-or-more}, (group | alt); same generative power as BNF, shorter rules.' },
      { term: 'EBNF Trap', short: '{a}{b} means a*b* (all a’s then all b’s), NOT interleaved {a | b}.' },
      { term: 'Derivation', short: 'Start symbol → sentential forms → sentence (terminals only); Leftmost vs Rightmost.' },
      { term: 'Ambiguity', short: 'One sentence has ≥ 2 distinct parse trees (or ≥ 2 leftmost derivations).' },
      { term: 'Precedence Rule', short: 'Operators lower/deeper in the parse tree evaluate FIRST (separate nonterminals per level).' },
      { term: 'Associativity Rule', short: 'Left recursion (E → E + T) = left-assoc; Right recursion (F → P ^ F) = right-assoc.' },
      { term: 'Dangling-Else Fix', short: 'Split <stmt> into <matched> (both branches matched) and <unmatched>; else binds nearest if.' }
    ]
  },
  {
    id: 'qs-ch3-attributes',
    chapter: 3,
    title: 'Ch. 3 · Attribute Grammars (Static Semantics)',
    items: [
      { term: 'Static Semantics', short: 'Compile-time rules BNF cannot express (declaration before use, type compatibility).' },
      { term: 'Synthesized Attr S(X)', short: 'Computed bottom-up from children nodes only (e.g., actual_type).' },
      { term: 'Inherited Attr I(X)', short: 'Passed top-down or across siblings from parent/siblings (e.g., expected_type).' },
      { term: 'Intrinsic Attr', short: 'Synthesized attribute at a leaf node given directly by symbol table / lexicon.' },
      { term: 'Semantic Function', short: 'Equation computing S(LHS) or I(child) on a grammar rule.' },
      { term: 'Predicate Function', short: 'Boolean condition checked on attributes (e.g., actual_type == expected_type).' }
    ]
  },
  {
    id: 'qs-ch3-operational',
    chapter: 3,
    title: 'Ch. 3 · Operational Semantics & While/L1 Machine',
    items: [
      { term: 'Core Idea', short: 'Meaning = sequence of state changes on a real or abstract virtual machine.' },
      { term: 'Critique', short: 'Clear for implementers; circular/machine-dependent if built on concrete hardware/software.' },
      { term: 'Natural vs Structural', short: 'Big-step (⟨c, σ⟩ ⇓ σ′ final state) vs Small-step (⟨c, σ⟩ ⇒ ⟨c′, σ′⟩ single step).' },
      { term: 'skip', short: 'No-op; leaves store σ and operand stack unchanged.' },
      { term: 'x := e', short: 'Evaluate e onto stack, then STORE x (pops value into σ[x]).' },
      { term: 'c1 ; c2', short: 'Sequential composition: emit code(c1) followed by code(c2).' },
      { term: 'if b then c1 else c2', short: 'eval(b); FJUMP else_lbl; code(c1); JUMP end_lbl; else_lbl: code(c2); end_lbl.' },
      { term: 'while b do c', short: 'top: eval(b); FJUMP exit; code(c); JUMP top; exit.' },
      { term: 'repeat c until b', short: 'Syntax: repeat c until b ≡ c ; while !b do c (runs c ≥ 1 time; stops when b is true).' },
      { term: 'do c while b', short: 'Syntax: do c while b ≡ c ; while b do c (runs c ≥ 1 time; repeats while b is true).' }
    ]
  },
  {
    id: 'qs-ch3-denotational',
    chapter: 3,
    title: 'Ch. 3 · Denotational Semantics',
    items: [
      { term: 'Core Idea', short: 'Most rigorous; maps syntactic constructs to mathematical objects/functions (Scott domain theory).' },
      { term: 'Foundation', short: 'Recursive function theory + lambda calculus; compositional (whole = function of parts).' },
      { term: 'Critique', short: 'Too mathematically complex for everyday programmers; best for standards & verification theory.' },
      { term: 'Program State (σ)', short: 'Mapping from variable names to values (or undef/⊥ on error/divergence).' },
      { term: 'M_bin Binary Rule', short: 'M_bin(⟨bin_num⟩0) = 2 * M_bin(⟨bin_num⟩); M_bin(⟨bin_num⟩1) = 2 * M_bin(⟨bin_num⟩) + 1.' },
      { term: 'Sequence C⟦c1; c2⟧σ', short: 'C⟦c2⟧(C⟦c1⟧σ) — feed post-c1 state directly into c2.' },
      { term: 'If C⟦if b then c1 else c2⟧σ', short: 'If B⟦b⟧σ = true then C⟦c1⟧σ else C⟦c2⟧σ (returns ⊥ if error).' },
      { term: 'While Denotation', short: 'Recursive least fixed point: if B⟦b⟧σ then M(while, C⟦c⟧σ) else σ.' }
    ]
  },
  {
    id: 'qs-ch3-axiomatic',
    chapter: 3,
    title: 'Ch. 3 · Axiomatic Semantics & Hoare Logic',
    items: [
      { term: 'Core Idea', short: 'Predicate calculus assertions before & after statements; original goal: formal verification.' },
      { term: 'Least Useful For', short: 'Everyday language users & compiler writers (best for correctness provers).' },
      { term: 'Partial {P} S {Q}', short: 'If P holds initially AND S terminates, then Q holds afterward (does not prove termination).' },
      { term: 'Total [P] S [Q]', short: 'If P holds initially, S is guaranteed to terminate AND Q holds afterward.' },
      { term: 'Weakest Precondition (wp)', short: 'Least restrictive precondition guaranteeing Q if S terminates.' },
      { term: 'skip Rule', short: '{A} skip {A} — wp(skip, Q) = Q.' },
      { term: 'Assignment Axiom', short: 'wp(V := E, Q) = Q[V ← E] (substitute E for every V in Q).' },
      { term: 'Sequence Rule', short: 'wp(S1; S2, Q) = wp(S1, wp(S2, Q)) — work strictly backward!' },
      { term: 'Selection Rule', short: 'wp(if B then S1 else S2, Q) = (B ∧ wp(S1, Q)) ∨ (¬B ∧ wp(S2, Q)).' },
      { term: 'Consequence Rule', short: 'Strengthen pre (P′ ⇒ P) or weaken post (Q ⇒ Q′) to match proof obligations.' },
      { term: 'Loop Rule', short: '{I} while B do S {I ∧ ¬B} where I = loop invariant.' },
      { term: 'Loop Proof (3 Parts)', short: '1. Base: P ⇒ I · 2. Preservation: {I ∧ B} S {I} · 3. Exit: (I ∧ ¬B) ⇒ Q.' },
      { term: 'Hardest Step / Obstacles', short: 'Inventing loop invariant I; blocked by Aliasing & Expression Side-Effects.' }
    ]
  }
];

export const QuickSheetView: React.FC = () => {
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterNumber>('all');
  const [query, setQuery] = useState('');

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return QUICK_GROUPS.filter((g) => chapterFilter === 'all' || g.chapter === chapterFilter)
      .map((g) => {
        if (!q) return g;
        const titleMatches = g.title.toLowerCase().includes(q);
        const items = titleMatches
          ? g.items
          : g.items.filter((it) => it.term.toLowerCase().includes(q) || it.short.toLowerCase().includes(q));
        return { ...g, items };
      })
      .filter((g) => g.items.length > 0);
  }, [chapterFilter, query]);

  const totalShown = useMemo(
    () => filteredGroups.reduce((acc, g) => acc + g.items.length, 0),
    [filteredGroups]
  );

  return (
    <div className="space-y-4">
      {/* Compact Header & Filter Strip */}
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <BookMarked className="w-3.5 h-3.5" /> Shortest-Term Master Reference
            </div>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-neutral-900 dark:text-neutral-50 mt-0.5">
              CSC 145 Quick Sheet (Chapters 1–3)
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#141517] p-1">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 1, label: 'Ch. 1' },
                  { id: 2, label: 'Ch. 2' },
                  { id: 3, label: 'Ch. 3' }
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setChapterFilter(tab.id)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                    chapterFilter === tab.id
                      ? 'bg-neutral-900 dark:bg-neutral-100 text-white dark:text-neutral-950'
                      : 'text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200/60 dark:hover:bg-[#242528]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter terms…"
                aria-label="Filter quick sheet terms"
                className="w-full pl-8 pr-7 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#141517] text-xs text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none focus:border-neutral-400 dark:focus:border-neutral-500"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear quick sheet filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <span className="text-[11px] font-mono tabular-nums text-neutral-500 dark:text-neutral-400 px-1">
              {totalShown} terms
            </span>
          </div>
        </div>
      </div>

      {/* Dense Scannable Grid */}
      {filteredGroups.length === 0 ? (
        <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] py-12 px-4 text-center text-sm text-neutral-500 dark:text-neutral-400">
          No quick sheet entries match "{query}".
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredGroups.map((group) => (
            <section
              key={group.id}
              id={group.id}
              className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] overflow-hidden"
            >
              <div className="px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#202124] flex items-center justify-between gap-2">
                <h2 className="font-display text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-50">
                  {group.title}
                </h2>
                <span className="text-[10px] font-mono tabular-nums text-neutral-500 dark:text-neutral-400 shrink-0">
                  {group.items.length} items
                </span>
              </div>

              <div className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
                {group.items.map((item) => (
                  <div
                    key={`${group.id}-${item.term}`}
                    className="px-4 py-2 grid grid-cols-1 sm:grid-cols-[165px_1fr] gap-0.5 sm:gap-3 items-baseline text-xs"
                  >
                    <div className="font-semibold text-neutral-900 dark:text-neutral-100 font-mono text-[11px] leading-snug">
                      {item.term}
                    </div>
                    <div className="text-neutral-600 dark:text-neutral-300 leading-snug">
                      {item.short}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};
