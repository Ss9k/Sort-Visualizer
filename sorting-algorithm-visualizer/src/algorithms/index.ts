import { AlgorithmDefinition, AlgorithmId, AlgorithmCategory } from '../types';
import { bubbleSortDefinition } from './bubbleSort';
import { selectionSortDefinition } from './selectionSort';
import { insertionSortDefinition } from './insertionSort';
import { mergeSortDefinition } from './mergeSort';
import { quickSortDefinition } from './quickSort';
import { heapSortDefinition } from './heapSort';
import { shellSortDefinition } from './shellSort';
import { radixSortDefinition } from './radixSort';
import { countingSortDefinition } from './countingSort';

export const ALGORITHMS: Record<AlgorithmId, AlgorithmDefinition> = {
  bubble: bubbleSortDefinition,
  selection: selectionSortDefinition,
  insertion: insertionSortDefinition,
  merge: mergeSortDefinition,
  quick: quickSortDefinition,
  heap: heapSortDefinition,
  shell: shellSortDefinition,
  radix: radixSortDefinition,
  counting: countingSortDefinition,
};

export const ALGORITHM_LIST: AlgorithmDefinition[] = [
  bubbleSortDefinition,
  selectionSortDefinition,
  insertionSortDefinition,
  mergeSortDefinition,
  quickSortDefinition,
  heapSortDefinition,
  shellSortDefinition,
  radixSortDefinition,
  countingSortDefinition,
];

export const CATEGORIES: { id: AlgorithmCategory; label: string; description: string }[] = [
  {
    id: 'simple',
    label: 'Comparison-based (simple)',
    description: 'Quadratic O(n²) algorithms with simple conceptual mechanisms, ideal for small inputs and learning.',
  },
  {
    id: 'efficient',
    label: 'Comparison-based (efficient)',
    description: 'Sub-quadratic O(n log n) divide-and-conquer and heap-based algorithms designed for general purpose scale.',
  },
  {
    id: 'distribution',
    label: 'Non-comparison-based (distribution)',
    description: 'Linear O(n + k) distribution and integer-based algorithms using index mapping rather than pairwise comparisons.',
  },
];
