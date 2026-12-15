import React, { useMemo, useState } from 'react';
import { AlertTriangle, BookMarked, Eye, EyeOff, Search, X } from 'lucide-react';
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

const TABLE_1_1_ROWS: { feature: string; r: boolean; w: boolean; rel: boolean; hook: string }[] = [
  { feature: 'Simplicity', r: true, w: true, rel: true, hook: 'Few constructs; no feature multiplicity' },
  { feature: 'Orthogonality', r: true, w: true, rel: true, hook: 'Small primitives combine freely' },
  { feature: 'Data types', r: true, w: true, rel: true, hook: 'Explicit bool > int 1/0 flags' },
  { feature: 'Syntax design', r: true, w: true, rel: true, hook: 'Clear forms (`end if` > `}`)' },
  { feature: 'Support for abstraction', r: false, w: true, rel: true, hook: 'Subprograms (process) + ADTs (data)' },
  { feature: 'Expressivity', r: false, w: true, rel: true, hook: 'Concise high-level operators' },
  { feature: 'Type checking', r: false, w: false, rel: true, hook: 'Compile-time (static) or runtime checks' },
  { feature: 'Exception handling', r: false, w: false, rel: true, hook: 'Intercept runtime errors cleanly' },
  { feature: 'Restricted aliasing', r: false, w: false, rel: true, hook: 'Block 2 names for 1 memory cell' }
];

const CHOMSKY_LADDER = [
  { type: 'Type 3', name: 'Regular', machine: 'Finite State Machine', role: 'Lexical tokens (identifiers, numbers)' },
  { type: 'Type 2', name: 'Context-Free (CFG/BNF)', machine: 'Pushdown Automaton', role: 'Program syntax (nesting, expressions)' },
  { type: 'Type 1', name: 'Context-Sensitive', machine: 'Linear Bounded Auto.', role: 'Type/length-dependent constraints' },
  { type: 'Type 0', name: 'Unrestricted', machine: 'Turing Machine', role: 'Recursively enumerable languages' }
];

const SEMANTICS_STRIP = [
  {
    name: 'Operational',
    basis: 'Abstract / Virtual Machine',
    meaning: 'Sequence of machine state changes (stack + memory)',
    best: 'Implementers & language manuals',
    flaw: 'Circular / machine-dependent if concrete'
  },
  {
    name: 'Denotational',
    basis: 'Recursive Function & Domain Theory',
    meaning: 'Maps syntax to math functions (state → state)',
    best: 'Most rigorous; standards & theory',
    flaw: 'Too complex for everyday users'
  },
  {
    name: 'Axiomatic',
    basis: 'Formal Predicate Calculus (Hoare)',
    meaning: 'Pre/post logic assertions {P} S {Q}',
    best: 'Formal program verification proofs',
    flaw: 'Least useful for programmers & compilers'
  }
];

