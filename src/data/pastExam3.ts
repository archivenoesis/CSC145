import type { PastExamPaper } from '../types';

export const PAST_EXAM_3: PastExamPaper = {
  id: 'exam-3',
  title: 'CSC145 Past Exam (December 18, 2025)',
  course: 'CSC145 - Programming Languages',
  dateLabel: 'December 18, 2025',
  timeAndRoom: '10:30 am to 12:00 pm, ICT 3H',
  questionnaireCode: 'Questionnaire No. 00',
  pdfPath: './assets/aistudio/csc145-exam3-2025-12-18-qn00-3-1_e8e7133d.pdf',
  totalQuestions: 50,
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
        'The repeat-until loop executes the command c until some condition b. The While language will be extended to support the repeat-until loop construct. What is the syntax?',
      codeSnippet: 'c = skip | x := e | if b; then c else c | while b do c | ?',
      options: {
        A: 'repeat c until b',
        B: 'repeat until b do c',
        C: 'repeat b until c',
        D: 'c ;repeatUntil b'
      },
      correctAnswer: 'A',
      explanation:
        'Standard repeat-until loop syntax places the body `c` after `repeat` and the termination condition `b` after `until`: `repeat c until b` (consistent with Q2 option B).',
      distractorNotes: {
        B: 'Places `until b` before `do c`, contradicting standard post-test loop structure.',
        C: 'Swaps the condition `b` and command `c`.',
        D: 'Not a valid keyword-delimited construct in the While syntax.'
      },
      topicTag: 'While Language Syntax',
      chapterRef: 3
    },
    {
      number: 2,
      pageInPdf: 1,
      question:
        'What is the meaning of repeat-until loop in terms of while-do loop and other commands of While language?',
      codeSnippet: `e = n | x | e1 + e2 | e1 - e2 | e1 * e2
b = true | false | ! b | e1 == e2 | e1 < e2 | e1 <= e2 | e1 > e2 | e1 >= e2
c = skip | c1;c2 | if b then c1 else c2 | while b do c`,
      options: {
        A: 'repeat c until b ≡ c; while b do c',
        B: 'repeat c until b ≡ c; while ! b do c',
        C: 'repeat b until c ≡ c; while ! b do c',
        D: 'c; repeatUntil b ≡ c; while b do c'
      },
      correctAnswer: 'B',
      explanation:
        'A repeat-until loop executes `c` at least once, then repeats `c` UNTIL `b` becomes true—meaning it continues WHILE `! b` is true: `c; while ! b do c`.',
      distractorNotes: {
        A: 'Loops while `b` is true instead of until `b` becomes true.',
        C: 'Swaps `b` and `c` on the left-hand side (`repeat b until c`).',
        D: 'Uses wrong syntax and wrong loop continuation condition.'
      },
      topicTag: 'Operational / Translational Semantics',
      chapterRef: 3
    },
    {
      number: 3,
      pageInPdf: 1,
      question:
        'The do-while loop executes some command c while the condition b is true. It will be supported in the While language. What is the syntax?',
      codeSnippet: 'c = skip | x := e | if b; then c else c | while b do c | ?',
      options: {
        A: 'do c while !b',
        B: 'doWhile c !b',
        C: 'do c while b',
        D: 'doWhile !b c'
      },
      correctAnswer: 'C',
      explanation:
        'Standard do-while syntax executes command `c` first and continues while condition `b` holds: `do c while b`.',
      distractorNotes: {
        A: 'Negates `b` in syntax (`!b`), which matches repeat-until rather than do-while.',
        B: 'Uses invented identifier `doWhile` and negated `!b`.',
        D: 'Wrong keyword and wrong operand order.'
      },
      topicTag: 'While Language Syntax',
      chapterRef: 3
    },
    {
      number: 4,
      pageInPdf: 1,
      question:
        'What is the meaning of do-while loop in terms of while-do loop and other commands of While language?',
      codeSnippet: `e = n | x | e1 + e2 | e1 - e2 | e1 * e2
b = true | false | ! b | e1 == e2 | e1 < e2 | e1 <= e2 | e1 > e2 | e1 >= e2
c = skip | c1;c2 | if b then c1 else c2 | while b do c`,
      options: {
        A: 'do c while b ≡ c; while b do c',
        B: 'doWhile c !b ≡ c; while b do c',
        C: 'do c while b ≡ c; while !b do c',
        D: 'do c while b ≡ while b do c'
      },
      correctAnswer: 'A',
      explanation:
        'A post-test `do c while b` always executes `c` once first, then behaves identically to `while b do c`: `c; while b do c`.',
      distractorNotes: {
        B: 'Incorrect syntax `doWhile c !b`.',
        C: 'Negates `b` (`while !b`), which describes repeat-until instead.',
        D: 'Omits the guaranteed initial execution of `c`.'
      },
      topicTag: 'Operational / Translational Semantics',
      chapterRef: 3
    },
    {
      number: 5,
      pageInPdf: 2,
      question:
        'Find the missing rule for the BNF grammar for language of non-palindromes over {0, 1} (e is the empty string).',
      codeSnippet: `<N> ::= ?
<A> ::= 0<A> | 1<A> | e`,
      options: {
        A: '<N> ::= 0<A>1 | 1<A>0',
        B: '<N> ::= 0<N>0 | 1<N>1',
        C: '<N> ::= 0<A>0 | 1<A>1 | 1<N>0 | 0<N>1',
        D: '<N> ::= 0<A>1 | 1<A>0 | 0<N>0 | 1<N>1'
      },
      correctAnswer: 'D',
      explanation:
        'Every non-palindrome either mismatches immediately at its outermost symbols (`0<A>1` or `1<A>0`, with any binary middle `<A>`), OR matches at the outer ends (`0<N>0` or `1<N>1`) and contains a non-palindrome inside (`<N>`).',
      distractorNotes: {
        A: 'Misses non-palindromes whose first and last characters match, like `0010` or `1011`.',
        B: 'Has no base case so it can never terminate into terminals.',
        C: 'Backwards: allows matching ends `0<A>0` with arbitrary `<A>` (which generates palindromes like `010`) and mismatches wrapping `<N>`.'
      },
      topicTag: 'BNF Grammars',
      chapterRef: 3
    },
    {
      number: 6,
      pageInPdf: 2,
      question:
        'Find the missing rule for all strings of the form 0^a 1^b 0^c such that a + c = b (e is the empty string).',
      codeSnippet: `<S> ::= <T><U>
<T> ::= ?
<U> ::= ?`,
      options: {
        A: '<T> ::= 0<T>1 | 1   <U> ::= 1<U>0 | e',
        B: '<T> ::= 0<T>1 | e   <U> ::= 1<U>0 | e',
        C: '<T> ::= 0<T>1 | e   <U> ::= 1<U>0 | 0',
        D: '<T> ::= 0<T>1 | 1   <U> ::= 1<U>0 | 0'
      },
      correctAnswer: 'B',
      explanation:
        '`<T>` generates `0^a 1^a` (for $a \\ge 0$) and `<U>` generates `1^c 0^c` (for $c \\ge 0$). Concatenating `<T><U>` produces `0^a 1^{a+c} 0^c`, guaranteeing $a + c = b$ (including empty string `e` when $a=b=c=0$).',
      distractorNotes: {
        A: 'Forces `<T>` to emit an extra `1` with no matching `0`, giving `b = a + c + 1`.',
        C: 'Forces `<U>` to emit an extra `0`, violating $a + c = b$.',
        D: 'Adds both an extra `1` and an extra `0`, and fails base cases for $a=0$ or $c=0$.'
      },
      topicTag: 'BNF Grammars',
      chapterRef: 3
    },
    {
      number: 7,
      pageInPdf: 2,
      question:
        'A palindrome is a string of characters that reads the same forward and backward. What is the BNF grammar for palindromes? (e is the empty string).',
      options: {
        A: '<P> ::= a | b | a<P>a | b<P>b | e',
        B: '<P> ::= a | b | a<P>a | b<P>b',
        C: '<P> ::= 0 | 1 | 0<P>0 | 1<P>1 | e',
        D: 'All of these'
      },
      correctAnswer: 'A',
      explanation:
        'Over `{a, b}`, `<P> ::= a | b | a<P>a | b<P>b | e` generates every odd-length, even-length, and empty palindrome. Note: Option C is equally valid over the binary alphabet `{0, 1}`! Option B omits `e`, so it CANNOT generate even-length palindromes like `aa`, `bb`, or `abba`, making Option D ("All of these") strictly invalid.',
      distractorNotes: {
        B: 'Omits `e`, so every generated string has odd length (cannot derive `"aa"` or `"abba"`).',
        C: 'Also a complete palindrome grammar over `{0, 1}`; `{a, b}` in Option A is standard when alphabet is unspecified.',
        D: 'Invalid because Option B fails to derive even-length palindromes.'
      },
      topicTag: 'BNF Grammars',
      chapterRef: 3
    },
    {
      number: 8,
      pageInPdf: 2,
      question: 'What is the postcondition Q for the assertion: {True} m := 13 {Q}?',
      options: {
        A: 'm = 13',
        B: 'm := 13',
        C: 'True',
        D: 'm < 13'
      },
      correctAnswer: 'A',
      explanation:
        'Executing `m := 13` binds the variable `m` to `13`, establishing the exact logical equality assertion `m = 13`.',
      distractorNotes: {
        B: '`:=` is an assignment command, not a logical assertion predicate.',
        C: 'Weaker than the strongest postcondition (`m = 13` captures the actual effect).',
        D: 'False (`13 < 13` does not hold).'
      },
      topicTag: 'Axiomatic Semantics (Hoare Logic)',
      chapterRef: 3
    },
    {
      number: 9,
      pageInPdf: 2,
      question: 'What is the precondition P for the assertion: {P} k := k + 1 {k > 0}',
      options: {
        A: 'k > 0',
        B: 'k = 0',
        C: 'k >= 0',
        D: 'k < 0'
      },
      correctAnswer: 'C',
      explanation:
        'By the Hoare Assignment Axiom, substitute `k + 1` for `k` in `{k > 0}`: `(k + 1) > 0`, which gives `k > -1`. Over integers, `k > -1` is equivalent to `k >= 0`.',
      distractorNotes: {
        A: 'Stronger than necessary (`k = 0` also guarantees `k + 1 = 1 > 0`).',
        B: 'Too restrictive; excludes `k = 1, 2, ...`.',
        D: 'False for `k = -1, -2, ...`.'
      },
      topicTag: 'Weakest Precondition',
      chapterRef: 3
    },
    {
      number: 10,
      pageInPdf: 3,
      question: 'What is the precondition P for the following assertion?',
      codeSnippet: '{P} n := c * n {n = 6 /\\ c = 2}',
      options: {
        A: 'n < 3 /\\ c < 2',
        B: 'n = 3 /\\ c = 2',
        C: 'n <= 3 /\\ c <= 2',
        D: 'n = 6 /\\ c = 1'
      },
      correctAnswer: 'B',
      explanation:
        'Substitute `c * n` for `n` in `{n = 6 ∧ c = 2}`: `(c * n = 6) ∧ (c = 2)`. Substituting `c = 2` gives `2 * n = 6`, so `n = 3 ∧ c = 2`.',
      distractorNotes: {
        A: 'Inequalities do not guarantee equality `c = 2` and `n = 6`.',
        C: 'Allows `n = 1, c = 1` where final state would be `n = 1, c = 1`.',
        D: 'Leaves `c = 1` instead of `c = 2`.'
      },
      topicTag: 'Weakest Precondition',
      chapterRef: 3
    },
    {
      number: 11,
      pageInPdf: 3,
      question:
        'Using the principles of axiomatic semantics, what is the weakest precondition for the assignment statement sum = 2 * x + 1 given the postcondition {sum > 1}?',
      options: {
        A: '{x = 0}',
        B: '{x > 1}',
        C: '{x > 0}',
        D: '{sum > 1}'
      },
      correctAnswer: 'C',
      explanation:
        'Substitute `2 * x + 1` for `sum` in `{sum > 1}`: `2 * x + 1 > 1` -> `2 * x > 0` -> `{x > 0}`.',
      distractorNotes: {
        A: 'Gives `sum = 1`, which violates `sum > 1`.',
        B: 'Too strong; excludes valid `x = 1` (which yields `sum = 3 > 1`).',
        D: '`sum` is overwritten by the assignment, so initial `sum` is irrelevant.'
      },
      topicTag: 'Weakest Precondition',
      chapterRef: 3
    },
    {
      number: 12,
      pageInPdf: 3,
      question:
        'The concept that a small set of primitive constructs can be combined in a limited number of ways to build the control and data structures of a language is known as:',
      options: {
        A: 'Writability',
        B: 'Expressivity',
        C: 'Readability',
        D: 'Orthogonality'
      },
      correctAnswer: 'D',
      explanation:
        'This is Sebesta’s verbatim textbook definition of Orthogonality (Section 1.3.1): a small set of primitive constructs combined in a relatively small number of ways with every combination legal and meaningful.',
      distractorNotes: {
        A: 'Broader evaluation criterion supported by orthogonality.',
        B: 'Refers to having convenient/concise operators for complex computations.',
        C: 'Broader criterion concerned with human comprehension of code.'
      },
      topicTag: 'Evaluation Criteria (Ch. 1.3)',
      chapterRef: 1
    },
    {
      number: 13,
      pageInPdf: 3,
      question:
        'What is the primary motivation for creating a hybrid implementation system for a programming language?',
      options: {
        A: 'To eliminate the need for a source program at runtime, minimizing memory usage.',
        B: 'To offer a compromise between the speed of compilation and the slowness of pure interpretation.',
        C: 'To achieve the fastest possible execution speed, surpassinge even compiled code.',
        D: 'To allow programs to be translated directly into machine language without an intermediate step.'
      },
      correctAnswer: 'B',
      explanation:
        'Hybrid systems (e.g., Java bytecode, Perl) decode source statements only once into an intermediate language for faster interpretation, balancing compilation speed and interpreter portability/ease.',
      distractorNotes: {
        A: 'Pure compilation already eliminates source code at runtime.',
        C: 'Hybrid systems (without JIT) are slower than native compiled machine code.',
        D: 'Direct machine-language translation is pure compilation, not hybrid.'
      },
      topicTag: 'Implementation Methods (Ch. 1.7)',
      chapterRef: 1
    },
    {
      number: 14,
      pageInPdf: 3,
      question:
        'The design of imperative languages, with their central features of variables and assignment statements, is primarily based on which influence?',
      options: {
        A: 'The von Neumann computer architecture.',
        B: 'Recursive function theory.',
        C: 'Mathematical logic and predicate calculus.',
        D: 'Object-oriented design methodologies.'
      },
      correctAnswer: 'A',
      explanation:
        'Variables model von Neumann memory cells, assignment statements model piping values between memory and the ALU, and loops model sequential PC execution (Section 1.4.1).',
      distractorNotes: {
        B: 'Foundation of functional languages and denotational semantics.',
        C: 'Foundation of Prolog (logic languages) and axiomatic semantics.',
        D: 'Drove data-oriented/OOP extensions in the late 1970s–1980s, not core imperative variables/assignments.'
      },
      topicTag: 'Architecture Influences (Ch. 1.4)',
      chapterRef: 1
    },
    {
      number: 15,
      pageInPdf: 3,
      question:
        'What is the primary function of a language generator, such as a context-free grammar?',
      options: {
        A: 'To describe the meaning (semantics) of program statements',
        B: 'To produce the sentences of a language',
        C: 'To translate a source program into machine language',
        D: 'To check if a given program is syntactically correct'
      },
      correctAnswer: 'B',
      explanation:
        'A language generator defines rules used to generate/produce valid sentences of a language (Section 3.2.1).',
      distractorNotes: {
        A: 'Semantics, not syntax generation.',
        C: 'Role of a compiler.',
        D: 'Role of a language recognizer (parser).'
      },
      topicTag: 'Generators & Recognizers (Ch. 3.2)',
      chapterRef: 3
    },
    {
      number: 16,
      pageInPdf: 4,
      question: 'What is the defining characteristic of an ambiguous grammar?',
      options: {
        A: 'It cannot be parsed by a compiler.',
        B: 'It generates a language that is infinite.',
        C: 'It has two or more rules with the same left-hand side (LHS).',
        D: 'It generates a sentential form that has two or more distinct parse trees.'
      },
      correctAnswer: 'D',
      explanation:
        'By definition (Section 3.3.1.4), a grammar is ambiguous if it generates a sentential form for which two or more distinct parse trees exist.',
      distractorNotes: {
        A: 'Ambiguous grammars can still be parsed with precedence disambiguation rules.',
        B: 'Unambiguous grammars routinely describe infinite languages.',
        C: 'Having multiple productions for one LHS (alternation) is normal in nearly all BNF grammars.'
      },
      topicTag: 'BNF & Ambiguity (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 17,
      pageInPdf: 4,
      question:
        'A sequence of rule applications, called a derivation, begins with a special nonterminal of the grammar known as the:',
      options: {
        A: 'Lexical unit',
        B: 'Sentential form',
        C: 'Start symbol',
        D: 'Terminal symbol'
      },
      correctAnswer: 'C',
      explanation:
        'Every derivation starts from the distinguished start symbol (e.g., `<program>` or `S`) and applies rules until only terminals remain.',
      distractorNotes: {
        A: 'A lexeme/token produced by the scanner.',
        B: 'Any intermediate string of terminals/nonterminals generated during a derivation.',
        D: 'A leaf symbol that cannot be expanded further.'
      },
      topicTag: 'Derivations (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 18,
      pageInPdf: 4,
      question:
        'When arithmetic operator precedence is implied by a parse tree, which operator is evaluated first?',
      options: {
        A: 'The operator represented by the highest node in the tree.',
        B: 'The operator generated lower in the parse tree.',
        C: 'The operator that appears leftmost in the expression.',
        D: 'The operator that is generated by the start symbol.'
      },
      correctAnswer: 'B',
      explanation:
        'Parse trees evaluate bottom-up from leaves toward the root; therefore, an operator generated LOWER (deeper) in the parse tree is evaluated first (higher precedence).',
      distractorNotes: {
        A: 'Highest nodes near the root evaluate LAST (lowest precedence).',
        C: 'Left-to-right position reflects associativity at equal precedence, not precedence hierarchy.',
        D: 'The start symbol sits at the root, yielding the lowest-precedence operator.'
      },
      topicTag: 'Operator Precedence (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 19,
      pageInPdf: 4,
      question:
        'When a grammar rule has its Left-Hand Side (LHS) also appearing at the beginning of its Right-Hand Side (RHS), this construct is called and specifies:',
      options: {
        A: 'Right recursion; right associativity',
        B: 'Right recursion; left associativity',
        C: 'Left recursion; left associativity',
        D: 'Right associativity; right recursion'
      },
      correctAnswer: 'C',
      explanation:
        'When the LHS appears as the leftmost symbol of the RHS (e.g., `<expr> -> <expr> + <term>`), the rule is left recursive, nesting parse trees downward to the left to specify left associativity.',
      distractorNotes: {
        A: 'Right recursion places the LHS at the END of the RHS.',
        B: 'Contradicts both the placement and associativity direction.',
        D: 'Swaps cause/effect and describes right-end recursion.'
      },
      topicTag: 'Associativity (Ch. 3.3)',
      chapterRef: 3
    },
    {
      number: 20,
      pageInPdf: 4,
      question:
        'Denotational semantics is the most rigorous formal method for describing the meaning of programs and is solidly based on what mathematical theory?',
      options: {
        A: 'Set theory',
        B: 'Axiomatic logic',
        C: 'Predicate transformation',
        D: 'Recursive function theory'
      },
      correctAnswer: 'D',
      explanation:
        'Sebesta Section 3.5.2 explicitly states that denotational semantics (Scott & Strachey) is solidly based on recursive function theory.',
      distractorNotes: {
        A: 'Set notation is used for states, but the underlying theory is recursive function theory.',
        B: 'Foundation of axiomatic semantics.',
        C: 'Associated with Dijkstra’s weakest preconditions (axiomatic semantics).'
      },
      topicTag: 'Denotational Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 21,
      pageInPdf: 4,
      question:
        'What is the meaning of the partial correctness assertion, also known as a Hoare Triple, denoted by {P} c {Q}?',
      options: {
        A: 'If the program c starts in a state satisfying P, and if it terminates, its final state must satisfy Q.',
        B: 'For any starting state, if the program c terminates in a state satisfying Q, then the initial state must have satisfied P.',
        C: 'If the program c starts in a state satisfying P, it is guaranteed to terminate in a state satisfying Q.',
        D: 'The program c transforms any state satisfying P into a state satisfying Q, and this transformation is reversible.'
      },
      correctAnswer: 'A',
      explanation:
        'Partial correctness `{P} c {Q}` promises that IF `c` begins in a state satisfying `P` AND IF `c` terminates, then `Q` will hold in the resulting state.',
      distractorNotes: {
        B: 'Reverses implication direction; non-P states can still accidentally end in Q.',
        C: 'Describes total correctness `[P] c [Q]`, which guarantees termination.',
        D: 'Imperative assignments like `x := 0` are not reversible.'
      },
      topicTag: 'Axiomatic Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 22,
      pageInPdf: 4,
      question: "What is the primary purpose of a 'loop invariant' in axiomatic semantics?",
      options: {
        A: 'To count the number of times the loop executes.',
        B: 'To provide a condition that is true before the loop, after each iteration, and upon loop exit.',
        C: 'To describe the state of variables exclusively after the loop has finished.',
        D: 'To ensure the loop terminates.'
      },
      correctAnswer: 'B',
      explanation:
        'A loop invariant `I` acts as the inductive assertion: true before entry (`P => I`), preserved by every execution of the loop body (`{I ∧ B} S {I}`), and holding upon exit (`I ∧ ¬B => Q`).',
      distractorNotes: {
        A: 'Loop counters are program variables, not logical invariants.',
        C: 'That describes the postcondition `Q`, not the invariant.',
        D: 'A decreasing variant/bound function proves termination; an invariant alone only proves partial correctness.'
      },
      topicTag: 'Loop Invariants (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 23,
      pageInPdf: 5,
      question: 'Denotational semantics maps program constructs to which of the following?',
      options: {
        A: 'A set of logical axioms and inference rules.',
        B: 'A sequence of machine state transitions.',
        C: 'Abstract mathematical objects, such as functions.',
        D: 'A formal grammar and syntax tree.'
      },
      correctAnswer: 'C',
      explanation:
        'Denotational semantics maps each syntactic entity to a mathematical object (integers, truth values, or state-transforming functions) in a semantic domain.',
      distractorNotes: {
        A: 'Axiomatic semantics.',
        B: 'Operational semantics.',
        D: 'Syntax specification (BNF/CFG).'
      },
      topicTag: 'Denotational Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 24,
      pageInPdf: 5,
      question:
        'What is the primary difference between total correctness [P] c [Q] and partial correctness {P} c {Q}?',
      options: {
        A: 'Total correctness applies to entire programs, while partial correctness applies only to loops.',
        B: 'Total correctness also guarantees that the program c will terminate.',
        C: 'Total correctness uses denotational semantics, while partial correctness uses axiomatic semantics.',
        D: 'Total correctness requires P to be true, while partial correctness does not.'
      },
      correctAnswer: 'B',
      explanation:
        'Total correctness `[P] c [Q]` equals partial correctness `{P} c {Q}` PLUS a proof that `c` terminates for all states satisfying `P`.',
      distractorNotes: {
        A: 'Both apply to individual statements as well as entire programs.',
        C: 'Both are concepts within axiomatic semantics (Hoare logic).',
        D: 'Both begin from the assumption that initial state satisfies `P`.'
      },
      topicTag: 'Axiomatic Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 25,
      pageInPdf: 5,
      question: "What is meant by the 'weakest precondition'?",
      options: {
        A: 'The least restrictive precondition that guarantees the postcondition will hold if the program terminates.',
        B: 'The postcondition of the preceding statement in a sequence.',
        C: 'The precondition that is easiest to prove.',
        D: 'A precondition that only holds true for a single initial state.'
      },
      correctAnswer: 'A',
      explanation:
        'By definition (Section 3.5.3.2), the weakest precondition `wp(S, Q)` is the least restrictive (broadest) precondition guaranteeing `Q` holds after executing `S`.',
      distractorNotes: {
        B: 'In sequences, `P2` is a precondition of `S2` and postcondition of `S1`, not the general definition of `wp`.',
        C: 'Logical weakness means broadness of allowed states, not proof ease.',
        D: 'A single-state precondition is maximally restrictive (strongest), not weakest.'
      },
      topicTag: 'Weakest Precondition (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 26,
      pageInPdf: 5,
      question: 'Which group finds axiomatic semantics LEAST useful for their practical tasks?',
      options: {
        A: 'Standards developers.',
        B: 'Language users and compiler writers.',
        C: 'Those proving program correctness.',
        D: 'Language designers, for detecting ambiguities.'
      },
      correctAnswer: 'B',
      explanation:
        'Sebesta Section 3.5.3 explicitly notes that axiomatic semantics is primarily a tool for formal verification and reasoning about correctness, and is of little practical value to everyday language users or compiler writers.',
      distractorNotes: {
        A: 'Standards authors can use formal semantics to remove ambiguity.',
        C: 'Proving correctness is the primary use case of axiomatic semantics.',
        D: 'Designers benefit from formal clarity.'
      },
      topicTag: 'Axiomatic Semantics Evaluation',
      chapterRef: 3
    },
    {
      number: 27,
      pageInPdf: 5,
      question:
        'Why does memory aliasing (having two different names for the same memory location) complicate the simple Hoare axiom for assignment?',
      options: {
        A: 'It makes it impossible to determine the postcondition.',
        B: 'Aliasing is only a problem for operational semantics, not axiomatic semantics.',
        C: 'The simple substitution rule P[x ← e] does not account for changes to other variables that might refer to the same location as x.',
        D: 'It forces the precondition to always be False.'
      },
      correctAnswer: 'C',
      explanation:
        'Syntactic substitution `Q[x <- e]` only replaces occurrences of the name `x`. If alias `y` points to the same memory cell, updating `x` silently modifies `y` without `Q[x <- e]` accounting for `y`.',
      distractorNotes: {
        A: 'Postcondition is given by specification; soundness of backward substitution breaks.',
        B: 'Operational semantics handles memory locations (`Loc`) directly; aliasing hurts syntactic substitution in axiomatic semantics.',
        D: 'Precondition is not forced to False.'
      },
      topicTag: 'Axiomatic Semantics Limitations',
      chapterRef: 3
    },
    {
      number: 28,
      pageInPdf: 5,
      question: 'Semantics are defined as the meaning of what three components?',
      options: {
        A: 'Variables, types, and functions',
        B: 'Grammar, lexicon, and structure',
        C: 'Compilation, interpretation, and execution',
        D: 'Expressions, statements, and program units'
      },
      correctAnswer: 'D',
      explanation:
        'Sebesta Section 3.1 defines syntax as the form and semantics as the meaning of a language’s expressions, statements, and program units.',
      distractorNotes: {
        A: 'Specific language constructs rather than Sebesta’s three-level definition.',
        B: 'Components of syntax/lexical analysis.',
        C: 'Implementation methods from Chapter 1.7.'
      },
      topicTag: 'Syntax & Semantics (Ch. 3.1)',
      chapterRef: 3
    },
    {
      number: 29,
      pageInPdf: 6,
      question: "Which two elements, when defined together, provide a language's complete definition?",
      options: {
        A: 'Syntax and semantics',
        B: 'Pragmatics and Style',
        C: 'Operational and Denotational',
        D: 'Declarative and Imperative'
      },
      correctAnswer: 'A',
      explanation:
        'Syntax (form) and semantics (meaning) together provide the complete formal definition of a programming language (Section 3.1).',
      distractorNotes: {
        B: 'Usage conventions, not formal language definition.',
        C: 'Two varieties of dynamic semantics; neither covers syntax.',
        D: 'Programming paradigms.'
      },
      topicTag: 'Syntax & Semantics (Ch. 3.1)',
      chapterRef: 3
    },
    {
      number: 30,
      pageInPdf: 6,
      question: 'In Operational Semantics, what defines the meaning of a statement?',
      options: {
        A: 'The mathematical denotation of the phrase',
        B: 'The logical axioms that apply to the phrase',
        C: 'The abstract conceptual meaning',
        D: 'The change in the state of the machine (memory, registers, etc.)'
      },
      correctAnswer: 'D',
      explanation:
        'Operational semantics defines statement meaning by describing the changes it produces in the state of an abstract/actual machine (memory, registers, stack) (Section 3.5.1).',
      distractorNotes: {
        A: 'Denotational semantics.',
        B: 'Axiomatic semantics.',
        C: 'Vague informal concept, not operational semantics.'
      },
      topicTag: 'Operational Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 31,
      pageInPdf: 6,
      question: 'To formally use Operational Semantics for a high-level language, what is necessary?',
      options: {
        A: 'A hardware pure interpreter',
        B: 'A mathematical state mapping function',
        C: 'A virtual machine',
        D: 'An assertion language'
      },
      correctAnswer: 'C',
      explanation:
        'Sebesta Section 3.5.1 states that formal operational semantics constructs a virtual (idealized) machine plus an intermediate translation language so definitions remain machine-independent.',
      distractorNotes: {
        A: 'Hardware pure interpreters are specific physical CPUs.',
        B: 'Used in denotational semantics.',
        D: 'Used in axiomatic semantics.'
      },
      topicTag: 'Operational Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 32,
      pageInPdf: 6,
      question:
        'A potential problem with using a software pure interpreter for Operational Semantics is that the resulting semantic definition would be highly:',
      options: {
        A: 'Language-independent',
        B: 'Machine-dependent',
        C: 'Compositional',
        D: 'Mathematically rigorous'
      },
      correctAnswer: 'B',
      explanation:
        'Because a real software interpreter executes on a concrete host machine and depends on hardware/OS details, the resulting semantics becomes machine-dependent (Section 3.5.1).',
      distractorNotes: {
        A: 'Opposite of the problem.',
        C: 'Property of denotational semantics.',
        D: 'Property of denotational semantics, not raw interpreters.'
      },
      topicTag: 'Operational Semantics Evaluation',
      chapterRef: 3
    },
    {
      number: 33,
      pageInPdf: 6,
      question: 'What is a primary criticism regarding the usefulness of Denotational Semantics?',
      options: {
        A: 'It cannot be used to prove program correctness',
        B: 'It is only useful if used informally',
        C: 'It relies too heavily on machine state changes',
        D: 'Because of its complexity, it is of little use to language users'
      },
      correctAnswer: 'D',
      explanation:
        'Sebesta Section 3.5.2.3 notes that while denotational semantics provides a precise, rigorous specification for language designers/implementors, its mathematical complexity makes it of little practical use to typical language users.',
      distractorNotes: {
        A: 'It CAN be used to prove properties and even validate axiomatic rules.',
        B: 'It is a strictly formal method.',
        C: 'Machine state transitions characterize operational semantics, not denotational.'
      },
      topicTag: 'Denotational Semantics Evaluation',
      chapterRef: 3
    },
    {
      number: 34,
      pageInPdf: 6,
      question: 'Axiomatic Semantics is based on what foundation?',
      options: {
        A: 'Formal logic (predicate calculus)',
        B: 'Domain theory',
        C: 'Structural induction',
        D: 'Recursive function theory'
      },
      correctAnswer: 'A',
      explanation:
        'Sebesta Section 3.5.3 states that axiomatic semantics is based on formal mathematical logic (predicate calculus).',
      distractorNotes: {
        B: 'Foundation of denotational semantics.',
        C: 'Proof technique used across grammars/trees, not the base formalism of Hoare logic.',
        D: 'Foundation of denotational semantics.'
      },
      topicTag: 'Axiomatic Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 35,
      pageInPdf: 6,
      question:
        'In Axiomatic Semantics, the logical expressions defined for describing the meaning of phrases are called what?',
      options: {
        A: 'Denotations',
        B: 'Hoare Triples',
        C: 'Assertions',
        D: 'State maps'
      },
      correctAnswer: 'C',
      explanation:
        'In axiomatic semantics (Section 3.5.3.1), constraints on variables before and after statements are logical expressions called assertions (preconditions and postconditions).',
      distractorNotes: {
        A: 'Used in denotational semantics.',
        B: 'A triple `{P} S {Q}` combines two assertions around a command, whereas the logical expressions themselves are assertions.',
        D: 'Used in operational/denotational semantics.'
      },
      topicTag: 'Axiomatic Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 36,
      pageInPdf: 7,
      question: 'What type of assertion is formally written as {A} c {B}?',
      options: {
        A: 'Total correctness assertion',
        B: 'Partial correctness assertion',
        C: 'Liveness property assertion',
        D: 'Termination assertion'
      },
      correctAnswer: 'B',
      explanation:
        'Curly braces `{A} c {B}` denote a partial correctness assertion (Hoare triple), as opposed to square brackets `[A] c [B]` for total correctness.',
      distractorNotes: {
        A: 'Written with square brackets `[A] c [B]`.',
        C: 'Temporal logic term, not Hoare notation.',
        D: 'Partial correctness explicitly does not assert termination.'
      },
      topicTag: 'Axiomatic Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 37,
      pageInPdf: 7,
      question: 'What is the least restrictive precondition that will guarantee the postcondition?',
      options: {
        A: 'Loop Invariant (I)',
        B: 'Program Specification (P)',
        C: 'Postcondition (Q)',
        D: 'Weakest precondition (WP)'
      },
      correctAnswer: 'D',
      explanation:
        'The weakest precondition (WP) is by definition the least restrictive precondition guaranteeing the postcondition after statement execution.',
      distractorNotes: {
        A: 'Used inside loops as the inductive hypothesis.',
        B: 'Any valid precondition P (could be overly strong, e.g. `False`).',
        C: 'Condition holding AFTER execution.'
      },
      topicTag: 'Weakest Precondition (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 38,
      pageInPdf: 7,
      question:
        'The Hoare Axiom for assignment statements, V := E, uses substitution notation P[V ← E] to define the precondition P. What does the statement P[V ← E] mean?',
      options: {
        A: 'Substitution of V for E in P',
        B: 'Substitution of E for V in P',
        C: 'Conjunction of P and E',
        D: 'Weakening P by E'
      },
      correctAnswer: 'B',
      explanation:
        '`P[V ← E]` replaces every occurrence of the assigned variable `V` inside the postcondition formula with the right-hand expression `E` (substituting `E` FOR `V`).',
      distractorNotes: {
        A: 'Backward direction (`V` is replaced by `E`, not `E` replaced by `V`).',
        C: 'Logical `∧`, not substitution.',
        D: 'Rule of consequence weakens/strengthens assertions.'
      },
      topicTag: 'Assignment Axiom (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 39,
      pageInPdf: 7,
      question: 'The derivation rule for the skip command in Hoare logic is:',
      options: {
        A: '{P} skip {P /\\ ¬P}',
        B: '{True} skip {True}',
        C: '{A} skip {A}',
        D: '{A[x ← e]} skip {A}'
      },
      correctAnswer: 'C',
      explanation:
        'Since `skip` performs no state changes whatsoever, any assertion `{A}` holding before `skip` remains identically `{A}` afterward.',
      distractorNotes: {
        A: '`P ∧ ¬P` is `False` (contradiction).',
        B: 'Only a single special instance of `{A} skip {A}`.',
        D: 'Applies assignment substitution despite `skip` modifying nothing.'
      },
      topicTag: 'Hoare Inference Rules (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 40,
      pageInPdf: 7,
      question:
        'Axiomatic Semantics typically faces difficulties when dealing with programming languages that allow what feature in expressions?',
      options: {
        A: 'Variable declarations',
        B: 'Integer arithmetic',
        C: 'Sequential commands',
        D: 'Side-effects'
      },
      correctAnswer: 'D',
      explanation:
        'Sebesta Section 3.5.3.2 emphasizes that the simple assignment axiom `Q[x <- E]` assumes expressions do not produce side effects (e.g. modifying variables inside function calls or `x++`).',
      distractorNotes: {
        A: 'Handled cleanly by static semantics / scope.',
        B: 'Integer arithmetic works seamlessly in Hoare substitution.',
        C: 'Handled cleanly by the Sequence Rule.'
      },
      topicTag: 'Axiomatic Semantics Limitations',
      chapterRef: 3
    },
    {
      number: 41,
      pageInPdf: 7,
      question:
        'What essential component is required when applying the standard Hoare derivation rule for a logical pretest loop (a while-do construct)?',
      options: {
        A: 'Proof of termination',
        B: 'A loop invariant',
        C: 'A weakest precondition',
        D: 'An intermediate state'
      },
      correctAnswer: 'B',
      explanation:
        'The standard partial correctness rule `{I ∧ B} S {I} ⊢ {I} while B do S {I ∧ ¬B}` requires supplying a loop invariant `I`.',
      distractorNotes: {
        A: 'Required only when upgrading from partial to total correctness.',
        C: 'Obtained from applying rules; the loop rule itself specifically requires an invariant.',
        D: 'Used in operational/sequence transitions, not the pretest loop rule.'
      },
      topicTag: 'Loop Invariants (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 42,
      pageInPdf: 7,
      question:
        'What is universally cited as the most challenging aspect of using Hoare rules for program verification?',
      options: {
        A: 'Proving the rule of consequence implications',
        B: 'Deriving the assignment axiom',
        C: 'Inventing (or guessing) the loop invariants',
        D: 'Defining the semantics of simple arithmetic expressions'
      },
      correctAnswer: 'C',
      explanation:
        'Sebesta Section 3.5.3.2 highlights that discovering/inventing an inductive loop invariant satisfying `P => I`, `{I ∧ B} S {I}`, and `(I ∧ ¬B) => Q` is by far the hardest part of program verification.',
      distractorNotes: {
        A: 'Usually mechanical algebra once `I` is chosen.',
        B: 'Assignment substitution is mechanical.',
        D: 'Straightforward substitution.'
      },
      topicTag: 'Loop Invariants (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 43,
      pageInPdf: 8,
      question: 'In the loop rule {I} while B do c {I /\\ ¬B}, what does I represent?',
      options: {
        A: 'The loop invariant (the inductive hypothesis)',
        B: 'The postcondition of the entire loop',
        C: 'The weakest precondition',
        D: 'The Boolean condition B'
      },
      correctAnswer: 'A',
      explanation:
        '`I` denotes the loop invariant—the inductive assertion true on entry and maintained across iterations.',
      distractorNotes: {
        B: 'Loop postcondition is `Q` (implied by `I ∧ ¬B`).',
        C: 'General concept, whereas `I` specifically labels the loop invariant.',
        D: '`B` is the guard condition.'
      },
      topicTag: 'Loop Invariants (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 44,
      pageInPdf: 8,
      question:
        'Which condition must the loop invariant (I) and the loop exit condition (¬B) satisfy to guarantee the postcondition (Q)?',
      options: {
        A: 'P => I',
        B: '{I /\\ B} S {I}',
        C: '(I /\\ (¬B)) => Q',
        D: '¬B => Q'
      },
      correctAnswer: 'C',
      explanation:
        'Condition 3 of loop verification (Section 3.5.3.2) requires `(I ∧ ¬B) => Q`: when the loop terminates (`¬B`), the still-valid invariant `I` must imply postcondition `Q`.',
      distractorNotes: {
        A: 'Initialization condition before loop entry.',
        B: 'Inductive preservation across the loop body.',
        D: 'Omits `I`; `¬B` alone rarely proves `Q`.'
      },
      topicTag: 'Loop Invariants (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 45,
      pageInPdf: 8,
      question: 'What was the original primary purpose of Axiomatic Semantics?',
      options: {
        A: 'Formal program verification',
        B: 'Compiler generation',
        C: 'Language design aid',
        D: 'Defining mathematical objects for language entities'
      },
      correctAnswer: 'A',
      explanation:
        'Floyd (1967) and Hoare (1969) created axiomatic semantics explicitly for formal verification (proving programs meet specifications) (Section 3.5.3).',
      distractorNotes: {
        B: 'Syntax analyzers / yacc handle parser generation, not Hoare logic.',
        C: 'Secondary benefit.',
        D: 'Purpose of denotational semantics.'
      },
      topicTag: 'Axiomatic Semantics (Ch. 3.5)',
      chapterRef: 3
    },
    {
      number: 46,
      pageInPdf: 8,
      question:
        "What was the name of Konrad Zuse's language, developed in 1945, which was never implemented and whose description was not published until 1972?",
      options: {
        A: 'Short Code',
        B: 'Autocode',
        C: 'Plankalkul',
        D: 'FLOW-MATIC'
      },
      correctAnswer: 'C',
      explanation:
        'Konrad Zuse designed Plankalkül ("program calculus") in 1945 for his Z4 computer; it remained unpublished until 1972 (Section 2.1).',
      distractorNotes: {
        A: 'John Mauchly’s 1949 interpretive system.',
        B: 'Alick Glennie’s 1952 Manchester Mark I compiler.',
        D: 'Grace Hopper’s 1950s business language preceding COBOL.'
      },
      topicTag: 'Language History (Ch. 2.1)',
      chapterRef: 2
    },
    {
      number: 47,
      pageInPdf: 8,
      question:
        'Developed in 1949 by John Mauchly for the BINAC computer, this early interpretive system was called:',
      options: {
        A: 'Speedcoding',
        B: 'IPL-I',
        C: 'Autocode',
        D: 'Short Code'
      },
      correctAnswer: 'D',
      explanation:
        'John Mauchly’s Short Code (1949) ran interpretively on BINAC and later UNIVAC I at ~50x slowdown (Section 2.2.1).',
      distractorNotes: {
        A: 'John Backus’s 1954 interpreter for the IBM 701.',
        B: 'Newell, Simon & Shaw’s 1956 AI list-processing language.',
        C: 'Alick Glennie’s 1952 system.'
      },
      topicTag: 'Language History (Ch. 2.2)',
      chapterRef: 2
    },
    {
      number: 48,
      pageInPdf: 8,
      question:
        'What was the first functional language, designed in 1959, whose applications grew out of the initial need for list processing in artificial intelligence?',
      options: {
        A: 'Lisp',
        B: 'Prolog',
        C: 'Scheme',
        D: 'ML'
      },
      correctAnswer: 'A',
      explanation:
        'John McCarthy designed LISP at MIT (1958–1959) for symbolic AI list processing—establishing functional programming (Section 2.4).',
      distractorNotes: {
        B: 'Logic programming language (1972).',
        C: '1970s MIT dialect of LISP.',
        D: '1970s typed functional language.'
      },
      topicTag: 'Functional Language History (Ch. 2.4)',
      chapterRef: 2
    },
    {
      number: 49,
      pageInPdf: 8,
      question:
        'What was the first widely used programming language that was typically accessed through terminals connected to a remote computer (timesharing)?',
      options: {
        A: 'Fortran',
        B: 'PL/I',
        C: 'Basic',
        D: 'Lisp'
      },
      correctAnswer: 'C',
      explanation:
        'BASIC (Kemeny & Kurtz, Dartmouth 1963–1964) was built specifically for remote interactive terminal access over timesharing systems (Section 2.7).',
      distractorNotes: {
        A: 'Originated as batch punched-card jobs on IBM 704.',
        B: 'IBM System/360 unified scientific/business language.',
        D: 'AI symbolic language at MIT.'
      },
      topicTag: 'Language History (Ch. 2.7)',
      chapterRef: 2
    },
    {
      number: 50,
      pageInPdf: 9,
      question:
        'Which programming language evaluation criterion became significantly more important after the 1970s when maintenance was recognized as a major part of the software life cycle?',
      options: {
        A: 'Writability',
        B: 'Readability',
        C: 'Cost',
        D: 'Orthogonality'
      },
      correctAnswer: 'B',
      explanation:
        'Sebesta Section 1.3.1 notes that once maintenance became 2–4x initial development cost in the 1970s, Readability surged to top importance because maintainers must read existing code before modifying it.',
      distractorNotes: {
        A: 'Writability dominated earlier eras when programs were small and written quickly.',
        C: 'Cost rose overall, but the specific language design criterion prioritized for maintainability was Readability.',
        D: 'One sub-characteristic contributing to readability/writability, not the overarching 1970s shift.'
      },
      topicTag: 'Evaluation Criteria (Ch. 1.3)',
      chapterRef: 1
    }
  ]
};
