import type { TextbookChapter } from '../types';

export const CHAPTER_1: TextbookChapter = {
  number: 1,
  title: 'Preliminaries',
  subtitle: 'Why Study Programming Languages, Evaluation Criteria, Architecture Influences & Implementation Methods',
  bookPageStart: 1,
  bookPageEnd: 34,
  pdfPageStart: 22,
  pdfPageEnd: 55,
  overview:
    'Chapter 1 builds the analytical framework used throughout programming language theory: why language concepts shape how programmers think, how languages are evaluated across readability, writability, reliability, and cost, how hardware and software design methodologies drive syntax and semantics, and how compilers, pure interpreters, hybrid bytecode systems, and JIT compilers execute programs.',
  sections: [
    {
      id: 'ch1-1',
      chapter: 1,
      number: '1.1',
      title: 'Reasons for Studying Concepts of Programming Languages',
      bookPage: 2,
      pdfPage: 23,
      summary:
        'Studying underlying language design concepts expands expressive power, guides language selection, accelerates learning new languages, reveals hidden execution costs, and advances computing.',
      blocks: [
        {
          id: 'ch1-1-intuition',
          heading: 'Intuition: Why Syntax Alone Is Never Enough',
          kind: 'intuition',
          paragraphs: [
            'Most programmers initially treat a programming language as a collection of syntax templates: memorize how to write a loop or declare a function, and you know the language. Sebesta opens Chapter 1 by dismantling that view. The constructs available in a language determine the depth and structure of the algorithms you can conceive. If your mental toolkit lacks recursion, closures, exception handling, or associative arrays, you tend not to formulate solutions that rely on them—or you reinvent fragile approximations by hand.',
            'Understanding the theoretical building blocks of languages—binding, scoping, type checking, control abstraction, and subprogram linkage—separates someone who merely copies idioms from an engineer who can reason about correctness, runtime performance, and maintainability across any language ecosystem.'
          ]
        },
        {
          id: 'ch1-1-mechanics',
          heading: 'Six Core Motivations Identified by Sebesta',
          kind: 'mechanics',
          paragraphs: [
            '1. Increased capacity to express ideas: The Sapir-Whorf hypothesis in linguistics suggests language shapes thought. In computing, programmers constrained by languages without associative arrays (dictionaries) or first-class functions can still simulate them (for example, building hash tables manually in C), but having clean abstractions encourages cleaner problem decomposition.',
            '2. Improved background for choosing appropriate languages: Many programmers choose whatever language they learned first or whatever is trending on the TIOBE index. Knowing how languages differ in runtime overhead, memory safety, and abstraction support enables rational tool selection—choosing C for an OS kernel, Python for rapid scripting, or Ada for safety-critical avionics.',
            '3. Increased ability to learn new languages: Once you grasp universal concepts such as lexical scoping, parameter passing modes, and object-oriented dispatch, picking up a new language becomes mapping familiar concepts onto new syntax rather than starting from zero.',
            '4. Better understanding of the significance of implementation: Knowing how features are compiled or interpreted explains why seemingly innocent constructs carry huge performance costs. For instance, placing an unnecessary subprogram call inside a tight inner loop incurs stack-frame allocation, parameter copying, and return-address overhead; knowing how multidimensional arrays or recursion are implemented prevents accidental bottlenecks.',
            '5. Better use of languages that are already known: Most developers use only a fraction of a language like C++, Java, or Python. Understanding design concepts exposes underused features such as iterators, generics, exception handlers, or user-defined value types.',
            '6. Overall advancement of computing: When widely adopted languages are poorly designed, software ecosystems stall. Sebesta cites the 1960s contrast between Fortran (already entrenched) and ALGOL 60 (technically superior in block structure and recursion, yet initially resisted because programmers lacked conceptual literacy to appreciate its advances).'
          ],
          definitions: [
            {
              term: 'TIOBE Programming Community Index',
              meaning: 'An indicator tracking the popularity of programming languages based on skilled engineers worldwide, courses, and search engine metrics.'
            },
            {
              term: 'Implementation Significance',
              meaning: 'Understanding how language features translate to machine code or interpreter steps so programmers avoid hidden runtime or memory penalties.'
            }
          ]
        },
        {
          id: 'ch1-1-trap',
          heading: 'Common Exam Watch-Out',
          kind: 'exam-trap',
          paragraphs: [
            'Do not confuse "increased capacity to express ideas" with "making impossible computations possible." All general-purpose programming languages are Turing-complete; in principle, you can simulate associative arrays or recursion in C or Fortran 77. The distinction is conceptual clarity and ergonomic expressiveness, not theoretical computability.'
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['readability-writability-reliability']
    },
    {
      id: 'ch1-2',
      chapter: 1,
      number: '1.2',
      title: 'Programming Domains',
      bookPage: 5,
      pdfPage: 26,
      summary:
        'Scientific computing, business data processing, artificial intelligence, systems programming, and Web software each demanded distinct language primitives and data structures.',
      blocks: [
        {
          id: 'ch1-2-intuition',
          heading: 'Why No Single Language Conquered Every Domain',
          kind: 'intuition',
          paragraphs: [
            'Early computing communities had radically different workloads. Physicists solving partial differential equations needed fast floating-point arithmetic and rectangular multidimensional matrices. Banks processing payroll needed exact decimal arithmetic and formatted report generation. AI researchers exploring theorem proving needed symbolic list manipulation rather than numbers. Because every abstraction trades memory, speed, or safety against something else, specialized domains drove specialized languages.'
          ]
        },
        {
          id: 'ch1-2-mechanics',
          heading: 'The Five Classic Programming Domains',
          kind: 'mechanics',
          paragraphs: [
            'Scientific Applications (late 1940s onward): Dominated by floating-point arithmetic, large arrays/matrices, and counting loops. Efficiency against assembly language was non-negotiable. Fortran was the pioneering champion (still prominent in high-performance numerical code), alongside ALGOL 60 and specialized numerical libraries.',
            'Business Applications (1950s onward): Focused on character/string data, fixed-point decimal arithmetic (avoiding binary floating-point rounding errors on currency), record structures, and massive formatted reports. COBOL (1960) defined this space for decades and remains embedded in banking and enterprise ledgers.',
            'Artificial Intelligence: Centered on symbolic rather than numeric computation—manipulating graphs, trees, and symbols via linked lists. LISP (1959) led functional AI development, followed later by Scheme, logic-based Prolog (1970s), and modern Python/C++ numeric libraries.',
            'Systems Programming: Operating systems, device drivers, and runtime kernels require continuous execution speed, low-level bit manipulation, direct memory addressing, and minimal runtime overhead. Early vendor languages included IBM PL/S, Digital BLISS, and Burroughs Extended ALGOL, before C (with UNIX) became the universal systems standard.',
            'Web Software: Spans markup languages (HTML), client-side dynamic scripting (JavaScript), server-side scripting (PHP, Python, Ruby, Java servlets), and markup/programming hybrids (JSTL, XSLT) designed to embed control flow inside XML or HTML documents.'
          ],
          definitions: [
            {
              term: 'Symbolic Computation',
              meaning: 'Manipulating symbols, expressions, and linked lists rather than purely numeric quantities—the hallmark of early AI languages like LISP and Prolog.'
            }
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['language-eras-domains']
    },
    {
      id: 'ch1-3',
      chapter: 1,
      number: '1.3',
      title: 'Language Evaluation Criteria',
      bookPage: 7,
      pdfPage: 28,
      summary:
        'Sebesta’s benchmark framework evaluates every language across Readability, Writability, Reliability, and Cost, governed by nine interacting language characteristics (Table 1.1).',
      blocks: [
        {
          id: 'ch1-3-intuition',
          heading: 'Intuition: Maintenance Shifted Focus from Writability to Readability',
          kind: 'intuition',
          paragraphs: [
            'Before 1970, hardware was expensive and software projects were relatively small, so languages optimized execution efficiency and writability (how quickly an author could punch code onto cards). After the 1970s, the software lifecycle shifted dramatically: maintenance—reading existing code written by others to fix bugs or add features—grew to cost 2 to 4 times as much as initial development. Because maintenance starts with reading, Readability overtook raw writability as a premier design criterion.'
          ]
        },
        {
          id: 'ch1-3-mechanics',
          heading: 'Readability, Writability, Reliability & Cost (Table 1.1 Breakdown)',
          kind: 'mechanics',
          paragraphs: [
            'Readability (ease with which programs can be read and understood) depends on four main characteristics: (1) Overall simplicity—avoiding excessive construct counts, avoiding feature multiplicity (e.g., C’s four ways to increment count: count = count + 1, count += 1, count++, ++count), and avoiding confusing operator overloading (reusing + for vector dot product). (2) Orthogonality—a relatively small set of primitive constructs that can be combined in a relatively small number of ways to build control and data structures, where every possible combination is legal and meaningful with consistent context-independent behavior. (3) Data types—having dedicated types like boolean instead of overloading integer 1/0 (flag = 1). (4) Syntax design—clear identifier rules, meaningful special words (Ada’s end if / end loop vs. C’s ambiguous closing brace }), and alignment between form and meaning (e.g., C’s static keyword means completely different things inside vs. outside a function; UNIX grep stands for g/regular_expression/p).',
            'Orthogonality deep dive: Compare IBM mainframe assembly (separate instructions A for register-memory addition and AR for register-register addition) with VAX assembly (a single orthogonal ADDL instruction whose two operands can independently use any addressing mode). High orthogonality reduces special-case exceptions—unlike C, where structs can be returned from functions while arrays cannot, structs can be assigned while arrays cannot, and a + b scales b by element size only if a is a pointer. Yet excessive orthogonality causes trouble too: ALGOL 68 allowed almost any expression on the left-hand side of an assignment as long as it produced an address, creating dense, cryptic programs.',
            'Writability (ease of creating programs for a chosen problem domain) shares Simplicity, Orthogonality, Data types, and Syntax design with readability, and adds two crucial features: Support for abstraction (Process abstraction via subprograms/methods to reuse algorithms, and Data abstraction via classes/ADTs like a binary search tree hiding node pointers—absent in Fortran 77 where parallel arrays had to be passed everywhere) and Expressivity (concise, natural ways to express complex computations, such as for loops instead of manual while loops, or Perl/Python high-level operators).',
            'Reliability (a program performs to its specifications under all conditions) encompasses all nine characteristics in Table 1.1, adding three dedicated safeguards: (1) Type checking—testing for type errors at compile time (static, cheaper) or run time (dynamic); original C lacked parameter type checking so passing integer 23 to a float parameter produced silent garbage until lint or ANSI C fixed it. (2) Exception handling—intercepting runtime errors (division by zero, EOF, out-of-bounds) and recovering gracefully (Ada, C++, Java, C#). (3) Restricted aliasing—preventing two or more distinct names from referencing the same memory cell (e.g., C unions or multiple pointers to one heap block), which undermines readability and verification.',
            'Cost spans seven distinct dimensions: training programmers, writing software (domain fit & IDE), compiling (highly optimizing compilers trade compile speed for execution speed), executing (bounds checks & dynamic types slow execution), compiler/runtime acquisition (free vs. proprietary toolchains), poor reliability (critical system failure losses), and maintenance (2x–4x initial development cost). Three secondary criteria also matter: Portability (ease of moving programs across platforms), Generality (applicability across wide domains), and Well-definedness (completeness and precision of the official language manual).'
          ],
          codeBlock: {
            caption: 'Non-Orthogonal Pointer Addition vs. Orthogonal Addressing (Sebesta Ch. 1)',
            code: `/* C non-orthogonality example: operator + changes scaling rule by context */
int a[10];
int *p = a;
int x = 5 + 1;     // adds raw integer 1 (value = 6)
int *q = p + 1;    // scales 1 by sizeof(int) = 4 bytes!

/* C feature multiplicity: 4 ways to increment one variable */
count = count + 1;
count += 1;
count++;
++count;`
          },
          definitions: [
            {
              term: 'Orthogonality',
              meaning: 'A relatively small set of primitive constructs can be combined in a relatively small number of ways to build control and data structures, with every combination legal and meaningful.'
            },
            {
              term: 'Feature Multiplicity',
              meaning: 'Having more than one way to accomplish a particular operation (e.g., i++, ++i, i += 1, i = i + 1), which harms simplicity and readability.'
            },
            {
              term: 'Aliasing',
              meaning: 'Having two or more distinct names (or pointer paths) that can access the same memory cell simultaneously—a major hazard for reliability and formal verification.'
            }
          ]
        },
        {
          id: 'ch1-3-trap',
          heading: 'Exam Trap: Readability vs. Writability vs. Reliability',
          kind: 'exam-trap',
          paragraphs: [
            'Questions frequently test Table 1.1 ownership: Type checking, Exception handling, and Restricted aliasing belong exclusively to Reliability (not Readability or Writability), whereas Support for abstraction and Expressivity belong to Writability and Reliability (not Readability). Simplicity, Orthogonality, Data types, and Syntax design affect all three!',
            'Also remember C. A. R. Hoare’s famous 1973 warning: simplicity and readability are vital because programmers must completely understand their tool; piling on non-orthogonal special cases makes a language brittle.'
          ]
        }
      ],
      diagramId: 'eval-criteria-triangle',
      diagramCaption: 'Figure: Sebesta’s Four Primary Evaluation Criteria & Table 1.1 Characteristics (Readability, Writability, Reliability, Cost).',
      walkthroughs: [
        {
          id: 'wt-ch1-eval',
          sectionId: 'ch1-3',
          title: 'Evaluating a Language Design Proposal Using Table 1.1',
          prompt:
            'Suppose a language designer proposes adding an implicit operator @ that both concatenates arrays AND, when applied to integers, acts as exponentiation, while omitting array bounds checks to speed up loops.',
          initialSetup:
            'Map each design decision against Sebesta’s four primary criteria (Readability, Writability, Reliability, Cost).',
          steps: [
            {
              title: 'Step 1: Assess Operator Overloading on @',
              whatHappens: 'Reuse of @ for two unrelated semantics (array concatenation vs. integer exponentiation).',
              whyItWorks: 'Reduces Readability: a human reader seeing x @ y cannot tell the operation without tracking types across distant declarations.'
            },
            {
              title: 'Step 2: Assess Omitting Bounds Checks',
              whatHappens: 'Eliminates runtime index verification on array accesses.',
              whyItWorks: 'Lowers Execution Cost (faster loops) at the direct expense of Reliability (out-of-bounds memory corruption goes undetected).'
            },
            {
              title: 'Step 3: Net Maintenance Cost Impact',
              whatHappens: 'Lower readability + silent memory bugs raise debugging and maintenance expenses.',
              whyItWorks: 'Since maintenance costs 2–4x initial development, the runtime speedup is usually outweighed by reliability and maintenance losses outside strict systems kernels.'
            }
          ],
          finalAnswer:
            'The proposal harms Readability (confusing operator overloading) and Reliability (missing bounds/type safety) in exchange for slight Writability/conciseness and lower Execution Cost—a classic systems-programming trade-off unsuitable for general business software.'
        }
      ],
      relatedComparisonIds: ['readability-writability-reliability', 'simplicity-vs-orthogonality']
    },
    {
      id: 'ch1-4',
      chapter: 1,
      number: '1.4',
      title: 'Influences on Language Design',
      bookPage: 18,
      pdfPage: 39,
      summary:
        'Two massive forces shaped mainstream programming languages: the von Neumann computer architecture and evolving software design methodologies.',
      blocks: [
        {
          id: 'ch1-4-intuition',
          heading: 'Intuition: Imperative Languages Mirror Hardware Registers and RAM',
          kind: 'intuition',
          paragraphs: [
            'Why do nearly all mainstream languages revolve around mutable variables, assignment statements, and sequential iteration loops? Not because mathematics prefers mutable state—in fact, functional mathematics avoids it—but because digital computers built since the 1940s follow John von Neumann’s architecture, where instructions and data share one memory bus connected to a single CPU.'
          ]
        },
        {
          id: 'ch1-4-mechanics',
          heading: 'The von Neumann Architecture & Fetch-Execute Cycle',
          kind: 'mechanics',
          paragraphs: [
            'In a von Neumann machine, both data and program instructions reside in the same read/write memory. The Central Processing Unit (CPU) executes instructions sequentially using a Program Counter (PC) in a continuous Fetch-Execute Cycle: initialize PC, repeat forever -> fetch instruction at PC -> increment PC -> decode instruction -> execute instruction.',
            'This hardware layout maps directly to Imperative Languages: named variables model memory cells; assignment statements (x = x + 1) model piping values from memory to the ALU and storing results back; iterative loops model repeated branching of the PC because instructions sit adjacently in memory.',
            'The von Neumann Bottleneck: Because the connection speed between memory and CPU is orders of magnitude slower than CPU processing speed, memory-bus bandwidth limits overall execution speed. John Backus (1978 Turing Award lecture) argued that imperative languages perpetuate this bottleneck by forcing programmers to think word-at-a-time rather than using functional programming.',
            'Programming Design Methodologies also drove evolution: 1950s–60s focus on machine efficiency gave way in the late 1960s/early 1970s to Structured Programming (top-down design, stepwise refinement, banning arbitrary goto spaghetti); late 1970s shifted from process-oriented to Data-Oriented Design (abstract data types starting with SIMULA 67); the 1980s extended ADTs with inheritance and dynamic method binding into Object-Oriented Programming (Smalltalk, C++, Java); and later decades prioritized concurrency and component frameworks.'
          ],
          codeBlock: {
            caption: 'Fetch-Execute Cycle Pseudocode (Sebesta Fig. 1.1 Companion)',
            code: `initialize the program counter (PC)
repeat forever
    fetch the instruction pointed to by the program counter
    increment the program counter to point at the next instruction
    decode the instruction
    execute the instruction
end repeat`
          },
          definitions: [
            {
              term: 'von Neumann Bottleneck',
              meaning: 'The speed mismatch between the CPU and the single bus connecting memory to the CPU, which limits instruction/data throughput.'
            },
            {
              term: 'Fetch-Execute Cycle',
              meaning: 'The hardware loop of fetching the instruction addressed by the PC, advancing the PC, decoding, and executing.'
            }
          ]
        }
      ],
      diagramId: 'von-neumann',
      diagramCaption: 'Figure 1.1: The von Neumann computer architecture showing shared memory, CPU control/ALU, and the fetch-execute bus bottleneck.',
      simulationId: 'fetch-execute-sim',
      walkthroughs: [],
      relatedComparisonIds: ['language-categories']
    },
    {
      id: 'ch1-5',
      chapter: 1,
      number: '1.5',
      title: 'Language Categories',
      bookPage: 21,
      pdfPage: 42,
      summary:
        'Languages fall into four primary paradigms—Imperative, Functional, Logic, and Markup/Programming Hybrids—plus visual and special-purpose extensions.',
      blocks: [
        {
          id: 'ch1-5-mechanics',
          heading: 'Paradigm Classification',
          kind: 'mechanics',
          paragraphs: [
            'Imperative Languages: Centered on variables, assignment statements, and iteration (C, Fortran, Pascal, Ada). Object-oriented languages (Smalltalk, Java, C++, C#) and scripting/visual languages (.NET forms, Python, Ruby) remain largely imperative in execution model because objects still mutate encapsulated state via assignments.',
            'Functional Languages: Compute by applying mathematical functions to arguments, avoiding mutable variables and side effects (LISP, Scheme, ML, Haskell). Recursion replaces iteration.',
            'Logic (Rule-Based) Languages: Declarative—programmers specify facts and logical inference rules (predicate calculus), and the runtime searches for a proof/satisfaction rather than following step-by-step control flow (Prolog).',
            'Markup/Programming Hybrid Languages: Embed programming constructs (conditionals, loops, variables) directly inside markup documents such as XML or HTML (JSTL for Java Server Pages, XSLT for transforming XML).'
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['language-categories']
    },
    {
      id: 'ch1-6',
      chapter: 1,
      number: '1.6',
      title: 'Language Design Trade-Offs',
      bookPage: 22,
      pdfPage: 43,
      summary:
        'Every language design balances competing goals: safety vs. raw execution speed, conciseness vs. readability, and unrestricted power vs. reliability.',
      blocks: [
        {
          id: 'ch1-6-mechanics',
          heading: 'The Three Classic Trade-Off Axes',
          kind: 'mechanics',
          paragraphs: [
            'Reliability vs. Cost of Execution: Java mandates index range checking on every array reference—catching out-of-bounds bugs immediately (high reliability) at the cost of extra runtime comparisons. C omits index bounds checking, executing faster (lower execution cost) while risking silent memory corruption.',
            'Readability vs. Writability: APL provides a vast suite of dense single-symbol matrix operators. Writing a complex matrix pipeline takes one short line (high writability), yet Daniel McCracken famously remarked that it took him four hours to read and decipher a four-line APL program (terrible readability).',
            'Writability (Flexibility) vs. Reliability: C++ pointers allow direct arithmetic over raw addresses and multi-purpose casting (flexible/writable for low-level manipulation), but pointer bugs and dangling references make programs far less reliable than Java’s safer object references.'
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['readability-writability-reliability']
    },
    {
      id: 'ch1-7',
      chapter: 1,
      number: '1.7',
      title: 'Implementation Methods',
      bookPage: 23,
      pdfPage: 44,
      summary:
        'Programs run on layered virtual machines implemented via pure Compilation, Pure Interpretation, Hybrid Bytecode Interpretation, or Just-in-Time (JIT) Compilation, often preceded by a Preprocessor.',
      blocks: [
        {
          id: 'ch1-7-intuition',
          heading: 'Intuition: Layered Virtual Computers',
          kind: 'intuition',
          paragraphs: [
            'At the bottom of any computer sits bare-metal hardware (macroinstructions executing on circuits). Layered atop hardware is the operating system (providing file I/O, memory management, and system calls), and layered atop the OS are language implementations (compilers or interpreters) that present programmers with a Virtual Machine—e.g., a "C virtual computer" or "Java Virtual Machine" (JVM)—so programmers never have to manually encode raw registers or OS interrupts.'
          ]
        },
        {
          id: 'ch1-7-mechanics',
          heading: 'Compilation, Pure Interpretation, Hybrid Systems & Preprocessors',
          kind: 'mechanics',
          paragraphs: [
            '1. Compilation: Translates high-level source code completely into machine language before execution, yielding very fast execution because translation happens once. Phases (Figure 1.3): (a) Lexical Analyzer groups characters into lexical units (lexemes/tokens: identifiers, keywords, operators) and strips comments; (b) Syntax Analyzer (Parser) takes tokens and builds hierarchical Parse Trees representing syntactic structure; (c) Intermediate Code Generator & Semantic Analyzer checks static semantics (types) and emits assembly-like intermediate code; (d) Optional Optimization improves speed/size of intermediate code; (e) Code Generator translates intermediate code into target machine language. A central Symbol Table stores type and attribute info used across all phases. Finally, a Linker merges user machine code with OS/system library routines to produce a Load Module (Executable Image) ready for memory loading.',
            '2. Pure Interpretation (Figure 1.4): No translation step. A software interpreter reads source statements directly and executes them line-by-line (classic LISP, early BASIC, JavaScript, PHP). Advantages: trivial source-level debugging (runtime errors point directly to source lines/columns). Disadvantages: 10 to 100 times slower than compiled code because every statement inside a loop is re-decoded on every iteration (decoding is the bottleneck, not execution!), plus source code + symbol table take extra memory.',
            '3. Hybrid Implementation Systems (Figure 1.5): Compromises between compilation and pure interpretation. Source code is translated once into an intermediate language (like Java byte code or Perl/Python bytecode) specifically engineered for fast, simple interpretation. Faster than pure interpretation because lexical/syntax decoding happens only once before runtime, while remaining portable across architectures.',
            '4. Just-in-Time (JIT) Systems: Extend hybrid systems—code initially ships as portable intermediate bytecode (Java JVM, .NET CIL), and at runtime a JIT compiler translates frequently called methods directly into native machine code and caches them, retaining portability while approaching compiled execution speed.',
            '5. Preprocessors: Run strictly before compilation to expand macros or merge files (e.g., C’s #include and #define). Beware macro side-effects: #define max(A, B) ((A) > (B) ? (A) : (B)) expands max(x, z++) into ((x) > (z++) ? (x) : (z++)), incrementing z twice when z is larger!'
          ],
          definitions: [
            {
              term: 'Lexical Analyzer',
              meaning: 'First compiler phase: converts raw character streams into tokens/lexemes while stripping whitespace and comments.'
            },
            {
              term: 'Syntax Analyzer (Parser)',
              meaning: 'Second compiler phase: consumes lexical units and builds parse trees while acting as the language recognizer.'
            },
            {
              term: 'Symbol Table',
              meaning: 'Compiler database storing identifiers, types, scopes, and attributes populated and consulted across compilation phases.'
            },
            {
              term: 'Linker',
              meaning: 'System utility that resolves external library calls and combines object modules into a single executable load module.'
            }
          ]
        },
        {
          id: 'ch1-7-trap',
          heading: 'Exam Trap: Past Exam Questions on Compilation & Hybrid Systems',
          kind: 'exam-trap',
          paragraphs: [
            'Exam 2 Q1 explicitly tests which compiler phase takes lexical units from the lexical analyzer and builds parse trees: The Syntax Analyzer (NOT the Code Generator, Symbol Table, or Linker).',
            'Exam 2 Q2 & Exam 3 Q13 test Hybrid Implementation Systems: translating high-level code into intermediate bytecode (e.g., Java bytecode) offers a compromise between fast compilation and slow pure interpretation because source statements are decoded only once.'
          ]
        }
      ],
      diagramId: 'compilation-pipeline',
      diagramCaption: 'Figures 1.2–1.5: Compilation pipeline stages (Lexical -> Syntax -> Intermediate/Optimization -> Code Gen -> Linker) contrasted with Pure Interpretation and Hybrid/JIT execution.',
      walkthroughs: [
        {
          id: 'wt-ch1-impl',
          sectionId: 'ch1-7',
          title: 'Tracing a Statement Through Compilation vs. Pure Interpretation vs. Hybrid/JIT',
          prompt: 'Trace what happens to `for (i = 0; i < 10000; i++) sum = sum + i;` under Compilation, Pure Interpretation, and Hybrid + JIT.',
          initialSetup: 'A 10,000-iteration loop executing `sum = sum + i;` inside a larger program.',
          steps: [
            {
              title: 'Under Pure Compilation (C)',
              whatHappens: 'Lexical analyzer tokenizes `sum`, `=`, `+`, `i` once; parser builds the tree once; code generator emits native `ADD` register machine instructions once.',
              whyItWorks: 'At runtime, the CPU runs 10,000 raw native instructions without re-parsing text—maximum execution speed.'
            },
            {
              title: 'Under Pure Interpretation',
              whatHappens: 'The interpreter decodes the characters `sum = sum + i;` and looks up `sum` and `i` in its symbol table on EVERY SINGLE ONE of the 10,000 loop iterations.',
              whyItWorks: 'Statement decoding (not the addition itself) dominates runtime, causing the 10x–100x slowdown.'
            },
            {
              title: 'Under Hybrid Bytecode + JIT (Java/.NET)',
              whatHappens: 'Source is compiled once into compact bytecode (`iload`, `iadd`, `istore`). On early calls, the VM interprets bytecode; once detected as hot, the JIT compiles the loop to native machine instructions.',
              whyItWorks: 'Source decoding occurs only once (solving pure interpretation’s biggest bottleneck), and JIT caching delivers near-native loop speed while keeping bytecode portable.'
            }
          ],
          finalAnswer:
            'Pure compilation decodes once before shipping; pure interpretation decodes 10,000 times at runtime; hybrid decodes source once into bytecode and optionally JIT-compiles hot paths to native machine code.'
        }
      ],
      relatedComparisonIds: ['implementation-methods']
    },
    {
      id: 'ch1-8',
      chapter: 1,
      number: '1.8',
      title: 'Programming Environments',
      bookPage: 30,
      pdfPage: 51,
      summary:
        'A programming environment bundles tools—editors, compilers, debuggers, version control, and class browsers—around a language.',
      blocks: [
        {
          id: 'ch1-8-mechanics',
          heading: 'Evolution of Toolchains and IDEs',
          kind: 'mechanics',
          paragraphs: [
            'A programming environment is the collection of tools used in software development—ranging from a minimal file system, text editor, linker, and compiler to deeply integrated GUIs.',
            'UNIX (with CDE, GNOME, or KDE desktop managers) pioneered modular command-line toolchains (make, gcc, gdb, grep).',
            'Borland JBuilder provided an integrated graphical IDE for Java development with visual UI builders and debuggers.',
            'Microsoft Visual Studio .NET created a unified multi-language environment supporting C#, Visual Basic .NET, JScript, F#, and C++/CLI with shared debugging and GUI builders.',
            'NetBeans evolved into an extensible Java development platform with built-in support for web frameworks, refactoring, and client/server tooling.'
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['implementation-methods']
    }
  ]
};
