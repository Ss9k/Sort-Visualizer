import React from 'react';
import { useVisualizer } from '../context/VisualizerContext';
import { ChevronDown, ChevronUp, Palette } from 'lucide-react';

export const LegendPanel: React.FC = () => {
  const { isLegendOpen, setLegendOpen, colorTheme } = useVisualizer();

  const legendItems = [
    {
      state: 'Default / Unsorted',
      colorBg: 'bg-slate-600',
      colorText: 'text-slate-300',
      signal: 'Neutral solid bar',
      description: 'Elements not yet evaluated in current phase',
    },
    {
      state: 'Comparing',
      colorBg: 'bg-amber-500',
      colorText: 'text-amber-400',
      signal: 'Dashed outline & bridge arc',
      description: 'Values actively compared against each other or pivot',
    },
    {
      state: 'Swapping',
      colorBg: 'bg-pink-500',
      colorText: 'text-pink-400',
      signal: 'Thick outline + motion arc',
      description: 'Elements exchanging index positions',
    },
    {
      state: 'Overwriting',
      colorBg: 'bg-teal-500',
      colorText: 'text-teal-400',
      signal: 'Teal fill + pulse ring',
      description: 'Direct array write (Merge/Radix/Counting distribution)',
    },
    {
      state: 'Pivot / Key',
      colorBg: 'bg-purple-500',
      colorText: 'text-purple-400',
      signal: '▼ Triangle marker top',
      description: 'Partition pivot or current insertion key candidate',
    },
    {
      state: 'Active Window',
      colorBg: 'bg-purple-900/40 border border-purple-400 border-dashed',
      colorText: 'text-purple-300',
      signal: '[ ... ] Bracket lines & band',
      description: 'Current sub-array partition or merge window',
    },
    {
      state: 'Sorted (Final)',
      colorBg: 'bg-emerald-500',
      colorText: 'text-emerald-400',
      signal: '✓ Checkmark micro-icon',
      description: 'Permanently locked in final non-decreasing position',
    },
    {
      state: 'Sorted (Pass)',
      colorBg: 'bg-emerald-400',
      colorText: 'text-emerald-300',
      signal: 'Light green (no checkmark)',
      description: 'Locally settled for current pass (e.g. Radix pass)',
    },
  ];

  return (
    <div
      id="legend-panel"
      className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 transition-all"
    >
      <div className="flex items-center justify-between">
        <button
          id="toggle-legend-btn"
          onClick={() => setLegendOpen((prev) => !prev)}
          className="flex items-center gap-2 text-sm font-semibold text-slate-200 hover:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-purple-500 rounded px-1 py-0.5"
          aria-expanded={isLegendOpen}
          aria-controls="legend-items-container"
        >
          <Palette className="w-4 h-4 text-purple-400" />
          <span>Visual & Color Coding Legend</span>
          <span className="text-xs text-slate-400 font-normal ml-1">
            (Dual-channel: Color + Marker)
          </span>
          {isLegendOpen ? (
            <ChevronUp className="w-4 h-4 text-slate-400 ml-1" />
          ) : (
            <ChevronDown className="w-4 h-4 text-slate-400 ml-1" />
          )}
        </button>

        <span className="text-xs px-2 py-0.5 rounded-full bg-slate-800 text-slate-400 border border-slate-700 hidden sm:inline-block">
          Palette: {colorTheme}
        </span>
      </div>

      {isLegendOpen && (
        <div
          id="legend-items-container"
          className="mt-3 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-2.5 pt-2 border-t border-slate-800/80 text-xs"
        >
          {legendItems.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2 p-2 rounded-lg bg-slate-800/50 border border-slate-800"
            >
              <div
                className={`w-3.5 h-3.5 rounded-sm shrink-0 mt-0.5 ${item.colorBg}`}
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className={`font-medium ${item.colorText} truncate`}>
                  {item.state}
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5 truncate">
                  {item.signal}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
