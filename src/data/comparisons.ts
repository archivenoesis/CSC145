import type { ComparisonTable } from '../types';

export const COMPARISON_TABLES: ComparisonTable[] = [
  {
    id: 'implementation-methods',
    title: 'Compilation vs. Pure Interpretation vs. Hybrid + JIT',
    chapterRefs: [1],
    sectionRefIds: ['ch1-7'],
    columns: ['Compilation (C, Fortran)', 'Pure Interpretation (Classic LISP, JS)', 'Hybrid + JIT (Java JVM, .NET)'],
    literalDifference:
      'Compilation translates the entire program to native machine code BEFORE runtime; pure interpretation decodes and executes source statements line-by-line AT runtime; hybrid systems translate source ONCE into portable intermediate bytecode, then interpret or JIT-compile hot methods at runtime.',
    examWatchOut:
      'Pure interpretation is 10–100x slower specifically because statement DECODING happens on every loop pass, NOT because arithmetic is slow. Hybrid systems exist explicitly as a compromise because source statements are decoded only once (tested in Exam 2 Q2 & Exam 3 Q13).',
    rows: [
      {
        criterion: 'Translation Timing',
        cells: [
          {
            id: 'impl-timing-comp',
            text: '100% translated to native machine code ahead of runtime.',
            analogyTitle: 'Translating a Whole Cookbook Before Cooking',
            analogyBody: 'You translate a French cookbook into English once, print the English copy, and forever after cook directly from English without touching the French edition.',
            takeaway: 'Zero translation overhead during execution.'
          },
          {
            id: 'impl-timing-interp',
            text: 'No ahead-of-time translation; decoded live on every execution step.',
            analogyTitle: 'Simultaneous Live Interpreter at the Stove',
            analogyBody: 'Every single time the recipe says "stir 50 times," a translator reads the French line aloud again for each stir—even on the 49th stir.',
            takeaway: 'Simple startup, slow loops.'
          },
          {
            id: 'impl-timing-hybrid',
            text: 'Translated once to intermediate bytecode; JIT compiles hot paths at runtime.',
            analogyTitle: 'Converting to Universal Pictograms + Muscle Memory',
            analogyBody: 'You rewrite the French book once into universal kitchen pictograms anyone can read fast, and any step you repeat 100 times becomes automatic muscle memory.',
            takeaway: 'Source decoded once + fast hot execution.'
          }
        ]
      },
      {
        criterion: 'Execution Speed & Bottleneck',
        cells: [
          {
            id: 'impl-speed-comp',
            text: 'Fastest execution; bottleneck is CPU/memory von Neumann bus.',
            analogyTitle: 'Direct Express Highway',
            analogyBody: 'The driver already speaks the local language and reads road signs directly at highway speed without stopping at translation booths.',
            takeaway: 'Baseline 1x native speed.'
          },
          {
            id: 'impl-speed-interp',
            text: '10–100x slower; bottleneck is repeated statement decoding.',
            analogyTitle: 'Stopping at a Tollbooth Every Foot',
            analogyBody: 'Even on an empty straight road, the car must pause and re-translate the same speed-limit sign every single meter.',
            takeaway: 'Decoding dominates runtime.'
          },
          {
            id: 'impl-speed-hybrid',
            text: 'Much faster than pure interpretation; JIT approaches native speed.',
            analogyTitle: 'E-ZPass Fast Lane After First Trip',
            analogyBody: 'First pass pays a tiny check, and every subsequent commute zooms through the automatic fast lane.',
            takeaway: 'Best balance of speed and portability.'
          }
        ]
      },
      {
        criterion: 'Debugging & Memory Cost',
        cells: [
          {
            id: 'impl-debug-comp',
            text: 'Harder source mapping after optimization; smallest runtime memory.',
            analogyTitle: 'Assembled IKEA Table Without Manual',
            analogyBody: 'Once built, the table takes minimal floor space, though if a leg wobbles it is harder to trace which diagram step caused it.',
            takeaway: 'Needs debug symbols (`-g`) for source lines.'
          },
          {
            id: 'impl-debug-interp',
            text: 'Easiest source-level error reporting; highest memory (source + symbol table stay loaded).',
            analogyTitle: 'Chef Holding Full Annotated Recipe Open',
            analogyBody: 'If salt is missing, you point directly at Line 14 Word 3 immediately—at the cost of counter space.',
            takeaway: 'Immediate source line & column diagnostics.'
          },
          {
            id: 'impl-debug-hybrid',
            text: 'Good stack traces with bytecode line tables; moderate VM memory footprint.',
            analogyTitle: 'Compact Tablet Recipe With Step Index',
            analogyBody: 'Takes less counter space than giant binders while still keeping clear step numbers on screen.',
            takeaway: 'Requires JVM / CLR runtime.'
          }
        ]
      }
    ]
  },
  {
    id: 'readability-writability-reliability',
    title: 'Readability vs. Writability vs. Reliability (Table 1.1)',
    chapterRefs: [1],
    sectionRefIds: ['ch1-1', 'ch1-3', 'ch1-6'],
    columns: ['Readability', 'Writability', 'Reliability'],
    literalDifference:
      'Readability measures how easily humans understand existing code; Writability measures how easily programmers author new code; Reliability measures whether a program obeys its specification under all conditions.',
    examWatchOut:
      'Memorize Table 1.1 ownership! Type checking, Exception handling, and Restricted aliasing belong ONLY to Reliability. Support for abstraction & Expressivity belong to Writability + Reliability (NOT Readability). Simplicity, Orthogonality, Data types, and Syntax design affect ALL THREE.',
    rows: [
      {
        criterion: 'Primary Goal & Historical Shift',
        cells: [
          {
            id: 'rwr-goal-read',
            text: 'Ease of reading/comprehending code; dominant post-1970 due to 2–4x maintenance cost.',
            analogyTitle: 'Well-Organized Legal Contract With Clear Headings',
            analogyBody: 'Anyone joining the project two years later can understand obligations in minutes instead of guessing.',
            takeaway: 'Tested in Exam 3 Q50 (post-1970s maintenance shift).'
          },
          {
            id: 'rwr-goal-write',
            text: 'Ease and speed of expressing algorithms for a problem domain.',
            analogyTitle: 'Stenographer’s Shorthand Pad',
            analogyBody: 'Lets an expert jot down ideas rapidly in compact strokes—even if outsiders struggle to decipher them later (like APL).',
            takeaway: 'Can conflict directly with Readability.'
          },
          {
            id: 'rwr-goal-rel',
            text: 'Performing to specification reliably without silent crashes or corrupt memory.',
            analogyTitle: 'Commercial Airplane Cockpit Interlocks',
            analogyBody: 'Physical guards and sensors prevent flipping landing-gear switches mid-runway, even if a pilot tries by mistake.',
            takeaway: 'Enforced by type checks, exceptions & anti-aliasing.'
          }
        ]
      },
      {
        criterion: 'Exclusive / Differentiating Features',
        cells: [
          {
            id: 'rwr-feat-read',
            text: 'No exclusive feature—relies strictly on Simplicity, Orthogonality, Data types & Syntax design.',
            analogyTitle: 'Clear Typography & Punctuation',
            analogyBody: 'Readable prose does not need fancy shorthand macros; it needs uncluttered words and unmistakable sentence endings (`end if` vs `}`).',
            takeaway: 'Feature multiplicity (`i++`/`++i`) hurts readability.'
          },
          {
            id: 'rwr-feat-write',
            text: 'Adds Support for Abstraction (process/data) and Expressivity (`for`, comprehensions).',
            analogyTitle: 'Pre-Built Power Tools & Jigs',
            analogyBody: 'Instead of hand-carving every dovetail joint (`while` + manual counter), a router template cuts the joint cleanly in one line.',
            takeaway: 'Abstraction lets you hide complexity safely.'
          },
          {
            id: 'rwr-feat-rel',
            text: 'Uniquely adds Type Checking, Exception Handling, and Restricted Aliasing.',
            analogyTitle: 'Airport Security + Fuse Breakers + Unique Serials',
            analogyBody: 'Type checks verify badges at compile time; exceptions trip fuses cleanly on overload; restricting aliasing prevents two people sharing one bank PIN.',
            takeaway: 'C lacks array bounds checks; Java trades speed for them.'
          }
        ]
      }
    ]
  },
  {
    id: 'simplicity-vs-orthogonality',
    title: 'Simplicity vs. Orthogonality',
    chapterRefs: [1, 2],
    sectionRefIds: ['ch1-3', 'ch2-10-12'],
    columns: ['Overall Simplicity', 'Orthogonality'],
    literalDifference:
      'Simplicity means having a small total number of basic constructs without redundant ways to do the same thing; Orthogonality means a small set of primitives can be freely combined in uniform, context-free ways without arbitrary exceptions.',
    examWatchOut:
      'Exam 3 Q12 asks verbatim for "a small set of primitive constructs can be combined in a limited number of ways to build the control and data structures" -> Orthogonality! Also recall ALGOL 68 failed partly due to TOO MUCH orthogonality making expressions hard to read.',
    rows: [
      {
        criterion: 'Core Definition',
        cells: [
          {
            id: 'so-def-simp',
            text: 'Minimal construct count, minimal feature multiplicity, minimal operator overloading.',
            analogyTitle: 'Minimalist Swiss Chef’s Knife Drawer',
            analogyBody: 'Three distinct knives (paring, chef, serrated) instead of 40 overlapping gadgets doing slightly different cuts.',
            takeaway: 'One obvious way to increment (`x = x + 1`).'
          },
          {
            id: 'so-def-orth',
            text: 'Every legal primitive combines uniformly with every other without special-case traps.',
            analogyTitle: 'Standardized LEGO Bricks',
            analogyBody: 'Every 2x4 brick snaps onto every other brick identically—no secret rule banning red bricks from attaching to round plates.',
            takeaway: 'VAX `ADDL` vs. IBM `A`/`AR`.'
          }
        ]
      },
      {
        criterion: 'Classic Language Failure Case',
        cells: [
          {
            id: 'so-fail-simp',
            text: 'PL/I (too many constructs); C (`++x`, `x++`, `x+=1`, `x=x+1` feature multiplicity).',
            analogyTitle: 'Cockpit With 400 Redundant Switches',
            analogyBody: 'Even if each switch works, pilots forget half of them and misread colleagues’ procedures.',
            takeaway: 'Bloat kills readability.'
          },
          {
            id: 'so-fail-orth',
            text: 'C exceptions (structs returnable, arrays not; `p+1` scales); ALGOL 68 over-orthogonality.',
            analogyTitle: 'Toaster That Fits Inside a Dishwasher Slot',
            analogyBody: 'Allowing arbitrary expressions on the LHS of `=` (ALGOL 68) is technically consistent yet bewildering to human readers.',
            takeaway: 'Too little OR too much harms readability.'
          }
        ]
      }
    ]
  },
  {
    id: 'language-categories',
    title: 'Imperative vs. Functional vs. Logic vs. Hybrid Markup',
    chapterRefs: [1, 2],
    sectionRefIds: ['ch1-5', 'ch2-4', 'ch2-13-15', 'ch2-18-20'],
    columns: ['Imperative (+ OOP)', 'Functional (LISP, Haskell)', 'Logic (Prolog)', 'Markup Hybrid (JSTL, XSLT)'],
    literalDifference:
      'Imperative specifies step-by-step state mutations mirroring von Neumann memory; Functional computes by evaluating pure mathematical functions without mutable state; Logic declares facts & rules solved by unification/resolution; Markup hybrids embed logic inside structured XML/HTML.',
    examWatchOut:
      'Exam 3 Q14: Imperative languages’ central features (variables + assignment) stem directly from the von Neumann architecture. OOP languages (Java, C++, Smalltalk) still fall inside the broader imperative execution model.',
    rows: [
      {
        criterion: 'Computation Model',
        cells: [
          {
            id: 'cat-imp',
            text: 'Variables, assignment statements, sequential iteration loops.',
            analogyTitle: 'Recipe With Scratchpad Notes',
            analogyBody: 'Follow Step 1, overwrite `total` on the whiteboard, repeat Step 2 until counter reaches 10.',
            takeaway: 'Mirrors CPU Fetch-Execute cycle.'
          },
          {
            id: 'cat-func',
            text: 'Function application, recursion, immutable values, no side effects.',
            analogyTitle: 'Nested Mathematical Pipeline',
            analogyBody: 'Like `f(g(x))` on a graphing calculator: inputs transform cleanly into outputs without erasing anything on paper.',
            takeaway: 'Pure LISP, Scheme, ML, Haskell.'
          },
          {
            id: 'cat-logic',
            text: 'Facts + Horn-clause rules queried via predicate calculus & resolution.',
            analogyTitle: 'Detective Checking Witness Statements',
            analogyBody: 'You hand the engine clues and laws ("All humans are mortal") and ask "Is Socrates mortal?"—the engine searches the proof.',
            takeaway: 'Nonprocedural ("what", not "how").'
          },
          {
            id: 'cat-markup',
            text: 'Control-flow tags (`<c:if>`, `<xsl:for-each>`) embedded inside HTML/XML.',
            analogyTitle: 'Mail-Merge Letter Template',
            analogyBody: 'Standard formatted document containing dynamic loops/conditionals that expand data fields into finished pages.',
            takeaway: 'Web document generation.'
          }
        ]
      }
    ]
  },
  {
    id: 'fortran-vs-algol60-vs-lisp',
    title: 'Early Pioneers: Fortran vs. ALGOL 60 vs. LISP vs. COBOL',
    chapterRefs: [2],
    sectionRefIds: ['ch2-3', 'ch2-4', 'ch2-5-6'],
    columns: ['Fortran (1957)', 'LISP (1959)', 'ALGOL 60 (1960)', 'COBOL (1960)'],
    literalDifference:
      'Fortran proved compiled scientific number-crunching could match assembly; LISP pioneered functional symbolic AI lists; ALGOL 60 introduced block structure, recursion, and BNF; COBOL standardized English-like hierarchical business records.',
    examWatchOut:
      'ALGOL 60 introduced BNF (Peter Naur / John Backus), pass-by-name, and block structure, yet failed commercially due to NO standard I/O and IBM’s Fortran dominance.',
    rows: [
      {
        criterion: 'Primary Domain & Breakthrough',
        cells: [
          {
            id: 'pioneer-fort',
            text: 'Scientific math on IBM 704; world-class optimizing compiler, `DO` loops, `I–N` implicit ints.',
            analogyTitle: 'Race-Tuned Formula Engine',
            analogyBody: 'Stripped down purely to make physics matrix math scream at near-assembly speed.',
            takeaway: 'Ended pure pseudocode era.'
          },
          {
            id: 'pioneer-lisp',
            text: 'AI symbolic lists; linked cons cells, code = data, recursion, garbage collection.',
            analogyTitle: 'Chain of Paperclips Carrying Labels',
            analogyBody: 'Instead of fixed grid boxes, clip arbitrary sub-chains onto any ring and grow trees freely.',
            takeaway: 'First functional language (Exam 3 Q48).'
          },
          {
            id: 'pioneer-algol',
            text: 'Universal scientific notation; lexical blocks, recursion, stack-dynamic arrays, BNF.',
            analogyTitle: 'Architectural Blueprint That Everyone Copied',
            analogyBody: 'The prototype building itself had no front door (no I/O!), yet every skyscraper built afterward copied its steel frame.',
            takeaway: 'Ancestor of Pascal, C, Ada, Java.'
          },
          {
            id: 'pioneer-cobol',
            text: 'Business payroll/ledgers; `DATA`/`PROCEDURE` divisions, hierarchical records, DoD mandate.',
            analogyTitle: 'Standardized Double-Entry Ledger Form',
            analogyBody: 'Verbose English column headers ensure an auditor 30 years later reads payroll logic effortlessly.',
            takeaway: 'Rooted in Hopper’s FLOW-MATIC.'
          }
        ]
      }
    ]
  },
  {
    id: 'c-cpp-java-csharp',
    title: 'C vs. C++ vs. Java vs. C#',
    chapterRefs: [2],
    sectionRefIds: ['ch2-10-12', 'ch2-16-17', 'ch2-18-20'],
    columns: ['C (1972)', 'C++ (1984)', 'Java (1995)', 'C# (2002)'],
    literalDifference:
      'C gives raw portable systems access without OOP; C++ bolts SIMULA classes, templates, and multiple inheritance onto C with zero unused overhead; Java removes pointers/unions/multiple class inheritance for JVM + GC safety; C# refines Java/C++ for .NET with value structs, delegates, and properties.',
    examWatchOut:
      'C descended from CPL -> BCPL -> B -> NB -> C (Ritchie). Java originated as "Oak" (Gosling) for embedded consumer electronics before pivoting to the Web, and forces widening-only implicit coercions.',
    rows: [
      {
        criterion: 'Memory Safety & Pointers',
        cells: [
          {
            id: 'c4-mem-c',
            text: 'Unchecked raw pointers & manual `malloc`/`free`; maximum speed, high bug risk.',
            analogyTitle: 'Manual Stick-Shift Race Car With No Traction Control',
            analogyBody: 'Full control over every gear and RPM, and zero guardrails if you misjudge a turn.',
            takeaway: 'Systems/OS foundation.'
          },
          {
            id: 'c4-mem-cpp',
            text: 'Full C pointers + references + destructors; zero runtime cost if OOP unused.',
            analogyTitle: 'Same Race Car With Optional Roll Cage & Turbo',
            analogyBody: 'You get classes and templates when wanted, while keeping legacy C controls right under your hand.',
            takeaway: 'Hybrid OOP + low-level speed.'
          },
          {
            id: 'c4-mem-java',
            text: 'No raw pointers; safe object references, array bounds checks, garbage collection.',
            analogyTitle: 'Modern Automatic Car With Airbags & Lane Assist',
            analogyBody: 'Won’t let you steer straight into unallocated memory—trading tiny runtime checks for reliability.',
            takeaway: 'JVM bytecode + JIT.'
          },
          {
            id: 'c4-mem-cs',
            text: 'GC-managed heap + stack `struct` value types, `unsafe` blocks optional, CTS.',
            analogyTitle: 'Configurable Executive Sedan With Track Mode',
            analogyBody: 'Daily safety by default, plus value-type structs and delegates when fine control helps.',
            takeaway: 'Properties, delegates, `foreach`.'
          }
        ]
      }
    ]
  },
  {
    id: 'language-eras-domains',
    title: 'Domain & Era Mapping (Ch. 1.2 & Ch. 2 Milestones)',
    chapterRefs: [1, 2],
    sectionRefIds: ['ch1-2', 'ch2-1-2', 'ch2-7-9'],
    columns: ['Plankalkül (1945)', 'Short Code (1949)', 'BASIC (1964)', 'Smalltalk (1980)'],
    literalDifference:
      'Plankalkül was the first comprehensive paper design (unpublished until 1972); Short Code was the first executed interpretive pseudocode; BASIC pioneered interactive remote timesharing terminals; Smalltalk realized pure message-passing OOP & GUIs.',
    examWatchOut:
      'Exam 3 Q46–Q49 tests these four exact historical firsts back-to-back! Never mix up Plankalkül (1945/1972 unpublished) with Short Code (1949 BINAC Mauchly).',
    rows: [
      {
        criterion: 'Famous Exam "First"',
        cells: [
          {
            id: 'era-plank',
            text: 'Zuse (1945); never implemented in era; published 1972; had records & assertions.',
            analogyTitle: 'Leonardo da Vinci’s Flying Machine Sketchbook',
            analogyBody: 'Astonishingly ahead of its century on paper, locked in a vault while others built simpler gliders.',
            takeaway: 'Exam 3 Q46.'
          },
          {
            id: 'era-short',
            text: 'John Mauchly (1949) for BINAC/UNIVAC I; 2-digit byte-pair pure interpreter (~50x slower).',
            analogyTitle: 'Phrasebook Translated Word-for-Word on Index Cards',
            analogyBody: 'Slow to look up each word, yet infinitely nicer than shouting binary Morse code.',
            takeaway: 'Exam 3 Q47.'
          },
          {
            id: 'era-basic',
            text: 'Kemeny & Kurtz (Dartmouth); first widely used language via remote timesharing terminals.',
            analogyTitle: 'Public Payphones Connected to One Central Operator',
            analogyBody: 'Dozens of liberal-arts students typing live on distant teletypes shared one mainframe smoothly.',
            takeaway: 'Exam 3 Q49.'
          },
          {
            id: 'era-smalltalk',
            text: 'Alan Kay (Xerox PARC Dynabook); pure OOP where EVERYTHING is an object + window GUI.',
            analogyTitle: 'Postal Network Where Every Citizen Only Sends Letters',
            analogyBody: 'Even the number `3` is an active object that receives the message `+ 4` and replies `7`.',
            takeaway: 'Inspired Objective-C, Ruby, GUIs.'
          }
        ]
      }
    ]
  },
  {
    id: 'lexeme-vs-token',
    title: 'Lexeme vs. Token (and Terminal vs. Nonterminal)',
    chapterRefs: [3],
    sectionRefIds: ['ch3-1-2', 'ch3-3'],
    columns: ['Lexeme', 'Token', 'Terminal vs. Nonterminal'],
    literalDifference:
      'A lexeme is the exact concrete string of characters in source code (e.g., `count`, `17`); a token is the abstract lexical category classifying lexemes (e.g., `identifier`, `int_literal`). In BNF, terminals are tokens/literals that cannot expand further, while nonterminals (`<expr>`) are abstract placeholders on rule LHSs.',
    examWatchOut:
      'Exam 2 Q5 vs. Q6 tests this exact pair back-to-back: "lowest-level syntactic units such as numeric literals and operators" = Lexemes; "category of lexemes such as identifier" = Token.',
    rows: [
      {
        criterion: 'Concrete vs. Abstract Role',
        cells: [
          {
            id: 'lt-lexeme',
            text: 'Actual character sequence (`index`, `2`, `*`, `count`, `+`, `17`, `;`).',
            analogyTitle: 'Specific License Plate "ABC-1234"',
            analogyBody: 'The literal physical letters stamped on one bumper—distinct from "ABC-9999".',
            takeaway: 'Produced verbatim by source text.'
          },
          {
            id: 'lt-token',
            text: 'Named category grouping lexemes (`identifier`, `int_literal`, `plus_op`).',
            analogyTitle: 'Vehicle Category "Passenger Car"',
            analogyBody: 'Both "ABC-1234" and "XYZ-9999" pass through the exact same tollgate lane labeled `CAR`.',
            takeaway: 'Consumed by the parser grammar.'
          },
          {
            id: 'lt-term',
            text: 'Terminals sit at parse tree leaves; Nonterminals (`<term>`) expand into rules.',
            analogyTitle: 'Finished Words vs. Grammar Labels ("Noun Phrase")',
            analogyBody: '"Noun Phrase" disappears once expanded into concrete words like "the cat" at the bottom of a sentence diagram.',
            takeaway: 'Exam 2 Q50: leaves = terminals.'
          }
        ]
      }
    ]
  },
  {
    id: 'recognizer-vs-generator',
    title: 'Language Recognizer vs. Language Generator',
    chapterRefs: [3],
    sectionRefIds: ['ch3-1-2', 'ch3-3'],
    columns: ['Language Recognizer', 'Language Generator'],
    literalDifference:
      'A recognizer takes an arbitrary candidate string and answers YES/NO whether it belongs to language L (e.g., a compiler’s parser); a generator starts from a start symbol S and applies production rules to produce valid sentences of L (e.g., a BNF grammar).',
    examWatchOut:
      'Tested in Exam 2 Q7, Q8, Q19 AND Exam 3 Q15! Remember: compiler syntax analyzer = recognizer; BNF/CFG = generator (used by humans & parser tools like yacc to build recognizers).',
    rows: [
      {
        criterion: 'Input, Output & Compiler Role',
        cells: [
          {
            id: 'rg-rec',
            text: 'Input: any character string. Output: Accept/Reject (+ parse tree). Role: Compiler Parser.',
            analogyTitle: 'Nightclub Bouncer Checking IDs Against Guest List',
            analogyBody: 'Walk up with any string; the bouncer inspects syntax and says "In the language" or "Syntax Error at line 4."',
            takeaway: 'Syntax analyzer = recognizer.'
          },
          {
            id: 'rg-gen',
            text: 'Input: start symbol S. Output: legal sentences of L. Role: Formal BNF/CFG specification.',
            analogyTitle: 'Cookie Cutter & Recipe Generating Valid Pastries',
            analogyBody: 'Starting from dough (`<S>`), following rules (`<expr> -> ...`) guarantees every finished cookie is authentically legal.',
            takeaway: 'Produces sentences, does not filter arbitrary garbage.'
          }
        ]
      }
    ]
  },
  {
    id: 'bnf-vs-ebnf',
    title: 'Standard BNF vs. Extended BNF (EBNF)',
    chapterRefs: [3],
    sectionRefIds: ['ch3-3'],
    columns: ['Standard BNF', 'Extended BNF (EBNF)'],
    literalDifference:
      'BNF uses recursion exclusively for repetition and lists; EBNF adds `[ ]` (optional), `{ }` (0+ repetition), and `( | )` (inline grouping) for higher readability/writability while retaining IDENTICAL expressive power (only Context-Free Languages).',
    examWatchOut:
      'Two classic exam traps: (1) EBNF does NOT describe more languages than BNF (Exam 2 Q55); (2) replacing `<expr> -> <expr> + <term>` with `<expr> -> <term> {+ <term>}` LOSES implicit associativity and `{a}{b}` is NOT equivalent to `a^n b^n` (Exam 2 Q56)!',
    rows: [
      {
        criterion: 'Notation & Expressive Power',
        cells: [
          {
            id: 'be-bnf',
            text: 'Only nonterminals, terminals, `::=`/`->`, `|`; requires recursion for lists & optionality.',
            analogyTitle: 'Assembler With Only `jump` Instructions',
            analogyBody: 'To write an optional branch or loop you explicitly create extra helper labels and recursive jumps.',
            takeaway: 'Left/right recursion encodes associativity.'
          },
          {
            id: 'be-ebnf',
            text: 'Adds `[opt]`, `{repeat 0+}`, `(a | b)`; shorter, cleaner, identical CFG power.',
            analogyTitle: 'High-Level `if` and `while` Syntactic Sugar',
            analogyBody: 'Compiles down to the exact same machine power while shrinking 10 noisy rules into 1 readable line.',
            takeaway: 'Loses direct parse-tree associativity cue.'
          }
        ]
      }
    ]
  },
  {
    id: 'leftmost-vs-rightmost',
    title: 'Leftmost vs. Rightmost Derivation (and Left vs. Right Recursion)',
    chapterRefs: [3],
    sectionRefIds: ['ch3-3'],
    columns: ['Leftmost Derivation / Left Recursion', 'Rightmost Derivation / Right Recursion'],
    literalDifference:
      'Leftmost derivation expands the leftmost nonterminal at every step; Rightmost expands the rightmost nonterminal. Both yield the SAME parse tree for an unambiguous grammar. Left recursion (`A -> A α`) enforces LEFT associativity; Right recursion (`A -> α A`) enforces RIGHT associativity.',
    examWatchOut:
      'Do not confuse derivation order (leftmost/rightmost) with grammar associativity (left/right recursion)! Derivation order only changes the sequence of sentential forms; recursion side changes the actual parse tree shape (Exam 2 Q14, Q17, Q22 & Exam 3 Q19).',
    rows: [
      {
        criterion: 'Mechanics & Tree Shape',
        cells: [
          {
            id: 'lr-left',
            text: 'Leftmost expands leftmost nonterminal; Left recursion (`<E> -> <E> + <T>`) groups `((A+B)+C)`.',
            analogyTitle: 'Reading English Left-to-Right / Nesting Leftward',
            analogyBody: 'When scanning `(10 - 3) - 2 = 5`, left recursion nests `(10 - 3)` deeper so subtraction evaluates left-to-right.',
            takeaway: 'Left recursion -> left associative.'
          },
          {
            id: 'lr-right',
            text: 'Rightmost expands rightmost nonterminal; Right recursion (`<F> -> <E> ** <F>`) groups `A**(B**C)`.',
            analogyTitle: 'Exponentiation Tower Evaluated Top-Down From Right',
            analogyBody: 'In `2 ** 3 ** 2`, right recursion nests `3 ** 2 = 9` lower in the tree so it runs before `2 ** 9 = 512`.',
            takeaway: 'Right recursion -> right associative.'
          }
        ]
      }
    ]
  },
  {
    id: 'attributes-comparison',
    title: 'Synthesized vs. Inherited vs. Intrinsic Attributes',
    chapterRefs: [3],
    sectionRefIds: ['ch3-4'],
    columns: ['Synthesized Attributes S(X)', 'Inherited Attributes I(X)', 'Intrinsic Attributes'],
    literalDifference:
      'Synthesized attributes flow BOTTOM-UP from child nodes to parent; Inherited attributes flow TOP-DOWN or laterally from parent/siblings to children; Intrinsic attributes are leaf synthesized attributes populated externally from the Symbol Table.',
    examWatchOut:
      'In Sebesta Ex. 3.6 (`A = A + B`): `actual_type` is Synthesized (computed bottom-up from children), `expected_type` is Inherited (passed top-down/across from LHS `<var>` through `<assign>` to `<expr>`), and `<var>.string` lookup is Intrinsic.',
    rows: [
      {
        criterion: 'Information Flow in Parse Tree',
        cells: [
          {
            id: 'attr-syn',
            text: 'Bottom-up: parent reads children’s attributes (`<expr>.actual_type` from operands).',
            analogyTitle: 'Manager Summing Team Receipts Upward',
            analogyBody: 'Department total is calculated strictly from the expenses submitted by its sub-teams below.',
            takeaway: 'Children -> Parent.'
          },
          {
            id: 'attr-inh',
            text: 'Top-down / Lateral: parent or sibling sets expectation (`<expr>.expected_type` from LHS).',
            analogyTitle: 'Budget Cap Handed Down From HQ to Teams',
            analogyBody: 'Headquarters tells the engineering node "Expected spend <= $50k", passing constraints downward.',
            takeaway: 'Parent / Left Sibling -> Node.'
          },
          {
            id: 'attr-int',
            text: 'External leaf injection from Symbol Table before upward flow begins.',
            analogyTitle: 'Scanning Barcode Prices From Warehouse Database',
            analogyBody: 'Before summing the grocery cart, each leaf item queries the external store catalog for its price.',
            takeaway: 'Leaf nodes only (Symbol Table).'
          }
        ]
      }
    ]
  },
  {
    id: 'static-vs-dynamic-semantics',
    title: 'Static Semantics vs. Dynamic Semantics',
    chapterRefs: [3],
    sectionRefIds: ['ch3-4', 'ch3-5'],
    columns: ['Static Semantics (Attribute Grammars)', 'Dynamic Semantics (Op / Denotational / Axiomatic)'],
    literalDifference:
      'Static semantics governs compile-time validity rules that CFGs cannot easily express (type compatibility, declare-before-use, matching end names); Dynamic semantics defines what the program ACTUALLY computes and how state evolves when executed at runtime.',
    examWatchOut:
      'Exam 2 Q59 explicitly asks what CFGs cannot describe: non-context-free static semantic requirements such as variables needing to be declared before they are used!',
    rows: [
      {
        criterion: 'When Checked & Formal Tool',
        cells: [
          {
            id: 'sd-static',
            text: 'Compile time, prior to execution; formalized with Knuth’s Attribute Grammars.',
            analogyTitle: 'Building Inspector Checking Blueprints Before Pouring Concrete',
            analogyBody: 'Verifies pipes match fixture sizes and rooms have exits before anyone steps inside.',
            takeaway: 'Fixes CFG blind spots (types, declarations).'
          },
          {
            id: 'sd-dynamic',
            text: 'Runtime meaning of execution; formalized via Operational, Denotational, or Axiomatic methods.',
            analogyTitle: 'Testing How Water Flows When Faucets Turn On',
            analogyBody: 'Describes actual pressure, temperature, and tank levels while the building operates.',
            takeaway: 'Meaning of expressions, statements, loops.'
          }
        ]
      }
    ]
  },
  {
    id: 'semantics-methods-comparison',
    title: 'Operational vs. Denotational vs. Axiomatic Semantics',
    chapterRefs: [3],
    sectionRefIds: ['ch3-5'],
    columns: ['Operational Semantics', 'Denotational Semantics', 'Axiomatic Semantics'],
    literalDifference:
      'Operational semantics defines meaning by step-by-step state changes on an abstract virtual machine; Denotational semantics maps syntax into pure mathematical functions on states/domains; Axiomatic semantics defines what logical assertions hold before and after statements to prove correctness.',
    examWatchOut:
      'Heavily tested across Exam 2 (Q63–Q74) & Exam 3 (Q20–Q45)! Know foundations: Operational -> virtual machine state transitions; Denotational -> Recursive Function Theory (Scott & Strachey), most rigorous, can prove axioms as theorems; Axiomatic -> Formal Logic / Predicate Calculus (Hoare), originally for program verification, LEAST useful to language users & compiler writers.',
    rows: [
      {
        criterion: 'Mathematical Foundation & Core Idea',
        cells: [
          {
            id: 'sem-op',
            text: 'Abstract machine / virtual machine instructions (`push`, `pop`, `jz`, `jmp`) changing state σ.',
            analogyTitle: 'Step-by-Step Animated Board Game Replay',
            analogyBody: 'You define "Castle" by literally moving the Rook and King squares on a physical chessboard step by step.',
            takeaway: 'Machine-dependent if using real CPU/interpreter.'
          },
          {
            id: 'sem-den',
            text: 'Recursive Function Theory; compositional functions mapping syntactic items to math domains & σ.',
            analogyTitle: 'Pure Algebraic Equation Sheet With Zero Hardware',
            analogyBody: 'Maps every phrase `x := x + 1` straight to a pure mathematical state transformation `σ ↦ σ[x ↦ σ(x)+1]`.',
            takeaway: 'Most rigorous; proves Hoare axioms true.'
          },
          {
            id: 'sem-ax',
            text: 'Predicate calculus & Hoare triples `{P} c {Q}`; weakest preconditions & loop invariants.',
            analogyTitle: 'Contractual Guarantees Before & After Surgery',
            analogyBody: 'Instead of filming every scalpel move, prove: IF patient fasting (`P`), AFTER procedure (`c`), vitals stable (`Q`).',
            takeaway: 'Built for verification; least useful to users/compilers.'
          }
        ]
      }
    ]
  },
  {
    id: 'partial-vs-total-correctness',
    title: 'Partial Correctness {P} c {Q} vs. Total Correctness [P] c [Q]',
    chapterRefs: [3],
    sectionRefIds: ['ch3-5'],
    columns: ['Partial Correctness {P} c {Q}', 'Total Correctness [P] c [Q]'],
    literalDifference:
      'Partial correctness `{P} c {Q}` asserts that IF `c` starts in `P` AND IF `c` terminates, then `Q` holds on exit (so an infinite loop vacuously satisfies `{True} while true do skip {False}`!). Total correctness `[P] c [Q]` additionally PROVES that `c` is guaranteed to terminate.',
    examWatchOut:
      'Tested in Exam 3 Q21, Q24, Q36! Notice curly braces `{P} c {Q}` denote partial correctness; square brackets `[P] c [Q]` denote total correctness (partial correctness + termination proof).',
    rows: [
      {
        criterion: 'Termination Guarantee',
        cells: [
          {
            id: 'pt-partial',
            text: 'Conditional on termination: IF `c` halts, `Q` holds. Proved by `P⇒I`, `{I∧B}S{I}`, `(I∧¬B)⇒Q`.',
            analogyTitle: '"If You Finish the Marathon, You Get a Medal"',
            analogyBody: 'True even if you run in circles forever and never cross the finish line—no false promise was broken.',
            takeaway: 'Curly braces `{P} c {Q}`.'
          },
          {
            id: 'pt-total',
            text: 'Unconditional: guarantees `c` WILL halt AND `Q` will hold (requires a decreasing loop variant).',
            analogyTitle: '"You Will Definitely Cross the Finish Line AND Get a Medal"',
            analogyBody: 'Requires proving every stride shrinks remaining distance toward zero so you cannot loop forever.',
            takeaway: 'Square brackets `[P] c [Q]`.'
          }
        ]
      }
    ]
  }
];
