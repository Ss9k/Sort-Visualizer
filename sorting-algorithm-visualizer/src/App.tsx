import React from 'react';
import { VisualizerProvider } from './context/VisualizerContext';
import { Header } from './components/Header';
import { VisualizationCanvas } from './components/VisualizationCanvas';
import { LegendPanel } from './components/LegendPanel';
import { StepNarrationBar } from './components/StepNarrationBar';
import { ControlBar } from './components/ControlBar';
import { LiveMetricsPanel } from './components/LiveMetricsPanel';
import { PseudocodePanel } from './components/PseudocodePanel';
import { CallStackPanel } from './components/CallStackPanel';
import { CustomInputModal } from './components/CustomInputModal';
import { LearnMoreModal } from './components/LearnMoreModal';

export function VisualizerApp() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-500 selection:text-white">
      {/* Top Header & Categorized Algorithm Picker */}
      <Header />

      {/* Main Content Dashboard */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-3 sm:p-4 lg:p-5 space-y-4">
        {/* Unified Hero Algorithm Analysis Workbench: Canvas + Step Narration + Timeline Scrubber + Controls all in ONE Frame */}
        <section
          id="algorithm-analysis-workbench"
          aria-label="Algorithm Analysis Stage"
          className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 sm:p-4 lg:p-5 shadow-xl space-y-3"
        >
          {/* Canvas Rendering Stage */}
          <VisualizationCanvas />

          {/* Step Narration & Invariant Callout */}
          <StepNarrationBar />

          {/* Full Timeline Scrubber & Step Playback Controls */}
          <ControlBar />
        </section>

        {/* Deep Educational Analytics Grid (Pseudocode, Call-Stack, Metrics, Legend) */}
        <section aria-label="Educational Analytics & Source Execution" className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Synchronized Pseudocode (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <PseudocodePanel />
            <CallStackPanel />
          </div>

          {/* Live Operation Counters & Big-O Theory Comparison (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <LiveMetricsPanel />
            <LegendPanel />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 px-4 text-center text-xs text-slate-500 font-mono">
        Sorting Algorithm Visualizer • Pure Step Generator Architecture • Decoupled Render Replay
      </footer>

      {/* Modals */}
      <CustomInputModal />
      <LearnMoreModal />
    </div>
  );
}

export default function App() {
  return (
    <VisualizerProvider>
      <VisualizerApp />
    </VisualizerProvider>
  );
}
