export const randInt = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const pickOther = (
  curr: number,
  min: number,
  max: number,
  rng: () => number = Math.random
): number => {
  if (min >= max) return min;
  let n = curr;
  for (let i = 0; i < 8 && n === curr; i++) {
    n = Math.floor(rng() * (max - min + 1)) + min;
  }
  return n === curr ? (curr < max ? curr + 1 : min) : n;
};

export const easeOutCubic = (t: number): number => {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
};

export const easeInOutCubic = (t: number): number => {
  const clamped = Math.max(0, Math.min(1, t));
  return clamped < 0.5
    ? 4 * clamped * clamped * clamped
    : 1 - Math.pow(-2 * clamped + 2, 3) / 2;
};

export const FONT_5X7: Record<number, number[]> = {
  0: [0,1,1,1,0, 1,0,0,0,1, 1,0,0,1,1, 1,0,1,0,1, 1,1,0,0,1, 1,0,0,0,1, 0,1,1,1,0],
  1: [0,0,1,0,0, 0,1,1,0,0, 0,0,1,0,0, 0,0,1,0,0, 0,0,1,0,0, 0,0,1,0,0, 0,1,1,1,0],
  2: [0,1,1,1,0, 1,0,0,0,1, 0,0,0,0,1, 0,0,1,1,0, 0,1,0,0,0, 1,0,0,0,0, 1,1,1,1,1],
  3: [0,1,1,1,0, 1,0,0,0,1, 0,0,0,0,1, 0,0,1,1,0, 0,0,0,0,1, 1,0,0,0,1, 0,1,1,1,0],
  4: [0,0,0,1,0, 0,0,1,1,0, 0,1,0,1,0, 1,0,0,1,0, 1,1,1,1,1, 0,0,0,1,0, 0,0,0,1,0],
  5: [1,1,1,1,1, 1,0,0,0,0, 1,1,1,1,0, 0,0,0,0,1, 0,0,0,0,1, 1,0,0,0,1, 0,1,1,1,0],
  6: [0,0,1,1,0, 0,1,0,0,0, 1,0,0,0,0, 1,1,1,1,0, 1,0,0,0,1, 1,0,0,0,1, 0,1,1,1,0],
  7: [1,1,1,1,1, 0,0,0,0,1, 0,0,0,1,0, 0,0,1,0,0, 0,1,0,0,0, 0,1,0,0,0, 0,1,0,0,0],
  8: [0,1,1,1,0, 1,0,0,0,1, 1,0,0,0,1, 0,1,1,1,0, 1,0,0,0,1, 1,0,0,0,1, 0,1,1,1,0],
  9: [0,1,1,1,0, 1,0,0,0,1, 1,0,0,0,1, 0,1,1,1,1, 0,0,0,0,1, 0,0,0,1,0, 0,1,1,0,0]
};

export const SEGMENT_MAP: Record<number, number[]> = {
  0: [1, 1, 1, 1, 1, 1, 0],
  1: [0, 1, 1, 0, 0, 0, 0],
  2: [1, 1, 0, 1, 1, 0, 1],
  3: [1, 1, 1, 1, 0, 0, 1],
  4: [0, 1, 1, 0, 0, 1, 1],
  5: [1, 0, 1, 1, 0, 1, 1],
  6: [1, 0, 1, 1, 1, 1, 1],
  7: [1, 1, 1, 0, 0, 0, 0],
  8: [1, 1, 1, 1, 1, 1, 1],
  9: [1, 1, 1, 1, 0, 1, 1]
};

export interface CountdownState {
  rem: number;
  phase: 'count' | 'hold' | 'refill';
  holdTimer: number;
}

export function stepCountdownState(state: CountdownState, dtSec: number, speedMul: number): CountdownState {
  const step = Math.max(0, dtSec) / Math.max(0.1, speedMul);
  let { rem, phase, holdTimer } = state;

  if (phase === 'count') {
    rem -= step;
    if (rem <= 0) {
      rem = 0;
      phase = 'hold';
      holdTimer = 0.45;
    }
  } else if (phase === 'hold') {
    holdTimer -= step;
    if (holdTimer <= 0) {
      phase = 'refill';
    }
  } else {
    rem += step * 12;
    if (rem >= 5) {
      rem = 5;
      phase = 'count';
    }
  }

  return { rem, phase, holdTimer };
}

