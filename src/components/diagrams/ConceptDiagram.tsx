import React from 'react';
import type { DiagramId } from '../../types';

interface ConceptDiagramProps {
  diagramId: DiagramId;
  caption?: string;
}

export const ConceptDiagram: React.FC<ConceptDiagramProps> = ({ diagramId, caption }) => {
  return (
    <figure className="my-6 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#18181a] p-4 sm:p-5 overflow-hidden">
      <div className="w-full overflow-x-auto">
        {diagramId === 'eval-criteria-triangle' && <EvalCriteriaSvg />}
        {diagramId === 'von-neumann' && <VonNeumannSvg />}
        {diagramId === 'compilation-pipeline' && <CompilationPipelineSvg />}
        {diagramId === 'lisp-list-nodes' && <LispListNodesSvg />}
        {diagramId === 'language-genealogy' && <LanguageGenealogySvg />}
        {diagramId === 'chomsky-hierarchy' && <ChomskyHierarchySvg />}
        {diagramId === 'precedence-parse-tree' && <PrecedenceParseTreeSvg />}
        {diagramId === 'dangling-else-trees' && <DanglingElseSvg />}
        {diagramId === 'decorated-attribute-tree' && <DecoratedAttributeTreeSvg />}
        {diagramId === 'operational-stack-machine' && <OperationalStackMachineSvg />}
        {diagramId === 'axiomatic-hoare-loop' && <AxiomaticHoareLoopSvg />}
      </div>
      {caption && (
        <figcaption className="mt-3 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

const EvalCriteriaSvg: React.FC = () => (
  <svg viewBox="0 0 760 250" className="w-full min-w-[540px] h-auto text-neutral-800 dark:text-neutral-100" role="img" aria-label="Sebesta Table 1.1 Evaluation Criteria Matrix">
    <text x="380" y="24" textAnchor="middle" className="fill-current font-semibold text-[13px]">Sebesta Table 1.1: Language Characteristics vs. Evaluation Criteria</text>

    {/* 4 Shared Characteristics */}
    <rect x="24" y="46" width="218" height="178" rx="10" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="1.4" />
    <text x="133" y="68" textAnchor="middle" className="fill-current font-semibold text-[12px]">Shared Core (All 3 Criteria)</text>
    {['1. Overall Simplicity', '2. Orthogonality', '3. Data Types', '4. Syntax Design'].map((item, i) => (
      <g key={item}>
        <rect x="38" y={84 + i * 32} width="190" height="24" rx="6" className="fill-white dark:fill-[#141416] stroke-neutral-200 dark:stroke-neutral-700" />
        <text x="133" y={100 + i * 32} textAnchor="middle" className="fill-current text-[11px]">{item}</text>
      </g>
    ))}

    {/* Readability / Writability / Reliability Pillars */}
    <rect x="272" y="46" width="144" height="178" rx="10" className="fill-emerald-50/70 dark:fill-emerald-950/25 stroke-emerald-300 dark:stroke-emerald-800" strokeWidth="1.4" />
    <text x="344" y="68" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 font-semibold text-[12px]">Readability</text>
    <text x="344" y="96" textAnchor="middle" className="fill-neutral-600 dark:fill-neutral-300 text-[10px]">Uses only the 4</text>
    <text x="344" y="112" textAnchor="middle" className="fill-neutral-600 dark:fill-neutral-300 text-[10px]">Shared Core traits</text>
    <rect x="286" y="138" width="116" height="68" rx="8" className="fill-white/90 dark:fill-[#141416] stroke-emerald-200 dark:stroke-emerald-900" />
    <text x="344" y="162" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 font-semibold text-[10px]">Post-1970s Priority</text>
    <text x="344" y="178" textAnchor="middle" className="fill-neutral-600 dark:fill-neutral-400 text-[10px]">Maintenance = 2–4x</text>
    <text x="344" y="192" textAnchor="middle" className="fill-neutral-600 dark:fill-neutral-400 text-[10px]">development cost</text>

    <rect x="434" y="46" width="144" height="178" rx="10" className="fill-amber-50/70 dark:fill-amber-950/25 stroke-amber-300 dark:stroke-amber-800" strokeWidth="1.4" />
    <text x="506" y="68" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 font-semibold text-[12px]">Writability (+2)</text>
    <rect x="448" y="88" width="116" height="44" rx="7" className="fill-white/90 dark:fill-[#141416] stroke-amber-200 dark:stroke-amber-900" />
    <text x="506" y="107" textAnchor="middle" className="fill-current font-medium text-[10px]">Support for</text>
    <text x="506" y="121" textAnchor="middle" className="fill-current font-medium text-[10px]">Abstraction</text>
    <rect x="448" y="144" width="116" height="44" rx="7" className="fill-white/90 dark:fill-[#141416] stroke-amber-200 dark:stroke-amber-900" />
    <text x="506" y="165" textAnchor="middle" className="fill-current font-medium text-[10px]">Expressivity</text>
    <text x="506" y="179" textAnchor="middle" className="fill-neutral-500 text-[9px]">(Also aids Reliability)</text>

    <rect x="596" y="46" width="144" height="178" rx="10" className="fill-rose-50/70 dark:fill-rose-950/25 stroke-rose-300 dark:stroke-rose-800" strokeWidth="1.4" />
    <text x="668" y="68" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 font-semibold text-[12px]">Reliability (+3)</text>
    {['Type Checking', 'Exception Handling', 'Restricted Aliasing'].map((item, i) => (
      <g key={item}>
        <rect x="610" y={88 + i * 40} width="116" height="30" rx="7" className="fill-white/90 dark:fill-[#141416] stroke-rose-200 dark:stroke-rose-900" />
        <text x="668" y={107 + i * 40} textAnchor="middle" className="fill-current font-medium text-[10px]">{item}</text>
      </g>
    ))}
  </svg>
);

const VonNeumannSvg: React.FC = () => (
  <svg viewBox="0 0 760 270" className="w-full min-w-[540px] h-auto text-neutral-800 dark:text-neutral-100" role="img" aria-label="von Neumann Computer Architecture">
    <defs>
      <marker id="vn-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
        <path d="M0,0 L8,4 L0,8 Z" className="fill-amber-600 dark:fill-amber-400" />
      </marker>
    </defs>
    <rect x="24" y="28" width="220" height="210" rx="12" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="1.5" />
    <text x="134" y="54" textAnchor="middle" className="fill-current font-semibold text-[13px]">Main Memory (RAM)</text>
    <rect x="44" y="72" width="180" height="68" rx="8" className="fill-white dark:fill-[#141416] stroke-neutral-300 dark:stroke-neutral-700" />
    <text x="134" y="96" textAnchor="middle" className="fill-current font-medium text-[12px]">Program Instructions</text>
    <text x="134" y="116" textAnchor="middle" className="fill-neutral-500 dark:fill-neutral-400 text-[11px] font-mono">LOAD · ADD · STORE</text>
    <rect x="44" y="154" width="180" height="68" rx="8" className="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-300 dark:stroke-emerald-800" />
    <text x="134" y="178" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-medium text-[12px]">Program Data (Cells)</text>
    <text x="134" y="198" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[11px] font-mono">x = 5 · sum = 12</text>

    <line x1="252" y1="108" x2="492" y2="108" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" markerEnd="url(#vn-arrow)" />
    <line x1="492" y1="164" x2="252" y2="164" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" markerEnd="url(#vn-arrow)" />
    <rect x="286" y="119" width="174" height="34" rx="6" className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-400 dark:stroke-amber-700" />
    <text x="373" y="135" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 font-semibold text-[11px]">von Neumann Bottleneck</text>
    <text x="373" y="148" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px]">Single word-at-a-time bus</text>

    <rect x="500" y="28" width="236" height="210" rx="12" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="1.5" />
    <text x="618" y="54" textAnchor="middle" className="fill-current font-semibold text-[13px]">Central Processing Unit (CPU)</text>
    <rect x="520" y="72" width="196" height="68" rx="8" className="fill-white dark:fill-[#141416] stroke-neutral-300 dark:stroke-neutral-700" />
    <text x="618" y="96" textAnchor="middle" className="fill-current font-medium text-[12px]">Control Unit &amp; PC</text>
    <text x="618" y="116" textAnchor="middle" className="fill-neutral-500 dark:fill-neutral-400 text-[11px]">Fetch → Increment → Decode</text>
    <rect x="520" y="154" width="196" height="68" rx="8" className="fill-white dark:fill-[#141416] stroke-neutral-300 dark:stroke-neutral-700" />
    <text x="618" y="178" textAnchor="middle" className="fill-current font-medium text-[12px]">Arithmetic Logic Unit (ALU)</text>
    <text x="618" y="198" textAnchor="middle" className="fill-neutral-500 dark:fill-neutral-400 text-[11px]">Registers · Execution</text>
  </svg>
);

const CompilationPipelineSvg: React.FC = () => (
  <svg viewBox="0 0 780 280" className="w-full min-w-[580px] h-auto text-neutral-800 dark:text-neutral-100" role="img" aria-label="Compilation Pipeline and Symbol Table">
    <defs>
      <marker id="cp-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" className="fill-neutral-500 dark:fill-neutral-400" />
      </marker>
    </defs>
    {[
      { x: 14, label: 'Source', sub: 'High-Level' },
      { x: 118, label: 'Lexical', sub: 'Tokens' },
      { x: 222, label: 'Syntax', sub: 'Parse Tree' },
      { x: 326, label: 'Interm. +', sub: 'Semantics' },
      { x: 430, label: 'Optimizer', sub: 'Optional' },
      { x: 534, label: 'Code Gen', sub: 'Obj Code' },
      { x: 638, label: 'Linker', sub: '+ Libraries' }
    ].map((box, idx) => (
      <g key={box.label}>
        <rect
          x={box.x}
          y="34"
          width="90"
          height="58"
          rx="8"
          className={
            idx === 2
              ? 'fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500'
              : 'fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700'
          }
          strokeWidth="1.5"
        />
        <text x={box.x + 45} y="58" textAnchor="middle" className="fill-current font-semibold text-[11px]">{box.label}</text>
        <text x={box.x + 45} y="75" textAnchor="middle" className="fill-neutral-500 dark:fill-neutral-400 text-[10px]">{box.sub}</text>
        {idx < 6 && (
          <line x1={box.x + 90} y1="63" x2={box.x + 104} y2="63" className="stroke-neutral-400" strokeWidth="1.5" markerEnd="url(#cp-arrow)" />
        )}
      </g>
    ))}
    <rect x="638" y="122" width="126" height="44" rx="8" className="fill-emerald-50 dark:fill-emerald-950/40 stroke-emerald-500" strokeWidth="1.5" />
    <text x="701" y="142" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-semibold text-[11px]">Executable Image</text>
    <text x="701" y="156" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px]">Load Module</text>
    <line x1="683" y1="92" x2="683" y2="120" className="stroke-neutral-400" strokeWidth="1.5" markerEnd="url(#cp-arrow)" />

    <rect x="130" y="128" width="430" height="42" rx="8" className="fill-amber-50 dark:fill-amber-950/35 stroke-amber-400 dark:stroke-amber-700" strokeWidth="1.5" />
    <text x="345" y="148" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 font-semibold text-[12px]">Symbol Table (Types, Scopes &amp; Identifier Attributes)</text>
    <text x="345" y="162" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px]">Shared across Lexical, Syntax, Semantic, Optimization &amp; Code Generation</text>
    {[163, 267, 371, 475, 579].map((cx) => (
      <line key={cx} x1={cx} y1="92" x2={cx > 560 ? 545 : cx} y2="128" className="stroke-amber-400 dark:stroke-amber-700" strokeDasharray="4 3" strokeWidth="1.3" />
    ))}

    <rect x="14" y="196" width="366" height="66" rx="10" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700" />
    <text x="197" y="218" textAnchor="middle" className="fill-current font-semibold text-[11px]">Pure Interpretation (10–100x slower)</text>
    <text x="197" y="236" textAnchor="middle" className="fill-neutral-500 dark:fill-neutral-400 text-[10px]">Source → Software Interpreter (re-decodes on every loop pass)</text>
    <text x="197" y="251" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px]">Easy source debugging · High memory footprint</text>

    <rect x="398" y="196" width="366" height="66" rx="10" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700" />
    <text x="581" y="218" textAnchor="middle" className="fill-current font-semibold text-[11px]">Hybrid + JIT (Java JVM / .NET CLR)</text>
    <text x="581" y="236" textAnchor="middle" className="fill-neutral-600 dark:fill-neutral-300 text-[10px]">Source → Bytecode (decoded once) → Interpreter + Runtime JIT</text>
    <text x="581" y="251" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px]">Portable intermediate code + near-native hot methods</text>
  </svg>
);

const LispListNodesSvg: React.FC = () => (
  <svg viewBox="0 0 680 220" className="w-full min-w-[480px] h-auto text-neutral-800 dark:text-neutral-100" role="img" aria-label="LISP internal linked list representation">
    <defs>
      <marker id="lisp-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" className="fill-emerald-600 dark:fill-emerald-400" />
      </marker>
    </defs>
    <text x="340" y="26" textAnchor="middle" className="fill-current font-semibold text-[13px] font-mono">Internal Cons-Cell List Structure for (A (B C) D)</text>
    {[80, 260, 460].map((x, idx) => (
      <g key={x}>
        <rect x={x} y="54" width="90" height="42" rx="6" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-400 dark:stroke-neutral-600" strokeWidth="1.5" />
        <line x1={x + 45} y1="54" x2={x + 45} y2="96" className="stroke-neutral-400 dark:stroke-neutral-600" strokeWidth="1.5" />
        <text x={x + 22} y="47" textAnchor="middle" className="fill-neutral-400 text-[9px] font-mono">CAR</text>
        <text x={x + 67} y="47" textAnchor="middle" className="fill-neutral-400 text-[9px] font-mono">CDR</text>
        {idx < 2 ? (
          <line x1={x + 67} y1="75" x2={idx === 0 ? 258 : 458} y2="75" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd="url(#lisp-arrow)" />
        ) : (
          <text x={x + 67} y="80" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[11px] font-semibold">NIL</text>
        )}
      </g>
    ))}
    <line x1="102" y1="82" x2="102" y2="142" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd="url(#lisp-arrow)" />
    <circle cx="102" cy="166" r="21" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-500" strokeWidth="1.5" />
    <text x="102" y="171" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-mono font-bold text-[14px]">A</text>

    <line x1="482" y1="82" x2="482" y2="142" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd="url(#lisp-arrow)" />
    <circle cx="482" cy="166" r="21" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-500" strokeWidth="1.5" />
    <text x="482" y="171" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 font-mono font-bold text-[14px]">D</text>

    <line x1="282" y1="82" x2="282" y2="124" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd="url(#lisp-arrow)" />
    <rect x="237" y="126" width="82" height="36" rx="6" className="fill-neutral-50 dark:fill-[#222326] stroke-emerald-500" strokeWidth="1.5" />
    <line x1="278" y1="126" x2="278" y2="162" className="stroke-emerald-500" strokeWidth="1.5" />
    <line x1="298" y1="144" x2="348" y2="144" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd="url(#lisp-arrow)" />

    <rect x="350" y="126" width="82" height="36" rx="6" className="fill-neutral-50 dark:fill-[#222326] stroke-emerald-500" strokeWidth="1.5" />
    <line x1="391" y1="126" x2="391" y2="162" className="stroke-emerald-500" strokeWidth="1.5" />
    <text x="411" y="149" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono text-[10px] font-semibold">NIL</text>

    <text x="257" y="198" textAnchor="middle" className="fill-current font-mono font-bold text-[13px]">B</text>
    <line x1="257" y1="152" x2="257" y2="180" className="stroke-emerald-500" strokeWidth="1.4" />
    <text x="370" y="198" textAnchor="middle" className="fill-current font-mono font-bold text-[13px]">C</text>
    <line x1="370" y1="152" x2="370" y2="180" className="stroke-emerald-500" strokeWidth="1.4" />
  </svg>
);

const LanguageGenealogySvg: React.FC = () => (
  <svg viewBox="0 0 780 300" className="w-full min-w-[560px] h-auto text-neutral-800 dark:text-neutral-100" role="img" aria-label="Genealogy of Major Programming Languages">
    <defs>
      <marker id="gen-arrow" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
        <path d="M0,0 L6,3 L0,6 Z" className="fill-neutral-400" />
      </marker>
    </defs>
    {[
      [90, 56, 90, 108],
      [250, 56, 250, 108],
      [270, 56, 410, 108],
      [270, 56, 560, 108],
      [430, 56, 430, 108],
      [590, 56, 680, 108],
      [250, 146, 200, 198],
      [250, 146, 330, 198],
      [410, 146, 330, 198],
      [560, 146, 480, 198],
      [330, 236, 330, 256],
      [480, 236, 480, 256],
      [360, 217, 620, 217],
      [490, 266, 620, 266]
    ].map(([x1, y1, x2, y2], idx) => (
      <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} className="stroke-neutral-400 dark:stroke-neutral-600" strokeWidth="1.4" markerEnd="url(#gen-arrow)" />
    ))}

    {[
      { x: 35, y: 18, w: 110, label: 'Fortran I (1957)', tone: 'neutral' },
      { x: 195, y: 18, w: 110, label: 'ALGOL 60', tone: 'neutral' },
      { x: 375, y: 18, w: 110, label: 'LISP (1959)', tone: 'emerald' },
      { x: 535, y: 18, w: 110, label: 'COBOL (1960)', tone: 'amber' },

      { x: 35, y: 110, w: 110, label: 'Fortran 77–08', tone: 'neutral' },
      { x: 190, y: 110, w: 120, label: 'Pascal / Ada', tone: 'neutral' },
      { x: 355, y: 110, w: 110, label: 'Scheme / ML', tone: 'emerald' },
      { x: 505, y: 110, w: 115, label: 'SIMULA 67', tone: 'neutral' },
      { x: 640, y: 110, w: 110, label: 'PL/I (1964)', tone: 'neutral' },

      { x: 145, y: 200, w: 110, label: 'C (1972)', tone: 'amber' },
      { x: 275, y: 200, w: 110, label: 'Smalltalk-80', tone: 'neutral' },
      { x: 425, y: 200, w: 110, label: 'C++ (1984)', tone: 'amber' },
      { x: 622, y: 200, w: 130, label: 'Python / Ruby', tone: 'emerald' },

      { x: 275, y: 256, w: 110, label: 'Objective-C', tone: 'neutral' },
      { x: 425, y: 256, w: 110, label: 'Java (1995)', tone: 'neutral' },
      { x: 622, y: 256, w: 130, label: 'C# (.NET 2002)', tone: 'neutral' }
    ].map((node) => {
      const cls =
        node.tone === 'emerald'
          ? 'fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-400 dark:stroke-emerald-700'
          : node.tone === 'amber'
          ? 'fill-amber-50 dark:fill-amber-950/35 stroke-amber-400 dark:stroke-amber-700'
          : 'fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700';
      return (
        <g key={node.label}>
          <rect x={node.x} y={node.y} width={node.w} height="36" rx="8" className={cls} strokeWidth="1.4" />
          <text x={node.x + node.w / 2} y={node.y + 22} textAnchor="middle" className="fill-current font-medium text-[11px]">
            {node.label}
          </text>
        </g>
      );
    })}
  </svg>
);

