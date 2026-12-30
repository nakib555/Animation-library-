import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 411. DNA BASE PAIRS ==================== */
export const Cell411DNABasePairs: React.FC = () => {
  const [bp, setBp] = useState(4);
  const onStep = useCallback(() => setBp(p => stepBoundedWalk(p, 2, 7)), []);
  const loop = useAutonomousLoop({ id: 411, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={411} label="DNA Base Pairs" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 72 34" width="68" height="32" aria-hidden="true">
          <path d="M 4 8 Q 20 26 36 8 T 68 8" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <path d="M 4 26 Q 20 8 36 26 T 68 26" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          {Array.from({ length: bp }, (_, i) => {
            const x = 10 + i * 9;
            return <line key={i} x1={x} y1="10" x2={x} y2="24" stroke="var(--accent-2)" strokeWidth="1.6" />;
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{bp} bp</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 412. CELL MITOSIS ==================== */
export const Cell412CellMitosis: React.FC = () => {
  const [gen, setGen] = useState(1); // 1, 2, 4, 8
  const onStep = useCallback(() => setGen(p => (p >= 8 ? 1 : p * 2)), []);
  const loop = useAutonomousLoop({ id: 412, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={412} label="Cell Mitosis" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          {Array.from({ length: gen }, (_, i) => {
            const cols = gen <= 2 ? gen : gen === 4 ? 2 : 4;
            const rows = Math.ceil(gen / cols);
            const c = i % cols;
            const r = Math.floor(i / cols);
            const cx = 24 + (c - (cols - 1) / 2) * (gen === 8 ? 10 : 14);
            const cy = 24 + (r - (rows - 1) / 2) * 14;
            return (
              <circle
                key={i}
                cx={cx}
                cy={cy}
                r={gen === 1 ? 14 : gen === 2 ? 9 : gen === 4 ? 6.5 : 4.2}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2"
              />
            );
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{gen}n</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 413. STOMATA PORE % ==================== */
export const Cell413StomataPore: React.FC = () => {
  const [openPct, setOpenPct] = useState(65);
  const onStep = useCallback(() => setOpenPct(prev => stepBoundedWalk(prev, 15, 95)), []);
  const loop = useAutonomousLoop({ id: 413, interval: [1700, 2700], onStep });
  const gap = Math.round((openPct / 100) * 14);

  return (
    <SpecimenCell id={413} label="Stomata Pore %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <path d={`M 8 24 Q 24 ${24 - 16} 40 24 Q 24 ${24 - gap} 8 24 Z`} fill="var(--green)" />
          <path d={`M 8 24 Q 24 ${24 + 16} 40 24 Q 24 ${24 + gap} 8 24 Z`} fill="var(--green)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{openPct}%</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 414. HONEYCOMB CELLS ==================== */
export const Cell414HoneycombCells: React.FC = () => {
  const [filled, setFilled] = useState(4);
  const onStep = useCallback(() => setFilled(p => (p >= 7 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 414, interval: [1450, 2300], onStep });
  const coords: [number, number][] = [
    [24, 24],
    [24, 10],
    [36, 17],
    [36, 31],
    [24, 38],
    [12, 31],
    [12, 17]
  ];

  return (
    <SpecimenCell id={414} label="Honeycomb Cells" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          {coords.map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="5.5" fill={i < filled ? '#f59e0b' : 'var(--track)'} stroke="var(--cell-bg)" strokeWidth="1" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{filled}/7</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 415. V-FLOCK CHEVRONS ==================== */
export const Cell415VFlockChevrons: React.FC = () => {
  const [birds, setBirds] = useState(7);
  const onStep = useCallback(() => setBirds(p => stepBoundedWalk(p, 3, 11)), []);
  const loop = useAutonomousLoop({ id: 415, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={415} label="V-Flock Chevrons" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 8 }}>
        <svg viewBox="0 0 64 42" width="60" height="38" aria-hidden="true">
          {Array.from({ length: birds }, (_, i) => {
            const rank = Math.ceil(i / 2);
            const side = i === 0 ? 0 : i % 2 === 1 ? -1 : 1;
            const x = 54 - rank * 8;
            const y = 21 + side * rank * 4;
            return <polyline key={i} points={`${x - 3},${y - 2} ${x + 2},${y} ${x - 3},${y + 2}`} fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />;
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{birds}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 416. SALMON WEIR ==================== */
export const Cell416SalmonWeir: React.FC = () => {
  const [count, setCount] = useState(318);
  const onStep = useCallback(() => setCount(p => p + randInt(1, 5)), []);
  const loop = useAutonomousLoop({ id: 416, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={416} label="Salmon Weir" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 26" width="88" height="24" aria-hidden="true">
          <line x1="6" y1="13" x2="86" y2="13" stroke="#0ea5e9" strokeWidth="1.8" strokeDasharray="4 3" />
          <line x1="46" y1="3" x2="46" y2="23" stroke="var(--ink)" strokeWidth="2.5" />
          <ellipse cx={30 + (count % 34)} cy="13" rx="6" ry="3" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{count}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 417. CORAL COVER % ==================== */
export const Cell417CoralCover: React.FC = () => {
  const [pct, setPct] = useState(64);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 25, 92)), []);
  const loop = useAutonomousLoop({ id: 417, interval: [1800, 2850], onStep });

  return (
    <SpecimenCell id={417} label="Coral Cover %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => {
            const x = 4 + (i % 4) * 9.5;
            const y = 4 + Math.floor(i / 4) * 9.5;
            const live = ((i * 7) % 16) < Math.round((pct / 100) * 16);
            return <rect key={i} x={x} y={y} width="7.5" height="7.5" rx="1.5" fill={live ? 'var(--accent)' : 'var(--track)'} />;
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{pct}%</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 418. GLACIER FRONT ==================== */
export const Cell418GlacierFront: React.FC = () => {
  const [retreat, setRetreat] = useState(14);
  const onStep = useCallback(() => setRetreat(p => (p >= 48 ? 6 : p + 8)), []);
  const loop = useAutonomousLoop({ id: 418, interval: [1750, 2750], onStep });
  const frontX = 82 - retreat;

  return (
    <SpecimenCell id={418} label="Glacier Front" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <rect x="6" y="8" width="80" height="18" rx="2" fill="#0ea5e9" opacity="0.2" />
          <polygon points={`6,8 ${frontX},8 ${frontX - 6},26 6,26`} fill="#bae6fd" stroke="var(--ink)" strokeWidth="1.2" style={{ transition: 'all 0.55s ease' }} />
        </svg>
        <span className="roman-sub">−{retreat}m ice</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 419. TAPROOT DEPTH ==================== */
export const Cell419TaprootDepth: React.FC = () => {
  const [cm, setCm] = useState(42);
  const onStep = useCallback(() => setCm(p => (p >= 85 ? 18 : p + 14)), []);
  const loop = useAutonomousLoop({ id: 419, interval: [1650, 2600], onStep });
  const depthY = 12 + Math.round((cm / 85) * 28);

  return (
    <SpecimenCell id={419} label="Taproot Depth" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <line x1="6" y1="12" x2="38" y2="12" stroke="var(--muted)" strokeWidth="1.4" />
          <path d="M 22 12 Q 16 4 12 8 Q 18 12 22 12 Q 26 4 32 8 Q 28 12 22 12" fill="var(--green)" />
          <path d={`M 22 12 Q 20 ${Math.round((12 + depthY) / 2)} 22 ${depthY}`} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" style={{ transition: 'all 0.5s ease' }} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{cm}cm</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 420. FIREFLY SYNC ==================== */
export const Cell420FireflySync: React.FC = () => {
  const [phase, setPhase] = useState(4);
  const onStep = useCallback(() => setPhase(p => (p + 1) % 6), []);
  const loop = useAutonomousLoop({ id: 420, interval: [1100, 1750], onStep });
  const synced = phase === 0;
  const coords: [number, number][] = [
    [16, 12], [38, 10], [58, 16], [26, 26], [48, 28], [74, 22]
  ];

  return (
    <SpecimenCell id={420} label="Firefly Sync" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 90 36" width="86" height="34" aria-hidden="true">
          {coords.map(([cx, cy], i) => {
            const lit = synced || i === phase;
            return <circle key={i} cx={cx} cy={cy} r={lit ? 4.2 : 2.2} fill={lit ? '#eab308' : 'var(--track)'} />;
          })}
        </svg>
        <span className="roman-sub">{synced ? '6/6 sync!' : `1/6 phase`}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 421. BAT CHIRP KHZ ==================== */
export const Cell421BatChirp: React.FC = () => {
  const [khz, setKhz] = useState(48);
  const onStep = useCallback(() => setKhz(prev => stepBoundedWalk(prev, 28, 86)), []);
  const loop = useAutonomousLoop({ id: 421, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={421} label="Bat Chirp kHz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 28" width="88" height="26" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => {
            const f = 1 + (i / 17) * (khz / 28);
            const h = Math.round(4 + Math.abs(Math.sin(i * f * 0.45)) * 18);
            return <line key={i} x1={6 + i * 4.7} y1={14 - h / 2} x2={6 + i * 4.7} y2={14 + h / 2} stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />;
          })}
        </svg>
        <span className="roman-sub">{khz} kHz FM</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 422. WHALE DIVE M ==================== */
export const Cell422WhaleDive: React.FC = () => {
  const [depth, setDepth] = useState(480);
  const onStep = useCallback(() => setDepth(prev => stepBoundedWalk(prev, 120, 1200)), []);
  const loop = useAutonomousLoop({ id: 422, interval: [1850, 2900], onStep });
  const y = 8 + Math.round((depth / 1200) * 28);

  return (
    <SpecimenCell id={422} label="Whale Dive m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <rect x="4" y="6" width="36" height="32" rx="3" fill="#0ea5e9" opacity="0.2" />
          <ellipse
            cx="22"
            cy="8"
            rx="10"
            ry="4"
            fill="var(--ink)"
            style={{
              transform: `translateY(${Math.round((depth / 1200) * 28)}px)`,
              transition: `transform ${0.55 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{depth}m</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 423. SEED SPROUT DAY ==================== */
export const Cell423SeedSproutDay: React.FC = () => {
  const [day, setDay] = useState(4);
  const onStep = useCallback(() => setDay(p => (p >= 8 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 423, interval: [1450, 2300], onStep });
  const h = Math.round((day / 8) * 24);

  return (
    <SpecimenCell id={423} label="Seed Sprout Day" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <line x1="6" y1="36" x2="38" y2="36" stroke="var(--ink)" strokeWidth="2" />
          <line
            x1="22"
            y1="36"
            x2="22"
            y2="12"
            stroke="var(--green)"
            strokeWidth="2.4"
            style={{
              transformOrigin: '22px 36px',
              transform: `scaleY(${(day / 8).toFixed(3)})`,
              transition: `transform ${0.45 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          />
          {day >= 4 && <ellipse cx="17" cy={36 - h + 2} rx="4" ry="2" fill="var(--green)" />}
          {day >= 6 && <ellipse cx="27" cy={36 - h + 2} rx="4" ry="2" fill="var(--green)" />}
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>D{day}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 424. MYCELIUM NODES ==================== */
export const Cell424MyceliumNodes: React.FC = () => {
  const [nodes, setNodes] = useState(5);
  const onStep = useCallback(() => setNodes(p => stepBoundedWalk(p, 3, 8)), []);
  const loop = useAutonomousLoop({ id: 424, interval: [1750, 2750], onStep });
  const pts: [number, number][] = [
    [24, 24], [10, 12], [38, 12], [10, 36], [38, 36], [24, 8], [8, 24], [40, 24]
  ];

  return (
    <SpecimenCell id={424} label="Mycelium Nodes" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          {pts.slice(1, nodes).map(([x, y], i) => (
            <g key={i}>
              <line x1="24" y1="24" x2={x} y2={y} stroke="var(--accent-2)" strokeWidth="1.4" strokeDasharray="2 1" />
              <circle cx={x} cy={y} r="3" fill="var(--ink)" />
            </g>
          ))}
          <circle cx="24" cy="24" r="4" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{nodes}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 425. WINGBEAT HZ ==================== */
export const Cell425WingbeatHz: React.FC = () => {
  const [hz, setHz] = useState(52);
  const [up, setUp] = useState(true);
  const onStep = useCallback(() => {
    setHz(prev => stepBoundedWalk(prev, 18, 78));
    setUp(u => !u);
  }, []);
  const loop = useAutonomousLoop({ id: 425, interval: [950, 1550], onStep });

  return (
    <SpecimenCell id={425} label="Wingbeat Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 54 40" width="50" height="36" aria-hidden="true">
          <path d={`M 27 22 Q 15 ${up ? 6 : 34} 6 ${up ? 12 : 30}`} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" style={{ transition: 'all 0.25s ease' }} />
          <path d={`M 27 22 Q 39 ${up ? 6 : 34} 48 ${up ? 12 : 30}`} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" style={{ transition: 'all 0.25s ease' }} />
          <circle cx="27" cy="22" r="3" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{hz}Hz</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 426. RIVER DISCHARGE ==================== */
export const Cell426RiverDischarge: React.FC = () => {
  const [flow, setFlow] = useState(240);
  const onStep = useCallback(() => setFlow(prev => stepBoundedWalk(prev, 80, 520)), []);
  const loop = useAutonomousLoop({ id: 426, interval: [1750, 2750], onStep });
  const w = Math.max(4, Math.round((flow / 520) * 18));

  return (
    <SpecimenCell id={426} label="River Discharge" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="30" aria-hidden="true">
          <path d="M 6 17 Q 30 6 50 17 T 88 17" fill="none" stroke="#0ea5e9" strokeWidth={w} strokeLinecap="round" opacity="0.7" style={{ transition: 'stroke-width 0.5s ease' }} />
        </svg>
        <span className="roman-sub">{flow} m³/s</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 427. CHAMELEON HUE ==================== */
export const Cell427ChameleonHue: React.FC = () => {
  const [hue, setHue] = useState(140);
  const onStep = useCallback(() => setHue(prev => stepBoundedWalk(prev, 10, 340)), []);
  const loop = useAutonomousLoop({ id: 427, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={427} label="Chameleon Hue" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <span
          style={{
            width: 32,
            height: 32,
            borderRadius: '50% 50% 50% 10%',
            background: `hsl(${hue}, 78%, 50%)`,
            border: '2px solid var(--ink)',
            transition: 'background 0.55s ease'
          }}
          aria-hidden="true"
        />
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{hue}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 428. SALINITY PPT ==================== */
export const Cell428SalinityPpt: React.FC = () => {
  const [ppt, setPpt] = useState(35);
  const onStep = useCallback(() => setPpt(prev => stepBoundedWalk(prev, 5, 42)), []);
  const loop = useAutonomousLoop({ id: 428, interval: [1750, 2750], onStep });
  const crystals = Math.max(2, Math.round((ppt / 42) * 14));

  return (
    <SpecimenCell id={428} label="Salinity ppt" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <rect x="6" y="8" width="32" height="28" rx="4" fill="#38bdf8" opacity="0.25" stroke="var(--ink)" strokeWidth="1.4" />
          {Array.from({ length: crystals }, (_, i) => (
            <rect key={i} x={10 + ((i * 7) % 22)} y={12 + ((i * 5) % 18)} width="3" height="3" fill="var(--ink)" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{ppt}‰</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 429. MOUND CHIMNEY ==================== */
export const Cell429MoundChimney: React.FC = () => {
  const [temp, setTemp] = useState(31);
  const onStep = useCallback(() => setTemp(prev => stepBoundedWalk(prev, 24, 38)), []);
  const loop = useAutonomousLoop({ id: 429, interval: [1800, 2850], onStep });

  return (
    <SpecimenCell id={429} label="Mound Chimney" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 44" width="44" height="40" aria-hidden="true">
          <polygon points="8,40 20,10 28,10 40,40" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="24" y1="36" x2="24" y2="4" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="3 2" />
          <polyline points="20,9 24,4 28,9" fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{temp}°C</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 430. CANOPY LAI ==================== */
export const Cell430CanopyLAI: React.FC = () => {
  const [lai, setLai] = useState(4.2);
  const onStep = useCallback(() => setLai(prev => Number((stepBoundedWalk(Math.round(prev * 10), 15, 65) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 430, interval: [1750, 2700], onStep });
  const leaves = Math.max(2, Math.round(lai * 2));

  return (
    <SpecimenCell id={430} label="Canopy LAI" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 44" width="44" height="40" aria-hidden="true">
          <line x1="24" y1="16" x2="24" y2="42" stroke="var(--ink)" strokeWidth="2.5" />
          {Array.from({ length: leaves }, (_, i) => (
            <circle key={i} cx={12 + ((i * 9) % 24)} cy={8 + ((i * 5) % 14)} r="6" fill="var(--green)" opacity="0.72" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>LAI {lai.toFixed(1)}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 431. PETAL VISITS ==================== */
export const Cell431PetalVisits: React.FC = () => {
  const [petals, setPetals] = useState(5);
  const onStep = useCallback(() => setPetals(p => (p >= 8 ? 3 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 431, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={431} label="Petal Visits" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => {
            const ang = (i * 45 * Math.PI) / 180;
            const cx = 24 + Math.cos(ang) * 12;
            const cy = 24 + Math.sin(ang) * 12;
            return <circle key={i} cx={cx} cy={cy} r="5.5" fill={i < petals ? 'var(--accent)' : 'var(--track)'} />;
          })}
          <circle cx="24" cy="24" r="5" fill="#eab308" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{petals}/8</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 432. KELP FRONDS M ==================== */
export const Cell432KelpFronds: React.FC = () => {
  const [len, setLen] = useState(18);
  const onStep = useCallback(() => setLen(prev => stepBoundedWalk(prev, 8, 36)), []);
  const loop = useAutonomousLoop({ id: 432, interval: [1750, 2750], onStep });
  const topY = 40 - Math.round((len / 36) * 32);

  return (
    <SpecimenCell id={432} label="Kelp Fronds m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <path d={`M 14 40 Q 20 26 14 ${topY + 4}`} fill="none" stroke="var(--green)" strokeWidth="2.8" strokeLinecap="round" style={{ transition: 'all 0.55s ease' }} />
          <path d={`M 26 40 Q 20 24 26 ${topY}`} fill="none" stroke="var(--green)" strokeWidth="3.2" strokeLinecap="round" style={{ transition: 'all 0.55s ease' }} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{len}m</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 433. TROPHIC PYRAMID ==================== */
export const Cell433TrophicPyramid: React.FC = () => {
  const [tier, setTier] = useState(2);
  const onStep = useCallback(() => setTier(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 433, interval: [1550, 2400], onStep });
  const val = Math.pow(10, 4 - tier);

  return (
    <SpecimenCell id={433} label="Trophic Pyramid" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 54 44" width="50" height="40" aria-hidden="true">
          {[1, 2, 3, 4].map(t => {
            const w = t * 11;
            const x = 27 - w / 2;
            const y = (t - 1) * 9 + 4;
            return <rect key={t} x={x} y={y} width={w} height="7" rx="1" fill={t === tier ? 'var(--accent)' : 'var(--track)'} />;
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{val}k</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 434. GECKO SETA KPA ==================== */
export const Cell434GeckoSeta: React.FC = () => {
  const [kpa, setKpa] = useState(85);
  const onStep = useCallback(() => setKpa(prev => stepBoundedWalk(prev, 40, 120)), []);
  const loop = useAutonomousLoop({ id: 434, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={434} label="Gecko Seta kPa" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 42" width="44" height="38" aria-hidden="true">
          <line x1="6" y1="8" x2="42" y2="8" stroke="var(--ink)" strokeWidth="2.4" />
          {Array.from({ length: 6 }, (_, i) => {
            const x = 10 + i * 5.6;
            return <line key={i} x1={x} y1="9" x2={x} y2={18 + Math.round((kpa / 120) * 14)} stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />;
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{kpa} kPa</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 435. PLANKTON BLOOM ==================== */
export const Cell435PlanktonBloom: React.FC = () => {
  const [density, setDensity] = useState(14);
  const onStep = useCallback(() => setDensity(prev => stepBoundedWalk(prev, 4, 24)), []);
  const loop = useAutonomousLoop({ id: 435, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={435} label="Plankton Bloom" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 46" width="42" height="42" aria-hidden="true">
          <circle cx="23" cy="23" r="19" fill="#14b8a6" opacity="0.14" stroke="var(--ink)" strokeWidth="1.2" />
          {Array.from({ length: density }, (_, i) => {
            const a = i * 2.4;
            const r = Math.sqrt(i + 0.5) * 3.4;
            return <circle key={i} cx={23 + Math.cos(a) * r} cy={23 + Math.sin(a) * r} r="1.7" fill="var(--green)" />;
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{density}k/mL</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 436. SAVANNA RAIN MM ==================== */
export const Cell436SavannaRain: React.FC = () => {
  const [mm, setMm] = useState(128);
  const onStep = useCallback(() => setMm(prev => stepBoundedWalk(prev, 12, 260)), []);
  const loop = useAutonomousLoop({ id: 436, interval: [1800, 2850], onStep });
  const wet = mm > 90;

  return (
    <SpecimenCell id={436} label="Savanna Rain mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 24 }} aria-hidden="true">
          {[14, 22, 18, 26, 16, 20].map((m, i) => (
            <span
              key={i}
              style={{
                width: 8,
                height: Math.max(4, Math.round((mm / 260) * m)),
                background: wet ? 'var(--green)' : '#d97706',
                borderRadius: 2,
                transition: 'all 0.45s ease'
              }}
            />
          ))}
        </div>
        <span className="roman-sub">{mm} mm/mo</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 437. FLYWAY ARC KM ==================== */
export const Cell437FlywayArc: React.FC = () => {
  const [km, setKm] = useState(3200);
  const onStep = useCallback(() => setKm(p => (p >= 6400 ? 1200 : p + 1200)), []);
  const loop = useAutonomousLoop({ id: 437, interval: [1650, 2600], onStep });
  const frac = (km - 1200) / 5200;
  const bx = 12 + frac * 68;
  const by = 28 - Math.sin(frac * Math.PI) * 18;

  return (
    <SpecimenCell id={437} label="Flyway Arc km" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <path d="M 12 28 Q 46 -6 80 28" fill="none" stroke="var(--track)" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx={bx} cy={by} r="3.6" fill="var(--accent)" style={{ transition: 'all 0.55s ease' }} />
        </svg>
        <span className="roman-sub">{km} km</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 438. BIOMASS CO2 KG ==================== */
export const Cell438BiomassCO2: React.FC = () => {
  const [kg, setKg] = useState(48);
  const onStep = useCallback(() => setKg(p => (p >= 120 ? 24 : p + 16)), []);
  const loop = useAutonomousLoop({ id: 438, interval: [1750, 2750], onStep });
  const r = 7 + Math.round((kg / 120) * 12);

  return (
    <SpecimenCell id={438} label="Biomass CO2 kg" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <circle
            cx="22"
            cy="22"
            r="19"
            fill="var(--green)"
            opacity="0.75"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transform: `scale(${(r / 19).toFixed(3)})`,
              transition: `transform ${0.45 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{kg}kg</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 439. BARNACLE VALVE ==================== */
export const Cell439BarnacleValve: React.FC = () => {
  const [open, setOpen] = useState(true);
  const [liters, setLiters] = useState(14);
  const onStep = useCallback(() => {
    setOpen(p => {
      if (!p) setLiters(l => (l >= 99 ? 4 : l + 3));
      return !p;
    });
  }, []);
  const loop = useAutonomousLoop({ id: 439, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={439} label="Barnacle Valve" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 42" width="42" height="38" aria-hidden="true">
          <polygon points="10,36 16,18 30,18 36,36" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          {open && (
            <g stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round">
              <path d="M 23 18 Q 14 8 11 4" fill="none" />
              <path d="M 23 18 Q 23 8 23 3" fill="none" />
              <path d="M 23 18 Q 32 8 35 4" fill="none" />
            </g>
          )}
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{liters}L</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 440. LAKE O2 MG/L ==================== */
export const Cell440LakeO2: React.FC = () => {
  const [mg, setMg] = useState(8.6);
  const onStep = useCallback(() => setMg(prev => Number((stepBoundedWalk(Math.round(prev * 10), 40, 110) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 440, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={440} label="Lake O2 mg/L" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.25rem', color: mg >= 7 ? 'var(--green)' : 'var(--accent)' }}>
          {mg.toFixed(1)}
        </span>
        <span className="roman-sub">mg/L DO</span>
      </div>
    </SpecimenCell>
  );
};
