import { ArrayElement, Step, AlgorithmDefinition } from '../types';

export const insertionSortPseudocode = [
  { lineNum: 1, indent: 0, code: 'procedure insertionSort(A: list of elements)', explanation: 'Begin insertion sort' },
  { lineNum: 2, indent: 1, code: 'n := length(A)', explanation: 'Get length of the array' },
  { lineNum: 3, indent: 1, code: 'for i := 1 to n - 1 do', explanation: 'Iterate from second element to end' },
  { lineNum: 4, indent: 2, code: 'key := A[i]', explanation: 'Pick key element to be inserted into sorted prefix' },
  { lineNum: 5, indent: 2, code: 'j := i - 1', explanation: 'Start comparison from right of sorted prefix' },
  { lineNum: 6, indent: 2, code: 'while j >= 0 and A[j] > key do', explanation: 'Find insertion point while shifting greater elements' },
  { lineNum: 7, indent: 3, code: 'A[j + 1] := A[j]', explanation: 'Shift element to the right' },
  { lineNum: 8, indent: 3, code: 'j := j - 1', explanation: 'Move backward in sorted prefix' },
  { lineNum: 9, indent: 2, code: 'A[j + 1] := key', explanation: 'Insert key into its correct position' },
  { lineNum: 10, indent: 1, code: 'markSorted(0..i)', explanation: 'Subarray A[0..i] is now completely sorted' },
];

export function generateInsertionSortSteps(initialArray: ArrayElement[]): Step[] {
  const steps: Step[] = [];
  const arr = [...initialArray];
  const n = arr.length;

  if (n <= 1) {
    if (n === 1) {
      steps.push({
        type: 'mark-sorted',
        indices: [0],
        permanent: true,
        line: 1,
        narration: 'Single element array is already sorted.',
      });
    }
    return steps;
  }

  // Index 0 is trivially sorted locally
  steps.push({
    type: 'mark-sorted',
    indices: [0],
    permanent: false,
    line: 1,
    narration: 'Single element prefix A[0] is trivially sorted.',
  });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    steps.push({
      type: 'set-boundary',
      boundaryIndex: i,
      label: `Sorted [0..${i - 1}] ⏐ Inserting index ${i}`,
      line: 4,
      narration: `Inserting element at index ${i} (value ${key.value}) into sorted prefix [0..${i - 1}].`,
    });

    steps.push({
      type: 'set-pivot',
      index: i,
      line: 4,
      narration: `Current key to insert is ${key.value} (index ${i}).`,
    });

    while (j >= 0) {
      const valJ = arr[j].value;
      const needsShift = valJ > key.value;

      steps.push({
        type: 'compare',
        indices: [j, j + 1],
        line: 6,
        narration: `Comparing key (${key.value}) at index ${j + 1} with prefix element at index ${j} (${valJ}) — ${
          needsShift ? `${valJ} > ${key.value}, shifting right.` : `${valJ} ≤ ${key.value}, insertion position found.`
        }`,
      });

      if (needsShift) {
        // Shift arr[j] to arr[j+1]
        arr[j + 1] = arr[j];
        steps.push({
          type: 'swap',
          indices: [j, j + 1],
          line: 7,
          narration: `Shifted element ${valJ} from index ${j} to index ${j + 1}.`,
        });
        arr[j] = key;
        j--;
      } else {
        break;
      }
    }

    arr[j + 1] = key;
    steps.push({
      type: 'set-pivot',
      index: null,
      line: 9,
      narration: `Key ${key.value} placed at index ${j + 1}.`,
    });

    const currentSorted: number[] = [];
    for (let k = 0; k <= i; k++) {
      currentSorted.push(k);
    }
    steps.push({
      type: 'mark-sorted',
      indices: currentSorted,
      permanent: i === n - 1,
      line: 10,
      narration: `Subarray A[0..${i}] is now sorted.`,
    });
  }

  // All permanently sorted
  const allIndices = Array.from({ length: n }, (_, i) => i);
  steps.push({
    type: 'mark-sorted',
    indices: allIndices,
    permanent: true,
    line: 10,
    narration: 'Insertion Sort complete! Entire array is sorted.',
  });

  steps.push({
    type: 'set-boundary',
    boundaryIndex: null,
    line: 10,
  });

  return steps;
}

export const insertionSortDefinition: AlgorithmDefinition = {
  id: 'insertion',
  name: 'Insertion Sort',
  category: 'simple',
  categoryLabel: 'Comparison-based (simple)',
  shortDescription: 'Builds the final sorted array one item at a time by inserting each element into its proper position.',
  fullDescription:
    'Insertion Sort iterates over the array, taking one element at a time and inserting it into its correct position within the already-sorted prefix. Highly efficient for small datasets (n < 30) and nearly-sorted arrays.',
  history:
    'Described by John Mauchly in 1946 during the development of early electronic computers. Commonly used in hybrid algorithms like Timsort (used in Python and Java) and Introsort (used in C++ std::sort) for small sub-arrays.',
  complexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: true,
    inPlace: true,
    notes: 'O(n) best case when array is already sorted. Adaptive: running time is linear in the number of inversions.',
  },
  invariantText: 'At start of iteration i, subarray A[0..i-1] contains the original elements in sorted relative order.',
  pseudocode: insertionSortPseudocode,
  generateSteps: generateInsertionSortSteps,
};
