import { ArrayElement, Step, StepSnapshot, CallStackFrame, OperationCounts } from '../types';

export function computeSnapshots(
  initialArray: ArrayElement[],
  steps: Step[]
): StepSnapshot[] {
  const snapshots: StepSnapshot[] = [];

  let currentArray = [...initialArray];
  let pivotIndex: number | null = null;
  let activeRange: [number, number] | null = null;
  let activeRangeLabel: string | undefined = undefined;
  let sortedIndices = new Set<number>();
  let locallySortedIndices = new Set<number>();
  let boundaryIndex: number | null = null;
  let boundaryLabel: string | undefined = undefined;
  let minTrackedIndex: number | null = null;
  let callStack: CallStackFrame[] = [];
  const counts: OperationCounts = {
    comparisons: 0,
    swaps: 0,
    writes: 0,
    steps: 0,
  };

  // Initial snapshot 0 (before step 0)
  snapshots.push({
    array: [...currentArray],
    comparingIndices: null,
    swappingIndices: null,
    overwritingIndex: null,
    pivotIndex: null,
    activeRange: null,
    activeRangeLabel: undefined,
    sortedIndices: new Set(sortedIndices),
    locallySortedIndices: new Set(locallySortedIndices),
    boundaryIndex: null,
    boundaryLabel: undefined,
    minTrackedIndex: null,
    callStack: [...callStack],
    activeLine: 1,
    narration: 'Ready. Use Play, Step forward, or drag the timeline scrubber to visualize.',
    counts: { ...counts },
  });

  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    counts.steps++;

    let comparingIndices: [number, number] | null = null;
    let swappingIndices: [number, number] | null = null;
    let overwritingIndex: number | null = null;

    switch (step.type) {
      case 'compare':
        counts.comparisons++;
        comparingIndices = step.indices;
        break;

      case 'swap': {
        counts.swaps++;
        counts.writes += 2;
        swappingIndices = step.indices;
        const [idx1, idx2] = step.indices;
        if (idx1 >= 0 && idx1 < currentArray.length && idx2 >= 0 && idx2 < currentArray.length) {
          const nextArr = [...currentArray];
          const temp = nextArr[idx1];
          nextArr[idx1] = nextArr[idx2];
          nextArr[idx2] = temp;
          currentArray = nextArr;
        }
        break;
      }

      case 'overwrite': {
        counts.writes++;
        overwritingIndex = step.index;
        if (step.index >= 0 && step.index < currentArray.length) {
          const nextArr = [...currentArray];
          nextArr[step.index] = step.element || {
            id: currentArray[step.index]?.id ?? step.index + 1000,
            value: step.value,
            tag: step.element?.tag,
          };
          currentArray = nextArr;
        }
        break;
      }

      case 'set-pivot':
        pivotIndex = step.index;
        break;

      case 'set-range':
        activeRange = step.range;
        activeRangeLabel = step.label;
        break;

      case 'mark-sorted': {
        if (step.permanent !== false) {
          const nextSorted = new Set(sortedIndices);
          step.indices.forEach((idx) => nextSorted.add(idx));
          sortedIndices = nextSorted;
        } else {
          const nextLocal = new Set<number>();
          step.indices.forEach((idx) => nextLocal.add(idx));
          locallySortedIndices = nextLocal;
        }
        break;
      }

      case 'recursion-enter': {
        callStack = [
          ...callStack,
          {
            id: `depth-${step.depth}-${step.range[0]}-${step.range[1]}`,
            depth: step.depth,
            range: step.range,
            label: step.label,
          },
        ];
        activeRange = step.range;
        activeRangeLabel = step.label;
        break;
      }

      case 'recursion-exit': {
        // Pop all frames at or deeper than this depth
        callStack = callStack.filter((frame) => frame.depth < step.depth);
        break;
      }

      case 'set-boundary': {
        boundaryIndex = step.boundaryIndex;
        boundaryLabel = step.label;
        break;
      }

      case 'set-min-tracked': {
        minTrackedIndex = step.index;
        break;
      }
    }

    snapshots.push({
      array: [...currentArray],
      comparingIndices,
      swappingIndices,
      overwritingIndex,
      pivotIndex,
      activeRange,
      activeRangeLabel,
      sortedIndices: new Set(sortedIndices),
      locallySortedIndices: new Set(locallySortedIndices),
      boundaryIndex,
      boundaryLabel,
      minTrackedIndex,
      callStack: [...callStack],
      activeLine: step.line ?? null,
      narration: step.narration ?? '',
      counts: { ...counts },
    });
  }

  return snapshots;
}