const ChomskyHierarchySvg: React.FC = () => (
  <svg viewBox="0 0 760 230" className="w-full min-w-[540px] h-auto text-neutral-800 dark:text-neutral-100" role="img" aria-label="Chomsky Hierarchy and Recognizer vs Generator">
    <defs>
      <marker id="ch-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" className="fill-neutral-500" />
      </marker>
    </defs>
    {/* Nested ellipses on left */}
    <rect x="20" y="20" width="350" height="190" rx="18" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="1.4" />
    <text x="195" y="42" textAnchor="middle" className="fill-neutral-500 dark:fill-neutral-400 text-[11px] font-semibold">Type 0: Unrestricted (Turing Machines)</text>

    <rect x="44" y="54" width="302" height="142" rx="14" className="fill-white dark:fill-[#18181a] stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="1.4" />
    <text x="195" y="74" textAnchor="middle" className="fill-neutral-500 dark:fill-neutral-400 text-[11px] font-semibold">Type 1: Context-Sensitive</text>

    <rect x="68" y="86" width="254" height="96" rx="12" className="fill-emerald-50/70 dark:fill-emerald-950/30 stroke-emerald-500" strokeWidth="1.6" />
    <text x="195" y="106" textAnchor="middle" className="fill-emerald-800 dark:fill-emerald-300 text-[11px] font-semibold">Type 2: Context-Free (BNF / EBNF)</text>

    <rect x="96" y="118" width="198" height="50" rx="10" className="fill-amber-50/80 dark:fill-amber-950/35 stroke-amber-500" strokeWidth="1.5" />
    <text x="195" y="141" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-semibold">Type 3: Regular (Lexemes)</text>
    <text x="195" y="157" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px]">Scanners / Tokenizers</text>

    {/* Generator vs Recognizer on right */}
    <rect x="410" y="24" width="326" height="84" rx="12" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700" />
    <text x="573" y="47" textAnchor="middle" className="fill-current font-semibold text-[12px]">Language Generator (BNF / CFG)</text>
    <text x="573" y="67" textAnchor="middle" className="fill-neutral-600 dark:fill-neutral-300 text-[11px] font-mono">Start Symbol S  ⇒  Valid Sentences of L</text>
    <text x="573" y="87" textAnchor="middle" className="fill-neutral-500 text-[10px]">Produces legal sentences from rules</text>

    <rect x="410" y="126" width="326" height="84" rx="12" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700" />
    <text x="573" y="149" textAnchor="middle" className="fill-current font-semibold text-[12px]">Language Recognizer (Compiler Parser)</text>
    <text x="573" y="169" textAnchor="middle" className="fill-neutral-600 dark:fill-neutral-300 text-[11px] font-mono">Any Input String  →  Accept (in L) / Reject</text>
    <text x="573" y="189" textAnchor="middle" className="fill-neutral-500 text-[10px]">Validates token streams &amp; builds parse trees</text>
  </svg>
);

