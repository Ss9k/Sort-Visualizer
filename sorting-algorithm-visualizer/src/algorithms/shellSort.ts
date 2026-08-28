import { ArrayElement, Step, AlgorithmDefinition } from '../types';

export const shellSortPseudocode = [
  { lineNum: 1, indent: 0, code: 'procedure shellSort(A: list of elements)', explanation: 'Begin Shell sort' },
  { lineNum: 2, indent: 1, code: 'for gap := floor(n/2) down to 1 (gap := floor(gap/2)) do', explanation: 'Decrease gap sequence' },
  { lineNum: 3, indent: 2, code: 'for i := gap to n - 1 do', explanation: 'Perform gapped insertion sort' },
  { lineNum: 4, indent: 3, code: 'temp := A[i]', explanation: 'Hold element to be inserted in h-sorted chain' },
  { lineNum: 5, indent: 3, code: 'j := i', explanation: 'Start comparison backward by step size gap' },
  { lineNum: 6, indent: 3, code: 'while j >= gap and A[j - gap] > temp do', explanation: 'Compare elements separated by gap' },
  { lineNum: 7, indent: 4, code: 'A[j] := A[j - gap]; j := j - gap', explanation: 'Shift element forward by gap' },
  { lineNum: 8, indent: 3, code: 'A[j] := temp', explanation: 'Insert temp into its gapped position' },
  { lineNum: 9, indent: 1, code: 'markSorted(0..n-1)', explanation: 'Array is fully sorted when gap reaches 1' },
];

export function generateShellSortSteps(initialArray: ArrayElement[]): Step[] {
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

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    steps.push({
      type: 'set-range',
      range: [0, n - 1],
      label: `Current Gap: ${gap}`,
      line: 2,
      narration: `Starting gapped insertion pass with gap = ${gap}.`,
    });

    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      let j = i;

      steps.push({
        type: 'set-pivot',
        index: i,
        line: 4,
        narration: `Evaluating index ${i} (value ${temp.value}) with gap ${gap}.`,
      });

      while (j >= gap) {
        const valPrev = arr[j - gap].value;
        const needsShift = valPrev > temp.value;

        steps.push({
          type: 'compare',
          indices: [j - gap, j],
          line: 6,
          narration: `Comparing index ${j - gap} (${valPrev}) and index ${j} (${temp.value}) separated by gap ${gap} — ${
            needsShift ? `${valPrev} > ${temp.value}, shifting right.` : `${valPrev} ≤ ${temp.value}, in order.`
          }`,
        });

        if (needsShift) {
          arr[j] = arr[j - gap];
          steps.push({
            type: 'swap',
            indices: [j - gap, j],
            line: 7,
            narration: `Shifted index ${j - gap} (${valPrev}) forward by gap ${gap} to index ${j}.`,
          });
          arr[j - gap] = temp;
          j -= gap;
        } else {
          break;
        }
      }

      arr[j] = temp;
    }

    steps.push({
      type: 'set-pivot',
      index: null,
      line: 8,
    });
  }

  const allIndices = Array.from({ length: n }, (_, i) => i);
  steps.push({
    type: 'mark-sorted',
    indices: allIndices,
    permanent: true,
    line: 9,
    narration: 'Shell Sort complete! The array is fully sorted.',
  });

  steps.push({
    type: 'set-range',
    range: null,
    line: 9,
  });

  return steps;
}

export const shellSortDefinition: AlgorithmDefinition = {
  id: 'shell',
  name: 'Shell Sort',
  category: 'efficient',
  categoryLabel: 'Comparison-based (efficient)',
  shortDescription: 'Generalization of insertion sort that allows exchanges of elements that are far apart.',
  fullDescription:
    'Shell Sort works by sorting pairs of elements far apart from each other, then progressively reducing the gap between elements to be compared. Starting with far-apart elements moves out-of-place elements into position much faster than simple nearest-neighbor exchange.',
  history:
    'Invented by Donald Shell in 1959. It was the first algorithm to break the quadratic O(n²) time barrier for comparison sorting without requiring extra storage.',
  complexity: {
    best: 'O(n log n)',
    average: 'O(n^(4/3)) or O(n log² n)',
    worst: 'O(n²)',
    space: 'O(1)',
    stable: false,
    inPlace: true,
    notes: 'Complexity depends on gap sequence. With standard halving, worst-case is O(n²); with Pratt/Ciura sequences, it achieves O(n^(4/3)) or O(n log² n).',
  },
  invariantText: 'After a pass with gap h, the array is h-sorted: every sub-sequence formed by picking every h-th element is sorted.',
  pseudocode: shellSortPseudocode,
  generateSteps: generateShellSortSteps,
};
