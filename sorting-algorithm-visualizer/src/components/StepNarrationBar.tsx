import React from 'react';
import { useVisualizer } from '../context/VisualizerContext';
import { ALGORITHMS } from '../algorithms';
import { Info, Sparkles } from 'lucide-react';

export const StepNarrationBar: React.FC = () => {
  const { currentSnapshot, currentStepIndex, steps, selectedAlgorithm } = useVisualizer();
  const totalSteps = steps.length;
  const algo = ALGORITHMS[selectedAlgorithm];

  const progressPercent =
    totalSteps > 0 ? Math.round((currentStepIndex / totalSteps) * 100) : 0;

  return (
    <div
      id="step-narration-bar"
      className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 shadow-sm space-y-2"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 font-mono">
          <span className="px-2 py-0.5 rounded bg-purple-950/90 text-purple-300 border border-purple-800/60 font-semibold text-[11px]">
            Step {currentStepIndex} / {totalSteps}
          </span>
          <span className="text-slate-400 text-xs">({progressPercent}%)</span>
        </div>

        {algo?.invariantText && (
          <div className="flex items-center gap-1.5 text-slate-300 text-xs bg-slate-900/90 px-2.5 py-0.5 rounded-md border border-slate-700/60 max-w-full truncate">
            <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span className="text-slate-400 font-medium">Invariant:</span>
            <span className="text-slate-200 truncate font-mono text-[11px]">{algo.invariantText}</span>
          </div>
        )}
      </div>

      {/* Plain Language Step Narration with ARIA Live Region */}
      <div
        id="live-narration-text"
        className="flex items-start gap-2.5 bg-slate-900/90 p-2.5 rounded-lg border border-slate-800/90 min-h-[42px]"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <Info className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm text-slate-200 font-sans leading-relaxed">
          {currentSnapshot.narration ||
            'Ready to visualize. Press Play or use the Next [→] button to step through each comparison.'}
        </p>
      </div>
    </div>
  );
};
