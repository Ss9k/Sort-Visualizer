import { ArrayElement, Step, AlgorithmDefinition } from '../types';

export const mergeSortPseudocode = [
  { lineNum: 1, indent: 0, code: 'procedure mergeSort(A, left, right)', explanation: 'Begin recursive merge sort on sub-array [left..right]' },
  { lineNum: 2, indent: 1, code: 'if left < right then', explanation: 'Base case check: single element or invalid range' },
  { lineNum: 3, indent: 2, code: 'mid := floor((left + right) / 2)', explanation: 'Find midpoint to divide into two halves' },
  { lineNum: 4, indent: 2, code: 'mergeSort(A, left, mid)', explanation: 'Recursively sort left half' },
  { lineNum: 5, indent: 2, code: 'mergeSort(A, mid + 1, right)', explanation: 'Recursively sort right half' },
  { lineNum: 6, indent: 2, code: 'merge(A, left, mid, right)', explanation: 'Merge the two sorted halves' },
  { lineNum: 7, indent: 0, code: 'procedure merge(A, left, mid, right)', explanation: 'Combine two sorted adjacent sublists' },
  { lineNum: 8, indent: 1, code: 'compare & pick smaller from L or R', explanation: 'Compare heads of left and right lists' },
  { lineNum: 9, indent: 1, code: 'overwrite A[k] := chosen element', explanation: 'Write smaller element into target position in A' },
  { lineNum: 10, indent: 1, code: 'copy remaining elements into A', explanation: 'Flush any remaining elements' },
];

export function generateMergeSortSteps(initialArray: ArrayElement[]): Step[] {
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

  function merge(left: number, mid: number, right: number, depth: number) {
    steps.push({
      type: 'set-range',
      range: [left, right],
      label: `Merging [${left}..${mid}] & [${mid + 1}..${right}]`,
      line: 7,
      narration: `Merging sorted sub-arrays [${left}..${mid}] and [${mid + 1}..${right}].`,
    });

    const leftArr = arr.slice(left, mid + 1);
    const rightArr = arr.slice(mid + 1, right + 1);

    let i = 0;
    let j = 0;
    let k = left;

    while (i < leftArr.length && j < rightArr.length) {
      const origLeftIdx = left + i;
      const origRightIdx = mid + 1 + j;

      const leftVal = leftArr[i].value;
      const rightVal = rightArr[j].value;

      steps.push({
        type: 'compare',
        indices: [origLeftIdx, origRightIdx],
        line: 8,
        narration: `Comparing left element (${leftVal}) at temp pos ${i} with right element (${rightVal}) at temp pos ${j}.`,
      });

      if (leftVal <= rightVal) {
        // Stable comparison: <= favors left element
        arr[k] = leftArr[i];
        steps.push({
          type: 'overwrite',
          index: k,
          value: leftArr[i].value,
          element: leftArr[i],
          line: 9,
          narration: `Writing smaller/equal left element ${leftVal} to index ${k}.`,
        });
        i++;
      } else {
        arr[k] = rightArr[j];
        steps.push({
          type: 'overwrite',
          index: k,
          value: rightArr[j].value,
          element: rightArr[j],
          line: 9,
          narration: `Writing smaller right element ${rightVal} to index ${k}.`,
        });
        j++;
      }
      k++;
    }

    while (i < leftArr.length) {
      arr[k] = leftArr[i];
      steps.push({
        type: 'overwrite',
        index: k,
        value: leftArr[i].value,
        element: leftArr[i],
        line: 10,
        narration: `Copying remaining left element ${leftArr[i].value} to index ${k}.`,
      });
      i++;
      k++;
    }

    while (j < rightArr.length) {
      arr[k] = rightArr[j];
      steps.push({
        type: 'overwrite',
        index: k,
        value: rightArr[j].value,
        element: rightArr[j],
        line: 10,
        narration: `Copying remaining right element ${rightArr[j].value} to index ${k}.`,
      });
      j++;
      k++;
    }

    const mergedIndices: number[] = [];
    for (let idx = left; idx <= right; idx++) {
      mergedIndices.push(idx);
    }
    steps.push({
      type: 'mark-sorted',
      indices: mergedIndices,
      permanent: left === 0 && right === n - 1,
      line: 10,
      narration: `Sub-range [${left}..${right}] is now merged in sorted order.`,
    });
  }

  function sort(left: number, right: number, depth: number) {
    steps.push({
      type: 'recursion-enter',
      range: [left, right],
      depth,
      label: `mergeSort([${left}..${right}], depth: ${depth})`,
      line: 1,
      narration: `Entering mergeSort for range [${left}..${right}] at recursion depth ${depth}.`,
    });

    if (left >= right) {
      steps.push({
        type: 'mark-sorted',
        indices: [left],
        permanent: false,
        line: 2,
        narration: `Base case: single element at index ${left} is trivially sorted.`,
      });
      steps.push({
        type: 'recursion-exit',
        depth,
        line: 2,
        narration: `Exiting mergeSort for base case index ${left}.`,
      });
      return;
    }

    const mid = Math.floor((left + right) / 2);

    steps.push({
      type: 'set-range',
      range: [left, right],
      label: `Splitting [${left}..${right}] at mid ${mid}`,
      line: 3,
      narration: `Dividing range [${left}..${right}] at mid-point ${mid}.`,
    });

    sort(left, mid, depth + 1);
    sort(mid + 1, right, depth + 1);

    merge(left, mid, right, depth);

    steps.push({
      type: 'recursion-exit',
      depth,
      line: 6,
      narration: `Finished mergeSort for range [${left}..${right}].`,
    });
  }

  sort(0, n - 1, 0);

  const allIndices = Array.from({ length: n }, (_, i) => i);
  steps.push({
    type: 'mark-sorted',
    indices: allIndices,
    permanent: true,
    line: 10,
    narration: 'Merge Sort complete! Array fully sorted in O(n log n) time.',
  });

  steps.push({
    type: 'set-range',
    range: null,
    line: 10,
  });

  return steps;
}

export const mergeSortDefinition: AlgorithmDefinition = {
  id: 'merge',
  name: 'Merge Sort',
  category: 'efficient',
  categoryLabel: 'Comparison-based (efficient)',
  shortDescription: 'Divide-and-conquer algorithm that divides the array into halves, sorts them, and merges them.',
  fullDescription:
    'Merge Sort recursively divides the list into sub-lists until each has only 1 element, then repeatedly merges pairs of sorted sub-lists back together in non-decreasing order. It guarantees O(n log n) time in all cases.',
  history:
    'Invented by John von Neumann in 1945. It is a canonical example of divide-and-conquer strategy, highly valued for external sorting (data exceeding RAM) and linked lists.',
  complexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(n)',
    stable: true,
    inPlace: false,
    notes: 'Guaranteed O(n log n) even in the worst case. Requires auxiliary O(n) memory for the merge buffer.',
  },
  invariantText: 'At every merge step, the two input sublists are already sorted, and the merged output preserves stable relative order.',
  pseudocode: mergeSortPseudocode,
  generateSteps: generateMergeSortSteps,
};
