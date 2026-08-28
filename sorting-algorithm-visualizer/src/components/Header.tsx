import React, { useState } from 'react';
import { useVisualizer } from '../context/VisualizerContext';
import { ALGORITHM_LIST, CATEGORIES } from '../algorithms';
import { AlgorithmId, ColorThemeMode } from '../types';
import {
  Sparkles,
  BookOpen,
  Keyboard,
  Eye,
  SlidersHorizontal,
  ChevronDown,
  Volume2,
  VolumeX,
  Check,
} from 'lucide-react';

export const Header: React.FC = () => {
  const {
    selectedAlgorithm,
    selectAlgorithm,
    colorTheme,
    setColorTheme,
    reduceMotion,
    toggleReduceMotion,
    showStabilityTags,
    toggleStabilityTags,
    soundEnabled,
    toggleSound,
    setLearnMoreOpen,
  } = useVisualizer();

  const [isAlgoDropdownOpen, setAlgoDropdownOpen] = useState(false);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [isShortcutsOpen, setShortcutsOpen] = useState(false);

  const currentAlgo = ALGORITHM_LIST.find((a) => a.id === selectedAlgorithm);

  return (
    <header className="bg-slate-900/95 border-b border-slate-800 sticky top-0 z-30 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-3 flex items-center justify-between gap-3">
        {/* App Title & Branding */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shadow-md">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-base sm:text-lg font-bold text-slate-100 tracking-tight flex items-center gap-2">
              <span>SortVisualizer Pro</span>
              <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 border border-purple-800/80 hidden sm:inline-block">
                Decoupled Step-Log v2
              </span>
            </h1>
            <p className="text-[11px] text-slate-400 hidden sm:block">
              Pure step generator architecture • Semantic color coding • Synced pseudocode
            </p>
          </div>
        </div>

        {/* Algorithm Picker Dropdown */}
        <div className="relative">
          <button
            id="algorithm-picker-btn"
            onClick={() => {
              setAlgoDropdownOpen(!isAlgoDropdownOpen);
              setSettingsOpen(false);
              setShortcutsOpen(false);
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-100 text-xs sm:text-sm font-semibold shadow-sm transition focus:outline-none focus:ring-2 focus:ring-purple-500"
            aria-expanded={isAlgoDropdownOpen}
            aria-haspopup="true"
          >
            <span className="text-purple-400 font-mono text-xs hidden md:inline">
              [{currentAlgo?.category}]
            </span>
            <span className="font-bold">{currentAlgo?.name}</span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {/* Categorized Dropdown Menu */}
          {isAlgoDropdownOpen && (
            <div
              id="algorithm-dropdown-menu"
              className="absolute right-0 sm:left-0 sm:right-auto mt-2 w-72 sm:w-80 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-3 z-50 space-y-3"
            >
              <div className="text-[11px] font-semibold text-slate-400 px-2 uppercase tracking-wider">
                Select Algorithm
              </div>

              {CATEGORIES.map((cat) => {
                const algosInCat = ALGORITHM_LIST.filter((a) => a.category === cat.id);
                return (
                  <div key={cat.id} className="space-y-1">
                    <div className="text-[11px] font-bold text-purple-300 px-2 pt-1">
                      {cat.label}
                    </div>
                    <div className="space-y-0.5">
                      {algosInCat.map((algo) => {
                        const isSelected = algo.id === selectedAlgorithm;
                        return (
                          <button
                            key={algo.id}
                            id={`select-algo-${algo.id}`}
                            onClick={() => {
                              selectAlgorithm(algo.id);
                              setAlgoDropdownOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition ${
                              isSelected
                                ? 'bg-purple-600 text-white font-bold'
                                : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                            }`}
                          >
                            <span>{algo.name}</span>
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono text-[10px] opacity-80">
                                {algo.complexity.average}
                              </span>
                              {isSelected && <Check className="w-3.5 h-3.5" />}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Tools & Settings */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Learn More Button */}
          <button
            id="open-learn-more-btn"
            onClick={() => setLearnMoreOpen(true)}
            title="Algorithm Theory & Invariants"
            aria-label="Open algorithm deep dive and learn more modal"
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-200 border border-slate-700 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <BookOpen className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden sm:inline">Learn More</span>
          </button>

          {/* Keyboard Shortcuts Button */}
          <div className="relative">
            <button
              id="shortcuts-btn"
              onClick={() => {
                setShortcutsOpen(!isShortcutsOpen);
                setSettingsOpen(false);
                setAlgoDropdownOpen(false);
              }}
              title="Keyboard Shortcuts"
              aria-label="View keyboard shortcuts"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 text-xs transition focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <Keyboard className="w-4 h-4" />
            </button>

            {isShortcutsOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-3.5 z-50 text-xs space-y-2">
                <div className="font-bold text-slate-200 border-b border-slate-800 pb-1.5 flex items-center gap-1.5">
                  <Keyboard className="w-3.5 h-3.5 text-purple-400" />
                  Keyboard Shortcuts
                </div>
                <div className="space-y-1.5 font-mono text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Space</span>
                    <span className="text-purple-300">Play / Pause</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Left Arrow</span>
                    <span className="text-purple-300">Step Backward</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Right Arrow</span>
                    <span className="text-purple-300">Step Forward</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">R</span>
                    <span className="text-purple-300">Randomize Array</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Home / End</span>
                    <span className="text-purple-300">Jump to Start / End</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Accessibility Settings Menu */}
          <div className="relative">
            <button
              id="accessibility-settings-btn"
              onClick={() => {
                setSettingsOpen(!isSettingsOpen);
                setShortcutsOpen(false);
                setAlgoDropdownOpen(false);
              }}
              title="Accessibility & Theme Settings"
              aria-label="Open accessibility options"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-750 text-slate-300 border border-slate-700 text-xs transition focus:outline-none focus:ring-2 focus:ring-purple-500"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>

            {isSettingsOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-4 z-50 text-xs space-y-3.5">
                <div className="font-bold text-slate-200 border-b border-slate-800 pb-2 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-purple-400" />
                  <span>Accessibility & Display</span>
                </div>

                {/* Theme Mode */}
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">
                    Color Palette (Colorblind Safe):
                  </label>
                  <select
                    id="color-theme-select"
                    value={colorTheme}
                    onChange={(e) => setColorTheme(e.target.value as ColorThemeMode)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2 text-slate-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  >
                    <option value="default">Default Colorblind-Safe</option>
                    <option value="high-contrast">High Contrast (WCAG AAA)</option>
                    <option value="deuteranopia">Deuteranopia / Protanopia</option>
                  </select>
                </div>

                {/* Reduce Motion */}
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="text-slate-200 font-semibold">Reduce Motion</div>
                    <div className="text-[10px] text-slate-400">
                      Disable animated arcs & flashes
                    </div>
                  </div>
                  <input
                    id="reduce-motion-checkbox"
                    type="checkbox"
                    checked={reduceMotion}
                    onChange={toggleReduceMotion}
                    className="w-4 h-4 accent-purple-500 rounded cursor-pointer"
                  />
                </div>

                {/* Stability Tags */}
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="text-slate-200 font-semibold">Stability Subscripts</div>
                    <div className="text-[10px] text-slate-400">
                      Show a/b/c tags on duplicate values
                    </div>
                  </div>
                  <input
                    id="stability-tags-checkbox"
                    type="checkbox"
                    checked={showStabilityTags}
                    onChange={toggleStabilityTags}
                    className="w-4 h-4 accent-purple-500 rounded cursor-pointer"
                  />
                </div>

                {/* Sound */}
                <div className="flex items-center justify-between pt-1">
                  <div>
                    <div className="text-slate-200 font-semibold">Audio Pitch Synth</div>
                    <div className="text-[10px] text-slate-400">
                      Frequency tones mapped to value
                    </div>
                  </div>
                  <input
                    id="audio-synth-checkbox"
                    type="checkbox"
                    checked={soundEnabled}
                    onChange={toggleSound}
                    className="w-4 h-4 accent-purple-500 rounded cursor-pointer"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