const PrecedenceParseTreeSvg: React.FC = () => (
  <svg viewBox="0 0 760 280" className="w-full min-w-[540px] h-auto text-neutral-800 dark:text-neutral-100" role="img" aria-label="Ambiguous vs Unambiguous Operator Precedence Parse Tree">
    <text x="170" y="24" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-semibold text-[12px]">Ambiguous Tree: (A + B) * C (Wrong!)</text>
    <line x1="170" y1="54" x2="110" y2="112" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="170" y1="54" x2="170" y2="112" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="170" y1="54" x2="230" y2="112" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="110" y1="138" x2="60" y2="196" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="110" y1="138" x2="110" y2="196" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="110" y1="138" x2="160" y2="196" className="stroke-neutral-400" strokeWidth="1.5" />
    <circle cx="170" cy="48" r="16" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-400" />
    <text x="170" y="52" textAnchor="middle" className="fill-current font-mono text-[11px]">&lt;E&gt;</text>
    <circle cx="110" cy="126" r="16" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-400" />
    <text x="110" y="130" textAnchor="middle" className="fill-current font-mono text-[11px]">&lt;E&gt;</text>
    <text x="170" y="130" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono font-bold text-[15px]">*</text>
    <text x="230" y="130" textAnchor="middle" className="fill-current font-mono font-bold text-[13px]">C</text>
    <text x="60" y="214" textAnchor="middle" className="fill-current font-mono font-bold text-[13px]">A</text>
    <text x="110" y="214" textAnchor="middle" className="fill-rose-600 dark:fill-rose-400 font-mono font-bold text-[15px]">+</text>
    <text x="160" y="214" textAnchor="middle" className="fill-current font-mono font-bold text-[13px]">B</text>

    <line x1="340" y1="18" x2="340" y2="262" className="stroke-neutral-200 dark:stroke-neutral-700" strokeDasharray="4 4" />

    <text x="550" y="24" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 font-semibold text-[12px]">Stratified Unambiguous Tree: A + (B * C)</text>
    <line x1="550" y1="54" x2="465" y2="106" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="550" y1="54" x2="550" y2="106" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="550" y1="54" x2="635" y2="106" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="465" y1="132" x2="465" y2="184" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="465" y1="208" x2="465" y2="246" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="635" y1="132" x2="580" y2="184" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="635" y1="132" x2="635" y2="184" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="635" y1="132" x2="690" y2="184" className="stroke-neutral-400" strokeWidth="1.5" />

    <rect x="520" y="34" width="60" height="24" rx="6" className="fill-neutral-100 dark:fill-[#222326] stroke-neutral-400" />
    <text x="550" y="50" textAnchor="middle" className="fill-current font-mono text-[11px]">&lt;expr&gt;</text>

    <rect x="435" y="106" width="60" height="24" rx="6" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-400" />
    <text x="465" y="122" textAnchor="middle" className="fill-current font-mono text-[11px]">&lt;term&gt;</text>
    <text x="550" y="124" textAnchor="middle" className="fill-amber-600 dark:fill-amber-400 font-mono font-bold text-[15px]">+</text>
    <rect x="605" y="106" width="60" height="24" rx="6" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-500" />
    <text x="635" y="122" textAnchor="middle" className="fill-current font-mono text-[11px]">&lt;term&gt;</text>

    <rect x="432" y="184" width="66" height="24" rx="6" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-400" />
    <text x="465" y="200" textAnchor="middle" className="fill-current font-mono text-[10px]">&lt;factor&gt;</text>
    <text x="465" y="262" textAnchor="middle" className="fill-current font-mono font-bold text-[13px]">A</text>

    <text x="580" y="202" textAnchor="middle" className="fill-current font-mono font-bold text-[13px]">B</text>
    <text x="635" y="202" textAnchor="middle" className="fill-emerald-600 dark:fill-emerald-400 font-mono font-bold text-[15px]">*</text>
    <text x="690" y="202" textAnchor="middle" className="fill-current font-mono font-bold text-[13px]">C</text>

    <text x="635" y="238" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-medium">* forced lower → evaluates FIRST</text>
  </svg>
);

