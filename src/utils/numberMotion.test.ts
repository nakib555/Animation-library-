import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SPECIMEN_CATALOG,
  SPECIMEN_CATEGORIES
} from '../data/specimenCatalog';
import { CELL_REGISTRY } from '../data/cellRegistry';
import {
  type CountdownState,
  pickOther,
  easeOutCubic,
  easeInOutCubic,
  stepCountdownState,
  nextProgressStage,
  formatStopwatch,
  computeBarPeakIndex,
  computeSparklineCoords,
  computeAbacusPositions,
  computeDialHoleCoords,
  computeDialRotationDeg,
  computeRulerTranslateX,
  computeWaveDelayMs,
  computeViewportCircleDelayMs,
  computeMaxCircleRadius,
  isPrimeNumber,
  toOctalLabel,
  toMayanGlyph,
  toGreekNumeral,
  computeFactorial,
  toRomanNumeral,
  toBinaryBits,
  computePolygonPoints,
  computePieArcPath,
  filterSpecimenCatalog,
  toGrayCodeBits,
  shiftCaesarChar,
  computeInitialVisibleLimit,
  computeObserverMargin,
  computeSlotObserverMargin,
  chunkEntriesIntoRows,
  findRowIndexForCellId,
  estimateGridRowHeight,
  computeSkeletonWaveDelayMs,
  computeAdaptiveFrameStepMs,
  computeBalancedPhaseDelayMs,
  computeTightLoopInterval,
  computeSnellAngleDeg,
  computeMalusIntensity,
  computeCarnotEfficiency,
  stepCollatz,
  stepKaprekar,
  toBabylonianBase60,
  stepBoundedWalk,
  stepOscillation,
  stepMonotonicLoop,
  stepCountdownLoop,
  stepTargetTrack,
  stepWeightedSeries,
  stepMilestoneSequence,
  CISTERCIAN_DIGIT_SEGMENTS,
  BRAILLE_DIGITS,
  MORSE_DIGITS,
  FONT_5X7,
  SEGMENT_MAP
} from './numberMotion';

test('pickOther never returns the same number when range has >= 2 values', () => {
  for (let i = 0; i < 40; i++) {
    const next = pickOther(5, 1, 6);
    assert.notEqual(next, 5);
    assert.ok(next >= 1 && next <= 6);
  }
  assert.equal(pickOther(9, 0, 9, () => 0.99), 0);
});

test('easing functions clamp and evaluate endpoints accurately', () => {
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(1.5), 1);
  assert.equal(easeInOutCubic(0), 0);
  assert.equal(easeInOutCubic(0.5), 0.5);
  assert.equal(easeInOutCubic(1), 1);
});

test('countdown cycles cleanly from count -> hold -> refill -> count', () => {
  let s: CountdownState = { rem: 5, phase: 'count', holdTimer: 0 };
  s = stepCountdownState(s, 5.1, 1);
  assert.equal(s.phase, 'hold');
  assert.equal(s.rem, 0);

  s = stepCountdownState(s, 0.5, 1);
  assert.equal(s.phase, 'refill');

  s = stepCountdownState(s, 0.5, 1);
  assert.equal(s.phase, 'count');
  assert.equal(s.rem, 5);
});

test('progress climbs in stages and resets cleanly after 100%', () => {
  const step1 = nextProgressStage(24, () => 0.5);
  assert.equal(step1.wrapped, false);
  assert.ok(step1.target > 24 && step1.target <= 100);

  const stepMax = nextProgressStage(80, () => 0.5);
  assert.equal(stepMax.target, 100);
  assert.equal(stepMax.wrapped, false);

  const reset = nextProgressStage(100, () => 0.5);
  assert.equal(reset.wrapped, true);
  assert.ok(reset.target >= 12 && reset.target <= 32);
});

test('stopwatch formats minutes:seconds and 10-second sweep rotation', () => {
  assert.deepEqual(formatStopwatch(0), { label: '0:00', deg: 0 });
  assert.deepEqual(formatStopwatch(65500), { label: '1:05', deg: 198 });
});

test('bar peak index selects highest rounded value without float drift', () => {
  assert.equal(computeBarPeakIndex([12, 40.4, 22, 40.2]), 1);
  assert.equal(computeBarPeakIndex([20, 34, 26, 40]), 3);
});

test('sparkline maps values within viewport bounds', () => {
  const pts = computeSparklineCoords([10, 30, 50], [4, 50, 96]);
  assert.deepEqual(pts[0], [4, 50]);
  assert.deepEqual(pts[1], [50, 31]);
  assert.deepEqual(pts[2], [96, 12]);
});

