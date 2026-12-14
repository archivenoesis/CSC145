import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, SkipBack, SkipForward } from 'lucide-react';
import type { SimulationId } from '../../types';

interface InteractiveSimulationProps {
  simulationId: SimulationId;
}

interface SimStep {
  title: string;
  stateSummary: Record<string, string>;
  why: string;
}

const FETCH_EXECUTE_STEPS: SimStep[] = [
  {
    title: 'Stage 1: Initialize Program Counter (PC)',
    stateSummary: { PC: '0x100', Bus: 'Idle', IR: '—', Register_R1: '0', Mem_x: '5' },
    why: 'Before execution starts, the CPU points the Program Counter (PC) to the first instruction cell (`0x100`) stored in shared von Neumann memory.'
  },
  {
    title: 'Stage 2: Fetch Instruction Across Bus (Bottleneck)',
    stateSummary: { PC: '0x100', Bus: 'LOAD R1, [x] ← Memory', IR: 'LOAD R1, [x]', Register_R1: '0', Mem_x: '5' },
    why: 'The Control Unit pulls `LOAD R1, [x]` over the single memory-to-CPU bus. Because bus bandwidth lags CPU speed, fetching stalls the pipeline (von Neumann bottleneck).'
  },
  {
    title: 'Stage 3: Increment PC & Decode',
    stateSummary: { PC: '0x104', Bus: 'Idle', IR: 'Decoded: Load addr [x]', Register_R1: '0', Mem_x: '5' },
    why: 'The CPU advances PC to `0x104` BEFORE executing so control naturally proceeds sequentially, and decodes the opcode.'
  },
  {
    title: 'Stage 4: Execute LOAD & Fetch Data Word',
    stateSummary: { PC: '0x104', Bus: 'x (= 5) ← Memory', IR: 'ADD R1, 1 (next)', Register_R1: '5', Mem_x: '5' },
    why: 'Executing `LOAD` requires a second trip across the memory bus to read `x = 5` into `R1`, followed by ALU increment (`R1 = 6`) and `STORE [x], R1`—modeling imperative variable assignment.'
  }
];

const DERIVATION_STEPS_LEFTMOST: SimStep[] = [
  {
    title: 'Start Symbol',
    stateSummary: { Rule: 'Initial', Sentential_Form: '<expr>', Next_Target: '<expr>' },
    why: 'Every derivation begins at the start symbol `<expr>`, which holds lowest precedence (`+`, `-`).'
  },
  {
    title: 'Expand Leftmost Nonterminal `<expr>`',
    stateSummary: { Rule: '<expr> -> <expr> + <term>', Sentential_Form: '<expr> + <term>', Next_Target: 'Left <expr>' },
    why: 'Leftmost derivation always replaces the leftmost nonterminal first. Choosing `<expr> + <term>` places `+` high near the root.'
  },
  {
    title: 'Reduce Left `<expr>` -> `<term>` -> `<factor>` -> `A`',
    stateSummary: { Rule: '<expr> -> <term> -> <factor> -> A', Sentential_Form: 'A + <term>', Next_Target: '<term>' },
    why: 'Stepping down `<expr> -> <term> -> <factor> -> A` binds operand `A` cleanly as the left child of `+`.'
  },
  {
    title: 'Expand `<term>` -> `<term> * <factor>`',
    stateSummary: { Rule: '<term> -> <term> * <factor>', Sentential_Form: 'A + <term> * <factor>', Next_Target: '<term>' },
    why: 'Because `*` lives inside `<term>` (below `<expr>`), multiplication is pushed LOWER in the parse tree so `B * C` evaluates BEFORE adding `A`.'
  },
  {
    title: 'Resolve Remaining Leaves `B` and `C`',
    stateSummary: { Rule: '<term> -> <factor> -> B; <factor> -> C', Sentential_Form: 'A + B * C', Next_Target: 'Complete Sentence' },
    why: 'No nonterminals remain. The finished parse tree guarantees `A + (B * C)` unconditionally without any ambiguity.'
  }
];