const DanglingElseSvg: React.FC = () => (
  <svg viewBox="0 0 760 220" className="w-full min-w-[540px] h-auto text-neutral-800 dark:text-neutral-100" role="img" aria-label="Dangling Else Disambiguation">
    <text x="380" y="22" textAnchor="middle" className="fill-current font-semibold text-[12px] font-mono">Resolving: if c1 then if c2 then s1 else s2</text>
    <rect x="24" y="44" width="336" height="154" rx="10" className="fill-rose-50/50 dark:fill-rose-950/20 stroke-rose-300 dark:stroke-rose-800" />
    <text x="192" y="66" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 font-semibold text-[11px]">Ambiguous Pairing 1 (Outer else — Forbidden)</text>
    <text x="192" y="96" textAnchor="middle" className="fill-current font-mono text-[11px]">if c1 then ( if c2 then s1 ) else s2</text>
    <text x="192" y="128" textAnchor="middle" className="fill-neutral-500 text-[10px]">Unmatched &lt;if&gt; sits directly inside &lt;matched&gt; then-clause</text>

    <rect x="400" y="44" width="336" height="154" rx="10" className="fill-emerald-50/50 dark:fill-emerald-950/20 stroke-emerald-400 dark:stroke-emerald-800" />
    <text x="568" y="66" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-semibold text-[11px]">Standard Unambiguous (&lt;matched&gt; / &lt;unmatched&gt;)</text>
    <text x="568" y="96" textAnchor="middle" className="fill-current font-mono text-[11px]">if c1 then ( if c2 then s1 else s2 )</text>
    <text x="568" y="128" textAnchor="middle" className="fill-neutral-500 text-[10px]">else always binds to nearest preceding unmatched if</text>
  </svg>
);

