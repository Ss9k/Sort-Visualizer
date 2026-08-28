import { ArrayElement, Step, AlgorithmDefinition } from '../types';

export const selectionSortPseudocode = [
  { lineNum: 1, indent: 0, code: 'procedure selectionSort(A: list of elements)', explanation: 'Begin selection sort' },
  { lineNum: 2, indent: 1, code: 'n := length(A)', explanation: 'Get length of the array' },
  { lineNum: 3, indent: 1, code: 'for i := 0 to n - 2 do', explanation: 'Iterate boundary of sorted prefix' },
  { lineNum: 4, indent: 2, code: 'minIdx := i', explanation: 'Assume current position holds minimum' },
  { lineNum: 5, indent: 2, code: 'for j := i + 1 to n - 1 do', explanation: 'Scan unsorted suffix for smaller element' },
  { lineNum: 6, indent: 3, code: 'if A[j] < A[minIdx] then', explanation: 'Compare current element with minimum found so far' },
  { lineNum: 7, indent: 4, code: 'minIdx := j', explanation: 'Update index of minimum element' },
  { lineNum: 8, indent: 2, code: 'if minIdx ≠ i then', explanation: 'Check if smaller element was found' },
  { lineNum: 9, indent: 3, code: 'swap(A[i], A[minIdx])', explanation: 'Place minimum into its final sorted position' },
  { lineNum: 10, indent: 2, code: 'markSorted(i)', explanation: 'Prefix A[0..i] is now strictly sorted' },
];

export function generateSelectionSortSteps(initialArray: ArrayElement[]): Step[] {
  const steps: Step[] = [];
  const arr = [...initialArray];
  const n = arr.length;

  if (n <= 1) {
    if (n === 1) {
      steps.push({
        type: 'mark-sorted',
        indices: [0],
        permanent: true,
        line: 10,
        narration: 'Single element is trivially sorted.',
      });
    }
    return steps;
  }

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    steps.push({
      type: 'set-boundary',
      boundaryIndex: i,
      label: `Sorted [0..${i - 1}] ⏐ Unsorted [${i}..${n - 1}]`,
      line: 3,
      narration: `Starting pass for position ${i}. Scanning unsorted suffix [${i}..${n - 1}].`,
    });

    steps.push({
      type: 'set-min-tracked',
      index: minIdx,
      line: 4,
      narration: `Initial minimum candidate is index ${i} (value ${arr[i].value}).`,
    });

    for (let j = i + 1; j < n; j++) {
      const valJ = arr[j].value;
      const valMin = arr[minIdx].value;
      const isSmaller = valJ < valMin;

      steps.push({
        type: 'compare',
        indices: [j, minIdx],
        line: 6,
        narration: `Comparing index ${j} (${valJ}) with current minimum at index ${minIdx} (${valMin}) — ${
          isSmaller ? `found new minimum!` : `${valJ} is not smaller.`
        }`,
      });

      if (isSmaller) {
        minIdx = j;
        steps.push({
          type: 'set-min-tracked',
          index: minIdx,
          line: 7,
          narration: `Updated minimum: index ${minIdx} (value ${valJ}).`,
        });
      }
    }

    if (minIdx !== i) {
      const temp = arr[i];
      arr[i] = arr[minIdx];
      arr[minIdx] = temp;

      steps.push({
        type: 'swap',
        indices: [i, minIdx],
        line: 9,
        narration: `Swapped index ${i} (${temp.value}) with minimum at index ${minIdx} (${arr[i].value}).`,
      });
    } else {
      steps.push({
        type: 'set-min-tracked',
        index: minIdx,
        line: 8,
        narration: `Element at index ${i} (${arr[i].value}) is already the minimum. No swap needed.`,
      });
    }

    // Reset min tracker and mark index i sorted
    steps.push({
      type: 'set-min-tracked',
      index: null,
      line: 10,
    });

    steps.push({
      type: 'mark-sorted',
      indices: [i],
      permanent: true,
      line: 10,
      narration: `Index ${i} (value ${arr[i].value}) is now permanently placed in sorted position.`,
    });
  }

  // Last remaining element
  steps.push({
    type: 'mark-sorted',
    indices: [n - 1],
    permanent: true,
    line: 10,
    narration: `Final element at index ${n - 1} (value ${arr[n - 1].value}) is naturally in position.`,
  });

  steps.push({
    type: 'set-boundary',
    boundaryIndex: null,
    line: 10,
    narration: 'Selection Sort complete! Whole array is sorted.',
  });

  return steps;
}

export const selectionSortDefinition: AlgorithmDefinition = {
  id: 'selection',
  name: 'Selection Sort',
  category: 'simple',
  categoryLabel: 'Comparison-based (simple)',
  shortDescription: 'Finds the minimum element from the unsorted sublist and places it at the beginning.',
  fullDescription:
    'Selection Sort divides the array into a sorted prefix on the left and an unsorted suffix on the right. In each pass, it linearly scans the unsorted portion to find the smallest element, then swaps it into the boundary position.',
  history:
    'One of the oldest sorting algorithms, intuitive for humans sorting cards by hand. Notable for making at most O(n) swaps, which is optimal when write operations are significantly more expensive than comparisons.',
  complexity: {
    best: 'O(n²)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: false,
    inPlace: true,
    notes: 'Makes at most n - 1 swaps total, but always requires O(n²) comparisons regardless of initial order.',
  },
  invariantText: 'Subarray A[0..i-1] contains the i smallest elements of the array in fully sorted order.',
  pseudocode: selectionSortPseudocode,
  generateSteps: generateSelectionSortSteps,
};
