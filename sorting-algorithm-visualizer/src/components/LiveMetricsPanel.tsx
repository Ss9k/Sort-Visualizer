import React from 'react';
import { useVisualizer } from '../context/VisualizerContext';
import { ALGORITHMS } from '../algorithms';
import { CheckCircle2, XCircle, Activity, BarChart2 } from 'lucide-react';

export const LiveMetricsPanel: React.FC = () => {
  const { currentSnapshot, selectedAlgorithm, arraySize } = useVisualizer();
  const algo = ALGORITHMS[selectedAlgorithm];
  const { counts } = currentSnapshot;

  const n = arraySize;
  // Compute theoretical expectations for comparison
  const theoreticalNLogN = Math.round(n * Math.log2(Math.max(2, n)));
  const theoreticalN2 = Math.round((n * (n - 1)) / 2);

  return (
    <div
      id="live-metrics-panel"
      className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm space-y-4"
    >
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
          <Activity className="w-4 h-4 text-purple-400" />
          <span>Live Operation Metrics & Complexity</span>
        </h2>
        <span className="text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
          N = {n}
        </span>
      </div>

      {/* Prominent Live Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
        <div className="bg-slate-950/70 border border-amber-900/40 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-amber-400 uppercase tracking-wider">
            Comparisons
          </div>
          <div
            id="metric-comparisons-count"
            className="text-xl sm:text-2xl font-bold font-mono text-amber-300 mt-0.5"
          >
            {counts.comparisons.toLocaleString()}
          </div>
        </div>

        <div className="bg-slate-950/70 border border-pink-900/40 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-pink-400 uppercase tracking-wider">
            Swaps
          </div>
          <div
            id="metric-swaps-count"
            className="text-xl sm:text-2xl font-bold font-mono text-pink-300 mt-0.5"
          >
            {counts.swaps.toLocaleString()}
          </div>
        </div>

        <div className="bg-slate-950/70 border border-teal-900/40 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-teal-400 uppercase tracking-wider">
            Array Writes
          </div>
          <div
            id="metric-writes-count"
            className="text-xl sm:text-2xl font-bold font-mono text-teal-300 mt-0.5"
          >
            {counts.writes.toLocaleString()}
          </div>
        </div>

        <div className="bg-slate-950/70 border border-purple-900/40 rounded-lg p-2.5">
          <div className="text-[11px] font-medium text-purple-400 uppercase tracking-wider">
            Total Steps
          </div>
          <div
            id="metric-steps-count"
            className="text-xl sm:text-2xl font-bold font-mono text-purple-300 mt-0.5"
          >
            {counts.steps.toLocaleString()}
          </div>
        </div>
      </div>

      {/* Theory Tied to Reality */}
      <div className="pt-2 border-t border-slate-800 space-y-2.5">
        <div className="text-xs font-semibold text-slate-300 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <BarChart2 className="w-3.5 h-3.5 text-purple-400" />
            Big-O Complexity (Theory vs. Actual)
          </span>
          <span className="text-[11px] text-slate-400">
            {algo.categoryLabel}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          <div className="p-2 rounded bg-slate-800/60 border border-slate-750">
            <div className="text-slate-400 text-[10px]">Best Time</div>
            <div className="font-mono font-bold text-emerald-400 mt-0.5">
              {algo.complexity.best}
            </div>
          </div>
          <div className="p-2 rounded bg-slate-800/60 border border-slate-750">
            <div className="text-slate-400 text-[10px]">Average Time</div>
            <div className="font-mono font-bold text-purple-300 mt-0.5">
              {algo.complexity.average}
            </div>
          </div>
          <div className="p-2 rounded bg-slate-800/60 border border-slate-750">
            <div className="text-slate-400 text-[10px]">Worst Time</div>
            <div className="font-mono font-bold text-amber-400 mt-0.5">
              {algo.complexity.worst}
            </div>
          </div>
          <div className="p-2 rounded bg-slate-800/60 border border-slate-750">
            <div className="text-slate-400 text-[10px]">Aux Space</div>
            <div className="font-mono font-bold text-cyan-300 mt-0.5">
              {algo.complexity.space}
            </div>
          </div>
        </div>

        {/* Properties: Stable & In-Place badges */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {algo.complexity.stable ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <XCircle className="w-3.5 h-3.5 text-rose-400" />
              )}
              <span className="text-slate-300">
                {algo.complexity.stable ? 'Stable Sort' : 'Unstable Sort'}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              {algo.complexity.inPlace ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <XCircle className="w-3.5 h-3.5 text-rose-400" />
              )}
              <span className="text-slate-300">
                {algo.complexity.inPlace ? 'In-Place (O(1) aux)' : 'Out-of-Place'}
              </span>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 font-mono">
            {algo.category === 'simple'
              ? `Worst case ref: n(n-1)/2 = ${theoreticalN2}`
              : algo.category === 'efficient'
              ? `Expected n log₂ n ≈ ${theoreticalNLogN}`
              : `Distribution passes based on key range`}
          </div>
        </div>
      </div>
    </div>
  );
};