const DecoratedAttributeTreeSvg: React.FC = () => (
  <svg viewBox="0 0 760 280" className="w-full min-w-[540px] h-auto text-neutral-800 dark:text-neutral-100" role="img" aria-label="Decorated Attribute Parse Tree for A = A + B">
    <defs>
      <marker id="attr-down" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" className="fill-amber-600 dark:fill-amber-400" />
      </marker>
      <marker id="attr-up" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" className="fill-emerald-600 dark:fill-emerald-400" />
      </marker>
    </defs>
    <line x1="360" y1="48" x2="180" y2="108" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="360" y1="48" x2="360" y2="108" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="360" y1="48" x2="540" y2="108" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="180" y1="138" x2="180" y2="210" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="540" y1="138" x2="430" y2="206" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="540" y1="138" x2="540" y2="206" className="stroke-neutral-400" strokeWidth="1.5" />
    <line x1="540" y1="138" x2="650" y2="206" className="stroke-neutral-400" strokeWidth="1.5" />

    <path d="M225,112 C280,68 440,68 495,110" fill="none" className="stroke-amber-500" strokeDasharray="4 3" strokeWidth="1.8" markerEnd="url(#attr-down)" />
    <text x="360" y="74" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-semibold">Inherited: expected_type = real</text>

    <line x1="450" y1="196" x2="515" y2="145" className="stroke-emerald-500" strokeDasharray="4 3" strokeWidth="1.8" markerEnd="url(#attr-up)" />
    <line x1="632" y1="196" x2="565" y2="145" className="stroke-emerald-500" strokeDasharray="4 3" strokeWidth="1.8" markerEnd="url(#attr-up)" />

    <rect x="315" y="22" width="90" height="28" rx="6" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-400" />
    <text x="360" y="40" textAnchor="middle" className="fill-current font-mono text-[11px]">&lt;assign&gt;</text>

    <rect x="120" y="108" width="120" height="44" rx="6" className="fill-neutral-100 dark:fill-[#222326] stroke-neutral-400" />
    <text x="180" y="126" textAnchor="middle" className="fill-current font-mono text-[11px]">&lt;var&gt;</text>
    <text x="180" y="142" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px]">actual: real</text>
    <text x="360" y="132" textAnchor="middle" className="fill-current font-mono font-bold text-[15px]">=</text>

    <rect x="462" y="102" width="156" height="54" rx="6" className="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
    <text x="540" y="119" textAnchor="middle" className="fill-current font-mono text-[11px]">&lt;expr&gt;</text>
    <text x="540" y="134" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px]">actual: real (Synth.)</text>
    <text x="540" y="148" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[10px]">expected: real (Inher.)</text>

    <text x="180" y="228" textAnchor="middle" className="fill-current font-mono font-bold text-[13px]">A</text>
    <text x="180" y="246" textAnchor="middle" className="fill-neutral-500 text-[10px]">Intrinsic: real</text>

    <text x="430" y="224" textAnchor="middle" className="fill-current font-mono font-bold text-[13px]">A</text>
    <text x="430" y="242" textAnchor="middle" className="fill-neutral-500 text-[10px]">Intrinsic: real</text>
    <text x="540" y="224" textAnchor="middle" className="fill-current font-mono font-bold text-[15px]">+</text>
    <text x="650" y="224" textAnchor="middle" className="fill-current font-mono font-bold text-[13px]">B</text>
    <text x="650" y="242" textAnchor="middle" className="fill-neutral-500 text-[10px]">Intrinsic: int</text>
  </svg>
);

