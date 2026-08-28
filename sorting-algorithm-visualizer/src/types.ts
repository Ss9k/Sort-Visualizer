export interface ArrayElement {
  id: number;
  value: number;
  tag?: string; // e.g. 'a', 'b', 'c' for stability tracking
}

export type StepType =
  | 'compare'
  | 'swap'
  | 'overwrite'
  | 'set-pivot'
  | 'set-range'
  | 'mark-sorted'
  | 'recursion-enter'
  | 'recursion-exit'
  | 'set-boundary'
  | 'set-min-tracked';

export type Step =
  | {
      type: 'compare';
      indices: [number, number];
      line?: number;
      narration?: string;
    }
  | {
      type: 'swap';
      indices: [number, number];
      line?: number;
      narration?: string;
    }
  | {
      type: 'overwrite';
      index: number;
      value: number;
      element?: ArrayElement;
      line?: number;
      narration?: string;
    }
  | {
      type: 'set-pivot';
      index: number | null;
      line?: number;
      narration?: string;
    }
  | {
      type: 'set-range';
      range: [number, number] | null;
      label?: string;
      line?: number;
      narration?: string;
    }
  | {
      type: 'mark-sorted';
      indices: number[];
      permanent?: boolean; // true = globally final (checkmark), false = pass-only
      line?: number;
      narration?: string;
    }
  | {
      type: 'recursion-enter';
      range: [number, number];
      depth: number;
      label?: string;
      line?: number;
      narration?: string;
    }
  | {
      type: 'recursion-exit';
      depth: number;
      line?: number;
      narration?: string;
    }
  | {
      type: 'set-boundary';
      boundaryIndex: number | null;
      label?: string;
      line?: number;
      narration?: string;
    }
  | {
      type: 'set-min-tracked';
      index: number | null;
      line?: number;
      narration?: string;
    };

export type AlgorithmCategory =
  | 'simple' // Comparison-based (simple)
  | 'efficient' // Comparison-based (efficient)
  | 'distribution'; // Non-comparison-based (distribution)

export type AlgorithmId =
  | 'bubble'
  | 'selection'
  | 'insertion'
  | 'merge'
  | 'quick'
  | 'heap'
  | 'shell'
  | 'radix'
  | 'counting';

export interface ComplexityInfo {
  best: string;
  average: string;
  worst: string;
  space: string;
  stable: boolean;
  inPlace: boolean;
  notes?: string;
}

export interface PseudocodeLine {
  lineNum: number;
  code: string;
  indent: number;
  explanation?: string;
}

export interface AlgorithmDefinition {
  id: AlgorithmId;
  name: string;
  category: AlgorithmCategory;
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  history: string;
  complexity: ComplexityInfo;
  invariantText?: string;
  pseudocode: PseudocodeLine[];
  generateSteps: (initialArray: ArrayElement[]) => Step[];
}

export interface OperationCounts {
  comparisons: number;
  swaps: number;
  writes: number;
  steps: number;
}

export interface CallStackFrame {
  id: string;
  depth: number;
  range: [number, number];
  label?: string;
}

export interface StepSnapshot {
  array: ArrayElement[];
  comparingIndices: [number, number] | null;
  swappingIndices: [number, number] | null;
  overwritingIndex: number | null;
  pivotIndex: number | null;
  activeRange: [number, number] | null;
  activeRangeLabel?: string;
  sortedIndices: Set<number>; // globally final
  locallySortedIndices: Set<number>; // local / pass only
  boundaryIndex: number | null;
  boundaryLabel?: string;
  minTrackedIndex: number | null;
  callStack: CallStackFrame[];
  activeLine: number | null;
  narration: string;
  counts: OperationCounts;
}

export type DatasetPreset =
  | 'random'
  | 'nearly-sorted'
  | 'reversed'
  | 'few-unique'
  | 'already-sorted'
  | 'custom';

export type ColorThemeMode = 'default' | 'high-contrast' | 'deuteranopia';