export function nextProgressStage(current: number, rng: () => number = Math.random): { target: number; wrapped: boolean } {
  if (current >= 100) {
    return {
      target: Math.floor(rng() * (32 - 12 + 1)) + 12,
      wrapped: true
    };
  }
  const delta = Math.floor(rng() * (38 - 22 + 1)) + 22;
  return {
    target: current >= 78 ? 100 : Math.min(100, current + delta),
    wrapped: false
  };
}

export function formatStopwatch(elapsedMs: number): { label: string; deg: number } {
  const safeMs = Math.max(0, elapsedMs);
  const totalSec = Math.floor(safeMs / 1000);
  const mins = Math.floor(totalSec / 60);
  const secs = String(totalSec % 60).padStart(2, '0');
  const deg = ((safeMs / 1000) * 36) % 360;
  return { label: `${mins}:${secs}`, deg };
}

export function computeBarPeakIndex(values: number[]): number {
  if (values.length === 0) return -1;
  const rounded = values.map(v => Math.round(v));
  const max = Math.max(...rounded);
  return rounded.indexOf(max);
}

export function computeSparklineCoords(
  values: number[],
  xs: number[] = [4, 20, 36, 52, 68, 84, 96]
): Array<[number, number]> {
  return values.map((v, i) => [xs[i] ?? 96, 50 - ((v - 10) / 40) * 38]);
}

export function computeAbacusPositions(count: number): Array<{ x: number; active: boolean }> {
  const clamped = Math.max(0, Math.min(9, Math.floor(count)));
  const inactiveCount = 9 - clamped;
  return Array.from({ length: 9 }, (_, i) => {
    const active = i >= inactiveCount;
    const x = active ? 46 + i * 8 : 12 + i * 8;
    return { x, active };
  });
}

export const DIAL_ORDER = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0] as const;

export function computeDialHoleCoords(): Array<{ digit: number; cx: number; cy: number }> {
  return DIAL_ORDER.map((digit, idx) => {
    const angle = (15 + idx * 27) * (Math.PI / 180);
    return {
      digit,
      cx: Number((50 + 29 * Math.cos(angle)).toFixed(1)),
      cy: Number((50 - 29 * Math.sin(angle)).toFixed(1))
    };
  });
}

export function computeDialRotationDeg(digit: number): number {
  const idx = DIAL_ORDER.indexOf(digit as (typeof DIAL_ORDER)[number]);
  return 50 + (idx === -1 ? 0 : idx) * 27;
}

export function computeRulerTranslateX(cm: number, minCm = 100, pxPerCm = 8): number {
  return -((cm - minCm) * pxPerCm + 20);
}

/* ==================== CIRCULAR WAVE & CELLS 37–200 HELPERS ==================== */

export function computeWaveDelayMs(
  cellIndex: number,
  cols: number,
  originIndex = 0,
  stepMs = 28
): number {
  const safeCols = Math.max(1, cols);
  const idx = Math.max(0, cellIndex);
  const oIdx = Math.max(0, originIndex);
  const row = Math.floor(idx / safeCols);
  const col = idx % safeCols;
  const oRow = Math.floor(oIdx / safeCols);
  const oCol = oIdx % safeCols;
  const dist = Math.hypot(col - oCol, row - oRow);
  return Math.round(dist * stepMs);
}

export function computeViewportCircleDelayMs(
  cellCenterX: number,
  cellCenterY: number,
  originX: number,
  originY: number,
  maxRadiusPx: number,
  totalDurationMs = 560
): number {
  if (maxRadiusPx <= 0) return 0;
  const dist = Math.hypot(cellCenterX - originX, cellCenterY - originY);
  const ratio = Math.max(0, Math.min(1, dist / maxRadiusPx));
  return Math.round(ratio * totalDurationMs);
}

export function computeMaxCircleRadius(
  originX: number,
  originY: number,
  viewportW: number,
  viewportH: number
): number {
  const dx = Math.max(originX, viewportW - originX);
  const dy = Math.max(originY, viewportH - originY);
  return Math.ceil(Math.hypot(dx, dy));
}