const CH2_TIMELINE: { year: string; lang: string; who: string; hook: string }[] = [
  { year: '1945', lang: 'Plankalkül', who: 'Konrad Zuse', hook: '1st HLL design; never built; pub 1972' },
  { year: '1949', lang: 'Short Code', who: 'John Mauchly', hook: '1st interpretive BINAC math codes' },
  { year: '1953', lang: 'Speedcoding', who: 'John Backus', hook: 'IBM 701 float + pseudo-index regs' },
  { year: '1957', lang: 'Fortran I', who: 'John Backus', hook: '1st compiled HLL; static; rivaled asm' },
  { year: '1958', lang: 'ALGOL 58', who: 'ACM/GAMM', hook: 'Compound stmts; BNF notation born' },
  { year: '1959', lang: 'LISP', who: 'John McCarthy', hook: '1st functional; AI lists, GC, recursion' },
  { year: '1960', lang: 'ALGOL 60', who: 'Peter Naur', hook: 'Block scope, recursion, pass-by-name' },
  { year: '1960', lang: 'COBOL', who: 'Grace Hopper', hook: 'DoD business; decimal, records, English' },
  { year: '1964', lang: 'BASIC', who: 'Kemeny & Kurtz', hook: '1st wide timesharing terminal language' },
  { year: '1964', lang: 'PL/I', who: 'IBM', hook: 'Fortran+COBOL+ALGOL kitchen sink' },
  { year: '1967', lang: 'SIMULA 67', who: 'Dahl & Nygaard', hook: 'Classes & coroutines (OOP origin)' },
  { year: '1968', lang: 'ALGOL 68', who: 'Committee', hook: 'Extreme orthogonality; dense syntax' },
  { year: '1971', lang: 'Pascal', who: 'Niklaus Wirth', hook: 'Clean teaching; weak I/O & fixed arrays' },
  { year: '1972', lang: 'C', who: 'Dennis Ritchie', hook: 'UNIX systems; BCPL/B roots; weak checks' },
  { year: '1972', lang: 'Prolog', who: 'Colmerauer', hook: 'Logic programming (Horn clauses)' },
  { year: '1980', lang: 'Smalltalk', who: 'Alan Kay', hook: '1st pure OOP + WIMP GUI; dynamic types' },
  { year: '1983', lang: 'Ada', who: 'Jean Ichbiah', hook: 'DoD; packages, generics, tasks, exceptions' },
  { year: '1985', lang: 'C++', who: 'Stroustrup', hook: 'C + Simula classes; hybrid zero-overhead' },
  { year: '1995', lang: 'Java', who: 'James Gosling', hook: 'C++ cleanup; single inherit; JVM bytecode' },
  { year: '2000', lang: 'C#', who: 'Microsoft', hook: 'Java-like + properties, delegates, CLR' }
];

