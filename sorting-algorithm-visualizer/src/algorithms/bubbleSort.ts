import { ArrayElement, Step, AlgorithmDefinition } from '../types';

export const bubbleSortPseudocode = [
  { lineNum: 1, indent: 0, code: 'procedure bubbleSort(A: list of elements)', explanation: 'Begin bubble sort algorithm' },
  { lineNum: 2, indent: 1, code: 'n := length(A)', explanation: 'Get length of the array' },
  { lineNum: 3, indent: 1, code: 'repeat', explanation: 'Repeat passes until no swaps are needed' },
  { lineNum: 4, indent: 2, code: 'swapped := false', explanation: 'Reset swapped flag for this pass' },
  { lineNum: 5, indent: 2, code: 'for i := 0 to n - 2 do', explanation: 'Iterate through adjacent pairs' },
  { lineNum: 6, indent: 3, code: 'if A[i] > A[i + 1] then', explanation: 'Compare adjacent elements' },
  { lineNum: 7, indent: 4, code: 'swap(A[i], A[i + 1])', explanation: 'Swap elements out of order' },
  { lineNum: 8, indent: 4, code: 'swapped := true', explanation: 'Mark that a swap occurred' },
  { lineNum: 9, indent: 2, code: 'n := n - 1  // largest element settled', explanation: 'Rightmost element is now in its final sorted position' },
  { lineNum: 10, indent: 1, code: 'until not swapped or n <= 1', explanation: 'Array is fully sorted when no swaps occur' },
];

export function generateBubbleSortSteps(initialArray: ArrayElement[]): Step[] {
  const steps: Step[] = [];
  const arr = [...initialArray];
  let n = arr.length;
  let swapped = true;

  if (n <= 1) {
    if (n === 1) {
      steps.push({
        type: 'mark-sorted',
        indices: [0],
        permanent: true,
        line: 10,
        narration: 'Array with 1 element is trivially sorted.',
      });
    }
    return steps;
  }

  while (swapped && n > 1) {
    swapped = false;
    steps.push({
      type: 'set-range',
      range: [0, n - 1],
      label: `Pass window [0..${n - 1}]`,
      line: 4,
      narration: `Starting new pass on unsorted range [0..${n - 1}].`,
    });

    for (let i = 0; i < n - 1; i++) {
      // Compare
      const val1 = arr[i].value;
      const val2 = arr[i + 1].value;
      const needsSwap = val1 > val2;

      steps.push({
        type: 'compare',
        indices: [i, i + 1],
        line: 6,
        narration: `Comparing index ${i} (${val1}) and index ${i + 1} (${val2}) — ${
          needsSwap ? `${val1} > ${val2}, swap needed.` : `${val1} ≤ ${val2}, in correct order.`
        }`,
      });

      if (needsSwap) {
        // Swap
        const temp = arr[i];
        arr[i] = arr[i + 1];
        arr[i + 1] = temp;
        swapped = true;

        steps.push({
          type: 'swap',
          indices: [i, i + 1],
          line: 7,
          narration: `Swapped index ${i} (${val2}) with index ${i + 1} (${val1}).`,
        });
      }
    }

    // Settled element at end of pass
    const settledIndex = n - 1;
    steps.push({
      type: 'mark-sorted',
      indices: [settledIndex],
      permanent: true,
      line: 9,
      narration: `Index ${settledIndex} (value ${arr[settledIndex].value}) is the largest in this pass and is permanently sorted.`,
    });

    n--;
  }

  // If ended early because no swaps, mark the remaining prefix as sorted
  const remaining: number[] = [];
  for (let i = 0; i < n; i++) {
    remaining.push(i);
  }
  if (remaining.length > 0) {
    steps.push({
      type: 'mark-sorted',
      indices: remaining,
      permanent: true,
      line: 10,
      narration: 'No swaps occurred during the pass — remaining prefix is completely sorted!',
    });
  }

  steps.push({
    type: 'set-range',
    range: null,
    line: 10,
    narration: 'Bubble Sort complete! All elements in non-decreasing order.',
  });

  return steps;
}

export const bubbleSortDefinition: AlgorithmDefinition = {
  id: 'bubble',
  name: 'Bubble Sort',
  category: 'simple',
  categoryLabel: 'Comparison-based (simple)',
  shortDescription: 'Repeatedly steps through the list, compares adjacent elements, and swaps them if in wrong order.',
  fullDescription:
    'Bubble Sort is a simple comparison-based sorting algorithm. It repeatedly passes through the array, comparing adjacent elements and bubbling the largest unsorted element to the end of the array. An early-exit optimization halts when a pass makes zero swaps.',
  history:
    'Described as early as 1956 by Edward H. Friend in the ACM paper "Sorting on Electronic Computer Systems". Known primarily for its simplicity and pedagogical value rather than practical efficiency on large datasets.',
  complexity: {
    best: 'O(n)',
    average: 'O(n²)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: true,
    inPlace: true,
    notes: 'Best case O(n) achieved when array is already sorted (with swapped flag optimization).',
  },
  invariantText: 'After pass k, the last k elements are in their final sorted positions and are greater than all previous elements.',
  pseudocode: bubbleSortPseudocode,
  generateSteps: generateBubbleSortSteps,
};