const OperationalStackMachineSvg: React.FC = () => (
  <svg viewBox="0 0 760 190" className="w-full min-w-[540px] h-auto text-neutral-800 dark:text-neutral-100" role="img" aria-label="Operational Stack Machine Loop Layout">
    <defs>
      <marker id="op-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" className="fill-emerald-600 dark:fill-emerald-400" />
      </marker>
    </defs>
    {[
      { x: 20, w: 92, t: 'lab α', s: 'Loop Start' },
      { x: 136, w: 102, t: 'B[ b ]', s: 'Push Guard' },
      { x: 262, w: 96, t: 'jz β', s: 'Exit if 0' },
      { x: 382, w: 108, t: 'C[ c ]', s: 'Loop Body' },
      { x: 514, w: 98, t: 'jmp α', s: 'Loop Back' },
      { x: 636, w: 100, t: 'lab β', s: 'Exit Target' }
    ].map((b, i) => (
      <g key={b.t}>
        <rect x={b.x} y="56" width={b.w} height="52" rx="8" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700" strokeWidth="1.4" />
        <text x={b.x + b.w / 2} y="79" textAnchor="middle" className="fill-current font-mono font-semibold text-[12px]">{b.t}</text>
        <text x={b.x + b.w / 2} y="97" textAnchor="middle" className="fill-neutral-500 text-[10px]">{b.s}</text>
        {i < 5 && (
          <line x1={b.x + b.w} y1="82" x2={b.x + b.w + 22} y2="82" className="stroke-neutral-400" strokeWidth="1.5" markerEnd="url(#op-arrow)" />
        )}
      </g>
    ))}
    <path d="M310,56 L310,24 L686,24 L686,54" fill="none" className="stroke-amber-500" strokeWidth="1.6" markerEnd="url(#op-arrow)" />
    <text x="498" y="18" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px] font-semibold">False (top = 0) → jump to lab β</text>
    <path d="M563,108 L563,146 L66,146 L66,110" fill="none" className="stroke-emerald-500" strokeWidth="1.6" markerEnd="url(#op-arrow)" />
    <text x="314" y="164" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 text-[10px] font-semibold">Unconditional jmp α right after C[c] and before lab β</text>
  </svg>
);