const QUICK_GROUPS: QuickGroup[] = [
  {
    id: 'qs-ch1-core',
    chapter: 1,
    title: 'Ch. 1 · Domains, Architecture & Implementation',
    items: [
      { term: '6 Reasons', short: 'Express ideas, pick tool, learn faster, know cost, full use, advance computing.' },
      { term: '5 Domains', short: 'Scientific (Fortran), Business (COBOL), AI (LISP/Prolog), Systems (C), Web (HTML/JS/PHP).' },
      { term: 'Maintenance Shift', short: 'Post-1970s maintenance = 2–4× dev cost → Readability #1.' },
      { term: 'von Neumann', short: 'Shared memory (code + data) → Imperative variables & `:=`; bus = bottleneck.' },
      { term: 'Fetch-Execute', short: 'Fetch[PC] → Increment PC → Decode → Execute → Repeat.' },
      { term: 'Pure Compile', short: 'Fast run; Lexer → Parser → Semantic/ICG → Optimizer → Machine Code.' },
      { term: 'Pure Interpret', short: 'Zero compile, easy debug, 10–100× slower (decodes inside loop), more RAM.' },
      { term: 'Hybrid / JIT', short: 'Compile to IL/bytecode, then interpret or JIT hot code (Java, C#, Perl).' },
      { term: 'Preprocessor', short: 'Text macro substitution before compiling (`#include`, `#define`).' }
    ]
  },
  {
    id: 'qs-ch3-bnf',
    chapter: 3,
    title: 'Ch. 3 · Syntax, Derivations, Precedence & Attributes',
    items: [
      { term: 'Syntax vs Semantics', short: 'Syntax = valid form; Semantics = meaning of expressions, statements, units.' },
      { term: 'Lexeme vs Token', short: 'Lexeme = raw chars (`sum`); Token = category (`ident`).' },
      { term: 'Generator vs Recognizer', short: 'Grammar generates sentences; Parser recognizes membership.' },
      { term: 'BNF vs EBNF', short: 'EBNF adds `[opt]`, `{0+}`, `(a|b)`; same generative power as BNF.' },
      { term: 'Ambiguity', short: 'One sentence has ≥ 2 distinct parse trees.' },
      { term: 'Precedence Rule', short: 'Deeper/lower in parse tree = evaluates FIRST (separate nonterminals).' },
      { term: 'Associativity Rule', short: 'Left recursion (`E → E + T`) = left; Right recursion (`F → P ** F`) = right.' },
      { term: 'Dangling-Else', short: 'Split `<matched>` vs `<unmatched>` so `else` binds nearest `if`.' },
      { term: 'Synthesized S(X)', short: 'Bottom-up from children only (`actual_type`).' },
      { term: 'Inherited I(X)', short: 'Top-down / sibling (`expected_type`).' },
      { term: 'Intrinsic / Predicate', short: 'Intrinsic = leaf from symbol table; Predicate = boolean static rule.' }
    ]
  },
  {
    id: 'qs-ch3-sem',
    chapter: 3,
    title: 'Ch. 3 · While/L1 Opcodes, M_bin & Hoare Rules',
    items: [
      { term: 'L1 skip / := / ;', short: '`skip` = nop; `x := e` = eval e, `STORE x`; `;` = sequential.' },
      { term: 'L1 if / while', short: '`if`: eval b, FJUMP else, c1, JMP end; `while`: top: eval b, FJUMP exit, c, JMP top.' },
      { term: 'repeat c until b', short: '`c ; while !b do c` (executes `c` ≥ 1 time; stops when `b` true).' },
      { term: 'do c while b', short: '`c ; while b do c` (executes `c` ≥ 1 time; loops while `b` true).' },
      { term: 'M_bin Rule', short: '`M_bin(w0) = 2·M_bin(w)` · `M_bin(w1) = 2·M_bin(w) + 1`.' },
      { term: 'Denotational Seq', short: '`C⟦c1; c2⟧σ = C⟦c2⟧(C⟦c1⟧σ)` (state maps vars → vals or ⊥).' },
      { term: 'Partial vs Total', short: '`{P} S {Q}` = if terminates, Q holds; `[P] S [Q]` = ALSO guarantees termination.' },
      { term: 'Assign Axiom', short: '`wp(V := E, Q) = Q[V ← E]` (substitute `E` for `V` in `Q`).' },
      { term: 'Seq & If WP', short: '`wp(S1;S2,Q)=wp(S1,wp(S2,Q))`; `if`: `(B∧wp(S1,Q)) ∨ (¬B∧wp(S2,Q))`.' },
      { term: 'Loop Proof (3)', short: '1. `P ⇒ I` · 2. `{I ∧ B} S {I}` · 3. `(I ∧ ¬B) ⇒ Q`.' },
      { term: 'Axiomatic Limits', short: 'Hardest: inventing `I`; broken by Aliasing & Side-effects.' }
    ]
  }
];

const EXAM_TRAPS: { trap: string; truth: string }[] = [
  { trap: '{a}{b} ≡ {a|b}', truth: '{a}{b} = a*b* (all a’s before b’s), NOT a^n b^n or interleaved!' },
  { trap: 'P[V ← E] swaps E→V', truth: 'Reads "replace every V in P with E" (NOT replace E with V).' },
  { trap: 'Highest tree node first', truth: 'LOWEST (deepest) operator in parse tree evaluates FIRST.' },
  { trap: 'Pure interpreter faster', truth: '10–100× SLOWER than compiled (decodes source on every loop).' },
  { trap: '{P} c {Q} proves halt', truth: 'Partial correctness assumes termination; [P] c [Q] proves termination.' },
  { trap: 'repeat-until ≡ while !b', truth: 'Needs initial `c` first: `c ; while !b do c` (always runs ≥ 1 time).' }
];