// 6-dot Braille patterns (column-major: top-left, mid-left, bot-left, top-right, mid-right, bot-right)
export const BRAILLE_DIGITS: Record<number, number[]> = {
  1: [1, 0, 0, 0, 0, 0],
  2: [1, 1, 0, 0, 0, 0],
  3: [1, 0, 0, 1, 0, 0],
  4: [1, 0, 0, 1, 1, 0],
  5: [1, 0, 0, 0, 1, 0],
  6: [1, 1, 0, 1, 0, 0],
  7: [1, 1, 0, 1, 1, 0],
  8: [1, 1, 0, 0, 1, 0],
  9: [0, 1, 0, 1, 0, 0],
  0: [0, 1, 0, 1, 1, 0]
};

export const MORSE_DIGITS: Record<number, string> = {
  0: '-----',
  1: '.----',
  2: '..---',
  3: '...--',
  4: '....-',
  5: '.....',
  6: '-....',
  7: '--...',
  8: '---..',
  9: '----.'
};

export function toRomanNumeral(num: number): string {
  const n = Math.max(1, Math.min(3999, Math.floor(num)));
  const table: Array<[number, string]> = [
    [1000, 'M'],
    [900, 'CM'],
    [500, 'D'],
    [400, 'CD'],
    [100, 'C'],
    [90, 'XC'],
    [50, 'L'],
    [40, 'XL'],
    [10, 'X'],
    [9, 'IX'],
    [5, 'V'],
    [4, 'IV'],
    [1, 'I']
  ];
  let rem = n;
  let out = '';
  for (const [val, sym] of table) {
    while (rem >= val) {
      out += sym;
      rem -= val;
    }
  }
  return out;
}

export function toBinaryBits(value: number, bitCount = 6): number[] {
  const clamped = Math.max(0, Math.min((1 << bitCount) - 1, Math.floor(value)));
  return Array.from({ length: bitCount }, (_, i) => {
    const shift = bitCount - 1 - i;
    return (clamped >> shift) & 1;
  });
}

