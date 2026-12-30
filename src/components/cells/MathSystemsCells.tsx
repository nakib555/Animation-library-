import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
  computeFactorial,
  isPrimeNumber,
  pickOther,
  randInt,
  toMayanGlyph,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 113. VINCULUM FRACTION ==================== */
const FRACTIONS: Array<[number, number]> = [
  [1, 4],
  [3, 8],
  [5, 8],
  [2, 3],
  [7, 10],
  [4, 5],
  [9, 12]
];

export const Cell113FractionBar: React.FC = () => {
  const [idx, setIdx] = useState(1);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % FRACTIONS.length);
  }, []);

  const loop = useAutonomousLoop({ id: 113, interval: [1850, 2850], onStep });
  const [num, den] = FRACTIONS[idx];

  return (
    <SpecimenCell
      id={113}
      label="Vinculum Stack"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="vinculum-wrap">
        <div className="vinculum-frac">
          <span className="vinculum-num">{num}</span>
          <span className="vinculum-bar" />
          <span className="vinculum-den">{den}</span>
        </div>
        <span className="roman-sub">= {(num / den).toFixed(2)}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 114. TUG RATIO SPLIT ==================== */
export const Cell114PercentSplit: React.FC = () => {
  const [pctA, setPctA] = useState(64);

  const onStep = useCallback(() => {
    setPctA(prev => stepBoundedWalk(prev, 18, 84));
  }, []);

  const loop = useAutonomousLoop({ id: 114, interval: [1950, 3000], onStep });
  const pctB = 100 - pctA;

  return (
    <SpecimenCell
      id={114}
      label="Ratio Split"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="math-bar-wrap">
        <div className="split-labels">
          <strong style={{ color: 'var(--accent)' }}>{pctA}%</strong>
          <span style={{ color: 'var(--muted)' }}>{pctB}%</span>
        </div>
        <div className="split-track">
          <div
            className="split-fill-a"
            style={{ width: `${pctA}%`, transition: `width ${0.4 * loop.speedMul}s ease` }}
          />
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 115. SCIENTIFIC 10^N ==================== */
export const Cell115ScientificExp: React.FC = () => {
  const [mantissa, setMantissa] = useState(2.4);
  const [exp, setExp] = useState(3);

  const onStep = useCallback(() => {
    setMantissa(prev => Number((stepBoundedWalk(Math.round(prev * 10), 11, 98) / 10).toFixed(1)));
    setExp(prev => stepBoundedWalk(prev, 2, 9));
  }, []);

  const loop = useAutonomousLoop({ id: 115, interval: [1950, 3050], onStep });

  return (
    <SpecimenCell
      id={115}
      label="Scientific 10ⁿ"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="sci-readout">
        <span>{mantissa.toFixed(1)} × 10</span>
        <sup className="sci-exp">{exp}</sup>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 116. PRIME CHECK ==================== */
export const Cell116PrimeSieve: React.FC = () => {
  const [val, setVal] = useState(17);

  const onStep = useCallback(() => {
    setVal(prev => (prev >= 53 ? 11 : prev + randInt(1, 3)));
  }, []);

  const loop = useAutonomousLoop({ id: 116, interval: [1650, 2650], onStep });
  const prime = isPrimeNumber(val);

  return (
    <SpecimenCell
      id={116}
      label="Prime Check"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="prime-wrap">
        <div className={`prime-badge${prime ? ' is-prime' : ''}`}>
          <span className="num-main" style={{ fontSize: '1.35rem', color: prime ? '#fff' : 'var(--ink)' }}>
            {val}
          </span>
        </div>
        <div className="prime-tag" style={{ color: prime ? 'var(--accent)' : 'var(--muted)' }}>
          {prime ? 'PRIME' : 'COMPOSITE'}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 117. FIBONACCI PAIR ==================== */
const FIB = [1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89];

export const Cell117FibonacciPair: React.FC = () => {
  const [idx, setIdx] = useState(3);

  const onStep = useCallback(() => {
    setIdx(prev => (prev >= FIB.length - 3 ? 0 : prev + 1));
  }, []);

  const loop = useAutonomousLoop({ id: 117, interval: [1750, 2750], onStep });

  const a = FIB[idx];
  const b = FIB[idx + 1];
  const sum = FIB[idx + 2];

  return (
    <SpecimenCell
      id={117}
      label="Fibonacci Sum"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <span className="fib-expr">{a} + {b} =</span>
        <span className="num-main" style={{ color: 'var(--accent)' }}>{sum}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 118. FACTORIAL N! ==================== */
export const Cell118Factorial: React.FC = () => {
  const [n, setN] = useState(4);

  const onStep = useCallback(() => {
    setN(prev => (prev >= 7 ? 2 : prev + 1));
  }, []);

  const loop = useAutonomousLoop({ id: 118, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell
      id={118}
      label="Factorial n!"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <span className="fib-expr" style={{ color: 'var(--accent)', fontWeight: 700 }}>{n}! =</span>
        <span className="num-main" style={{ fontSize: '1.45rem' }}>{computeFactorial(n)}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 119. SQUARE GRID N^2 ==================== */
export const Cell119SquareGrid: React.FC = () => {
  const [n, setN] = useState(3);

  const onStep = useCallback(() => {
    setN(prev => (prev >= 5 ? 2 : prev + 1));
  }, []);

  const loop = useAutonomousLoop({ id: 119, interval: [1850, 2850], onStep });

  return (
    <SpecimenCell
      id={119}
      label="Square n²"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="sq-wrap">
        <div
          className="sq-grid"
          style={{ gridTemplateColumns: `repeat(${n}, 8px)` }}
          aria-hidden="true"
        >
          {Array.from({ length: n * n }, (_, i) => (
            <span key={i} className="sq-dot" />
          ))}
        </div>
        <span className="sq-label">{n}² = {n * n}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 120. CUBE VOLUME N^3 ==================== */
export const Cell120CubeVolume: React.FC = () => {
  const [n, setN] = useState(3);

  const onStep = useCallback(() => {
    setN(prev => (prev >= 5 ? 2 : prev + 1));
  }, []);

  const loop = useAutonomousLoop({ id: 120, interval: [2000, 3100], onStep });
  const size = 18 + n * 6;

  return (
    <SpecimenCell
      id={120}
      label="Cube n³"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="sq-wrap">
        <svg viewBox="0 0 80 64" width="66" height="52" aria-hidden="true">
          <g
            transform={`translate(40, 32) scale(${size / 44})`}
            stroke="var(--ink)"
            strokeWidth="2"
            fill="none"
            strokeLinejoin="round"
          >
            <polygon points="0,-20 18,-10 0,0 -18,-10" fill="var(--accent-soft)" />
            <polygon points="-18,-10 0,0 0,20 -18,10" />
            <polygon points="18,-10 0,0 0,20 18,10" />
          </g>
        </svg>
        <span className="sq-label">{n}³ = {n * n * n}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 121. OCTAL WHEEL ==================== */
export const Cell121OctalCounter: React.FC = () => {
  const [digit, setDigit] = useState(5);

  const onStep = useCallback(() => {
    setDigit(prev => (prev + 1) % 8);
  }, []);

  const loop = useAutonomousLoop({ id: 121, interval: [1550, 2450], onStep });
  const rot = digit * 45;

  return (
    <SpecimenCell
      id={121}
      label="Octal Wheel"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg viewBox="0 0 80 80" width="70" height="70" aria-hidden="true">
        <polygon
          points="40,8 62,18 72,40 62,62 40,72 18,62 8,40 18,18"
          fill="none"
          stroke="var(--cell-border)"
          strokeWidth="2"
        />
        <g style={{ transform: `rotate(${rot}deg)`, transformOrigin: '40px 40px', transition: `transform ${0.35 * loop.speedMul}s ease` }}>
          <line x1="40" y1="40" x2="40" y2="14" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="40" cy="14" r="3.5" fill="var(--accent)" />
        </g>
        <text x="40" y="45" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--ink)">
          0o{digit}
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 122. MAYAN BARS & DOTS ==================== */
export const Cell122MayanGlyph: React.FC = () => {
  const [val, setVal] = useState(13);

  const onStep = useCallback(() => {
    setVal(prev => (prev >= 19 ? 0 : prev + 1));
  }, []);

  const loop = useAutonomousLoop({ id: 122, interval: [1650, 2600], onStep });
  const glyph = toMayanGlyph(val);

  return (
    <SpecimenCell
      id={122}
      label="Mayan Numerals"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="mayan-wrap">
        <div className="mayan-glyph" aria-hidden="true">
          {glyph.shell ? (
            <div className="mayan-shell" />
          ) : (
            <>
              <div className="mayan-dots">
                {Array.from({ length: glyph.dots }, (_, i) => (
                  <span key={i} className="mayan-dot" />
                ))}
              </div>
              {Array.from({ length: glyph.bars }, (_, i) => (
                <span key={i} className="mayan-bar" />
              ))}
            </>
          )}
        </div>
        <span className="roman-sub">{val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 123. BABYLONIAN CUNEIFORM CLAY ==================== */
export const Cell123GreekNumeral: React.FC = () => {
  const [val, setVal] = useState(24);

  const onStep = useCallback(() => {
    setVal(prev => stepBoundedWalk(prev, 11, 39));
  }, []);

  const loop = useAutonomousLoop({ id: 123, interval: [1950, 3050], onStep });
  const tens = Math.floor(val / 10);
  const ones = val % 10;

  return (
    <SpecimenCell
      id={123}
      label="Cuneiform Clay"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="clay-tablet">
        <div className="clay-wedges" aria-hidden="true">
          <span className="clay-tens">{'‹'.repeat(tens)}</span>
          <span className="clay-ones">{'▼'.repeat(Math.min(ones, 5))}</span>
        </div>
        <span className="clay-dec">{val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 124. MODULO CHORD WEB ==================== */
export const Cell124ModuloClock: React.FC = () => {
  const [stepCount, setStepCount] = useState(5);

  const onStep = useCallback(() => {
    setStepCount(prev => (prev >= 12 ? 3 : prev + 1));
  }, []);

  const loop = useAutonomousLoop({ id: 124, interval: [1650, 2650], onStep });
  const pt = (k: number): [number, number] => {
    const a = ((k % 12) / 12) * Math.PI * 2 - Math.PI / 2;
    return [40 + 27 * Math.cos(a), 40 + 27 * Math.sin(a)];
  };

  return (
    <SpecimenCell
      id={124}
      label="Modulo Web"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg viewBox="0 0 80 80" width="72" height="72" aria-hidden="true">
        <circle cx="40" cy="40" r="27" fill="none" stroke="var(--track)" strokeWidth="1.5" />
        {Array.from({ length: stepCount }, (_, i) => {
          const [x1, y1] = pt(i);
          const [x2, y2] = pt(i * 5 + 3);
          return (
            <line
              key={i}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke="var(--accent)"
              strokeWidth="1.4"
              opacity="0.72"
            />
          );
        })}
        <text x="40" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ink)">
          {stepCount}
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 125. GOLDEN POWER φ^n ==================== */
export const Cell125GoldenRatio: React.FC = () => {
  const [scaleStep, setScaleStep] = useState(2);

  const onStep = useCallback(() => {
    setScaleStep(prev => (prev % 5) + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 125, interval: [1850, 2900], onStep });
  const phiVal = Math.pow(1.618, scaleStep).toFixed(2);

  return (
    <SpecimenCell
      id={125}
      label="Golden Power φⁿ"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <span className="num-main" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.45rem' }}>
          φ<sup style={{ fontSize: '0.7rem', color: 'var(--accent)' }}>{scaleStep}</sup>
        </span>
        <span className="roman-sub">≈ {phiVal}</span>
      </div>
    </SpecimenCell>
  );
};
