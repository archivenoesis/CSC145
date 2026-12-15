/* -------------------------------------------------------------------------- */
/* Interactive Laboratory Engines: CFG Parser, EBNF Expander/Fuzzer,          */
/* Precedence/Dangling-Else AST, Attribute Evaluator, L1 Compiler/VM, WP      */
/* -------------------------------------------------------------------------- */

export interface CfgRule {
  lhs: string;
  rhs: string[]; // empty array => epsilon
}

export interface ParsedGrammar {
  startSymbol: string;
  rules: CfgRule[];
  nonterminals: Set<string>;
  errors: string[];
}

/**
 * Tokenizes a production RHS like `0<A>1` or `<expr> + <term>` into symbols.
 * Nonterminals are `<name>`. Epsilon is `e`, `ε`, or `eps`.
 */
export function tokenizeRhs(rhsText: string): string[] {
  const trimmed = rhsText.trim();
  if (!trimmed || trimmed === 'e' || trimmed === 'ε' || trimmed === 'eps') return [];
  const tokens: string[] = [];
  let i = 0;
  while (i < trimmed.length) {
    if (/\s/.test(trimmed[i])) {
      i++;
      continue;
    }
    if (trimmed[i] === '<') {
      const close = trimmed.indexOf('>', i + 1);
      if (close !== -1) {
        tokens.push(trimmed.slice(i, close + 1));
        i = close + 1;
        continue;
      }
    }
    // Check multi-char punctuation like ** or := or ==
    if (trimmed.slice(i, i + 2) === '**' || trimmed.slice(i, i + 2) === ':=') {
      tokens.push(trimmed.slice(i, i + 2));
      i += 2;
      continue;
    }
    // Read contiguous identifier/keyword if separated by spaces or nonterminals
    const rest = trimmed.slice(i);
    const wordMatch = rest.match(/^[A-Za-z_][A-Za-z0-9_]*/);
    if (wordMatch && (wordMatch[0].length > 1 || trimmed[i + 1] === ' ' || trimmed[i + 1] === undefined)) {
      // Single-char terminal stream like `0<A>1` or `ab` vs keyword like `if` / `id`
      if (/^(if|then|else|while|do|repeat|until|id|int|real)$/.test(wordMatch[0]) || /\s/.test(trimmed[i - 1] ?? ' ') && /\s|$|<|\(/.test(trimmed[i + wordMatch[0].length] ?? '')) {
        tokens.push(wordMatch[0]);
        i += wordMatch[0].length;
        continue;
      }
    }
    tokens.push(trimmed[i]);
    i++;
  }
  return tokens;
}

/**
 * Parses BNF text supporting `::=` or `->` and `|` alternatives.
 */
export function parseBnfText(text: string): ParsedGrammar {
  const rules: CfgRule[] = [];
  const nonterminals = new Set<string>();
  const errors: string[] = [];
  let startSymbol = '';

  const lines = text.split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('//') && !l.startsWith('#'));
  for (let idx = 0; idx < lines.length; idx++) {
    const line = lines[idx];
    const sepMatch = line.match(/^(\<[A-Za-z0-9_]+\>)\s*(?:::=|->)\s*(.*)$/);
    if (!sepMatch) {
      errors.push(`Line ${idx + 1}: Expected "<Nonterminal> ::= rhs1 | rhs2"`);
      continue;
    }
    const lhs = sepMatch[1];
    if (!startSymbol) startSymbol = lhs;
    nonterminals.add(lhs);

    const alts = sepMatch[2].split('|');
    for (const alt of alts) {
      const symList = tokenizeRhs(alt);
      symList.forEach((s) => {
        if (s.startsWith('<') && s.endsWith('>')) nonterminals.add(s);
      });
      rules.push({ lhs, rhs: symList });
    }
  }

  if (!startSymbol && errors.length === 0) {
    errors.push('Add at least one production rule like `<S> ::= 0<S>1 | e`.');
  }
  return { startSymbol, rules, nonterminals, errors };
}

/**
 * Expands EBNF syntax `[opt]`, `{rep}`, `(a | b)` into auxiliary BNF rules so
 * users can test & fuzz EBNF grammars natively!
 */
