import type { CreatedMcqQuestion, EssayDiagramPrompt } from '../types';

/**
 * Created Mock Exam (25 Questions) — Sebesta Chapters 1–3
 * Strict Balance Standard:
 * - Written in the exact technical register & problem style of CSC 145 Exams 2 & 3.
 * - Every question has 4 parallel, equally detailed options (the correct choice is NEVER longer or more descriptive than distractors).
 * - Answer keys are distributed evenly across A (6), B (6), C (7), D (6).
 */
export const CREATED_PRACTICE_MCQS: CreatedMcqQuestion[] = [
  {
    id: 'prac-ch1-1',
    chapter: 1,
    sectionId: 'ch1-3',
    topic: 'Evaluation Criteria (Table 1.1)',
    difficulty: 'Core',
    question:
      'Which group of characteristics from Sebesta’s Table 1.1 affects Reliability without directly determining Readability or Writability?',
    options: {
      A: 'Simplicity, orthogonality, and syntax design',
      B: 'Support for abstraction, expressivity, and data types',
      C: 'Type checking, exception handling, and restricted aliasing',
      D: 'Feature multiplicity, operator overloading, and special words'
    },
    correctAnswer: 'C',
    rationale:
      'In Sebesta Table 1.1, Type checking, Exception handling, and Restricted aliasing contribute exclusively to Reliability.',
    distractorRationales: {
      A: 'Simplicity, orthogonality, and syntax design contribute to all three criteria (Readability, Writability, and Reliability).',
      B: 'Abstraction and expressivity belong to Writability and Reliability; data types affects all three.',
      D: 'Feature multiplicity, operator overloading, and special words fall under Simplicity and Syntax design.'
    }
  },
  {
    id: 'prac-ch1-2',
    chapter: 1,
    sectionId: 'ch1-3',
    topic: 'Orthogonality vs. Simplicity',
    difficulty: 'Applied',
    question:
      'In C, a struct can be returned from a function while an array cannot, and `a + b` scales `b` by element size only when `a` is a pointer. Which design principle do these exceptions violate?',
    options: {
      A: 'Expressivity',
      B: 'Orthogonality',
      C: 'Process abstraction',
      D: 'Exception handling'
    },
    correctAnswer: 'B',
    rationale:
      'Orthogonality requires a small set of primitives that combine uniformly without context-dependent exceptions.',
    distractorRationales: {
      A: 'Expressivity measures how concisely complex computations can be written.',
      C: 'Process abstraction packages algorithms inside subprograms.',
      D: 'Exception handling intercepts runtime fault conditions.'
    }
  },
  {
    id: 'prac-ch1-3',
    chapter: 1,
    sectionId: 'ch1-7',
    topic: 'Preprocessors & Macro Side Effects',
    difficulty: 'Applied',
    question:
      'Given `#define max(A, B) ((A) > (B) ? (A) : (B))`, what are the resulting values of `m` and `z` after `m = max(x, z++);` when `x = 3` and `z = 10`?',
    options: {
      A: '`m` becomes `10` and `z` becomes `11`',
      B: '`m` becomes `11` and `z` becomes `12`',
      C: '`m` becomes `10` and `z` remains `10`',
      D: '`m` becomes `12` and `z` becomes `12`'
    },
    correctAnswer: 'B',
    rationale:
      'Macros expand syntactically into `((3) > (z++) ? (3) : (z++))`. The condition `3 > 10` fails (incrementing `z` to 11), and the false branch evaluates `z++` again (`m = 11`, then `z = 12`).',
    distractorRationales: {
      A: 'Assumes call-by-value semantics rather than textual substitution.',
      C: 'Ignores both post-increments inside the expanded macro.',
      D: 'Post-increment returns the previous value (11) before incrementing `z` to 12.'
    }
  },
  {
    id: 'prac-ch1-4',
    chapter: 1,
    sectionId: 'ch1-7',
    topic: 'Pure Interpretation Bottleneck',
    difficulty: 'Core',
    question:
      'What primarily causes pure interpretation to run 10 to 100 times slower than compiled native code on loop-intensive programs?',
    options: {
      A: 'Every variable lookup triggers an operating system disk syscall',
      B: 'Floating-point operations must be disabled during interpretation',
      C: 'Source statements inside the loop are re-decoded on every iteration',
      D: 'Static linking must be re-executed after each branch instruction'
    },
    correctAnswer: 'C',
    rationale:
      'Sebesta highlights statement decoding—repeatedly re-analyzing the same loop body on each iteration—as the dominant slowdown of pure interpretation.',
    distractorRationales: {
      A: 'Variables are held in memory symbol tables, not re-read from disk.',
      B: 'Interpreters support floating-point operations directly after decoding.',
      D: 'Linking does not run per loop iteration.'
    }
  },
  {
    id: 'prac-ch1-5',
    chapter: 1,
    sectionId: 'ch1-4',
    topic: 'von Neumann Architecture',
    difficulty: 'Core',
    question:
      'In John Backus’s 1978 Turing Award critique, what creates the "von Neumann bottleneck"?',
    options: {
      A: 'The finite register count inside arithmetic logic units',
      B: 'The single memory-to-CPU bus limiting word-at-a-time traffic',
      C: 'The time required to initialize heap garbage collectors',
      D: 'The lack of dedicated branch-prediction hardware caches'
    },
    correctAnswer: 'B',
    rationale:
      'CPU processing speed exceeds the transfer speed of the single bus connecting shared memory to the CPU.',
    distractorRationales: {
      A: 'Register count is secondary to the shared memory bus bandwidth limit.',
      C: 'Backus critiqued imperative word-at-a-time transfer rather than GC.',
      D: 'Branch prediction does not define the von Neumann bus bottleneck.'
    }
  },
  {
    id: 'prac-ch1-6',
    chapter: 1,
    sectionId: 'ch1-2',
    topic: 'Programming Domains',
    difficulty: 'Core',
    question:
      'Which combination of programming domain requirements led to the creation of COBOL in 1960?',
    options: {
      A: 'Symbolic linked-list processing, dynamic scoping, and recursion',
      B: 'Large multidimensional matrices and fast floating-point vectors',
      C: 'Low-level register allocation, pointer arithmetic, and kernel traps',
      D: 'Decimal fixed-point arithmetic, record files, and report formatting'
    },
    correctAnswer: 'D',
    rationale:
      'Business applications required exact decimal arithmetic (for currency), file/record descriptors, and structured reporting.',
    distractorRationales: {
      A: 'Describes AI/Lisp rather than business data processing.',
      B: 'Describes scientific computing (Fortran, ALGOL).',
      C: 'Describes systems programming (C, PL/S, BLISS).'
    }
  },
  {
    id: 'prac-ch1-7',
    chapter: 1,
    sectionId: 'ch1-3',
    topic: 'Language Evaluation Costs',
    difficulty: 'Applied',
    question:
      'When choosing a language for a large, long-lived enterprise application, which cost factor most strongly favors readability and reliability over raw runtime speed?',
    options: {
      A: 'Software maintenance typically costs two to four times initial development',
      B: 'Optimizing compilers always triple hardware acquisition expenses',
      C: 'Training costs vanish completely once static typing is removed',
      D: 'Dynamic type checking eliminates the need for exception handling'
    },
    correctAnswer: 'A',
    rationale:
      'Because software maintenance consumes 2x–4x initial development cost, readable and reliable code dominates total lifecycle cost.',
    distractorRationales: {
      B: 'Many optimizing compilers are free/open-source and do not triple hardware expense.',
      C: 'Removing static typing does not eliminate programmer training costs.',
      D: 'Runtime checks catch type mismatches but do not replace general exception handlers.'
    }
  },
  {
    id: 'prac-ch2-1',
    chapter: 2,
    sectionId: 'ch2-3',
    topic: 'Fortran & Hardware Shift',
    difficulty: 'Core',
    question:
      'Which new capability on the IBM 704 eliminated the primary justification for slow interpretive systems like Speedcoding?',
    options: {
      A: 'Hardware stack frames for recursive closures',
      B: 'Built-in virtual memory paging and swap tables',
      C: 'Hardware index registers and floating-point arithmetic',
      D: 'Multi-core pipelines with hardware vector masks'
    },
    correctAnswer: 'C',
    rationale:
      'Once the IBM 704 performed floating-point arithmetic and indexing in hardware, software interpretation overhead became glaringly visible and spurred Backus’s compiled Fortran.',
    distractorRationales: {
      A: 'Recursive stack machines were associated later with ALGOL/Burroughs B5000.',
      B: 'Virtual memory arrived later than the mid-1950s IBM 704.',
      D: 'Multi-core symmetric processing emerged decades later.'
    }
  },
  {
    id: 'prac-ch2-2',
    chapter: 2,
    sectionId: 'ch2-5-6',
    topic: 'ALGOL 60 Adoption Barriers',
    difficulty: 'Applied',
    question:
      'Which limitation most directly prevented ALGOL 60 from displacing Fortran for routine production software despite ALGOL’s technical advances?',
    options: {
      A: 'Its lack of block structure and recursive subprograms',
      B: 'Its requirement that all arrays use fixed static bounds',
      C: 'Its restriction of numeric variables to integer arithmetic',
      D: 'Its omission of standardized input and output statements'
    },
    correctAnswer: 'D',
    rationale:
      'ALGOL 60 omitted standard I/O constructs to remain machine-independent, forcing incompatible vendor extensions alongside IBM’s entrenched Fortran support.',
    distractorRationales: {
      A: 'ALGOL 60 famously introduced both block structure and recursion.',
      B: 'ALGOL 60 introduced stack-dynamic arrays with runtime bounds.',
      C: 'ALGOL 60 supported both `integer` and `real` types.'
    }
  },
  {
    id: 'prac-ch2-3',
    chapter: 2,
    sectionId: 'ch2-10-12',
    topic: 'History of OOP & SIMULA',
    difficulty: 'Core',
    question:
      'Which 1967 language introduced the `class` construct and coroutines to support discrete-event simulation, pioneering data abstraction?',
    options: {
      A: 'ALGOL 68',
      B: 'PL/I',
      C: 'Pascal',
      D: 'SIMULA 67'
    },
    correctAnswer: 'D',
    rationale:
      'Nygaard and Dahl designed SIMULA 67 with `class` definitions bundling data and routines plus coroutine execution.',
    distractorRationales: {
      A: 'ALGOL 68 focused on orthogonality and formal van Wijngaarden grammars.',
      B: 'PL/I combined Fortran, COBOL, and ALGOL features in 1964.',
      C: 'Pascal (1971) was designed by Wirth for teaching structured programming.'
    }
  },
  {
    id: 'prac-ch2-4',
    chapter: 2,
    sectionId: 'ch2-13-15',
    topic: 'Smalltalk Semantics',
    difficulty: 'Core',
    question:
      'How is the expression `3 + 4` modeled conceptually inside Smalltalk-80?',
    options: {
      A: 'By invoking a global primitive arithmetic opcode on raw integers',
      B: 'By unifying a numeric Horn clause via backtracking resolution',
      C: 'By sending the `+` message with argument `4` to object `3`',
      D: 'By applying a lambda-calculus macro expansion at load time'
    },
    correctAnswer: 'C',
    rationale:
      'In Smalltalk, all values including integers are objects, and every operation occurs by sending a message to a receiver object.',
    distractorRationales: {
      A: 'Describes C or primitive Java scalar evaluation, not Smalltalk.',
      B: 'Describes Prolog logic unification.',
      D: 'Describes macro expansion or functional preprocessing.'
    }
  },
  {
    id: 'prac-ch2-5',
    chapter: 2,
    sectionId: 'ch2-16-17',
    topic: 'Java vs. C++ Design Goals',
    difficulty: 'Applied',
    question:
      'Which combination of features did Java deliberately omit from C++ in order to increase runtime reliability?',
    options: {
      A: 'Exceptions, interfaces, and garbage collection',
      B: 'Raw pointers, unions, and multiple class inheritance',
      C: 'Static methods, arrays, and checked object references',
      D: 'Packages, bytecodes, and runtime bounds validation'
    },
    correctAnswer: 'B',
    rationale:
      'Java dropped C++ raw pointers, structs/unions, macros, and multiple class inheritance while adding automatic garbage collection and bounds checking.',
    distractorRationales: {
      A: 'Java retained/added exceptions, interfaces, and garbage collection.',
      C: 'Java supports static methods, arrays, and checked references.',
      D: 'Java explicitly introduced packages, JVM bytecodes, and runtime bounds checking.'
    }
  },
  {
    id: 'prac-ch2-6',
    chapter: 2,
    sectionId: 'ch2-4',
    topic: 'Lisp & Functional Roots',
    difficulty: 'Core',
    question:
      'What are the two fundamental syntactic forms around which John McCarthy built original LISP?',
    options: {
      A: 'Records and arrays',
      B: 'Classes and interfaces',
      C: 'Predicates and goals',
      D: 'Atoms and lists'
    },
    correctAnswer: 'D',
    rationale:
      'Original pure LISP used only two data/syntactic building blocks: indivisible atoms (symbols/numbers) and parenthesized lists.',
    distractorRationales: {
      A: 'Records and arrays characterize COBOL and Fortran/ALGOL.',
      B: 'Classes and interfaces belong to OOP languages like Java.',
      C: 'Predicates and goals belong to logic languages like Prolog.'
    }
  },
  {
    id: 'prac-ch2-7',
    chapter: 2,
    sectionId: 'ch2-7-9',
    topic: 'PL/I, APL & Early Hybrids',
    difficulty: 'Applied',
    question:
      'Which language introduced exception handling (`ON condition`) and pointer variables for systems/business use in the mid-1960s, at the cost of massive overall complexity?',
    options: {
      A: 'PL/I',
      B: 'SNOBOL',
      C: 'BASIC',
      D: 'ALGOL 58'
    },
    correctAnswer: 'A',
    rationale:
      'IBM’s PL/I pioneered general `ON` exception conditions, concurrency tasks, and pointers, though combining so many features harmed simplicity.',
    distractorRationales: {
      B: 'SNOBOL focused specifically on string pattern matching.',
      C: 'BASIC targeted beginner-friendly interactive timesharing.',
      D: 'ALGOL 58 was an early scientific precursor prior to ALGOL 60.'
    }
  },
  {
    id: 'prac-ch3-1',
    chapter: 3,
    sectionId: 'ch3-1-2',
    topic: 'Chomsky Hierarchy',
    difficulty: 'Core',
    question:
      'Which grammar class in the Chomsky hierarchy defines the exact syntax rules typically written in BNF for programming language statements?',
    options: {
      A: 'Type-0 unrestricted grammars',
      B: 'Type-1 context-sensitive grammars',
      C: 'Type-2 context-free grammars',
      D: 'Type-3 regular grammars'
    },
    correctAnswer: 'C',
    rationale:
      'BNF is equivalent to Type-2 context-free grammars (CFGs), which capture nested block and expression syntax.',
    distractorRationales: {
      A: 'Type-0 matches Turing-recognizable languages, far broader than parser syntax.',
      B: 'Type-1 handles context-sensitive rules, not standard BNF.',
      D: 'Type-3 (regular grammars/regex) suffices for lexical tokens, not nested structures.'
    }
  },
  {
    id: 'prac-ch3-2',
    chapter: 3,
    sectionId: 'ch3-3',
    topic: 'Ambiguity & Dangling Else',
    difficulty: 'Applied',
    question:
      'How does an unambiguous BNF grammar resolve the dangling-else problem in `if c1 then if c2 then s1 else s2`?',
    options: {
      A: 'By separating statements into `<matched>` and `<unmatched>` nonterminals',
      B: 'By applying right-recursive productions inside every boolean condition',
      C: 'By replacing `if` and `else` keywords with optional EBNF brackets',
      D: 'By ordering terminal symbols alphabetically before reduction'
    },
    correctAnswer: 'A',
    rationale:
      'Partitioning into `<matched>` (every `if` has an `else`) and `<unmatched>` prevents an unmatched `if` from appearing in a `then` branch before `else`, forcing `else` to bind to the inner `if`.',
    distractorRationales: {
      B: 'Recursion on boolean conditions does not disambiguate `if-then-else` pairing.',
      C: 'EBNF `[else <stmt>]` has the exact same parse-tree ambiguity as BNF.',
      D: 'Terminal ordering has no effect on CFG ambiguity.'
    }
  },
  {
    id: 'prac-ch3-3',
    chapter: 3,
    sectionId: 'ch3-3',
    topic: 'Precedence & Associativity in BNF',
    difficulty: 'Applied',
    question:
      'In an arithmetic expression grammar, what property makes an operator both higher in precedence and right-associative?',
    options: {
      A: 'Placed near the start symbol using left recursion',
      B: 'Placed deeper in the grammar using right recursion',
      C: 'Placed at the root rule using mixed recursion',
      D: 'Placed inside an EBNF brace repetition clause'
    },
    correctAnswer: 'B',
    rationale:
      'Operators placed deeper (further from the start symbol) evaluate closer to the leaves (higher precedence), and right recursion forces right-to-left grouping.',
    distractorRationales: {
      A: 'Top placement gives lowest precedence and left recursion gives left associativity.',
      C: 'Root placement gives lowest precedence and mixed recursion introduces ambiguity.',
      D: 'EBNF `{...}` alone flattens structure without fixing right-associative trees.'
    }
  },
  {
    id: 'prac-ch3-4',
    chapter: 3,
    sectionId: 'ch3-3',
    topic: 'Grammar Language Recognition',
    difficulty: 'Exam-Hard',
    question:
      'Consider the EBNF rule `<S> ::= {a}{b}`. Which statement accurately characterizes the language it generates?',
    options: {
      A: 'Only strings with equal counts of `a` and `b` ($a^n b^n$)',
      B: 'Only non-empty strings starting with `a` and ending with `b`',
      C: 'Any number of `a`s followed by an independent number of `b`s ($a^m b^n$)',
      D: 'Any alternating sequence of `a`s and `b`s of identical length'
    },
    correctAnswer: 'C',
    rationale:
      'Sequential EBNF braces `{a}{b}` allow `a` and `b` to repeat independently ($m, n \\ge 0$), producing $a^m b^n$ rather than matched counts $a^n b^n$.',
    distractorRationales: {
      A: 'Equal counts $a^n b^n$ require center-embedding `<S> ::= a <S> b | ε`.',
      B: 'EBNF braces permit zero repetitions, including the empty string.',
      D: 'No interleaving of `b` before `a` is permitted by `{a}{b}`.'
    }
  },
  {
    id: 'prac-ch3-5',
    chapter: 3,
    sectionId: 'ch3-4',
    topic: 'Attribute Grammars',
    difficulty: 'Exam-Hard',
    question:
      'In Sebesta’s attribute grammar rule `<assign> -> <var> = <expr>` with `<expr>.expected_type <- <var>.actual_type`, what kind of attribute is `expected_type`?',
    options: {
      A: 'An inherited attribute computed from parent or sibling nodes',
      B: 'A synthesized attribute computed from child terminals',
      C: 'An intrinsic attribute retrieved from lexical tokenization',
      D: 'A dynamic attribute evaluated during runtime stack frames'
    },
    correctAnswer: 'A',
    rationale:
      'Because `<expr>.expected_type` receives its value laterally/top-down from `<var>` via parent `<assign>`, it is an inherited attribute.',
    distractorRationales: {
      B: 'Synthesized attributes (`actual_type` on `<expr>`) flow upward from children.',
      C: 'Intrinsic attributes belong to leaf nodes queried from the symbol table.',
      D: 'Attribute grammars capture compile-time static semantics, not runtime state.'
    }
  },
  {
    id: 'prac-ch3-6',
    chapter: 3,
    sectionId: 'ch3-4',
    topic: 'Attribute Evaluation & Predicates',
    difficulty: 'Core',
    question:
      'In a decorated attribute parse tree, when is a program considered statically valid according to an attribute grammar?',
    options: {
      A: 'Whenever all intrinsic attributes are empty strings',
      B: 'Whenever every rule predicate function evaluates to true',
      C: 'Whenever the root nonterminal has no synthesized values',
      D: 'Whenever left recursion is removed from every production'
    },
    correctAnswer: 'B',
    rationale:
      'Semantic correctness in an attribute grammar is verified when all attribute values propagate and every attached predicate (e.g., `actual_type == expected_type`) evaluates true.',
    distractorRationales: {
      A: 'Intrinsic attributes carry symbol-table values such as variable types.',
      C: 'Intermediate and root nodes routinely compute synthesized attributes.',
      D: 'Left recursion removal concerns top-down parsing, not attribute predicate validity.'
    }
  },
  {
    id: 'prac-ch3-7',
    chapter: 3,
    sectionId: 'ch3-5',
    topic: 'Operational Stack Machine',
    difficulty: 'Applied',
    question:
      'In the CSC 145 abstract stack machine for the `While` language, what instruction sequence represents `while b do c`?',
    options: {
      A: '`lab α; C[c]; B[b]; jz α; lab β`',
      B: '`B[b]; lab α; jz β; C[c]; jmp α; lab β`',
      C: '`lab α; B[b]; jz β; C[c]; jmp α; lab β`',
      D: '`lab α; B[b]; jmp β; C[c]; jz α; lab β`'
    },
    correctAnswer: 'C',
    rationale:
      'The pretest loop checks condition `B[b]` at label `α`, jumps out to `β` if zero (`jz β`), runs body `C[c]`, jumps back to re-test `α` (`jmp α`), and ends at `lab β`.',
    distractorRationales: {
      A: 'Executes `C[c]` before testing `B[b]` (posttest semantics).',
      B: 'Places `lab α` after `B[b]`, failing to re-evaluate the guard on subsequent iterations.',
      D: 'Jumps unconditionally to exit `β` before running `C[c]`.'
    }
  },
  {
    id: 'prac-ch3-8',
    chapter: 3,
    sectionId: 'ch3-5',
    topic: 'Denotational Composition',
    difficulty: 'Applied',
    question:
      'In denotational semantics for sequential composition `c1; c2` starting from machine state `σ`, how is the final state defined?',
    options: {
      A: '`C[c2](C[c1] σ)`',
      B: '`C[c1](C[c2] σ)`',
      C: '`C[c1] σ ∪ C[c2] σ`',
      D: '`C[c1] σ - C[c2] σ`'
    },
    correctAnswer: 'A',
    rationale:
      'Command `c1` executes first on initial state `σ`, producing intermediate state `σ′ = C[c1] σ`, which is then passed to `C[c2]`.',
    distractorRationales: {
      B: 'Reverses execution order by running `c2` before `c1`.',
      C: 'Commands transform state functions rather than taking set unions.',
      D: 'State mappings compose sequentially rather than subtracting.'
    }
  },
  {
    id: 'prac-ch3-9',
    chapter: 3,
    sectionId: 'ch3-5',
    topic: 'Denotational Binary Evaluation',
    difficulty: 'Core',
    question:
      'Given Sebesta’s left-recursive rules `M_bin(<bin_num>"0") = 2 * M_bin(<bin_num>)` and `M_bin(<bin_num>"1") = 2 * M_bin(<bin_num>) + 1`, what is the final nested expansion of `M_bin("110")`?',
    options: {
      A: '`2 * (2 * 1 + 1) = 6`',
      B: '`2 * (2 * 1) + 1 = 5`',
      C: '`2 * (1 + 1) + 0 = 4`',
      D: '`2 * (2 * 1 + 0) = 4`'
    },
    correctAnswer: 'A',
    rationale:
      '`M_bin("110") = 2 * M_bin("11") = 2 * (2 * M_bin("1") + 1) = 2 * (2 * 1 + 1) = 6`.',
    distractorRationales: {
      B: 'Evaluates `"101"` (= 5) instead of `"110"`.',
      C: 'Drops the positional multiplication by 2 inside `"11"`.',
      D: 'Evaluates `"100"` (= 4) instead of `"110"`.'
    }
  },
  {
    id: 'prac-ch3-10',
    chapter: 3,
    sectionId: 'ch3-5',
    topic: 'Weakest Precondition Sequence',
    difficulty: 'Exam-Hard',
    question:
      'Using axiomatic semantics, what is the weakest precondition for the sequence `x := x + 2; y := 3 * x` with postcondition `{y > 12}`?',
    options: {
      A: '`{x > 4}`',
      B: '`{x >= 3}`',
      C: '`{x >= 2}`',
      D: '`{x > 2}`'
    },
    correctAnswer: 'D',
    rationale:
      'Working backward: `wp(y := 3*x, y > 12)` gives `3*x > 12` (`x > 4`), and `wp(x := x + 2, x > 4)` gives `x + 2 > 4`, simplifying to `{x > 2}`.',
    distractorRationales: {
      A: 'Stops after the second statement without substituting through `x := x + 2`.',
      B: 'If real numbers are allowed, `x = 2.5` works even though `x < 3` (too strong).',
      C: 'When `x = 2`, final `y` equals `12`, violating strict `y > 12`.'
    }
  },
  {
    id: 'prac-ch3-11',
    chapter: 3,
    sectionId: 'ch3-5',
    topic: 'Hoare Loop Invariants',
    difficulty: 'Exam-Hard',
    question:
      'To prove `{x >= 0} i := 0; s := 0; while i < x do s := s + 2; i := i + 1 {s = 2 * x}`, which loop invariant `I` satisfies initialization, preservation, and exit implication?',
    options: {
      A: '`I = (s = 2 * x)`',
      B: '`I = (s = i ∧ i <= x)`',
      C: '`I = (s = 2 * i ∧ i < x)`',
      D: '`I = (s = 2 * i ∧ i <= x)`'
    },
    correctAnswer: 'D',
    rationale:
      '`I = (s = 2 * i ∧ i <= x)` holds initially (`0 = 0 ∧ 0 <= x`), is preserved when `s` grows by 2 and `i` grows by 1 while `i < x`, and on exit (`i >= x`) forces `i = x`, implying `s = 2 * x`.',
    distractorRationales: {
      A: 'Fails initialization whenever `x > 0` because `s` starts at `0`.',
      B: 'At exit `i = x`, `s = i` yields `s = x` instead of `s = 2 * x`.',
      C: 'Becomes false upon exiting the loop when `i = x`.'
    }
  }
];

