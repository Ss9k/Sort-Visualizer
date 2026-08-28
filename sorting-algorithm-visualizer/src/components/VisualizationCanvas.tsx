import React, { useRef, useEffect, useState } from 'react';
import { useVisualizer } from '../context/VisualizerContext';
import { THEME_PALETTES } from '../utils/themePalettes';

export const VisualizationCanvas: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { currentSnapshot, colorTheme, showStabilityTags, reduceMotion } = useVisualizer();

  const [dimensions, setDimensions] = useState({ width: 800, height: 420 });

  // Responsive observer
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.max(300, Math.floor(rect.width));
      const h = Math.max(260, Math.min(480, Math.floor(rect.height || 420)));
      setDimensions({ width: w, height: h });
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Main Canvas Render
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const { width, height } = dimensions;

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    ctx.save();
    ctx.scale(dpr, dpr);

    const palette = THEME_PALETTES[colorTheme] || THEME_PALETTES.default;
    const {
      array,
      comparingIndices,
      swappingIndices,
      overwritingIndex,
      pivotIndex,
      activeRange,
      activeRangeLabel,
      sortedIndices,
      locallySortedIndices,
      boundaryIndex,
      boundaryLabel,
      minTrackedIndex,
    } = currentSnapshot;

    // Clear background
    ctx.fillStyle = palette.canvasBg;
    ctx.fillRect(0, 0, width, height);

    const n = array.length;
    if (n === 0) {
      ctx.restore();
      return;
    }

    // Determine max value for scaling
    let maxVal = 1;
    for (let i = 0; i < n; i++) {
      if (array[i].value > maxVal) maxVal = array[i].value;
    }

    // Geometry layout
    const marginSide = Math.min(24, Math.max(8, width * 0.02));
    const marginTop = 50; // space for pivot triangles, checkmarks, arcs
    const marginBottom = 34; // space for index labels and bracket lines
    const usableWidth = width - marginSide * 2;
    const usableHeight = height - marginTop - marginBottom;

    const barSpacing = n > 120 ? 1 : n > 60 ? 2 : n > 30 ? 3 : 5;
    const totalSpacing = barSpacing * (n - 1);
    const barWidth = Math.max(1, (usableWidth - totalSpacing) / n);

    const getBarX = (index: number) => marginSide + index * (barWidth + barSpacing);
    const getBarHeight = (value: number) => Math.max(4, (value / maxVal) * usableHeight);

    // 1. Draw Active Range Background Band & Brackets
    if (activeRange) {
      const [start, end] = activeRange;
      if (start >= 0 && end < n && start <= end) {
        const startX = getBarX(start) - 2;
        const endX = getBarX(end) + barWidth + 2;
        const rangeWidth = endX - startX;

        // Translucent background band
        ctx.fillStyle = palette.activeRangeBg;
        ctx.fillRect(startX, marginTop - 16, rangeWidth, usableHeight + 20);

        // Bracket lines at edges
        ctx.strokeStyle = palette.activeRangeBorder;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 2]);

        // Left bracket
        ctx.beginPath();
        ctx.moveTo(startX + 6, marginTop - 14);
        ctx.lineTo(startX, marginTop - 14);
        ctx.lineTo(startX, height - marginBottom + 14);
        ctx.lineTo(startX + 6, height - marginBottom + 14);
        ctx.stroke();

        // Right bracket
        ctx.beginPath();
        ctx.moveTo(endX - 6, marginTop - 14);
        ctx.lineTo(endX, marginTop - 14);
        ctx.lineTo(endX, height - marginBottom + 14);
        ctx.lineTo(endX - 6, height - marginBottom + 14);
        ctx.stroke();
        ctx.setLineDash([]);

        // Label above range
        if (activeRangeLabel && width > 420) {
          ctx.fillStyle = palette.activeRangeBorder;
          ctx.font = '11px ui-sans-serif, system-ui, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText(activeRangeLabel, startX + rangeWidth / 2, marginTop - 20);
        }
      }
    }

    // 2. Draw Invariant Boundary Line if present
    if (boundaryIndex !== null && boundaryIndex >= 0 && boundaryIndex <= n) {
      const boundX =
        boundaryIndex === 0
          ? marginSide - barSpacing / 2
          : getBarX(boundaryIndex - 1) + barWidth + barSpacing / 2;

      ctx.strokeStyle = palette.boundaryLine;
      ctx.lineWidth = 2;
      ctx.setLineDash([6, 3]);
      ctx.beginPath();
      ctx.moveTo(boundX, marginTop - 15);
      ctx.lineTo(boundX, height - marginBottom + 10);
      ctx.stroke();
      ctx.setLineDash([]);

      if (boundaryLabel && width > 400) {
        ctx.fillStyle = palette.boundaryLine;
        ctx.font = 'bold 10px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(boundaryLabel, boundX, marginTop - 24);
      }
    }

    // 3. Draw Bars and Secondary Signals
    const showValues = n <= 36 && width >= 480;
    const showIndices = n <= 30;

    for (let i = 0; i < n; i++) {
      const item = array[i];
      const val = item.value;
      const bHeight = getBarHeight(val);
      const x = getBarX(i);
      const y = height - marginBottom - bHeight;

      const isComparing =
        comparingIndices && (comparingIndices[0] === i || comparingIndices[1] === i);
      const isSwapping =
        swappingIndices && (swappingIndices[0] === i || swappingIndices[1] === i);
      const isOverwriting = overwritingIndex === i;
      const isPivot = pivotIndex === i;
      const isFinalSorted = sortedIndices.has(i);
      const isLocalSorted = locallySortedIndices.has(i);
      const isMinTracked = minTrackedIndex === i;

      // Determine fill color & border styling
      let fillColor = palette.defaultBar;
      let strokeColor: string | null = null;
      let strokeDash: number[] = [];
      let strokeWidth = 1;

      if (isSwapping) {
        fillColor = palette.swapping;
        strokeColor = palette.textColor;
        strokeWidth = 2.5;
      } else if (isOverwriting) {
        fillColor = palette.overwriting;
        strokeColor = palette.textColor;
        strokeWidth = 2;
      } else if (isComparing) {
        fillColor = palette.comparing;
        strokeColor = palette.textColor;
        strokeDash = [3, 2];
        strokeWidth = 2;
      } else if (isPivot) {
        fillColor = palette.pivot;
        strokeColor = palette.textColor;
        strokeWidth = 2;
      } else if (isMinTracked) {
        fillColor = palette.minTracked;
        strokeColor = palette.textColor;
        strokeWidth = 1.5;
      } else if (isFinalSorted) {
        fillColor = palette.sortedFinal;
      } else if (isLocalSorted) {
        fillColor = palette.sortedLocal;
      }

      // Draw Bar Body
      ctx.fillStyle = fillColor;
      const radius = barWidth > 8 ? 3 : 0;

      if (radius > 0) {
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, bHeight, [radius, radius, 0, 0]);
        ctx.fill();
      } else {
        ctx.fillRect(x, y, barWidth, bHeight);
      }

      // Draw Secondary Outline / Border
      if (strokeColor) {
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = strokeWidth;
        ctx.setLineDash(strokeDash);
        ctx.beginPath();
        if (radius > 0) {
          ctx.roundRect(x, y, barWidth, bHeight, [radius, radius, 0, 0]);
        } else {
          ctx.strokeRect(x, y, barWidth, bHeight);
        }
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // Secondary Signal 1: Pivot Triangle Marker (persistent above bar)
      if (isPivot) {
        const triCenter = x + barWidth / 2;
        const triY = y - 10;
        ctx.fillStyle = palette.pivot;
        ctx.beginPath();
        ctx.moveTo(triCenter - 5, triY - 8);
        ctx.lineTo(triCenter + 5, triY - 8);
        ctx.lineTo(triCenter, triY);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = palette.textColor;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Secondary Signal 2: Sorted Final Checkmark Micro-Icon
      if (isFinalSorted && !isComparing && !isSwapping && barWidth >= 6) {
        const chkX = x + barWidth / 2;
        const chkY = y - 8;
        ctx.strokeStyle = palette.sortedFinal;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(chkX - 4, chkY - 2);
        ctx.lineTo(chkX - 1, chkY + 2);
        ctx.lineTo(chkX + 4, chkY - 4);
        ctx.stroke();
      }

      // Secondary Signal 3: Min Tracked Badge
      if (isMinTracked && barWidth >= 12) {
        ctx.fillStyle = palette.minTracked;
        ctx.font = 'bold 9px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('MIN', x + barWidth / 2, y - 14);
      }

      // Value label inside/above bar (for small n)
      if (showValues) {
        ctx.fillStyle = palette.textColor;
        ctx.font = '11px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        const textY = bHeight > 24 ? y + 15 : y - 4;
        ctx.fillText(String(val), x + barWidth / 2, textY);
      }

      // Stability tag subscript (e.g. 45_a)
      if (showStabilityTags && item.tag && barWidth >= 12) {
        ctx.fillStyle = '#CBD5E1';
        ctx.font = 'italic 10px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(item.tag, x + barWidth / 2, height - marginBottom + 14);
      }

      // Index label below bar (for small n)
      if (showIndices && !showStabilityTags) {
        ctx.fillStyle = palette.textMuted;
        ctx.font = '10px ui-sans-serif, system-ui, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(String(i), x + barWidth / 2, height - marginBottom + 14);
      }
    }

    // 4. Draw Swapping Motion Arc / Indicator between swapped pair
    if (swappingIndices && !reduceMotion) {
      const [idx1, idx2] = swappingIndices;
      if (idx1 >= 0 && idx2 >= 0 && idx1 < n && idx2 < n) {
        const x1 = getBarX(idx1) + barWidth / 2;
        const x2 = getBarX(idx2) + barWidth / 2;
        const midX = (x1 + x2) / 2;
        const arcY = Math.min(
          height - marginBottom - getBarHeight(array[idx1].value),
          height - marginBottom - getBarHeight(array[idx2].value)
        ) - 18;

        ctx.strokeStyle = palette.swapping;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x1, arcY + 10);
        ctx.quadraticCurveTo(midX, arcY - 14, x2, arcY + 10);
        ctx.stroke();

        // Arrow head at x2
        ctx.fillStyle = palette.swapping;
        ctx.beginPath();
        ctx.arc(midX, arcY - 7, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 5. Draw Comparison Connector Arc between compared pair
    if (comparingIndices && !reduceMotion) {
      const [idx1, idx2] = comparingIndices;
      if (idx1 >= 0 && idx2 >= 0 && idx1 < n && idx2 < n) {
        const x1 = getBarX(idx1) + barWidth / 2;
        const x2 = getBarX(idx2) + barWidth / 2;
        const midX = (x1 + x2) / 2;
        const topY = Math.min(
          height - marginBottom - getBarHeight(array[idx1].value),
          height - marginBottom - getBarHeight(array[idx2].value)
        ) - 12;

        ctx.strokeStyle = palette.comparing;
        ctx.lineWidth = 1.5;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(x1, topY + 6);
        ctx.quadraticCurveTo(midX, topY - 10, x2, topY + 6);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }

    ctx.restore();
  }, [dimensions, currentSnapshot, colorTheme, showStabilityTags, reduceMotion]);

  return (
    <div
      ref={containerRef}
      id="visualization-canvas-container"
      className="relative w-full h-[250px] sm:h-[300px] lg:h-[340px] rounded-xl border border-slate-800/90 bg-slate-950/80 shadow-inner overflow-hidden flex items-center justify-center"
      role="region"
      aria-label="Sorting visualization canvas"
    >
      <canvas
        ref={canvasRef}
        id="sorting-main-canvas"
        className="block max-w-full"
      />
    </div>
  );
};