export const QuickSheetView: React.FC = () => {
  const [chapterFilter, setChapterFilter] = useState<'all' | ChapterNumber>('all');
  const [query, setQuery] = useState('');
  const [blurRecall, setBlurRecall] = useState(false);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});

  const q = query.trim().toLowerCase();

  const toggleReveal = (key: string) => {
    setRevealedKeys((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const isRevealed = (key: string) => !blurRecall || !!revealedKeys[key];

  const filteredGroups = useMemo(() => {
    return QUICK_GROUPS.filter((g) => chapterFilter === 'all' || g.chapter === chapterFilter)
      .map((g) => {
        if (!q) return g;
        const titleMatch = g.title.toLowerCase().includes(q);
        const items = titleMatch
          ? g.items
          : g.items.filter((it) => it.term.toLowerCase().includes(q) || it.short.toLowerCase().includes(q));
        return { ...g, items };
      })
      .filter((g) => g.items.length > 0);
  }, [chapterFilter, q]);

  const filteredTimeline = useMemo(() => {
    if (chapterFilter !== 'all' && chapterFilter !== 2) return [];
    if (!q) return CH2_TIMELINE;
    return CH2_TIMELINE.filter(
      (r) =>
        r.year.includes(q) ||
        r.lang.toLowerCase().includes(q) ||
        r.who.toLowerCase().includes(q) ||
        r.hook.toLowerCase().includes(q)
    );
  }, [chapterFilter, q]);

  const showCh1Matrix =
    (chapterFilter === 'all' || chapterFilter === 1) &&
    (!q || TABLE_1_1_ROWS.some((r) => `${r.feature} ${r.hook}`.toLowerCase().includes(q)) || 'table 1.1 readability writability reliability'.includes(q));

  const showCh3Visuals =
    (chapterFilter === 'all' || chapterFilter === 3) &&
    (!q || 'chomsky regular context free turing operational denotational axiomatic hoare wp'.includes(q) || CHOMSKY_LADDER.some((c) => `${c.type} ${c.name} ${c.machine} ${c.role}`.toLowerCase().includes(q)) || SEMANTICS_STRIP.some((s) => `${s.name} ${s.basis} ${s.meaning}`.toLowerCase().includes(q)));

  const showTraps =
    !q || EXAM_TRAPS.some((t) => `${t.trap} ${t.truth}`.toLowerCase().includes(q)) || 'trap'.includes(q);

  return (
    <div className="space-y-5">
      {/* Header & Controls */}
      <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              <BookMarked className="w-3.5 h-3.5" /> Shortest-Term Exam Cheat Sheet &amp; Recall Drill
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

            <button
              type="button"
              onClick={() => {
                setBlurRecall((b) => !b);
                setRevealedKeys({});
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold whitespace-nowrap transition-colors ${
                blurRecall
                  ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300'
                  : 'border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#242528] text-neutral-700 dark:text-neutral-200'
              }`}
              title="Blur answers so you can quiz yourself and click rows to reveal"
            >
              {blurRecall ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              {blurRecall ? 'Recall Mode ON (Tap Row)' : 'Quiz Recall Mode'}
            </button>

            <div className="relative flex-1 sm:w-48">
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter terms…"
                aria-label="Filter quick sheet terms"
                className="w-full pl-8 pr-7 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#141517] text-xs text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear filter"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Ch. 1 Table 1.1 Checkmark Matrix */}
      {showCh1Matrix && (
        <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] overflow-hidden">
          <div className="px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#202124] flex items-center justify-between">
            <h2 className="font-display text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-50">
              Ch. 1 · Sebesta Table 1.1 Feature Matrix
            </h2>
            <span className="text-[11px] font-mono text-neutral-500 dark:text-neutral-400">R=4 · W=6 · Rel=9</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-neutral-50/70 dark:bg-[#151619] text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 border-b border-neutral-200 dark:border-neutral-800">
                <tr>
                  <th className="px-4 py-2">Characteristic</th>
                  <th className="px-3 py-2 text-center">Read</th>
                  <th className="px-3 py-2 text-center">Write</th>
                  <th className="px-3 py-2 text-center">Reliab</th>
                  <th className="px-4 py-2">Shortest Hook</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
                {TABLE_1_1_ROWS.map((row) => {
                  const k = `t11-${row.feature}`;
                  const shown = isRevealed(k);
                  return (
                    <tr
                      key={row.feature}
                      onClick={() => blurRecall && toggleReveal(k)}
                      className={blurRecall ? 'cursor-pointer hover:bg-neutral-50 dark:hover:bg-[#232428]' : ''}
                    >
                      <td className="px-4 py-1.5 font-semibold text-neutral-900 dark:text-neutral-100 whitespace-nowrap">
                        {row.feature}
                      </td>
                      <td className="px-3 py-1.5 text-center font-mono font-bold text-emerald-600 dark:text-emerald-400">
                        {shown ? (row.r ? '✓' : '—') : '•'}
                      </td>
                      <td className="px-3 py-1.5 text-center font-mono font-bold text-sky-600 dark:text-sky-400">
                        {shown ? (row.w ? '✓' : '—') : '•'}
                      </td>
                      <td className="px-3 py-1.5 text-center font-mono font-bold text-amber-600 dark:text-amber-400">
                        {shown ? (row.rel ? '✓' : '—') : '•'}
                      </td>
                      <td className={`px-4 py-1.5 text-neutral-600 dark:text-neutral-300 ${shown ? '' : 'blur-xs select-none'}`}>
                        {row.hook}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Ch. 3 Chomsky Ladder + 3 Semantics Side-by-Side Micro-Cards */}
      {showCh3Visuals && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#202124]">
              <h2 className="font-display text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-50">
                Ch. 3 · Chomsky Hierarchy Ladder (Smallest → Largest)
              </h2>
            </div>
            <div className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
              {CHOMSKY_LADDER.map((c) => {
                const k = `chom-${c.type}`;
                const shown = isRevealed(k);
                return (
                  <div
                    key={c.type}
                    onClick={() => blurRecall && toggleReveal(k)}
                    className={`px-4 py-2 grid grid-cols-[62px_1fr] gap-2 text-xs ${blurRecall ? 'cursor-pointer hover:bg-neutral-50 dark:hover:bg-[#232428]' : ''}`}
                  >
                    <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400">{c.type}</span>
                    <div className={shown ? '' : 'blur-xs select-none'}>
                      <span className="font-semibold text-neutral-900 dark:text-neutral-100">{c.name}</span>
                      <span className="text-neutral-500 dark:text-neutral-400"> · {c.machine} · </span>
                      <span className="text-neutral-700 dark:text-neutral-300">{c.role}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] overflow-hidden">
            <div className="px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#202124]">
              <h2 className="font-display text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-50">
                Ch. 3 · 3 Formal Semantics Methods (At-a-Glance)
              </h2>
            </div>
            <div className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
              {SEMANTICS_STRIP.map((s) => {
                const k = `sem-${s.name}`;
                const shown = isRevealed(k);
                return (
                  <div
                    key={s.name}
                    onClick={() => blurRecall && toggleReveal(k)}
                    className={`px-4 py-2 text-xs ${blurRecall ? 'cursor-pointer hover:bg-neutral-50 dark:hover:bg-[#232428]' : ''}`}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <span className="font-bold text-neutral-900 dark:text-neutral-100">{s.name}</span>
                      <span className={`font-mono text-[11px] text-amber-700 dark:text-amber-400 ${shown ? '' : 'blur-xs select-none'}`}>
                        {s.basis}
                      </span>
                    </div>
                    <div className={`text-neutral-600 dark:text-neutral-300 mt-0.5 ${shown ? '' : 'blur-xs select-none'}`}>
                      {s.meaning} · <span className="text-neutral-500 dark:text-neutral-400">Flaw: {s.flaw}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* Compact Concept Cards */}
      {filteredGroups.length > 0 && (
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
                  {group.items.length}
                </span>
              </div>

              <div className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
                {group.items.map((item) => {
                  const k = `${group.id}-${item.term}`;
                  const shown = isRevealed(k);
                  return (
                    <div
                      key={k}
                      onClick={() => blurRecall && toggleReveal(k)}
                      className={`px-4 py-2 grid grid-cols-1 sm:grid-cols-[148px_1fr] gap-0.5 sm:gap-3 items-baseline text-xs ${
                        blurRecall ? 'cursor-pointer hover:bg-neutral-50 dark:hover:bg-[#232428]' : ''
                      }`}
                    >
                      <div className="font-semibold text-neutral-900 dark:text-neutral-100 font-mono text-[11px] leading-snug">
                        {item.term}
                      </div>
                      <div className={`text-neutral-600 dark:text-neutral-300 leading-snug ${shown ? '' : 'blur-xs select-none'}`}>
                        {item.short}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Ch. 2 Language Chronology Compact Table */}
      {filteredTimeline.length > 0 && (
        <section className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] overflow-hidden">
          <div className="px-4 py-2.5 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#202124] flex items-center justify-between">
            <h2 className="font-display text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-50">
              Ch. 2 · Language Evolution Rapid Sheet (1945–2000)
            </h2>
            <span className="text-[10px] font-mono tabular-nums text-neutral-500 dark:text-neutral-400">
              {filteredTimeline.length} milestones
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-neutral-100 dark:divide-neutral-800/80">
            {[filteredTimeline.slice(0, Math.ceil(filteredTimeline.length / 2)), filteredTimeline.slice(Math.ceil(filteredTimeline.length / 2))].map(
              (col, cIdx) => (
                <div key={cIdx} className="divide-y divide-neutral-100 dark:divide-neutral-800/80">
                  {col.map((row) => {
                    const k = `ch2-${row.lang}`;
                    const shown = isRevealed(k);
                    return (
                      <div
                        key={row.lang}
                        onClick={() => blurRecall && toggleReveal(k)}
                        className={`px-4 py-1.5 grid grid-cols-[44px_88px_1fr] gap-2 items-baseline text-xs ${
                          blurRecall ? 'cursor-pointer hover:bg-neutral-50 dark:hover:bg-[#232428]' : ''
                        }`}
                      >
                        <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400 tabular-nums">
                          {row.year}
                        </span>
                        <span className="font-semibold text-neutral-900 dark:text-neutral-100 truncate">
                          {row.lang}
                        </span>
                        <span className={`text-neutral-600 dark:text-neutral-300 ${shown ? '' : 'blur-xs select-none'}`}>
                          {row.who} — {row.hook}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )
            )}
          </div>
        </section>
      )}

      {/* High-Yield Exam Traps Strip */}
      {showTraps && (
        <section className="rounded-2xl border border-amber-300 dark:border-amber-900/70 bg-amber-50/40 dark:bg-amber-950/15 overflow-hidden">
          <div className="px-4 py-2.5 border-b border-amber-200 dark:border-amber-900/60 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <h2 className="font-display text-xs sm:text-sm font-bold text-amber-950 dark:text-amber-200">
              High-Yield Exam Traps (Don’t Miss These)
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 divide-amber-200/70 dark:divide-amber-900/40">
            {EXAM_TRAPS.map((t) => {
              const k = `trap-${t.trap}`;
              const shown = isRevealed(k);
              return (
                <div
                  key={t.trap}
                  onClick={() => blurRecall && toggleReveal(k)}
                  className={`px-4 py-2 text-xs ${blurRecall ? 'cursor-pointer hover:bg-amber-100/40 dark:hover:bg-amber-950/30' : ''}`}
                >
                  <span className="font-mono font-bold text-rose-700 dark:text-rose-400">✗ {t.trap}</span>
                  <span className={`block text-neutral-800 dark:text-neutral-200 mt-0.5 ${shown ? '' : 'blur-xs select-none'}`}>
                    ✓ {t.truth}
                  </span>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
};