test('abacus beads keep all 9 beads inside SVG frame bounds [12..116.5]', () => {
  for (let count = 0; count <= 9; count++) {
    const beads = computeAbacusPositions(count);
    assert.equal(beads.length, 9);
    assert.equal(beads.filter(b => b.active).length, count);
    beads.forEach(b => {
      assert.ok(b.x >= 12 && b.x <= 110);
    });
  }
});

test('rotary dial computes 10 holes counterclockwise and targets finger stop', () => {
  const holes = computeDialHoleCoords();
  assert.equal(holes.length, 10);
  assert.equal(holes[0].digit, 1);
  assert.equal(holes[9].digit, 0);
  assert.equal(computeDialRotationDeg(1), 50);
  assert.equal(computeDialRotationDeg(0), 293);
});

test('ruler offset aligns 100cm at -20px and 160cm at -500px', () => {
  assert.equal(computeRulerTranslateX(100), -20);
  assert.equal(computeRulerTranslateX(160), -500);
});

test('bitmap 5x7 font, 7-segment, Braille, and Morse maps define all digits 0-9', () => {
  for (let d = 0; d <= 9; d++) {
    assert.equal(FONT_5X7[d].length, 35);
    assert.equal(SEGMENT_MAP[d].length, 7);
    assert.equal(BRAILLE_DIGITS[d].length, 6);
    assert.equal(MORSE_DIGITS[d].length, 5);
  }
});

test('circular wave delay computes radial Euclidean distance from origin', () => {
  assert.equal(computeWaveDelayMs(7, 5, 7, 30), 0);
  assert.equal(computeWaveDelayMs(6, 5, 7, 30), 30);
  assert.equal(computeWaveDelayMs(8, 5, 7, 30), 30);
  assert.equal(computeWaveDelayMs(2, 5, 7, 30), 30);
  assert.equal(computeWaveDelayMs(12, 5, 7, 30), 30);
  assert.equal(computeWaveDelayMs(6 - 5, 5, 7, 30), 42);

  assert.equal(computeMaxCircleRadius(0, 0, 100, 100), 142);
  assert.equal(computeViewportCircleDelayMs(100, 100, 100, 100, 500, 500), 0);
  assert.equal(computeViewportCircleDelayMs(350, 100, 100, 100, 500, 500), 250);
});

test('toRomanNumeral, isPrimeNumber, octal, Mayan, Greek, and factorial convert accurately', () => {
  assert.equal(toRomanNumeral(4), 'IV');
  assert.equal(toRomanNumeral(14), 'XIV');
  assert.equal(toRomanNumeral(42), 'XLII');
  assert.equal(toRomanNumeral(99), 'XCIX');

  assert.equal(isPrimeNumber(2), true);
  assert.equal(isPrimeNumber(17), true);
  assert.equal(isPrimeNumber(18), false);

  assert.equal(toOctalLabel(8), '0o10');
  assert.equal(toOctalLabel(63), '0o77');

  assert.deepEqual(toMayanGlyph(0), { bars: 0, dots: 0, shell: true });
  assert.deepEqual(toMayanGlyph(13), { bars: 2, dots: 3, shell: false });

  assert.equal(toGreekNumeral(24), 'ΚΔʹ');
  assert.equal(computeFactorial(5), 120);
});

test('toBinaryBits converts decimal to 6-bit big-endian bit array', () => {
  assert.deepEqual(toBinaryBits(0), [0, 0, 0, 0, 0, 0]);
  assert.deepEqual(toBinaryBits(42), [1, 0, 1, 0, 1, 0]);
  assert.deepEqual(toBinaryBits(63), [1, 1, 1, 1, 1, 1]);
});

test('computePolygonPoints and computePieArcPath output valid SVG geometry', () => {
  const tri = computePolygonPoints(3).split(' ');
  assert.equal(tri.length, 3);
  const oct = computePolygonPoints(8).split(' ');
  assert.equal(oct.length, 8);
  const arcSmall = computePieArcPath(25);
  assert.ok(arcSmall.includes(' 0 1 '));
  const arcLarge = computePieArcPath(75);
  assert.ok(arcLarge.includes(' 1 1 '));
});

test('SPECIMEN_CATALOG defines 1,000 unique sequential boxes mapped to valid categories', () => {
  assert.equal(SPECIMEN_CATALOG.length, 1000);
  const validCategories = new Set(SPECIMEN_CATEGORIES.map(c => c.id));
  const seenLabels = new Set<string>();
  SPECIMEN_CATALOG.forEach((entry, idx) => {
    assert.equal(entry.id, idx + 1);
    assert.ok(validCategories.has(entry.category), `Unknown category ${entry.category}`);
    assert.ok(!seenLabels.has(entry.label), `Duplicate label: ${entry.label}`);
    seenLabels.add(entry.label);
  });
});

