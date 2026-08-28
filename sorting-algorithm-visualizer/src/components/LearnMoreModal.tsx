import React from 'react';
import { useVisualizer } from '../context/VisualizerContext';
import { ALGORITHMS } from '../algorithms';
import { X, BookOpen, Clock, ShieldCheck, Cpu, Lightbulb } from 'lucide-react';

export const LearnMoreModal: React.FC = () => {
  const { isLearnMoreOpen, setLearnMoreOpen, selectedAlgorithm } = useVisualizer();
  const algo = ALGORITHMS[selectedAlgorithm];

  if (!isLearnMoreOpen) return null;

  return (
    <div
      id="learn-more-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="learn-more-title"
    >
      <div
        id="learn-more-modal-card"
        className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-purple-400" />
            <div>
              <h3 id="learn-more-title" className="text-lg font-bold text-slate-100">
                {algo.name} Deep Dive
              </h3>
              <span className="text-xs text-purple-400 font-mono">
                {algo.categoryLabel}
              </span>
            </div>
          </div>
          <button
            onClick={() => setLearnMoreOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Overview */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            How It Works
          </h4>
          <p className="text-sm text-slate-300 leading-relaxed">
            {algo.fullDescription}
          </p>
        </div>

        {/* Invariant Statement */}
        {algo.invariantText && (
          <div className="bg-purple-950/40 border border-purple-800/60 rounded-xl p-3.5 space-y-1">
            <div className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-purple-400" />
              <span>Loop Invariant & Correctness Guarantee</span>
            </div>
            <p className="text-xs text-purple-200 leading-relaxed font-mono">
              {algo.invariantText}
            </p>
          </div>
        )}

        {/* Complexities Table */}
        <div className="space-y-2">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-teal-400" />
            Theoretical Complexities
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
            <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
              <div className="text-slate-400 text-[10px]">Best Case</div>
              <div className="font-mono font-bold text-emerald-400 text-sm mt-0.5">
                {algo.complexity.best}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
              <div className="text-slate-400 text-[10px]">Average Case</div>
              <div className="font-mono font-bold text-purple-300 text-sm mt-0.5">
                {algo.complexity.average}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
              <div className="text-slate-400 text-[10px]">Worst Case</div>
              <div className="font-mono font-bold text-amber-400 text-sm mt-0.5">
                {algo.complexity.worst}
              </div>
            </div>
            <div className="p-2.5 rounded-lg bg-slate-800/80 border border-slate-700">
              <div className="text-slate-400 text-[10px]">Aux Memory</div>
              <div className="font-mono font-bold text-cyan-300 text-sm mt-0.5">
                {algo.complexity.space}
              </div>
            </div>
          </div>
          {algo.complexity.notes && (
            <p className="text-xs text-slate-400 italic">
              {algo.complexity.notes}
            </p>
          )}
        </div>

        {/* History and Production Relevance */}
        <div className="space-y-2 pt-2 border-t border-slate-800">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-purple-400" />
            Historical Context & Real-World Use
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed">
            {algo.history}
          </p>
        </div>

        {/* Close Button */}
        <div className="flex justify-end pt-3 border-t border-slate-800">
          <button
            onClick={() => setLearnMoreOpen(false)}
            className="px-5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
