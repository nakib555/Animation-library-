import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { computePolygonPoints,
  pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 189. PIANO OCTAVE ==================== */
export const Cell189PianoOctave: React.FC = () => {
  const [noteIdx, setNoteIdx] = useState(4);

  const onStep = useCallback(() => {
    setNoteIdx(prev => stepBoundedWalk(prev, 0, 6));
  }, []);

  const loop = useAutonomousLoop({ id: 189, interval: [1200, 2000], onStep });
  const notes = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];

  return (
    <SpecimenCell
      id={189}
      label="Piano Key"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <div className="piano-keys" aria-hidden="true">
          {notes.map((_, i) => (
            <span key={i} className={`piano-key${i === noteIdx ? ' active' : ''}`} />
          ))}
        </div>
        <span className="roman-sub">{notes[noteIdx]} · +{noteIdx + 1}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 190. VINYL RPM ==================== */
const RPMS = ['33⅓', '45', '78'];

export const Cell190VinylRPM: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [spin, setSpin] = useState(0);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % RPMS.length);
    setSpin(prev => prev + 180);
  }, []);

  const loop = useAutonomousLoop({ id: 190, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell
      id={190}
      label="Vinyl RPM"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div
        className="vinyl-disc"
        style={{
          transform: `rotate(${spin}deg)`,
          transition: `transform ${0.75 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
        }}
      >
        <span className="vinyl-groove-dot" aria-hidden="true" />
        <div
          className="vinyl-label"
          style={{
            transform: `rotate(${-spin}deg)`,
            transition: `transform ${0.75 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
          }}
        >
          {RPMS[idx]}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 191. BOWLING PINS ==================== */
export const Cell191BowlingPins: React.FC = () => {
  const [standing, setStanding] = useState(7);

  const onStep = useCallback(() => {
    setStanding(prev => (prev === 0 ? 10 : Math.max(0, prev - randInt(1, 4))));
  }, []);

  const loop = useAutonomousLoop({ id: 191, interval: [1650, 2650], onStep });

  return (
    <SpecimenCell
      id={191}
      label="Bowling Pins"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <div className="pins-grid" aria-hidden="true">
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} className={`bowling-pin${i < standing ? ' up' : ''}`} />
          ))}
        </div>
        <span className="gauge-val">{standing}/10</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 192. DARTBOARD WEDGE ==================== */
const DART_HITS = [
  { val: 20, ang: 0 },
  { val: 60, ang: 45 },
  { val: 19, ang: 135 },
  { val: 50, ang: 210 },
  { val: 18, ang: 280 },
  { val: 40, ang: 320 }
];

export const Cell192DartTarget: React.FC = () => {
  const [idx, setIdx] = useState(1);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % DART_HITS.length);
  }, []);

  const loop = useAutonomousLoop({ id: 192, interval: [1650, 2600], onStep });
  const hit = DART_HITS[idx];
  const rad = (hit.ang * Math.PI) / 180;
  const px = 24 + 13 * Math.cos(rad);
  const py = 24 + 13 * Math.sin(rad);

  return (
    <SpecimenCell
      id={192}
      label="Dart Score"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: '8px' }}>
        <svg viewBox="0 0 48 48" width="46" height="46" aria-hidden="true">
          <circle cx="24" cy="24" r="20" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <line x1="24" y1="4" x2="24" y2="44" stroke="var(--line)" strokeWidth="1" />
          <line x1="4" y1="24" x2="44" y2="24" stroke="var(--line)" strokeWidth="1" />
          <circle cx="24" cy="24" r="9" fill="none" stroke="var(--muted)" strokeWidth="1.2" />
          <circle cx={px.toFixed(1)} cy={py.toFixed(1)} r="3.5" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.3rem' }}>{hit.val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 193. CHESS KNIGHT HOP ==================== */
const KNIGHT_PATH = [0, 6, 15, 9, 3, 5, 11, 2];

export const Cell193ChessKnight: React.FC = () => {
  const [step, setStep] = useState(1);

  const onStep = useCallback(() => {
    setStep(prev => (prev + 1) % KNIGHT_PATH.length);
  }, []);

  const loop = useAutonomousLoop({ id: 193, interval: [1450, 2350], onStep });
  const pos = KNIGHT_PATH[step];

  return (
    <SpecimenCell
      id={193}
      label="Knight Moves"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <div className="knight-board" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => {
            const dark = (Math.floor(i / 4) + (i % 4)) % 2 === 1;
            const here = i === pos;
            return (
              <span
                key={i}
                className={`k-sq${dark ? ' dark' : ''}${here ? ' here' : ''}`}
              >
                {here ? '♞' : ''}
              </span>
            );
          })}
        </div>
        <span className="roman-sub">move #{step + 1}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 194. BEACON FLASH ==================== */
