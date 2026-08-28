import { ArrayElement, Step, AlgorithmDefinition } from '../types';

export const quickSortPseudocode = [
  { lineNum: 1, indent: 0, code: 'procedure quickSort(A, low, high)', explanation: 'Begin quick sort on partition [low..high]' },
  { lineNum: 2, indent: 1, code: 'if low < high then', explanation: 'Base case check' },
  { lineNum: 3, indent: 2, code: 'p := partition(A, low, high)', explanation: 'Partition array and obtain pivot final index' },
  { lineNum: 4, indent: 2, code: 'quickSort(A, low, p - 1)', explanation: 'Recursively sort elements left of pivot' },
  { lineNum: 5, indent: 2, code: 'quickSort(A, p + 1, high)', explanation: 'Recursively sort elements right of pivot' },
  { lineNum: 6, indent: 0, code: 'procedure partition(A, low, high)', explanation: 'Lomuto partition scheme' },
  { lineNum: 7, indent: 1, code: 'pivot := A[high], i := low - 1', explanation: 'Choose rightmost element as pivot' },
  { lineNum: 8, indent: 1, code: 'for j := low to high - 1 do', explanation: 'Scan partition comparing with pivot' },
  { lineNum: 9, indent: 2, code: 'if A[j] < pivot then swap(A[++i], A[j])', explanation: 'Move elements smaller than pivot to left' },
  { lineNum: 10, indent: 1, code: 'swap(A[i + 1], A[high]) // place pivot', explanation: 'Place pivot in its final sorted position' },
];

export function generateQuickSortSteps(initialArray: ArrayElement[]): Step[] {
  const steps: Step[] = [];
  const arr = [...initialArray];
  const n = arr.length;

  if (n <= 1) {
    if (n === 1) {
      steps.push({
        type: 'mark-sorted',
        indices: [0],
        permanent: true,
        line: 2,
        narration: 'Single element is already sorted.',
      });
    }
    return steps;
  }

  function partition(low: number, high: number, depth: number): number {
    const pivot = arr[high];
    steps.push({
      type: 'set-range',
      range: [low, high],
      label: `Partition window [${low}..${high}]`,
      line: 6,
      narration: `Partitioning window [${low}..${high}] with pivot ${pivot.value} at index ${high}.`,
    });

    steps.push({
      type: 'set-pivot',
      index: high,
      line: 7,
      narration: `Selected pivot: value ${pivot.value} at index ${high}.`,
    });

    let i = low - 1;

    for (let j = low; j < high; j++) {
      const valJ = arr[j].value;
      const isSmaller = valJ < pivot.value;

      steps.push({
        type: 'compare',
        indices: [j, high],
        line: 9,
        narration: `Comparing index ${j} (${valJ}) with pivot (${pivot.value}) — ${
          isSmaller ? `${valJ} < ${pivot.value}, moving to left partition.` : `${valJ} ≥ ${pivot.value}, stays on right.`
        }`,
      });

      if (isSmaller) {
        i++;
        if (i !== j) {
          const temp = arr[i];
          arr[i] = arr[j];
          arr[j] = temp;

          steps.push({
            type: 'swap',
            indices: [i, j],
            line: 9,
            narration: `Swapped index ${i} (${arr[i].value}) and index ${j} (${arr[j].value}) into lower sub-partition.`,
          });
        }
      }
    }

    // Place pivot at i + 1
    const finalPivotIdx = i + 1;
    if (finalPivotIdx !== high) {
      const temp = arr[finalPivotIdx];
      arr[finalPivotIdx] = arr[high];
      arr[high] = temp;

      steps.push({
        type: 'swap',
        indices: [finalPivotIdx, high],
        line: 10,
        narration: `Placing pivot ${pivot.value} into its final sorted position at index ${finalPivotIdx}.`,
      });
    }

    steps.push({
      type: 'set-pivot',
      index: null,
      line: 10,
    });

    steps.push({
      type: 'mark-sorted',
      indices: [finalPivotIdx],
      permanent: true,
      line: 10,
      narration: `Pivot ${pivot.value} is now permanently sorted at index ${finalPivotIdx}.`,
    });

    return finalPivotIdx;
  }

  function sort(low: number, high: number, depth: number) {
    steps.push({
      type: 'recursion-enter',
      range: [low, high],
      depth,
      label: `quickSort([${low}..${high}], depth: ${depth})`,
      line: 1,
      narration: `Entering quickSort on range [${low}..${high}] at recursion depth ${depth}.`,
    });

    if (low < high) {
      const p = partition(low, high, depth);

      sort(low, p - 1, depth + 1);
      sort(p + 1, high, depth + 1);
    } else if (low === high) {
      steps.push({
        type: 'mark-sorted',
        indices: [low],
        permanent: true,
        line: 2,
        narration: `Single element at index ${low} is permanently sorted.`,
      });
    }

    steps.push({
      type: 'recursion-exit',
      depth,
      line: 5,
      narration: `Exited quickSort for range [${low}..${high}].`,
    });
  }

  sort(0, n - 1, 0);

  const allIndices = Array.from({ length: n }, (_, i) => i);
  steps.push({
    type: 'mark-sorted',
    indices: allIndices,
    permanent: true,
    line: 5,
    narration: 'Quick Sort complete! All partitions resolved.',
  });

  steps.push({
    type: 'set-range',
    range: null,
    line: 5,
  });

  return steps;
}

export const quickSortDefinition: AlgorithmDefinition = {
  id: 'quick',
  name: 'Quick Sort',
  category: 'efficient',
  categoryLabel: 'Comparison-based (efficient)',
  shortDescription: 'Picks an element as pivot and partitions the given array around the picked pivot.',
  fullDescription:
    'Quick Sort chooses a pivot element and partitions the array such that all elements smaller than the pivot precede it, and all larger elements follow it. It then recursively applies the same strategy to the sub-arrays. It is widely considered one of the fastest practical sorting algorithms.',
  history:
    'Developed in 1959 by British computer scientist Tony Hoare and published in 1961. It remains one of the most widely used general-purpose sorting algorithms in operating systems and standard libraries.',
  complexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n²)',
    space: 'O(log n)',
    stable: false,
    inPlace: true,
    notes: 'Worst case O(n²) occurs on already sorted array with naive pivot selection. Uses O(log n) auxiliary stack space.',
  },
  invariantText: 'After partitioning around pivot p, all elements A[low..p-1] ≤ A[p] ≤ A[p+1..high], and A[p] is permanently in place.',
  pseudocode: quickSortPseudocode,
  generateSteps: generateQuickSortSteps,
};