const AxiomaticHoareLoopSvg: React.FC = () => (
  <svg viewBox="0 0 760 220" className="w-full min-w-[540px] h-auto text-neutral-800 dark:text-neutral-100" role="img" aria-label="Hoare Pretest While Loop Invariant Verification">
    <defs>
      <marker id="hl-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" className="fill-emerald-600 dark:fill-emerald-400" />
      </marker>
    </defs>
    <rect x="18" y="42" width="118" height="54" rx="8" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700" />
    <text x="77" y="65" textAnchor="middle" className="fill-current font-mono font-semibold text-[12px]">Precondition {'{P}'}</text>
    <text x="77" y="82" textAnchor="middle" className="fill-neutral-500 text-[10px]">Initial state</text>

    <line x1="136" y1="69" x2="196" y2="69" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd="url(#hl-arrow)" />
    <text x="166" y="58" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px] font-semibold">P ⇒ I</text>

    <rect x="200" y="42" width="142" height="54" rx="8" className="fill-neutral-100 dark:fill-[#242528] stroke-neutral-400" />
    <text x="271" y="65" textAnchor="middle" className="fill-current font-mono font-semibold text-[12px]">Invariant {'{I}'}</text>
    <text x="271" y="82" textAnchor="middle" className="fill-neutral-500 text-[10px]">Test guard B</text>

    <line x1="271" y1="96" x2="271" y2="138" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd="url(#hl-arrow)" />
    <text x="310" y="122" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px] font-semibold">B holds (I ∧ B)</text>

    <rect x="195" y="142" width="152" height="54" rx="8" className="fill-emerald-50 dark:fill-emerald-950/35 stroke-emerald-500" />
    <text x="271" y="166" textAnchor="middle" className="fill-current font-mono font-semibold text-[12px]">Loop Body S</text>
    <text x="271" y="183" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px]">{'{I ∧ B} S {I}'}</text>

    <path d="M195,169 L155,169 L155,82 L196,82" fill="none" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.6" markerEnd="url(#hl-arrow)" />

    <line x1="342" y1="69" x2="430" y2="69" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="1.8" markerEnd="url(#hl-arrow)" />
    <text x="386" y="58" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 font-mono text-[10px] font-semibold">¬B (Exit)</text>

    <rect x="434" y="42" width="136" height="54" rx="8" className="fill-amber-50 dark:fill-amber-950/35 stroke-amber-500" />
    <text x="502" y="65" textAnchor="middle" className="fill-current font-mono font-semibold text-[12px]">{'{I ∧ ¬B}'}</text>
    <text x="502" y="82" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10px]">Loop terminates</text>

    <line x1="570" y1="69" x2="624" y2="69" className="stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="1.8" markerEnd="url(#hl-arrow)" />
    <text x="597" y="56" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-300 font-mono text-[10px]">⇒</text>

    <rect x="628" y="42" width="114" height="54" rx="8" className="fill-neutral-50 dark:fill-[#222326] stroke-neutral-300 dark:stroke-neutral-700" />
    <text x="685" y="65" textAnchor="middle" className="fill-current font-mono font-semibold text-[12px]">Post {'{Q}'}</text>
    <text x="685" y="82" textAnchor="middle" className="fill-neutral-500 text-[10px]">(I ∧ ¬B) ⇒ Q</text>
  </svg>
);
