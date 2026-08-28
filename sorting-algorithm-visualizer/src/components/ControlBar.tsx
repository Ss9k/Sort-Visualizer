import React, { useState } from 'react';
import { useVisualizer } from '../context/VisualizerContext';
import { ALGORITHMS } from '../algorithms';
import { DatasetPreset } from '../types';
import {
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Shuffle,
  Volume2,
  VolumeX,
  Gauge,
  Sliders,
  Sparkles,
  FileEdit,
  AlertTriangle,
  SkipBack,
  SkipForward,
} from 'lucide-react';

export const ControlBar: React.FC = () => {
  const {
    isPlaying,
    togglePlay,
    stepForward,
    stepBackward,
    currentStepIndex,
    steps,
    seekToStep,
    resetToInitial,
    randomizeArray,
    speed,
    setSpeed,
    arraySize,
    setArraySize,
    datasetPreset,
    setDatasetPreset,
    selectedAlgorithm,
    soundEnabled,
    toggleSound,
    setCustomInputModalOpen,
  } = useVisualizer();

  const totalSteps = steps.length;
  const currentAlgo = ALGORITHMS[selectedAlgorithm];

  // Check if warning needed for O(N^2) on large N
  const isQuadratic = currentAlgo?.complexity.worst.includes('n²');
  const showComplexityWarning = isQuadratic && arraySize >= 100;
  const estimatedCompares = Math.round((arraySize * (arraySize - 1)) / 2);

  const presets: { id: DatasetPreset; label: string }[] = [
    { id: 'random', label: 'Random' },
    { id: 'nearly-sorted', label: 'Nearly Sorted' },
    { id: 'reversed', label: 'Reversed (Worst)' },
    { id: 'few-unique', label: 'Few Unique' },
    { id: 'already-sorted', label: 'Already Sorted (Best)' },
  ];

  const progressPercent = totalSteps > 0 ? Math.round((currentStepIndex / totalSteps) * 100) : 0;

  return (
    <div
      id="main-control-bar"
      className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 sm:p-4 space-y-3.5"
    >
      {/* 1. Integrated Timeline Scrubber with Step Marker */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-2 text-slate-400">
            <span className="font-semibold text-slate-300">Timeline Scrubber</span>
            <span className="text-slate-500">•</span>
            <span className="text-purple-400 font-semibold">{progressPercent}% complete</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-purple-300 font-bold bg-purple-950/80 px-2 py-0.5 rounded border border-purple-800/50">
              {currentStepIndex} / {totalSteps} steps
            </span>
          </div>
        </div>

        <div className="relative flex items-center group">
          <input
            id="timeline-scrubber-slider"
            type="range"
            min={0}
            max={totalSteps}
            value={currentStepIndex}
            onChange={(e) => seekToStep(parseInt(e.target.value, 10))}
            className="w-full h-2.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500 hover:accent-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
            aria-label="Seek sorting step"
            aria-valuemin={0}
            aria-valuemax={totalSteps}
            aria-valuenow={currentStepIndex}
          />
        </div>
      </div>

      {/* 2. Primary Playback & Step Controls in direct view of canvas */}
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        {/* Core Navigation Cluster */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Jump to Beginning */}
          <button
            id="jump-start-btn"
            onClick={resetToInitial}
            disabled={currentStepIndex === 0}
            title="Replay from start (Home key)"
            aria-label="Replay current array from step 0"
            className="h-10 px-2.5 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 transition focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <SkipBack className="w-4 h-4" />
          </button>

          {/* Step Backward */}
          <button
            id="step-backward-btn"
            onClick={stepBackward}
            disabled={currentStepIndex === 0 || isPlaying}
            title="Step backward (Left Arrow ←)"
            aria-label="Step backward one operation"
            className="h-10 px-3 flex items-center gap-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 transition focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <ChevronLeft className="w-4 h-4" />
            <span className="text-xs font-mono text-slate-400 hidden sm:inline">Prev [←]</span>
          </button>

          {/* Play / Pause Toggle */}
          <button
            id="play-pause-btn"
            onClick={togglePlay}
            title={isPlaying ? 'Pause (Spacebar)' : 'Play (Spacebar)'}
            aria-label={isPlaying ? 'Pause sorting' : 'Play sorting'}
            className={`h-10 px-4 flex items-center justify-center gap-2 rounded-lg font-semibold text-white shadow-md transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 ${
              isPlaying
                ? 'bg-amber-600 hover:bg-amber-500 focus:ring-amber-500'
                : 'bg-purple-600 hover:bg-purple-500 focus:ring-purple-500'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span className="text-xs uppercase tracking-wide">Pause</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span className="text-xs uppercase tracking-wide">
                  {currentStepIndex >= totalSteps ? 'Replay' : 'Play'}
                </span>
              </>
            )}
          </button>

          {/* Step Forward (Next Button - Primary Prominent Manual Analysis Control) */}
          <button
            id="step-forward-btn"
            onClick={stepForward}
            disabled={currentStepIndex >= totalSteps || isPlaying}
            title="Step forward to analyze next comparison/swap (Right Arrow →)"
            aria-label="Step forward one operation"
            className="h-10 px-3.5 flex items-center gap-1.5 rounded-lg bg-purple-700 hover:bg-purple-600 text-white font-medium disabled:opacity-40 disabled:cursor-not-allowed border border-purple-500/60 shadow-sm transition focus:outline-none focus:ring-2 focus:ring-purple-400"
          >
            <span className="text-xs font-semibold">Next</span>
            <ChevronRight className="w-4 h-4" />
            <span className="text-[10px] font-mono opacity-80 hidden sm:inline">[→]</span>
          </button>

          {/* Jump to End */}
          <button
            id="jump-end-btn"
            onClick={() => seekToStep(totalSteps)}
            disabled={currentStepIndex >= totalSteps}
            title="Jump to end state (End key)"
            aria-label="Jump to fully sorted end state"
            className="h-10 px-2.5 flex items-center justify-center rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-40 disabled:cursor-not-allowed border border-slate-700 transition focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>

        {/* Dataset Generator & Custom Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            id="randomize-new-array-btn"
            onClick={randomizeArray}
            title="Generate new random array (R key)"
            aria-label="Generate new dataset with current preset"
            className="h-10 flex items-center gap-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <Shuffle className="w-3.5 h-3.5 text-purple-400" />
            <span>New Array</span>
          </button>

          <button
            id="open-custom-input-btn"
            onClick={() => setCustomInputModalOpen(true)}
            title="Custom comma-separated numbers"
            aria-label="Open custom data input modal"
            className="h-10 flex items-center gap-1.5 px-3 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-purple-500"
          >
            <FileEdit className="w-3.5 h-3.5 text-teal-400" />
            <span className="hidden md:inline">Custom Input</span>
          </button>

          <button
            id="toggle-sound-btn"
            onClick={toggleSound}
            title={soundEnabled ? 'Mute Pitch Synth' : 'Enable Pitch Synth'}
            aria-label={soundEnabled ? 'Mute audio' : 'Enable audio'}
            className={`h-10 px-3 flex items-center justify-center rounded-lg border transition focus:outline-none focus:ring-2 focus:ring-purple-500 ${
              soundEnabled
                ? 'bg-purple-900/60 border-purple-500 text-purple-200'
                : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* 3. Compact Speed & Array Size Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2 border-t border-slate-800/80 items-center">
        {/* Speed Slider & Quick Toggles (7 cols) */}
        <div className="md:col-span-7 flex flex-col sm:flex-row sm:items-center gap-2 justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-300 shrink-0">
            <Gauge className="w-3.5 h-3.5 text-purple-400" />
            <span className="font-medium">Speed:</span>
            <span className="font-mono text-purple-300 text-[11px]">
              {speed <= 5 ? '⚡ Turbo (1ms)' : speed < 30 ? `Fast (${speed}ms)` : speed < 150 ? `Med (${speed}ms)` : `Slow (${speed}ms)`}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-1 max-w-xs">
            <input
              id="speed-slider"
              type="range"
              min={1}
              max={400}
              value={401 - speed}
              onChange={(e) => setSpeed(401 - parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
              aria-label="Adjust animation step speed"
            />
          </div>

          <div className="flex items-center gap-1 text-[10px] font-mono">
            <button
              onClick={() => setSpeed(300)}
              className={`px-1.5 py-0.5 rounded border ${speed >= 250 ? 'bg-purple-950 text-purple-300 border-purple-700' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'}`}
            >
              Slow
            </button>
            <button
              onClick={() => setSpeed(60)}
              className={`px-1.5 py-0.5 rounded border ${speed > 20 && speed < 150 ? 'bg-purple-950 text-purple-300 border-purple-700' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'}`}
            >
              Med
            </button>
            <button
              onClick={() => setSpeed(15)}
              className={`px-1.5 py-0.5 rounded border ${speed > 5 && speed <= 20 ? 'bg-purple-950 text-purple-300 border-purple-700' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'}`}
            >
              Fast
            </button>
            <button
              onClick={() => setSpeed(1)}
              className={`px-1.5 py-0.5 rounded border ${speed <= 5 ? 'bg-purple-950 text-purple-300 border-purple-700' : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'}`}
            >
              Turbo
            </button>
          </div>
        </div>

        {/* Array Size Slider (5 cols) */}
        <div className="md:col-span-5 flex items-center gap-2 justify-between">
          <div className="flex items-center gap-1.5 text-xs text-slate-300 shrink-0">
            <Sliders className="w-3.5 h-3.5 text-teal-400" />
            <span className="font-medium">Size:</span>
            <span className="font-mono text-teal-300 text-[11px] font-semibold">
              {arraySize} elements
            </span>
          </div>
          <div className="flex-1 max-w-[140px]">
            <input
              id="array-size-slider"
              type="range"
              min={5}
              max={100}
              step={5}
              value={arraySize}
              onChange={(e) => setArraySize(parseInt(e.target.value, 10))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-500 focus:outline-none focus:ring-2 focus:ring-teal-500"
              aria-label="Adjust array element count"
            />
          </div>
        </div>
      </div>

      {/* Complexity Warning Pill when O(N^2) on large N */}
      {showComplexityWarning && (
        <div
          id="complexity-warning-pill"
          className="flex items-center gap-2 p-2.5 bg-amber-950/50 border border-amber-800/80 rounded-lg text-xs text-amber-200"
          role="alert"
        >
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Large array size:</strong> {arraySize} elements with {currentAlgo.name} (O(n²)) will require ~{estimatedCompares.toLocaleString()} operations. Consider switching to Fast/Turbo speed.
          </span>
        </div>
      )}

      {/* 4. Dataset Presets */}
      <div className="pt-2 border-t border-slate-800/80 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-medium text-slate-400 mr-1">Presets:</span>
        {presets.map((preset) => {
          const isActive = datasetPreset === preset.id;
          return (
            <button
              key={preset.id}
              id={`preset-btn-${preset.id}`}
              onClick={() => setDatasetPreset(preset.id)}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                isActive
                  ? 'bg-purple-900/80 text-purple-200 border border-purple-600 shadow-sm'
                  : 'bg-slate-800/70 text-slate-300 hover:bg-slate-750 hover:text-white border border-slate-700/60'
              }`}
              aria-pressed={isActive}
            >
              {preset.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
