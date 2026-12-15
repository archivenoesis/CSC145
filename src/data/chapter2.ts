import type { TextbookChapter } from '../types';

export const CHAPTER_2: TextbookChapter = {
  number: 2,
  title: 'Evolution of the Major Programming Languages',
  subtitle: 'From Zuse’s Plankalkül and Fortran to ALGOL, LISP, C++, Java, Scripting Languages & C#',
  bookPageStart: 35,
  bookPageEnd: 111,
  pdfPageStart: 56,
  pdfPageEnd: 132,
  overview:
    'Chapter 2 traces how modern programming constructs were invented, tested, and inherited across seven decades. Rather than memorizing disconnected dates, you learn why each language emerged—what hardware bottleneck or software crisis forced its creation, which features succeeded, and how concepts flowed from Plankalkül and Fortran through ALGOL 60, LISP, SIMULA 67, C, Smalltalk, Java, and modern scripting.',
  sections: [
    {
      id: 'ch2-1-2',
      chapter: 2,
      number: '2.1–2.2',
      title: 'Zuse’s Plankalkül & Minimal Hardware Pseudocodes',
      bookPage: 38,
      pdfPage: 59,
      summary:
        'Konrad Zuse’s unpublished Plankalkül (1945) anticipated modern records and assertions, while 1949–1954 pseudocodes like Short Code and Speedcoding bridged raw binary and high-level notation.',
      blocks: [
        {
          id: 'ch2-1-2-intuition',
          heading: 'Why Early Languages Were Never Built—Or Ran 50x Slower',
          kind: 'intuition',
          paragraphs: [
            'In 1945, German engineer Konrad Zuse designed Plankalkül ("program calculus") while isolated in the Bavarian Alps during World War II. Remarkable for its era, Plankalkül already included bit-level types, arrays, nested hierarchical records, iterative loops (Fin), and mathematical assertions stating relationships among variables that must hold at specific points—decades before Hoare logic! However, because Zuse could not get funding to finish his Z4 relay computer and did not publish the specification until 1972, Plankalkül had virtually no direct influence on early American or European languages.',
            'Meanwhile, late-1940s programmers coded in numeric machine code without floating-point hardware or index registers. Scaling numbers manually and computing array offsets by hand consumed more time than solving the scientific equations themselves. Pseudocodes emerged as pure interpreters running directly on binary machines to simulate floating-point math and symbolic expressions.'
          ]
        },
        {
          id: 'ch2-1-2-mechanics',
          heading: 'Plankalkül Notation & Pseudocode Milestones',
          kind: 'mechanics',
          paragraphs: [
            'Plankalkül 3-line notation: Each statement stacked a line for variables/operations, a line for array/component subscripts (V), and a line for data types (S, e.g., integer or bit array). For example, incrementing array element A[4] wrote indices vertically underneath the variable symbol.',
            'Short Code (John Mauchly, 1949, BINAC & UNIVAC I): Often regarded as the first high-level "automatic programming" language implemented on a computer. Expressions were hand-converted into 2-digit byte-pair codes (e.g., 01 for -, 06 for +, 09 for *) and evaluated by a pure interpreter. It ran roughly 50 times slower than hand-coded machine language, yet programmers happily accepted the penalty to avoid raw binary.',
            'Speedcoding (John Backus, 1954, IBM 701): Added pseudo-floating-point arithmetic and simulated index registers (using hardware-agnostic instructions). Though fast to code, Speedcoding left only ~700 words of memory for the user program and ran 10–20x slower than assembly.',
            'UNIVAC Compiling Systems (Grace Hopper’s team: A-0, A-1, A-2, 1951–1953) expanded pseudocode into machine subprogram calls—one of the first steps toward true compilation—while David Wheeler and Maurice Wilkes (EDSAC, Cambridge) invented relocatable subroutines and symbolic address translation.'
          ],
          definitions: [
            {
              term: 'Plankalkül',
              meaning: 'Konrad Zuse’s 1945 language featuring hierarchical records, loops, and assertions; unpublished until 1972 and never implemented in its era.'
            },
            {
              term: 'Short Code (1949)',
              meaning: 'John Mauchly’s early interpretive pseudocode system for BINAC/UNIVAC I using two-character operation codes, running ~50x slower than machine code.'
            }
          ]
        },
        {
          id: 'ch2-1-2-trap',
          heading: 'Exam Trap: Past Exam Questions on Plankalkül & Short Code',
          kind: 'exam-trap',
          paragraphs: [
            'Exam 3 Q46 asks directly: "What was the name of Konrad Zuse’s language, developed in 1945, which was never implemented and whose description was not published until 1972?" -> Answer: Plankalkül.',
            'Exam 3 Q47 asks: "Developed in 1949 by John Mauchly for the BINAC computer, this early interpretive system was called:" -> Answer: Short Code.'
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['language-eras-domains']
    },
    {
      id: 'ch2-3',
      chapter: 2,
      number: '2.3',
      title: 'The IBM 704 and Fortran (1954–2008)',
      bookPage: 42,
      pdfPage: 63,
      summary:
        'Hardware floating-point and index registers on the IBM 704 ended the interpretive pseudocode era; John Backus’s Fortran I proved compiled code could rival hand-tuned assembly.',
      blocks: [
        {
          id: 'ch2-3-intuition',
          heading: 'Why IBM 704 Hardware Changed Everything',
          kind: 'intuition',
          paragraphs: [
            'Interpreters like Speedcoding only looked attractive while hardware lacked floating-point circuits and index registers (forcing software to do the slow math anyway). When IBM announced the IBM 704 in 1954 with built-in hardware floating-point and indexing, the 10–50x slowdown of interpretation suddenly became unacceptable. John Backus proposed building a true compiler—called Fortran (Formula Translation)—whose sole mission was generating machine code virtually as fast as expert assembly programmers.'
          ]
        },
        {
          id: 'ch2-3-mechanics',
          heading: 'Evolution from Fortran 0 to Fortran 2008',
          kind: 'mechanics',
          paragraphs: [
            'Precursors: Alick Glennie’s Autocode (1952, Manchester Mark I) was too low-level to gain traction; Laning & Zierler (MIT Whirlwind, 1954) built an algebraic compiler that ran slow due to floating-point emulation.',
            'Fortran 0 (1954) -> Fortran I (1957): Backus’s team spent more time building an optimizing compiler than designing the language! Fortran I introduced formatted I/O, variables up to 6 characters, user-defined subroutines, three-way arithmetic IF, DO loops, and implicit typing (names starting with I, J, K, L, M, N were integers; all others floating-point). Wait—there were no separate data-type declarations yet!',
            'Fortran II (1958): Added independent compilation of subroutines, essential because compiling large programs at once was impossible on fragile early hardware.',
            'Fortran IV / Fortran 66 (1960–1966): First ANSI-standardized language (1966). Added explicit type declarations, logical IF statements, and passing subprograms as parameters.',
            'Fortran 77 (1978): Added character string handling, logical loop control (IF-THEN-ELSE), and DO loops with negative steps/zero-trip behavior.',
            'Fortran 90 (1992): Massive modernization adding dynamic arrays, records, pointers, recursion, CASE, modules, free-format source code (dropping strict column 7–72 punch-card alignment), and mixed-case spelling ("Fortran" instead of "FORTRAN").',
            'Fortran 95, 2003, 2008: Added FORALL data-parallel loops (95), object-oriented inheritance/polymorphism and C interoperability (2003), and co-arrays / DO CONCURRENT for parallel supercomputing (2008).',
            'Alan Perlis’s famous assessment: Fortran dramatically changed how computers were used, shifting scientific programming permanently away from assembly.'
          ]
        }
      ],
      diagramId: 'language-genealogy',
      diagramCaption: 'Figure 2.1: Genealogy of major programming languages from Fortran, LISP, and ALGOL 60 through C, Smalltalk, Java, and C#.',
      walkthroughs: [],
      relatedComparisonIds: ['fortran-vs-algol60-vs-lisp']
    },
    {
      id: 'ch2-4',
      chapter: 2,
      number: '2.4',
      title: 'Functional Programming: LISP (1959) & Its Descendants',
      bookPage: 47,
      pdfPage: 68,
      summary:
        'John McCarthy designed LISP at MIT for AI symbolic list processing—introducing pure functional evaluation, recursion, garbage collection, and unified list structures for code and data.',
      blocks: [
        {
          id: 'ch2-4-intuition',
          heading: 'Intuition: Why AI Needed Linked Lists Instead of Fixed Arrays',
          kind: 'intuition',
          paragraphs: [
            'In the mid-1950s, Newell, Simon, and Shaw developed IPL-I through IPL-V (Information Processing Language) to implement the Logic Theorist theorem prover. IPL proved symbolic AI needed dynamically growing, arbitrarily nested linked lists rather than Fortran’s fixed-size rectangular numeric arrays. John McCarthy at MIT briefly experimented with FLPL (Fortran List Processing Language) before realizing Fortran’s rigid compile-time arrays and lack of recursion were hopeless for AI. In 1958–1959 he created LISP (LISt Processor).'
          ]
        },
        {
          id: 'ch2-4-mechanics',
          heading: 'Pure LISP Data, Syntax, Evaluation & Functional Descendants',
          kind: 'mechanics',
          paragraphs: [
            'Only two kinds of objects exist in pure LISP: Atoms (symbols or numeric literals) and Lists (parenthesized sequences of atoms or nested lists, e.g., (A (B C) D)). Internally, lists are represented as singly linked binary nodes (cons cells): the first pointer (CAR) points to the element or nested sublist, and the second pointer (CDR) points to the next node in the list, ending in NIL.',
            'Homoiconicity (Code = Data): LISP programs themselves are written as parenthesized prefix lists, e.g., (+ 3 (* 4 5)), allowing programs to generate and manipulate other programs effortlessly. Pure LISP also pioneered conditional expressions (COND), recursion as the primary control mechanism, and automatic garbage collection.',
            'Scheme (MIT, 1970s, Sussman & Steele): A clean, small dialect of LISP emphasizing static (lexical) scoping and treating functions as true first-class objects (stored in variables, passed as parameters, returned from functions). Widely used for teaching CS fundamentals.',
            'Common LISP (1980s): Created to unify incompatible LISP dialects into a single industrial standard, supporting both static scoping by default and dynamic scoping via special declarations, alongside large libraries.',
            'Modern Functional Descendants: ML (Robin Milner, strong static type inference without type annotations), Miranda, Haskell (purely functional with lazy evaluation—expressions evaluated only when needed—and monadic I/O), Caml / OCaml, and F# (.NET functional/OOP hybrid).'
          ],
          codeBlock: {
            caption: 'LISP Prefix List Structure (Sebesta Fig. 2.2 Companion)',
            code: `; Data list and prefix function call share identical parenthesized syntax
(A (B C) D)        ; nested list: atom A, sublist (B C), atom D
(+ 5 (* 2 3))      ; prefix expression evaluating to 11
(CAR '(A B C))     ; returns A
(CDR '(A B C))     ; returns (B C)`
          }
        },
        {
          id: 'ch2-4-trap',
          heading: 'Exam Trap: LISP as the First Functional Language',
          kind: 'exam-trap',
          paragraphs: [
            'Exam 3 Q48 asks verbatim: "What was the first functional language, designed in 1959, whose applications grew out of the initial need for list processing in artificial intelligence?" -> Answer: Lisp (not Prolog [logic], Scheme [1970s], or ML).'
          ]
        }
      ],
      diagramId: 'lisp-list-nodes',
      diagramCaption: 'Figure 2.2: Internal singly-linked cons-cell representation of nested LISP lists (CAR/CDR pointers terminating in NIL).',
      walkthroughs: [],
      relatedComparisonIds: ['fortran-vs-algol60-vs-lisp']
    },
    {
      id: 'ch2-5-6',
      chapter: 2,
      number: '2.5–2.6',
      title: 'ALGOL 60 & COBOL: The Two Pillars of 1960',
      bookPage: 52,
      pdfPage: 73,
      summary:
        'ALGOL 60 invented block structure, recursion, stack-dynamic arrays, and BNF grammar notation, while COBOL standardized English-like business record processing.',
      blocks: [
        {
          id: 'ch2-5-6-mechanics',
          heading: 'ALGOL 60: Every Imperative Language’s Ancestor',
          kind: 'mechanics',
          paragraphs: [
            'ALGOL 58 (IAL — International Algebraic Language): Designed in Zurich by ACM (US) and GAMM (Europe) committees seeking a universal, machine-independent scientific language. Introduced compound statements (begin...end), the assignment operator := (distinct from =), and variable names of any length. Spawned dialects like JOVIAL (US Air Force), MAD, and NELIAC.',
            'ALGOL 60 (Paris, 1960): Refined by John Backus and Peter Naur, whose report introduced Backus-Naur Form (BNF) to formally specify syntax for the first time! Major language innovations included: lexical block structure (local variables scoped to begin-end blocks), two parameter-passing modes (pass-by-value and pass-by-name), explicit procedure recursion, and stack-dynamic arrays whose bounds are set at runtime.',
            'Why ALGOL 60 never displaced Fortran commercially: It lacked standard I/O statements (leaving every vendor incompatible), faced fierce resistance from IBM’s entrenched Fortran ecosystem, and appeared intimidating due to formal BNF notation. Yet its concepts shaped Pascal, C, Ada, and Java—plus Burroughs B5000 computers built hardware stack architectures specifically for ALGOL.',
            'COBOL (1959–1960): Built on Grace Hopper’s FLOW-MATIC (which pioneered English words in business programs). Formed by a Pentagon/DoD meeting calling for a Common Business Language (CBL). Innovations included: DEFINE macros, hierarchical record structures using level numbers (01, 05, 10), long hyphenated names up to 30 characters, and strict separation between the DATA DIVISION and PROCEDURE DIVISION. Mandated by the US Department of Defense, COBOL became the dominant business language worldwide.'
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['fortran-vs-algol60-vs-lisp']
    },
    {
      id: 'ch2-7-9',
      chapter: 2,
      number: '2.7–2.9',
      title: 'BASIC, PL/I, APL & SNOBOL',
      bookPage: 63,
      pdfPage: 84,
      summary:
        'BASIC brought timesharing computing to non-scientists; IBM’s PL/I tried uniting scientific and business programming in one giant language; APL and SNOBOL championed array math and string pattern matching.',
      blocks: [
        {
          id: 'ch2-7-9-mechanics',
          heading: 'Timesharing Democracy vs. Everything-in-One Ambition',
          kind: 'mechanics',
          paragraphs: [
            'BASIC (1963 / May 1, 1964, Dartmouth College): John Kemeny and Thomas Kurtz built BASIC to teach computing to nonscience liberal arts undergraduates via remote teletype terminals connected to a timeshared computer. Their five design goals demanded it be easy to learn, pleasant/friendly, fast turnaround on homework, interactive, and shielding students from OS/hardware details. Early BASIC had only 14 statements and treated every number as floating point ("numbers"). Later versions included Minimal BASIC, DEC BASIC-PLUS, and Microsoft Visual Basic (evolved by Alan Cooper from Tripod/Ruby with GUI controls and DLLs into VB.NET).',
            'PL/I (IBM, 1964): To accompany the unified IBM System/360 hardware line, IBM formed the 3x3 committee (3 IBMers + 3 members from scientific SHARE and business GUIDE) to design "Fortran VI" -> NPL -> PL/I. It merged Fortran arrays, COBOL records, and ALGOL block structure, adding pioneering features: unit-level concurrency, 23 built-in exception conditions (ON condition), pointers as a data type, and array cross-sections. However, trying to include everything made PL/I notoriously complex—prompting Edsger Dijkstra’s Turing lecture warning that PL/I was dangerously bloated. Subset dialects PL/C and PL/CS salvaged it for teaching.',
            'APL (Kenneth Iverson, 1960/1962, IBM): Famous for cryptic non-ASCII mathematical symbols and dynamic typing/storage allocation of dense multidimensional arrays, often described as a "write-only" or "throw-away" language.',
            'SNOBOL (Farber, Griswold, Polonsky, Bell Labs, early 1960s): Designed explicitly for text manipulation and powerful dynamic pattern-matching operations on strings, executed interpretively.'
          ]
        },
        {
          id: 'ch2-7-9-trap',
          heading: 'Exam Trap: First Timesharing Terminal Language',
          kind: 'exam-trap',
          paragraphs: [
            'Exam 3 Q49 tests this milestone: "What was the first widely used programming language that was typically accessed through terminals connected to a remote computer (timesharing)?" -> Answer: Basic.'
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['language-eras-domains']
    },
    {
      id: 'ch2-10-12',
      chapter: 2,
      number: '2.10–2.12',
      title: 'SIMULA 67, ALGOL 68, Pascal & C',
      bookPage: 72,
      pdfPage: 93,
      summary:
        'SIMULA 67 introduced classes and data abstraction; ALGOL 68 championed extreme orthogonality; Pascal simplified teaching; and Dennis Ritchie’s C forged portable systems programming.',
      blocks: [
        {
          id: 'ch2-10-12-mechanics',
          heading: 'Data Abstraction, Orthogonality, Teaching & Systems Power',
          kind: 'mechanics',
          paragraphs: [
            'SIMULA 67 (Kristen Nygaard & Ole-Johan Dahl, Norwegian Computing Center, Oslo): Extending ALGOL 60 for discrete-event simulation (after SIMULA I), SIMULA 67 introduced coroutines (subprograms with multiple entry/resume points) and the revolutionary class construct—bundling data structures together with the routines operating on them. This marks the birthplace of Data Abstraction and Object-Oriented Programming.',
            'ALGOL 68: Built around extreme Orthogonality—a small set of orthogonal primitive types and constructors (int, real, flex arrays, user-defined modes) combinable everywhere. Used a two-level van Wijngaarden grammar to describe syntax, plus notoriously opaque terminology ("indicants", "trimming", "deproceduring") that hindered adoption despite strong technical influence on C and Pascal.',
            'Pascal (1971, Niklaus Wirth): After Wirth and C. A. R. Hoare proposed ALGOL-W (introducing pass-by-value-result and the case statement), Wirth designed Pascal specifically for teaching structured programming. Clean and readable, yet flawed for commercial production because standard Pascal treated array length as part of the type (making generic variable-length array parameters impossible) and lacked separate compilation until Turbo Pascal.',
            'C (1972, Dennis Ritchie, Bell Labs): Descended from CPL -> Martin Richards’s typeless BCPL (1967) -> Ken Thompson’s typeless B (1970) -> NB -> C (reintroducing data types and borrowing constructs from ALGOL 68). Created alongside Ken Thompson’s UNIX operating system, C replaced assembly for systems code. Standardized as K&R C, ANSI C (C89), and C99; prized for minimal runtime overhead, direct bit/pointer access, and portability, though weak type checking and unrestricted pointers demand extreme programmer discipline.'
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['c-cpp-java-csharp', 'simplicity-vs-orthogonality']
    },
    {
      id: 'ch2-13-15',
      chapter: 2,
      number: '2.13–2.15',
      title: 'Prolog (Logic), Ada (DoD Safety) & Smalltalk (Pure OOP)',
      bookPage: 79,
      pdfPage: 100,
      summary:
        'Prolog brought nonprocedural predicate logic; Ada consolidated 450 DoD languages with packages, generics, and tasks; Smalltalk realized pure object-oriented message passing and GUIs.',
      blocks: [
        {
          id: 'ch2-13-15-mechanics',
          heading: 'Three Distinct Paradigms of the 1970s–1980s',
          kind: 'mechanics',
          paragraphs: [
            'Prolog (1972, Alain Colmerauer, Philippe Roussel, Robert Kowalski — Marseille & Edinburgh): Based on first-order predicate calculus and J. A. Robinson’s resolution inference principle. Programs consist of facts (e.g., parent(alice, bob).) and rules (if-then Horn clauses), while execution answers queries via automated backtracking search rather than step-by-step commands.',
            'Ada (1975–1983, DoD HOLWG): When the US Department of Defense realized it maintained over 450 incompatible languages for embedded military systems, Colonel William Whitaker led the High Order Language Working Group (HOLWG) through progressively stricter requirements documents: Strawman -> Woodenman -> Tinman -> Ironman -> Steelman. Jean Ichbiah’s team at Cii Honeywell/Bull won the competition (MIL-STD 1815, named after Ada Lovelace’s birth year, accompanied by the Stoneman environment spec). Ada pioneered packages (encapsulation), strict compile-time type checks, exception handling, generic templates, and built-in tasking via rendezvous. Ada 95 added tagged types for OOP and protected objects; Ada 2005 added Java-style interfaces.',
            'Smalltalk (1972–1980, Alan Kay, Xerox PARC): Inspired by SIMULA 67 classes and Seymour Papert’s LOGO, Kay designed Smalltalk for his visionary Dynabook tablet. Smalltalk-80 is pure OOP: EVERYTHING is an object (even integers and classes), and ALL computation happens by sending messages to objects—paired with dynamic typing and the overlapping multi-window GUI desktop that shaped macOS and Windows.'
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['c-cpp-java-csharp', 'language-categories']
    },
    {
      id: 'ch2-16-17',
      chapter: 2,
      number: '2.16–2.17',
      title: 'C++ & Java: Hybrid vs. Safe Object-Oriented Systems',
      bookPage: 88,
      pdfPage: 109,
      summary:
        'Stroustrup grafted SIMULA classes onto C with zero performance loss to create C++, while James Gosling created Java by stripping C++’s unsafe features in favor of garbage collection and the JVM.',
      blocks: [
        {
          id: 'ch2-16-17-mechanics',
          heading: 'From Cfront to the Java Virtual Machine',
          kind: 'mechanics',
          paragraphs: [
            'C++ (Bjarne Stroustrup, Bell Labs): Started in 1980 as "C with Classes", expanded in 1984 to C++, initially translated to C via the Cfront preprocessor. Guided by strict backward compatibility with C and zero runtime penalty for unused OOP features, C++ added virtual methods (dynamic dispatch), operator overloading, exception handling, templates (Release 3.0), multiple inheritance, and ISO 1998 standardization (leading toward C++11 / Managed C++).',
            'Related OOP Hybrids: Objective-C (Brad Cox & Tom Love — grafted Smalltalk message-passing syntax and dynamic id type onto C; adopted by NeXT and Apple for macOS/iPhone); Delphi (Anders Hejlsberg — added OOP and visual component design onto Pascal); Go (Rob Pike, Ken Thompson, Robert Griesemer at Google, 2009 — reversed Pascal-style declarations, built-in goroutines concurrency, interfaces without inheritance, fast compilation).',
            'Java (1990–1995, James Gosling, Sun Microsystems): Originally named Oak for embedded consumer appliances (cable boxes/toasters) requiring rock-solid reliability. Pivoted in 1993–1995 to Web applets and enterprise servers. Java adopted C++ syntax while intentionally eliminating unsafe features: no raw pointers, no structs/unions, no preprocessor macros, and no multiple class inheritance (replacing it with interfaces). Every class inherits from Object, memory is reclaimed by automatic garbage collection, boolean is strictly distinct from integers, implicit coercions only widen, and programs compile to portable JVM bytecode accelerated by JIT compilation.'
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['c-cpp-java-csharp']
    },
    {
      id: 'ch2-18-20',
      chapter: 2,
      number: '2.18–2.20',
      title: 'Scripting Languages, C# (.NET) & Markup/Programming Hybrids',
      bookPage: 95,
      pdfPage: 116,
      summary:
        'Scripting languages (Perl, JavaScript, PHP, Python, Ruby, Lua) prioritized rapid glue and web execution, C# unified .NET OOP components, and XSLT/JSTL embedded logic inside markup.',
      blocks: [
        {
          id: 'ch2-18-20-mechanics',
          heading: 'Scripting Boom, Microsoft .NET C# & Hybrid Markup',
          kind: 'mechanics',
          paragraphs: [
            'UNIX Shell & awk (`sh`, `ksh`, `awk`) evolved into full scripting languages:',
            'Perl (Larry Wall): Combined C, sh, sed, and awk for text/sysadmin processing; distinctive sigil prefixes ($ scalar, @ array, % associative hash) and sparse dynamic arrays.',
            'JavaScript (Brendan Eich, Netscape, 1995): Originally Mocha -> LiveScript -> JavaScript (standardized as ECMA-262). Dynamically typed, prototype-based OOP scripting embedded in browsers to manipulate the HTML Document Object Model (DOM).',
            'PHP (Rasmus Lerdorf): Open-source server-side scripting embedded directly inside HTML pages for dynamic Web responses and database access.',
            'Python (Guido van Rossum): Dynamically typed, indentation-delimited OOP/scripting language featuring tuples (immutable), lists (mutable), dictionaries (hashes), and concise list comprehensions.',
            'Ruby (Yukihiro "Matz" Matsumoto): Pure OOP (like Smalltalk—even numbers are objects, classes are dynamically modifiable at runtime) with readable syntax and sigils indicating scope (@ instance, @@ class, $ global).',
            'Lua (Roberto Ierusalimschy et al., PUC-Rio): Tiny (~150KB), embeddable extension language using associative tables as its single universal data structure.',
            'C# (Microsoft .NET, 2000–2002, Anders Hejlsberg): Built for the .NET Common Type System (CTS) with System.Object root, IL + JIT execution. Fixed Java/C++ rough edges with safer non-integer enums, stack-allocated value-type structs, type-safe delegates (replacing C function pointers), variable-length params arrays, automatic boxing/unboxing, true rectangular multidimensional arrays, foreach loops, C# properties (get/set), and optional dynamic typing (C# 2010).',
            'Markup/Programming Hybrids: XSLT transforms XML documents into HTML or other XML via pattern-matching templates (<xsl:for-each>); JSP / JSTL embeds control tags (<c:if>, <c:choose>/<c:when>/<c:otherwise>, <c:forEach>) inside HTML processed by Java servlet containers.'
          ]
        }
      ],
      walkthroughs: [],
      relatedComparisonIds: ['c-cpp-java-csharp', 'language-eras-domains']
    }
  ]
};