test('CELL_REGISTRY registers a distinct component for every specimen ID 1..1000', () => {
  assert.equal(Object.keys(CELL_REGISTRY).length, 1000);
  for (let id = 1; id <= 1000; id++) {
    assert.equal(typeof CELL_REGISTRY[id], 'function', `Missing cell component for ID ${id}`);
  }
});

test('filterSpecimenCatalog filters by query, #id, range, chapter name, tokens, and ranks matches', () => {
  const catNames = Object.fromEntries(SPECIMEN_CATEGORIES.map(c => [c.id, c.name]));
  assert.equal(filterSpecimenCatalog(SPECIMEN_CATALOG, '', 'all', catNames).length, 1000);
  assert.equal(filterSpecimenCatalog(SPECIMEN_CATALOG, '', 'signals-crypto', catNames).length, 30);
  assert.equal(filterSpecimenCatalog(SPECIMEN_CATALOG, '', 'geology-tectonics', catNames).length, 30);
  assert.equal(filterSpecimenCatalog(SPECIMEN_CATALOG, '', 'millennium-finale', catNames).length, 20);

  const byHash = filterSpecimenCatalog(SPECIMEN_CATALOG, '#500', 'all', catNames);
  assert.equal(byHash.length, 1);
  assert.equal(byHash[0].label, 'Quincentennial');

  const byHash1000 = filterSpecimenCatalog(SPECIMEN_CATALOG, '#1000', 'all', catNames);
  assert.equal(byHash1000.length, 1);
  assert.equal(byHash1000[0].label, 'Millennium');

  const byName = filterSpecimenCatalog(SPECIMEN_CATALOG, 'Enigma', 'all', catNames);
  assert.equal(byName.length, 1);
  assert.equal(byName[0].id, 472);

  // Human-readable chapter name & multi-word tokens
  const byChapterName = filterSpecimenCatalog(SPECIMEN_CATALOG, 'Core Mechanics', 'all', catNames);
  assert.ok(byChapterName.length >= 36);
  assert.equal(byChapterName[0].category, 'core-mechanics');

  // Range query
  const byRange = filterSpecimenCatalog(SPECIMEN_CATALOG, '100-110', 'all', catNames);
  assert.equal(byRange.length, 11);
  assert.equal(byRange[0].id, 100);
  assert.equal(byRange[10].id, 110);

  // Ranking: exact numeric ID 42 must come first before 142, 242, etc.
  const ranked42 = filterSpecimenCatalog(SPECIMEN_CATALOG, '42', 'all', catNames);
  assert.equal(ranked42[0].id, 42);

  assert.equal(filterSpecimenCatalog(SPECIMEN_CATALOG, 'xyznonexistent999', 'all', catNames).length, 0);
});

test('toGrayCodeBits and shiftCaesarChar encode single-bit transitions and cipher shifts', () => {
  for (let n = 0; n < 15; n++) {
    const a = toGrayCodeBits(n, 4);
    const b = toGrayCodeBits(n + 1, 4);
    const diffCount = a.reduce((acc, bit, i) => acc + (bit !== b[i] ? 1 : 0), 0);
    assert.equal(diffCount, 1);
  }
  assert.equal(shiftCaesarChar('A', 3), 'D');
  assert.equal(shiftCaesarChar('Z', 1), 'A');
});

