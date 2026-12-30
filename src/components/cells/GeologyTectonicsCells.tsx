import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 501. Fault Slip cm */
export const Cell501FaultSlip: React.FC = () => {
  const [slip, setSlip] = useState(4);
  const onStep = useCallback(() => setSlip(p => stepBoundedWalk(p, 1, 14)), []);
  const loop = useAutonomousLoop({ id: 501, interval: [1550, 2450], onStep });
  const dx = slip * 0.8;

  return (
    <SpecimenCell id={501} label="Fault Slip cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 54 44" width="50" height="40" aria-hidden="true">
          <polygon points="4,14 28,14 22,36 4,36" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <polygon points={`${30 + dx * 0.4},${12 - dx * 0.5} ${50 + dx * 0.4},${12 - dx * 0.5} ${50 + dx * 0.4},${34 - dx * 0.5} ${24 + dx * 0.4},${34 - dx * 0.5}`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>+{slip}cm</span>
      </div>
    </SpecimenCell>
  );
};

/* 502. Richter Mag M */
export const Cell502RichterMag: React.FC = () => {
  const [mag, setMag] = useState(4.2);
  const onStep = useCallback(() => setMag(prev => Number((stepBoundedWalk(Math.round(prev * 10), 24, 78) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 502, interval: [1600, 2500], onStep });
  const amp = Math.round(((mag - 2) / 6) * 14 + 3);

  return (
    <SpecimenCell id={502} label="Richter Mag M" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.7"
            points={`4,16 18,16 26,${16 - amp} 34,${16 + amp} 42,${16 - amp * 0.8} 50,${16 + amp * 0.6} 58,${16 - amp * 0.4} 68,16 88,16`}
          />
        </svg>
        <span className="gauge-val">M {mag.toFixed(1)}</span>
      </div>
    </SpecimenCell>
  );
};

/* 503. Mohs Hardness */
export const Cell503MohsHardness: React.FC = () => {
  const [mohs, setMohs] = useState(7);
  const onStep = useCallback(() => setMohs(p => (p >= 10 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 503, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={503} label="Mohs Hardness" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 2 }}>
          {Array.from({ length: 10 }, (_, i) => (
            <span key={i} style={{ width: 6, height: 10 + i * 1.4, borderRadius: 1.5, background: i < mohs ? 'var(--accent)' : 'var(--track)', alignSelf: 'flex-end' }} />
          ))}
        </div>
        <span className="roman-sub">Mohs {mohs}/10</span>
      </div>
    </SpecimenCell>
  );
};

/* 504. Core Stratum m */
export const Cell504CoreStratum: React.FC = () => {
  const [depth, setDepth] = useState(42);
  const onStep = useCallback(() => setDepth(p => stepBoundedWalk(p, 12, 95)), []);
  const loop = useAutonomousLoop({ id: 504, interval: [1700, 2600], onStep });
  const bands = [10, 18, 28, 38];

  return (
    <SpecimenCell id={504} label="Core Stratum m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 28 46" width="24" height="42" aria-hidden="true">
          <rect x="6" y="3" width="16" height="40" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {bands.map((y, i) => (
            <rect key={i} x="7" y={y - 4} width="14" height="6" fill={i % 2 === 0 ? 'var(--accent-2)' : 'var(--muted)'} opacity="0.65" />
          ))}
          <line x1="3" y1={6 + (depth / 100) * 34} x2="25" y2={6 + (depth / 100) * 34} stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>-{depth}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 505. Magma Sill kPa */
export const Cell505MagmaSill: React.FC = () => {
  const [kpa, setKpa] = useState(320);
  const onStep = useCallback(() => setKpa(prev => stepBoundedWalk(prev, 140, 680)), []);
  const loop = useAutonomousLoop({ id: 505, interval: [1650, 2550], onStep });
  const bulge = Math.round(((kpa - 140) / 540) * 14);

  return (
    <SpecimenCell id={505} label="Magma Sill kPa" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 38" width="84" height="36" aria-hidden="true">
          <path d={`M 4 30 Q 44 ${26 - bulge} 84 30 L 84 36 L 4 36 Z`} fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.3" />
          <ellipse cx="44" cy="31" rx={12 + bulge * 0.9} ry={4 + bulge * 0.3} fill="var(--accent)" />
        </svg>
        <span className="roman-sub">{kpa} kPa</span>
      </div>
    </SpecimenCell>
  );
};

/* 506. Geyser Plume m */
export const Cell506GeyserPlume: React.FC = () => {
  const [plume, setPlume] = useState(28);
  const onStep = useCallback(() => setPlume(prev => stepBoundedWalk(prev, 6, 54)), []);
  const loop = useAutonomousLoop({ id: 506, interval: [1400, 2300], onStep });
  const h = Math.round((plume / 54) * 30);

  return (
    <SpecimenCell id={506} label="Geyser Plume m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 40 44" width="36" height="40" aria-hidden="true">
          <path d="M 10 38 L 30 38 L 24 32 L 16 32 Z" fill="var(--muted)" />
          <path d={`M 18 32 Q 14 ${32 - h} 20 ${30 - h} Q 26 ${32 - h} 22 32 Z`} fill="var(--accent)" opacity="0.85" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{plume}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 507. Stalactite mm */
export const Cell507Stalactite: React.FC = () => {
  const [mm, setMm] = useState(14);
  const onStep = useCallback(() => setMm(p => (p >= 34 ? 6 : p + 3)), []);
  const loop = useAutonomousLoop({ id: 507, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={507} label="Stalactite mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 40 44" width="36" height="40" aria-hidden="true">
          <line x1="4" y1="6" x2="36" y2="6" stroke="var(--ink)" strokeWidth="2" />
          <polygon points={`14,6 26,6 20,${10 + mm * 0.85}`} fill="var(--accent-2)" />
          <circle cx="20" cy={13 + mm * 0.85} r="2" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{mm} mm</span>
      </div>
    </SpecimenCell>
  );
};

/* 508. Subduction ° */
export const Cell508Subduction: React.FC = () => {
  const [deg, setDeg] = useState(35);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, 18, 65)), []);
  const loop = useAutonomousLoop({ id: 508, interval: [1700, 2650], onStep });
  const rad = (deg * Math.PI) / 180;
  const x2 = 24 + Math.cos(rad) * 26;
  const y2 = 14 + Math.sin(rad) * 26;

  return (
    <SpecimenCell id={508} label="Subduction °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 8 }}>
        <svg viewBox="0 0 54 44" width="50" height="40" aria-hidden="true">
          <rect x="26" y="10" width="24" height="8" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <line x1="4" y1="14" x2="24" y2="14" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
          <line x1="24" y1="14" x2={x2} y2={y2} stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{deg}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 509. Radon Soil pCi */
export const Cell509RadonSoil: React.FC = () => {
  const [pci, setPci] = useState(3.2);
  const onStep = useCallback(() => setPci(prev => Number((stepBoundedWalk(Math.round(prev * 10), 8, 84) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 509, interval: [1500, 2400], onStep });

  return (
    <SpecimenCell id={509} label="Radon Soil pCi" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
          {[1, 2, 3, 4].map(i => (
            <span key={i} style={{ width: 9, height: 9, borderRadius: '50%', background: pci > i * 1.8 ? 'var(--accent)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="num-main" style={{ fontSize: '1.12rem' }}>{pci} pCi</span>
      </div>
    </SpecimenCell>
  );
};

/* 510. Dune Crest m */
export const Cell510DuneCrest: React.FC = () => {
  const [shift, setShift] = useState(18);
  const onStep = useCallback(() => setShift(p => (p >= 68 ? 18 : p + 12)), []);
  const loop = useAutonomousLoop({ id: 510, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={510} label="Dune Crest m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <path d={`M 4 30 Q ${shift} 8 ${shift + 12} 14 L ${shift + 22} 30 Z`} fill="var(--accent-2)" opacity="0.85" />
          <line x1="4" y1="30" x2="88" y2="30" stroke="var(--ink)" strokeWidth="1.2" />
        </svg>
        <span className="roman-sub">+{shift}m/yr</span>
      </div>
    </SpecimenCell>
  );
};

/* 511. Karst Sinkhole */
export const Cell511KarstSinkhole: React.FC = () => {
  const [span, setSpan] = useState(12);
  const onStep = useCallback(() => setSpan(prev => stepBoundedWalk(prev, 6, 28)), []);
  const loop = useAutonomousLoop({ id: 511, interval: [1650, 2600], onStep });
  const hw = Math.round(span * 0.7);

  return (
    <SpecimenCell id={511} label="Karst Sinkhole" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 34" width="84" height="32" aria-hidden="true">
          <path d={`M 4 10 L ${44 - hw} 10 L ${44 - hw * 0.4} 28 L ${44 + hw * 0.4} 28 L ${44 + hw} 10 L 84 10`} fill="none" stroke="var(--ink)" strokeWidth="2" />
          <circle cx="44" cy="22" r="3" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{span}m span</span>
      </div>
    </SpecimenCell>
  );
};

/* 512. Varve Layer yr */
export const Cell512VarveLayer: React.FC = () => {
  const [yr, setYr] = useState(18);
  const onStep = useCallback(() => setYr(p => (p >= 45 ? 10 : p + 5)), []);
  const loop = useAutonomousLoop({ id: 512, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={512} label="Varve Layer yr" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 32 }}>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} style={{ height: 4, borderRadius: 1, background: i % 2 === 0 ? 'var(--ink)' : 'var(--accent-2)', opacity: i < Math.ceil(yr / 8) ? 1 : 0.25 }} />
          ))}
        </div>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{yr}yr</span>
      </div>
    </SpecimenCell>
  );
};

/* 513. Cleavage Plane */
export const Cell513CleavagePlane: React.FC = () => {
  const [ang, setAng] = useState(60);
  const onStep = useCallback(() => setAng(p => (p === 60 ? 75 : p === 75 ? 90 : 60)), []);
  const loop = useAutonomousLoop({ id: 513, interval: [1700, 2600], onStep });
  const skew = Math.round(90 - ang);

  return (
    <SpecimenCell id={513} label="Cleavage Plane" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 12 }}>
        <div style={{ width: 28, height: 28, border: '2px solid var(--accent)', transform: `skewX(${skew}deg)`, transition: 'transform 0.4s ease' }} />
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{ang}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 514. Basalt Hexes */
export const Cell514BasaltHexes: React.FC = () => {
  const [sides, setSides] = useState(6);
  const onStep = useCallback(() => setSides(prev => stepBoundedWalk(prev, 4, 7)), []);
  const loop = useAutonomousLoop({ id: 514, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={514} label="Basalt Hexes" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          {Array.from({ length: sides }, (_, i) => {
            const a1 = (i * 2 * Math.PI) / sides;
            const a2 = ((i + 1) * 2 * Math.PI) / sides;
            return (
              <line key={i} x1={22 + 16 * Math.cos(a1)} y1={22 + 16 * Math.sin(a1)} x2={22 + 16 * Math.cos(a2)} y2={22 + 16 * Math.sin(a2)} stroke="var(--ink)" strokeWidth="2.2" />
            );
          })}
          <circle cx="22" cy="22" r="4" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{sides}-gon</span>
      </div>
    </SpecimenCell>
  );
};

/* 515. Aquifer Head m */
export const Cell515AquiferHead: React.FC = () => {
  const [head, setHead] = useState(38);
  const onStep = useCallback(() => setHead(prev => stepBoundedWalk(prev, 14, 76)), []);
  const loop = useAutonomousLoop({ id: 515, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={515} label="Aquifer Head m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 18, height: 38, borderRadius: 4, border: '1.5px solid var(--ink)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: `${head}%`, background: 'var(--green)', transition: 'height 0.45s ease' }} />
        </div>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{head}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 516. Pyroclast Arc */
export const Cell516PyroclastArc: React.FC = () => {
  const [dist, setDist] = useState(3.4);
  const onStep = useCallback(() => setDist(prev => Number((stepBoundedWalk(Math.round(prev * 10), 15, 62) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 516, interval: [1550, 2400], onStep });
  const endX = 24 + Math.round((dist / 6.2) * 58);

  return (
    <SpecimenCell id={516} label="Pyroclast Arc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 90 36" width="86" height="34" aria-hidden="true">
          <polygon points="8,34 16,18 24,34" fill="var(--ink)" />
          <path d={`M 16 18 Q ${(16 + endX) / 2} 2 ${endX} 33`} fill="none" stroke="var(--accent)" strokeWidth="1.7" strokeDasharray="3 2" />
          <circle cx={endX} cy="32" r="2.8" fill="var(--accent)" />
        </svg>
        <span className="roman-sub">{dist} km arc</span>
      </div>
    </SpecimenCell>
  );
};

/* 517. Peat Horizon cm */
export const Cell517PeatHorizon: React.FC = () => {
  const [cm, setCm] = useState(64);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 20, 140)), []);
  const loop = useAutonomousLoop({ id: 517, interval: [1700, 2700], onStep });
  const layers = Math.max(2, Math.round(cm / 24));

  return (
    <SpecimenCell id={517} label="Peat Horizon cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2, width: 64 }}>
          {Array.from({ length: layers }, (_, i) => (
            <span key={i} style={{ height: 4, borderRadius: 2, background: 'var(--ink)', opacity: 0.35 + i * 0.12 }} />
          ))}
        </div>
        <span className="gauge-val">{cm} cm</span>
      </div>
    </SpecimenCell>
  );
};

/* 518. Loess Silt µm */
export const Cell518LoessSilt: React.FC = () => {
  const [um, setUm] = useState(28);
  const onStep = useCallback(() => setUm(prev => stepBoundedWalk(prev, 8, 62)), []);
  const loop = useAutonomousLoop({ id: 518, interval: [1500, 2350], onStep });
  const r = Math.max(2, Math.round((um / 62) * 8));

  return (
    <SpecimenCell id={518} label="Loess Silt µm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="14" cy="14" r={r} fill="var(--accent-2)" />
          <circle cx="29" cy="18" r={Math.max(1.5, r * 0.7)} fill="var(--muted)" />
          <circle cx="20" cy="30" r={Math.max(1.5, r * 0.85)} fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{um}µm</span>
      </div>
    </SpecimenCell>
  );
};

/* 519. Strike & Dip ° */
export const Cell519StrikeDip: React.FC = () => {
  const [strike, setStrike] = useState(45);
  const onStep = useCallback(() => setStrike(p => (p + 35) % 180), []);
  const loop = useAutonomousLoop({ id: 519, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={519} label="Strike & Dip °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <circle cx="22" cy="22" r="17" fill="none" stroke="var(--track)" strokeWidth="1.5" />
          <g transform={`rotate(${strike} 22 22)`} style={{ transition: 'transform 0.4s ease' }}>
            <line x1="22" y1="6" x2="22" y2="38" stroke="var(--ink)" strokeWidth="2.2" />
            <line x1="22" y1="22" x2="31" y2="22" stroke="var(--accent)" strokeWidth="2.6" />
          </g>
        </svg>
        <span className="gauge-val">{String(strike).padStart(3, '0')}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 520. Mineral Streak */
export const Cell520MineralStreak: React.FC = () => {
  const [idx, setIdx] = useState(2);
  const shades = ['#27272a', '#7c2d12', '#b45309', '#4d7c0f', '#94a3b8'];
  const onStep = useCallback(() => setIdx(p => (p + 1) % shades.length), [shades.length]);
  const loop = useAutonomousLoop({ id: 520, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={520} label="Mineral Streak" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 68, height: 18, borderRadius: 4, background: 'var(--btn-bg)', border: '1px solid var(--cell-border)', display: 'grid', placeItems: 'center' }}>
          <div style={{ width: 46, height: 6, borderRadius: 3, background: shades[idx] }} />
        </div>
        <span className="roman-sub">plate #{idx + 1}/5</span>
      </div>
    </SpecimenCell>
  );
};

/* 521. Geode Cavity % */
export const Cell521GeodeCavity: React.FC = () => {
  const [pct, setPct] = useState(46);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 18, 82)), []);
  const loop = useAutonomousLoop({ id: 521, interval: [1650, 2550], onStep });
  const rInner = Math.round(5 + (pct / 100) * 11);

  return (
    <SpecimenCell id={521} label="Geode Cavity %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <circle cx="22" cy="22" r="18" fill="var(--track)" stroke="var(--ink)" strokeWidth="2" />
          <polygon points={`22,${22 - rInner} ${22 + rInner},22 22,${22 + rInner} ${22 - rInner},22`} fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{pct}%</span>
      </div>
    </SpecimenCell>
  );
};

/* 522. Silt Delta Fan */
export const Cell522SiltDeltaFan: React.FC = () => {
  const [branches, setBranches] = useState(4);
  const onStep = useCallback(() => setBranches(prev => stepBoundedWalk(prev, 2, 7)), []);
  const loop = useAutonomousLoop({ id: 522, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={522} label="Silt Delta Fan" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 34" width="80" height="32" aria-hidden="true">
          {Array.from({ length: branches }, (_, i) => {
            const xEnd = branches === 1 ? 42 : 10 + (i * 64) / (branches - 1);
            return <path key={i} d={`M 42 4 Q 42 18 ${xEnd} 32`} fill="none" stroke="var(--accent)" strokeWidth="1.6" />;
          })}
        </svg>
        <span className="roman-sub">{branches} channels</span>
      </div>
    </SpecimenCell>
  );
};

/* 523. Fumarole Vent °C */
export const Cell523FumaroleVent: React.FC = () => {
  const [temp, setTemp] = useState(215);
  const onStep = useCallback(() => setTemp(prev => stepBoundedWalk(prev, 110, 440)), []);
  const loop = useAutonomousLoop({ id: 523, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={523} label="Fumarole Vent °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.25rem', color: temp > 300 ? 'var(--accent)' : 'var(--ink)' }}>{temp}°C</span>
        <span className="roman-sub">{temp > 300 ? 'superheated' : 'vapor vent'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 524. Isostasy Float */
export const Cell524IsostasyFloat: React.FC = () => {
  const [rebound, setRebound] = useState(9);
  const onStep = useCallback(() => setRebound(prev => stepBoundedWalk(prev, 2, 18)), []);
  const loop = useAutonomousLoop({ id: 524, interval: [1650, 2600], onStep });
  const dy = Math.round((rebound / 18) * 10);

  return (
    <SpecimenCell id={524} label="Isostasy Float" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 42" width="42" height="38" aria-hidden="true">
          <rect x="4" y="24" width="38" height="14" fill="var(--accent-soft)" />
          <rect x="13" y={18 - dy} width="20" height="18" rx="2" fill="var(--ink)" style={{ transition: 'y 0.4s ease' }} />
        </svg>
        <span className="gauge-val">+{rebound}mm</span>
      </div>
    </SpecimenCell>
  );
};

/* 525. Amber Inclusions */
export const Cell525AmberInclusions: React.FC = () => {
  const [count, setCount] = useState(5);
  const onStep = useCallback(() => setCount(prev => stepBoundedWalk(prev, 2, 9)), []);
  const loop = useAutonomousLoop({ id: 525, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={525} label="Amber Inclusions" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <ellipse cx="21" cy="21" rx="16" ry="13" fill="var(--accent-2)" opacity="0.88" />
          {Array.from({ length: count }, (_, i) => (
            <circle key={i} cx={12 + (i % 3) * 9} cy={14 + Math.floor(i / 3) * 7} r="1.8" fill="var(--dark-card)" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{count}</span>
      </div>
    </SpecimenCell>
  );
};

/* 526. Till Moraine m */
export const Cell526TillMoraine: React.FC = () => {
  const [m, setM] = useState(42);
  const onStep = useCallback(() => setM(p => (p >= 88 ? 18 : p + 14)), []);
  const loop = useAutonomousLoop({ id: 526, interval: [1600, 2500], onStep });
  const xRidge = 20 + Math.round((m / 90) * 52);

  return (
    <SpecimenCell id={526} label="Till Moraine m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 32" width="84" height="30" aria-hidden="true">
          <rect x="4" y="10" width={xRidge - 6} height="16" rx="2" fill="var(--track)" />
          <polygon points={`${xRidge - 4},26 ${xRidge + 4},12 ${xRidge + 12},26`} fill="var(--accent)" />
        </svg>
        <span className="roman-sub">ridge {m}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 527. Pumice Porosity */
export const Cell527PumicePorosity: React.FC = () => {
  const [voids, setVoids] = useState(72);
  const onStep = useCallback(() => setVoids(prev => stepBoundedWalk(prev, 45, 89)), []);
  const loop = useAutonomousLoop({ id: 527, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={527} label="Pumice Porosity" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.25rem' }}>{voids}%</span>
        <span className="roman-sub">vesicular void</span>
      </div>
    </SpecimenCell>
  );
};

/* 528. Oolite Grain mm */
export const Cell528OoliteGrain: React.FC = () => {
  const [rings, setRings] = useState(3);
  const onStep = useCallback(() => setRings(p => (p >= 5 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 528, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={528} label="Oolite Grain mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          {Array.from({ length: rings }, (_, i) => (
            <circle key={i} cx="21" cy="21" r={4 + i * 3.5} fill="none" stroke={i === rings - 1 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.5" />
          ))}
        </svg>
        <span className="gauge-val">{(rings * 0.4).toFixed(1)}mm</span>
      </div>
    </SpecimenCell>
  );
};

/* 529. Paleomag Flip */
export const Cell529PaleomagFlip: React.FC = () => {
  const [normal, setNormal] = useState(true);
  const [chrons, setChrons] = useState(7);
  const onStep = useCallback(() => {
    setNormal(n => !n);
    setChrons(c => (c >= 19 ? 1 : c + 1));
  }, []);
  const loop = useAutonomousLoop({ id: 529, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={529} label="Paleomag Flip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: 6 }, (_, i) => {
            const active = (i % 2 === 0) === normal;
            return <span key={i} style={{ width: 9, height: 18, borderRadius: 2, background: active ? 'var(--ink)' : 'var(--accent)' }} />;
          })}
        </div>
        <span className="roman-sub">{normal ? 'N+' : 'R−'} chron #{chrons}</span>
      </div>
    </SpecimenCell>
  );
};

/* 530. Mantle Plume K */
export const Cell530MantlePlume: React.FC = () => {
  const [kelvin, setKelvin] = useState(1680);
  const onStep = useCallback(() => setKelvin(prev => stepBoundedWalk(prev, 1420, 1980)), []);
  const loop = useAutonomousLoop({ id: 530, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={530} label="Mantle Plume K" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem', color: 'var(--accent)' }}>{kelvin}K</span>
        <span className="roman-sub">diapir core</span>
      </div>
    </SpecimenCell>
  );
};
