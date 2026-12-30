import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop, useRafAnimation } from '../../hooks/useAutonomousLoop';
import {
  CountdownState,
  SEGMENT_MAP,
  easeOutCubic,
  formatStopwatch,
  nextProgressStage,
  stepBoundedWalk,
  stepCountdownState,
  stepMonotonicLoop
} from '../../utils/numberMotion';

/* ==================== 13. 7-SEGMENT ==================== */
const SEG_PATHS = [
  'M 8 4 L 38 4 L 33 10 L 13 10 Z',
  'M 40 6 L 40 34 L 34 29 L 34 11 Z',
  'M 40 39 L 40 67 L 34 62 L 34 44 Z',
  'M 8 69 L 38 69 L 33 63 L 13 63 Z',
  'M 6 39 L 6 67 L 12 62 L 12 44 Z',
  'M 6 6 L 6 34 L 12 29 L 12 11 Z',
  'M 9 36.5 L 14 33 L 32 33 L 37 36.5 L 32 40 L 14 40 Z'
];

export const Cell13SevenSegment: React.FC = () => {
  const [val, setVal] = useState(34);
  const valRef = useRef(34);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    valRef.current = stepMonotonicLoop(valRef.current, 1, 12, 1);
    setVal(88);
    timerRef.current = window.setTimeout(() => {
      setVal(valRef.current);
    }, 85 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 13, interval: [1900, 3000], onStep });
  speedRef.current = loop.speedMul;
  const s = String(val).padStart(2, '0');

  return (
    <SpecimenCell
      id={13}
      label="7-Segment"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg className="seg-svg" viewBox="0 0 120 74" aria-hidden="true">
        {[10, 66].map((xOffset, dIdx) => {
          const bits = SEGMENT_MAP[Number(s[dIdx])];
          return (
            <g key={dIdx} transform={`translate(${xOffset}, 0)`}>
              {SEG_PATHS.map((d, sIdx) => (
                <path
                  key={sIdx}
                  d={d}
                  className={`seg-path${bits[sIdx] === 1 ? ' lit' : ''}`}
                />
              ))}
            </g>
          );
        })}
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 14. COUNTDOWN ==================== */
const RING_CIRC = 2 * Math.PI * 28;

export const Cell14Countdown: React.FC = () => {
  const [rem, setRem] = useState(5);
  const stateRef = useRef<CountdownState>({ rem: 5, phase: 'count', holdTimer: 0 });
  const pausedRef = useRef(false);
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    stateRef.current = { rem: 5, phase: 'count', holdTimer: 0 };
    setRem(5);
  }, []);

  const loop = useAutonomousLoop({ id: 14, interval: null, onStep });
  const isPaused = loop.isEffectivelyPaused;
  const speedMul = loop.speedMul;
  const frameStepMs = loop.frameStepMs;
  speedRef.current = speedMul;
  pausedRef.current = isPaused;

  useEffect(() => {
    if (isPaused) return;
    let lastTs = performance.now();
    let lastEmit = lastTs;
    let rafId = 0;
    const minStep = Number.isFinite(frameStepMs) ? frameStepMs : 120;
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;
      stateRef.current = stepCountdownState(stateRef.current, dt, speedRef.current);
      if (now - lastEmit >= minStep - 1) {
        lastEmit = now;
        setRem(stateRef.current.rem);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, frameStepMs]);

  const displayNum = stateRef.current.phase === 'hold' ? 0 : Math.ceil(rem);
  const dashOffset = RING_CIRC * (1 - rem / 5);

  return (
    <SpecimenCell
      id={14}
      label="Countdown"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="ring-box">
        <svg className="no-svg-trans" viewBox="0 0 74 74" aria-hidden="true">
          <circle cx="37" cy="37" r="28" fill="none" stroke="var(--track)" strokeWidth="5" />
          <g stroke="var(--muted)" strokeOpacity="0.45" strokeWidth="1.1">
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
              return (
                <line
                  key={i}
                  x1={(37 + 21 * Math.cos(a)).toFixed(1)}
                  y1={(37 + 21 * Math.sin(a)).toFixed(1)}
                  x2={(37 + 23.5 * Math.cos(a)).toFixed(1)}
                  y2={(37 + 23.5 * Math.sin(a)).toFixed(1)}
                />
              );
            })}
          </g>
          <circle
            cx="37"
            cy="37"
            r="28"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={RING_CIRC}
            strokeDashoffset={dashOffset}
          />
        </svg>
        <div className="ring-val" style={{ fontSize: '1.3rem' }}>
          {displayNum}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 15. PROGRESS ==================== */
