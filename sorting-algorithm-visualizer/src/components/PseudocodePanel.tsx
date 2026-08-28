import React from 'react';
import { useVisualizer } from '../context/VisualizerContext';
import { ALGORITHMS } from '../algorithms';
import { Code2, ChevronDown, ChevronUp, CheckCircle } from 'lucide-react';

export const PseudocodePanel: React.FC = () => {
  const { selectedAlgorithm, currentSnapshot, isPseudocodeOpen, setPseudocodeOpen } =
    useVisualizer();
  const algo = ALGORITHMS[selectedAlgorithm];
  const { activeLine } = currentSnapshot;

  const activeLineObj = algo.pseudocode.find((l) => l.lineNum === activeLine);

  return (
    <div
      id="pseudocode-panel"
      className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-sm space-y-3"
    >
      <div className="flex items-center justify-between">
        <button
          id="toggle-pseudocode-btn"
          onClick={() => setPseudocodeOpen((prev) => !prev)}
          className="flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 rounded px-1 py-0.5"
          aria-expanded={isPseudocodeOpen}
          aria-controls="pseudocode-lines-container"
        >
          <Code2 className="w-4 h-4 text-purple-400" />
          <span>Synchronized Pseudocode</span>
          {isPseudocodeOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-400 ml-1" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 ml-1" />
          )}
        </button>

        <span className="text-xs font-mono text-purple-400 px-2 py-0.5 rounded bg-purple-950/60 border border-purple-800/50">
          Line {activeLine ?? '—'}
        </span>
      </div>

      {isPseudocodeOpen && (
        <div id="pseudocode-lines-container" className="space-y-2">
          <div className="bg-slate-950 rounded-lg p-3 font-mono text-xs overflow-x-auto border border-slate-800 max-h-[220px] overflow-y-auto">
            {algo.pseudocode.map((line) => {
              const isActive = line.lineNum === activeLine;
              return (
                <div
                  key={line.lineNum}
                  id={`pseudo-line-${line.lineNum}`}
                  className={`flex items-center py-1 px-2 rounded transition-colors ${
                    isActive
                      ? 'bg-purple-900/60 border-l-2 border-purple-400 text-purple-100 font-semibold shadow-sm'
                      : 'text-slate-400 hover:text-slate-300'
                  }`}
                >
                  <span className="w-6 shrink-0 text-slate-600 select-none text-[11px] text-right mr-3 font-normal">
                    {line.lineNum}
                  </span>
                  <span
                    style={{ paddingLeft: `${line.indent * 14}px` }}
                    className="whitespace-pre truncate"
                  >
                    {line.code}
                  </span>
                </div>
              );
            })}
          </div>

          {activeLineObj?.explanation && (
            <div className="text-xs bg-purple-950/40 border border-purple-900/50 rounded-lg p-2 text-purple-200 flex items-start gap-2">
              <CheckCircle className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
              <span>
                <strong>Line {activeLine}:</strong> {activeLineObj.explanation}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
