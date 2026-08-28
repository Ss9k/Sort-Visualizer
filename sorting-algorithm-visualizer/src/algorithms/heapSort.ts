import { ArrayElement, Step, AlgorithmDefinition } from '../types';

export const heapSortPseudocode = [
  { lineNum: 1, indent: 0, code: 'procedure heapSort(A: list of elements)', explanation: 'Begin heap sort' },
  { lineNum: 2, indent: 1, code: 'buildMaxHeap(A)', explanation: 'Transform array into a valid max-heap' },
  { lineNum: 3, indent: 1, code: 'for i := n - 1 down to 1 do', explanation: 'Extract maximum element from heap root to end' },
  { lineNum: 4, indent: 2, code: 'swap(A[0], A[i])', explanation: 'Move current max to end of array' },
  { lineNum: 5, indent: 2, code: 'markSorted(i)', explanation: 'Element at i is now in its final position' },
  { lineNum: 6, indent: 2, code: 'siftDown(A, 0, i)', explanation: 'Restore max-heap property for reduced heap' },
  { lineNum: 7, indent: 0, code: 'procedure siftDown(A, root, heapSize)', explanation: 'Heapify sub-tree rooted at index root' },
  { lineNum: 8, indent: 1, code: 'find largest among root, leftChild, rightChild', explanation: 'Check heap property violation' },
  { lineNum: 9, indent: 1, code: 'if largest ≠ root then', explanation: 'If child is larger, swap and recurse down' },
  { lineNum: 10, indent: 2, code: 'swap(A[root], A[largest]); siftDown(A, largest, heapSize)', explanation: 'Continue sifting down' },
];

export function generateHeapSortSteps(initialArray: ArrayElement[]): Step[] {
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

  function siftDown(root: number, heapSize: number) {
    let current = root;

    while (true) {
      let largest = current;
      const left = 2 * current + 1;
      const right = 2 * current + 2;

      if (left < heapSize) {
        steps.push({
          type: 'compare',
          indices: [left, largest],
          line: 8,
          narration: `Comparing left child at index ${left} (${arr[left].value}) with current largest at index ${largest} (${arr[largest].value}).`,
        });
        if (arr[left].value > arr[largest].value) {
          largest = left;
        }
      }

      if (right < heapSize) {
        steps.push({
          type: 'compare',
          indices: [right, largest],
          line: 8,
          narration: `Comparing right child at index ${right} (${arr[right].value}) with current largest at index ${largest} (${arr[largest].value}).`,
        });
        if (arr[right].value > arr[largest].value) {
          largest = right;
        }
      }

      if (largest !== current) {
        const temp = arr[current];
        arr[current] = arr[largest];
        arr[largest] = temp;

        steps.push({
          type: 'swap',
          indices: [current, largest],
          line: 10,
          narration: `Sifting down: swapped index ${current} (${temp.value}) with child at index ${largest} (${arr[current].value}).`,
        });

        current = largest;
      } else {
        break;
      }
    }
  }

  // Build max heap
  steps.push({
    type: 'set-range',
    range: [0, n - 1],
    label: 'Building Max-Heap',
    line: 2,
    narration: 'Building initial Max-Heap from bottom-up.',
  });

  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(i, n);
  }

  steps.push({
    type: 'set-range',
    range: [0, n - 1],
    label: 'Max-Heap Ready',
    line: 2,
    narration: 'Max-heap constructed. Root element (index 0) is guaranteed maximum.',
  });

  // Extract from heap
  for (let i = n - 1; i > 0; i--) {
    steps.push({
      type: 'set-range',
      range: [0, i],
      label: `Heap size: ${i + 1}`,
      line: 3,
      narration: `Extracting max element from root (index 0, value ${arr[0].value}) to position ${i}.`,
    });

    const temp = arr[0];
    arr[0] = arr[i];
    arr[i] = temp;

    steps.push({
      type: 'swap',
      indices: [0, i],
      line: 4,
      narration: `Swapped root max ${temp.value} with element ${arr[0].value} at index ${i}.`,
    });

    steps.push({
      type: 'mark-sorted',
      indices: [i],
      permanent: true,
      line: 5,
      narration: `Index ${i} (value ${arr[i].value}) is now permanently placed in final sorted position.`,
    });

    siftDown(0, i);
  }

  // Mark index 0 sorted
  steps.push({
    type: 'mark-sorted',
    indices: [0],
    permanent: true,
    line: 5,
    narration: 'Index 0 holds final smallest element. Array is fully sorted!',
  });

  steps.push({
    type: 'set-range',
    range: null,
    line: 5,
  });

  return steps;
}

export const heapSortDefinition: AlgorithmDefinition = {
  id: 'heap',
  name: 'Heap Sort',
  category: 'efficient',
  categoryLabel: 'Comparison-based (efficient)',
  shortDescription: 'Builds a binary max-heap, then repeatedly extracts the maximum element to the end.',
  fullDescription:
    'Heap Sort organizes the array into a complete binary tree satisfying the heap property (parent ≥ children). It repeatedly swaps the root maximum with the last unsorted element, reduces heap size, and restores the heap property using siftDown.',
  history:
    'Invented by J. W. J. Williams in 1964 with the introduction of the binary heap data structure, with siftDown refinements by Robert W. Floyd. Famous for guaranteed O(n log n) worst-case time with O(1) auxiliary space.',
  complexity: {
    best: 'O(n log n)',
    average: 'O(n log n)',
    worst: 'O(n log n)',
    space: 'O(1)',
    stable: false,
    inPlace: true,
    notes: 'Guaranteed O(n log n) in all cases without extra memory allocation. Poor cache locality compared to QuickSort.',
  },
  invariantText: 'At start of iteration i, A[0..i] is a valid max-heap, and A[i+1..n-1] contains the n-1-i largest elements in sorted order.',
  pseudocode: heapSortPseudocode,
  generateSteps: generateHeapSortSteps,
};
