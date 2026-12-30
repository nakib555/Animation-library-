import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop, useRafAnimation } from '../../hooks/useAutonomousLoop';
import {
  computeBarPeakIndex,
  computeSparklineCoords,
  easeOutCubic,
  randInt,
  stepBoundedWalk,
  stepWeightedSeries
} from '../../utils/numberMotion';

/* ==================== 19. PRICE DROP ==================== */
const DEALS = [
  { old: '$29', now: '$19' },
  { old: '$49', now: '$29' },
  { old: '$99', now: '$59' },
  { old: '$120', now: '$79' }
];

export const Cell19PriceDrop: React.FC = () => {
  const [dealIdx, setDealIdx] = useState(0);
  const strikeRef = useRef<HTMLSpanElement | null>(null);
  const newRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setDealIdx(prev => (prev + 1) % DEALS.length);
    const strike = strikeRef.current;
    const newEl = newRef.current;
    if (strike && newEl) {
      strike.style.transform = 'scaleX(0)';
      newEl.classList.remove('pop-scale');
      void strike.offsetWidth;
      timerRef.current = window.setTimeout(() => {
        strike.style.transform = 'scaleX(1)';
        newEl.classList.add('pop-scale');
      }, 90 * speedRef.current);
    }
  }, []);

  const loop = useAutonomousLoop({ id: 19, interval: [2800, 4100], onStep });
  speedRef.current = loop.speedMul;
  const deal = DEALS[dealIdx];

  return (
    <SpecimenCell
      id={19}
      label="Price Drop"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="price-wrap">
        <span className="price-old">
          <span>{deal.old}</span>
          <span className="price-strike" ref={strikeRef} />
        </span>
        <span className="price-new" ref={newRef}>
          {deal.now}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 20. DELTA BADGE ==================== */
export const Cell20DeltaBadge: React.FC = () => {
  const [display, setDisplay] = useState(1284);
  const [delta, setDelta] = useState(42);
  const valRef = useRef(1284);
  const pillRef = useRef<HTMLSpanElement | null>(null);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 650, 2400, 75);
    const nextDelta = to - from;
    valRef.current = to;
    setDelta(nextDelta);

    const pill = pillRef.current;
    if (pill) {
      pill.classList.remove('pop');
      void pill.offsetWidth;
      pill.classList.add('pop');
    }

    animate(650, speedRef.current, t => {
      setDisplay(Math.round(from + (to - from) * easeOutCubic(t)));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 20, interval: [2100, 3200], onStep });
  speedRef.current = loop.speedMul;
  const isDown = delta < 0;

  return (
    <SpecimenCell
      id={20}
      label="Delta Badge"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="delta-wrap">
        <span className={`delta-pill${isDown ? ' down' : ''}`} ref={pillRef}>
          {isDown ? `▼ ${delta}` : `▲ +${delta}`}
        </span>
        <div
          className="num-main"
          style={{ fontSize: 'clamp(1.4rem, 1.9vw, 1.8rem)' }}
        >
          {display.toLocaleString('en-US')}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 21. BAR LABELS ==================== */
export const Cell21BarLabels: React.FC = () => {
  const [bars, setBars] = useState([20, 34, 26, 40]);
  const [peakIdx, setPeakIdx] = useState(3);
  const valsRef = useRef([20, 34, 26, 40]);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = [...valsRef.current];
    const to = stepWeightedSeries(from, 12, 48, 8);
    valsRef.current = to;
    setPeakIdx(computeBarPeakIndex(to));
    animate(650, speedRef.current, t => {
      const k = easeOutCubic(t);
      setBars(from.map((f, i) => f + (to[i] - f) * k));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 21, interval: [2400, 3600], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={21}
      label="Bar Labels"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="bars-wrap">
        {bars.map((v, i) => (
          <div key={i} className={`bar-col${i === peakIdx ? ' peak' : ''}`}>
            <span className="bar-lbl">{Math.round(v)}</span>
            <div
              className="bar-rect"
              style={{ height: `${Math.max(7, (v / 48) * 42).toFixed(1)}px` }}
            />
          </div>
        ))}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 22. SPARKLINE ==================== */
const SPARK_XS = [4, 20, 36, 52, 68, 84, 96];

export const Cell22Sparkline: React.FC = () => {
  const [pts, setPts] = useState([16, 22, 19, 32, 29, 38, 36]);
  const ptsRef = useRef([16, 22, 19, 32, 29, 38, 36]);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = [...ptsRef.current];
    const nextVal = stepBoundedWalk(from[from.length - 1], 12, 48, 8);
    const to = [...from.slice(1), nextVal];
    ptsRef.current = to;
    animate(520, speedRef.current, t => {
      const k = easeOutCubic(t);
      setPts(from.map((f, i) => f + (to[i] - f) * k));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 22, interval: [1350, 2100], onStep });
  speedRef.current = loop.speedMul;

  const coords = computeSparklineCoords(pts, SPARK_XS);
  const polyPoints = coords
    .map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`)
    .join(' ');
  const areaPoints = `4,52 ${polyPoints} ${coords[coords.length - 1][0].toFixed(1)},52`;
  const last = coords[coords.length - 1];

  return (
    <SpecimenCell
      id={22}
      label="Sparkline"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg className="spark-svg no-svg-trans" viewBox="0 0 130 58" aria-hidden="true">
        {[14, 30, 46].map(y => (
          <line key={y} x1="4" y1={y} x2="98" y2={y} stroke="var(--line)" strokeWidth="0.7" strokeDasharray="2 2.5" opacity="0.55" />
        ))}
        <polygon points={areaPoints} fill="var(--accent-soft)" />
        <polyline
          fill="none"
          stroke="var(--ink)"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polyPoints}
        />
        <circle cx={last[0]} cy={last[1].toFixed(1)} r="5.5" fill="var(--accent-soft)" />
        <circle cx={last[0]} cy={last[1].toFixed(1)} r="3.2" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1" />
        <text
          x="104"
          y={(last[1] + 4).toFixed(1)}
          fontSize="12"
          fontWeight="800"
          fill="var(--ink)"
          fontFamily="var(--font-sans)"
        >
          {Math.round(pts[pts.length - 1])}
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 23. BIG COUNT ==================== */
export const Cell23BigCount: React.FC = () => {
  const [display, setDisplay] = useState(10945);
  const valRef = useRef(10945);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = from > 95000 ? 10945 : from + randInt(35, 420);
    valRef.current = to;
    animate(800, speedRef.current, t => {
      setDisplay(Math.round(from + (to - from) * easeOutCubic(t)));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 23, interval: [1800, 2900], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={23}
      label="Big Count"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="bigcount-wrap">
        <div className="bigcount-num">{display.toLocaleString('en-US')}</div>
        <div className="bigcount-sub">followers</div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 24. STEPPER ==================== */
export const Cell24Stepper: React.FC = () => {
  const [val, setVal] = useState(6);
  const valRef = useRef(6);
  const spanRef = useRef<HTMLSpanElement | null>(null);
  const speedRef = useRef(1);

  const step = useCallback((delta: number) => {
    const next = Math.max(0, Math.min(99, valRef.current + delta));
    valRef.current = next;
    setVal(next);
    const el = spanRef.current;
    if (el && typeof el.animate === 'function') {
      el.animate(
        [
          { transform: `translateY(${delta > 0 ? 12 : -12}px)`, opacity: 0 },
          { transform: 'translateY(0)', opacity: 1 }
        ],
        { duration: 220 * speedRef.current, easing: 'cubic-bezier(0.2, 1.3, 0.4, 1)' }
      );
    }
  }, []);

  const onStep = useCallback(() => {
    const cur = valRef.current;
    const delta = cur >= 14 ? -1 : cur <= 2 ? 1 : Math.random() > 0.4 ? 1 : -1;
    step(delta);
  }, [step]);

  const loop = useAutonomousLoop({ id: 24, interval: [2400, 3600], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={24}
      label="Stepper"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      hasInteractiveChildren
    >
      <div className="stepper-pill">
        <button
          className="step-btn"
          type="button"
          onClick={() => {
            loop.setCooldown(4500);
            step(-1);
          }}
          aria-label="Decrease stepper"
        >
          −
        </button>
        <div className="step-val-box">
          <span ref={spanRef} data-testid="stepper-value">
            {val}
          </span>
        </div>
        <button
          className="step-btn"
          type="button"
          onClick={() => {
            loop.setCooldown(4500);
            step(1);
          }}
          aria-label="Increase stepper"
        >
          +
        </button>
      </div>
    </SpecimenCell>
  );
};
