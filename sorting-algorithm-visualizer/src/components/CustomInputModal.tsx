import React, { useState } from 'react';
import { useVisualizer } from '../context/VisualizerContext';
import { X, Check, FileEdit, HelpCircle } from 'lucide-react';

export const CustomInputModal: React.FC = () => {
  const { isCustomInputModalOpen, setCustomInputModalOpen, customInput, applyCustomInput } =
    useVisualizer();

  const [inputText, setInputText] = useState(customInput || '45, 18, 92, 12, 34, 78, 23, 56, 12, 89, 45, 67, 3');
  const [error, setError] = useState<string | null>(null);

  if (!isCustomInputModalOpen) return null;

  const handleApply = () => {
    const parsed = inputText
      .split(/[,\s]+/)
      .map((s) => parseInt(s.trim(), 10))
      .filter((n) => !isNaN(n) && n > 0);

    if (parsed.length < 2) {
      setError('Please provide at least 2 positive integers separated by commas.');
      return;
    }

    if (parsed.length > 500) {
      setError('Maximum 500 elements allowed for smooth rendering.');
      return;
    }

    setError(null);
    applyCustomInput(inputText);
  };

  const samplePresets = [
    {
      title: 'Duplicates / Stability Test',
      values: '30, 15, 45, 20, 45, 10, 20, 45, 5, 20',
      desc: 'Repeated values (20, 45) to observe stability tags a/b/c.',
    },
    {
      title: 'QuickSort Worst Case',
      values: '10, 20, 30, 40, 50, 60, 70, 80, 90, 100',
      desc: 'Already sorted array triggers O(n²) partitioning with end pivot.',
    },
    {
      title: 'Pipe Organ / Mountain',
      values: '10, 30, 50, 70, 90, 100, 80, 60, 40, 20',
      desc: 'Ascending then descending values.',
    },
    {
      title: 'Single Inversion',
      values: '10, 20, 30, 40, 5, 50, 60, 70, 80, 90',
      desc: 'Single out-of-order element.',
    },
  ];

  return (
    <div
      id="custom-input-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="custom-input-title"
    >
      <div
        id="custom-input-modal-card"
        className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-2xl space-y-4"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <FileEdit className="w-5 h-5 text-purple-400" />
            <h3 id="custom-input-title" className="text-base font-bold text-slate-100">
              Custom Dataset Input
            </h3>
          </div>
          <button
            onClick={() => setCustomInputModalOpen(false)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-slate-300">
          Enter custom positive numbers separated by commas or spaces. You can seed any sorting algorithm with your own custom edge cases.
        </p>

        <div className="space-y-1.5">
          <label htmlFor="custom-array-textarea" className="text-xs font-semibold text-slate-300">
            Array Elements (Comma or space separated):
          </label>
          <textarea
            id="custom-array-textarea"
            rows={3}
            value={inputText}
            onChange={(e) => {
              setInputText(e.target.value);
              setError(null);
            }}
            placeholder="e.g. 45, 12, 88, 3, 40, 19, 45, 60"
            className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-sm font-mono text-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {error && <p className="text-xs text-rose-400 font-medium">{error}</p>}
        </div>

        {/* Preset Quick Picks */}
        <div className="space-y-2 pt-1">
          <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
            <HelpCircle className="w-3.5 h-3.5 text-teal-400" />
            <span>Educational Test Patterns:</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {samplePresets.map((sp, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  setInputText(sp.values);
                  setError(null);
                }}
                className="text-left p-2 rounded-lg bg-slate-800/70 hover:bg-slate-800 border border-slate-700/80 transition"
              >
                <div className="text-xs font-semibold text-purple-300">{sp.title}</div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">{sp.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-800">
          <button
            type="button"
            onClick={() => setCustomInputModalOpen(false)}
            className="px-4 py-2 rounded-lg text-xs font-medium text-slate-400 hover:text-white transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleApply}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow-md transition"
          >
            <Check className="w-4 h-4" />
            <span>Apply Custom Array</span>
          </button>
        </div>
      </div>
    </div>
  );
};