const ATTRIBUTE_STEPS_VALID: SimStep[] = [
  {
    title: '1. Parse Tree Built (Context-Free Syntax)',
    stateSummary: { Node: '<assign>', LHS_Var: 'A (declared real)', RHS_Expr: 'A + B', Status: '● UNDECORATED' },
    why: 'The parser builds the tree for `A = A + B`, unaware of variable types yet because BNF only checks structure.'
  },
  {
    title: '2. Intrinsic Leaf Lookups (Symbol Table)',
    stateSummary: { Node: 'Leaves A, A, B', LHS_Var: 'real', RHS_Expr: 'A: real, B: int', Status: '● INTRINSIC LOADED' },
    why: 'Intrinsic attributes query the compiler’s Symbol Table at the leaves (`A` is `real`, `B` is `int`).'
  },
  {
    title: '3. Inherited `expected_type` Flows Down/Across',
    stateSummary: { Node: '<expr>.expected_type', LHS_Var: 'real', RHS_Expr: 'expected_type <- real', Status: '● INHERITED' },
    why: 'Rule 1 passes `<var>.actual_type` (`real`) sideways/downward into `<expr>.expected_type` so the RHS knows what type the target requires.'
  },
  {
    title: '4. Synthesized `actual_type` & Predicate Verification',
    stateSummary: { Node: '<expr>.actual_type', LHS_Var: 'real', RHS_Expr: 'actual_type = real (real + int)', Status: '● PREDICATE PASS (real == real)' },
    why: 'Rule 2 synthesizes `actual_type = real` bottom-up because one operand (`A`) is `real`. Predicate `actual_type == expected_type` evaluates TRUE!'
  }
];

const ATTRIBUTE_STEPS_ERROR: SimStep[] = [
  {
    title: '1. Parse Tree Built (Valid Syntax)',
    stateSummary: { Node: '<assign>', LHS_Var: 'A (declared int!)', RHS_Expr: 'A + B', Status: '● UNDECORATED' },
    why: 'Syntactically `A = A + B` is identical—only static semantic attributes detect the type mismatch.'
  },
  {
    title: '2. Intrinsic Leaf Lookups (Symbol Table)',
    stateSummary: { Node: 'Leaves A, A, B', LHS_Var: 'int', RHS_Expr: 'A: int, B: real', Status: '● INTRINSIC LOADED' },
    why: 'Suppose instead `A` was declared `int` and `B` was declared `real`.'
  },
  {
    title: '3. Inherited `expected_type` Propagated',
    stateSummary: { Node: '<expr>.expected_type', LHS_Var: 'int', RHS_Expr: 'expected_type <- int', Status: '● INHERITED' },
    why: 'LHS target `A` (`int`) forces `<expr>.expected_type = int`.'
  },
  {
    title: '4. Synthesized `actual_type` & Predicate Rejection',
    stateSummary: { Node: '<expr>.actual_type', LHS_Var: 'int', RHS_Expr: 'actual_type = real', Status: '▲ TYPE ERROR (real != int)' },
    why: 'Adding `int + real` synthesizes `actual_type = real`. Predicate `real == int` FAILS static semantic checking (illegal narrowing assignment)!'
  }
];

const WP_LOOP_STEPS: SimStep[] = [
  {
    title: '1. Setup & Invariant Choice: `while y <> x do y = y + 1`',
    stateSummary: { Postcondition_Q: 'y == x', Candidate_I: 'y <= x', Guard_B: 'y <> x', Body_S: 'y := y + 1' },
    why: 'Because `y` only increments by `+1` each iteration, `y` can only reach `x` if `y` starts `<= x`. Choose Loop Invariant `I = (y <= x)`.'
  },
  {
    title: '2. Check Exit Guarantee: `(I ∧ ¬B) ⇒ Q`',
    stateSummary: { Invariant_I: 'y <= x', Negated_Guard: 'y == x', Combined: 'y <= x ∧ y == x', Result: '● IMPLIES y == x' },
    why: 'When the loop exits (`¬B` means `y == x`), combining `I` with `¬B` trivially implies postcondition `Q` (`y == x`).'
  },
  {
    title: '3. Check Body Preservation: `{I ∧ B} y := y + 1 {I}`',
    stateSummary: { WP_of_Body: '(y + 1) <= x  ≡  y < x', I_and_B: 'y <= x ∧ y <> x  ≡  y < x', Match: '● EXACT MATCH' },
    why: 'Using Hoare’s Assignment Axiom backwards on `{y <= x}` gives `y + 1 <= x` (`y < x`), which matches `I ∧ B` (`y <= x ∧ y != x`) identically!'
  },
  {
    title: '4. Initialization `P ⇒ I` & Termination Check',
    stateSummary: { Weakest_Pre: 'P = (y <= x)', Variant: 'x - y >= 0 decreases by 1', Verdict: '● TOTAL CORRECTNESS PROVEN' },
    why: 'With `P = (y <= x)`, `P ⇒ I` holds initially and `(x - y)` shrinks by 1 every iteration toward 0, proving BOTH partial correctness and termination `[y <= x] loop [y == x]`.'
  }
];

