import { ArrayElement, Step, AlgorithmDefinition } from '../types';

export const countingSortPseudocode = [
  { lineNum: 1, indent: 0, code: 'procedure countingSort(A: list of integers)', explanation: 'Begin counting sort' },
  { lineNum: 2, indent: 1, code: 'minVal := findMin(A); maxVal := findMax(A)', explanation: 'Determine key value range [minVal..maxVal]' },
  { lineNum: 3, indent: 1, code: 'count := array of size (maxVal - minVal + 1) filled with 0', explanation: 'Initialize frequency tally array' },
  { lineNum: 4, indent: 1, code: 'for each x in A do count[x - minVal]++', explanation: 'Count occurrence frequency of each distinct value' },
  { lineNum: 5, indent: 1, code: 'for i := 1 to length(count) - 1 do count[i] += count[i - 1]', explanation: 'Compute running prefix sums for target offsets' },
  { lineNum: 6, indent: 1, code: 'for i := n - 1 down to 0 do output[--count[A[i] - minVal]] := A[i]', explanation: 'Place elements into output buffer stably' },
  { lineNum: 7, indent: 1, code: 'for i := 0 to n - 1 do A[i] := output[i]', explanation: 'Write sorted output buffer into original array' },
  { lineNum: 8, indent: 1, code: 'markSorted(0..n-1)', explanation: 'Array is permanently sorted in O(n + k) time' },
];

export function generateCountingSortSteps(initialArray: ArrayElement[]): Step[] {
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
        narration: 'Single element is already sorted.',
      });
    }
    return steps;
  }

  let minVal = arr[0].value;
  let maxVal = arr[0].value;

  for (let i = 1; i < n; i++) {
    if (arr[i].value < minVal) minVal = arr[i].value;
    if (arr[i].value > maxVal) maxVal = arr[i].value;
  }

  const range = maxVal - minVal + 1;

  steps.push({
    type: 'set-range',
    range: [0, n - 1],
    label: `Value Range: [${minVal}..${maxVal}] (k = ${range})`,
    line: 2,
    narration: `Key range found: min = ${minVal}, max = ${maxVal} (span k = ${range}).`,
  });

  const count = new Array(range).fill(0);

  // Tally occurrences
  for (let i = 0; i < n; i++) {
    const val = arr[i].value;
    count[val - minVal]++;

    steps.push({
      type: 'set-pivot',
      index: i,
      line: 4,
      narration: `Tallying index ${i} (value ${val}): count[${val}] is now ${count[val - minVal]}.`,
    });
  }

  steps.push({
    type: 'set-pivot',
    index: null,
    line: 5,
    narration: 'Frequencies tallied. Calculating cumulative prefix sums.',
  });

  // Prefix sums
  for (let i = 1; i < range; i++) {
    count[i] += count[i - 1];
  }

  // Stable output placement
  const output: ArrayElement[] = new Array(n);
  for (let i = n - 1; i >= 0; i--) {
    const val = arr[i].value;
    count[val - minVal]--;
    const targetIdx = count[val - minVal];
    output[targetIdx] = arr[i];
  }

  // Overwrites back into original array
  for (let i = 0; i < n; i++) {
    arr[i] = output[i];
    steps.push({
      type: 'overwrite',
      index: i,
      value: output[i].value,
      element: output[i],
      line: 7,
      narration: `Writing stably placed value ${output[i].value} into index ${i}.`,
    });
  }

  const allIndices = Array.from({ length: n }, (_, i) => i);
  steps.push({
    type: 'mark-sorted',
    indices: allIndices,
    permanent: true,
    line: 8,
    narration: 'Counting Sort complete! Linear execution in O(n + k).',
  });

  steps.push({
    type: 'set-range',
    range: null,
    line: 8,
  });

  return steps;
}

export const countingSortDefinition: AlgorithmDefinition = {
  id: 'counting',
  name: 'Counting Sort',
  category: 'distribution',
  categoryLabel: 'Non-comparison-based (distribution)',
  shortDescription: 'Counts the number of objects having distinct key values and uses arithmetic to determine positions.',
  fullDescription:
    'Counting Sort operates by counting the number of objects that have each distinct key value, then calculating the prefix sum to directly determine each element’s position in the output array. It does not perform comparisons between elements.',
  history:
    'Invented by Harold H. Seward in 1954 in his MIT Master’s thesis. Serves as the foundational stable subroutine for Radix Sort.',
  complexity: {
    best: 'O(n + k)',
    average: 'O(n + k)',
    worst: 'O(n + k)',
    space: 'O(n + k)',
    stable: true,
    inPlace: false,
    notes: 'Where k is the key range (max - min + 1). Extremely fast when k = O(n), but memory-inefficient if range k >> n.',
  },
  invariantText: 'Output array is built strictly in stable order by reading input right-to-left with accumulated prefix counts.',
  pseudocode: countingSortPseudocode,
  generateSteps: generateCountingSortSteps,
};