test('cross-device balanced animation helpers scale visibility, margin, frame rate, and phases', () => {
  assert.equal(computeInitialVisibleLimit(2), 12);
  assert.equal(computeInitialVisibleLimit(4), 20);
  assert.equal(computeInitialVisibleLimit(5), 30);

  assert.equal(computeObserverMargin(2), '100px 0px');
  assert.equal(computeObserverMargin(4), '150px 0px');
  assert.equal(computeObserverMargin(5), '200px 0px');

  assert.equal(computeSlotObserverMargin(2), '56px 0px');
  assert.equal(computeSlotObserverMargin(4), '88px 0px');
  assert.equal(computeSlotObserverMargin(5), '120px 0px');

  assert.equal(computeSkeletonWaveDelayMs(0, 5, 68), 0);
  assert.equal(computeSkeletonWaveDelayMs(1, 5, 68), 68);
  assert.equal(computeSkeletonWaveDelayMs(5, 5, 68), 68);
  assert.equal(computeSkeletonWaveDelayMs(6, 5, 68), 136);

  assert.equal(computeAdaptiveFrameStepMs(5, false), 16);
  assert.equal(computeAdaptiveFrameStepMs(4, false), 24);
  assert.equal(computeAdaptiveFrameStepMs(2, false), 32);
  assert.equal(computeAdaptiveFrameStepMs(5, true), Infinity);

  const delays = Array.from({ length: 24 }, (_, idx) =>
    computeBalancedPhaseDelayMs(idx + 1, 200, 2200, () => 0.5)
  );
  assert.equal(new Set(delays).size, 24);
  delays.forEach(d => assert.ok(d >= 200 && d <= 2200));

  assert.deepEqual(computeTightLoopInterval([650, 750]), [580, 800]);
  assert.deepEqual(computeTightLoopInterval([1550, 2450]), [713, 1176]);
  assert.deepEqual(computeTightLoopInterval([3100, 4500]), [1150, 1550]);

  const rows5 = chunkEntriesIntoRows(
    [{ id: 1 }, { id: 2 }, { id: 3 }, { id: 4 }, { id: 5 }, { id: 6 }, { id: 7 }],
    5
  );
  assert.equal(rows5.length, 2);
  assert.equal(rows5[0].length, 5);
  assert.equal(rows5[1].length, 2);
  assert.equal(findRowIndexForCellId(rows5, 1), 0);
  assert.equal(findRowIndexForCellId(rows5, 6), 1);
  assert.equal(findRowIndexForCellId(rows5, 999), -1);
  assert.deepEqual(chunkEntriesIntoRows([], 5), []);

  assert.deepEqual(estimateGridRowHeight(1440), { cellHeight: 176, gap: 10, rowHeight: 186 });
  assert.deepEqual(estimateGridRowHeight(1024), { cellHeight: 168, gap: 10, rowHeight: 178 });
  assert.deepEqual(estimateGridRowHeight(768), { cellHeight: 158, gap: 10, rowHeight: 168 });
  assert.deepEqual(estimateGridRowHeight(390), { cellHeight: 154, gap: 8, rowHeight: 162 });
});

test('purposeful motion engines progress smoothly within bounds and follow trajectories', () => {
  let walk = 50;
  for (let i = 0; i < 40; i++) {
    const next = stepBoundedWalk(walk, 10, 90, 6);
    assert.ok(next >= 10 && next <= 90);
    assert.ok(Math.abs(next - walk) <= 6);
    assert.notEqual(next, walk);
    walk = next;
  }

  let osc = stepOscillation(9, 1, 0, 10, 2);
  assert.deepEqual(osc, { value: 10, dir: -1 });
  osc = stepOscillation(osc.value, osc.dir, 0, 10, 2);
  assert.deepEqual(osc, { value: 8, dir: -1 });

  assert.equal(stepMonotonicLoop(98, 10, 99, 2), 10);
  assert.equal(stepMonotonicLoop(10, 10, 99, 3), 13);
  assert.equal(stepCountdownLoop(2, 1, 10, 2), 10);
  assert.equal(stepCountdownLoop(8, 1, 10, 2), 6);

  assert.equal(stepTargetTrack(20, 50, 0, 100, 8), 28);
  assert.equal(stepTargetTrack(46, 50, 0, 100, 8), 50);

  const series = stepWeightedSeries([20, 30, 40, 25], 10, 50, 5);
  assert.equal(series.length, 4);
  series.forEach((v, idx) => {
    assert.ok(v >= 10 && v <= 50);
    assert.ok(Math.abs(v - [20, 30, 40, 25][idx]) <= 5);
  });

  assert.equal(stepMilestoneSequence(1, [1, 2, 5, 10]), 2);
  assert.equal(stepMilestoneSequence(10, [1, 2, 5, 10]), 1);
});

test('501-1000 physics, optics, thermodynamics, and number theory helpers compute accurately', () => {
  assert.equal(computeSnellAngleDeg(0, 1, 1.5), 0);
  assert.equal(computeSnellAngleDeg(30, 1, 1.5), 19.5);
  assert.equal(computeMalusIntensity(0), 100);
  assert.equal(computeMalusIntensity(90), 0);
  assert.equal(computeCarnotEfficiency(300, 600), 50);
  assert.equal(computeCarnotEfficiency(600, 600), 0);

  assert.equal(stepCollatz(6), 3);
  assert.equal(stepCollatz(3), 10);
  assert.equal(stepCollatz(1), 27);

  assert.equal(stepKaprekar(3524), 3087);
  assert.equal(stepKaprekar(6174), 6174);

  assert.deepEqual(toBabylonianBase60(34), { tens: 3, ones: 4 });
  for (let d = 0; d <= 9; d++) {
    assert.ok(Array.isArray(CISTERCIAN_DIGIT_SEGMENTS[d]));
  }
});
