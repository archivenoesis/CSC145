import type { PastExamPaper } from '../types';

export const PAST_EXAM_2: PastExamPaper = {
  id: 'exam-2',
  title: 'CSC145 Exam 2 (November 26, 2026)',
  course: 'CSC145 - Programming Languages',
  dateLabel: 'November 26, 2026',
  timeAndRoom: '3:30 pm to 5:00 pm, ICT 3H',
  questionnaireCode: 'Questionnaire No. 00',
  pdfPath: './assets/aistudio/csc145-exam2-nov-26-2026-qn00_bd7df2a5.pdf',
  totalQuestions: 75,
  durationMinutes: 90,
  instructions: [
    'Choose the corresponding letter for your answer.',
    'Write the answer to the separate answer sheet.',
    'Select only one (1) answer.'
  ],
  questions: [
    {
      number: 1,
      pageInPdf: 1,
      question:
        'In the compilation process, what component takes lexical units from the lexical analyzer and constructs hierarchical structures called parse trees?',
      options: {
        A: 'The Code Generator.',
        B: 'The Symbol Table.',
        C: 'The Syntax Analyzer.',
        D: 'The Linker.'
      },
      correctAnswer: 'C',
      explanation:
        'In Sebesta Figure 1.3, the Syntax Analyzer (parser) consumes tokens/lexical units from the lexical analyzer and constructs parse trees.',
      distractorNotes: {
        A: 'Translates optimized intermediate code into machine language.',
        B: 'Database storing identifier attributes/types across phases.',
        D: 'Combines compiled object code with system libraries into a load module.'
      },
      topicTag: 'Compilation Phases (Ch. 1.7)',
      chapterRef: 1
    },
    {
      number: 2,
      pageInPdf: 1,
      question:
        'Which implementation method translates high-level language programs into an intermediate language (like Java byte code) designed for easy interpretation, resulting in faster execution than pure interpretation because the source statements are decoded only once?',
      options: {
        A: 'Compilation.',
        B: 'Just-in-Time (JIT) System.',
        C: 'Pure Interpretation.',
        D: 'Hybrid Implementation System.'
      },
      correctAnswer: 'D',
      explanation:
        'Sebesta Section 1.7.3 defines a Hybrid Implementation System as compiling source code once into an intermediate language (e.g., bytecode) interpreted at runtime.',
      distractorNotes: {
        A: 'Translates directly to native machine code.',
        B: 'Extension of hybrid systems that compiles hot bytecode into native machine instructions at runtime.',
        C: 'Interprets raw source text repeatedly with zero translation step.'
      },
      topicTag: 'Implementation Methods (Ch. 1.7)',
      chapterRef: 1
    },
    {
      number: 3,
      pageInPdf: 1,
      question:
        'Context-free grammars (also known as Backus-Naur Form) are the most common method of describing what aspect of programming languages?',
      options: {
        A: 'Dynamic semantics',
        B: 'Static semantics',
        C: 'Syntax',
        D: 'Attribute grammars'
      },
      correctAnswer: 'C',
      explanation:
        'CFGs / BNF formally describe language syntax (valid structural forms) (Section 3.3).',
      distractorNotes: {
        A: 'Described by operational, denotational, or axiomatic semantics.',
        B: 'Described by attribute grammars, not plain CFGs.',
        D: 'The extension tool used for static semantics, not what BNF describes.'
      },
      topicTag: 'Formal Syntax (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 4,
      pageInPdf: 1,
      question:
        "What is defined as the form of a programming language's expressions, statements, and program units?",
      options: {
        A: 'Semantics',
        B: 'Syntax',
        C: 'Lexemes',
        D: 'Abstraction'
      },
      correctAnswer: 'B',
      explanation:
        'Verbatim Sebesta Section 3.1 definition: Syntax is the form of expressions, statements, and program units.',
      distractorNotes: {
        A: 'Meaning of expressions, statements, and program units.',
        C: 'Lowest-level concrete character strings.',
        D: 'Hiding complexity via subprograms or ADTs.'
      },
      topicTag: 'Syntax & Semantics (Ch. 3.1)',
      chapterRef: 3
    },
    {
      number: 5,
      pageInPdf: 1,
      question:
        'What are the lowest-level syntactic units of a language, often described separately by a lexical specification, such as numeric literals and operators?',
      options: {
        A: 'Tokens',
        B: 'Nonterminals',
        C: 'Lexemes',
        D: 'Sentences'
      },
      correctAnswer: 'C',
      explanation:
        'Sebesta Section 3.2 defines lexemes as the lowest-level syntactic units (specific strings such as `2`, `*`, `count`).',
      distractorNotes: {
        A: 'Categories of lexemes (e.g., `identifier`, `int_literal`).',
        B: 'Abstract grammar variables expanded by productions.',
        D: 'Complete terminal strings derived from the start symbol.'
      },
      topicTag: 'Lexemes & Tokens (Ch. 3.2)',
      chapterRef: 3
    },
    {
      number: 6,
      pageInPdf: 2,
      question:
        'In programming language description, what term represents a category of lexemes, such as "identifier"?',
      options: {
        A: 'Terminal symbol',
        B: 'Token',
        C: 'Nonterminal symbol',
        D: 'Abstraction'
      },
      correctAnswer: 'B',
      explanation:
        'A token is a named category representing a family of lexemes (e.g., `identifier` covers `index`, `count`, `sum`) (Section 3.2).',
      distractorNotes: {
        A: 'Tokens act as terminals in BNF, but "category of lexemes" specifically defines a Token.',
        C: 'Grammar abstraction on rule LHSs like `<expr>`.',
        D: 'General language design concept.'
      },
      topicTag: 'Lexemes & Tokens (Ch. 3.2)',
      chapterRef: 3
    },
    {
      number: 7,
      pageInPdf: 2,
      question:
        'A recognition device (recognizer) defines a language by performing what action when fed an input string?',
      options: {
        A: 'Translating the string into machine code',
        B: 'Generating a corresponding sentential form',
        C: 'Indicating whether the string was or was not in the language',
        D: 'Enumerating all possible sentences of the language'
      },
      correctAnswer: 'C',
      explanation:
        'A language recognizer reads an input string and decides whether it belongs to the language or not (Section 3.2.1).',
      distractorNotes: {
        A: 'Task of code generation after parsing.',
        B: 'Backward—a generator produces sentential forms.',
        D: 'Languages are infinite; a recognizer tests membership of a given input.'
      },
      topicTag: 'Recognizers & Generators (Ch. 3.2)',
      chapterRef: 3
    },
    {
      number: 8,
      pageInPdf: 2,
      question:
        'Which part of a compiler acts as a recognizer for the language the compiler translates?',
      options: {
        A: 'The code generator',
        B: 'The syntax analysis part (parser)',
        C: 'The linker',
        D: 'The loader'
      },
      correctAnswer: 'B',
      explanation:
        'The syntax analysis phase (the parser) recognizes whether token streams form valid sentences of the language (Section 3.2.1).',
      distractorNotes: {
        A: 'Emits machine instructions after validation.',
        C: 'Links compiled modules and libraries.',
        D: 'Loads executables into memory.'
      },
      topicTag: 'Recognizers & Generators (Ch. 3.2)',
      chapterRef: 3
    },
    {
      number: 9,
      pageInPdf: 2,
      question:
        'Backus-Naur Form (BNF) is nearly identical to which type of generative devices described by Noam Chomsky?',
      options: {
        A: 'Regular grammars',
        B: 'Context-free grammars',
        C: 'Context-sensitive grammars',
        D: 'Unrestricted grammars'
      },
      correctAnswer: 'B',
      explanation:
        'Backus and Naur’s BNF notation is mathematically equivalent to Chomsky’s Type 2 Context-Free Grammars (Section 3.3.1.1).',
      distractorNotes: {
        A: 'Used for lexical tokens, not nested constructs.',
        C: 'Type 1; too complex for PL syntax parsing.',
        D: 'Type 0; Turing-equivalent and undecidable.'
      },
      topicTag: 'BNF & CFGs (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 10,
      pageInPdf: 2,
      question:
        'What name is given to the language that is used to describe another language, such as BNF describing a programming language?',
      options: {
        A: 'Compiler language',
        B: 'Lexeme',
        C: 'Metalanguage',
        D: 'Target language'
      },
      correctAnswer: 'C',
      explanation:
        'A language used to formally describe another language is called a metalanguage (Section 3.3.1.2).',
      distractorNotes: {
        A: 'Implementation language of the compiler itself.',
        B: 'A lowest-level source unit.',
        D: 'Output language of compilation (e.g., machine code).'
      },
      topicTag: 'BNF Terminology (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 11,
      pageInPdf: 2,
      question: 'In a BNF definition (rule), the text on the left side of the arrow is referred to as the:',
      options: {
        A: 'Right-hand side (RHS)',
        B: 'Abstraction',
        C: 'Rule or production',
        D: 'Left-hand side (LHS)'
      },
      correctAnswer: 'D',
      explanation:
        'The nonterminal symbol being defined on the left of `->` or `::=` is called the Left-hand side (LHS) (Section 3.3.1.2).',
      distractorNotes: {
        A: 'The definition pattern to the right of the arrow.',
        B: 'Semantic/conceptual role of a nonterminal, not the directional side name.',
        C: 'The entire LHS -> RHS statement.'
      },
      topicTag: 'BNF Terminology (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 12,
      pageInPdf: 2,
      question:
        'How does BNF achieve the description of variable-length lists, such as lists of identifiers?',
      options: {
        A: 'By using an ellipsis (...)',
        B: 'By using the OR symbol (|)',
        C: 'By using recursion',
        D: 'By using an implied iteration symbol in standard BNF'
      },
      correctAnswer: 'C',
      explanation:
        'Standard BNF has no loop or ellipsis notation; arbitrary-length lists are written recursively (e.g. `<list> -> id | id , <list>`) (Section 3.3.1.2).',
      distractorNotes: {
        A: 'Ellipses are informal, not BNF.',
        B: 'OR allows finite choice, not unbounded length without recursion.',
        D: 'Iteration `{...}` is an EBNF extension, not standard BNF.'
      },
      topicTag: 'BNF Lists & Recursion (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 13,
      pageInPdf: 3,
      question:
        'In a grammar, what term refers to the sequence of rule applications, starting with the special nonterminal called the start symbol?',
      options: {
        A: 'Abstraction',
        B: 'Derivation',
        C: 'Sentential form',
        D: 'Parse tree'
      },
      correctAnswer: 'B',
      explanation:
        'Repeated replacement of nonterminals starting from the start symbol is called a derivation (Section 3.3.1.3).',
      distractorNotes: {
        A: 'Single nonterminal placeholder.',
        C: 'Any intermediate string appearing at one step of a derivation.',
        D: 'The hierarchical graphical tree representation of a derivation.'
      },
      topicTag: 'Derivations (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 14,
      pageInPdf: 3,
      question:
        'A derivation in which the replaced nonterminal is always the leftmost nonterminal in the previous sentential form is called:',
      options: {
        A: 'Rightmost derivation',
        B: 'Generative derivation',
        C: 'Leftmost derivation',
        D: 'Ambiguous derivation'
      },
      correctAnswer: 'C',
      explanation:
        'Expanding strictly the leftmost nonterminal at every step produces a leftmost derivation (Section 3.3.1.3).',
      distractorNotes: {
        A: 'Expands the rightmost nonterminal at each step.',
        B: 'Not a standard derivation classification.',
        D: 'Ambiguity is a property of having multiple distinct parse trees.'
      },
      topicTag: 'Derivations (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 15,
      pageInPdf: 3,
      question: 'What defines an ambiguous grammar?',
      options: {
        A: 'A grammar that fails to specify operator precedence',
        B: 'A grammar that generates a sentential form for which there are two or more distinct parse trees',
        C: 'A grammar that cannot be used to construct a recognizer',
        D: 'A grammar that uses both left and right recursion'
      },
      correctAnswer: 'B',
      explanation:
        'A grammar is ambiguous iff at least one sentential form/sentence admits two or more distinct parse trees (Section 3.3.1.4).',
      distractorNotes: {
        A: 'Only one common cause of ambiguity, not the general definition.',
        C: 'CFGs can still be recognized.',
        D: 'Having both left-recursive `+` and right-recursive `**` in separate rules is unambiguous!'
      },
      topicTag: 'Ambiguity (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 16,
      pageInPdf: 3,
      question: 'Why is syntactic ambiguity a problem for compilers?',
      options: {
        A: 'It makes the grammar impossible to parse algorithmically',
        B: 'It prevents the determination of lexeme structure',
        C: 'It means the meaning of the structure cannot be uniquely determined',
        D: 'It indicates the language has an infinite number of sentences'
      },
      correctAnswer: 'C',
      explanation:
        'Compilers associate semantics directly with parse tree structure; two distinct parse trees mean two conflicting interpretations of meaning (Section 3.3.1.4).',
      distractorNotes: {
        A: 'General CFG parsing algorithms (CYK/Earley) handle ambiguous grammars; the problem is semantic ambiguity.',
        B: 'Lexical scanning precedes parsing.',
        D: 'Virtually all PL grammars define infinite languages.'
      },
      topicTag: 'Ambiguity (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 17,
      pageInPdf: 3,
      question:
        'When a grammar rule has its LHS also appearing at the beginning of its RHS, what is this rule said to be, and what does it specify?',
      options: {
        A: 'Right recursive, specifying right associativity',
        B: 'Left recursive, specifying left associativity',
        C: 'Ambiguous, specifying conflicting precedence',
        D: 'EBNF, specifying optional components'
      },
      correctAnswer: 'B',
      explanation:
        'LHS at the left end of RHS defines left recursion, causing expressions to group left-to-right (left associativity) (Section 3.3.1.6).',
      distractorNotes: {
        A: 'Right recursion places the LHS at the end of the RHS.',
        C: 'Single-sided recursion prevents associativity ambiguity.',
        D: 'EBNF uses `[...]` for optionality.'
      },
      topicTag: 'Associativity (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 18,
      pageInPdf: 3,
      question:
        'What is the primary distinction between the syntax and semantics of a programming language?',
      options: {
        A: 'Syntax relates to the individual characters and lexemes, while semantics relates to the tokens.',
        B: 'Syntax is defined by formal grammars, whereas semantics is defined by informal descriptions.',
        C: 'Syntax describes the form of program units, while semantics describes their meaning.',
        D: 'Syntax determines how a program is compiled, and semantics determines how it is executed by an interpreter.'
      },
      correctAnswer: 'C',
      explanation:
        'Syntax is the structural form of expressions, statements, and program units; semantics is their meaning (Section 3.1).',
      distractorNotes: {
        A: 'Both lexemes and tokens belong to lexical/syntactic structure.',
        B: 'Semantics also has formal methods (Operational, Denotational, Axiomatic).',
        D: 'Both apply equally regardless of compilation vs. interpretation.'
      },
      topicTag: 'Syntax & Semantics (Ch. 3.1)',
      chapterRef: 3
    },
    {
      number: 19,
      pageInPdf: 4,
      question:
        'In the context of describing programming languages, what is the fundamental role of a language generator?',
      options: {
        A: 'To translate a program from a high-level language to machine code.',
        B: 'To determine if a given string of characters is a valid sentence in the language.',
        C: 'To optimize the code of a program for better performance.',
        D: 'To produce the sentences of a language according to a set of rules.'
      },
      correctAnswer: 'D',
      explanation:
        'A language generator produces valid sentences of a language by starting from the start symbol and applying rules (Section 3.2.1).',
      distractorNotes: {
        A: 'Role of a compiler.',
        B: 'Role of a language recognizer.',
        C: 'Role of a compiler optimizer.'
      },
      topicTag: 'Generators & Recognizers (Ch. 3.2)',
      chapterRef: 3
    },
    {
      number: 20,
      pageInPdf: 4,
      question:
        'A grammar is defined as ambiguous if it can generate a sentential form that has what characteristic?',
      options: {
        A: 'It contains both left-recursive and right-recursive rules.',
        B: 'It uses the same nonterminal symbol on the left-hand side of multiple rules.',
        C: 'It describes a language that is infinite.',
        D: 'It can produce more than one distinct parse tree.'
      },
      correctAnswer: 'D',
      explanation:
        'Multiple distinct parse trees for the same sentential form is the exact definition of grammar ambiguity (Section 3.3.1.4).',
      distractorNotes: {
        A: 'Unambiguous grammars routinely have left-recursive `+` and right-recursive `**` in separate rules (or only ambiguous if in the SAME rule `<E> -> <E> + <E>`).',
        B: 'Normal alternation.',
        C: 'True of almost all useful grammars.'
      },
      topicTag: 'Ambiguity (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 21,
      pageInPdf: 4,
      question:
        'How can a Backus-Naur Form (BNF) grammar be written to enforce that multiplication has a higher precedence than addition?',
      options: {
        A: 'By using separate nonterminals for expressions and terms, forcing multiplication to be generated lower in the parse tree.',
        B: 'By making the multiplication rule left recursive and the addition rule right recursive.',
        C: "By listing the multiplication rule before the addition rule in the grammar's definition.",
        D: 'By using an EBNF extension that allows for explicit precedence declaration.'
      },
      correctAnswer: 'A',
      explanation:
        'Separate nonterminals (`<expr>` for `+`, `<term>` for `*`) force `*` to sit lower in the parse tree so it evaluates before `+` (Section 3.3.1.5).',
      distractorNotes: {
        B: 'Recursion side governs associativity, not precedence hierarchy.',
        C: 'Rule listing order in BNF has zero effect on precedence.',
        D: 'Standard EBNF has no precedence declaration directive.'
      },
      topicTag: 'Operator Precedence (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 22,
      pageInPdf: 4,
      question:
        'What is the purpose of left recursion in a grammar rule, such as <expr> ::= <expr> + <term>?',
      options: {
        A: 'To allow for an unlimited number of operands in an expression.',
        B: 'To prevent ambiguity in the grammar.',
        C: 'To ensure the operator has the highest precedence.',
        D: 'To specify left associativity for the operator.'
      },
      correctAnswer: 'D',
      explanation:
        'Left recursion nests repeated additions leftward (`(A + B) + C`), enforcing left associativity (Section 3.3.1.6).',
      distractorNotes: {
        A: 'Right recursion also allows unlimited operands; *left* recursion specifically chooses left associativity.',
        B: 'Choosing one side fixes associativity, while the *primary* textbook purpose of left vs. right recursion is associativity.',
        C: 'Precedence is enforced by separate nonterminals, not recursion side.'
      },
      topicTag: 'Associativity (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 23,
      pageInPdf: 4,
      question: "The 'dangling else' problem in languages like Java is an example of what kind of issue?",
      options: {
        A: 'A lexical error.',
        B: 'A dynamic semantics error.',
        C: 'Syntactic ambiguity.',
        D: 'A limitation of Extended BNF.'
      },
      correctAnswer: 'C',
      explanation:
        'In `if c1 then if c2 then s1 else s2`, naive grammar rules allow two parse trees attaching `else` to either `if`—a classic syntactic ambiguity (Section 3.3.1.7).',
      distractorNotes: {
        A: 'Tokens are completely valid.',
        B: 'It is a structural parse-tree ambiguity resolved before runtime.',
        D: 'Occurs equally in BNF and EBNF.'
      },
      topicTag: 'Dangling Else Ambiguity (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 24,
      pageInPdf: 4,
      question:
        'What is the primary advantage of using Extended BNF (EBNF) over traditional BNF?',
      options: {
        A: 'It is required for building language recognizers like yacc.',
        B: 'It can describe languages that BNF cannot.',
        C: 'It enhances the readability and writability of grammars.',
        D: 'It automatically resolves all ambiguities in a grammar.'
      },
      correctAnswer: 'C',
      explanation:
        'EBNF adds `[ ]`, `{ }`, and `( | )` purely to improve grammar readability and writability while maintaining identical descriptive power (Section 3.3.2).',
      distractorNotes: {
        A: 'yacc actually uses plain BNF-style rules.',
        B: 'EBNF and BNF recognize the exact same class of context-free languages.',
        D: 'EBNF can still be ambiguous (and even loses associativity hints).'
      },
      topicTag: 'EBNF (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 25,
      pageInPdf: 4,
      question: "In a BNF grammar, what is a 'derivation'?",
      options: {
        A: 'A single rule consisting of a left-hand side and a right-hand side.',
        B: 'The sequence of applying rules to transform the start symbol into a final sentence.',
        C: 'The hierarchical structure of a sentence represented as a tree.',
        D: 'Any string of symbols that appears during the generation of a sentence.'
      },
      correctAnswer: 'B',
      explanation:
        'A derivation is the step-by-step sequence of production applications from the start symbol to a sentence (Section 3.3.1.3).',
      distractorNotes: {
        A: 'Definition of a rule / production.',
        C: 'Definition of a parse tree.',
        D: 'Definition of a sentential form.'
      },
      topicTag: 'Derivations (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 26,
      pageInPdf: 5,
      question: 'What are the lexemes and tokens of a programming language?',
      options: {
        A: 'A lexeme is a formal abstraction, while a token is an informal name for it.',
        B: 'A token is a category, while a lexeme is a specific instance of that category.',
        C: 'Tokens are used in BNF rules, whereas lexemes are only relevant to the compiler.',
        D: 'Lexemes are the keywords of a language, and tokens are the operators.'
      },
      correctAnswer: 'B',
      explanation:
        'A token is a syntactic category (e.g., `identifier`), and a lexeme is a concrete string instance matching that category (e.g., `count`) (Section 3.2).',
      distractorNotes: {
        A: 'Reversed roles.',
        C: 'Specific lexemes like `;` and `+` appear directly in BNF rules too.',
        D: 'Both keywords and operators have lexemes and corresponding token categories.'
      },
      topicTag: 'Lexemes & Tokens (Ch. 3.2)',
      chapterRef: 3
    },
    {
      number: 27,
      pageInPdf: 5,
      question:
        'In EBNF, what notation is used to indicate that a part of a rule can be repeated zero or more times?',
      options: {
        A: 'Parentheses ( )',
        B: 'Curly braces { }',
        C: 'Pointed brackets < >',
        D: 'Square brackets [ ]'
      },
      correctAnswer: 'B',
      explanation:
        'In Sebesta EBNF, curly braces `{ ... }` indicate zero or more repetitions of the enclosed part (Section 3.3.2).',
      distractorNotes: {
        A: 'Used for inline multiple-choice grouping `(a | b)`.',
        C: 'Used around nonterminal names.',
        D: 'Used for optional parts (0 or 1 occurrence).'
      },
      topicTag: 'EBNF Notation (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 28,
      pageInPdf: 5,
      question: 'What is the BNF equivalent to the EBNF grammar below?',
      codeSnippet: '<S> ::= <A>{b<A>}',
      options: {
        A: '<S> ::= <A> | <A><S> | b<A>',
        B: '<S> ::= <A> | b<A> | b<S>',
        C: '<S> ::= <A> | <A>b<S>',
        D: '<S> ::= <A> | b<A>'
      },
      correctAnswer: 'C',
      explanation:
        '`<A>{b<A>}` generates `<A>`, `<A>b<A>`, `<A>b<A>b<A>`, ... which matches `<S> ::= <A> | <A>b<S>` (base case `<A>`, recursive step `<A>b<S>`).',
      distractorNotes: {
        A: 'Allows `<A><A>` without `b`, and bare `b<A>` without leading `<A>`.',
        B: 'Allows `b<A>` without leading `<A>`.',
        D: 'Misses 2+ repetitions and omits leading `<A>` before `b<A>`.'
      },
      topicTag: 'BNF / EBNF Conversion (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 29,
      pageInPdf: 5,
      question: 'What is the EBNF equivalent to the BNF grammar below?',
      codeSnippet: '<A> ::= a<A> | ab<A>',
      options: {
        A: '<A> ::= a[b]{a}',
        B: '<A> ::= a[b]<A>',
        C: '<A> ::= ab<A>',
        D: '<A> ::= ab{a}'
      },
      correctAnswer: 'B',
      explanation:
        'Factoring the common prefix `a` and common suffix `<A>` from `a<A> | ab<A>` leaves an optional `b`: `<A> ::= a[b]<A>`.',
      distractorNotes: {
        A: 'Loses the recursive `<A>` so it cannot generate `abab...`.',
        C: 'Drops the `a<A>` alternative where `b` is omitted.',
        D: 'Drops `a<A>` and loses the recursive `b` occurrences.'
      },
      topicTag: 'BNF / EBNF Conversion (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 30,
      pageInPdf: 5,
      question:
        "What is the BNF grammar for all binary strings with even number of zeros (0's) (e denotes empty string).",
      options: {
        A: '<S> ::= 1<A> | 0<A>0<S> | e     <A> ::= 1<S> | e',
        B: '<S> ::= 1<S> | 0<S>1<A> | e     <A> ::= 1<A> | 1',
        C: '<S> ::= 1<S> | 0<A>0<S>         <A> ::= 1<A>',
        D: '<S> ::= 1<S> | 0<A>0<S> | e     <A> ::= 1<A> | e'
      },
      correctAnswer: 'D',
      explanation:
        '`<A>` generates any number of `1`s (`1*`). `<S>` either emits `1` (`1<S>`), pairs two `0`s with arbitrary `1`s between them (`0<A>0<S>`), or stops (`e`)—covering every binary string with an even count of `0`s.',
      distractorNotes: {
        A: 'Cannot generate `100` because after emitting `1`, `<A>` can only end (`e`) or emit another `1` back to `<S>`.',
        B: 'Emits only one `0` in `0<S>1<A>`, producing odd numbers of `0`s.',
        C: 'Lacks `e` base cases, so no finite terminal string can be derived.'
      },
      topicTag: 'BNF Grammar Design (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 31,
      pageInPdf: 5,
      question:
        'Given below is the portion of BNF grammar for all binary strings with both even number of zeros and number of ones. What are the missing rules for non-terminals Y and Z? (e denotes empty string)',
      codeSnippet: `<S> ::= 0<X> | 1<Y> | e
<X> ::= 0<S> | 1<Z>
<Y> ::= ?
<Z> ::= ?`,
      options: {
        A: '<Y> ::= 0<S> | 1<Z>     <Z> ::= 0<Y> | 1<X>',
        B: '<Y> ::= 0<Z> | 1<S>     <Z> ::= 0<X> | 1<Y>',
        C: '<Y> ::= 1<S> | 0<Z>     <Z> ::= 1<Y> | 0<X>',
        D: '<Y> ::= 0<S> | 1<Z> | e <Z> ::= 0<Y> | 1<X> | e'
      },
      correctAnswer: 'B',
      explanation:
        'Tracking parity states: `<S>` = (even 0, even 1), `<X>` = (odd 0, even 1), `<Y>` = (even 0, odd 1), `<Z>` = (odd 0, odd 1). From `<Y>`, reading `0` moves to `<Z>` and reading `1` returns to `<S>` (`<Y> ::= 0<Z> | 1<S>`). From `<Z>`, the mathematically exact rule is `<Z> ::= 0<Y> | 1<X>`. Note: the original Exam 2 PDF contains a typo in the printed choices (both B and C swap `<X>`/`<Y>` inside `<Z>`); B matches `<S>` and `<X>`’s `0...|1...` ordering convention for `<Y>`.',
      distractorNotes: {
        A: 'Has the mathematically right `<Z> ::= 0<Y> | 1<X>`, but puts the wrong transitions on `<Y>` (`0<S> | 1<Z>`).',
        C: 'Identical production set to B with `1... | 0...` order swapped; repeats the same `<Z>` typo.',
        D: 'Illegally allows `<Y>` and `<Z>` (odd counts) to terminate via `e`.'
      },
      topicTag: 'DFA-to-BNF Parity Grammars (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 32,
      pageInPdf: 6,
      question:
        'You are going to extend the While language to support the boolean not operation. Given below the grammar rule for boolean in While language and you need to append the rule of the not operator. Using the symbol exclamation mark (!) for not symbol, what is the syntax for this operation?',
      codeSnippet: 'b = true | false | x | e1 == e2 | e1 < e2 | e1 <= e2| e1 > e2| e1 >= e2 | ?',
      options: {
        A: '! (true | false)',
        B: '! b',
        C: 'b !',
        D: '! e'
      },
      correctAnswer: 'B',
      explanation:
        'Logical negation `!` applies recursively to any boolean expression `b` (`! b`), allowing `!true`, `!(x < 5)`, and `!!b`. (Also confirmed directly in Exam 3 Q2 grammar `b = true | false | ! b | ...`.)',
      distractorNotes: {
        A: 'Only allows negating literal `true` or `false`, disallowing `!(x < y)` or `!b`.',
        C: 'Postfix negation instead of prefix `! b`.',
        D: 'Applies boolean negation to an arithmetic integer expression `e`.'
      },
      topicTag: 'While Language Syntax',
      chapterRef: 3
    },
    {
      number: 33,
      pageInPdf: 6,
      question:
        'The abstract stack machine needs to support the not operation and use the word not together with other machine instructions. How will you describe the operation behavior of the not instruction?',
      codeSnippet: `Instruction | Description
------------+----------------
...           ...
not           ?
...           ...`,
      options: {
        A: 'Pop the top location of the stack, apply not on the value and push the result onto the stack',
        B: 'Pop the two locations of the stack, subtract their values and push the result onto the stack',
        C: 'Pop the top location of the stack, subtract the value from 1 and push the result onto the stack',
        D: 'Pop the two locations of the stack, reverse their values and push the result onto the stack'
      },
      correctAnswer: 'C',
      explanation:
        'In the stack machine where booleans are encoded as integers `1` (true) and `0` (false), unary `not` pops the top value `v`, computes `1 - v` (turning `1 -> 0` and `0 -> 1`), and pushes the result onto the stack.',
      distractorNotes: {
        A: 'Circularly defines `not` as "apply not" without specifying the stack machine arithmetic (`1 - v`).',
        B: 'Describes binary subtraction `sub`, popping two values instead of one.',
        D: 'Unary `not` takes only one operand from the top of the stack.'
      },
      topicTag: 'Operational Stack Machine',
      chapterRef: 3
    },
    {
      number: 34,
      pageInPdf: 6,
      question:
        'What is the denotational semantics of the given program below with the initial state σ = ⟨⟩?',
      codeSnippet: 'while true do skip',
      options: {
        A: 'C [while true do skip] σ',
        B: "C [while true do skip] σ'",
        C: 'σ',
        D: "σ'"
      },
      correctAnswer: 'A',
      explanation:
        'By the recursive denotational rule for `while`, `C[while true do skip] σ = C[while true do skip](C[skip] σ)`. Since `C[skip] σ = σ`, it reduces right back to `C[while true do skip] σ` indefinitely.',
      distractorNotes: {
        B: '`skip` does not mutate `σ` into a distinct `σ′`.',
        C: 'The loop never terminates because `true` never becomes `false`.',
        D: 'Neither terminates nor changes `σ`.'
      },
      topicTag: 'Denotational Semantics (While)',
      chapterRef: 3
    },
    {
      number: 35,
      pageInPdf: 6,
      question:
        'If we have extended the While language support the not operation and our abstract machine is also extended with the instruction not. What is the operational semantics of the not operation?',
      options: {
        A: 'C [!(true | false)] -> ⟨not⟩; C [(true | false)]',
        B: 'V [! b] -> V [! b]; ⟨not⟩',
        C: 'C [! b] -> C [b]; ⟨not⟩',
        D: 'V [! b] -> ⟨not⟩; V [b]'
      },
      correctAnswer: 'C',
      explanation:
        'To compile `! b` for the stack machine, we must FIRST emit instructions evaluating `b` so its truth value sits atop the stack, and THEN emit `⟨not⟩` to negate it: `C[! b] -> C[b]; ⟨not⟩`.',
      distractorNotes: {
        A: 'Places `⟨not⟩` before `b` is evaluated and restricts syntax to literals.',
        B: 'Infinitely recurses on `V[! b]` instead of compiling `b`.',
        D: 'Executes `⟨not⟩` before `b` has pushed its value onto the stack.'
      },
      topicTag: 'Operational Semantics',
      chapterRef: 3
    },
    {
      number: 36,
      pageInPdf: 7,
      question:
        "If we have extended the While language support the not operation What is the denotational semantics of the not operation? Assume the '¬' symbol is used in mathematics for the logical not operator.",
      options: {
        A: 'V [! b] σ = ¬V [b] σ',
        B: 'V [! b] σ = V [¬ b] σ',
        C: 'C [!(true | false)] σ = C [¬ (true | false)] σ',
        D: 'C [! b] σ = C [¬ b] σ'
      },
      correctAnswer: 'A',
      explanation:
        'Compositional denotational semantics evaluates the syntactic subexpression `b` in state `σ` via `V[b]σ` (producing a truth value in the semantic domain) and applies the mathematical operator `¬` outside the semantic brackets: `V[! b] σ = ¬ V[b] σ`.',
      distractorNotes: {
        B: 'Illegally places the mathematical symbol `¬` inside syntactic brackets `[...]`.',
        C: 'Wrong semantic function `C` (commands), literal-only, and places `¬` inside syntax.',
        D: 'Places mathematical `¬` inside syntactic command brackets `C[...]`. '
      },
      topicTag: 'Denotational Semantics',
      chapterRef: 3
    },
    {
      number: 37,
      pageInPdf: 7,
      question: 'Which of the following sentences are in the language generated by this grammar?',
      codeSnippet: `<S> ::= <A> a <B> b
<A> ::= <A> b | b
<B> ::= a <B> | a`,
      options: {
        A: 'baabb',
        B: 'bbbab',
        C: 'bbaaaaaS',
        D: 'bbaab'
      },
      correctAnswer: 'D',
      explanation:
        '`<A>` generates $b^+$ (`b`, `bb`, ...) and `<B>` generates $a^+$ (`a`, `aa`, ...). Thus `<S> = <A> a <B> b` generates $b^+ a a^+ b$. Only `bbaab` (`<A> => bb`, literal `a`, `<B> => a`, literal `b`) matches.',
      distractorNotes: {
        A: 'Ends with two `b`s (`bb`), but `<S>` ends with a single terminal `b`.',
        B: 'Contains only one `a`, whereas `<S>` requires `a <B>` (at least two `a`s).',
        C: 'Contains the nonterminal symbol `S`, so it is a sentential form, not a sentence.'
      },
      topicTag: 'Grammar Derivations (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 38,
      pageInPdf: 7,
      question: 'Which of the following sentences is in the language generated by this grammar?',
      codeSnippet: `<S> ::= a<S>c<B> | <A> | b
<A> ::= c<A> | c
<B> ::= d | <A>`,
      options: {
        A: 'abcd',
        B: 'acccbd',
        C: 'acccbc',
        D: 'acd'
      },
      correctAnswer: 'A',
      explanation:
        'Derivation: `<S> => a<S>c<B> => abc<B> => abcd` (choosing `<S> -> b` and `<B> -> d`).',
      distractorNotes: {
        B: 'Requires inner `<S>` to emit `cccb`, impossible since `<A>` has no `b` and `b` has no preceding `c`.',
        C: 'Same issue: `ccc` cannot precede `b` inside `<S>`.',
        D: '`<S>` cannot derive empty string `e` between `a` and `c`.'
      },
      topicTag: 'Grammar Derivations (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 39,
      pageInPdf: 7,
      question: 'What is the EBNF grammar equivalent of the signed_decimal_number?',
      codeSnippet: `<sign>          ::= '+' | '-'
<nonzero_digit> ::= '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9'
<digit>         ::= '0' | <nonzero_digit>`,
      options: {
        A: "<signed_decimal_number> ::= [+|-]<digit>{<digit>} ['.' {<digit>}<nonzero_digit>]",
        B: "<signed_decimal_number> ::= (+|-)<digit>{<digit>} ['.' {<digit>}<nonzero_digit>]",
        C: "<signed_decimal_number> ::= (+|-){<digit>} ['.' <nonzero_digit>]",
        D: "<signed_decimal_number> ::= (+|-){<digit>} ['.' {<digit>}]"
      },
      correctAnswer: 'B',
      explanation:
        'A signed decimal number starts with the mandatory `<sign>` `(+|-)`, followed by at least one `<digit>` (`<digit>{<digit>}`), and optionally a decimal point `.` followed by zero or more `<digit>`s ending in `<nonzero_digit>` (preventing trailing fractional zeros).',
      distractorNotes: {
        A: 'Uses `[+|-]`, making the sign optional instead of matching mandatory `<sign>`.',
        C: 'Allows zero digits before `.` and at most one fractional digit.',
        D: 'Allows `+` alone with zero digits at all.'
      },
      topicTag: 'EBNF Design (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 40,
      pageInPdf: 7,
      question:
        'Write a program that computes the remainder of two given integers x and y using the language given below:',
      codeSnippet: `e = n | x | e1 + e2 | e1 - e2 | e1 * e2
b = true | false | e1 <= e2
c = skip | c1;c2 | if b then c1 else c2 | while b do c`,
      options: {
        A: 'if x == y then result := x else result := x % y',
        B: 'result := 0; while y <= x do result := result - y; x := x - 1',
        C: 'result := x; while y <= result do result := result - y',
        D: 'result := x; while y <= result do result := result % y'
      },
      correctAnswer: 'C',
      explanation:
        'Using repeated subtraction (`result := x; while y <= result do result := result - y`), only valid language operators (`<=` and `-`) are used and `result` terminates at `x mod y`.',
      distractorNotes: {
        A: 'Uses `==` and `%`, neither of which exists in the given language.',
        B: 'Subtracts `y` from `0` repeatedly, producing negative values rather than remainder.',
        D: 'Uses invalid operator `%`.'
      },
      topicTag: 'While Language Programming',
      chapterRef: 3
    },
    {
      number: 41,
      pageInPdf: 8,
      question: 'What is the primary focus of syntax in programming languages?',
      options: {
        A: 'The structural formation of program units',
        B: 'The execution flow of a program',
        C: 'The meaning of program components',
        D: 'The language behavior description'
      },
      correctAnswer: 'A',
      explanation: 'Syntax focuses strictly on the form/structural formation of expressions, statements, and program units (Section 3.1).',
      distractorNotes: {
        B: 'Runtime control flow belongs to dynamic semantics.',
        C: 'Meaning is semantics.',
        D: 'Behavior is semantics.'
      },
      topicTag: 'Syntax & Semantics (Ch. 3.1)',
      chapterRef: 3
    },
    {
      number: 42,
      pageInPdf: 8,
      question: 'What process is illustrated by the semantics of a while loop in programming languages?',
      options: {
        A: 'Control flow transfers only to the first statement in the loop',
        B: 'Control returns to the Boolean expression upon completion of the loop body',
        C: 'Once false, the loop terminates without further checks',
        D: 'Determines the branching of the execution flow'
      },
      correctAnswer: 'B',
      explanation:
        'A pretest `while` loop evaluates the Boolean guard, executes the body if true, and returns control to re-evaluate the Boolean expression upon finishing the body.',
      distractorNotes: {
        A: 'Omits re-evaluating the loop condition.',
        C: 'Describes only exit, not the looping cycle.',
        D: 'Vague and incomplete.'
      },
      topicTag: 'Loop Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 43,
      pageInPdf: 8,
      question: "The ______ in denotational semantics consists of the values of the program's variables.",
      options: {
        A: 'semantic function C',
        B: 'state',
        C: 'environment',
        D: 'evaluation of expression V'
      },
      correctAnswer: 'B',
      explanation:
        'In denotational semantics (Section 3.5.2.2), the program `state` (s or σ) is the collection/function mapping variable names/locations to their current values.',
      distractorNotes: {
        A: 'Maps commands and states to next states.',
        C: 'Maps identifiers to memory locations (whereas state maps locations/variables to values).',
        D: 'Evaluates expressions given a state.'
      },
      topicTag: 'Denotational Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 44,
      pageInPdf: 8,
      question: 'In operational semantics, how would the statement x = 5 + 3 be described?',
      options: {
        A: 'By listing preconditions that must be true before execution',
        B: 'By establishing invariants that maintain the validity of x',
        C: 'By defining a mathematical relationship for the assignment',
        D: 'By showing how the value of x changes in memory after the computation'
      },
      correctAnswer: 'D',
      explanation:
        'Operational semantics specifies meaning by tracing machine state changes—how memory locations like `x` update after evaluating `5 + 3` (Section 3.5.1).',
      distractorNotes: {
        A: 'Axiomatic semantics.',
        B: 'Axiomatic loop invariants.',
        C: 'Denotational semantics.'
      },
      topicTag: 'Operational Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 45,
      pageInPdf: 8,
      question:
        'What is the purpose of precedence and associativity rules in the context of BNF and context-free grammars?',
      options: {
        A: 'They determine the structure and syntax of arithmetic expressions',
        B: 'They guarantee that loops do not produce infinite iterations',
        C: 'They are used to enforce type compatibility in expressions',
        D: 'They determine the syntax of the language'
      },
      correctAnswer: 'A',
      explanation:
        'Precedence and associativity rules disambiguate arithmetic expression parse trees, uniquely determining their structural grouping (Section 3.3.1.5–3.3.1.6).',
      distractorNotes: {
        B: 'Halting/termination is a semantic property.',
        C: 'Enforced by attribute grammars (static semantics).',
        D: 'Too broad—precedence/associativity specifically govern expression structure.'
      },
      topicTag: 'Precedence & Associativity (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 46,
      pageInPdf: 8,
      question: 'What does Extended BNF (EBNF) allow when describing syntax?',
      options: {
        A: 'To define complex grammar structures without ambiguity',
        B: 'To simplify syntax by removing optional elements',
        C: 'To include optional elements in the grammar',
        D: 'To generate random syntax based on predefined rules'
      },
      correctAnswer: 'C',
      explanation:
        'EBNF specifically adds `[ ... ]` notation to include optional elements directly inside grammar rules (Section 3.3.2).',
      distractorNotes: {
        A: 'EBNF does not automatically remove ambiguity.',
        B: 'It represents optional elements concisely rather than removing them from the language.',
        D: 'Grammars define deterministic sets of rules, not randomness.'
      },
      topicTag: 'EBNF (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 47,
      pageInPdf: 9,
      question: 'In Backus-Naur Form (BNF), what does a rule represent?',
      options: {
        A: 'A definition of how specific constructs are formed',
        B: 'A way to document programming syntax',
        C: 'An alternative method for programming languages',
        D: 'A definition of how semantics are solved'
      },
      correctAnswer: 'A',
      explanation:
        'Each BNF rule (production) formally defines how a specific syntactic construct (the LHS abstraction) is formed from its RHS patterns.',
      distractorNotes: {
        B: 'Too vague.',
        C: 'BNF is a metalanguage for describing syntax, not a programming paradigm.',
        D: 'BNF describes syntax only, not semantics.'
      },
      topicTag: 'BNF Rules (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 48,
      pageInPdf: 9,
      question: 'What does recursion allow in the grammar of a programming language?',
      options: {
        A: 'To define a statement without any conditions',
        B: 'To create endless loops in syntax analysis',
        C: 'To describe complex structures by referencing themselves',
        D: 'To represent loop in the language'
      },
      correctAnswer: 'C',
      explanation:
        'Recursion lets a nonterminal appear in its own RHS definition, enabling nested and variable-length syntactic structures (lists, nested expressions, blocks) to be described finitely.',
      distractorNotes: {
        A: 'Recursive rules always need base cases to terminate.',
        B: 'Left recursion only loops naive top-down parsers if unhandled; its purpose is expressive self-reference.',
        D: 'Runtime loops are control-flow statements, not grammar recursion.'
      },
      topicTag: 'Grammar Recursion (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 49,
      pageInPdf: 9,
      question: 'Which of the following is machine independent language?',
      options: {
        A: 'High-level language',
        B: 'Low-level language',
        C: 'Assembly language',
        D: 'Machine language'
      },
      correctAnswer: 'A',
      explanation:
        'High-level languages abstract away hardware registers and instruction sets so programs are portable (machine-independent).',
      distractorNotes: {
        B: 'Tied directly to hardware architecture.',
        C: 'Mnemonic 1-to-1 encoding of a specific CPU instruction set.',
        D: 'Raw binary instructions of one CPU.'
      },
      topicTag: 'Language Levels (Ch. 1 & 2)',
      chapterRef: 1
    },
    {
      number: 50,
      pageInPdf: 9,
      question: 'Leaf nodes in a parse tree indicate?',
      options: {
        A: 'Terminal symbols',
        B: 'String',
        C: 'Non-terminal symbols',
        D: 'Characters'
      },
      correctAnswer: 'A',
      explanation:
        'In every parse tree (Section 3.3.1.3), every interior node is a nonterminal and every leaf node is a terminal symbol.',
      distractorNotes: {
        B: 'A sentence is read across all leaves left-to-right; each leaf is a terminal symbol.',
        C: 'Nonterminals are strictly internal nodes (until expanded).',
        D: 'Leaves represent terminal tokens/lexemes, not raw arbitrary characters.'
      },
      topicTag: 'Parse Trees (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 51,
      pageInPdf: 9,
      question: 'Which of the following tree is the pictorial identification of the derivation?',
      options: {
        A: 'Syntax tree',
        B: 'The syntax diagram',
        C: 'The parse tree',
        D: 'The binary tree'
      },
      correctAnswer: 'C',
      explanation:
        'Sebesta Section 3.3.1.3 introduces parse trees specifically as pictorial/hierarchical representations of derivations showing nonterminals as internal nodes and terminals as leaves.',
      distractorNotes: {
        A: 'Abstract syntax trees omit nonterminal punctuation nodes.',
        B: 'Railroad diagrams depict grammar rules, not a specific derivation.',
        D: 'General data structure.'
      },
      topicTag: 'Parse Trees (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 52,
      pageInPdf: 9,
      question: 'What is the equivalent BNF representation for the EBNF rule <N> ::= <A> [<B>]?',
      options: {
        A: '<N> ::= <A><B>',
        B: '<N> ::= <A> | <B>',
        C: '<N> ::= <A> | <A><B>',
        D: '<N> ::= <A>{<B>}'
      },
      correctAnswer: 'C',
      explanation:
        '`[<B>]` means `<B>` appears 0 or 1 time after `<A>`, giving either `<A>` alone or `<A><B>`: `<N> ::= <A> | <A><B>`.',
      distractorNotes: {
        A: 'Makes `<B>` mandatory.',
        B: 'Allows `<B>` without `<A>`.',
        D: 'Uses EBNF braces for 0+ repetitions instead of 0 or 1.'
      },
      topicTag: 'BNF / EBNF Conversion (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 53,
      pageInPdf: 9,
      question:
        'The conversion from BNF to EBNF often removes most recursion and replaces it with which EBNF control form?',
      options: {
        A: 'Optional [ ]',
        B: 'Alternation ( | )',
        C: 'Repetition { }',
        D: 'Sequence'
      },
      correctAnswer: 'C',
      explanation:
        'BNF uses recursion for variable-length repetition; converting to EBNF replaces recursive loops with `{ ... }` repetition braces (Section 3.3.2).',
      distractorNotes: {
        A: 'Handles 0-or-1 optionality, not arbitrary recursion.',
        B: 'Already present in standard BNF.',
        D: 'Standard concatenation.'
      },
      topicTag: 'BNF / EBNF Conversion (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 54,
      pageInPdf: 9,
      question: 'Two EBNF descriptions are considered equivalent if they satisfy which condition?',
      options: {
        A: 'They define the same set of rule names.',
        B: 'They are both simpler than their BNF form.',
        C: 'They recognize exactly the same legal and illegal symbols.',
        D: 'They use only direct recursion and choice.'
      },
      correctAnswer: 'C',
      explanation:
        'Grammar equivalence means both grammars generate/accept the exact same set of legal strings (and reject the exact same illegal strings), regardless of internal nonterminal names.',
      distractorNotes: {
        A: 'Internal nonterminal names (`<X>` vs `<T>`) do not change language equivalence.',
        B: 'Simplicity does not imply equivalence.',
        D: 'Syntactic form alone does not imply identical generated languages.'
      },
      topicTag: 'EBNF Equivalence (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 55,
      pageInPdf: 10,
      question: 'What is one characteristic of EBNF compared to BNF?',
      options: {
        A: 'EBNF has greater expressive power than BNF.',
        B: 'EBNF is less powerful because it removes recursion.',
        C: 'EBNF is a Type 1 language in the Chomsky Hierarchy.',
        D: 'EBNF has exactly the same expressive power as BNF, but is more convenient.'
      },
      correctAnswer: 'D',
      explanation:
        'Sebesta Section 3.3.2 emphasizes that EBNF adds NO generative/expressive power over BNF (both define Type 2 context-free languages), only convenience and readability.',
      distractorNotes: {
        A: 'Common misconception—every EBNF rule translates mechanically into BNF.',
        B: 'Same power, not less.',
        C: 'Both remain Type 2 (context-free).'
      },
      topicTag: 'BNF vs. EBNF (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 56,
      pageInPdf: 10,
      question:
        "The directly recursive EBNF description <eq> ::= | a <eq> b specifies a symbol is legal if it has the same number of b's following a's (a^n b^n). Why is the rule <eq> ::= {a}{b} not equivalent?",
      options: {
        A: 'The second rule is not tail-recursive.',
        B: 'The second rule requires n >= 1 for A and B.',
        C: 'The second rule does not restrict the count to be equal.',
        D: 'The first rule cannot specify n = 0 (the empty symbol).'
      },
      correctAnswer: 'C',
      explanation:
        '`{a}{b}` generates $a^m b^n$ where the number of `a`s and `b`s are completely independent (e.g., `aab`), failing to enforce $m = n$.',
      distractorNotes: {
        A: 'Tail recursion is unrelated to equal counts.',
        B: '`{a}` allows 0 or more, not `>= 1`.',
        D: 'The leading empty alternative `| a <eq> b` DOES allow $n = 0$.'
      },
      topicTag: 'EBNF Limitations (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 57,
      pageInPdf: 10,
      question: 'A context-free grammar (CFG) is formally defined as a 4-tuple:',
      options: {
        A: '(V, Σ, P, L)',
        B: '(V, Σ, S)',
        C: '(V, Σ, S, P)',
        D: '(P, S, Σ, V)'
      },
      correctAnswer: 'C',
      explanation:
        'A CFG is defined as `(V, Σ, S, P)`: nonterminals `V`, terminals `Σ`, start symbol `S`, and productions `P` (or `(V, Σ, R, S)` in ordered tuple convention matching `(V, Σ, S, P)`).',
      distractorNotes: {
        A: '`L` is not part of the CFG tuple (`S` is missing).',
        B: 'Only a 3-tuple; omits productions `P`.',
        D: 'Wrong standard ordering.'
      },
      topicTag: 'CFG Definition (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 58,
      pageInPdf: 10,
      question: 'What defines a language as "context-free"?',
      options: {
        A: 'If it is generated by a CFG.',
        B: 'If it contains only terminals and nonterminals.',
        C: 'If it has recursive rules.',
        D: 'If it can be described by an EBNF rule using repetition.'
      },
      correctAnswer: 'A',
      explanation:
        'By definition in formal language theory, a language is context-free iff there exists a Context-Free Grammar that generates it.',
      distractorNotes: {
        B: 'Strings of a language contain only terminals.',
        C: 'Even regular grammars can use right recursion.',
        D: 'Only captures a subset of CFGs.'
      },
      topicTag: 'CFG Definition (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 59,
      pageInPdf: 10,
      question:
        'Context-free grammars (CFGs) are generally unable to describe which type of syntax requirement in programming languages?',
      options: {
        A: 'Constructions that are cumbersome, like operand types.',
        B: 'Non-context-free requirements, such as variables needing to be declared before they are used.',
        C: 'Sequences of phrases.',
        D: 'The structure of palindromes.'
      },
      correctAnswer: 'B',
      explanation:
        'Sebesta Section 3.4 explains that rules requiring cross-referencing arbitrary identifiers—like declare-before-use or matching Ada procedure end names—are non-context-free and require Attribute Grammars.',
      distractorNotes: {
        A: 'Operand type combinations are merely cumbersome (still context-free if finite types), whereas declare-before-use is strictly non-context-free.',
        C: 'Easily described by CFGs.',
        D: 'Palindromes ARE context-free (`P -> aPa | bPb | a | b | e`).'
      },
      topicTag: 'Static Semantics & Attribute Grammars (Ch. 3.4)',
      chapterRef: 3
    },
    {
      number: 60,
      pageInPdf: 10,
      question:
        'To check if a grammar and its description match, one must check consistency and completeness. Consistency means:',
      options: {
        A: 'Everything the grammar generates fits the description.',
        B: 'Everything in the description is generated by the grammar.',
        C: 'The grammar is non-ambiguous.',
        D: 'The grammar uses only BNF rules.'
      },
      correctAnswer: 'A',
      explanation:
        'Consistency (soundness) means every string produced by the grammar obeys the specification; completeness means every valid string in the specification is produced by the grammar.',
      distractorNotes: {
        B: 'Definition of completeness.',
        C: 'Unambiguity is separate from soundness/consistency.',
        D: 'Applies equally to BNF and EBNF.'
      },
      topicTag: 'Grammar Verification (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 61,
      pageInPdf: 10,
      question: 'If the grammar is S -> 0S1 | ε, which sequence represents the derivation of the string 0011?',
      options: {
        A: 'S => 01 => 0011',
        B: 'S => 0S1 => 001 => 0011',
        C: 'S => 0S1 => 0011S => 0011',
        D: 'S => 0S1 => 00S11 => 0011'
      },
      correctAnswer: 'D',
      explanation:
        'Apply `S -> 0S1` twice (`S => 0S1 => 00S11`), then apply `S -> ε` (`=> 0011`).',
      distractorNotes: {
        A: '`01` has no nonterminal `S` left to expand.',
        B: 'Drops `S` prematurely at step 2.',
        C: 'Places `S` on the outside instead of inside `0S1`.'
      },
      topicTag: 'Derivations (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 62,
      pageInPdf: 11,
      question:
        'Denotational semantics is defined by means of one or more semantic functions that provide a denotation in a mathematical domain for each string of a language. What is the mathematical domain for the language of binary numerals (BN)?',
      options: {
        A: 'The set of binary strings (B).',
        B: 'The set of truth values (T).',
        C: 'The set of natural numbers (N).',
        D: 'The set of states (Σ).'
      },
      correctAnswer: 'C',
      explanation:
        'Binary numerals denote non-negative numbers (`0, 1, 2, ...`), i.e., the set of natural numbers $\\mathbb{N}$ (Section 3.5.2.1).',
      distractorNotes: {
        A: 'Binary strings form the syntactic domain, not the mathematical semantic domain.',
        B: 'Semantic domain for boolean expressions.',
        D: 'Semantic domain for imperative variables/commands.'
      },
      topicTag: 'Denotational Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 63,
      pageInPdf: 11,
      question:
        'Which type of semantics specifies what can be proven about the program using mathematical logic and assertions, rather than directly specifying the meaning?',
      options: {
        A: 'Operational Semantics',
        B: 'Denotational Semantics',
        C: 'Axiomatic Semantics',
        D: 'Natural Semantics'
      },
      correctAnswer: 'C',
      explanation:
        'Axiomatic semantics defines constructs indirectly by the logical assertions/theorems `{P} S {Q}` provable about them (Section 3.5.3).',
      distractorNotes: {
        A: 'Defines execution steps on an abstract machine.',
        B: 'Maps syntax directly to mathematical functions.',
        D: 'Big-step style of operational semantics.'
      },
      topicTag: 'Semantics Comparison (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 64,
      pageInPdf: 11,
      question:
        'When interpreting a formula like x = y, if we are comparing the appearance of the strings, we are referring to:',
      options: {
        A: 'Semantic equality.',
        B: 'Syntactic equality.',
        C: 'Axiomatic equivalence.',
        D: 'Denotational equivalence.'
      },
      correctAnswer: 'B',
      explanation:
        'Comparing literal string characters/spelling rather than evaluated runtime values is syntactic equality (e.g., `"x"` and `"y"` are syntactically unequal even if both hold `5`).',
      distractorNotes: {
        A: 'Comparing whether two expressions evaluate to the same value/meaning.',
        C: 'Logical equivalence in Hoare proofs.',
        D: 'Having identical denotational semantic mappings.'
      },
      topicTag: 'Syntax vs. Semantics (Ch. 3)',
      chapterRef: 3
    },
    {
      number: 65,
      pageInPdf: 11,
      question:
        'The idea behind operational semantics is to describe the meaning of a statement or program by specifying:',
      options: {
        A: 'The mathematical function it computes.',
        B: 'The constraints on variables before and after execution.',
        C: 'The equivalence relation between two commands.',
        D: 'The effects of running it on a machine, viewed as the sequence of changes in its state.'
      },
      correctAnswer: 'D',
      explanation:
        'Operational semantics characterizes meaning through the sequence of state transitions on an abstract machine when executing the program (Section 3.5.1).',
      distractorNotes: {
        A: 'Denotational semantics.',
        B: 'Axiomatic semantics.',
        C: 'Not the basis of operational semantics.'
      },
      topicTag: 'Operational Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 66,
      pageInPdf: 11,
      question:
        'A semantics is defined as compositional if it assigns a meaning to every structured syntactic item based on:',
      options: {
        A: 'The meanings of the components of the item.',
        B: 'The properties established by axiomatic rules.',
        C: 'The machine instructions generated by the compiler.',
        D: 'The informal English description provided in the language manual.'
      },
      correctAnswer: 'A',
      explanation:
        'Compositionality (a hallmark of denotational semantics) defines the meaning of a compound phrase strictly as a function of the meanings of its immediate syntactic subcomponents.',
      distractorNotes: {
        B: 'Describes axiomatic proof rules.',
        C: 'Compilation implementation.',
        D: 'Informal semantics.'
      },
      topicTag: 'Denotational Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 67,
      pageInPdf: 11,
      question:
        'The key difference between operational semantics and denotational semantics concerning program state is that state changes in denotational semantics are defined by:',
      options: {
        A: 'Coded algorithms written in a programming language.',
        B: 'State transitions in an ideal computer.',
        C: 'Mathematical functions.',
        D: 'Inference rules.'
      },
      correctAnswer: 'C',
      explanation:
        'Sebesta Section 3.5.2 notes that whereas operational semantics uses idealized machine algorithms/steps, denotational semantics defines state changes rigorously via mathematical functions.',
      distractorNotes: {
        A: 'Operational software interpreter.',
        B: 'Operational abstract machine.',
        D: 'Axiomatic semantics.'
      },
      topicTag: 'Denotational vs. Operational (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 68,
      pageInPdf: 12,
      question: 'Denotational semantics is considered more fundamental than axiomatic semantics because:',
      options: {
        A: 'It models the step-by-step computational processing.',
        B: 'The axioms can be viewed as theorems that can be proven using the semantic function.',
        C: 'It is typically less complex and more concise.',
        D: 'It focuses on program execution rather than program properties.'
      },
      correctAnswer: 'B',
      explanation:
        'Because denotational semantics gives direct mathematical meaning to every construct, Hoare’s axiomatic rules can be formally verified as sound theorems deduced from the denotational semantic functions.',
      distractorNotes: {
        A: 'Operational semantics models step-by-step execution.',
        C: 'Denotational semantics is actually renowned for mathematical complexity.',
        D: 'Mathematical denotation is abstract, not execution-focused.'
      },
      topicTag: 'Semantics Comparison (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 69,
      pageInPdf: 12,
      question: 'An informal semantics describes the meaning of each construct of a programming language using:',
      options: {
        A: 'State transition rules.',
        B: 'Mathematical domains and functions.',
        C: 'Assertions and predicates.',
        D: 'A natural language, such as English.'
      },
      correctAnswer: 'D',
      explanation:
        'Informal language reference manuals describe construct meanings using natural language prose (e.g., English) paired with examples.',
      distractorNotes: {
        A: 'Formal operational semantics.',
        B: 'Formal denotational semantics.',
        C: 'Formal axiomatic semantics.'
      },
      topicTag: 'Informal vs. Formal Semantics',
      chapterRef: 3
    },
    {
      number: 70,
      pageInPdf: 12,
      question:
        'In the semantics of the small programming language L1, the state (σ) is modeled as a partial function with which type signature?',
      options: {
        A: 'Loc -> N (Locations to Natural numbers).',
        B: 'Loc -> T (Locations to Truth values).',
        C: 'Loc -> N ∪ T (Locations to Natural numbers or Truth values).',
        D: 'Com -> Σ (Commands to States).'
      },
      correctAnswer: 'C',
      explanation:
        'In this course’s L1 specification (see Q32 where variables `x` appear in boolean `b` and Q40 where variables hold integers), state `σ` maps memory locations `Loc` to either Natural numbers or Truth values: `Loc -> N ∪ T`.',
      distractorNotes: {
        A: 'Excludes boolean truth values even though Q32 allows `x` inside boolean `b`.',
        B: 'Excludes numeric values.',
        D: '`Com -> (Σ -> Σ)` is the semantic command function `C`, not a single state `σ`.'
      },
      topicTag: 'Denotational Semantics (L1)',
      chapterRef: 3
    },
    {
      number: 71,
      pageInPdf: 12,
      question:
        'In the Denotational Semantics for L1, the meaning of sequential composition c1; c2 is defined as:',
      options: {
        A: 'C[c1; c2] σ = C[c1](C[c2] σ).',
        B: 'C[c1; c2] σ = C[c1] σ ⊕ C[c2] σ.',
        C: 'C[c1; c2] σ = C[c2](C[c1] σ).',
        D: 'C[c1; c2] = C[c1] ◦ C[c2].'
      },
      correctAnswer: 'C',
      explanation:
        'Command `c1` executes FIRST on initial state `σ`, producing intermediate state `C[c1] σ`, which is then passed to `c2`: `C[c1; c2] σ = C[c2](C[c1] σ)`.',
      distractorNotes: {
        A: 'Executes `c2` before `c1` (reversed order!).',
        B: 'State functions are composed sequentially, not merged by `⊕`.',
        D: 'In standard notation `(f ◦ g)(x) = f(g(x))`, putting `C[c1]` on the left runs `c2` first—reversed!'
      },
      topicTag: 'Denotational Semantics (L1)',
      chapterRef: 3
    },
    {
      number: 72,
      pageInPdf: 12,
      question:
        'According to the Transition Semantics for L1, what is the result of executing the command skip in state σ?',
      options: {
        A: 'It is translated to an empty list of instructions ⟨⟩.',
        B: 'It is equivalent to x := x.',
        C: 'The final state is σ plus all defined variables.',
        D: 'The final state is σ.'
      },
      correctAnswer: 'D',
      explanation:
        'Transition (structural operational) semantics defines execution directly via state relations: `⟨skip, σ⟩ -> σ`, leaving the final state identically `σ`.',
      distractorNotes: {
        A: 'Empty instruction list `⟨⟩` is the stack-machine *compilation* translation, not the state-transition execution result.',
        B: 'Undefined if `x` is not initialized in `σ`.',
        C: '`skip` adds no variables.'
      },
      topicTag: 'Operational / Transition Semantics',
      chapterRef: 3
    },
    {
      number: 73,
      pageInPdf: 12,
      question:
        'In the Operational Semantics translation rules for L1, compiling the while b do c command begins with the instruction lab α. Where does the unconditional jump back to the start of the loop (jmp α) occur?',
      options: {
        A: 'Immediately after the loop condition check (jz β).',
        B: 'Before the loop condition check.',
        C: 'At the very end of the compiled command block C[c].',
        D: 'After the command c but before lab β.'
      },
      correctAnswer: 'D',
      explanation:
        'The compiled while loop layout is `lab α; B[b]; jz β; C[c]; jmp α; lab β`: `jmp α` sits immediately AFTER `C[c]` and BEFORE the exit label `lab β`.',
      distractorNotes: {
        A: 'Jumping before `C[c]` would skip the loop body completely!',
        B: 'Jumping back before testing `b` causes an infinite empty loop.',
        C: 'Option D specifies the complete exact position relative to both `c` and the exit label `lab β` (note `jmp α` is emitted right after `C[c]` and before `lab β`, not inside `C[c]`).'
      },
      topicTag: 'Operational Stack Machine',
      chapterRef: 3
    },
    {
      number: 74,
      pageInPdf: 12,
      question: 'What is the operational semantics of the program below?',
      codeSnippet: 'z := x; x := y; y := z',
      options: {
        A: '<push M[x]; pop M[z]; push M[y]; pop M[x]; push M[z]; pop M[y]>',
        B: '<push M[z]; pop M[x]; push M[x]; pop M[y]; push M[y]; pop M[z]>',
        C: '<push M[x]; push M[y]; push M[z]; pop M[z]; pop M[y]; pop M[x]>',
        D: '<pop M[z]; pop M[x]; pop M[y]; push M[x]; push M[y]; push M[z]>'
      },
      correctAnswer: 'A',
      explanation:
        'Sequential assignment `lhs := rhs` translates to `push M[rhs]; pop M[lhs]`. Thus `z := x` -> `push M[x]; pop M[z]`, `x := y` -> `push M[y]; pop M[x]`, and `y := z` -> `push M[z]; pop M[y]`.',
      distractorNotes: {
        B: 'Reverses RHS and LHS in every assignment (`x := z` etc.).',
        C: 'Leaves `x`, `y`, `z` completely unchanged instead of swapping `x` and `y`.',
        D: 'Pops from an empty stack before pushing.'
      },
      topicTag: 'Operational Stack Machine',
      chapterRef: 3
    },
    {
      number: 75,
      pageInPdf: 13,
      question:
        'The for-do loop performs a fixed number of repetitions of some commands. The syntax of this loop is added to While language as shown below. What is the meaning of for-do loop in terms of the other commands and expressions of While language?',
      codeSnippet: `e = n | x | e1 + e2 | e1 - e2 | e1 * e2
b = true | false | e1 <= e2
c = skip | c1;c2 | if b then c1 else c2 | while b do c | for (c1; b; c2) do c3`,
      options: {
        A: 'for (c1; b; c2) do c3 is the same as c1; c2; while b do c3',
        B: 'for (c1; b; c2) do c3 is the same as c1; while b do (c2; c3)',
        C: 'for (c1; b; c2) do c3 is the same as c3; while b do (c1; c2)',
        D: 'for (c1; b; c2) do c3 is the same as c1; if b then c2 else while b do c3'
      },
      correctAnswer: 'B',
      explanation:
        'Among the four printed choices, `c1; while b do (c2; c3)` is the only translation running initialization `c1` once before the loop and repeating `c2` and `c3` inside `while b do (...)`. (Note: in standard C semantics, loop body `c3` runs before increment `c2`: `c1; while b do (c3; c2)`.)',
      distractorNotes: {
        A: 'Runs `c2` only once before the loop instead of every iteration.',
        C: 'Runs body `c3` before initialization `c1` and repeats `c1` every iteration.',
        D: 'Replaces looping body with an `if-else` branch.'
      },
      topicTag: 'While Language Desugaring',
      chapterRef: 3
    }
  ]
};
