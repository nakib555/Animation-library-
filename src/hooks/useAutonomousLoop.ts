import { useCallback, useEffect, useRef, useState } from 'react';
import { useSpecimen } from '../context/SpecimenContext';
import {
  computeAdaptiveFrameStepMs,
  computeBalancedPhaseDelayMs,
  computeInitialVisibleLimit,
  randInt
} from '../utils/numberMotion';

interface UseAutonomousLoopOptions {
  id: number;
  interval: [number, number] | null;
  onStep: (manual: boolean) => void;
  initialDelay?: number;
}

export function useAutonomousLoop({
  id,
  interval,
  onStep,
  initialDelay
}: UseAutonomousLoopOptions) {
  const {
    globalRunning,
    speedMul,
    colsCount,
    isPageHidden,
    isReducedMotion,
    registerPulseHandler,
    subscribeCellVisibility,
    notifyCellStep
  } = useSpecimen();
  const [cellPaused, setCellPaused] = useState(false);
  const [inViewport, setInViewport] = useState(
    () => id <= computeInitialVisibleLimit(colsCount)
  );
  const [flashKey, setFlashKey] = useState(0);

  const timerRef = useRef<number | null>(null);
  const cooldownUntilRef = useRef<number>(0);
  const inViewportRef = useRef(inViewport);
  inViewportRef.current = inViewport;
  const onStepRef = useRef(onStep);
  onStepRef.current = onStep;

  useEffect(() => {
    return subscribeCellVisibility(id, setInViewport);
  }, [id, subscribeCellVisibility]);

  const isEffectivelyPaused = !globalRunning || cellPaused || isPageHidden || !inViewport;
  const motionScale = isReducedMotion ? 2.2 : 1;
  const devicePace = colsCount <= 2 ? 1.08 : colsCount <= 4 ? 1.04 : 1;
  const frameStepMs = computeAdaptiveFrameStepMs(colsCount, isReducedMotion);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const scheduleNext = useCallback(
    (customDelay?: number) => {
      clearTimer();
      if (!globalRunning || cellPaused || isPageHidden || !inViewportRef.current || !interval) return;
      const minIv = Math.max(700, interval[0]);
      const maxIv = Math.max(minIv + 350, interval[1]);
      const delay =
        customDelay ?? Math.round(randInt(minIv, maxIv) * speedMul * motionScale * devicePace);
      timerRef.current = window.setTimeout(() => {
        if (!globalRunning || cellPaused || isPageHidden || !inViewportRef.current) return;
        const now = Date.now();
        if (now < cooldownUntilRef.current) {
          scheduleNext(cooldownUntilRef.current - now + 80);
          return;
        }
        onStepRef.current(false);
        notifyCellStep(id);
        scheduleNext();
      }, delay);
    },
    [clearTimer, globalRunning, cellPaused, isPageHidden, interval, speedMul, motionScale, devicePace, id, notifyCellStep]
  );

  const trigger = useCallback(
    (manual = true) => {
      setFlashKey(k => k + 1);
      onStepRef.current(manual);
      notifyCellStep(id);
      if (interval && inViewportRef.current) {
        scheduleNext();
      }
    },
    [interval, scheduleNext, id, notifyCellStep]
  );

  const setCooldown = useCallback((ms: number) => {
    cooldownUntilRef.current = Date.now() + ms;
  }, []);

  const togglePause = useCallback(() => {
    setCellPaused(prev => !prev);
  }, []);

  useEffect(() => {
    if (!interval) return;
    if (isEffectivelyPaused) {
      clearTimer();
      return;
    }
    const startDelay =
      initialDelay ?? Math.round(computeBalancedPhaseDelayMs(id) * speedMul * motionScale);
    scheduleNext(startDelay);
    return clearTimer;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEffectivelyPaused, speedMul, motionScale]);

  useEffect(() => {
    return registerPulseHandler(id, {
      id,
      paused: cellPaused,
      trigger
    });
  }, [id, cellPaused, trigger, registerPulseHandler]);

  return {
    cellPaused,
    isEffectivelyPaused,
    speedMul,
    frameStepMs,
    isReducedMotion,
    flashKey,
    togglePause,
    trigger,
    setCooldown
  };
}

export function useRafAnimation() {
  const { colsCount, isReducedMotion } = useSpecimen();
  const rafRef = useRef<number | null>(null);
  const frameStepRef = useRef<number>(16);
  frameStepRef.current = computeAdaptiveFrameStepMs(colsCount, isReducedMotion);

  const stop = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const animate = useCallback(
    (durationMs: number, speedMul: number, onStep: (t: number) => void, onDone?: () => void) => {
      stop();
      const stepMs = frameStepRef.current;
      if (!Number.isFinite(stepMs)) {
        onStep(1);
        onDone?.();
        return;
      }
      const start = performance.now();
      let lastEmit = start - stepMs;
      const dur = Math.max(110, durationMs * speedMul);
      const frame = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        if (t >= 1 || now - lastEmit >= stepMs - 1) {
          lastEmit = now;
          onStep(t);
        }
        if (t < 1) {
          rafRef.current = requestAnimationFrame(frame);
        } else {
          rafRef.current = null;
          onDone?.();
        }
      };
      rafRef.current = requestAnimationFrame(frame);
    },
    [stop]
  );

  useEffect(() => stop, [stop]);

  return { animate, stop };
}