export function expandEbnfToBnf(ebnfText: string): ParsedGrammar {
  let auxCounter = 0;
  const extraLines: string[] = [];

  function splitTopLevelPipes(expr: string): string[] {
    const parts: string[] = [];
    let depth = 0;
    let cur = '';
    for (let i = 0; i < expr.length; i++) {
      const ch = expr[i];
      if (ch === '(' || ch === '[' || ch === '{') depth++;
      else if (ch === ')' || ch === ']' || ch === '}') depth = Math.max(0, depth - 1);
      if (ch === '|' && depth === 0) {
        parts.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    parts.push(cur.trim());
    return parts;
  }

  function rewriteExpr(expr: string): string {
    let out = '';
    let i = 0;
    while (i < expr.length) {
      const ch = expr[i];
      if (ch === '[' || ch === '{' || ch === '(') {
        const closeCh = ch === '[' ? ']' : ch === '{' ? '}' : ')';
        let depth = 1;
        let j = i + 1;
        while (j < expr.length && depth > 0) {
          if (expr[j] === ch) depth++;
          else if (expr[j] === closeCh) depth--;
          j++;
        }
        const inner = expr.slice(i + 1, j - 1);
        const auxName = `<__ebnf_${++auxCounter}>`;
        const alts = splitTopLevelPipes(inner).map((a) => rewriteExpr(a) || 'e');
        if (ch === '[') {
          extraLines.push(`${auxName} ::= ${alts.join(' | ')} | e`);
        } else if (ch === '{') {
          extraLines.push(`${auxName} ::= ${alts.map((a) => `${a} ${auxName}`).join(' | ')} | e`);
        } else {
          extraLines.push(`${auxName} ::= ${alts.join(' | ')}`);
        }
        out += ` ${auxName} `;
        i = j;
      } else {
        out += ch;
        i++;
      }
    }
    return out.trim();
  }

  const baseLines = ebnfText
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('//') && !l.startsWith('#'));
  const rewrittenLines: string[] = [];

  for (const line of baseLines) {
    const m = line.match(/^(\<[A-Za-z0-9_]+\>)\s*(?:::=|->)\s*(.*)$/);
    if (!m) {
      rewrittenLines.push(line);
      continue;
    }
    const lhs = m[1];
    const alts = splitTopLevelPipes(m[2]).map((a) => rewriteExpr(a) || 'e');
    rewrittenLines.push(`${lhs} ::= ${alts.join(' | ')}`);
  }

  return parseBnfText([...rewrittenLines, ...extraLines].join('\n'));
}

export interface DerivationTreeNode {
  label: string;
  children: DerivationTreeNode[];
}

export interface RecognitionResult {
  accepted: boolean;
  derivation: string[];
  tree: DerivationTreeNode | null;
  reason: string;
}

/**
 * Tokenizes user input string dynamically matching grammar terminals
 * (either character-by-character for binary grammars, or space/symbol tokens).
 */
export function tokenizeInputForGrammar(input: string, grammar: ParsedGrammar): string[] {
  const s = input.trim();
  if (!s || s === 'e' || s === 'ε') return [];

  const terminals = new Set<string>();
  for (const r of grammar.rules) {
    for (const sym of r.rhs) {
      if (!(sym.startsWith('<') && sym.endsWith('>'))) {
        terminals.add(sym);
      }
    }
  }
  const hasMultiCharTerminal = Array.from(terminals).some((t) => t.length > 1);
  if (!hasMultiCharTerminal && !/\s/.test(s)) {
    return s.split('');
  }
  // Greedy longest-terminal scanner
  const out: string[] = [];
  let i = 0;
  const sortedTerms = Array.from(terminals).sort((a, b) => b.length - a.length);
  while (i < s.length) {
    if (/\s/.test(s[i])) {
      i++;
      continue;
    }
    const matched = sortedTerms.find((t) => s.startsWith(t, i));
    if (matched) {
      out.push(matched);
      i += matched.length;
    } else {
      out.push(s[i]);
      i++;
    }
  }
  return out;
}

/**
 * Memoized top-down Earley-style / bounded-depth CFG recognizer returning leftmost derivation + tree.
 */
export function testCfgMembership(input: string, grammar: ParsedGrammar): RecognitionResult {
  if (grammar.errors.length > 0 || !grammar.startSymbol) {
    return { accepted: false, derivation: [], tree: null, reason: grammar.errors[0] ?? 'Invalid grammar.' };
  }
  const tokens = tokenizeInputForGrammar(input, grammar);

  interface State {
    rule: CfgRule;
    dot: number;
    origin: number;
    treeChildren: DerivationTreeNode[];
  }

  const n = tokens.length;
  const chart: State[][] = Array.from({ length: n + 1 }, () => []);
  const seen: Set<string>[] = Array.from({ length: n + 1 }, () => new Set());

  const addState = (pos: number, st: State) => {
    const key = `${st.rule.lhs}->${st.rule.rhs.join(' ')}@${st.dot}:${st.origin}`;
    if (!seen[pos].has(key)) {
      seen[pos].add(key);
      chart[pos].push(st);
    }
  };

  for (const r of grammar.rules) {
    if (r.lhs === grammar.startSymbol) {
      addState(0, { rule: r, dot: 0, origin: 0, treeChildren: [] });
    }
  }

  for (let i = 0; i <= n; i++) {
    let j = 0;
    while (j < chart[i].length) {
      const st = chart[i][j++];
      if (st.dot < st.rule.rhs.length) {
        const nextSym = st.rule.rhs[st.dot];
        if (nextSym.startsWith('<') && nextSym.endsWith('>')) {
          // Predictor
          for (const r of grammar.rules) {
            if (r.lhs === nextSym) {
              addState(i, { rule: r, dot: 0, origin: i, treeChildren: [] });
            }
          }
          // Check nullable completions already in chart[i]
          for (const prev of chart[i]) {
            if (prev.origin === i && prev.dot === prev.rule.rhs.length && prev.rule.lhs === nextSym) {
              const node: DerivationTreeNode = {
                label: nextSym,
                children: prev.treeChildren.length > 0 ? prev.treeChildren : [{ label: 'ε', children: [] }]
              };
              addState(i, {
                rule: st.rule,
                dot: st.dot + 1,
                origin: st.origin,
                treeChildren: [...st.treeChildren, node]
              });
            }
          }
        } else if (i < n && tokens[i] === nextSym) {
          // Scanner
          addState(i + 1, {
            rule: st.rule,
            dot: st.dot + 1,
            origin: st.origin,
            treeChildren: [...st.treeChildren, { label: nextSym, children: [] }]
          });
        }
      } else {
        // Completer
        const completedNode: DerivationTreeNode = {
          label: st.rule.lhs,
          children: st.treeChildren.length > 0 ? st.treeChildren : [{ label: 'ε', children: [] }]
        };
        for (const opener of chart[st.origin]) {
          if (opener.dot < opener.rule.rhs.length && opener.rule.rhs[opener.dot] === st.rule.lhs) {
            addState(i, {
              rule: opener.rule,
              dot: opener.dot + 1,
              origin: opener.origin,
              treeChildren: [...opener.treeChildren, completedNode]
            });
          }
        }
      }
    }
  }

  const completedRoot = chart[n].find(
    (st) => st.origin === 0 && st.dot === st.rule.rhs.length && st.rule.lhs === grammar.startSymbol
  );

  if (!completedRoot) {
    return {
      accepted: false,
      derivation: [],
      tree: null,
      reason: `Rejected: No valid derivation from ${grammar.startSymbol} produces "${tokens.join(' ') || 'ε'}".`
    };
  }

  const rootTree: DerivationTreeNode = {
    label: grammar.startSymbol,
    children: completedRoot.treeChildren.length > 0 ? completedRoot.treeChildren : [{ label: 'ε', children: [] }]
  };

  // Reconstruct leftmost derivation directly from the parse tree
  const deriv: string[] = [];
  const frontier: { node: DerivationTreeNode; expanded: boolean }[] = [{ node: rootTree, expanded: false }];
  const formatFrontier = () =>
    frontier
      .filter((f) => f.node.label !== 'ε' || frontier.length === 1)
      .map((f) => f.node.label)
      .join(' ')
      .trim() || 'ε';

  deriv.push(formatFrontier());
  let safety = 0;
  while (safety < 60) {
    safety++;
    const idx = frontier.findIndex((f) => f.node.label.startsWith('<') && f.node.label.endsWith('>') && !f.expanded);
    if (idx === -1) break;
    const target = frontier[idx].node;
    const replacement = target.children
      .filter((c) => c.label !== 'ε')
      .map((c) => ({ node: c, expanded: !(c.label.startsWith('<') && c.label.endsWith('>')) }));
    frontier.splice(idx, 1, ...replacement);
    deriv.push(formatFrontier());
  }

  return {
    accepted: true,
    derivation: deriv,
    tree: rootTree,
    reason: `Accepted! Derived in ${deriv.length - 1} production step(s).`
  };
}

/**
 * Generates up to `count` sample sentences from a parsed grammar via randomized bounded derivation.
 */
export function generateSampleSentences(grammar: ParsedGrammar, count = 6): string[] {
  if (grammar.errors.length > 0 || !grammar.startSymbol) return [];
  const results = new Set<string>();
  const byLhs = new Map<string, CfgRule[]>();
  for (const r of grammar.rules) {
    const arr = byLhs.get(r.lhs) ?? [];
    arr.push(r);
    byLhs.set(r.lhs, arr);
  }

  for (let attempt = 0; attempt < 180 && results.size < count; attempt++) {
    let sent = [grammar.startSymbol];
    let steps = 0;
    while (steps < 28) {
      steps++;
      const ntIdx = sent.findIndex((s) => s.startsWith('<') && s.endsWith('>'));
      if (ntIdx === -1) break;
      const choices = byLhs.get(sent[ntIdx]) ?? [];
      if (choices.length === 0) break;
      // Prefer shorter/base rules as step count rises so derivations terminate cleanly
      const sorted = [...choices].sort((a, b) => a.rhs.length - b.rhs.length);
      const pool = steps > 10 ? sorted.slice(0, Math.max(1, Math.ceil(sorted.length / 2))) : choices;
      const picked = pool[Math.floor(Math.random() * pool.length)];
      sent.splice(ntIdx, 1, ...picked.rhs);
    }
    if (!sent.some((s) => s.startsWith('<') && s.endsWith('>'))) {
      results.add(sent.join('') || 'ε');
    }
  }
  return Array.from(results);
}

/* -------------------------------------------------------------------------- */
/* SVG Tree Layout Helper (Zero-Overlap Dynamic Node Positioning)             */
/* -------------------------------------------------------------------------- */
export interface PositionedNode {
  id: number;
  label: string;
  x: number;
  y: number;
  isTerminal: boolean;
  parentX?: number;
  parentY?: number;
  badge?: string;
}

export function layoutSvgTree(root: DerivationTreeNode, width = 640, topMargin = 28, levelGap = 58): {
  nodes: PositionedNode[];
  height: number;
} {
  // Count leaves for horizontal slot allocation
  function countLeaves(node: DerivationTreeNode): number {
    if (node.children.length === 0) return 1;
    return node.children.reduce((s, c) => s + countLeaves(c), 0);
  }
  function maxDepth(node: DerivationTreeNode): number {
    if (node.children.length === 0) return 1;
    return 1 + Math.max(...node.children.map(maxDepth));
  }

  const totalLeaves = Math.max(1, countLeaves(root));
  const depth = maxDepth(root);
  const padX = 36;
  const usableW = Math.max(200, width - padX * 2);

  const nodes: PositionedNode[] = [];
  let nextId = 0;
  let leafCursor = 0;

  function place(node: DerivationTreeNode, level: number, parentX?: number, parentY?: number): number {
    const id = nextId++;
    const y = topMargin + level * levelGap;
    let x: number;

    if (node.children.length === 0) {
      x = totalLeaves === 1 ? width / 2 : padX + (leafCursor / Math.max(1, totalLeaves - 1)) * usableW;
      leafCursor++;
    } else {
      const childXs = node.children.map((ch) => place(ch, level + 1));
      x = childXs.reduce((a, b) => a + b, 0) / childXs.length;
      // Attach parent coords to direct children just placed
      for (const n of nodes) {
        if (n.y === topMargin + (level + 1) * levelGap && n.parentX === undefined && childXs.includes(n.x)) {
          n.parentX = x;
          n.parentY = y;
        }
      }
    }

    const isTerminal = node.children.length === 0;
    nodes.push({ id, label: node.label, x, y, isTerminal, parentX, parentY });
    return x;
  }

  place(root, 0);
  return { nodes, height: topMargin + (depth - 1) * levelGap + 44 };
}

/* -------------------------------------------------------------------------- */
/* Lab 3: Expression Parser (Supports Stratification + Assoc Toggles)         */
/* -------------------------------------------------------------------------- */
export interface ExprEvalResult {
  astTrees: { title: string; tree: DerivationTreeNode; evaluated: string }[];
  error?: string;
}

export function buildExperimentExprTrees(
  exprText: string,
  opts: { stratified: boolean; minusAssoc: 'left' | 'right'; expAssoc: 'right' | 'left' }
): ExprEvalResult {
  const tokens: string[] = [];
  const raw = exprText.trim();
  let i = 0;
  while (i < raw.length) {
    if (/\s/.test(raw[i])) { i++; continue; }
    if (raw.slice(i, i + 2) === '**') { tokens.push('**'); i += 2; continue; }
    if ('+-*/()'.includes(raw[i])) { tokens.push(raw[i]); i++; continue; }
    const m = raw.slice(i).match(/^[A-Za-z0-9_]+/);
    if (m) { tokens.push(m[0]); i += m[0].length; continue; }
    return { astTrees: [], error: `Unexpected character '${raw[i]}' in expression.` };
  }
  if (tokens.length === 0) return { astTrees: [], error: 'Enter an arithmetic expression such as A + B * C.' };

  const formatParen = (n: DerivationTreeNode): string => {
    if (n.children.length === 0) return n.label;
    if (n.children.length === 1) return formatParen(n.children[0]);
    if (n.children.length === 3 && n.children[0].label === '(' && n.children[2].label === ')') {
      return `(${formatParen(n.children[1])})`;
    }
    if (n.children.length === 3) {
      return `(${formatParen(n.children[0])} ${n.children[1].label} ${formatParen(n.children[2])})`;
    }
    return n.label;
  };

  if (opts.stratified) {
    let pos = 0;
    const peek = () => tokens[pos];
    const eat = (tok?: string) => {
      const cur = tokens[pos];
      if (tok && cur !== tok) throw new Error(`Expected '${tok}' but got '${cur ?? 'end'}'`);
      pos++;
      return cur;
    };

    const parseAdd = (): DerivationTreeNode => {
      let node = parseMul();
      if (opts.minusAssoc === 'left') {
        while (peek() === '+' || peek() === '-') {
          const op = eat();
          const right = parseMul();
          node = { label: '<expr>', children: [node, { label: op, children: [] }, right] };
        }
      } else {
        if (peek() === '+' || peek() === '-') {
          const op = eat();
          const right = parseAdd();
          node = { label: '<expr>', children: [node, { label: op, children: [] }, right] };
        }
      }
      return node;
    };

    const parseMul = (): DerivationTreeNode => {
      let node = parseExp();
      while (peek() === '*' || peek() === '/') {
        const op = eat();
        const right = parseExp();
        node = { label: '<term>', children: [node, { label: op, children: [] }, right] };
      }
      return node;
    };

    const parseExp = (): DerivationTreeNode => {
      let node = parsePrimary();
      if (opts.expAssoc === 'right') {
        if (peek() === '**') {
          eat('**');
          const right = parseExp();
          node = { label: '<factor>', children: [node, { label: '**', children: [] }, right] };
        }
      } else {
        while (peek() === '**') {
          eat('**');
          const right = parsePrimary();
          node = { label: '<factor>', children: [node, { label: '**', children: [] }, right] };
        }
      }
      return node;
    };

    const parsePrimary = (): DerivationTreeNode => {
      const cur = peek();
      if (cur === '(') {
        eat('(');
        const inside = parseAdd();
        eat(')');
        return {
          label: '<primary>',
          children: [{ label: '(', children: [] }, inside, { label: ')', children: [] }]
        };
      }
      if (!cur || '+-*/)**'.includes(cur)) throw new Error(`Expected operand near '${cur ?? 'end'}'`);
      eat();
      return { label: '<primary>', children: [{ label: cur, children: [] }] };
    };

    try {
      const tree = parseAdd();
      if (pos < tokens.length) throw new Error(`Unexpected token '${tokens[pos]}'`);
      return {
        astTrees: [{ title: 'Unique Unambiguous Parse Tree', tree, evaluated: formatParen(tree) }]
      };
    } catch (e) {
      return { astTrees: [], error: e instanceof Error ? e.message : 'Parse error' };
    }
  }

  // Flat ambiguous `<E> -> <E> op <E> | id`: enumerate all distinct binary tree parenthesizations (Catalan cap at 3 operators for clarity)
  if (tokens.some((t) => t === '(' || t === ')')) {
    return { astTrees: [], error: 'Remove parentheses when demonstrating flat ambiguous <E> -> <E> op <E> trees.' };
  }
  const opIndices: number[] = [];
  for (let k = 0; k < tokens.length; k++) {
    if (['+', '-', '*', '/', '**'].includes(tokens[k])) opIndices.push(k);
  }
  if (opIndices.length === 0 && tokens.length === 1) {
    const t: DerivationTreeNode = { label: '<E>', children: [{ label: tokens[0], children: [] }] };
    return { astTrees: [{ title: 'Single Leaf', tree: t, evaluated: tokens[0] }] };
  }

  function allTrees(lo: number, hi: number): DerivationTreeNode[] {
    if (lo === hi) return [{ label: '<E>', children: [{ label: tokens[lo], children: [] }] }];
    const out: DerivationTreeNode[] = [];
    for (let m = lo + 1; m < hi; m += 2) {
      const lefts = allTrees(lo, m - 1);
      const rights = allTrees(m + 1, hi);
      for (const l of lefts) {
        for (const r of rights) {
          if (out.length < 4) {
            out.push({ label: '<E>', children: [l, { label: tokens[m], children: [] }, r] });
          }
        }
      }
    }
    return out;
  }

  if (tokens.length % 2 === 0 || opIndices.length > 4) {
    return { astTrees: [], error: 'For ambiguous exploration, enter 1 to 4 binary operators (e.g. A + B * C).' };
  }
  const candidates = allTrees(0, tokens.length - 1);
  return {
    astTrees: candidates.map((t, idx) => ({
      title: `Ambiguous Parse Tree #${idx + 1}`,
      tree: t,
      evaluated: formatParen(t)
    }))
  };
}

/* -------------------------------------------------------------------------- */
/* Lab 5: Mini While/L1 Compiler & Operational Virtual Stack Machine          */
/* -------------------------------------------------------------------------- */
export interface VmInstruction {
  op:
    | 'LAB'
    | 'PUSH_CONST'
    | 'PUSH_MEM'
    | 'POP_MEM'
    | 'ADD'
    | 'SUB'
    | 'MUL'
    | 'LT'
    | 'GT'
    | 'LE'
    | 'GE'
    | 'EQ'
    | 'NE'
    | 'NOT'
    | 'JZ'
    | 'JMP'
    | 'SKIP';
  arg?: string | number;
  text: string;
}

export interface VmStep {
  step: number;
  pc: number;
  executedText: string;
  stack: number[];
  mem: Record<string, number>;
  note: string;
}

export function compileAndRunL1(
  source: string,
  initialMem: Record<string, number>
): { instructions: VmInstruction[]; steps: VmStep[]; error?: string } {
  const instructions: VmInstruction[] = [];
  let labelCounter = 0;
  const newLabel = (prefix: string) => `${prefix}${++labelCounter}`;

  // Simple recursive statement + expression tokenizer/compiler
  const srcTokens: string[] = [];
  let i = 0;
  while (i < source.length) {
    if (/\s/.test(source[i])) { i++; continue; }
    const two = source.slice(i, i + 2);
    if ([':=', '<=', '>=', '==', '!=', '<>'].includes(two)) {
      srcTokens.push(two);
      i += 2;
      continue;
    }
    if (';()+-*<>!'.includes(source[i])) {
      srcTokens.push(source[i]);
      i++;
      continue;
    }
    const word = source.slice(i).match(/^[A-Za-z_0-9]+/);
    if (word) {
      srcTokens.push(word[0]);
      i += word[0].length;
      continue;
    }
    return { instructions: [], steps: [], error: `Unexpected character '${source[i]}'` };
  }

  let pos = 0;
  const peek = () => srcTokens[pos];
  const eat = (expected?: string) => {
    const t = srcTokens[pos];
    if (expected && t !== expected) throw new Error(`Expected '${expected}' near '${t ?? 'EOF'}'`);
    pos++;
    return t;
  };

  const compileExpr = () => {
    compileTerm();
    while (peek() === '+' || peek() === '-') {
      const op = eat();
      compileTerm();
      instructions.push({ op: op === '+' ? 'ADD' : 'SUB', text: op === '+' ? 'add' : 'sub' });
    }
  };

  const compileTerm = () => {
    compileFactor();
    while (peek() === '*') {
      eat('*');
      compileFactor();
      instructions.push({ op: 'MUL', text: 'mul' });
    }
  };

  const compileFactor = () => {
    const t = peek();
    if (!t) throw new Error('Unexpected end inside expression');
    if (t === '(') {
      eat('(');
      compileExpr();
      eat(')');
    } else if (/^\d+$/.test(t)) {
      eat();
      const val = Number(t);
      instructions.push({ op: 'PUSH_CONST', arg: val, text: `push ${val}` });
    } else if (/^[A-Za-z_][A-Za-z0-9_]*$/.test(t)) {
      eat();
      instructions.push({ op: 'PUSH_MEM', arg: t, text: `push M[${t}]` });
    } else {
      throw new Error(`Invalid expression token '${t}'`);
    }
  };

  const compileBool = () => {
    if (peek() === '!' || peek() === 'not') {
      eat();
      compileBool();
      instructions.push({ op: 'NOT', text: 'not' });
      return;
    }
    if (peek() === 'true') { eat(); instructions.push({ op: 'PUSH_CONST', arg: 1, text: 'push 1 (true)' }); return; }
    if (peek() === 'false') { eat(); instructions.push({ op: 'PUSH_CONST', arg: 0, text: 'push 0 (false)' }); return; }
    compileExpr();
    const cmp = peek();
    if (cmp && ['<', '>', '<=', '>=', '==', '!=', '<>'].includes(cmp)) {
      eat();
      compileExpr();
      const map: Record<string, { op: VmInstruction['op']; text: string }> = {
        '<': { op: 'LT', text: 'lt' },
        '>': { op: 'GT', text: 'gt' },
        '<=': { op: 'LE', text: 'le' },
        '>=': { op: 'GE', text: 'ge' },
        '==': { op: 'EQ', text: 'eq' },
        '!=': { op: 'NE', text: 'ne' },
        '<>': { op: 'NE', text: 'ne' }
      };
      instructions.push(map[cmp]);
    }
  };

  const compileSeq = (stopWords: string[]) => {
    while (peek() && !stopWords.includes(peek()!)) {
      if (peek() === ';') { eat(); continue; }
      compileStmt();
      if (peek() === ';') eat();
    }
  };

  const compileStmt = () => {
    const t = peek();
    if (!t) return;
    if (t === 'skip') {
      eat();
      instructions.push({ op: 'SKIP', text: 'skip (nop)' });
      return;
    }
    if (t === 'if') {
      eat('if');
      compileBool();
      if (peek() === 'then') eat('then');
      const lElse = newLabel('β');
      const lEnd = newLabel('γ');
      instructions.push({ op: 'JZ', arg: lElse, text: `jz ${lElse}` });
      compileSeq(['else', 'end', 'endif']);
      if (peek() === 'else') {
        instructions.push({ op: 'JMP', arg: lEnd, text: `jmp ${lEnd}` });
        instructions.push({ op: 'LAB', arg: lElse, text: `lab ${lElse}` });
        eat('else');
        compileSeq(['end', 'endif']);
        instructions.push({ op: 'LAB', arg: lEnd, text: `lab ${lEnd}` });
      } else {
        instructions.push({ op: 'LAB', arg: lElse, text: `lab ${lElse}` });
      }
      if (peek() === 'end' || peek() === 'endif') eat();
      return;
    }
    if (t === 'while') {
      eat('while');
      const lTop = newLabel('α');
      const lExit = newLabel('β');
      instructions.push({ op: 'LAB', arg: lTop, text: `lab ${lTop}` });
      compileBool();
      if (peek() === 'do') eat('do');
      instructions.push({ op: 'JZ', arg: lExit, text: `jz ${lExit}` });
      compileSeq(['end', 'od']);
      if (peek() === 'end' || peek() === 'od') eat();
      instructions.push({ op: 'JMP', arg: lTop, text: `jmp ${lTop}` });
      instructions.push({ op: 'LAB', arg: lExit, text: `lab ${lExit}` });
      return;
    }
    if (t === 'repeat') {
      eat('repeat');
      const lTop = newLabel('α');
      instructions.push({ op: 'LAB', arg: lTop, text: `lab ${lTop}` });
      compileSeq(['until']);
      eat('until');
      compileBool();
      // repeat c until b  ==>  repeat until b becomes TRUE (so jump back if NOT b => jz α!)
      instructions.push({ op: 'JZ', arg: lTop, text: `jz ${lTop} (loop while !b)` });
      return;
    }
    if (t === 'do') {
      eat('do');
      const lTop = newLabel('α');
      const lExit = newLabel('β');
      instructions.push({ op: 'LAB', arg: lTop, text: `lab ${lTop}` });
      compileSeq(['while']);
      eat('while');
      compileBool();
      instructions.push({ op: 'JZ', arg: lExit, text: `jz ${lExit}` });
      instructions.push({ op: 'JMP', arg: lTop, text: `jmp ${lTop}` });
      instructions.push({ op: 'LAB', arg: lExit, text: `lab ${lExit}` });
      return;
    }
    // Assignment: x := expr
    const varName = eat();
    if (!varName || !/^[A-Za-z_][A-Za-z0-9_]*$/.test(varName)) {
      throw new Error(`Expected variable or keyword near '${varName}'`);
    }
    if (peek() === ':=' || peek() === '=') eat();
    else throw new Error(`Expected ':=' after variable '${varName}'`);
    compileExpr();
    instructions.push({ op: 'POP_MEM', arg: varName, text: `pop M[${varName}]` });
  };

  try {
    compileSeq([]);
  } catch (e) {
    return { instructions: [], steps: [], error: e instanceof Error ? e.message : 'Compile error' };
  }

  // Execute with safety limit
  const labels = new Map<string, number>();
  instructions.forEach((inst, idx) => {
    if (inst.op === 'LAB' && typeof inst.arg === 'string') labels.set(inst.arg, idx);
  });

  const mem: Record<string, number> = { ...initialMem };
  const stack: number[] = [];
  const steps: VmStep[] = [
    {
      step: 0,
      pc: 0,
      executedText: 'START',
      stack: [],
      mem: { ...mem },
      note: 'Initial memory loaded before first instruction.'
    }
  ];

  let pc = 0;
  let guard = 0;
  while (pc < instructions.length && guard < 120) {
    guard++;
    const inst = instructions[pc];
    const execPc = pc;
    let note = '';
    let nextPc = pc + 1;

    switch (inst.op) {
      case 'LAB':
        note = `Label ${inst.arg}`;
        break;
      case 'SKIP':
        note = 'skip (no state change)';
        break;
      case 'PUSH_CONST':
        stack.push(Number(inst.arg));
        note = `Pushed constant ${inst.arg}`;
        break;
      case 'PUSH_MEM': {
        const key = String(inst.arg);
        const v = mem[key] ?? 0;
        if (mem[key] === undefined) mem[key] = 0;
        stack.push(v);
        note = `Read M[${key}] = ${v} onto stack`;
        break;
      }
      case 'POP_MEM': {
        const key = String(inst.arg);
        const v = stack.pop() ?? 0;
        mem[key] = v;
        note = `Popped ${v} into M[${key}]`;
        break;
      }
      case 'ADD':
      case 'SUB':
      case 'MUL':
      case 'LT':
      case 'GT':
      case 'LE':
      case 'GE':
      case 'EQ':
      case 'NE': {
        const b = stack.pop() ?? 0;
        const a = stack.pop() ?? 0;
        const res =
          inst.op === 'ADD'
            ? a + b
            : inst.op === 'SUB'
            ? a - b
            : inst.op === 'MUL'
            ? a * b
            : inst.op === 'LT'
            ? a < b ? 1 : 0
            : inst.op === 'GT'
            ? a > b ? 1 : 0
            : inst.op === 'LE'
            ? a <= b ? 1 : 0
            : inst.op === 'GE'
            ? a >= b ? 1 : 0
            : inst.op === 'EQ'
            ? a === b ? 1 : 0
            : a !== b ? 1 : 0;
        stack.push(res);
        note = `Computed ${a} ${inst.text} ${b} => ${res}`;
        break;
      }
      case 'NOT': {
        const v = stack.pop() ?? 0;
        const flipped = v === 0 ? 1 : 0;
        stack.push(flipped);
        note = `Flipped truth ${v} -> ${flipped}`;
        break;
      }
      case 'JZ': {
        const cond = stack.pop() ?? 0;
        if (cond === 0) {
          nextPc = labels.get(String(inst.arg)) ?? instructions.length;
          note = `Top is 0 (false): jumped to ${inst.arg}`;
        } else {
          note = `Top is ${cond} (true): fell through`;
        }
        break;
      }
      case 'JMP':
        nextPc = labels.get(String(inst.arg)) ?? instructions.length;
        note = `Unconditional jump to ${inst.arg}`;
        break;
    }

    steps.push({
      step: guard,
      pc: execPc,
      executedText: inst.text,
      stack: [...stack],
      mem: { ...mem },
      note
    });
    pc = nextPc;
  }

  if (guard >= 120) {
    steps.push({
      step: guard + 1,
      pc,
      executedText: 'HALT',
      stack: [...stack],
      mem: { ...mem },
      note: 'Safety limit (120 instructions) reached—check for an infinite loop!'
    });
  }

  return { instructions, steps };
}

/* -------------------------------------------------------------------------- */
/* Lab 6: Symbolic Backward Hoare Weakest Precondition Calculator             */
/* -------------------------------------------------------------------------- */
export interface WpTraceRow {
  afterAssertion: string;
  statement: string;
  beforeAssertion: string;
  ruleApplied: string;
}

/**
 * Substitutes identifier `target` with `(expr)` in predicate string respecting word boundaries.
 */
export function substituteVar(predicate: string, target: string, expr: string): string {
  const safeExpr = /^[A-Za-z0-9_]+$/.test(expr.trim()) ? expr.trim() : `(${expr.trim()})`;
  const re = new RegExp(`\\b${target}\\b`, 'g');
  return predicate.replace(re, safeExpr);
}

/**
 * Computes weakest precondition backward across semicolon/newline-separated assignments `v := e`,
 * and attempts clean linear algebraic simplification for single-inequality linear assertions!
 */
export function computeSymbolicWp(
  programText: string,
  postcondition: string
): { trace: WpTraceRow[]; finalWp: string; simplified: string | null; error?: string } {
  const stmts = programText
    .split(/[;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);
  if (stmts.length === 0) {
    return { trace: [], finalWp: postcondition, simplified: null, error: 'Enter at least one assignment like `x := x + 2`.' };
  }

  let cur = postcondition.trim();
  if (!cur) return { trace: [], finalWp: '', simplified: null, error: 'Enter a postcondition like `y > 12`.' };

  const trace: WpTraceRow[] = [];
  for (let idx = stmts.length - 1; idx >= 0; idx--) {
    const stmt = stmts[idx];
    const m = stmt.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*(?::=|=)\s*(.+)$/);
    if (!m) {
      return {
        trace,
        finalWp: cur,
        simplified: null,
        error: `Statement "${stmt}" must have form \`var := expr\` (or \`var = expr\`).`
      };
    }
    const lhs = m[1];
    const rhs = m[2];
    const nextPre = substituteVar(cur, lhs, rhs);
    trace.push({
      afterAssertion: cur,
      statement: `${lhs} := ${rhs}`,
      beforeAssertion: nextPre,
      ruleApplied: `P[${lhs} ← ${rhs}]`
    });
    cur = nextPre;
  }

  // Try to algebraically simplify single-variable linear inequality `expr OP const` if one variable appears
  const vars = Array.from(new Set((cur.match(/[A-Za-z_][A-Za-z0-9_]*/g) ?? [])));
  let simplified: string | null = null;
  if (vars.length === 1) {
    const vName = vars[0];
    const ineq = cur.match(/^(.+?)\s*(<=|>=|==|!=|<|>)\s*(.+)$/);
    if (ineq) {
      const [, lhsExpr, op, rhsExpr] = ineq;
      try {
        // Safe numeric probe for linear function f(v) = lhs - rhs = a*v + b
        const evalSide = (s: string, val: number) => {
          const exprClean = s.replace(new RegExp(`\\b${vName}\\b`, 'g'), `(${val})`);
          if (!/^[0-9+\-*/().\s]+$/.test(exprClean)) throw new Error('non-numeric');
          return Function(`"use strict"; return (${exprClean});`)() as number;
        };
        const f0 = evalSide(lhsExpr, 0) - evalSide(rhsExpr, 0);
        const f1 = evalSide(lhsExpr, 1) - evalSide(rhsExpr, 1);
        const f2 = evalSide(lhsExpr, 2) - evalSide(rhsExpr, 2);
        const slope = f1 - f0;
        if (Math.abs((f2 - f1) - slope) < 1e-9 && Math.abs(slope) > 1e-9) {
          let flippedOp = op;
          if (slope < 0) {
            flippedOp = op === '>' ? '<' : op === '<' ? '>' : op === '>=' ? '<=' : op === '<=' ? '>=' : op;
          }
          const bound = -f0 / slope;
          const boundStr = Number.isInteger(bound) ? String(bound) : Number(bound.toFixed(3)).toString();
          simplified = `${vName} ${flippedOp} ${boundStr}`;
        }
      } catch {
        // leave unsimplified when non-linear
      }
    }
  }

  return { trace, finalWp: cur, simplified };
}

/**
 * Evaluates a boolean condition + statement sequence concretely so users can probe initial states.
 */
export function runConcreteWpCheck(
  programText: string,
  postcondition: string,
  initVars: Record<string, number>
): { finalVars: Record<string, number>; postHolds: boolean | null; error?: string } {
  const vars = { ...initVars };
  const stmts = programText
    .split(/[;\n]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const evalMath = (expr: string, env: Record<string, number>): number => {
    const replaced = expr.replace(/\b[A-Za-z_][A-Za-z0-9_]*\b/g, (w) => String(env[w] ?? 0));
    if (!/^[0-9+\-*/().\s]+$/.test(replaced)) throw new Error(`Unsupported arithmetic in "${expr}"`);
    return Function(`"use strict"; return (${replaced});`)() as number;
  };

  try {
    for (const s of stmts) {
      const m = s.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*(?::=|=)\s*(.+)$/);
      if (!m) throw new Error(`Bad statement "${s}"`);
      vars[m[1]] = evalMath(m[2], vars);
    }
    const clauses = postcondition.split(/&&|∧/).map((c) => c.trim()).filter(Boolean);
    let allPass = true;
    for (const cl of clauses) {
      const m = cl.match(/^(.+?)\s*(<=|>=|==|!=|<>|<|>|=)\s*(.+)$/);
      if (!m) return { finalVars: vars, postHolds: null };
      const l = evalMath(m[1], vars);
      const r = evalMath(m[3], vars);
      const op = m[2];
      const ok =
        op === '<' ? l < r :
        op === '>' ? l > r :
        op === '<=' ? l <= r :
        op === '>=' ? l >= r :
        op === '==' || op === '=' ? l === r :
        l !== r;
      if (!ok) allPass = false;
    }
    return { finalVars: vars, postHolds: allPass };
  } catch (e) {
    return { finalVars: vars, postHolds: null, error: e instanceof Error ? e.message : 'Eval error' };
  }
}

/**
 * Evaluates a binary arithmetic parse tree when all leaves are numeric literals.
 */
export function evaluateNumericAst(node: DerivationTreeNode): number | null {
  if (node.children.length === 0) {
    return /^\d+(\.\d+)?$/.test(node.label) ? Number(node.label) : null;
  }
  if (node.children.length === 1) {
    return evaluateNumericAst(node.children[0]);
  }
  if (node.children.length === 3 && node.children[0].label === '(' && node.children[2].label === ')') {
    return evaluateNumericAst(node.children[1]);
  }
  if (node.children.length === 3) {
    const l = evaluateNumericAst(node.children[0]);
    const r = evaluateNumericAst(node.children[2]);
    if (l === null || r === null) return null;
    const op = node.children[1].label;
    if (op === '+') return l + r;
    if (op === '-') return l - r;
    if (op === '*') return l * r;
    if (op === '/') return r === 0 ? null : Number((l / r).toFixed(4));
    if (op === '**') return Math.pow(l, r);
  }
  return null;
}

/**
 * Verifies if a user's written precondition expression (e.g. `x > 4` or `2*x + 1 > 9`)
 * is logically equivalent to the expected precondition across sample domain values.
 */
export function verifyWpAnswer(
  userAnswer: string,
  expectedCanonical: string
): { valid: boolean; reason: string } {
  const cleanUser = userAnswer.trim().replace(/^\{|\}$/g, '').trim();
  const cleanExp = expectedCanonical.trim().replace(/^\{|\}$/g, '').trim();
  if (!cleanUser) {
    return { valid: false, reason: 'Enter your weakest precondition inequality first (e.g. x > 4).' };
  }

  const varsUser = Array.from(new Set(cleanUser.match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) ?? []));
  const varsExp = Array.from(new Set(cleanExp.match(/\b[A-Za-z_][A-Za-z0-9_]*\b/g) ?? []));
  if (varsExp.length !== 1 || varsUser.length !== 1 || varsUser[0] !== varsExp[0]) {
    return {
      valid: false,
      reason: `Expected an inequality in variable "${varsExp[0] ?? 'x'}" (e.g., ${cleanExp}).`
    };
  }

  const varName = varsExp[0];
  const parseClause = (expr: string) => {
    const m = expr.match(/^(.+?)\s*(<=|>=|==|!=|<>|<|>|=)\s*(.+)$/);
    if (!m) return null;
    return { left: m[1], op: m[2], right: m[3] };
  };

  const cU = parseClause(cleanUser);
  const cE = parseClause(cleanExp);
  if (!cU || !cE) {
    return { valid: false, reason: 'Use a comparison operator (<, <=, >, >=, ==).' };
  }

  const evalSide = (s: string, val: number) => {
    const replaced = s.replace(new RegExp(`\\b${varName}\\b`, 'g'), `(${val})`);
    if (!/^[0-9+\-*/().\s]+$/.test(replaced)) throw new Error('Invalid characters');
    return Function(`"use strict"; return (${replaced});`)() as number;
  };

  const evalCond = (c: { left: string; op: string; right: string }, val: number) => {
    const l = evalSide(c.left, val);
    const r = evalSide(c.right, val);
    if (c.op === '<') return l < r;
    if (c.op === '>') return l > r;
    if (c.op === '<=') return l <= r;
    if (c.op === '>=') return l >= r;
    if (c.op === '==' || c.op === '=') return Math.abs(l - r) < 1e-9;
    return Math.abs(l - r) >= 1e-9;
  };

  try {
    // Test integer & half-step boundary values from -25 to 25
    for (let t = -50; t <= 50; t++) {
      const val = t * 0.5;
      const uHolds = evalCond(cU, val);
      const eHolds = evalCond(cE, val);
      if (uHolds !== eHolds) {
        return {
          valid: false,
          reason: `Counterexample at ${varName} = ${val}: your answer gives ${uHolds}, but postcondition requires ${eHolds}.`
        };
      }
    }
    return { valid: true, reason: `Correct! Your precondition "${cleanUser}" matches the exact weakest precondition boundary.` };
  } catch {
    return { valid: false, reason: 'Could not evaluate your expression—check arithmetic syntax.' };
  }
}

