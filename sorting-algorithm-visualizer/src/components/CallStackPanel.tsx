import React from 'react';
import { useVisualizer } from '../context/VisualizerContext';
import { ALGORITHMS } from '../algorithms';
import { Layers, ChevronDown, ChevronUp } from 'lucide-react';

export const CallStackPanel: React.FC = () => {
  const {
    currentSnapshot,
    selectedAlgorithm,
    isCallStackOpen,
    setCallStackOpen,
  } = useVisualizer();
  const algo = ALGORITHMS[selectedAlgorithm];
  const isRecursive = selectedAlgorithm === 'merge' || selectedAlgorithm === 'quick';
  const { callStack, activeRange } = currentSnapshot;

  return (
    <div
      id="call-stack-panel"
      className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm space-y-3"
    >
      <div className="flex items-center justify-between">
        <button
          id="toggle-callstack-btn"
          onClick={() => setCallStackOpen((prev) => !prev)}
          className="flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 rounded px-1 py-0.5"
          aria-expanded={isCallStackOpen}
          aria-controls="callstack-frames-container"
        >
          <Layers className="w-4 h-4 text-purple-400" />
          <span>Recursion & Partition Call-Stack</span>
          {isCallStackOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-400 ml-1" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 ml-1" />
          )}
        </button>

        <span className="text-xs font-mono text-slate-400 px-2 py-0.5 rounded bg-slate-800 border border-slate-700">
          Depth: {isRecursive ? callStack.length : 'O(1) Iterative'}
        </span>
      </div>

      {isCallStackOpen && (
        <div id="callstack-frames-container" className="space-y-2">
          {isRecursive ? (
            callStack.length > 0 ? (
              <div className="space-y-1.5 max-h-[180px] overflow-y-auto pr-1">
                {callStack.map((frame, idx) => {
                  const isTop = idx === callStack.length - 1;
                  return (
                    <div
                      key={frame.id}
                      className={`flex items-center justify-between p-2 rounded-lg text-xs font-mono border transition ${
                        isTop
                          ? 'bg-purple-950/80 border-purple-500 text-purple-100 shadow-sm'
                          : 'bg-slate-800/60 border-slate-750 text-slate-400'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            isTop ? 'bg-purple-400 animate-pulse' : 'bg-slate-600'
                          }`}
                        />
                        <span>{frame.label || `${algo.id}Sort([${frame.range[0]}..${frame.range[1]}])`}</span>
                      </div>
                      <span className="text-[11px] text-slate-400">
                        {isTop ? 'Active Frame' : `Depth ${frame.depth}`}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-xs text-slate-500 italic p-3 bg-slate-950 rounded-lg text-center border border-slate-800">
                Recursion stack is currently empty.
              </div>
            )
          ) : (
            <div className="text-xs text-slate-400 p-2.5 bg-slate-950/60 rounded-lg border border-slate-800/80 space-y-1">
              <div className="font-semibold text-slate-300">Iterative Execution Model</div>
              <p>
                {algo.name} operates iteratively with O(1) auxiliary stack space.
                {activeRange
                  ? ` Current active window: [${activeRange[0]}..${activeRange[1]}].`
                  : ' No active sub-window.'}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
