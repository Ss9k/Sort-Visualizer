import { ArrayElement, DatasetPreset } from '../types';

export function generateArrayPreset(
  preset: DatasetPreset,
  size: number,
  customInput?: string
): ArrayElement[] {
  let values: number[] = [];

  switch (preset) {
    case 'nearly-sorted': {
      values = Array.from({ length: size }, (_, i) => Math.round(((i + 1) / size) * 90 + 10));
      // Perform ~5% random swaps
      const swapCount = Math.max(1, Math.floor(size * 0.06));
      for (let s = 0; s < swapCount; s++) {
        const i = Math.floor(Math.random() * size);
        const j = Math.floor(Math.random() * size);
        const temp = values[i];
        values[i] = values[j];
        values[j] = temp;
      }
      break;
    }
    case 'reversed': {
      values = Array.from({ length: size }, (_, i) => Math.round(((size - i) / size) * 90 + 10));
      break;
    }
    case 'few-unique': {
      const distinctCount = Math.min(5, Math.max(3, Math.floor(size / 6)));
      const baseValues = Array.from({ length: distinctCount }, (_, i) => Math.round(((i + 1) / (distinctCount + 1)) * 80 + 15));
      values = Array.from({ length: size }, () => baseValues[Math.floor(Math.random() * distinctCount)]);
      break;
    }
    case 'already-sorted': {
      values = Array.from({ length: size }, (_, i) => Math.round(((i + 1) / size) * 90 + 10));
      break;
    }
    case 'custom': {
      if (customInput && customInput.trim().length > 0) {
        const parsed = customInput
          .split(/[,\s]+/)
          .map((s) => parseInt(s.trim(), 10))
          .filter((n) => !isNaN(n) && n > 0);
        if (parsed.length > 0) {
          values = parsed.slice(0, 500); // capped at 500
          break;
        }
      }
      // Fallback if custom invalid
      values = Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
      break;
    }
    case 'random':
    default: {
      values = Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
      break;
    }
  }

  // Assign IDs and stability tags ('a', 'b', 'c'...) for duplicates
  const valueTally: Record<number, number> = {};
  const elements: ArrayElement[] = values.map((val, idx) => {
    const count = (valueTally[val] = (valueTally[val] || 0) + 1);
    const tag = String.fromCharCode(96 + count); // 1 -> 'a', 2 -> 'b', 3 -> 'c'...
    return {
      id: idx + 1,
      value: val,
      tag: tag,
    };
  });

  return elements;
}