export const InteractiveSimulation: React.FC<InteractiveSimulationProps> = ({ simulationId }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [attrScenario, setAttrScenario] = useState<'valid' | 'error'>('valid');

  const steps: SimStep[] =
    simulationId === 'fetch-execute-sim'
      ? FETCH_EXECUTE_STEPS
      : simulationId === 'derivation-parse-sim'
      ? DERIVATION_STEPS_LEFTMOST
      : simulationId === 'attribute-decorator-sim'
      ? attrScenario === 'valid'
        ? ATTRIBUTE_STEPS_VALID
        : ATTRIBUTE_STEPS_ERROR
      : WP_LOOP_STEPS;

  const title =
    simulationId === 'fetch-execute-sim'
      ? 'Interactive Simulation: von Neumann Fetch-Execute Cycle'
      : simulationId === 'derivation-parse-sim'
      ? 'Interactive Simulation: Leftmost Derivation & Precedence Tree (A + B * C)'
      : simulationId === 'attribute-decorator-sim'
      ? 'Interactive Simulation: Attribute Grammar Decorator (A = A + B)'
      : 'Interactive Simulation: Hoare Loop Invariant Proof Tracer';

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev + 1 >= steps.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1800);
    return () => window.clearInterval(timer);
  }, [playing, steps.length]);

  const current = steps[Math.min(stepIdx, steps.length - 1)];

  return (
    <div className="my-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] overflow-hidden shadow-xs">
      <div className="px-4 py-3 border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#141517] flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Interactive Step Visualizer
          </p>
          <h4 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">{title}</h4>
        </div>
        {simulationId === 'attribute-decorator-sim' && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setAttrScenario('valid');
                setStepIdx(0);
                setPlaying(false);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                attrScenario === 'valid'
                  ? 'bg-emerald-600 text-white'
                  : 'bg-neutral-200 dark:bg-[#242528] text-neutral-700 dark:text-neutral-300'
              }`}
            >
              Case 1: A: real, B: int
            </button>
            <button
              type="button"
              onClick={() => {
                setAttrScenario('error');
                setStepIdx(0);
                setPlaying(false);
              }}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                attrScenario === 'error'
                  ? 'bg-rose-600 text-white'
                  : 'bg-neutral-200 dark:bg-[#242528] text-neutral-700 dark:text-neutral-300'
              }`}
            >
              Case 2: A: int, B: real
            </button>
          </div>
        )}
      </div>

      {/* Stage */}
      <div className="p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
        <div className="lg:col-span-7 rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/70 dark:bg-[#111214] p-4">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400 tabular-nums">
              Step {stepIdx + 1} of {steps.length}
            </span>
            <div className="flex gap-1">
              {steps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    setPlaying(false);
                    setStepIdx(i);
                  }}
                  aria-label={`Jump to step ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    i === stepIdx ? 'w-6 bg-neutral-900 dark:bg-neutral-100' : 'w-2 bg-neutral-300 dark:bg-neutral-700'
                  }`}
                />
              ))}
            </div>
          </div>
          <h5 className="text-base font-semibold text-neutral-900 dark:text-neutral-100 mb-3">{current.title}</h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {Object.entries(current.stateSummary).map(([k, v]) => {
              const isError = v.includes('ERROR');
              const isPass = v.includes('PASS') || v.includes('PROVEN') || v.includes('MATCH') || v.includes('IMPLIES');
              return (
                <div
                  key={k}
                  className={`rounded-lg border px-3 py-2 ${
                    isError
                      ? 'border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40'
                      : isPass
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40'
                      : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c]'
                  }`}
                >
                  <div className="text-[11px] font-medium text-neutral-500 dark:text-neutral-400 font-mono">
                    {k.replace(/_/g, ' ')}
                  </div>
                  <div className="text-xs sm:text-sm font-semibold font-mono text-neutral-900 dark:text-neutral-100 mt-0.5 break-words">
                    {v}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Control & Concept Deck */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-4">
          <div className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#141517] p-4">
            <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1.5">
              Why This Transition Occurred
            </div>
            <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">{current.why}</p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((s) => Math.max(0, s - 1));
              }}
              disabled={stepIdx === 0}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#242528] text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-[#2f3034] disabled:opacity-40 whitespace-nowrap"
            >
              <SkipBack className="w-3.5 h-3.5" /> Prev
            </button>
            <button
              type="button"
              onClick={() => {
                if (stepIdx >= steps.length - 1) setStepIdx(0);
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neutral-900 dark:bg-neutral-100 hover:opacity-90 text-white dark:text-neutral-950 text-xs font-semibold whitespace-nowrap"
            >
              {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              {playing ? 'Pause' : 'Play'}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((s) => Math.min(steps.length - 1, s + 1));
              }}
              disabled={stepIdx >= steps.length - 1}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#242528] text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-[#2f3034] disabled:opacity-40 whitespace-nowrap"
            >
              Step <SkipForward className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx(0);
              }}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-[#242528] text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-[#2f3034] whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