export const ESSAY_DIAGRAM_PROMPTS: EssayDiagramPrompt[] = [
  {
    id: 'essay-ch1-1',
    chapter: 1,
    sectionId: 'ch1-7',
    title: 'Diagram & Explain: Compilation vs. Pure Interpretation vs. Hybrid/JIT',
    type: 'Diagram & Derivation',
    prompt:
      'Contrast the runtime architecture and performance bottlenecks of Pure Compilation, Pure Interpretation, and Hybrid + JIT implementation systems. Explain why Hybrid systems decode source statements only once.',
    rubricPoints: [
      {
        criterion: 'Compilation Pipeline & Bottleneck',
        points: 3,
        expectation: 'Identify ahead-of-time phases (Lexical -> Syntax -> Intermediate/Opt -> Code Gen + Symbol Table + Linker) and fast native execution bounded by von Neumann bus.'
      },
      {
        criterion: 'Pure Interpretation Trade-off',
        points: 3,
        expectation: 'Explain 10–100x slowdown caused by repeated statement decoding in loops, balanced by easy source-level debugging and extra memory usage.'
      },
      {
        criterion: 'Hybrid Bytecode & JIT Advantage',
        points: 4,
        expectation: 'Explain single ahead-of-time translation to portable intermediate bytecode (decoded once), plus runtime JIT compilation of hot methods to native machine code.'
      }
    ],
    modelAnswer:
      'Pure compilation translates high-level source code through Lexical Analysis, Syntax Analysis (building parse trees), Intermediate Code Generation/Optimization, and Code Generation (assisted by the Symbol Table and Linker) into native machine code before runtime, giving maximum speed. Pure interpretation executes source code directly without prior translation: while trivial to debug at the source line level, re-decoding every statement on every loop iteration causes a 10–100x slowdown. Hybrid systems (e.g., Java JVM, .NET) solve this bottleneck by translating source code ONCE into compact intermediate bytecode designed for fast interpretation, and JIT compilers further translate hot bytecode methods into cached native machine code at runtime.'
  },
  {
    id: 'essay-ch3-1',
    chapter: 3,
    sectionId: 'ch3-3',
    title: 'Eliminating Ambiguity & Enforcing Operator Precedence/Associativity in BNF',
    type: 'Diagram & Derivation',
    prompt:
      'Show why `<E> -> <E> + <E> | <E> * <E> | id` is ambiguous for `A + B * C`, and rewrite the BNF grammar so `*` has higher precedence than `+`, `+` is left-associative, and `**` is right-associative.',
    rubricPoints: [
      {
        criterion: 'Ambiguity Proof (2 Distinct Parse Trees)',
        points: 3,
        expectation: 'Show one parse tree grouping `(A + B) * C` (`*` at root) and a second grouping `A + (B * C)` (`+` at root).'
      },
      {
        criterion: 'Stratified Precedence Levels',
        points: 4,
        expectation: 'Use separate nonterminals `<expr>` (`+`), `<term>` (`*`), `<factor>` (`**`), `<primary>` (`id` / `( <expr> )`) so higher-precedence operators are generated lower in the tree.'
      },
      {
        criterion: 'Left vs. Right Recursion Associativity',
        points: 3,
        expectation: 'Make `<expr>` left-recursive (`<expr> + <term>`) for left associativity, and `<factor>` right-recursive (`<primary> ** <factor>`) for right associativity.'
      }
    ],
    modelAnswer:
      'In `<E> -> <E> + <E> | <E> * <E> | id`, `A + B * C` yields two distinct parse trees: one placing `+` at the root (correctly evaluating `B * C` deeper) and another placing `*` at the root (incorrectly computing `(A + B) * C`). To fix both precedence and associativity unambiguously, stratify nonterminals from lowest precedence at the top to highest at the bottom:\n`<expr> -> <expr> + <term> | <term>` (left-recursive => left-associative)\n`<term> -> <term> * <factor> | <factor>` (lower in tree => higher precedence than `+`)\n`<factor> -> <primary> ** <factor> | <primary>` (right-recursive => right-associative)\n`<primary> -> ( <expr> ) | id`'
  },
  {
    id: 'essay-ch3-2',
    chapter: 3,
    sectionId: 'ch3-5',
    title: 'Comparing Operational, Denotational & Axiomatic Semantics',
    type: 'Short Essay',
    prompt:
      'Compare Operational, Denotational, and Axiomatic semantics in terms of mathematical foundation, how each defines a `while` loop, and which software engineering audience benefits most (and least) from each.',
    rubricPoints: [
      {
        criterion: 'Operational Semantics',
        points: 3,
        expectation: 'Virtual machine state transitions (`lab α; B[b]; jz β; C[c]; jmp α; lab β`); practical for compiler/interpreter writers and language manuals.'
      },
      {
        criterion: 'Denotational Semantics',
        points: 3,
        expectation: 'Recursive function theory; recursive compositional state mapping `M_l`; most mathematically rigorous (can prove axioms), too complex for casual users.'
      },
      {
        criterion: 'Axiomatic Semantics (Hoare Logic)',
        points: 4,
        expectation: 'Predicate calculus `{P} S {Q}`; pretest loop rule requiring a loop invariant `I` (`P=>I`, `{I∧B}S{I}`, `I∧¬B=>Q`); designed for formal verification, least useful to everyday users/compiler writers.'
      }
    ],
    modelAnswer:
      'Operational semantics defines meaning through step-by-step state transitions of an abstract virtual machine (translating `while b do c` into conditional jumps `lab α; B[b]; jz β; C[c]; jmp α; lab β`), making it intuitive for implementors. Denotational semantics, grounded in recursive function theory, composes pure mathematical functions mapping syntax and state `σ` to final state `σ′` (recursively unfolding `while` until guard `B` fails); it is the most rigorous method and can prove Hoare axioms sound, though its formalism overwhelms everyday programmers. Axiomatic semantics uses predicate calculus assertions `{P} S {Q}` and loop invariants (`{I ∧ B} S {I} ⊢ {I} while B do S {I ∧ ¬B}`) specifically to verify program correctness—powerful for proving safety-critical code, yet least practical for compiler writers or typical users.'
  }
];