export function computePolygonPoints(
  sides: number,
  cx = 50,
  cy = 44,
  radius = 28
): string {
  const n = Math.max(3, Math.min(12, Math.floor(sides)));
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const angle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

export function computePieArcPath(pct: number, cx = 40, cy = 40, r = 28): string {
  const clamped = Math.max(0.5, Math.min(99.9, pct));
  const angle = (clamped / 100) * 2 * Math.PI;
  const x = cx + r * Math.sin(angle);
  const y = cy - r * Math.cos(angle);
  const largeArc = clamped > 50 ? 1 : 0;
  return `M ${cx} ${cy} L ${cx} ${cy - r} A ${r} ${r} 0 ${largeArc} 1 ${x.toFixed(2)} ${y.toFixed(2)} Z`;
}

export function isPrimeNumber(n: number): boolean {
  const num = Math.floor(n);
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  for (let i = 3; i * i <= num; i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

export function toOctalLabel(n: number): string {
  const safe = Math.max(0, Math.floor(n));
  return `0o${safe.toString(8).padStart(2, '0')}`;
}

export function toMayanGlyph(n: number): { bars: number; dots: number; shell: boolean } {
  const safe = Math.max(0, Math.min(19, Math.floor(n)));
  if (safe === 0) return { bars: 0, dots: 0, shell: true };
  return {
    bars: Math.floor(safe / 5),
    dots: safe % 5,
    shell: false
  };
}

export function toGreekNumeral(n: number): string {
  const units = ['', 'Α', 'Β', 'Γ', 'Δ', 'Ε', 'Ϛ', 'Ζ', 'Η', 'Θ'];
  const tens = ['', 'Ι', 'Κ', 'Λ', 'Μ', 'Ν', 'Ξ', 'Ο', 'Π', 'Ϟ'];
  const safe = Math.max(1, Math.min(99, Math.floor(n)));
  return `${tens[Math.floor(safe / 10)]}${units[safe % 10]}ʹ`;
}

export function computeFactorial(n: number): number {
  const safe = Math.max(0, Math.min(8, Math.floor(n)));
  let acc = 1;
  for (let i = 2; i <= safe; i++) acc *= i;
  return acc;
}

/* ==================== 500-CELL CATALOG & CRYPTO/LOGIC HELPERS ==================== */

export interface FilterableSpecimen {
  id: number;
  paddedId: string;
  label: string;
  category: string;
}

export function filterSpecimenCatalog<T extends FilterableSpecimen>(
  items: readonly T[],
  query: string,
  category: string,
  categoryNames?: Readonly<Record<string, string>>
): T[] {
  const trimmed = query.trim().toLowerCase();
  const hasHashPrefix = trimmed.startsWith('#');
  const q = hasHashPrefix ? trimmed.slice(1).trim() : trimmed;
  const exactId = hasHashPrefix && /^\d+$/.test(q) ? Number(q) : null;

  // Support range queries like "100-120" or "001–012"
  const rangeMatch = !hasHashPrefix ? q.match(/^(\d{1,4})\s*[-–—]\s*(\d{1,4})$/) : null;
  const rangeStart = rangeMatch ? Math.min(Number(rangeMatch[1]), Number(rangeMatch[2])) : null;
  const rangeEnd = rangeMatch ? Math.max(Number(rangeMatch[1]), Number(rangeMatch[2])) : null;

  // Normalize multi-word queries while preserving numeric matching
  const tokens = q
    .replace(/[#&]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  const scored: Array<{ item: T; score: number }> = [];

  for (const item of items) {
    if (category !== 'all' && item.category !== category) continue;

    if (!q) {
      scored.push({ item, score: 0 });
      continue;
    }

    if (exactId !== null) {
      if (item.id === exactId) {
        scored.push({ item, score: 1000 });
      }
      continue;
    }

    if (rangeStart !== null && rangeEnd !== null) {
      if (item.id >= rangeStart && item.id <= rangeEnd) {
        scored.push({ item, score: 500 });
      }
      continue;
    }

    const rawId = String(item.id);
    const labelLower = item.label.toLowerCase();
    const catSlugLower = item.category.toLowerCase().replace(/-/g, ' ');
    const catNameLower = (categoryNames?.[item.category] ?? '').toLowerCase();
    const haystack = `${item.paddedId} ${rawId} ${labelLower} ${item.category.toLowerCase()} ${catSlugLower} ${catNameLower}`;

    const allTokensMatch = tokens.every(tok => haystack.includes(tok));
    if (!allTokensMatch) continue;

    // Relevance ranking so exact IDs and label matches always appear first
    let score = 10;
    if (/^\d+$/.test(q) && item.id === Number(q)) {
      score = 1000;
    } else if (/^\d+$/.test(q) && item.paddedId.startsWith(q)) {
      score = 800;
    } else if (labelLower === q) {
      score = 750;
    } else if (labelLower.startsWith(q)) {
      score = 600;
    } else if (new RegExp(`\\b${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`).test(labelLower)) {
      score = 450;
    } else if (labelLower.includes(q)) {
      score = 320;
    } else if (catNameLower.includes(q) || catSlugLower.includes(q)) {
      score = 160;
    } else if (rawId.includes(q) || item.paddedId.includes(q)) {
      score = 120;
    } else {
      score = 80;
    }

    scored.push({ item, score });
  }

  if (q && exactId === null && rangeStart === null) {
    scored.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.item.id - b.item.id));
  }

  return scored.map(entry => entry.item);
}

export function toGrayCodeBits(n: number, bitCount = 4): number[] {
  const maxVal = (1 << bitCount) - 1;
  const clamped = Math.max(0, Math.min(maxVal, Math.floor(n)));
  const gray = clamped ^ (clamped >> 1);
  return toBinaryBits(gray, bitCount);
}

export function shiftCaesarChar(ch: string, shift: number): string {
  const code = ch.toUpperCase().charCodeAt(0);
  if (code < 65 || code > 90) return ch;
  const normShift = ((Math.floor(shift) % 26) + 26) % 26;
  return String.fromCharCode(65 + ((code - 65 + normShift) % 26));
}

/* ==================== BALANCED CROSS-DEVICE ANIMATION PACING ==================== */

export function computeInitialVisibleLimit(colsCount: number): number {
  if (colsCount <= 2) return 12;
  if (colsCount <= 4) return 20;
  return 30;
}

export function computeObserverMargin(colsCount: number): string {
  if (colsCount <= 2) return '100px 0px';
  if (colsCount <= 4) return '150px 0px';
  return '200px 0px';
}

export function computeSlotObserverMargin(colsCount: number): string {
  if (colsCount <= 2) return '56px 0px';
  if (colsCount <= 4) return '88px 0px';
  return '120px 0px';
}

export function chunkEntriesIntoRows<T>(
  items: readonly T[],
  colsCount: number
): T[][] {
  const safeCols = Math.max(1, Math.floor(colsCount));
  if (items.length === 0) return [];
  const rows: T[][] = [];
  for (let i = 0; i < items.length; i += safeCols) {
    rows.push(items.slice(i, i + safeCols));
  }
  return rows;
}

export function findRowIndexForCellId(
  rows: ReadonlyArray<ReadonlyArray<{ id: number }>>,
  cellId: number
): number {
  for (let r = 0; r < rows.length; r++) {
    const row = rows[r];
    for (let c = 0; c < row.length; c++) {
      if (row[c].id === cellId) return r;
    }
  }
  return -1;
}

export function estimateGridRowHeight(viewportWidth: number): {
  cellHeight: number;
  gap: number;
  rowHeight: number;
} {
  if (viewportWidth <= 540) {
    return { cellHeight: 154, gap: 8, rowHeight: 162 };
  }
  if (viewportWidth <= 768) {
    return { cellHeight: 158, gap: 10, rowHeight: 168 };
  }
  if (viewportWidth <= 1080) {
    return { cellHeight: 168, gap: 10, rowHeight: 178 };
  }
  return { cellHeight: 176, gap: 10, rowHeight: 186 };
}

export function computeSkeletonWaveDelayMs(
  index: number,
  colsCount: number,
  stepMs = 68
): number {
  const safeCols = Math.max(1, colsCount);
  const safeIdx = Math.max(0, index);
  const row = Math.floor(safeIdx / safeCols);
  const col = safeIdx % safeCols;
  const diag = (col + row) % 10;
  return diag * Math.max(20, stepMs);
}

export function computeAdaptiveFrameStepMs(
  colsCount: number,
  isReducedMotion: boolean
): number {
  if (isReducedMotion) return Infinity;
  if (colsCount <= 2) return 32; // ~31 fps crisp cadence on mobile without saturating UI thread
  if (colsCount <= 4) return 24; // ~42 fps on tablet
  return 16; // ~60 fps on desktop
}

export function computeBalancedPhaseDelayMs(
  id: number,
  minDelay = 200,
  maxDelay = 2200,
  jitterFn: () => number = Math.random
): number {
  const span = Math.max(120, maxDelay - minDelay);
  const bucket = ((Math.max(1, id) - 1) * 7) % 24;
  const slotWidth = span / 24;
  const jitter = Math.max(0, Math.min(0.95, jitterFn())) * slotWidth * 0.72;
  return Math.round(minDelay + bucket * slotWidth + jitter);
}

export function computeTightLoopInterval(
  interval: [number, number]
): [number, number] {
  const rawMin = Math.max(0, interval[0]);
  const rawMax = Math.max(rawMin, interval[1]);
  const minIv = Math.min(1150, Math.max(580, Math.round(rawMin * 0.46)));
  const maxIv = Math.min(1550, Math.max(minIv + 220, Math.round(rawMax * 0.48)));
  return [minIv, maxIv];
}

/* ==================== PURPOSEFUL MOTION ENGINES ==================== */

export function stepBoundedWalk(
  curr: number,
  min: number,
  max: number,
  maxDelta?: number,
  rng: () => number = Math.random
): number {
  if (min >= max) return min;
  const span = max - min;
  const maxStep = Math.max(1, maxDelta ?? Math.max(1, Math.round(span * 0.14)));
  const mag = Math.max(1, Math.floor(rng() * maxStep) + 1);

  let dir: number;
  if (curr <= min) {
    dir = 1;
  } else if (curr >= max) {
    dir = -1;
  } else {
    // Gentle bias away from extremes so instruments hover realistically inside range
    const norm = (curr - min) / span;
    const upProb = norm > 0.8 ? 0.3 : norm < 0.2 ? 0.7 : 0.5;
    dir = rng() < upProb ? 1 : -1;
  }

  const next = Math.max(min, Math.min(max, curr + dir * mag));
  if (next === curr) {
    return curr < max ? curr + 1 : curr - 1;
  }
  return next;
}

export function stepOscillation(
  value: number,
  dir: 1 | -1,
  min: number,
  max: number,
  step = 1
): { value: number; dir: 1 | -1 } {
  if (min >= max) return { value: min, dir: 1 };
  const safeStep = Math.max(0.01, Math.abs(step));
  let next = value + dir * safeStep;
  let nextDir: 1 | -1 = dir;

  if (next >= max) {
    next = max;
    nextDir = -1;
  } else if (next <= min) {
    next = min;
    nextDir = 1;
  }

  return { value: Number(next.toFixed(4)), dir: nextDir };
}

export function stepMonotonicLoop(
  curr: number,
  min: number,
  max: number,
  step = 1
): number {
  if (min >= max) return min;
  const safeStep = Math.max(1, step);
  const next = curr + safeStep;
  return next > max ? min : next;
}

export function stepCountdownLoop(
  curr: number,
  min: number,
  max: number,
  step = 1
): number {
  if (min >= max) return min;
  const safeStep = Math.max(1, step);
  const next = curr - safeStep;
  return next < min ? max : next;
}

export function stepTargetTrack(
  curr: number,
  target: number,
  min: number,
  max: number,
  maxStep = 4
): number {
  const clampedTarget = Math.max(min, Math.min(max, target));
  const diff = clampedTarget - curr;
  if (diff === 0) return curr;
  const delta = Math.sign(diff) * Math.min(Math.abs(diff), Math.max(1, maxStep));
  return Math.max(min, Math.min(max, curr + delta));
}

export function stepWeightedSeries(
  values: readonly number[],
  min: number,
  max: number,
  maxDelta?: number,
  rng: () => number = Math.random
): number[] {
  return values.map(v => stepBoundedWalk(v, min, max, maxDelta, rng));
}

export function stepMilestoneSequence<T>(curr: T, sequence: readonly T[]): T {
  if (sequence.length === 0) return curr;
  const idx = sequence.indexOf(curr);
  return sequence[(idx + 1) % sequence.length];
}

/* ==================== CELLS 501–1000 DOMAIN MATH HELPERS ==================== */

export function computeSnellAngleDeg(incidentDeg: number, n1 = 1.0, n2 = 1.5): number {
  const rad = (Math.max(0, Math.min(89, incidentDeg)) * Math.PI) / 180;
  const sinTheta2 = Math.max(-1, Math.min(1, (n1 / n2) * Math.sin(rad)));
  return Number(((Math.asin(sinTheta2) * 180) / Math.PI).toFixed(1));
}

export function computeMalusIntensity(angleDeg: number): number {
  const rad = (angleDeg * Math.PI) / 180;
  return Math.round(Math.pow(Math.cos(rad), 2) * 100);
}

export function computeCarnotEfficiency(tColdK: number, tHotK: number): number {
  if (tHotK <= 0 || tColdK >= tHotK) return 0;
  return Math.round((1 - Math.max(0, tColdK) / tHotK) * 100);
}

export function stepCollatz(n: number): number {
  const safe = Math.max(1, Math.floor(n));
  if (safe === 1) return 27;
  return safe % 2 === 0 ? safe / 2 : 3 * safe + 1;
}

export function stepKaprekar(n: number): number {
  const clamped = Math.max(1, Math.min(9998, Math.floor(n)));
  const digits = String(clamped).padStart(4, '0').split('').map(Number);
  const asc = Number([...digits].sort((a, b) => a - b).join(''));
  const desc = Number([...digits].sort((a, b) => b - a).join(''));
  const diff = desc - asc;
  return diff === 0 ? 6174 : diff;
}

export function toBabylonianBase60(n: number): { tens: number; ones: number } {
  const clamped = Math.max(1, Math.min(59, Math.floor(n)));
  return {
    tens: Math.floor(clamped / 10),
    ones: clamped % 10
  };
}

// Segment keys in local unit quadrant (top-right): 'hTop', 'hBot', 'vEdge', 'diagUp', 'diagDown'
export const CISTERCIAN_DIGIT_SEGMENTS: Record<number, string[]> = {
  0: [],
  1: ['hTop'],
  2: ['hBot'],
  3: ['diagDown'],
  4: ['diagUp'],
  5: ['hTop', 'diagUp'],
  6: ['vEdge'],
  7: ['hTop', 'vEdge'],
  8: ['hBot', 'vEdge'],
  9: ['hTop', 'hBot', 'vEdge']
};
