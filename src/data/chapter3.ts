import type { TextbookChapter } from '../types';

export const CHAPTER_3: TextbookChapter = {
  number: 3,
  title: 'Describing Syntax and Semantics',
  subtitle: 'BNF, EBNF, Ambiguity, Precedence, Attribute Grammars, Operational, Denotational & Axiomatic Semantics',
  bookPageStart: 113,
  bookPageEnd: 166,
  pdfPageStart: 134,
  pdfPageEnd: 187,
  overview:
    'Chapter 3 establishes the mathematical machinery used to specify a programming language completely: Context-Free Grammars (BNF/EBNF) for syntax, Attribute Grammars for static semantics (such as type checking and declare-before-use), and the three formal frameworks for dynamic runtime semantics—Operational, Denotational, and Axiomatic Semantics (Hoare Logic).',
  sections: [
    {
      id: 'ch3-1-2',
      chapter: 3,
      number: '3.1–3.2',
      title: 'Syntax, Semantics, Lexemes, Tokens, Recognizers & Generators',
      bookPage: 114,
      pdfPage: 135,
      summary:
        'Syntax defines the form of expressions, statements, and program units; semantics defines their meaning. Languages are specified using lexemes/tokens and studied via Generators and Recognizers.',
      blocks: [
        {
          id: 'ch3-1-2-intuition',
          heading: 'Intuition: Why Form and Meaning Must Be Separated—Yet Coupled',
          kind: 'intuition',
          paragraphs: [
            'Who reads a formal programming language definition? Three distinct audiences: language evaluators deciding whether to adopt a language, compiler/interpreter implementors who need exact ambiguity-free specifications, and programmers learning valid idioms. Together, Syntax (form) and Semantics (meaning) provide a language’s complete definition. Ideally, a statement’s syntactic structure should immediately suggest its runtime meaning—for example, `while (boolean_expr) statement` clearly binds the condition to repeated execution of the statement.'
          ]
        },
        {
          id: 'ch3-1-2-mechanics',
          heading: 'Lexemes vs. Tokens, Recognizers vs. Generators',
          kind: 'mechanics',
          paragraphs: [
            'A language is a set of strings (sentences/statements) built over an alphabet Σ of characters. The lowest-level syntactic units—numeric literals, identifiers, operators, punctuation—are called Lexemes. A Token is a category of lexemes (for example, `ident` is a token representing specific lexemes like `index` and `count`). Note that a single-instance punctuation mark or keyword (like `*` or `;`) has a token category containing just one lexeme.',
            'Formal Syntax Separation: Lexical rules (usually regular expressions) describe lexemes/tokens separately from Context-Free Grammars because recognizing tokens does not require nested recursion, making scanners tiny and fast, and keeping whitespace/comment stripping out of the main parser grammar.',
            'Language Recognizers vs. Language Generators: Given an alphabet Σ, there are infinitely many possible character strings, only some of which belong to language L. A Recognizer R is a filtering device that reads any input string and outputs whether the string IS or IS NOT in L—in a compiler, the Syntax Analyzer (Parser) acts as the recognizer. A Generator is a rule system that produces valid sentences of L starting from a special start symbol; humans and parser-generators (like yacc) use generators to construct recognizers automatically.'
          ],
          codeBlock: {
            caption: 'Sebesta Section 3.2 Lexeme & Token Breakdown: `index = 2 * count + 17;`',
            code: `Lexemes      -> Tokens
--------------------------------
index        -> identifier
=            -> equal_sign
2            -> int_literal
*            -> mult_op
count        -> identifier
+            -> plus_op
17           -> int_literal
;            -> semicolon`
          },
          definitions: [
            {
              term: 'Syntax',
              meaning: 'The form or structural arrangement of a language’s expressions, statements, and program units.'
            },
            {
              term: 'Semantics',
              meaning: 'The meaning of those expressions, statements, and program units.'
            },
            {
              term: 'Lexeme vs. Token',
              meaning: 'A lexeme is a specific lowest-level string instance (e.g., `count`, `17`), whereas a token is its abstract category (e.g., `identifier`, `int_literal`).'
            },
            {
              term: 'Recognizers vs. Generators',
              meaning: 'A recognizer tests whether a given input string belongs to a language (e.g., a compiler parser); a generator produces legal sentences of a language.'
            }
          ]
        },
        {
          id: 'ch3-1-2-trap',
          heading: 'Exam Trap: Recognizer vs. Generator & Lexeme vs. Token',
          kind: 'exam-trap',
          paragraphs: [
            'Exam 2 Q5 & Q6 test both directions: Q5 asks for the lowest-level syntactic units such as numeric literals and operators -> Lexemes; Q6 asks for the category of lexemes such as "identifier" -> Token.',
            'Exam 2 Q7 & Q8 & Exam 3 Q15 test Recognizer vs. Generator: a generator produces sentences of a language, whereas a recognizer (the compiler’s syntax analysis part / parser) indicates whether an input string was or was not in the language.'
          ]
        }
      ],
      diagramId: 'chomsky-hierarchy',
      diagramCaption: 'Chomsky Hierarchy (Regular lexemes inside Context-Free BNF) paired with Language Generators vs. Recognizers.',
      walkthroughs: [],
      relatedComparisonIds: ['recognizer-vs-generator', 'lexeme-vs-token']
    },
    {
      id: 'ch3-3',
      chapter: 3,
      number: '3.3',
      title: 'Formal Methods of Describing Syntax: BNF, EBNF, Ambiguity & Precedence',
      bookPage: 117,
      pdfPage: 138,
      summary:
        'Context-free grammars (CFG = (V, Σ, S, P)), BNF derivations and parse trees, eliminating ambiguity, encoding precedence & associativity, dangling-else resolution, and EBNF shortcuts.',
      blocks: [
        {
          id: 'ch3-3-intuition',
          heading: 'Intuition: Why BNF Needs Recursion, Layered Nonterminals & Unambiguous Trees',
          kind: 'intuition',
          paragraphs: [
            'Noam Chomsky classified generative grammars into four nested tiers (Type 0 Unrestricted, Type 1 Context-Sensitive, Type 2 Context-Free, Type 3 Regular). Only Regular grammars (describing tokens) and Context-Free Grammars (describing nested constructs like expressions, blocks, and loops) matter for programming language syntax. Around the same time, John Backus (1959) and Peter Naur (1960) created Backus-Naur Form (BNF) to define ALGOL 60—independently inventing notation mathematically equivalent to Chomsky’s Context-Free Grammars.',
            'Why does parse tree shape matter so much? Because compilers hang semantic evaluation directly on the parse tree! If a single sentence can be parsed into TWO distinct parse trees (an ambiguous grammar), the compiler cannot uniquely determine what the program means—for instance, whether `A + B * C` means `(A + B) * C` or `A + (B * C)`.'
          ]
        },
        {
          id: 'ch3-3-mechanics',
          heading: 'BNF Mechanics, Derivations, Precedence, Associativity & EBNF',
          kind: 'mechanics',
          paragraphs: [
            'Formal CFG 4-Tuple & BNF Terminology: A Context-Free Grammar is formally defined as a 4-tuple (V, Σ, S, P), where V is the set of nonterminals (abstractions like `<expr>`), Σ is the set of terminals (tokens/lexemes), S ∈ V is the start symbol, and P is the set of productions/rules. Each BNF rule has a Left-Hand Side (LHS, a single nonterminal), `->` or `::=`, and a Right-Hand Side (RHS, sequences of terminals, nonterminals, and `|` alternation).',
            'Variable-Length Lists via Recursion: Standard BNF has NO ellipsis `...` or loop operators; variable-length lists are described using recursion, e.g. `<ident_list> -> identifier | identifier , <ident_list>`.',
            'Derivations & Sentential Forms: Starting from the start symbol S, repeatedly replacing one nonterminal with one of its RHS choices yields intermediate strings called sentential forms until only terminals remain (a sentence). A Leftmost derivation always expands the leftmost nonterminal at every step; a Rightmost derivation expands the rightmost nonterminal. Both produce the exact same unique parse tree when the grammar is unambiguous!',
            'Ambiguity & Consistency/Completeness: A grammar is ambiguous iff it generates at least one sentential form having two or more distinct parse trees (note: detecting ambiguity in arbitrary CFGs is mathematically undecidable in general). Two criteria validate a grammar against an informal specification: Consistency (every string generated by the grammar fits the specification) and Completeness (every valid string in the specification can be generated by the grammar).',
            'Enforcing Operator Precedence: Use separate nonterminals at different depths. Putting `+` in `<expr>` and `*` in `<term>` forces `*` to appear LOWER in the parse tree than `+`. Since evaluation proceeds bottom-up, operators lower in the parse tree evaluate FIRST (higher precedence)!',
            'Enforcing Operator Associativity: Left recursion (`<expr> -> <expr> + <term>`) forces the parse tree to grow downward to the LEFT, specifying Left Associativity (`(A + B) + C`). Right recursion (`<factor> -> <exp> ** <factor>`) grows downward to the RIGHT, specifying Right Associativity (`A ** (B ** C)`). Note IEEE floating-point addition is NOT mathematically associative: adding $10^7$ to ten `1.0`s left-to-right rounds away each `1.0`, whereas adding the ten `1.0`s first (right-to-left) preserves `10` so the final sum becomes $10^7 + 10$!',
            'Resolving the Dangling-Else Ambiguity: In `<if_stmt> -> if <logic_expr> then <stmt> | if <logic_expr> then <stmt> else <stmt>`, `if c1 then if c2 then s1 else s2` produces two parse trees. Unambiguous solution: split `<stmt>` into `<matched>` (every `if` has an `else`, plus non-if statements) and `<unmatched>` (at least one `if` lacks an `else`), forbidding an `<unmatched>` inside the `then` branch before `else` so every `else` pairs strictly with the nearest unmatched `if`.',
            'Extended BNF (EBNF): Adds three pure syntactic conveniences without increasing expressive power over BNF: `[...]` for optional parts (0 or 1 occurrence), `{...}` for repetition (0 or more occurrences, eliminating most recursion), and `(... | ...)` for inline alternation. Crucial caveat: converting `<expr> -> <expr> + <term>` into `<expr> -> <term> {+ <term>}` LOSES the implicit left-associativity cue in the grammar tree itself (ISO/IEC 14977:1996 also uses `=`, `;`, and quoted literals). Recent textbook/specification variants of BNF/EBNF also replace `->` with a colon `:` (placing RHS on the next line), list alternatives on separate lines instead of `|`, write subscript `opt` instead of `[...]` (e.g., `FormalParameterList_opt`), and write `one of` before a set of tokens (e.g., `AssignmentOperator -> one of = *= /= %=`).'
          ],
          formulas: [
            {
              label: 'Context-Free Grammar Formal 4-Tuple',
              expression: 'G = (V, Σ, S, P)',
              variables: [
                { symbol: 'V', meaning: 'Finite set of nonterminal symbols (syntactic variables/abstractions)' },
                { symbol: 'Σ', meaning: 'Finite set of terminal symbols (lexemes/tokens), disjoint from V' },
                { symbol: 'S', meaning: 'Distinguished start symbol (S ∈ V) from which derivations begin' },
                { symbol: 'P', meaning: 'Finite set of production rules of the form A -> α' }
              ]
            },
            {
              label: 'Unambiguous Arithmetic Precedence & Associativity Grammar (Sebesta Ex. 3.4)',
              expression: `<expr>   -> <expr> + <term> | <expr> - <term> | <term>
<term>   -> <term> * <factor> | <term> / <factor> | <factor>
<factor> -> ( <expr> ) | id`,
              variables: [
                { symbol: '<expr>', meaning: 'Lowest precedence (+, -), left-recursive -> left-associative' },
                { symbol: '<term>', meaning: 'Higher precedence (*, /), generated lower in tree than + and -' },
                { symbol: '<factor>', meaning: 'Highest precedence (parentheses override precedence, identifiers at leaves)' }
              ]
            }
          ],
          definitions: [
            {
              term: 'Metalanguage',
              meaning: 'A language used to formally describe another language (BNF and EBNF are metalanguages).'
            },
            {
              term: 'Ambiguous Grammar',
              meaning: 'A grammar that generates at least one sentence with two or more distinct parse trees.'
            },
            {
              term: 'Consistency vs. Completeness',
              meaning: 'Consistency: everything generated by the grammar is legal. Completeness: everything legal is generated by the grammar.'
            }
          ]
        },
        {
          id: 'ch3-3-trap',
          heading: 'Exam Trap: EBNF Pitfalls & Palindrome/Counted Grammars',
          kind: 'exam-trap',
          paragraphs: [
            '1. EBNF Repetition Trap (Exam 2 Q56): Why is `<eq> ::= {a}{b}` NOT equivalent to `<eq> ::= ε | a <eq> b`? Because `{a}{b}` allows ANY independent count of a’s followed by b’s ($a^m b^n$), failing to enforce equal counts ($a^n b^n$)!',
            '2. EBNF Expressive Power (Exam 2 Q55): EBNF has the EXACT SAME expressive power as BNF—it cannot recognize non-context-free languages like declare-before-use; it only improves readability and writability.',
            '3. Palindromes & Non-Palindromes (Exam 3 Q5 & Q7): To force a binary string to be a NON-palindrome, it must eventually mismatch at mirrored ends (`0<A>1` or `1<A>0`), wrapped symmetrically (`0<N>0 | 1<N>1`). Watch out for palindrome rules omitting `e` (empty string): `<P> ::= a | b | a<P>a | b<P>b` CANNOT generate `"aa"` or `"bb"` because every base case has odd length 1!'
          ]
        }
      ],
      diagramId: 'precedence-parse-tree',
      diagramCaption: 'Figures 3.2 & 3.3: Ambiguous parse trees vs. unambiguous layered precedence tree for `A + B * C` (`*` forced lower in the tree).',
      secondaryDiagramId: 'dangling-else-trees',
      secondaryDiagramCaption: 'Ambiguity Fix: Splitting statements into <matched> and <unmatched> forces each `else` to pair with the nearest unmatched `if`.',
      simulationId: 'derivation-parse-sim',
      walkthroughs: [
        {
          id: 'wt-ch3-bnf-ebnf',
          sectionId: 'ch3-3',
          title: 'Designing & Verifying Balanced BNF Grammars (a^n b^n & Binary Even Zeros)',
          prompt: 'Write an unambiguous BNF grammar for all binary strings over {0, 1} containing an EVEN number of 0s (including zero 0s).',
          initialSetup: 'Model parity states as nonterminals: `<S>` = even number of 0s seen so far (accepting/terminable via `e`), `<A>` = odd number of 0s seen so far.',
          steps: [
            {
              title: 'Step 1: Transitions from Even State `<S>`',
              whatHappens: 'If we see `1`, the count of `0`s stays even (stay in `<S>`: `1<S>`). If we see `0`, parity flips to odd—wait, or read two `0`s separated by any `1`s: `0<A>0<S>`, or terminate with empty string `e`.',
              whyItWorks: 'Both `1<S>` and `0<A>0<S>` preserve an even total count of `0`s whenever `<A>` generates zero `0`s (`1*`). Wait—check Exam 2 Q30 carefully! In `<S> ::= 1<S> | 0<A>0<S> | e` with `<A> ::= 1<A> | e`, any pair of `0`s has arbitrary `1`s between them (`<A>` = `1*`) followed by `<S>`!'
            },
            {
              title: 'Step 2: Check Consistency & Completeness',
              whatHappens: 'Test `e` (zero 0s -> even), `111` (zero 0s -> even), `00` (`0<A>0<S>` -> `0 e 0 e`), `10101` (`1` `<S>` -> `1 0 <A> 0 <S>` -> `10101`). Can any string with 1 or 3 zeros be derived?',
              whyItWorks: 'Every production of `<S>` adds either 0 zeros (`1<S>`, `e`) or 2 zeros (`0<A>0<S>` since `<A>` generates only `1`s). Thus the number of 0s is strictly even (consistent) and every string with $2k$ zeros decomposes into $k$ pairs (complete).'
            }
          ],
          finalAnswer: '`<S> ::= 1<S> | 0<A>0<S> | e` and `<A> ::= 1<A> | e`'
        }
      ],
      relatedComparisonIds: ['recognizer-vs-generator', 'bnf-vs-ebnf', 'leftmost-vs-rightmost']
    },
    {
      id: 'ch3-4',
      chapter: 3,
      number: '3.4',
      title: 'Attribute Grammars (Static Semantics)',
      bookPage: 132,
      pdfPage: 153,
      summary:
        'Donald Knuth’s Attribute Grammars extend CFGs with synthesized, inherited, and intrinsic attributes plus predicate functions to enforce static semantics like type compatibility and declare-before-use.',
      blocks: [
        {
          id: 'ch3-4-intuition',
          heading: 'Intuition: Why Context-Free Grammars Alone Cannot Enforce Type Rules',
          kind: 'intuition',
          paragraphs: [
            'Consider three everyday language rules: (1) every variable must be declared before it is referenced; (2) in Ada, the procedure name after `end` must match the procedure header name (`procedure Foo ... end Foo;`); (3) in `A = A + B`, floating-point vs. integer addition depends on the declared types of `A` and `B`. Rules (1) and (2) are provably non-context-free—no BNF grammar can express them at all! Rule (3) is technically expressible in BNF only by exploding rules into `<int_var> + <int_var>`, `<float_var> + <float_var>`, etc., making grammars unreadable.',
            'To solve Static Semantics cleanly without abandoning CFGs, Donald Knuth (1968) introduced Attribute Grammars: attach attributes (data values) to grammar nodes, functions to compute attributes across parse tree edges, and boolean predicates that reject invalid programs.'
          ]
        },
        {
          id: 'ch3-4-mechanics',
          heading: 'Synthesized, Inherited & Intrinsic Attributes + Evaluation Rules',
          kind: 'mechanics',
          paragraphs: [
            'For every grammar symbol X, its set of attributes A(X) is partitioned into two disjoint subsets: Synthesized Attributes S(X) (computed bottom-up strictly from attributes of X’s children in a parse tree) and Inherited Attributes I(X) (computed top-down or laterally from X’s parent and/or siblings).',
            'Intrinsic Attributes: Special synthesized attributes of leaf nodes whose values come from outside the parse tree—specifically, from the compiler’s Symbol Table (such as a variable’s declared type looked up from declarations).',
            'Semantic Functions & Predicate Functions: Each rule X_0 -> X_1 X_2 ... X_n carries attribute computation rules (defining S(X_0) from children, and defining I(X_j) often restricted to parent X_0 and left siblings X_1...X_{j-1} to prevent circular dependencies) and boolean Predicate Functions (e.g., `<expr>.actual_type == <expr>.expected_type`). A parse tree is valid (properly decorated) iff every predicate evaluates to true.',
            'Sebesta Example 3.6 (Assignment Type Checking): Variables may be `int_type` or `real_type`; adding two `int_type`s yields `int_type`; adding `int_type` + `real_type` (or two `real_type`s) yields `real_type`; widening (`int_type` expr assigned to `real_type` LHS) is legal, whereas narrowing (`real_type` expr assigned to `int_type` LHS) violates the predicate `<expr>.actual_type == <expr>.expected_type` (or widening rule).'
          ],
          codeBlock: {
            caption: 'Sebesta Ex. 3.6 Syntax & Semantic Rules for `A = A + B`',
            code: `1. <assign> -> <var> = <expr>
   <expr>.expected_type <- <var>.actual_type

2. <expr> -> <var>[2] + <var>[3]
   <expr>.actual_type <- if (<var>[2].actual_type == int) and (<var>[3].actual_type == int)
                         then int else real
   Predicate: <expr>.actual_type == <expr>.expected_type

3. <expr> -> <var>
   <expr>.actual_type <- <var>.actual_type
   Predicate: <expr>.actual_type == <expr>.expected_type

4. <var> -> A | B | C
   <var>.actual_type <- look-up(<var>.string)   // Intrinsic attribute from Symbol Table`
          },
          definitions: [
            {
              term: 'Static Semantics',
              meaning: 'Compile-time semantic rules (type compatibility, declaration before use) that cannot be expressed concisely—or at all—in a CFG.'
            },
            {
              term: 'Synthesized Attribute S(X)',
              meaning: 'Attribute computed bottom-up from the attributes of a node’s children in the parse tree.'
            },
            {
              term: 'Inherited Attribute I(X)',
              meaning: 'Attribute passed top-down or sideways from a node’s parent and siblings.'
            },
            {
              term: 'Intrinsic Attribute',
              meaning: 'A leaf-node synthesized attribute whose value originates externally (e.g., symbol-table lookup of a variable’s declared type).'
            }
          ]
        }
      ],
      diagramId: 'decorated-attribute-tree',
      diagramCaption: 'Figures 3.6–3.8: Dependency flow and fully decorated parse tree for `A = A + B` (assuming `A` is `real` and `B` is `int`).',
      simulationId: 'attribute-decorator-sim',
      walkthroughs: [
        {
          id: 'wt-ch3-attr',
          sectionId: 'ch3-4',
          title: 'Decorating the Parse Tree for `A = A + B` (When `A: int, B: real` vs. `A: real, B: int`)',
          prompt: 'Decorate the parse tree for `A = A + B` using Sebesta Example 3.6 rules when (Case 1) `A` is `real`, `B` is `int`, and (Case 2) `A` is `int`, `B` is `real`.',
          initialSetup: 'Build the parse tree from `<assign> -> <var> = <expr>`, `<expr> -> <var>[2] + <var>[3]`.',
          steps: [
            {
              title: 'Step 1: Intrinsic Leaf Lookups (Both Cases)',
              whatHappens: 'Symbol table supplies `actual_type` to leaves `A`, `A`, `B` -> propagated up to `<var>` nodes.',
              whyItWorks: 'Leaf lookups are intrinsic attributes—evaluation always starts where external symbol-table data enters the tree.'
            },
            {
              title: 'Step 2: Inherited `expected_type` Flows Down',
              whatHappens: 'Rule 1 copies `<var>.actual_type` (LHS `A`) into `<expr>.expected_type`. Case 1: `expected_type = real`. Case 2: `expected_type = int`.',
              whyItWorks: 'The assignment target dictates what type the right-hand expression must conform to—an inherited attribute.'
            },
            {
              title: 'Step 3: Synthesized `actual_type` Flows Up & Predicate Checks',
              whatHappens: 'Rule 2 inspects `<var>[2]` (`A`) and `<var>[3]` (`B`). Since one operand is `real` in both cases, `<expr>.actual_type = real`.',
              whyItWorks: 'Check predicate `actual_type == expected_type`: Case 1 (`real == real`) PASSES; Case 2 (`real == int`) FAILS static type checking!'
            }
          ],
          finalAnswer: 'Case 1 (`A: real, B: int`) passes because `actual_type (real) == expected_type (real)`. Case 2 (`A: int, B: real`) fails predicate verification.'
        }
      ],
      relatedComparisonIds: ['static-vs-dynamic-semantics', 'attributes-comparison']
    },
    {
      id: 'ch3-5',
      chapter: 3,
      number: '3.5',
      title: 'Dynamic Semantics: Operational, Denotational & Axiomatic (Hoare Logic)',
      bookPage: 139,
      pdfPage: 160,
      summary:
        'Dynamic semantics specifies runtime meaning through three formal methods: Operational (machine state transitions & stack machines), Denotational (recursive mathematical functions mapping syntax to domains & states), and Axiomatic (predicate logic, Hoare triples, weakest preconditions & loop invariants).',
      blocks: [
        {
          id: 'ch3-5-intuition',
          heading: 'Intuition: Three Ways to Answer "What Does This Program Do?"',
          kind: 'intuition',
          paragraphs: [
            'Suppose someone asks you what `while b do c` means. You can answer in three radically different ways: (1) Operational Semantics: "Here is a step-by-step abstract stack/register machine; translate the loop into `lab α`, test `b`, `jz β`, execute `c`, `jmp α`, `lab β`, and trace how memory changes." (2) Denotational Semantics: "Define a pure mathematical function C mapping syntactic commands and initial variable-state functions σ to final state functions σ′—with no talk of machine registers at all." (3) Axiomatic Semantics: "Specify what logical assertions {P} before the code guarantee postcondition {Q} after it runs, allowing formal proofs of correctness without executing the code."'
          ]
        },
        {
          id: 'ch3-5-operational',
          heading: '1. Operational Semantics & Abstract Stack Machines (While / L1)',
          kind: 'mechanics',
          paragraphs: [
            'Operational Semantics defines a statement’s meaning by the changes it makes to the state of a machine (memory, registers, stack) when executed. Using a physical hardware or vendor software pure interpreter makes the semantic definition machine-dependent; instead, formal Operational Semantics defines a small intermediate language and a virtual/abstract machine (as in VDL used for PL/I). Sebesta distinguishes two levels: Natural Operational Semantics (focusing on the final result of executing an entire program on a virtual machine) and Structural Operational Semantics (examining the complete step-by-step sequence of state transitions for individual statements, such as translating C’s `for (expr1; expr2; expr3)` into `expr1; loop: if expr2 == 0 goto out; ...; expr3; goto loop; out:`).',
            'CSC145 Abstract Stack Machine (for language L1 / While): Translates arithmetic expressions (`push n`, `push M[x]`, `add`, `sub`, `mul`), boolean checks (`not` pops top stack value, flips truth / computes `1 - v`, pushes result; `jz β` jumps to label `β` if top is 0/false), assignments `x := e` (`C[e]; pop M[x]`), sequential composition (`C[c1; c2] -> C[c1]; C[c2]`), `skip` (empty instruction sequence `⟨⟩`, final state stays `σ`), and `while b do c` (`lab α; B[b]; jz β; C[c]; jmp α; lab β`). Notice `jmp α` sits right after `C[c]` and immediately BEFORE `lab β`!'
          ],
          codeBlock: {
            caption: 'Sebesta C `for` Translation & CSC145 While Language (L1) Stack Machine',
            code: `/* Sebesta Sec. 3.5.1 Structural Operational Semantics for C for-loop */
expr1;
loop: if expr2 == 0 goto out
      ...loop body...
      expr3;
      goto loop
out:  ...

/* CSC145 Abstract Stack Machine Translation for While (L1) */
C[ skip ]          -> ⟨⟩                            (state σ unchanged)
C[ x := e ]        -> E[e]; pop M[x]
C[ c1; c2 ]        -> C[c1]; C[c2]
C[ while b do c ]  -> lab α; B[b]; jz β; C[c]; jmp α; lab β
B[ !b ]            -> B[b]; ⟨not⟩                   (pops top of stack, computes 1 - v / ¬v, pushes result)`
          }
        },
        {
          id: 'ch3-5-denotational',
          heading: '2. Denotational Semantics (Scott & Strachey, 1971)',
          kind: 'derivation',
          paragraphs: [
            'Based solidly on Recursive Function Theory (Scott & Strachey), Denotational Semantics is the most mathematically rigorous method—though too complex for everyday language users. It builds a syntactic domain (valid constructs), a semantic domain (mathematical objects such as integers $\\mathbb{Z}$, natural numbers $\\mathbb{N}$, truth values $\\mathbb{T}$, or state functions $\\Sigma: Loc \\to \\mathbb{N} \\cup \\mathbb{T}$), and compositional semantic functions mapping syntax onto math based on component meanings.',
            'Warm-up Example (`M_bin` for Binary Numerals): Syntactic rule `<bin_num> -> "0" | "1" | <bin_num>"0" | <bin_num>"1"`. Semantic function $M_{bin}(\\text{"0"}) = 0$, $M_{bin}(\\text{"1"}) = 1$, $M_{bin}(\\langle\\text{bin\\_num}\\rangle\\text{"0"}) = 2 \\times M_{bin}(\\langle\\text{bin\\_num}\\rangle)$, $M_{bin}(\\langle\\text{bin\\_num}\\rangle\\text{"1"}) = 2 \\times M_{bin}(\\langle\\text{bin\\_num}\\rangle) + 1$. Notice `M_dec` follows identically with base 10!',
            'Program State & L1 Denotations: State $s$ (or $\\sigma$) is a set/partial function mapping variable names/locations to values (`VARMAP(i, s)` returns `v` or `undef`). Expressions evaluate via $M_e(E, s) \\to \\mathbb{Z} \\cup \\{\\text{error}\\}$ (returning `error` if any operand is `undef` or division by zero). Assignment $M_a(x := E, s)$ returns `error` if $M_e(E, s) = \\text{error}$, else returns a new state $s\'$ identical to $s$ except $x$ maps to $M_e(E, s)$.',
            'Sequential Composition & Loops in L1: Sequential execution composes functions left-to-right: $C[c_1; c_2]\\sigma = C[c_2](C[c_1]\\sigma)$! Loops are recursive fixed-point mappings: $M_l(\\text{while } B \\text{ do } L, s)$ checks $M_b(B, s)$; if `error` -> `error`; if `false` -> returns $s$; if `true` -> applies $M_{sl}(L, s)$ to get $s\'$ and recursively calls $M_l(\\text{while } B \\text{ do } L, s\')$. Notice `while true do skip` evaluates recursively to `C[while true do skip] σ` indefinitely (bottom / nontermination)!'
          ],
          formulas: [
            {
              label: 'Denotational Mapping for Binary Numerals (M_bin) & While Loop (M_l)',
              expression: `M_bin(⟨bin_num⟩ '1') = 2 * M_bin(⟨bin_num⟩) + 1
C[c1; c2] σ = C[c2](C[c1] σ)
M_l(while B do L, s) = if M_b(B, s) == false then s else M_l(while B do L, M_sl(L, s))`,
              variables: [
                { symbol: 's or σ', meaning: 'Program state mapping variable locations (Loc) to values (N ∪ T) or undef' },
                { symbol: 'C[c1; c2] σ', meaning: 'Apply command c1 to σ first, then feed resulting state into c2' },
                { symbol: 'M_b(B, s)', meaning: 'Semantic evaluation of boolean condition B in state s -> {true, false, error}' },
                { symbol: 'M_sl(L, s)', meaning: 'Statement-list semantic function producing next state s′ (or error)' }
              ]
            }
          ]
        },
        {
          id: 'ch3-5-axiomatic',
          heading: '3. Axiomatic Semantics, Hoare Logic, Weakest Preconditions & Loop Invariants',
          kind: 'derivation',
          paragraphs: [
            'Originally developed by Robert Floyd (1967) and C. A. R. Hoare (1969) for Formal Program Verification (not compiler writers or everyday users, who find it least practical), Axiomatic Semantics is grounded in Formal Logic (Predicate Calculus). Every construct’s meaning is defined by what logical Assertions can be proven about program state before and after execution: a Hoare Triple `{P} S {Q}` means "if S begins in a state satisfying precondition P, AND if S terminates, then its final state satisfies postcondition Q" (Partial Correctness). Adding proof of termination upgrades `{P} S {Q}` to Total Correctness `[P] S [Q]`.',
            'Weakest Precondition `wp(S, Q)`: The LEAST restrictive precondition P that guarantees Q holds after executing S (assuming termination). Working backward from postcondition Q lets us verify entire programs systematically.',
            'Core Hoare Axioms & Inference Rules:',
            '1. Skip Axiom: `{A} skip {A}` (state is unchanged).',
            '2. Assignment Axiom (`x := E`, assuming NO expression side effects and NO aliasing): To find precondition P from `{P} x := E {Q}`, substitute E for every free occurrence of x in Q -> `P = Q_{x -> E}` (written `Q[x <- E]`). Example: `{P} sum := 2 * x + 1 {sum > 1}` -> replace `sum` with `2*x+1` -> `2*x + 1 > 1` -> `{x > 0}`!',
            '3. Rule of Consequence: If `{P} S {Q}` is proven, and `P′ ⇒ P` (stronger precondition) and `Q ⇒ Q′` (weaker postcondition), then `{P′} S {Q′}` holds.',
            '4. Sequence Rule: `{P1} S1 {P2}` and `{P2} S2 {P3}` implies `{P1} S1; S2 {P3}`. Always work BACKWARD from S2 to S1!',
            '5. Selection Rule: `{B ∧ P} S1 {Q}` and `{¬B ∧ P} S2 {Q}` implies `{P} if B then S1 else S2 {Q}`.',
            '6. Logical Pretest Loop Rule (`while B do S`): Requires inventing a Loop Invariant `I` (the inductive hypothesis—universally the hardest step in Hoare verification!). The rule states `{I ∧ B} S {I}` implies `{I} while B do S {I ∧ ¬B}`. To prove `{P} while B do S {Q}`, the invariant I must satisfy four conditions: (i) Basis/Initialization: `P ⇒ I`; (ii) Inductive Preservation: `{I ∧ B} S {I}`; (iii) Postcondition Guarantee on Exit: `(I ∧ ¬B) ⇒ Q`; (iv) Termination (for Total Correctness `[P] while B do S [Q]`).',
            'Why Aliasing and Side Effects Break Axiomatic Semantics: If `x` and `y` alias the same memory location, changing `x` silently alters `y`, so simple syntactic substitution `Q[x <- E]` becomes unsound! Likewise, expression side effects (like `f(x++)`) invalidate clean predicate substitution.'
          ],
          formulas: [
            {
              label: 'Hoare Assignment Axiom & Pretest Loop Inference Rule',
              expression: `Assignment:   { Q[x <- E] }  x := E  { Q }
Sequence:     ({P1} S1 {P2} ∧ {P2} S2 {P3})  ⊢  {P1} S1; S2 {P3}
While Loop:   ({I ∧ B} S {I})  ⊢  {I} while B do S {I ∧ ¬B}
Exit Check:   (I ∧ ¬B) ⇒ Q      and     Initialization: P ⇒ I`,
              variables: [
                { symbol: 'Q[x <- E]', meaning: 'Substitute expression E for every occurrence of variable x inside postcondition Q' },
                { symbol: 'I', meaning: 'Loop Invariant: true before the loop, preserved by every iteration, and implies Q when B becomes false' },
                { symbol: '{P} S {Q}', meaning: 'Partial correctness Hoare triple (does not prove S halts)' },
                { symbol: '[P] S [Q]', meaning: 'Total correctness (partial correctness + proof of termination)' }
              ]
            }
          ],
          definitions: [
            {
              term: 'Weakest Precondition (wp)',
              meaning: 'The least restrictive precondition guaranteeing that executing S produces a state satisfying postcondition Q (if S terminates).'
            },
            {
              term: 'Loop Invariant (I)',
              meaning: 'An inductive logical assertion that holds before the loop begins, remains true after each iteration of the body, and combines with ¬B upon exit to imply Q.'
            },
            {
              term: 'Partial vs. Total Correctness',
              meaning: 'Partial correctness ({P} c {Q}) guarantees Q IF c terminates; Total correctness ([P] c [Q]) also guarantees c WILL terminate.'
            }
          ]
        },
        {
          id: 'ch3-5-trap',
          heading: 'Exam Trap: Weakest Precondition & Stack Machine Details (Exams 2 & 3)',
          kind: 'exam-trap',
          paragraphs: [
            'Integer Discrete Trap (Exam 3 Q9): For `{P} k := k + 1 {k > 0}`, substituting gives `k + 1 > 0` => `k > -1`. Over integers (as in L1/While), `k > -1` is identical to `k >= 0`! Notice `k > 0` is stronger, NOT the weakest precondition.',
            'Swap Code Operational Order (Exam 2 Q74): Look closely at `z := x; x := y; y := z`. Operational semantics compiles assignments sequentially left-to-right using `push M[rhs]; pop M[lhs]`: `<push M[x]; pop M[z]; push M[y]; pop M[x]; push M[z]; pop M[y]>`.',
            'Denotational `C[c1; c2] σ` Order (Exam 2 Q71): `C[c1]` executes FIRST on `σ`, returning an intermediate state passed to `C[c2]` -> `C[c2](C[c1] σ)` (NOT `C[c1](C[c2] σ)`!).'
          ]
        }
      ],
      diagramId: 'axiomatic-hoare-loop',
      diagramCaption: 'Figures 3.9–3.10 & Axiomatic Loop Verification: Denotational state mapping vs. Hoare loop invariant flow (P ⇒ I, {I ∧ B} S {I}, I ∧ ¬B ⇒ Q).',
      secondaryDiagramId: 'operational-stack-machine',
      secondaryDiagramCaption: 'L1 / While Operational Semantics: Abstract stack-machine translation of `while b do c` showing `jz β` exit and `jmp α` loop back-edge.',
      simulationId: 'wp-loop-sim',
      walkthroughs: [
        {
          id: 'wt-ch3-wp-seq',
          sectionId: 'ch3-5',
          title: 'Weakest Precondition of a Two-Statement Sequence',
          prompt: 'Find the weakest precondition for:\n`a = 2 * (b - 1) - 1;\nb = b + 3;`\ngiven final postcondition `{a > 0 ∧ b > 4}`.',
          initialSetup: 'Work strictly BACKWARD from the final postcondition through statement 2, then through statement 1.',
          steps: [
            {
              title: 'Step 1: Back-substitute through `b = b + 3`',
              whatHappens: 'Replace every `b` in `{a > 0 ∧ b > 4}` with `(b + 3)`: `{a > 0 ∧ (b + 3) > 4}` -> `{a > 0 ∧ b > 1}`.',
              whyItWorks: 'The Assignment Axiom computes the exact intermediate assertion P2 required immediately before `b = b + 3` executes.'
            },
            {
              title: 'Step 2: Back-substitute through `a = 2 * (b - 1) - 1`',
              whatHappens: 'Replace every `a` in `{a > 0 ∧ b > 1}` with `2 * (b - 1) - 1`: `2*(b - 1) - 1 > 0` => `2b - 3 > 0` => `b > 3/2` (i.e. `b > 1.5`). Combine with `b > 1`.',
              whyItWorks: 'Intersecting `b > 1.5` and `b > 1` simplifies to the stronger constraint `b > 1.5` (or for integers, `b >= 2`).'
            }
          ],
          finalAnswer: '`{b > 1.5}` (or `{b >= 2}` over integers).'
        },
        {
          id: 'wt-ch3-loop-inv',
          sectionId: 'ch3-5',
          title: 'Proving a While Loop Using a Loop Invariant (Sebesta `while y <> x`)',
          prompt: 'Verify `{y >= 0} while y <> x do y = y + 1 end {y == x}`? Wait: find the weakest precondition if `x` and `y` start unknown for `{P} while y <> x do y = y + 1 {y == x}`.',
          initialSetup: 'Test candidate invariant `I = (y <= x)` (since `y` only increments by 1 toward `x`).',
          steps: [
            {
              title: 'Step 1: Verify Exit Condition `(I ∧ ¬B) ⇒ Q`',
              whatHappens: 'Negate `B = (y <> x)` -> `¬B = (y == x)`. Check `(y <= x ∧ y == x) ⇒ (y == x)`. Holds!',
              whyItWorks: 'As soon as the loop terminates (`¬B`), the invariant combined with loop exit guarantees the desired postcondition.'
            },
            {
              title: 'Step 2: Verify Inductive Preservation `{I ∧ B} y = y + 1 {I}`',
              whatHappens: 'Compute `wp(y = y + 1, y <= x)` = `(y + 1 <= x)` = `(y < x)`. Compare with `I ∧ B` = `(y <= x ∧ y <> x)` = `(y < x)`. Exact match!',
              whyItWorks: 'Since `y` is strictly less than `x` whenever the loop body executes, adding `1` keeps `y <= x` true.'
            },
            {
              title: 'Step 3: Check Initialization `P ⇒ I` and Termination',
              whatHappens: 'Setting `P = (y <= x)` gives `P ⇒ I` trivially. Each iteration decreases `(x - y) >= 0` by 1, guaranteeing termination.',
              whyItWorks: 'If `y` started greater than `x`, `y` would increase forever (never hitting `x`), so `y <= x` is both necessary and sufficient!'
            }
          ],
          finalAnswer: 'Loop Invariant `I = (y <= x)`; Weakest Precondition `P = (y <= x)` (total correctness `[y <= x] while y <> x do y = y + 1 [y == x]`).'
        }
      ],
      relatedComparisonIds: ['static-vs-dynamic-semantics', 'semantics-methods-comparison', 'partial-vs-total-correctness']
    }
  ]
};
