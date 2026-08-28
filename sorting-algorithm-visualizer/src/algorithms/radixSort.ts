import { ArrayElement, Step, AlgorithmDefinition } from '../types';

export const radixSortPseudocode = [
  { lineNum: 1, indent: 0, code: 'procedure radixSortLSD(A: list of positive integers)', explanation: 'Begin Least Significant Digit (LSD) Radix Sort' },
  { lineNum: 2, indent: 1, code: 'maxVal := findMax(A)', explanation: 'Find maximum element to determine digit count' },
  { lineNum: 3, indent: 1, code: 'for exp := 1; maxVal / exp > 0; exp := exp * 10 do', explanation: 'Iterate through digit places (units, tens, hundreds...)' },
  { lineNum: 4, indent: 2, code: 'countSortByDigit(A, exp)', explanation: 'Perform stable counting sort based on current digit' },
  { lineNum: 5, indent: 3, code: 'count[digit] := count occurrences', explanation: 'Tally frequencies of each digit 0..9' },
  { lineNum: 6, indent: 3, code: 'count[d] := count[d] + count[d - 1]', explanation: 'Accumulate prefix sums for stable output positions' },
  { lineNum: 7, indent: 3, code: 'for i := n - 1 down to 0 do output[--count[d]] := A[i]', explanation: 'Distribute items into output buffer from right to preserve stability' },
  { lineNum: 8, indent: 3, code: 'for i := 0 to n - 1 do A[i] := output[i]', explanation: 'Overwrite array in place from buffer' },
  { lineNum: 9, indent: 1, code: 'markSorted(0..n-1)', explanation: 'Array is globally sorted after all digits processed' },
];

export function generateRadixSortSteps(initialArray: ArrayElement[]): Step[] {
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

  // Find max value
  let maxVal = 0;
  for (let i = 0; i < n; i++) {
    if (arr[i].value > maxVal) {
      maxVal = arr[i].value;
    }
  }

  steps.push({
    type: 'set-range',
    range: [0, n - 1],
    label: `Max Value: ${maxVal}`,
    line: 2,
    narration: `Found maximum value ${maxVal}. Number of digit passes needed: ${Math.max(1, Math.floor(Math.log10(maxVal || 1)) + 1)}.`,
  });

  for (let exp = 1; Math.floor(maxVal / exp) > 0; exp *= 10) {
    const digitName = exp === 1 ? 'Units (1s)' : exp === 10 ? 'Tens (10s)' : exp === 100 ? 'Hundreds (100s)' : `${exp}s`;

    steps.push({
      type: 'set-range',
      range: [0, n - 1],
      label: `Sorting by ${digitName} place`,
      line: 3,
      narration: `Starting counting pass for ${digitName} digit (exp = ${exp}).`,
    });

    const output: ArrayElement[] = new Array(n);
    const count: number[] = new Array(10).fill(0);

    // Count digit occurrences
    for (let i = 0; i < n; i++) {
      const digit = Math.floor(arr[i].value / exp) % 10;
      count[digit]++;
      steps.push({
        type: 'set-pivot',
        index: i,
        line: 5,
        narration: `Inspecting index ${i} (value ${arr[i].value}): ${digitName} digit is ${digit}.`,
      });
    }

    steps.push({
      type: 'set-pivot',
      index: null,
      line: 6,
      narration: `Accumulated digit bucket totals. Calculating prefix sum offsets.`,
    });

    // Prefix sums
    for (let d = 1; d < 10; d++) {
      count[d] += count[d - 1];
    }

    // Build output array in reverse order for stability
    for (let i = n - 1; i >= 0; i--) {
      const digit = Math.floor(arr[i].value / exp) % 10;
      count[digit]--;
      const targetPos = count[digit];
      output[targetPos] = arr[i];
    }

    // Overwrite back into array (PURE OVERWRITE, NOT SWAP)
    for (let i = 0; i < n; i++) {
      arr[i] = output[i];
      steps.push({
        type: 'overwrite',
        index: i,
        value: output[i].value,
        element: output[i],
        line: 8,
        narration: `Writing ${output[i].value} into index ${i} ordered by ${digitName} digit.`,
      });
    }

    // Mark pass as locally sorted
    const allIndices = Array.from({ length: n }, (_, i) => i);
    const isFinalPass = Math.floor(maxVal / (exp * 10)) === 0;

    steps.push({
      type: 'mark-sorted',
      indices: allIndices,
      permanent: isFinalPass,
      line: isFinalPass ? 9 : 8,
      narration: isFinalPass
        ? 'Final digit pass complete! Array is globally sorted.'
        : `Array is now stably sorted up to ${digitName} digit place.`,
    });
  }

  const allIndices = Array.from({ length: n }, (_, i) => i);
  steps.push({
    type: 'mark-sorted',
    indices: allIndices,
    permanent: true,
    line: 9,
    narration: 'Radix Sort (LSD) complete! Solved in non-comparison linear time O(d · (n + k)).',
  });

  steps.push({
    type: 'set-range',
    range: null,
    line: 9,
  });

  return steps;
}

export const radixSortDefinition: AlgorithmDefinition = {
  id: 'radix',
  name: 'Radix Sort (LSD)',
  category: 'distribution',
  categoryLabel: 'Non-comparison-based (distribution)',
  shortDescription: 'Non-comparative integer sorting algorithm that sorts data with integer keys by grouping digits.',
  fullDescription:
    'Least Significant Digit (LSD) Radix Sort sorts keys by processing individual digits from right to left using a stable subroutine (Counting Sort). Because it avoids element-to-element comparisons, it can outperform comparison-based sorts when keys have fixed length.',
  history:
    'Dates back to 1887 and Herman Hollerith’s tabulating machines for the US Census, which sorted punched cards by column. Later adapted for digital computers in 1954 by Harold H. Seward.',
  complexity: {
    best: 'O(d · (n + k))',
    average: 'O(d · (n + k))',
    worst: 'O(d · (n + k))',
    space: 'O(n + k)',
    stable: true,
    inPlace: false,
    notes: 'Where d is number of digits and k is the radix base (10 for decimal). Emits pure array overwrite writes rather than swaps.',
  },
  invariantText: 'After pass d, the array is stably sorted with respect to the d least significant digits.',
  pseudocode: radixSortPseudocode,
  generateSteps: generateRadixSortSteps,
};