export const Cell194BeaconFlash: React.FC = () => {
  const [count, setCount] = useState(3);
  const [lit, setLit] = useState(true);

  const onStep = useCallback(() => {
    setCount(prev => (prev % 9) + 1);
    setLit(prev => !prev);
  }, []);

  const loop = useAutonomousLoop({ id: 194, interval: [1100, 1850], onStep });

  return (
    <SpecimenCell
      id={194}
      label="Signal Beacon"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <span className={`beacon-lamp${lit ? ' lit' : ''}`} aria-hidden="true" />
        <span className="gauge-val">Pulse {count}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 195. KALEIDOSCOPE ==================== */
export const Cell195Kaleidoscope: React.FC = () => {
  const [points, setPoints] = useState(6);
  const [rot, setRot] = useState(0);

  const onStep = useCallback(() => {
    setPoints(prev => (prev >= 10 ? 4 : prev + 1));
    setRot(prev => prev + 45);
  }, []);

  const loop = useAutonomousLoop({ id: 195, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell
      id={195}
      label="Symmetry Fold"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg viewBox="0 0 80 80" width="68" height="68" aria-hidden="true">
        <g style={{ transform: `rotate(${rot}deg)`, transformOrigin: '40px 40px', transition: `transform ${0.5 * loop.speedMul}s ease` }}>
          <polygon
            points={computePolygonPoints(points, 40, 40, 26)}
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="2"
          />
        </g>
        <text x="40" y="45" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--ink)">
          {points}
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 196. ROPE TENSION ==================== */
export const Cell196RopeTension: React.FC = () => {
  const [newtons, setNewtons] = useState(85);

  const onStep = useCallback(() => {
    setNewtons(prev => stepBoundedWalk(prev, 15, 140));
  }, []);

  const loop = useAutonomousLoop({ id: 196, interval: [1850, 2950], onStep });
  const sag = Math.max(2, Math.round(24 - (newtons / 140) * 20));

  return (
    <SpecimenCell
      id={196}
      label="Rope Tension"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 92 40" width="86" height="36" aria-hidden="true">
          <path
            d={`M 6 12 Q 46 ${12 + sag} 86 12`}
            fill="none"
            stroke="var(--ink)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="6" cy="12" r="3" fill="var(--accent)" />
          <circle cx="86" cy="12" r="3" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{newtons} N</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 197. COIN SLOT DROP ==================== */
export const Cell197ArcadeCoin: React.FC = () => {
  const [credits, setCredits] = useState(3);
  const [dropKey, setDropKey] = useState(0);

  const onStep = useCallback(() => {
    setCredits(prev => (prev >= 9 ? 1 : prev + 1));
    setDropKey(k => k + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 197, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell
      id={197}
      label="Coin Slot"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="coin-slot-wrap">
        <div className="coin-bezel" aria-hidden="true">
          <span key={dropKey} className="coin-disc">¢</span>
          <span className="coin-slit" />
        </div>
        <span className="arcade-val">0{credits} CR</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 198. THERMAL RECEIPT ==================== */
export const Cell198MatrixRain: React.FC = () => {
  const [items, setItems] = useState<number[]>([4, 9]);

  const onStep = useCallback(() => {
    setItems(prev => {
      const last = prev[prev.length - 1] ?? 6;
      const next = stepBoundedWalk(last, 2, 14, 3);
      return prev.length >= 3 ? [prev[1], next] : [...prev, next];
    });
  }, []);

  const loop = useAutonomousLoop({ id: 198, interval: [1650, 2650], onStep });
  const total = items.reduce((a, b) => a + b, 0);

  return (
    <SpecimenCell
      id={198}
      label="Paper Receipt"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="receipt-slip">
        <span className="receipt-line">+{items.join(' +')}</span>
        <strong className="receipt-tot">${total}.00</strong>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 199. LISSAJOUS CURVE ==================== */
const LISSAJOUS: Array<[number, number, string]> = [
  [2, 3, '2:3'],
  [3, 4, '3:4'],
  [3, 5, '3:5'],
  [4, 5, '4:5']
];

export const Cell199GalaxySpiral: React.FC = () => {
  const [idx, setIdx] = useState(0);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % LISSAJOUS.length);
  }, []);

  const loop = useAutonomousLoop({ id: 199, interval: [1850, 2900], onStep });
  const [fx, fy, label] = LISSAJOUS[idx];
  const pts: string[] = [];
  for (let i = 0; i <= 72; i++) {
    const t = (i / 72) * Math.PI * 2;
    const x = 40 + 26 * Math.sin(fx * t + 0.4);
    const y = 24 + 17 * Math.sin(fy * t);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return (
    <SpecimenCell
      id={199}
      label="Lissajous Ratio"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 80 48" width="76" height="44" aria-hidden="true">
          <polyline
            points={pts.join(' ')}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.9"
            strokeLinejoin="round"
          />
        </svg>
        <span className="roman-sub">{label}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 200. WAX SEAL BICENTENNIAL ==================== */
export const Cell200Bicentennial: React.FC = () => {
  const [rot, setRot] = useState(0);
  const [num, setNum] = useState(200);

  const onStep = useCallback(() => {
    setRot(prev => prev + 30);
    setNum(prev => (prev === 200 ? 199 : 200));
  }, []);

  const loop = useAutonomousLoop({ id: 200, interval: [2100, 3400], onStep });

  return (
    <SpecimenCell
      id={200}
      label="Seal № 200"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="seal-badge">
        <svg
          viewBox="0 0 64 64"
          width="58"
          height="58"
          className="seal-ring-svg"
          style={{
            transformOrigin: 'center',
            transform: `rotate(${rot}deg)`,
            transition: `transform ${0.65 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
          }}
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="28" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
        <span className="seal-num">{num}</span>
      </div>
    </SpecimenCell>
  );
};
