import React, { useState } from 'react';
import { ChevronRight, Eye, EyeOff, RotateCcw } from 'lucide-react';
import type { WorkedWalkthrough } from '../types';

interface WorkedWalkthroughCardProps {
  walkthrough: WorkedWalkthrough;
  highlighted?: boolean;
}

export const WorkedWalkthroughCard: React.FC<WorkedWalkthroughCardProps> = ({ walkthrough, highlighted }) => {
  const [revealedCount, setRevealedCount] = useState(0);
  const allRevealed = revealedCount >= walkthrough.steps.length;

  return (
    <div
      id={walkthrough.id}
      className={`my-5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1c] p-4 sm:p-5 ${
        highlighted ? 'search-highlight-flash ring-2 ring-emerald-500' : ''
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Progressive Worked Walkthrough
          </span>
          <h4 className="text-base font-semibold text-neutral-900 dark:text-neutral-100 mt-0.5">{walkthrough.title}</h4>
        </div>
        <div className="flex items-center gap-2">
          {revealedCount > 0 && (
            <button
              type="button"
              onClick={() => setRevealedCount(0)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-[#242528] whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          )}
          <button
            type="button"
            onClick={() => setRevealedCount(allRevealed ? 0 : walkthrough.steps.length)}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-700 text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-[#242528] whitespace-nowrap"
          >
            {allRevealed ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {allRevealed ? 'Hide Solution' : 'Reveal All'}
          </button>
        </div>
      </div>

      {/* Problem Prompt & Initial Setup */}
      <div className="rounded-lg bg-neutral-50 dark:bg-[#111214] border border-neutral-200 dark:border-neutral-800 p-3.5 mb-4">
        <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100 whitespace-pre-line">{walkthrough.prompt}</p>
        <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2">
          <strong className="font-semibold text-neutral-700 dark:text-neutral-300">Initial Setup:</strong> {walkthrough.initialSetup}
        </p>
      </div>

      {/* Progressive Steps */}
      <div className="space-y-3">
        {walkthrough.steps.slice(0, revealedCount).map((step, i) => (
          <div key={i} className="rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-[#141517] p-3.5">
            <div className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 mb-1.5">{step.title}</div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  What Happens
                </span>
                <p className="text-neutral-800 dark:text-neutral-200 mt-0.5 leading-relaxed">{step.whatHappens}</p>
              </div>
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                  Why It Works
                </span>
                <p className="text-neutral-700 dark:text-neutral-300 mt-0.5 leading-relaxed">{step.whyItWorks}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {!allRevealed ? (
        <button
          type="button"
          onClick={() => setRevealedCount((c) => Math.min(walkthrough.steps.length, c + 1))}
          className="mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-neutral-900 dark:bg-neutral-100 hover:opacity-90 text-white dark:text-neutral-950 text-xs font-semibold whitespace-nowrap"
        >
          Reveal Step {revealedCount + 1} of {walkthrough.steps.length} <ChevronRight className="w-3.5 h-3.5" />
        </button>
      ) : (
        <div className="mt-3 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/35 p-3.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
            Verified Conclusion
          </div>
          <p className="text-sm font-medium text-emerald-950 dark:text-emerald-100 mt-0.5">{walkthrough.finalAnswer}</p>
        </div>
      )}
    </div>
  );
};
