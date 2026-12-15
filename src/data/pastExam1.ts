import type { PastExamPaper } from '../types';

export const PAST_EXAM_1: PastExamPaper = {
  id: 'exam-1',
  title: 'CSC145 Past Exam 1 (October 20, 2026)',
  course: 'CSC145 - Programming Languages',
  dateLabel: 'October 20, 2026',
  timeAndRoom: '100 Points · Code DN0',
  questionnaireCode: 'DN0',
  pdfPath: './assets/aistudio/csc145-exam-1-2026-2027-1_d96c8c2f.pdf',
  totalQuestions: 100,
  durationMinutes: 90,
  instructions: [
    'Select corresponding letter of your answer.',
    'Write your answers in the provided answer sheets.',
    'Use another paper for scratch. Remember to write your name, subject and date in the answer sheet.',
    'The total number of points is 100.'
  ],
  questions: [
    {
      number: 1,
      pageInPdf: 1,
      question:
        'Which of the following best describes the central features of imperative programming languages and their relationship to the von Neumann architecture?',
      options: {
        A: 'They primarily use immutable data and recursion because instructions are independent of memory.',
        B: 'They avoid variables and assignment statements because all computations are performed directly by the CPU.',
        C: 'They are based on variables, assignment statements, and iterative repetition',
        D: 'They rely exclusively on object-oriented constructs rather than variables and iterative statements.'
      },
      correctAnswer: 'C',
      explanation:
        'Imperative languages mirror von Neumann hardware: variables model memory cells, assignments move values via CPU/ALU back to memory, and iteration mirrors sequential execution along adjacent memory cells.',
      distractorNotes: {
        A: 'Describes functional languages, not von Neumann imperative languages.',
        B: 'Imperative languages center on variables and assignment statements.',
        D: 'OOP is an extension, not an exclusive replacement for variables and loops.'
      },
      topicTag: 'von Neumann Influence',
      chapterRef: 1
    },
    {
      number: 2,
      pageInPdf: 1,
      question: 'What are the two kinds of data structures supported by Pure LISP?',
      options: {
        A: 'Arrays and records',
        B: 'Trees and stacks',
        C: 'Variables and functions',
        D: 'Atoms and lists'
      },
      correctAnswer: 'D',
      explanation:
        'In Sebesta Section 2.4.2, pure LISP has only two kinds of structures: atoms (symbols or numeric literals) and lists.',
      distractorNotes: {
        A: 'Fortran/COBOL relied on arrays and records, not pure LISP.',
        B: 'Trees can be built from lists, but stacks are not a primitive LISP structure.',
        C: 'Functions and variables are program concepts, not the two data structures of pure LISP.'
      },
      topicTag: 'LISP Data Structures',
      chapterRef: 2
    },
    {
      number: 3,
      pageInPdf: 1,
      question: 'What does abstraction stand for in programming?',
      options: {
        A: 'Removing information',
        B: 'Hiding complex internal details',
        C: 'Hiding essential functions',
        D: 'Manipulation of how the program looks to the eye'
      },
      correctAnswer: 'B',
      explanation:
        'Abstraction defines and uses complicated structures or operations in ways that allow many implementation details to be hidden/ignored.',
      distractorNotes: {
        A: 'Abstraction encapsulates complexity rather than deleting needed information.',
        C: 'Essential functionality is exposed as an interface, not hidden.',
        D: 'Cosmetic formatting is syntax styling, not abstraction.'
      },
      topicTag: 'Support for Abstraction',
      chapterRef: 1
    },
    {
      number: 4,
      pageInPdf: 1,
      question:
        'PL/I (Programming Language I) was designed by IBM in the mid-1960s with which ambitious goal in mind?',
      options: {
        A: 'To create a minimal, lightweight language for microprocessors',
        B: 'To serve strictly as an academic tool for teaching compiler design',
        C: 'To unify scientific (Fortran) and business (COBOL) computing',
        D: 'To replace assembly language entirely for operating system kernels'
      },
      correctAnswer: 'C',
      explanation:
        'IBM’s PL/I aimed to combine the scientific capabilities of Fortran/ALGOL with the business data-processing power of COBOL into one universal language for the System/360.',
      distractorNotes: {
        A: 'PL/I was massive and targeted IBM mainframes, not minimal microprocessors.',
        B: 'Pascal/Scheme served teaching roles; PL/I was an industrial everything-in-one language.',
        D: 'Systems languages like C, BLISS, and PL/S targeted OS kernels later.'
      },
      topicTag: 'PL/I Evolution',
      chapterRef: 2
    },
    {
      number: 5,
      pageInPdf: 1,
      question:
        'What kind of computation is most closely associated with the artificial intelligence programming domain, as opposed to the scientific computing domain?',
      options: {
        A: 'Symbolic computation using linked lists rather than arrays',
        B: 'Decimal arithmetic on precisely formatted business records',
        C: 'Counting-loop-based iteration over floating-point matrices',
        D: 'Low-level manipulation of hardware input and output devices'
      },
      correctAnswer: 'A',
      explanation:
        'Artificial intelligence is characterized by symbolic rather than numeric computation, using linked lists of symbols rather than numeric arrays.',
      distractorNotes: {
        B: 'Describes the business applications domain (COBOL).',
        C: 'Describes the scientific applications domain (Fortran).',
        D: 'Describes systems programming (C).'
      },
      topicTag: 'Programming Domains',
      chapterRef: 1
    },
    {
      number: 6,
      pageInPdf: 1,
      question:
        'ALGOL 60 was influential but did not achieve widespread adoption in the United States. Which factor contributed to this problem?',
      options: {
        A: 'It could not be used to describe algorithms in academic publications',
        B: 'It lacked standardized input and output statements',
        C: 'It was never given a formal syntax',
        D: 'It was owned exclusively by one computer manufacturer'
      },
      correctAnswer: 'B',
      explanation:
        'ALGOL 60 omitted standard I/O statements so different implementations were incompatible, alongside IBM’s entrenchment in Fortran and unfamiliarity with BNF.',
      distractorNotes: {
        A: 'ALGOL 60 actually became the universal standard for publishing algorithms in journals.',
        C: 'ALGOL 60 famously introduced BNF as its formal syntax!',
        D: 'It was designed by international committees (ACM/GAMM), not owned by one vendor.'
      },
      topicTag: 'ALGOL 60 Limitations',
      chapterRef: 2
    },
    {
      number: 7,
      pageInPdf: 2,
      question: "In programming language design, 'orthogonality' refers to:",
      options: {
        A: 'A small set of primitive constructs that can be combined in a limited number of consistent ways',
        B: 'The speed at which a compiler translates high-level code',
        C: 'The ability of a program to execute concurrently across multiple CPU cores',
        D: 'The presence of multiple syntax styles for every basic operation'
      },
      correctAnswer: 'A',
      explanation:
        'Sebesta defines orthogonality as having a relatively small set of primitive constructs combinable in a relatively small number of consistent, exception-free ways.',
      distractorNotes: {
        B: 'Translation speed is an implementation compilation-cost factor.',
        C: 'Refers to concurrency/parallelism.',
        D: 'Describes feature multiplicity, which harms simplicity.'
      },
      topicTag: 'Orthogonality',
      chapterRef: 1
    },
    {
      number: 8,
      pageInPdf: 2,
      question: 'Which pair of language characteristics makes C significantly less safe than Pascal?',
      options: {
        A: 'Strongly typed enumerations and mandatory class wrappers',
        B: 'Automatic memory garbage collection and immutable arrays',
        C: 'Unchecked pointer arithmetic and the lack of array bounds checking',
        D: 'Requiring explicit function prototypes for all subprograms'
      },
      correctAnswer: 'C',
      explanation:
        'C allows raw pointer arithmetic and omits runtime array bounds checking, enabling silent memory corruption unlike Pascal’s stricter checks.',
      distractorNotes: {
        A: 'C does not enforce strongly typed enums or mandatory class wrappers.',
        B: 'C lacks automatic garbage collection and immutable arrays.',
        D: 'Early K&R C lacked mandatory function prototypes (which would improve safety, not reduce it).'
      },
      topicTag: 'Design Trade-Offs & C vs. Pascal',
      chapterRef: 2
    },
    {
      number: 9,
      pageInPdf: 2,
      question: 'In language design trade-offs, which pair of criteria are most often in direct conflict with each other?',
      options: {
        A: 'Portability and cost',
        B: 'Readability and writability',
        C: 'Simplicity and orthogonality',
        D: 'Generality and reliability'
      },
      correctAnswer: 'B',
      explanation:
        'Sebesta Section 1.6 explicitly highlights three conflicting design pairs: Reliability vs. Cost of execution, Readability vs. Writability (e.g., APL), and Writability vs. Reliability.',
      distractorNotes: {
        A: 'Portability often benefits from intermediate VMs rather than directly conflicting with general cost.',
        C: 'Simplicity and orthogonality both support readability and writability together.',
        D: 'Not one of Sebesta’s primary Section 1.6 conflicting trade-off pairs.'
      },
      topicTag: 'Language Design Trade-Offs',
      chapterRef: 1
    },
    {
      number: 10,
      pageInPdf: 2,
      question:
        'Which language is described as the largest single design effort in programming language history, commissioned by the U.S. Department of Defense?',
      options: {
        A: 'Java',
        B: 'C++',
        C: 'Prolog',
        D: 'Ada'
      },
      correctAnswer: 'D',
      explanation:
        'Ada (Section 2.14, "History’s Largest Design Effort") was developed by the U.S. DoD’s HOLWG to consolidate hundreds of embedded military languages.',
      distractorNotes: {
        A: 'Java began at Sun Microsystems for consumer electronics.',
        B: 'C++ was designed by Bjarne Stroustrup at Bell Labs.',
        C: 'Prolog originated at Marseille and Edinburgh universities.'
      },
      topicTag: 'Ada Evolution',
      chapterRef: 2
    },
    {
      number: 11,
      pageInPdf: 2,
      question: 'Which of the following best illustrates how multiplicity in C++ can increase language complexity?',
      options: {
        A: 'C++ allows variables to be declared inside functions.',
        B: 'C++ provides multiple ways to express similar operations',
        C: 'C++ requires every function to have a unique name regardless of its parameters.',
        D: 'C++ prevents programmers from using the same operation with different data types.'
      },
      correctAnswer: 'B',
      explanation:
        'Feature multiplicity occurs when a language gives several different ways to accomplish the same operation (e.g., i++, ++i, i += 1, i = i + 1), increasing complexity and reducing simplicity.',
      distractorNotes: {
        A: 'Local variable declarations are standard block structure.',
        C: 'C++ explicitly supports function overloading (same name, different parameters).',
        D: 'C++ supports operator overloading and templates across data types.'
      },
      topicTag: 'Feature Multiplicity & Simplicity',
      chapterRef: 1
    },
    {
      number: 12,
      pageInPdf: 2,
      question: 'Which statement correctly describes the history and primary use of JavaScript?',
      options: {
        A: 'JavaScript was developed by Microsoft and was originally called JScript.',
        B: 'JavaScript was developed by Sun Microsystems as a replacement for Java in Web browsers.',
        C: 'JavaScript was developed by Brendan Eich at Netscape',
        D: 'JavaScript was originally developed by ECMA as a standard for creating HTML documents.'
      },
      correctAnswer: 'C',
      explanation:
        'JavaScript was created by Brendan Eich at Netscape (originally named Mocha, then LiveScript, before Netscape & Sun partnered on the name JavaScript).',
      distractorNotes: {
        A: 'Microsoft later implemented its own dialect named JScript.',
        B: 'JavaScript was created at Netscape, not by Sun to replace Java.',
        D: 'ECMA later standardized JavaScript as ECMAScript (ECMA-262); HTML was separate.'
      },
      topicTag: 'Scripting Languages',
      chapterRef: 2
    },
    {
      number: 13,
      pageInPdf: 2,
      question:
        'During the dawn of digital computing in the 1950s, complex numerical problems required massive arrays and intensive floating-point arithmetic. Which pioneering high-level language was explicitly created for formula translation of these heavy mathematical workloads?',
      options: {
        A: 'LISP',
        B: 'Fortran',
        C: 'COBOL',
        D: 'Prolog'
      },
      correctAnswer: 'B',
      explanation:
        'Fortran (Formula Translation) was designed by John Backus’s IBM team for fast compiled numerical computation on the IBM 704.',
      distractorNotes: {
        A: 'LISP targeted symbolic AI list processing.',
        C: 'COBOL targeted business records and decimal reports.',
        D: 'Prolog (1972) targeted logic programming.'
      },
      topicTag: 'Fortran Evolution',
      chapterRef: 2
    },
    {
      number: 14,
      pageInPdf: 3,
      question:
        'Scripting languages often replace traditional contiguous memory arrays with more versatile data structures. Which scripting language, known for this pythonic flexibility, explicitly replaces arrays with a specific combination of mutable lists, immutable tuples, and associative dictionaries?',
      options: {
        A: 'Lua',
        B: 'PHP',
        C: 'Perl',
        D: 'Python'
      },
      correctAnswer: 'D',
      explanation:
        'Python does not use traditional arrays directly; instead it centers on mutable lists, immutable tuples, and hashes/dictionaries.',
      distractorNotes: {
        A: 'Lua uses a single universal table data structure.',
        B: 'PHP unifies indexed arrays and associative maps under its array type.',
        C: 'Perl separates scalar ($), array (@), and hash (%) variables.'
      },
      topicTag: 'Python Characteristics',
      chapterRef: 2
    },
    {
      number: 15,
      pageInPdf: 3,
      question:
        'A programmer notices that a language has only a handful of basic building blocks, but every possible combination of them is legal and behaves predictably. What property is this?',
      options: {
        A: 'Orthogonality',
        B: 'Data typing',
        C: 'Feature multiplicity',
        D: 'Expressivity'
      },
      correctAnswer: 'A',
      explanation:
        'Orthogonality means a small set of primitives can be combined in every legal combination with uniform, predictable semantics.',
      distractorNotes: {
        B: 'Refers to the types supported by a language.',
        C: 'Means having multiple different syntax forms for one operation.',
        D: 'Refers to compact, powerful operators for complex tasks.'
      },
      topicTag: 'Orthogonality',
      chapterRef: 1
    },
    {
      number: 16,
      pageInPdf: 3,
      question: 'In Prolog, what mechanism determines whether a queried goal is true given the stored facts and rules?',
      options: {
        A: 'Static type inference',
        B: 'Dynamic binding',
        C: 'Garbage collection',
        D: 'Resolution'
      },
      correctAnswer: 'D',
      explanation:
        'Prolog computes answers to queries from predicate calculus facts and rules using Robinson’s resolution inference principle and unification.',
      distractorNotes: {
        A: 'Static type inference belongs to languages like ML and Haskell.',
        B: 'Dynamic binding links names/methods at runtime in OOP/scripting languages.',
        C: 'Garbage collection is automatic heap memory reclamation.'
      },
      topicTag: 'Prolog Inference',
      chapterRef: 2
    },
    {
      number: 17,
      pageInPdf: 3,
      question:
        'A language is intended to run on several hardware platforms. Which approach can support this goal by separating much of the source program from hardware-specific details?',
      options: {
        A: 'Using an intermediate representation or virtual-machine approach.',
        B: 'Requiring every instruction to be written in assembly language.',
        C: 'Embedding processor-specific addresses in source code.',
        D: 'Removing all language abstractions.'
      },
      correctAnswer: 'A',
      explanation:
        'Compiling source code to a platform-independent intermediate bytecode executed by a virtual machine (like JVM) maximizes cross-platform portability.',
      distractorNotes: {
        B: 'Assembly language locks code to one CPU instruction set.',
        C: 'Hardcoding physical addresses destroys portability.',
        D: 'Removing abstractions increases hardware coupling.'
      },
      topicTag: 'Hybrid & Virtual Machine Portability',
      chapterRef: 1
    },
    {
      number: 18,
      pageInPdf: 3,
      question: 'PL/I attempted to support multiple application domains. What major design consequence followed from that goal?',
      options: {
        A: 'Multiple domains made variables impossible.',
        B: 'Combining domains prevented compilation.',
        C: 'Scientific and business features eliminated data structures.',
        D: 'Its broad collection of capabilities increased language complexity.'
      },
      correctAnswer: 'D',
      explanation:
        'Combining Fortran, ALGOL, and COBOL features along with exceptions and concurrency made PL/I huge and overly complex—harming simplicity and readability.',
      distractorNotes: {
        A: 'PL/I had extensive variable and pointer types.',
        B: 'IBM produced compilers for PL/I on System/360.',
        C: 'PL/I supported both arrays and hierarchical records.'
      },
      topicTag: 'PL/I Complexity',
      chapterRef: 2
    },
    {
      number: 19,
      pageInPdf: 3,
      question:
        "How does gaining a 'better understanding of the significance of implementation' directly benefit a programmer writing code in a language they already know?",
      options: {
        A: 'It eliminates the need to compile code before running it on target hardware.',
        B: 'It enables them to visualize how high-level constructs are processed',
        C: 'It allows them to bypass operating system security protocols during runtime.',
        D: 'It guarantees that any algorithm written will run in constant execution time.'
      },
      correctAnswer: 'B',
      explanation:
        'Understanding how features are compiled/interpreted lets programmers visualize implementation costs (e.g., recursion stack frames or dynamic array overhead) and diagnose subtle bugs.',
      distractorNotes: {
        A: 'Compiled languages still require compilation.',
        C: 'OS security protections are independent of language literacy.',
        D: 'Algorithmic Big-O complexity depends on the algorithm, not just implementation insight.'
      },
      topicTag: 'Reasons for Studying PL',
      chapterRef: 1
    },
    {
      number: 20,
      pageInPdf: 4,
      question:
        'What major programming language construct was developed in SIMULA 67 by Ole-Johan Dahl and Kristen Nygaard and provided the historical foundation for abstract data types and object-oriented programming?',
      options: {
        A: 'The interface delegate protocol',
        B: 'The package body encapsulation',
        C: 'The class construct',
        D: 'The switch-case selection statement'
      },
      correctAnswer: 'C',
      explanation:
        'SIMULA 67 introduced the class construct (with coroutines), pioneering data abstraction and forming the conceptual ancestor of Smalltalk and C++ classes.',
      distractorNotes: {
        A: 'Delegates belong to C#/.NET.',
        B: 'Packages originated in Ada.',
        D: 'Case statements came from ALGOL-W / Pascal / C.'
      },
      topicTag: 'SIMULA 67',
      chapterRef: 2
    },
    {
      number: 21,
      pageInPdf: 4,
      question:
        'Why is static (compile-time) type checking considered superior to dynamic (run-time) type checking in terms of software reliability and execution cost?',
      options: {
        A: 'It permits automatic type coercion for all user-defined objects without throwing runtime exceptions.',
        B: 'It identifies type mismatches early in the development cycle',
        C: 'It allows variables to dynamically rebind their types depending on user input during execution.',
        D: 'It guarantees that memory allocations never exceed the physical boundaries of the system heap.'
      },
      correctAnswer: 'B',
      explanation:
        'Run-time type checking is expensive and uncovers bugs late; compile-time (static) type checking catches mismatches before deployment at zero runtime cost.',
      distractorNotes: {
        A: 'Static checking restricts dangerous implicit coercions rather than permitting all of them.',
        C: 'Describes dynamic typing, the exact opposite of static typing.',
        D: 'Type checking prevents type errors, not physical heap exhaustion.'
      },
      topicTag: 'Type Checking & Reliability',
      chapterRef: 1
    },
    {
      number: 22,
      pageInPdf: 4,
      question:
        'Beyond its algorithmic constructs, what historic milestone in computer science was introduced in the official report for ALGOL 60?',
      options: {
        A: 'The first formal, mathematical syntax description method, known as Backus-Naur Form (BNF).',
        B: 'The first implementation of an interactive graphical user interface with overlapping windows.',
        C: 'The standardized specification of cross-platform terminal input/output statements.',
        D: 'The first commercial implementation of relational database query processing.'
      },
      correctAnswer: 'A',
      explanation:
        'Peter Naur and John Backus introduced BNF in the 1960 ALGOL report, launching formal language syntax specification.',
      distractorNotes: {
        B: 'Overlapping window GUIs arrived later with Smalltalk at Xerox PARC.',
        C: 'ALGOL 60 famously lacked standard I/O statements.',
        D: 'Relational databases emerged later in the 1970s (SQL/Codd).'
      },
      topicTag: 'ALGOL 60 & BNF',
      chapterRef: 2
    },
    {
      number: 23,
      pageInPdf: 4,
      question:
        "The operating system together with a computer's programming support tools (compilers, editors, linkers, and the like) is collectively referred to as its:",
      options: {
        A: 'Firmware',
        B: 'Middleware',
        C: 'Systems software',
        D: 'Application software'
      },
      correctAnswer: 'C',
      explanation:
        'In Sebesta Section 1.7, the OS and language implementations/tools layered over bare machine hardware are collectively called systems software.',
      distractorNotes: {
        A: 'Firmware resides in low-level ROM/microcode.',
        B: 'Middleware connects distributed enterprise applications.',
        D: 'Application software is end-user programs running on top of systems software.'
      },
      topicTag: 'Layered Virtual Machine',
      chapterRef: 1
    },
    {
      number: 24,
      pageInPdf: 4,
      question:
        'The C language grew out of an earlier, untyped systems language called B. C was designed and implemented at Bell Laboratories in 1972 by:',
      options: {
        A: 'Ken Thompson',
        B: 'Brian Kernighan',
        C: 'Martin Richards',
        D: 'Dennis Ritchie'
      },
      correctAnswer: 'D',
      explanation:
        'Dennis Ritchie designed and implemented C in 1972 at Bell Labs on top of Ken Thompson’s B and Martin Richards’s BCPL.',
      distractorNotes: {
        A: 'Ken Thompson created B and co-created UNIX.',
        B: 'Brian Kernighan co-authored K&R ("The C Programming Language").',
        C: 'Martin Richards designed BCPL.'
      },
      topicTag: 'History of C',
      chapterRef: 2
    },
    {
      number: 25,
      pageInPdf: 4,
      question:
        "Imagine a C programmer wants to use associative arrays (hashes) like the ones in Perl. Even though C doesn't have them built-in, how does studying language concepts help this programmer?",
      options: {
        A: 'It allows them to simulate the feature in C by designing matching structures.',
        B: 'It teaches them how to force the C compiler to automatically read Perl syntax.',
        C: 'It shows them that simulations are always safer and cleaner than native features.',
        D: 'It proves that learning other languages is a waste of time if you can’t switch.'
      },
      correctAnswer: 'A',
      explanation:
        'Sebesta Section 1.1 explicitly notes that knowing associative arrays from Perl enables a C programmer to recognize their value and build/simulate hash tables in C.',
      distractorNotes: {
        B: 'A C compiler only parses C syntax, not Perl syntax.',
        C: 'Hand-built simulations in C are typically more error-prone than native features.',
        D: 'Sebesta argues the exact opposite: cross-language study directly benefits coding even in older languages.'
      },
      topicTag: 'Increased Expressive Capacity',
      chapterRef: 1
    },
    {
      number: 26,
      pageInPdf: 5,
      question: "What design philosophy was behind Dartmouth's creation of the BASIC language in the mid-1960s?",
      options: {
        A: 'Making an incredibly rigid, complex language to challenge computer science majors.',
        B: 'Developing a system that required zero compiler implementation or machine resources.',
        C: 'Providing an easy-to-learn, friendly environment for non-science students',
        D: 'Building a highly optimized graphics engine for early computer gaming terminals.'
      },
      correctAnswer: 'C',
      explanation:
        'John Kemeny and Thomas Kurtz created BASIC at Dartmouth so non-science liberal arts students could easily learn interactive computing via timeshared terminals.',
      distractorNotes: {
        A: 'BASIC was purposefully minimal and approachable, not complex.',
        B: 'BASIC ran on a compiled/timesharing mainframe system.',
        D: 'Teletype terminals were text-based, not graphics engines.'
      },
      topicTag: 'BASIC Design Goals',
      chapterRef: 2
    },
    {
      number: 27,
      pageInPdf: 5,
      question: 'Why is it useful to study many programming languages instead of just one?',
      options: {
        A: 'It makes you write code faster no matter the language.',
        B: 'It helps you think of more ways to solve problems.',
        C: 'It removes the need to learn new languages later.',
        D: 'It guarantees your programs will have no bugs.'
      },
      correctAnswer: 'B',
      explanation:
        'The breadth of available language concepts shapes the algorithms and abstractions a programmer can conceive (increased capacity to express ideas).',
      distractorNotes: {
        A: 'Typing/coding speed depends on mastery and ergonomics, not automatically guaranteed everywhere.',
        C: 'It makes learning new languages faster, not unnecessary.',
        D: 'No conceptual study guarantees zero bugs.'
      },
      topicTag: 'Why Study PL Concepts',
      chapterRef: 1
    },
    {
      number: 28,
      pageInPdf: 5,
      question: 'Which language is considered the first widely used high-level compiled language?',
      options: {
        A: 'ALGOL 58',
        B: 'COBOL',
        C: 'Fortran',
        D: 'LISP'
      },
      correctAnswer: 'C',
      explanation:
        'Fortran I (1957) was the first high-level compiled language to achieve widespread commercial/scientific adoption.',
      distractorNotes: {
        A: 'ALGOL 58 was never widely implemented commercially.',
        B: 'COBOL arrived later in 1959–1960.',
        D: 'Early LISP (1959) began primarily with interpretive/functional AI execution.'
      },
      topicTag: 'First Compiled Language',
      chapterRef: 2
    },
    {
      number: 29,
      pageInPdf: 5,
      question: 'What is the function of pure interpretation as an implementation method?',
      options: {
        A: 'It translates a program entirely into machine code before execution',
        B: 'It interprets a program directly with no translation',
        C: 'It only performs partial compilation to detect errors before interpreting',
        D: 'It generates an intermediate language that is later compiled just-in-time'
      },
      correctAnswer: 'B',
      explanation:
        'In pure interpretation, a software program (interpreter) reads and executes source statements directly with no prior translation step.',
      distractorNotes: {
        A: 'Describes compilation.',
        C: 'Describes hybrid bytecode preprocessing.',
        D: 'Describes JIT compilation systems.'
      },
      topicTag: 'Pure Interpretation',
      chapterRef: 1
    },
    {
      number: 30,
      pageInPdf: 5,
      question: "Who led the team that developed the UNIVAC 'compiling' systems named A-0, A-1, and A-2?",
      options: {
        A: 'Grace Hopper',
        B: 'John Backus',
        C: 'John McCarthy',
        D: 'John Mauchly'
      },
      correctAnswer: 'A',
      explanation:
        'Grace Hopper’s team at Remington-Rand UNIVAC developed the A-0, A-1, and A-2 early pseudocode-expanding compiling systems (1951–1953).',
      distractorNotes: {
        B: 'John Backus led Speedcoding and Fortran at IBM.',
        C: 'John McCarthy created LISP at MIT.',
        D: 'John Mauchly developed Short Code for BINAC/UNIVAC.'
      },
      topicTag: 'UNIVAC Compiling Systems',
      chapterRef: 2
    },
    {
      number: 31,
      pageInPdf: 5,
      question:
        'A compiler accepts the grammar of an expression but rejects it because its operand types are incompatible. Which component identifies this kind of error?',
      options: {
        A: 'Lexical analyzer',
        B: 'Syntax analyzer',
        C: 'Semantic analyzer',
        D: 'Code generator'
      },
      correctAnswer: 'C',
      explanation:
        'Type checking belongs to static semantics, handled by the semantic analyzer / intermediate code generation phase after syntax parsing succeeds.',
      distractorNotes: {
        A: 'Lexical analysis only groups characters into tokens.',
        B: 'The syntax analyzer checks grammar structure, which already succeeded here.',
        D: 'The code generator translates valid intermediate code into machine code.'
      },
      topicTag: 'Compilation Phases',
      chapterRef: 1
    },
    {
      number: 32,
      pageInPdf: 5,
      question:
        'A program represents knowledge as facts and rules, then derives answers from logical relationships. Which notation underlies this style of programming?',
      options: {
        A: 'Lambda calculus',
        B: 'Predicate calculus',
        C: 'Backus-Naur Form',
        D: 'Boolean algebra'
      },
      correctAnswer: 'B',
      explanation:
        'Logic programming languages like Prolog are based on symbolic formal logic—specifically first-order predicate calculus.',
      distractorNotes: {
        A: 'Lambda calculus underlies functional programming (LISP/Haskell).',
        C: 'BNF describes context-free language syntax.',
        D: 'Boolean algebra governs true/false logic expressions and gates, not general Prolog Horn-clause deduction.'
      },
      topicTag: 'Logic Programming',
      chapterRef: 2
    },
    {
      number: 33,
      pageInPdf: 5,
      question:
        'In programming language evaluation, what term describes having two or more distinct variable names bound to the exact same memory storage location?',
      options: {
        A: 'Aliasing',
        B: 'Short-circuiting',
        C: 'Coercion',
        D: 'Overloading'
      },
      correctAnswer: 'A',
      explanation:
        'Aliasing occurs when two or more distinct names (or pointer paths) reference the exact same memory cell—making code harder to read and verify.',
      distractorNotes: {
        B: 'Short-circuiting stops evaluating boolean expressions once the result is known.',
        C: 'Coercion is an automatic implicit type conversion.',
        D: 'Overloading reuses an operator or subprogram name for multiple meanings.'
      },
      topicTag: 'Aliasing & Reliability',
      chapterRef: 1
    },
    {
      number: 34,
      pageInPdf: 6,
      question:
        "Designed by IBM in the mid-1960s to combine scientific (Fortran/ALGOL) and business (COBOL) capabilities, PL/I was famously criticized for its extreme complexity ('baroqueness') by which Turing Award winner?",
      options: {
        A: 'John Backus',
        B: 'Bjarne Stroustrup',
        C: 'Edsger Dijkstra',
        D: 'Alan Perlis'
      },
      correctAnswer: 'C',
      explanation:
        'Edsger Dijkstra’s 1972 Turing Award lecture famously criticized PL/I as dangerously bloated and baroque.',
      distractorNotes: {
        A: 'John Backus invented Fortran and criticized the von Neumann bottleneck in 1978.',
        B: 'Bjarne Stroustrup created C++.',
        D: 'Alan Perlis delivered the first Turing lecture and praised Fortran’s transformative impact.'
      },
      topicTag: 'PL/I Criticism',
      chapterRef: 2
    },
    {
      number: 35,
      pageInPdf: 6,
      question: 'Which of the following is NOT a given reason in the textbook of why people study concepts of programming languages.',
      options: {
        A: 'It increases an individual’s capacity to express ideas.',
        B: 'It enhances an individual’s overall advancement in computing.',
        C: 'It improves an individual’s background for choosing which language is appropriate for the situation.',
        D: 'It helps an individual develop a mindset that can be used to understand other people better.'
      },
      correctAnswer: 'D',
      explanation:
        'Sebesta’s 6 reasons cover expressive capacity, language selection, learning new languages, implementation significance, better use of known languages, and overall advancement of computing—not understanding people psychologically.',
      distractorNotes: {
        A: 'Explicit Reason #1 in Section 1.1.',
        B: 'Explicit Reason #6 in Section 1.1.',
        C: 'Explicit Reason #2 in Section 1.1.'
      },
      topicTag: 'Section 1.1 Reasons',
      chapterRef: 1
    },
    {
      number: 36,
      pageInPdf: 6,
      question:
        "What key feature of C++ was intentionally omitted in Java's design to improve memory safety and eliminate dangling references?",
      options: {
        A: 'Explicit pointer manipulation',
        B: 'Implicit array bounds checking',
        C: 'Interface constructs',
        D: 'Automatic garbage collection'
      },
      correctAnswer: 'A',
      explanation:
        'Java eliminated raw pointers (replacing them with safe object references) and paired that with garbage collection to prevent dangling pointers and memory corruption.',
      distractorNotes: {
        B: 'Java explicitly ADDED mandatory array bounds checking rather than omitting it.',
        C: 'Java ADDED interfaces to replace C++ multiple inheritance.',
        D: 'Java ADDED automatic garbage collection rather than omitting it.'
      },
      topicTag: 'Java Safety Design',
      chapterRef: 2
    },
    {
      number: 37,
      pageInPdf: 6,
      question:
        'Which benefit of studying programming language concepts helps a programmer choose the most suitable language for a new project, even when they are most familiar with a different, older language?',
      options: {
        A: 'Increased capacity to express ideas',
        B: 'Improved background for choosing appropriate languages',
        C: 'Increased ability to learn new languages',
        D: 'Better use of languages already known'
      },
      correctAnswer: 'B',
      explanation:
        'Reason #2 ("Improved background for choosing appropriate languages") specifically addresses evaluating languages objectively instead of picking only what you already know.',
      distractorNotes: {
        A: 'Reason #1 focuses on problem-solving idioms.',
        C: 'Reason #3 focuses on picking up syntax/semantics faster once selected.',
        D: 'Reason #5 focuses on discovering hidden features in a language already used.'
      },
      topicTag: 'Reasons for Studying PL',
      chapterRef: 1
    },
    {
      number: 38,
      pageInPdf: 6,
      question:
        'In 1980, Bjarne Stroustrup began adding classes and other features to C at Bell Laboratories. What was this early, intermediate version of the language called, before it became known as C++?',
      options: {
        A: 'Managed C++',
        B: 'Objective-C',
        C: 'C with Classes',
        D: 'Cfront'
      },
      correctAnswer: 'C',
      explanation:
        'Stroustrup first created "C with Classes" (1980) before renaming and expanding it to C++ in 1983–1984.',
      distractorNotes: {
        A: 'Managed C++ was Microsoft’s 2002 .NET extension.',
        B: 'Objective-C was a rival C+Smalltalk hybrid by Brad Cox and Tom Love.',
        D: 'Cfront was the early C++-to-C translator compiler, not the language name.'
      },
      topicTag: 'C++ Origins',
      chapterRef: 2
    },
    {
      number: 39,
      pageInPdf: 6,
      question: "What does 'portability' refer to in the context of programming language Evaluation?",
      options: {
        A: 'The ease with which programs can be moved from one implementation to another.',
        B: 'The ability of the language to be used in a wide variety of application domains.',
        C: 'The speed at which the program executes on different hardware.',
        D: "The completeness and precision of the language's official defining document."
      },
      correctAnswer: 'A',
      explanation:
        'Portability measures how easily programs can move from one language implementation/platform to another.',
      distractorNotes: {
        B: 'Defines Generality.',
        C: 'Relates to Execution Cost.',
        D: 'Defines Well-definedness.'
      },
      topicTag: 'Secondary Evaluation Criteria',
      chapterRef: 1
    },
    {
      number: 40,
      pageInPdf: 7,
      question:
        'The first functional programming language, LISP, was designed specifically to process what type of data structures?',
      options: {
        A: 'Floating-point matrices',
        B: 'Character string patterns',
        C: 'Linked lists of symbolic data',
        D: 'Binary-coded decimals'
      },
      correctAnswer: 'C',
      explanation:
        'AI list-processing needs led John McCarthy to design LISP around dynamically linked lists of symbolic atoms.',
      distractorNotes: {
        A: 'Floating-point matrices were Fortran’s specialty.',
        B: 'String patterns were SNOBOL’s specialty.',
        D: 'Fixed decimal arithmetic was COBOL’s specialty.'
      },
      topicTag: 'LISP Origins',
      chapterRef: 2
    },
    {
      number: 41,
      pageInPdf: 7,
      question:
        'According to the text, why can a programmer still benefit from learning a language construct even if the language they are required to use does not support it directly?',
      options: {
        A: 'Because most compilers automatically add unsupported features during compilation.',
        B: 'Because the construct can often be simulated using other features that the language does support.',
        C: 'Because language standards committees quickly add missing features once they become popular.',
        D: "Because the construct's syntax is usually identical across all languages."
      },
      correctAnswer: 'B',
      explanation:
        'Once you understand a concept (like recursion or associative arrays), you can simulate it manually in languages lacking native syntax for it.',
      distractorNotes: {
        A: 'Compilers reject unsupported syntax rather than synthesizing missing features.',
        C: 'Standardization takes years or decades, not immediate deployment.',
        D: 'Syntax differs substantially across languages.'
      },
      topicTag: 'Concept Simulation',
      chapterRef: 1
    },
    {
      number: 42,
      pageInPdf: 7,
      question:
        'According to the text, why did Sun Microsystems judge neither C nor C++ suitable for programming embedded consumer electronics, which led to the creation of Java?',
      options: {
        A: 'C lacked support for object-oriented programming, and C++ was judged too large and complex.',
        B: 'Both languages were considered far too slow for any embedded application.',
        C: 'Neither language could be translated into machine code.',
        D: 'Both languages lacked any built-in data types.'
      },
      correctAnswer: 'A',
      explanation:
        'Sun’s Green Project (Oak -> Java) wanted reliability and OO design for embedded appliances: C lacked OOP, while C++ was judged too large, complex, and unsafe.',
      distractorNotes: {
        B: 'C and C++ are famously fast, not too slow.',
        C: 'Both C and C++ compile directly to native machine code.',
        D: 'Both C and C++ provide primitive data types.'
      },
      topicTag: 'Java Motivation',
      chapterRef: 2
    },
    {
      number: 43,
      pageInPdf: 7,
      question:
        'Which programming domain is characterized by the use of symbolic rather than numeric computations, where names instead of numbers are manipulated?',
      options: {
        A: 'Scientific applications',
        B: 'Business applications',
        C: 'Artificial intelligence',
        D: 'Systems programming'
      },
      correctAnswer: 'C',
      explanation:
        'Artificial intelligence emphasizes symbolic computation manipulating symbols, lists, and logic graphs rather than numbers.',
      distractorNotes: {
        A: 'Scientific applications focus on numeric floating-point computation.',
        B: 'Business focuses on decimal accounting and reports.',
        D: 'Systems focuses on OS kernels and hardware control.'
      },
      topicTag: 'Programming Domains',
      chapterRef: 1
    },
    {
      number: 44,
      pageInPdf: 7,
      question:
        "The Ada language was named in honor of a person generally recognized as the world's first programmer. Who was this",
      options: {
        A: 'Grace Hopper',
        B: 'Marie Curie',
        C: 'Ada Wirth',
        D: 'Augusta Ada Byron'
      },
      correctAnswer: 'D',
      explanation:
        'Ada was named after Augusta Ada Byron (Countess of Lovelace), who wrote the first published algorithm for Babbage’s Analytical Engine.',
      distractorNotes: {
        A: 'Grace Hopper pioneered COBOL and UNIVAC A-0 compilers.',
        B: 'Marie Curie was a physicist/chemist.',
        C: 'Fiction mixing Ada Lovelace with Niklaus Wirth (creator of Pascal).'
      },
      topicTag: 'Ada History',
      chapterRef: 2
    },
    {
      number: 45,
      pageInPdf: 7,
      question:
        'What historically caused the shift from machine-oriented language design focus to human-oriented language design focus in the 1970s?',
      options: {
        A: 'The invention of the World Wide Web and dynamic scripting languages.',
        B: 'The recognition of the software life-cycle concept and the high cost of software maintenance.',
        C: 'The physical constraints of the von Neumann architecture being solved by multi-core processors.',
        D: 'The realization that interpreters were fundamentally faster than compilers.'
      },
      correctAnswer: 'B',
      explanation:
        'In the 1970s software lifecycle studies showed maintenance costs 2–4x initial development, elevating readability (human cost) over raw machine efficiency.',
      distractorNotes: {
        A: 'The Web emerged in the 1990s.',
        C: 'Multi-core CPUs did not eliminate the von Neumann bottleneck in the 1970s.',
        D: 'Pure interpretation is 10–100x slower than compilation.'
      },
      topicTag: 'Readability & Software Lifecycle',
      chapterRef: 1
    },
    {
      number: 46,
      pageInPdf: 8,
      question: "Which language established the revolutionary goal that 'user time is more important than computer time'?",
      options: {
        A: 'BASIC',
        B: 'Ada',
        C: 'PL/I',
        D: 'Smalltalk'
      },
      correctAnswer: 'A',
      explanation:
        'Dartmouth’s BASIC explicitly prioritized user/student interactive turnaround time over squeezing every CPU cycle.',
      distractorNotes: {
        B: 'Ada prioritized DoD embedded reliability and maintainability.',
        C: 'PL/I attempted uniting industrial domains on IBM System/360.',
        D: 'Smalltalk later targeted Dynabook personal computing/GUIs.'
      },
      topicTag: 'BASIC Philosophy',
      chapterRef: 2
    },
    {
      number: 47,
      pageInPdf: 8,
      question:
        'What is the name of the category of programming language in whose organization centers on data objects combining state and behavior?',
      options: {
        A: 'Imperative',
        B: 'Functional',
        C: 'Logic',
        D: 'Object-Oriented'
      },
      correctAnswer: 'D',
      explanation:
        'Object-oriented languages organize software around objects that bundle encapsulated state (data fields) with behavior (methods).',
      distractorNotes: {
        A: 'Traditional imperative centers on global/procedural variables and assignments.',
        B: 'Functional languages center on pure function evaluation without mutable state.',
        C: 'Logic languages declare facts and Horn-clause rules.'
      },
      topicTag: 'Language Categories',
      chapterRef: 1
    },
    {
      number: 48,
      pageInPdf: 8,
      question:
        "In Konrad Zuse's pioneering design of Plankalkül, which two composite data structures were mainly included to build all higher-level data types from primitive bits?",
      options: {
        A: 'Linked list and Trees',
        B: 'Arrays and Record',
        C: 'Stacks and Queues',
        D: 'Hash Tables and Sets'
      },
      correctAnswer: 'B',
      explanation:
        'Plankalkül built advanced types from primitive bits using arrays and hierarchical records (structs) over a decade before COBOL or C.',
      distractorNotes: {
        A: 'Linked lists were pioneered later in IPL and LISP.',
        C: 'Stacks/queues were not the two core Plankalkül type constructors.',
        D: 'Hash tables appeared much later in languages like SNOBOL4 and Perl.'
      },
      topicTag: 'Plankalkül Data Types',
      chapterRef: 2
    },
    {
      number: 49,
      pageInPdf: 8,
      question:
        'The chapter argues that even if a language lacks a certain construct, studying language concepts still helps because that construct can often be simulated. Which specific example does the text use to illustrate this point?',
      options: {
        A: 'A Java programmer simulating pointers in C++',
        B: "A COBOL programmer simulating Fortran's arrays",
        C: "A C programmer simulating Perl's associative arrays",
        D: "A Prolog programmer simulating LISP's recursion"
      },
      correctAnswer: 'C',
      explanation:
        'Sebesta Section 1.1 explicitly uses the example of a C programmer who has learned associative arrays in Perl/Python and therefore designs/simulates hash structures in C.',
      distractorNotes: {
        A: 'C++ already has raw pointers; Java removed them.',
        B: 'Fortran/COBOL had their own native arrays/tables.',
        D: 'Prolog natively supports recursion.'
      },
      topicTag: 'Section 1.1 Textbook Example',
      chapterRef: 1
    },
    {
      number: 50,
      pageInPdf: 8,
      question:
        "What was the name of the proof method, developed by Robinson in 1965, that provides the inferencing technique used by Prolog's logic programming approach?",
      options: {
        A: 'Induction',
        B: 'Resolution',
        C: 'Unification',
        D: 'Deduction'
      },
      correctAnswer: 'B',
      explanation:
        'J. A. Robinson (1965) invented the resolution principle, an automated theorem-proving rule of inference that powers Prolog goal evaluation.',
      distractorNotes: {
        A: 'Mathematical induction is not Robinson’s theorem-proving algorithm.',
        C: 'Unification matches variables during resolution, but Robinson’s proof method is named Resolution.',
        D: 'Too generic compared to Robinson’s specific Resolution principle.'
      },
      topicTag: 'Prolog Resolution',
      chapterRef: 2
    },
    {
      number: 51,
      pageInPdf: 8,
      question:
        'Which compiler phase groups raw source code characters into legal vocabulary units such as identifiers, keywords, operators, and punctuation?',
      options: {
        A: 'Syntax analyzer',
        B: 'Semantic analyzer',
        C: 'Intermediate code generator',
        D: 'Lexical analyzer'
      },
      correctAnswer: 'D',
      explanation:
        'The lexical analyzer (scanner) collects characters into lexical units (tokens/lexemes) while ignoring comments and whitespace.',
      distractorNotes: {
        A: 'The syntax analyzer consumes lexical units to build parse trees.',
        B: 'The semantic analyzer verifies types and static rules.',
        C: 'Generates assembly-like intermediate code.'
      },
      topicTag: 'Compiler Phases',
      chapterRef: 1
    },
    {
      number: 52,
      pageInPdf: 8,
      question:
        'LISP represents both code and data using the same parenthesized list structure. What is this property called?',
      options: {
        A: 'Orthogonal binding',
        B: 'Homoiconicity',
        C: 'Lexical scoping',
        D: 'Pure interpretation'
      },
      correctAnswer: 'B',
      explanation:
        'Homoiconicity ("code as data") means programs are written using the language’s own primary data structure—parenthesized lists in LISP.',
      distractorNotes: {
        A: 'Not a standard property name for code/data equivalence.',
        C: 'Lexical scoping resolves variable declarations statically in code structure.',
        D: 'Pure interpretation is an execution method.'
      },
      topicTag: 'LISP Homoiconicity',
      chapterRef: 2
    },
    {
      number: 53,
      pageInPdf: 9,
      question: 'Why do imperative programming languages rely primarily on iteration, rather than recursion, to express repetition?',
      options: {
        A: 'Iteration maps efficiently onto the von Neumann architecture',
        B: 'Recursion cannot be expressed in the syntax of any imperative language.',
        C: 'Iterative code always compiles to a smaller machine-language program than equivalent recursive code.',
        D: 'Early compilers were technically incapable of translating recursive subprogram calls into machine instructions.'
      },
      correctAnswer: 'A',
      explanation:
        'Because machine instructions sit sequentially in memory with a program counter, iterative branching fits the von Neumann fetch-execute cycle faster than recursive call stacks.',
      distractorNotes: {
        B: 'Modern imperative languages (ALGOL 60, C, Java) support recursion cleanly.',
        C: 'Code size isn’t always smaller; execution overhead/hardware fit is the main architectural reason.',
        D: 'ALGOL 60 compilers translated recursion on stack machines by 1960.'
      },
      topicTag: 'von Neumann & Iteration',
      chapterRef: 1
    },
    {
      number: 54,
      pageInPdf: 9,
      question: 'What is the key difference in where JavaScript and PHP code is typically executed in a Web application?',
      options: {
        A: "JavaScript code executes on the Web server before a page is sent; PHP code executes in the user's browser.",
        B: 'Both languages execute exclusively on the Web server, differing only in syntax.',
        C: 'JavaScript code is typically interpreted by the browser on the client side; PHP code typically runs on the Web server',
        D: "Both languages execute exclusively in the user's browser, differing only in syntax."
      },
      correctAnswer: 'C',
      explanation:
        'Classic Web architecture executes JavaScript on the client browser (DOM interactivity) and interprets PHP on the server before sending generated HTML to the browser.',
      distractorNotes: {
        A: 'Reverses client vs. server roles.',
        B: 'Browser JavaScript executes client-side.',
        D: 'Browsers never receive raw server PHP code.'
      },
      topicTag: 'Web Scripting Execution',
      chapterRef: 2
    },
    {
      number: 55,
      pageInPdf: 9,
      question:
        'What is the primary distinction between process abstraction and data abstraction as evaluation criteria for writability?',
      options: {
        A: 'Process abstraction hides complex operations behind a subprogram, data abstraction hides details behind a high-level implementation.',
        B: 'Process abstraction only applies to functional languages, while data abstraction only applies to imperative languages.',
        C: 'Data abstraction refers to compiler optimizations, while process abstraction refers to run-time type checking.',
        D: 'Process abstraction and data abstraction are two names for the same language feature.'
      },
      correctAnswer: 'A',
      explanation:
        'Process abstraction encapsulates algorithmic steps inside reusable subprograms/methods; data abstraction hides internal storage representation (e.g., BST pointers inside an ADT/class).',
      distractorNotes: {
        B: 'Subprograms and ADTs apply broadly across imperative and OO languages.',
        C: 'Confuses abstraction with compilation/type checking.',
        D: 'They abstract operations vs. data representations distinctly.'
      },
      topicTag: 'Process vs. Data Abstraction',
      chapterRef: 1
    },
    {
      number: 56,
      pageInPdf: 9,
      question:
        'APL is famous for letting programmers express complex operations in very few symbols. What trade-off does this design choice highlight?',
      options: {
        A: 'Compilers cannot process dense operator syntax at all.',
        B: 'High expressivity forces static-only variable binding.',
        C: 'Dense syntax always improves maintainability.',
        D: 'High expressivity often comes at the cost of readability.'
      },
      correctAnswer: 'D',
      explanation:
        'APL gives tremendous writability/expressivity via concise array symbols, at a catastrophic readability penalty ("write-only language").',
      distractorNotes: {
        A: 'APL interpreters/compilers parse APL symbols properly.',
        B: 'APL actually uses dynamic variable typing/binding.',
        C: 'Dense cryptic syntax drastically harms readability and maintainability.'
      },
      topicTag: 'APL Readability vs. Writability',
      chapterRef: 1
    },
    {
      number: 57,
      pageInPdf: 9,
      question:
        'A company chooses a language with strong safety checks, but the program runs slightly slower because of those checks. Which trade-off does this show?',
      options: {
        A: 'Cost versus readability',
        B: 'Reliability versus execution cost',
        C: 'Writability versus portability',
        D: 'Simplicity versus abstraction'
      },
      correctAnswer: 'B',
      explanation:
        'Enforcing runtime checks like Java’s array bounds checking boosts Reliability while adding runtime comparisons (Execution Cost).',
      distractorNotes: {
        A: 'Runtime safety overhead affects execution speed, not readability.',
        C: 'Safety checks are not a portability issue.',
        D: 'Refers to safety vs. execution overhead, not abstraction.'
      },
      topicTag: 'Reliability vs. Execution Cost',
      chapterRef: 1
    },
    {
      number: 58,
      pageInPdf: 9,
      question:
        'A university wants a simple language for students who have little programming experience. Which historical language was specifically designed for this purpose?',
      options: {
        A: 'BASIC',
        B: 'Ada',
        C: 'C++',
        D: 'Prolog'
      },
      correctAnswer: 'A',
      explanation:
        'Dartmouth created BASIC specifically for liberal arts and non-technical college beginners.',
      distractorNotes: {
        B: 'Ada targeted large DoD embedded engineering systems.',
        C: 'C++ targeted systems and large commercial software engineers.',
        D: 'Prolog targeted AI logic reasoning.'
      },
      topicTag: 'BASIC Purpose',
      chapterRef: 2
    },
    {
      number: 59,
      pageInPdf: 10,
      question: 'What is the main readability risk associated with operator overloading?',
      options: {
        A: 'It always forces the compiler to run a separate type-checking pass.',
        B: 'It prevents a language from supporting more than one primitive data type.',
        C: 'It can confuse readers when a symbol is given a meaning unrelated to its conventional use.',
        D: 'It eliminates the need for orthogonality in language design.'
      },
      correctAnswer: 'C',
      explanation:
        'Reusing a familiar symbol like `+` for non-standard operations (e.g., dot product or incompatible custom side-effects) makes expressions misleading to human readers.',
      distractorNotes: {
        A: 'Overloading resolution does not eliminate readability concerns even in single-pass compilers.',
        B: 'Operator overloading works across multiple types.',
        D: 'Orthogonality remains an independent design principle.'
      },
      topicTag: 'Operator Overloading & Readability',
      chapterRef: 1
    },
    {
      number: 60,
      pageInPdf: 10,
      question: 'Which of the following was NOT one of the stated goals of C with Classes?',
      options: {
        A: 'Allowing programs to be organized with classes and inheritance, as in SIMULA 67.',
        B: 'Introducing little or no performance penalty relative to C.',
        C: 'Preserving the ability to use it for every application C could be used for.',
        D: 'Enforcing strict array index range checking, even at a performance cost.'
      },
      correctAnswer: 'D',
      explanation:
        'C with Classes / C++ explicitly avoided runtime array bounds checks precisely to keep zero performance overhead compared to C.',
      distractorNotes: {
        A: 'Core OO goal borrowed from SIMULA 67.',
        B: 'Core "zero overhead" principle of Stroustrup.',
        C: 'Core C backward-compatibility and systems applicability goal.'
      },
      topicTag: 'C with Classes Goals',
      chapterRef: 2
    },
    {
      number: 61,
      pageInPdf: 10,
      question:
        'In the discussion of orthogonality, which of the following best describes what it means for a language construct to be orthogonal?',
      options: {
        A: 'Its meaning changes depending on the surrounding context',
        B: 'It requires a large number of primitive constructs',
        C: 'Its meaning is independent of the context in which it appears',
        D: 'It can only be combined with a limited number of other constructs'
      },
      correctAnswer: 'C',
      explanation:
        'In an orthogonal design, features are independent so a construct’s meaning remains consistent regardless of surrounding context (unlike C’s `static` or `+` on pointers vs. ints).',
      distractorNotes: {
        A: 'Context-dependent meaning indicates a LACK of orthogonality.',
        B: 'Orthogonality uses a SMALL set of primitives.',
        D: 'Every combination should be legal without arbitrary exclusions.'
      },
      topicTag: 'Orthogonality Meaning',
      chapterRef: 1
    },
    {
      number: 62,
      pageInPdf: 10,
      question:
        'Which language, developed by Alan Kay and colleagues at Xerox PARC, was the first to fully support object-oriented programming through the sending of messages to objects?',
      options: {
        A: 'Smalltalk',
        B: 'Simula 67',
        C: 'C++',
        D: 'Objective-C'
      },
      correctAnswer: 'A',
      explanation:
        'Smalltalk (Alan Kay, Xerox PARC) was the first pure object-oriented language in which all computing occurs by sending messages to objects.',
      distractorNotes: {
        B: 'SIMULA 67 introduced classes, not pure message-passing OOP.',
        C: 'C++ is a procedural + OOP hybrid.',
        D: 'Objective-C borrowed Smalltalk messaging atop C later.'
      },
      topicTag: 'Smalltalk Pure OOP',
      chapterRef: 2
    },
    {
      number: 63,
      pageInPdf: 10,
      question: 'In this phase of compiler implementation, comments in a source program are ignored. What is this phase called?',
      options: {
        A: 'Parsing',
        B: 'Syntac analysis',
        C: 'Lexical analysis',
        D: 'Optimization'
      },
      correctAnswer: 'C',
      explanation:
        'Sebesta Section 1.7.1 states verbatim: "The lexical analyzer ignores comments in the source program because the compiler has no use for them."',
      distractorNotes: {
        A: 'Parsing (syntax analysis) receives only tokens after comments are already discarded.',
        B: 'Parsing/syntax analysis operates on lexical units.',
        D: 'Optimization improves intermediate code near the backend.'
      },
      topicTag: 'Lexical Analyzer',
      chapterRef: 1
    },
    {
      number: 64,
      pageInPdf: 10,
      question:
        'C++ supports both procedural and object-oriented programming because it has both functions and methods. Which of the following is NOT actually a feature that supports this claim?',
      options: {
        A: 'Both operators and methods in C++ can be overloaded',
        B: 'Virtual methods provide dynamic binding, allowing type-dependent behavior to be chosen at runtime through inheritance',
        C: 'Both methods and classes can be templated (parameterized) in C++',
        D: 'C++’s exception handling can catch and handle hardware-detectable exceptions'
      },
      correctAnswer: 'D',
      explanation:
        'Sebesta Section 2.16.2 explicitly notes that in C++ exception handling, hardware-detectable exceptions CANNOT be handled (unlike Ada), making D false.',
      distractorNotes: {
        A: 'True feature stated in Sebesta Sec 2.16.2.',
        B: 'True feature stated in Sebesta Sec 2.16.2.',
        C: 'True feature stated in Sebesta Sec 2.16.2.'
      },
      topicTag: 'C++ Language Overview',
      chapterRef: 2
    },
    {
      number: 65,
      pageInPdf: 10,
      question: 'What does ’reliability" in programming languages mean?',
      options: {
        A: 'The program looks good',
        B: 'The program performs correctly under all conditions',
        C: 'The program runs fast',
        D: 'The program is cheap to make'
      },
      correctAnswer: 'B',
      explanation:
        'Sebesta Section 1.3.3 defines reliability as a program performing to its specifications under all conditions.',
      distractorNotes: {
        A: 'Readability/formatting relates to code appearance.',
        C: 'Execution speed relates to Cost of execution.',
        D: 'Development cost is part of the Cost criterion.'
      },
      topicTag: 'Reliability Definition',
      chapterRef: 1
    },
    {
      number: 66,
      pageInPdf: 11,
      question: 'Before it became popular for the web, what was the original purpose of the creation of Java?',
      options: {
        A: 'To build large operating systems',
        B: 'To replace COBOL in banking systems',
        C: 'To develop software for small consumer electronic devices',
        D: 'To create video games'
      },
      correctAnswer: 'C',
      explanation:
        'Java (originally Oak, 1990) was designed at Sun Microsystems for programming embedded consumer electronic appliances (like set-top boxes and toasters).',
      distractorNotes: {
        A: 'OS kernels are written primarily in C.',
        B: 'COBOL dominated legacy mainframes; Java did not originate for COBOL replacement.',
        D: 'Never its founding domain.'
      },
      topicTag: 'Java Origins',
      chapterRef: 2
    },
    {
      number: 67,
      pageInPdf: 11,
      question:
        'If a programming language allows a developer to state complex operations compactly by providing powerful high-level operators, which sub-criterion of readability and writeability is being directly maximized?',
      options: {
        A: 'Expressivity',
        B: 'Orthogonality',
        C: 'Type checking',
        D: 'Portability'
      },
      correctAnswer: 'A',
      explanation:
        'Expressivity means offering very powerful operators and concise constructs that let programmers accomplish complex computations in compact statements.',
      distractorNotes: {
        B: 'Orthogonality governs uniform combination rules of primitives.',
        C: 'Type checking belongs exclusively to Reliability.',
        D: 'Portability measures moving code across platforms.'
      },
      topicTag: 'Expressivity',
      chapterRef: 1
    },
    {
      number: 68,
      pageInPdf: 11,
      question: 'What language was developed specifically to teach structured programming to computer science students?',
      options: {
        A: 'C',
        B: 'BASIC',
        C: 'Smalltalk',
        D: 'Pascal'
      },
      correctAnswer: 'D',
      explanation:
        'Niklaus Wirth designed Pascal (1971) explicitly as a clean, reliable language for teaching structured programming.',
      distractorNotes: {
        A: 'C was built for UNIX systems programming.',
        B: 'BASIC targeted non-science beginners in interactive timesharing.',
        C: 'Smalltalk targeted Dynabook pure OOP research.'
      },
      topicTag: 'Pascal Purpose',
      chapterRef: 2
    },
    {
      number: 69,
      pageInPdf: 11,
      question:
        'What programming domain needs for precise decimal arithmetic and separate descriptions of data layout in early language design?',
      options: {
        A: 'Scientific applications',
        B: 'Business applications',
        C: 'Artificial intelligence',
        D: 'Systems programming'
      },
      correctAnswer: 'B',
      explanation:
        'Business applications (led by COBOL) require exact decimal currency math, character handling, and formal report/data descriptions.',
      distractorNotes: {
        A: 'Scientific code relies on binary floating point and arrays.',
        C: 'AI focuses on symbolic linked-list computation.',
        D: 'Systems requires raw hardware bit/address efficiency.'
      },
      topicTag: 'Programming Domains',
      chapterRef: 1
    },
    {
      number: 70,
      pageInPdf: 11,
      question: 'Which language had a major influence on many later imperative programming languages?',
      options: {
        A: 'ALGOL 60',
        B: 'COBOL',
        C: 'LISP',
        D: 'APL'
      },
      correctAnswer: 'A',
      explanation:
        'ALGOL 60 became the direct conceptual ancestor of virtually every subsequent imperative language (Pascal, C, Ada, Java) via block structure and BNF.',
      distractorNotes: {
        B: 'COBOL stayed largely isolated in business applications.',
        C: 'LISP anchored functional/AI languages.',
        D: 'APL was a specialized array language.'
      },
      topicTag: 'ALGOL 60 Legacy',
      chapterRef: 2
    },
    {
      number: 71,
      pageInPdf: 11,
      question: 'Which evaluation criterion refers to how easily a program can be moved from one implementation of a language to another?',
      options: {
        A: 'Expressivity',
        B: 'Simplicity',
        C: 'Portability',
        D: 'Generality'
      },
      correctAnswer: 'C',
      explanation:
        'Portability is the ease with which programs can be moved across platforms or language implementations.',
      distractorNotes: {
        A: 'Concise powerful constructs.',
        B: 'Small construct count without multiplicity.',
        D: 'Applicability across a wide range of domains.'
      },
      topicTag: 'Portability',
      chapterRef: 1
    },
    {
      number: 72,
      pageInPdf: 11,
      question: 'In Smalltalk, how does computation actually take place?',
      options: {
        A: 'By calling independent subprograms and passing them parameters.',
        B: 'By evaluating arithmetic and logic expressions with operator symbols.',
        C: 'By applying a set of unordered rules to reach a conclusion.',
        D: 'By sending messages to objects, which then run one of their own methods.'
      },
      correctAnswer: 'D',
      explanation:
        'Smalltalk executes every operation uniformly by sending messages to receiver objects, which invoke their corresponding methods.',
      distractorNotes: {
        A: 'Describes procedural imperative languages.',
        B: 'Even arithmetic operators like `+` in Smalltalk are messages sent to number objects.',
        C: 'Describes logic languages like Prolog.'
      },
      topicTag: 'Smalltalk Execution Model',
      chapterRef: 2
    },
    {
      number: 73,
      pageInPdf: 12,
      question: 'Which language uses parenthesized lists for both code and data?',
      options: {
        A: 'LISP',
        B: 'Java',
        C: 'COBOL',
        D: 'Fortran'
      },
      correctAnswer: 'A',
      explanation:
        'LISP is famous for representing both data structures and program expressions identically as parenthesized lists (e.g., `(A B C)` and `(+ 2 3)`).',
      distractorNotes: {
        B: 'Java uses C-like brace syntax for code.',
        C: 'COBOL separates English-like DATA and PROCEDURE divisions.',
        D: 'Fortran uses infix formulas and DO loops.'
      },
      topicTag: 'LISP Syntax',
      chapterRef: 2
    },
    {
      number: 74,
      pageInPdf: 12,
      question: 'Which was the first high-level language for scientific applications?',
      options: {
        A: 'COBOL',
        B: 'Fortran',
        C: 'BASIC',
        D: 'Java'
      },
      correctAnswer: 'B',
      explanation:
        'Fortran (IBM, 1957) was the first widely adopted high-level language for scientific and engineering applications.',
      distractorNotes: {
        A: 'COBOL was created for business applications.',
        C: 'BASIC was built in 1964 for student timesharing.',
        D: 'Java debuted in 1995.'
      },
      topicTag: 'Scientific Domain History',
      chapterRef: 2
    },
    {
      number: 75,
      pageInPdf: 12,
      question:
        "A language that offers several different ways to write the same simple operation (e.g., multiple styles of incrementing a variable) is said to have 'feature multiplicity.' Which evaluation criterion does this weaken the most?",
      options: {
        A: 'Simplicity',
        B: 'Portability',
        C: 'Generality',
        D: 'Orthogonality'
      },
      correctAnswer: 'A',
      explanation:
        'Sebesta discusses feature multiplicity directly as a threat to Overall Simplicity (forcing readers to learn and distinguish multiple forms for one operation).',
      distractorNotes: {
        B: 'Portability relates to platform independence.',
        C: 'Generality relates to breadth of domains.',
        D: 'Orthogonality governs uniform combinations of primitives.'
      },
      topicTag: 'Simplicity vs. Multiplicity',
      chapterRef: 1
    },
    {
      number: 76,
      pageInPdf: 12,
      question:
        'SIMULA 67 was built for simulation work, but it introduced a construct that later became central to object-oriented programming. Which construct was it?',
      options: {
        A: 'The rendezvous task mechanism',
        B: 'The pattern-match block',
        C: 'The trait/interface implementation',
        D: 'The class construct'
      },
      correctAnswer: 'D',
      explanation:
        'SIMULA 67 invented the `class` construct combining data structures with operations—laying the foundation for OOP.',
      distractorNotes: {
        A: 'Rendezvous tasking was pioneered in Ada.',
        B: 'Pattern-matching blocks belong to SNOBOL / functional languages.',
        C: 'Interfaces/traits came later (Java / Ada 2005 / Scala).'
      },
      topicTag: 'SIMULA 67',
      chapterRef: 2
    },
    {
      number: 77,
      pageInPdf: 12,
      question:
        'How does a Just-in-Time (or known as JIT) compilation system differ from a traditional hybrid system that relies purely on an interpreter?',
      options: {
        A: 'A JIT system never compiles methods into native machine instructions.',
        B: 'A JIT system translates intermediate code methods into native machine instructions at execution time invocations.',
        C: 'A JIT system requires hardware-level microcode emulation to bypass the operating system.',
        D: 'A JIT system compiles the entire source code into native binaries ahead of time before any execution begins.'
      },
      correctAnswer: 'B',
      explanation:
        'A JIT initially interprets intermediate bytecode and dynamically compiles called/hot methods into native machine code at runtime, keeping compiled copies for subsequent calls.',
      distractorNotes: {
        A: 'Compiling methods to native machine instructions is precisely what a JIT does.',
        C: 'JIT runs as normal VM software on top of the OS.',
        D: 'Describes ahead-of-time static compilation.'
      },
      topicTag: 'JIT Implementation Systems',
      chapterRef: 1
    },
    {
      number: 78,
      pageInPdf: 12,
      question: 'How does Python handle collections in place of traditional fixed-size, statically typed arrays?',
      options: {
        A: 'It provides data structures such as mutable lists, immutable tuples, and associative dictionaries.',
        B: 'It allows only single-dimensional arrays whose bounds cannot change after declaration.',
        C: 'It forces all collections to be constructed using low-level pointer arithmetic.',
        D: 'It uses bit-vectors exclusively.'
      },
      correctAnswer: 'A',
      explanation:
        'Python uses dynamic lists (mutable), tuples (immutable), and associative dictionaries (hashes) as its primary built-in collection types.',
      distractorNotes: {
        B: 'Python lists are dynamically resizable.',
        C: 'Python abstracts away raw memory addresses and pointer arithmetic.',
        D: 'False; Python supports high-level heterogeneous collections.'
      },
      topicTag: 'Python Data Structures',
      chapterRef: 2
    },
    {
      number: 79,
      pageInPdf: 13,
      question:
        'What benefit of studying programming language concepts helps programmers choose the language with the features that best address the problem?',
      options: {
        A: 'Better use of languages that are already known',
        B: 'Improved background for choosing appropriate languages',
        C: 'Overall advancement of computing',
        D: 'Better understanding of the significance of implementation'
      },
      correctAnswer: 'B',
      explanation:
        'Directly matches Sebesta Section 1.1 Reason #2: "Improved background for choosing appropriate languages."',
      distractorNotes: {
        A: 'Covers exploiting features within an already chosen language.',
        C: 'Covers industry-wide adoption of better languages.',
        D: 'Covers runtime performance and bug-diagnosis intuition.'
      },
      topicTag: 'Section 1.1 Motivations',
      chapterRef: 1
    },
    {
      number: 80,
      pageInPdf: 13,
      question: 'Who developed the Speedcoding system for the IBM 701?',
      options: {
        A: 'Konrad Zuse',
        B: 'John McCarthy',
        C: 'John Backus',
        D: 'Grace Hopper'
      },
      correctAnswer: 'C',
      explanation:
        'John Backus developed Speedcoding (1954) for the IBM 701 before leading the Fortran compiler project for the IBM 704.',
      distractorNotes: {
        A: 'Zuse designed Plankalkül in 1945.',
        B: 'McCarthy designed LISP in 1958–59.',
        D: 'Hopper created FLOW-MATIC and A-0/A-2 at UNIVAC.'
      },
      topicTag: 'Pseudocode History',
      chapterRef: 2
    },
    {
      number: 81,
      pageInPdf: 13,
      question: 'What are the two major influences on language design?',
      options: {
        A: 'Machine architecture and programming design methodologies',
        B: 'Readability and writability',
        C: 'Reliability and cost',
        D: 'Compilation and interpretation'
      },
      correctAnswer: 'A',
      explanation:
        'Sebesta Section 1.4 explicitly identifies Computer Architecture (von Neumann) and Programming Design Methodologies as the two dominant influences.',
      distractorNotes: {
        B: 'Readability & writability are evaluation criteria (Sec 1.3), not design influences.',
        C: 'Evaluation criteria (Sec 1.3).',
        D: 'Implementation methods (Sec 1.7).'
      },
      topicTag: 'Influences on Language Design',
      chapterRef: 1
    },
    {
      number: 82,
      pageInPdf: 13,
      question: 'Why is Plankalkül highly unusual among the programming languages discussed in Chapter 2?',
      options: {
        A: 'It was designed for business applications.',
        B: 'It was developed after Fortran.',
        C: 'It was designed for timesharing.',
        D: 'It was never implemented.'
      },
      correctAnswer: 'D',
      explanation:
        'Plankalkül was designed in 1945 (before Fortran) and never implemented in its era or published until 1972.',
      distractorNotes: {
        A: 'Business focus came later with FLOW-MATIC and COBOL.',
        B: 'It predated Fortran by roughly a decade (1945 vs 1957).',
        C: 'Timesharing came in the 1960s with BASIC.'
      },
      topicTag: 'Plankalkül Uniqueness',
      chapterRef: 2
    },
    {
      number: 83,
      pageInPdf: 13,
      question:
        'If a language designer creates too many different ways to do the exact same operation, the language suffers from what feature, which drastically reduces its simplicity?',
      options: {
        A: 'Orthogonality',
        B: 'Multiplicity',
        C: 'Abstraction',
        D: 'Typing'
      },
      correctAnswer: 'B',
      explanation:
        'Feature multiplicity means supplying redundant ways to achieve the same effect, making a language harder to learn and read.',
      distractorNotes: {
        A: 'Orthogonality keeps primitive constructs minimal and composable.',
        C: 'Abstraction simplifies programs by hiding details.',
        D: 'Data typing clarifies intent and catches errors.'
      },
      topicTag: 'Feature Multiplicity',
      chapterRef: 1
    },
    {
      number: 84,
      pageInPdf: 13,
      question:
        'Rasmus Lerdorf initially created a web scripting language to track visitors to his Personal Home Page. Today, this language is known by the what acronym?',
      options: {
        A: 'PHP',
        B: 'XSLT',
        C: 'JSP',
        D: 'HTML'
      },
      correctAnswer: 'A',
      explanation:
        'Rasmus Lerdorf released "Personal Home Page Tools" in 1994, which evolved into PHP (PHP: Hypertext Preprocessor).',
      distractorNotes: {
        B: 'XSLT transforms XML documents.',
        C: 'JSP is Java Server Pages.',
        D: 'HTML is HyperText Markup Language.'
      },
      topicTag: 'PHP History',
      chapterRef: 2
    },
    {
      number: 85,
      pageInPdf: 13,
      question:
        'While building an object-oriented extension on top of a highly efficient systems language, a language architect deliberately excludes array index bounds checking. This calculated exclusion was made strictly to maintain what specific characteristic of the original language?',
      options: {
        A: 'Strong typing',
        B: 'Fast execution efficiency',
        C: 'Portability across UNIX systems',
        D: 'Dynamic memory allocation'
      },
      correctAnswer: 'B',
      explanation:
        'C++ omitted mandatory runtime array index bounds checking to match C’s zero-overhead runtime speed, accepting lower safety for fast execution.',
      distractorNotes: {
        A: 'Skipping bounds checks reduces runtime safety rather than strengthening typing.',
        C: 'Bounds checks do not break UNIX portability.',
        D: 'Array bounds checking is unrelated to enabling heap allocation.'
      },
      topicTag: 'C++ Efficiency Trade-Off',
      chapterRef: 2
    },
    {
      number: 86,
      pageInPdf: 14,
      question:
        "The compiler for a modern enterprise language strictly enforces array index bounds checking on every single iteration of a sorting algorithm. Although this ensures the index never exceeds the allocated memory, the program's overall processing time increases by twenty percent. What foundational language design trade-off is evident in this scenario?",
      options: {
        A: 'Trading writability for readability',
        B: 'Trading simplicity for orthogonality',
        C: 'Trading execution cost for reliability',
        D: 'Trading compilation speed for execution speed'
      },
      correctAnswer: 'C',
      explanation:
        'Adding mandatory index checking gains higher Reliability (catching out-of-bounds bugs) by spending higher Execution Cost (+20% runtime).',
      distractorNotes: {
        A: 'Array bounds checking has nothing to do with syntax compactness.',
        B: 'Adding bounds checks doesn’t trade simplicity vs. orthogonality.',
        D: 'Runtime index checks add execution time, not compiler build speed vs runtime optimization.'
      },
      topicTag: 'Design Trade-Offs',
      chapterRef: 1
    },
    {
      number: 87,
      pageInPdf: 14,
      question: 'Which feature, first introduced by ALGOL 60, had a lasting influence on later imperative languages?',
      options: {
        A: 'An early form of object-oriented inheritance.',
        B: 'Hierarchical, file-based data records.',
        C: 'Associative arrays for key-based lookups.',
        D: 'Block structure and well-defined control statements.'
      },
      correctAnswer: 'D',
      explanation:
        'ALGOL 60 introduced lexical block structure (`begin...end` scoped locals), recursion, and structured control flow adopted by nearly all later imperative languages.',
      distractorNotes: {
        A: 'Inheritance began later with SIMULA 67 and Smalltalk.',
        B: 'Hierarchical records came from Plankalkül and COBOL.',
        C: 'Associative arrays came from SNOBOL4, awk, and Perl.'
      },
      topicTag: 'ALGOL 60 Contributions',
      chapterRef: 2
    },
    {
      number: 88,
      pageInPdf: 14,
      question: 'A language lets a program detect a run-time error, respond to it, and keep running instead of crashing. What feature does this describe?',
      options: {
        A: 'Static scoping',
        B: 'Exception handling',
        C: 'Garbage collection',
        D: 'Dynamic binding'
      },
      correctAnswer: 'B',
      explanation:
        'Exception handling intercepts runtime errors (like division by zero or invalid input), executes corrective handler code, and lets execution continue.',
      distractorNotes: {
        A: 'Static scoping binds names to declarations at compile time.',
        C: 'Garbage collection reclaims unused heap storage.',
        D: 'Dynamic binding defers type/method resolution to runtime.'
      },
      topicTag: 'Exception Handling & Reliability',
      chapterRef: 1
    },
    {
      number: 89,
      pageInPdf: 14,
      question: 'A language is highly readable and reliable but requires lengthy code for simple tasks. Which conclusion is most reasonable?',
      options: {
        A: 'Its reliability must also be low.',
        B: 'Its implementation method makes readability impossible.',
        C: 'Its writability may be relatively low despite strengths in other criteria.',
        D: 'Its portability is automatically zero.'
      },
      correctAnswer: 'C',
      explanation:
        'Requiring verbose boilerplate for simple tasks lowers Expressivity and overall Writability even if Readability and Reliability are high (classic Ada/Java vs. scripting contrast).',
      distractorNotes: {
        A: 'The prompt explicitly says the language is reliable.',
        B: 'Readability is explicitly high.',
        D: 'Verbosity does not affect portability.'
      },
      topicTag: 'Evaluation Criteria Independence',
      chapterRef: 1
    },
    {
      number: 90,
      pageInPdf: 14,
      question: 'PL/I attempted to combine capabilities from different programming domains. What fundamental design challenge did this create?',
      options: {
        A: "Supporting diverse application needs increased the language's size and complexity.",
        B: 'Supporting multiple domains made variables impossible to use.',
        C: 'Combining domains prevented the language from having a compiler.',
        D: 'Supporting scientific and business features eliminated data structures.'
      },
      correctAnswer: 'A',
      explanation:
        'Jamming scientific math, business records, concurrency, exceptions, and pointers into one language inflated PL/I’s size and complexity.',
      distractorNotes: {
        B: 'PL/I supported numerous variable types.',
        C: 'IBM shipped production compilers for PL/I.',
        D: 'PL/I contained both arrays and structs/records.'
      },
      topicTag: 'PL/I Design Challenge',
      chapterRef: 2
    },
    {
      number: 91,
      pageInPdf: 14,
      question: 'When engineering teams were building early Pseudocodes for 1950s hardware, what primary roadblock made them look for better alternatives?',
      options: {
        A: 'Early computers were so fast that code executions were hard to keep track of.',
        B: 'High-level object-oriented structures inside pseudocodes caused huge memory leaks.',
        C: 'Pure machine code lacked floating-point hardware support, and indexing was a nightmare to manage by hand.',
        D: "Pseudocodes were written entirely in Bantu natural languages, which compilers couldn't map."
      },
      correctAnswer: 'C',
      explanation:
        'Before the IBM 704, hardware lacked floating-point instructions and index registers, forcing hand-scaling and manual address arithmetic in raw binary.',
      distractorNotes: {
        A: 'Early computers were slow by modern standards, and pseudocodes ran even slower interpretively.',
        B: 'OOP did not exist in the early 1950s.',
        D: 'Nonsense distractor.'
      },
      topicTag: 'Early Hardware Bottlenecks',
      chapterRef: 2
    },
    {
      number: 92,
      pageInPdf: 14,
      question:
        "A senior developer decides to use Python for a new systems-level embedded project just because they have 5 years of experience in it, ignoring that the language isn't great for hardware constraints. What problem from the text does this highlight?",
      options: {
        A: 'Failure to use a language that can be simulated',
        B: 'Poor background for choosing appropriate language',
        C: 'Natural language interference during syntax selection',
        D: 'Inability to read the TIOBE index accurately'
      },
      correctAnswer: 'B',
      explanation:
        'Sebesta Section 1.1 notes programmers frequently default to whatever language they happen to know best rather than choosing the language best suited to the problem domain.',
      distractorNotes: {
        A: 'Not about concept simulation.',
        C: 'Not a natural-language interference issue.',
        D: 'Sebesta warns against blindly trusting popularity metrics too, not failing to read them.'
      },
      topicTag: 'Choosing Appropriate Languages',
      chapterRef: 1
    },
    {
      number: 93,
      pageInPdf: 15,
      question:
        'IPL supported list processing, but its assembly-like, low-level design made programs difficult to write. Which language-evaluation criterion best explains this limitation?',
      options: {
        A: 'Readability',
        B: 'Reliability',
        C: 'Portability',
        D: 'Writability'
      },
      correctAnswer: 'D',
      explanation:
        'Low-level, assembly-like syntax directly impairs Writability (ease of creating programs for a problem domain)—which motivated John McCarthy to invent higher-level LISP.',
      distractorNotes: {
        A: 'While readability suffers too, the question explicitly highlights programs being "difficult to write" -> Writability.',
        B: 'Reliability is correctness under all conditions.',
        C: 'Portability is moving code across machines.'
      },
      topicTag: 'IPL Writability',
      chapterRef: 2
    },
    {
      number: 94,
      pageInPdf: 15,
      question: 'A programmer calls a sorting subprogram without needing to know the steps it uses internally. Which language-design feature makes this possible?',
      options: {
        A: 'Abstraction',
        B: 'Orthogonality',
        C: 'Expressivity',
        D: 'Type checking'
      },
      correctAnswer: 'A',
      explanation:
        'Process abstraction lets a caller invoke a named subprogram (like `sort(arr)`) while hiding its internal sorting algorithm.',
      distractorNotes: {
        B: 'Orthogonality concerns combining primitive constructs consistently.',
        C: 'Expressivity concerns compact high-level operators.',
        D: 'Type checking verifies compatible operands.'
      },
      topicTag: 'Process Abstraction',
      chapterRef: 1
    },
    {
      number: 95,
      pageInPdf: 15,
      question:
        'What language design concept means that a relatively small set of primitive constructs can be combined in a relatively small number of ways, and every legal combination is meaningful and without exceptions?',
      options: {
        A: 'Generality',
        B: 'Aliasing',
        C: 'Orthogonality',
        D: 'Abstraction'
      },
      correctAnswer: 'C',
      explanation:
        'Verbatim Sebesta definition of Orthogonality: small set of primitives combined in a small number of ways, with every combination meaningful and exception-free.',
      distractorNotes: {
        A: 'Generality refers to breadth of application domains.',
        B: 'Aliasing refers to multiple names referencing one memory cell.',
        D: 'Abstraction hides complex implementation details.'
      },
      topicTag: 'Orthogonality Definition',
      chapterRef: 1
    },
    {
      number: 96,
      pageInPdf: 15,
      question: 'Which business programming language, created by Grace Hopper at Remington-Rand UNIVAC using English keywords, was the primary progenitor of COBOL?',
      options: {
        A: 'MATH-MATIC',
        B: 'FLOW-MATIC',
        C: 'COMTRAN',
        D: 'AIMACO'
      },
      correctAnswer: 'B',
      explanation:
        'Grace Hopper’s FLOW-MATIC (1957) pioneered English-word business statements and served as the primary ancestor of COBOL.',
      distractorNotes: {
        A: 'MATH-MATIC was UNIVAC’s mathematical/scientific language.',
        C: 'COMTRAN was IBM’s competing commercial translator.',
        D: 'AIMACO was the US Air Force adaptation of FLOW-MATIC.'
      },
      topicTag: 'COBOL Ancestors',
      chapterRef: 2
    },
    {
      number: 97,
      pageInPdf: 15,
      question: 'Which of the following is NOT a language designed primarily for scripting or Web development?',
      options: {
        A: 'Perl',
        B: 'PHP',
        C: 'Ada',
        D: 'Lua'
      },
      correctAnswer: 'C',
      explanation:
        'Ada was designed for large, safety-critical Department of Defense embedded software—not web/scripting glue.',
      distractorNotes: {
        A: 'Perl is a classic UNIX & CGI web scripting language.',
        B: 'PHP is a server-side Web scripting language.',
        D: 'Lua is a lightweight scripting/extension language.'
      },
      topicTag: 'Scripting vs. Systems Languages',
      chapterRef: 2
    },
    {
      number: 98,
      pageInPdf: 15,
      question: 'This is the innermost layer in the Layered Interface of Virtual Computers.',
      options: {
        A: 'Assembler',
        B: 'Macroinstuction Interpreter',
        C: 'Operating System',
        D: 'Bare Machine'
      },
      correctAnswer: 'D',
      explanation:
        'In Sebesta Figure 1.2 (Layered Interface of Virtual Computers), the innermost core is the Bare Machine (hardware), wrapped successively by Macroinstruction Interpreter, Operating System, and language compilers/interpreters.',
      distractorNotes: {
        A: 'Assembler sits in the outer language-implementation ring.',
        B: 'Macroinstruction Interpreter wraps directly around the Bare Machine (second layer).',
        C: 'Operating System sits outside the Macroinstruction Interpreter.'
      },
      topicTag: 'Layered Virtual Computers',
      chapterRef: 1
    },
    {
      number: 99,
      pageInPdf: 16,
      question: 'Which situation illustrates a clear lack of orthogonality in a programming language design?',
      options: {
        A: 'A language where any scalar type can be passed into a generic print function.',
        B: 'A language allowing record structures to be returned from functions, but forbidding arrays from being returned from functions.',
        C: 'A language allowing pointers to point to primitive integers as well as floating-point values.',
        D: 'A language supporting both iterative loops and recursive function calls.'
      },
      correctAnswer: 'B',
      explanation:
        'Sebesta’s exact Section 1.3.1 example of C’s non-orthogonality: C allows `struct` records to be returned from functions while inconsistently forbidding raw arrays from being returned!',
      distractorNotes: {
        A: 'Consistent uniform behavior exemplifies orthogonality.',
        C: 'Uniform pointer applicability exemplifies orthogonality.',
        D: 'Independent control structures illustrate expressive support, not non-orthogonality.'
      },
      topicTag: 'C Non-Orthogonality',
      chapterRef: 1
    },
    {
      number: 100,
      pageInPdf: 16,
      question: 'Which phase of compilation is responsible for catching a type mismatch that a syntax check (parser) would miss?',
      options: {
        A: 'Lexical analyzer',
        B: 'Linker/loader',
        C: 'Semantic analyzer',
        D: 'Preprocessor'
      },
      correctAnswer: 'C',
      explanation:
        'Syntax analysis only checks grammatical structure (e.g., `x = "hi" + 5` is syntactically valid); static type compatibility is checked during semantic analysis.',
      distractorNotes: {
        A: 'Lexical analysis only breaks input into tokens.',
        B: 'The linker merges compiled machine modules and libraries.',
        D: 'The preprocessor expands `#include`/`#define` directives before compilation.'
      },
      topicTag: 'Compiler Phases',
      chapterRef: 1
    }
  ]
};