export const Cell15Progress: React.FC = () => {
  const [pct, setPct] = useState(24);
  const valRef = useRef(24);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const { target, wrapped } = nextProgressStage(from);
    valRef.current = target;
    animate(650, speedRef.current, t => {
      const cur = wrapped
        ? t < 0.25
          ? from * (1 - t / 0.25)
          : target * easeOutCubic((t - 0.25) / 0.75)
        : from + (target - from) * easeOutCubic(t);
      setPct(cur);
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 15, interval: [1400, 2100], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={15}
      label="Progress"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="prog-wrap">
        <div className="prog-pct">{Math.round(pct)}%</div>
        <div className="prog-track">
          <div className="prog-bar" style={{ width: `${pct.toFixed(1)}%` }} />
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 16. RING ==================== */
export const Cell16Ring: React.FC = () => {
  const [val, setVal] = useState(24);
  const valRef = useRef(24);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = from >= 100 ? 20 : Math.min(100, from + 20);
    valRef.current = to;
    animate(760, speedRef.current, t => {
      setVal(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 16, interval: [2200, 3300], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={16}
      label="Ring"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="ring-box">
        <svg className="no-svg-trans" viewBox="0 0 74 74" aria-hidden="true">
          <circle cx="37" cy="37" r="28" fill="none" stroke="var(--track)" strokeWidth="6" />
          <g stroke="var(--muted)" strokeOpacity="0.4" strokeWidth="1.1">
            {Array.from({ length: 10 }, (_, i) => {
              const a = (i / 10) * Math.PI * 2 - Math.PI / 2;
              return (
                <line
                  key={i}
                  x1={(37 + 20.5 * Math.cos(a)).toFixed(1)}
                  y1={(37 + 20.5 * Math.sin(a)).toFixed(1)}
                  x2={(37 + 23 * Math.cos(a)).toFixed(1)}
                  y2={(37 + 23 * Math.sin(a)).toFixed(1)}
                />
              );
            })}
          </g>
          <circle
            cx="37"
            cy="37"
            r="28"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={RING_CIRC}
            strokeDashoffset={RING_CIRC * (1 - val / 100)}
          />
        </svg>
        <div className="ring-val" style={{ fontSize: '0.9rem' }}>
          {Math.round(val)}%
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 17. GAUGE ==================== */
const GAUGE_ARC_LEN = Math.PI * 42;
const GAUGE_TICKS = Array.from({ length: 11 }, (_, i) => {
  const theta = Math.PI - (i / 10) * Math.PI;
  return {
    x1: (60 + 34 * Math.cos(theta)).toFixed(1),
    y1: (58 - 34 * Math.sin(theta)).toFixed(1),
    x2: (60 + 40 * Math.cos(theta)).toFixed(1),
    y2: (58 - 40 * Math.sin(theta)).toFixed(1)
  };
});

export const Cell17Gauge: React.FC = () => {
  const [val, setVal] = useState(40);
  const valRef = useRef(40);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 12, 95, 16);
    valRef.current = to;
    animate(780, speedRef.current, t => {
      setVal(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 17, interval: [2100, 3400], onStep });
  speedRef.current = loop.speedMul;

  const angle = (-90 + (val / 100) * 180).toFixed(1);

  return (
    <SpecimenCell
      id={17}
      label="Gauge"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="gauge-wrap">
        <svg className="gauge-svg no-svg-trans" viewBox="0 0 120 68" aria-hidden="true">
          <path
            d="M 18 58 A 42 42 0 0 1 102 58"
            fill="none"
            stroke="var(--track)"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M 18 58 A 42 42 0 0 1 102 58"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeDasharray={GAUGE_ARC_LEN}
            strokeDashoffset={GAUGE_ARC_LEN * (1 - val / 100)}
          />
          <g stroke="var(--muted)" strokeOpacity="0.65" strokeWidth="1.3">
            {GAUGE_TICKS.map((tk, i) => (
              <line key={i} x1={tk.x1} y1={tk.y1} x2={tk.x2} y2={tk.y2} />
            ))}
          </g>
          <g transform={`rotate(${angle} 60 58)`}>
            <line
              x1="60"
              y1="58"
              x2="60"
              y2="23"
              stroke="var(--ink)"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="60" cy="58" r="4" fill="var(--ink)" />
          </g>
        </svg>
        <div className="gauge-val">{Math.round(val)}</div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 18. STOPWATCH ==================== */
export const Cell18Stopwatch: React.FC = () => {
  const [elapsedMs, setElapsedMs] = useState(0);
  const [manualPaused, setManualPaused] = useState(false);
  const elapsedRef = useRef(0);
  const pausedRef = useRef(false);
  const speedRef = useRef(1);

  const onStep = useCallback((manual: boolean) => {
    if (manual) {
      setManualPaused(false);
    }
  }, []);

  const loop = useAutonomousLoop({ id: 18, interval: null, onStep });
  const isPaused = loop.isEffectivelyPaused || manualPaused;
  const frameStepMs = loop.frameStepMs;
  pausedRef.current = isPaused;
  speedRef.current = loop.speedMul;

  useEffect(() => {
    if (isPaused) return;
    let lastTs = performance.now();
    let lastEmit = lastTs;
    let rafId = 0;
    const minStep = Number.isFinite(frameStepMs) ? Math.max(frameStepMs, 32) : 120;
    const tick = (now: number) => {
      const dt = Math.min(100, now - lastTs);
      lastTs = now;
      elapsedRef.current += dt / speedRef.current;
      if (now - lastEmit >= minStep - 1) {
        lastEmit = now;
        setElapsedMs(elapsedRef.current);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused, frameStepMs]);

  const { label, deg } = formatStopwatch(elapsedMs);

  return (
    <SpecimenCell
      id={18}
      label="Stopwatch"
      paused={loop.cellPaused || manualPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      hasInteractiveChildren
    >
      <div className="sw-wrap">
        <button
          type="button"
          className="sw-dial-btn"
          onClick={() => setManualPaused(p => !p)}
          aria-label={manualPaused ? 'Resume stopwatch' : 'Pause stopwatch'}
          title={manualPaused ? 'Resume stopwatch' : 'Pause stopwatch'}
        >
          <svg className="sw-svg no-svg-trans" viewBox="0 0 60 66" aria-hidden="true">
            <rect x="25" y="4" width="10" height="4" rx="1.5" fill="var(--ink)" />
            <line x1="30" y1="8" x2="30" y2="12" stroke="var(--ink)" strokeWidth="3" />
            <line
              x1="46"
              y1="15"
              x2="50"
              y2="11"
              stroke="var(--ink)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="30" cy="36" r="23" fill="none" stroke="var(--ink)" strokeWidth="2.4" />
            <g stroke="var(--muted)" strokeOpacity="0.55" strokeWidth="1.1">
              {Array.from({ length: 12 }, (_, i) => {
                const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
                return (
                  <line
                    key={i}
                    x1={(30 + 18 * Math.cos(a)).toFixed(1)}
                    y1={(36 + 18 * Math.sin(a)).toFixed(1)}
                    x2={(30 + 21 * Math.cos(a)).toFixed(1)}
                    y2={(36 + 21 * Math.sin(a)).toFixed(1)}
                  />
                );
              })}
            </g>
            <g transform={`rotate(${deg} 30 36)`}>
              <line
                x1="30"
                y1="36"
                x2="30"
                y2="17"
                stroke="var(--accent)"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </g>
            <circle cx="30" cy="36" r="2.6" fill="var(--ink)" />
          </svg>
        </button>
        <div className="sw-bottom">
          <span className="sw-time" data-testid="stopwatch-time">
            {label}
          </span>
          <button
            className="sw-reset"
            type="button"
            onClick={e => {
              e.stopPropagation();
              elapsedRef.current = 0;
              setElapsedMs(0);
            }}
            title="Reset stopwatch"
            aria-label="Reset stopwatch"
          >
            ↺
          </button>
        </div>
      </div>
    </SpecimenCell>
  );
};
