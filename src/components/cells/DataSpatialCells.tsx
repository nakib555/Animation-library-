import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop,
  useRafAnimation } from '../../hooks/useAutonomousLoop';
import { useSpecimen } from '../../context/SpecimenContext';
import {
  computePieArcPath,
  computePolygonPoints,
  easeOutCubic,
  pickOther,
  randInt,
  stepBoundedWalk,
  stepWeightedSeries
} from '../../utils/numberMotion';

/* ==================== 87. PIE SLICE ==================== */
export const Cell87PieSlice: React.FC = () => {
  const [pct, setPct] = useState(64);
  const valRef = useRef(64);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 14, 92);
    valRef.current = to;
    animate(620, speedRef.current, t => {
      setPct(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 87, interval: [2100, 3200], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={87}
      label="Pie Slice"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg className="no-svg-trans" viewBox="0 0 80 80" style={{ width: 58, height: 58 }} aria-hidden="true">
          <circle cx="40" cy="40" r="32" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 3" />
          <circle cx="40" cy="40" r="28" fill="var(--track)" />
          <path d={computePieArcPath(pct, 40, 40, 28)} fill="var(--accent)" />
          <circle cx="40" cy="40" r="5" fill="var(--cell-bg)" stroke="var(--line)" strokeWidth="1" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.2rem' }}>
          {Math.round(pct)}%
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 88. DONUT STACK ==================== */
const C_OUTER = 2 * Math.PI * 26;
const C_INNER = 2 * Math.PI * 18;

export const Cell88DonutStack: React.FC = () => {
  const [a, setA] = useState(72);
  const [b, setB] = useState(54);
  const aRef = useRef(72);
  const bRef = useRef(54);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const fa = aRef.current;
    const fb = bRef.current;
    const ta = stepBoundedWalk(fa, 20, 95);
    const tb = stepBoundedWalk(fb, 20, 95);
    aRef.current = ta;
    bRef.current = tb;
    animate(680, speedRef.current, t => {
      const k = easeOutCubic(t);
      setA(fa + (ta - fa) * k);
      setB(fb + (tb - fb) * k);
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 88, interval: [2200, 3400], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={88}
      label="Nested Rings"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ position: 'relative', width: 66, height: 66, display: 'grid', placeItems: 'center' }}>
        <svg className="no-svg-trans" viewBox="0 0 66 66" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', transform: 'rotate(-90deg)' }} aria-hidden="true">
          <circle cx="33" cy="33" r="26" fill="none" stroke="var(--track)" strokeWidth="4.5" />
          <circle cx="33" cy="33" r="26" fill="none" stroke="var(--accent)" strokeWidth="4.5" strokeLinecap="round" strokeDasharray={C_OUTER} strokeDashoffset={C_OUTER * (1 - a / 100)} />
          <circle cx="33" cy="33" r="18" fill="none" stroke="var(--track)" strokeWidth="4.5" />
          <circle cx="33" cy="33" r="18" fill="none" stroke="var(--green)" strokeWidth="4.5" strokeLinecap="round" strokeDasharray={C_INNER} strokeDashoffset={C_INNER * (1 - b / 100)} />
        </svg>
        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--ink)', fontVariantNumeric: 'tabular-nums' }}>
          {Math.round(a)}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 89. HEX CLUSTER ==================== */
const HEX_CENTERS = [
  [36, 32],
  [36, 14],
  [52, 23],
  [52, 41],
  [36, 50],
  [20, 41],
  [20, 23]
];

export const Cell89HexCluster: React.FC = () => {
  const [count, setCount] = useState(5);

  const onStep = useCallback(() => {
    setCount(prev => stepBoundedWalk(prev, 1, 7));
  }, []);

  const loop = useAutonomousLoop({ id: 89, interval: [1700, 2700], onStep });

  return (
    <SpecimenCell
      id={89}
      label="Hex Cluster"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg viewBox="0 0 72 64" style={{ width: 62, height: 56 }} aria-hidden="true">
          {HEX_CENTERS.map(([cx, cy], i) => (
            <polygon
              key={i}
              points={computePolygonPoints(6, cx, cy, 8)}
              fill={i < count ? 'var(--accent)' : 'var(--track)'}
              stroke="var(--cell-bg)"
              strokeWidth="1.2"
              style={{ transition: 'fill 0.22s ease' }}
            />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.35rem' }}>
          {count}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 90. POLYGON SIDES ==================== */
export const Cell90PolygonSides: React.FC = () => {
  const [sides, setSides] = useState(5);

  const onStep = useCallback(() => {
    setSides(prev => (prev >= 10 ? 3 : prev + 1));
  }, []);

  const loop = useAutonomousLoop({ id: 90, interval: [1500, 2400], onStep });

  return (
    <SpecimenCell
      id={90}
      label="Polygon Sides"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ position: 'relative', width: 72, height: 68, display: 'grid', placeItems: 'center' }}>
        <svg viewBox="0 0 100 88" style={{ width: 72, height: 64 }} aria-hidden="true">
          <polygon
            points={computePolygonPoints(sides, 50, 44, 34)}
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
        <span
          style={{
            position: 'absolute',
            fontSize: '1.05rem',
            fontWeight: 800,
            color: 'var(--ink)',
            fontVariantNumeric: 'tabular-nums'
          }}
        >
          {sides}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 91. ORBITAL PLANETS ==================== */
export const Cell91OrbitalPlanets: React.FC = () => {
  const [moons, setMoons] = useState(4);
  const [angle, setAngle] = useState(0);

  const onStep = useCallback(() => {
    setMoons(prev => stepBoundedWalk(prev, 2, 8));
    setAngle(a => a + 45);
  }, []);

  const loop = useAutonomousLoop({ id: 91, interval: [1700, 2700], onStep });

  return (
    <SpecimenCell
      id={91}
      label="Orbit Count"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg viewBox="0 0 72 72" style={{ width: 64, height: 64 }} aria-hidden="true">
        <circle cx="36" cy="36" r="24" fill="none" stroke="var(--track)" strokeWidth="1.5" strokeDasharray="3 3" />
        <g
          transform={`rotate(${angle} 36 36)`}
          style={{ transition: 'transform calc(0.6s * var(--speed)) cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          {Array.from({ length: moons }, (_, i) => {
            const rad = (i * 2 * Math.PI) / moons;
            const x = 36 + 24 * Math.cos(rad);
            const y = 36 + 24 * Math.sin(rad);
            return <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="3.4" fill="var(--accent)" />;
          })}
        </g>
        <text x="36" y="41" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--ink)">
          {moons}
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 92. BRICK STACK ==================== */
export const Cell92BrickStack: React.FC = () => {
  const [blocks, setBlocks] = useState(7);

  const onStep = useCallback(() => {
    setBlocks(prev => (prev >= 12 ? 2 : prev + 2));
  }, []);

  const loop = useAutonomousLoop({ id: 92, interval: [1500, 2300], onStep });

  return (
    <SpecimenCell
      id={92}
      label="Block Stack"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        <svg viewBox="0 0 56 54" style={{ width: 52, height: 50 }} aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => {
            const row = Math.floor(i / 3);
            const col = i % 3;
            const x = 4 + col * 16;
            const y = 40 - row * 12;
            const lit = i < blocks;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="13"
                height="9"
                rx="2"
                fill={lit ? (i === blocks - 1 ? 'var(--accent)' : 'var(--ink)') : 'var(--track)'}
                style={{ transition: 'fill 0.2s ease' }}
              />
            );
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.35rem' }}>
          {blocks}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 93. STAIRCASE ==================== */
export const Cell93Staircase: React.FC = () => {
  const [stepIdx, setStepIdx] = useState(4);

  const onStep = useCallback(() => {
    setStepIdx(prev => (prev % 6) + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 93, interval: [1100, 1750], onStep });

  return (
    <SpecimenCell
      id={93}
      label="Stair Step"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg viewBox="0 0 76 52" style={{ width: 72, height: 48 }} aria-hidden="true">
          {[1, 2, 3, 4, 5, 6].map((n, i) => {
            const h = n * 6.5;
            const x = 4 + i * 11.5;
            const active = n <= stepIdx;
            return (
              <rect
                key={n}
                x={x}
                y={48 - h}
                width="9.5"
                height={h}
                rx="1.5"
                fill={n === stepIdx ? 'var(--accent)' : active ? 'var(--ink)' : 'var(--track)'}
                style={{ transition: 'fill 0.2s ease' }}
              />
            );
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.25rem' }}>
          {stepIdx}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 94. EQUALIZER ==================== */
export const Cell94Equalizer: React.FC = () => {
  const [bands, setBands] = useState([28, 44, 18, 52, 34, 42]);

  const onStep = useCallback(() => {
    setBands(prev => stepWeightedSeries(prev, 10, 52, 9));
  }, []);

  const loop = useAutonomousLoop({ id: 94, interval: [1100, 1650], onStep });
  const peak = Math.max(...bands);

  return (
    <SpecimenCell
      id={94}
      label="Equalizer"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <svg viewBox="0 0 84 44" style={{ width: 82, height: 40 }} aria-hidden="true">
          {bands.map((b, i) => {
            const h = (b / 54) * 38;
            return (
              <rect
                key={i}
                x={6 + i * 12.5}
                y={42 - h}
                width="8"
                height={h}
                rx="2"
                fill={b === peak ? 'var(--accent)' : 'var(--ink)'}
                style={{ transition: 'y 0.25s ease, height 0.25s ease' }}
              />
            );
          })}
        </svg>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', fontWeight: 700, color: 'var(--muted)' }}>
          peak <strong style={{ color: 'var(--ink)' }}>{peak}</strong>
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 95. CONSTELLATION ==================== */
const STAR_NODES = [
  [12, 42],
  [26, 18],
  [42, 34],
  [58, 14],
  [72, 38],
  [88, 22]
];

export const Cell95Constellation: React.FC = () => {
  const [stars, setStars] = useState(4);

  const onStep = useCallback(() => {
    setStars(prev => (prev >= 6 ? 2 : prev + 1));
  }, []);

  const loop = useAutonomousLoop({ id: 95, interval: [1600, 2600], onStep });

  const polyPts = STAR_NODES.slice(0, stars).map(p => `${p[0]},${p[1]}`).join(' ');

  return (
    <SpecimenCell
      id={95}
      label="Constellation"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <svg viewBox="0 0 100 54" style={{ width: 96, height: 48 }} aria-hidden="true">
          <polyline fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="3 2" points={polyPts} />
          {STAR_NODES.map(([cx, cy], i) => (
            <circle
              key={i}
              cx={cx}
              cy={cy}
              r="3.8"
              fill={i < stars ? 'var(--accent)' : 'var(--dot-off)'}
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'center',
                transform: `scale(${i < stars ? 1 : 0.58})`,
                transition: `transform ${0.24 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1), fill 0.24s ease`
              }}
            />
          ))}
        </svg>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, color: 'var(--ink)' }}>
          {stars} nodes
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 96. SPIRAL HELIX ==================== */
export const Cell96SpiralHelix: React.FC = () => {
  const [turns, setTurns] = useState(72);
  const valRef = useRef(72);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 25, 100);
    valRef.current = to;
    animate(680, speedRef.current, t => {
      setTurns(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 96, interval: [2100, 3200], onStep });
  speedRef.current = loop.speedMul;

  const maxSteps = Math.max(8, Math.round((turns / 100) * 44));
  const spiralPts = Array.from({ length: maxSteps }, (_, i) => {
    const a = i * 0.42;
    const r = 3 + i * 0.52;
    return `${(30 + r * Math.cos(a)).toFixed(1)},${(30 + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

  return (
    <SpecimenCell
      id={96}
      label="Spiral Trace"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg className="no-svg-trans" viewBox="0 0 60 60" style={{ width: 54, height: 54 }} aria-hidden="true">
          <circle cx="30" cy="30" r="25" fill="none" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 3" />
          <line x1="6" y1="30" x2="54" y2="30" stroke="var(--line)" strokeWidth="0.7" />
          <line x1="30" y1="6" x2="30" y2="54" stroke="var(--line)" strokeWidth="0.7" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" points={spiralPts} />
          <circle cx="30" cy="30" r="2.2" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.2rem' }}>
          {Math.round(turns)}%
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 97. HEATMAP MATRIX ==================== */
export const Cell97HeatmapMatrix: React.FC = () => {
  const [grid, setGrid] = useState<number[]>([
    0.2, 0.7, 0.4, 0.9,
    0.5, 0.8, 0.3, 0.6,
    0.1, 0.4, 0.9, 0.5,
    0.6, 0.3, 0.7, 0.8
  ]);

  const onStep = useCallback(() => {
    setGrid(Array.from({ length: 16 }, () => Number((0.15 + Math.random() * 0.85).toFixed(2))));
  }, []);

  const loop = useAutonomousLoop({ id: 97, interval: [1800, 2900], onStep });
  const sum = Math.round(grid.reduce((acc, v) => acc + v * 10, 0));

  return (
    <SpecimenCell
      id={97}
      label="Heatmap"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        <div className="heatmap-grid" aria-hidden="true">
          {grid.map((alpha, i) => (
            <span
              key={i}
              className="heat-cell"
              style={{
                background: 'var(--accent)',
                opacity: alpha
              }}
            />
          ))}
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 700, color: 'var(--ink)' }}>
          {sum}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 98. HARMONIC WAVE ==================== */
export const Cell98HarmonicWave: React.FC = () => {
  const [mode, setMode] = useState(3);

  const onStep = useCallback(() => {
    setMode(prev => (prev % 5) + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 98, interval: [1700, 2800], onStep });

  const pts1 = Array.from({ length: 30 }, (_, i) => {
    const x = 4 + (i / 29) * 92;
    const y = 22 + Math.sin((i / 29) * Math.PI * mode) * 14;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');
  const pts2 = Array.from({ length: 30 }, (_, i) => {
    const x = 4 + (i / 29) * 92;
    const y = 22 - Math.sin((i / 29) * Math.PI * mode) * 14;
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <SpecimenCell
      id={98}
      label="Harmonic n"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
        <svg viewBox="0 0 100 44" style={{ width: 96, height: 40 }} aria-hidden="true">
          <line x1="4" y1="22" x2="96" y2="22" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <polyline fill="none" stroke="var(--ink)" strokeOpacity="0.4" strokeWidth="1.6" strokeLinecap="round" points={pts2} />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" points={pts1} />
          {Array.from({ length: mode + 1 }, (_, k) => (
            <circle key={k} cx={(4 + (k / mode) * 92).toFixed(1)} cy="22" r="2" fill="var(--ink)" />
          ))}
        </svg>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink)' }}>
          n = {mode}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 99. GRAVITY BOUNCE ==================== */
export const Cell99GravityBounce: React.FC = () => {
  const [val, setVal] = useState(99);
  const [y, setY] = useState(0);
  const [scaleX, setScaleX] = useState(1);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    setVal(prev => pickOther(prev, 10, 99));
    animate(720, speedRef.current, t => {
      // Drop + 2 damped bounces
      if (t < 0.45) {
        const p = t / 0.45;
        setY(-26 * (1 - p * p));
        setScaleX(1);
      } else if (t < 0.55) {
        setY(2);
        setScaleX(1.22);
      } else if (t < 0.8) {
        const p = (t - 0.55) / 0.25;
        const h = 4 * p * (1 - p);
        setY(-14 * h);
        setScaleX(1);
      } else {
        setY(0);
        setScaleX(1);
      }
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 99, interval: [1900, 3000], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={99}
      label="Gravity Bounce"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ position: 'relative', height: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end' }}>
        <div
          className="num-main"
          style={{
            transform: `translateY(${y.toFixed(1)}px) scaleX(${scaleX}) scaleY(${(2 - scaleX).toFixed(2)})`,
            marginBottom: 4
          }}
        >
          {val}
        </div>
        <div style={{ width: 34, height: 3, borderRadius: 2, background: 'var(--track)' }} />
      </div>
    </SpecimenCell>
  );
};

/* ==================== 100. FIREWORK 100 ==================== */
interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  color: string;
}

const MILESTONES = [100, 200, 500, 1000];

export const Cell100Firework: React.FC = () => {
  const { theme } = useSpecimen();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [idx, setIdx] = useState(0);
  const sparksRef = useRef<Spark[]>([]);
  const rafRef = useRef<number>(0);

  const launchBurst = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const style = getComputedStyle(document.documentElement);
    const accent = style.getPropertyValue('--accent').trim() || '#c93312';
    const accent2 = style.getPropertyValue('--accent-2').trim() || '#966206';
    const green = style.getPropertyValue('--green').trim() || '#147341';
    const palette = [accent, accent2, green];

    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const nextSparks: Spark[] = Array.from({ length: 28 }, (_, i) => {
      const angle = (i / 28) * Math.PI * 2 + Math.random() * 0.25;
      const spd = 1.4 + Math.random() * 2.4;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * spd,
        vy: Math.sin(angle) * spd,
        life: 1,
        color: palette[i % palette.length]
      };
    });
    sparksRef.current = nextSparks;

    cancelAnimationFrame(rafRef.current);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const frame = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      for (const s of sparksRef.current) {
        if (s.life <= 0.03) continue;
        alive = true;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.04;
        s.life *= 0.92;
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (alive) {
        rafRef.current = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };
    rafRef.current = requestAnimationFrame(frame);
  }, []);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % MILESTONES.length);
    launchBurst();
  }, [launchBurst]);

  const loop = useAutonomousLoop({ id: 100, interval: [2200, 3400], onStep });

  useEffect(() => {
    if (!loop.isEffectivelyPaused) {
      launchBurst();
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, [theme, launchBurst, loop.isEffectivelyPaused]);

  return (
    <SpecimenCell
      id={100}
      label="Milestone Burst"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ position: 'relative', width: '100%', height: 76, display: 'grid', placeItems: 'center' }}>
        <canvas
          ref={canvasRef}
          width={180}
          height={88}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none' }}
        />
        <div
          className="num-main"
          data-testid="cell-100-value"
          style={{ position: 'relative', color: 'var(--accent)', fontSize: 'clamp(1.65rem, 2.2vw, 2.25rem)' }}
        >
          {MILESTONES[idx]}
        </div>
      </div>
    </SpecimenCell>
  );
};
