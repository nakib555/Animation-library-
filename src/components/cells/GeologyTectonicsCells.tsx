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
    <SpecimenCell id={502} label="Richter Magnitude" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 38" width="104" height="36" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="34" x2="102" y2="34" stroke="var(--line)" strokeWidth="1.1" />
          {Array.from({ length: 10 }, (_, i) => {
            const h = 8 + i * 2.4;
            const x = 8 + i * 9.5;
            const active = i < mohs;
            const tip = i === mohs - 1;
            return (
              <polygon
                key={i}
                points={`${x},34 ${x + 7},34 ${x + 7},${34 - h + 3} ${x + 3.5},${34 - h} ${x},${34 - h + 3}`}
                fill={tip ? 'var(--accent-2)' : active ? 'var(--accent)' : 'var(--track)'}
                opacity={active ? 1 : 0.7}
              />
            );
          })}
        </svg>
        <span className="spec-sub">Mohs {mohs}/10 scale</span>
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
      <div className="spec-row">
        <svg viewBox="0 0 34 46" width="32" height="44" className="spec-svg" aria-hidden="true">
          <rect x="8" y="3" width="18" height="40" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {bands.map((y, i) => (
            <rect key={i} x="9" y={y - 4} width="16" height="6" fill={i % 2 === 0 ? 'var(--accent-2)' : 'var(--muted)'} opacity="0.6" />
          ))}
          <line x1="4" y1={6 + (depth / 100) * 34} x2="30" y2={6 + (depth / 100) * 34} stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="30" cy={6 + (depth / 100) * 34} r="2.2" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">-{depth}m</span>
          <span className="spec-sub">core log</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 96 40" width="94" height="38" className="spec-svg" aria-hidden="true">
          <path d={`M 4 28 Q 48 ${24 - bulge} 92 28 L 92 36 L 4 36 Z`} fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.2" />
          <ellipse cx="48" cy="31" rx={14 + bulge} ry={4 + bulge * 0.32} fill="var(--accent)" />
          <ellipse cx="48" cy="31" rx={6 + bulge * 0.45} ry={1.8 + bulge * 0.14} fill="var(--accent-2)" />
        </svg>
        <span className="spec-sub">{kpa} kPa uplift</span>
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
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="44" height="44" className="spec-svg" aria-hidden="true">
          {[12, 22, 32].map(y => (
            <line key={y} x1="4" y1={y} x2="9" y2={y} stroke="var(--muted)" strokeWidth="0.9" opacity="0.6" />
          ))}
          <path d="M 12 42 L 38 42 L 30 35 L 20 35 Z" fill="var(--muted)" />
          <path d={`M 22 35 Q 16 ${34 - h} 25 ${32 - h} Q 34 ${34 - h} 28 35 Z`} fill="var(--accent)" opacity="0.88" />
          <circle cx="21" cy={30 - h} r="2" fill="var(--accent-2)" />
          <circle cx="29" cy={28 - h * 0.85} r="1.6" fill="var(--accent-soft)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{plume}m</span>
          <span className="spec-sub">eruption jet</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 507. Stalactite mm */
export const Cell507Stalactite: React.FC = () => {
  const [mm, setMm] = useState(14);
  const onStep = useCallback(() => setMm(p => (p >= 34 ? 6 : p + 3)), []);
  const loop = useAutonomousLoop({ id: 507, interval: [1550, 2400], onStep });
  const tipY = 12 + mm * 0.8;

  return (
    <SpecimenCell id={507} label="Stalactite mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 46" width="42" height="44" className="spec-svg" aria-hidden="true">
          <rect x="4" y="3" width="36" height="5" rx="2" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.1" />
          <polygon points={`13,8 31,8 22,${tipY}`} fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1" />
          <polygon points={`18,8 26,8 22,${tipY - 5}`} fill="var(--cell-bg)" opacity="0.35" />
          <circle cx="22" cy={tipY + 4} r="2.2" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{mm}mm</span>
          <span className="spec-sub">CaCO₃ drip</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 54 44" width="52" height="42" className="spec-svg" aria-hidden="true">
          <rect x="26" y="10" width="24" height="8" rx="1.5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <line x1="24" y1="14" x2="50" y2="14" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <line x1="4" y1="14" x2="24" y2="14" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
          <line x1="24" y1="14" x2={x2} y2={y2} stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
          <circle cx="24" cy="14" r="2.2" fill="var(--cell-bg)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{deg}°</span>
          <span className="spec-sub">slab dip</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 509. Radon Soil pCi */
export const Cell509RadonSoil: React.FC = () => {
  const [pci, setPci] = useState(3.2);
  const onStep = useCallback(() => setPci(prev => Number((stepBoundedWalk(Math.round(prev * 10), 8, 84) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 509, interval: [1500, 2400], onStep });
  const level = Math.min(1, pci / 8.5);

  return (
    <SpecimenCell id={509} label="Radon Soil pCi" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ color: pci >= 4 ? 'var(--accent)' : 'var(--ink)' }}>{pci}</span>
          <span className="spec-sub">pCi/L</span>
        </div>
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <rect x="6" y="18" width="96" height="10" rx="3" fill="var(--track)" stroke="var(--line)" strokeWidth="0.9" />
          <rect x="6" y="18" width={Math.max(8, level * 96)} height="10" rx="3" fill={pci >= 4 ? 'var(--accent)' : 'var(--green)'} />
          <line x1="51" y1="14" x2="51" y2="30" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="2 1.5" />
          {[0, 1, 2, 3, 4].map(i => (
            <circle key={i} cx={16 + i * 19} cy={10 - (i % 2) * 3} r={pci > i * 1.6 ? 2.4 : 1.3} fill={pci > i * 1.6 ? 'var(--accent)' : 'var(--muted)'} opacity={pci > i * 1.6 ? 0.9 : 0.35} />
          ))}
        </svg>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 100 36" width="98" height="34" className="spec-svg" aria-hidden="true">
          <path d={`M 6 14 Q ${shift * 0.65} 8 ${shift + 4} 11`} fill="none" stroke="var(--muted)" strokeWidth="1.1" strokeDasharray="2 2" />
          <path d={`M 4 32 Q ${shift} 8 ${shift + 12} 14 L ${shift + 24} 32 Z`} fill="var(--accent-2)" opacity="0.86" />
          <line x1={shift + 12} y1="14" x2={shift + 24} y2="32" stroke="var(--accent)" strokeWidth="1.6" />
          <line x1="4" y1="32" x2="96" y2="32" stroke="var(--ink)" strokeWidth="1.2" />
        </svg>
        <span className="spec-sub">+{shift}m/yr slip</span>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 96 36" width="94" height="34" className="spec-svg" aria-hidden="true">
          <path d={`M 4 10 L ${48 - hw} 10 L ${48 - hw * 0.4} 30 L ${48 + hw * 0.4} 30 L ${48 + hw} 10 L 92 10 L 92 34 L 4 34 Z`} fill="var(--track)" opacity="0.55" />
          <path d={`M 4 10 L ${48 - hw} 10 L ${48 - hw * 0.4} 30 L ${48 + hw * 0.4} 30 L ${48 + hw} 10 L 92 10`} fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="48" cy="24" r="3" fill="var(--accent)" />
        </svg>
        <span className="spec-sub">{span}m collapse</span>
      </div>
    </SpecimenCell>
  );
};

/* 512. Varve Layer yr */
export const Cell512VarveLayer: React.FC = () => {
  const [yr, setYr] = useState(18);
  const onStep = useCallback(() => setYr(p => (p >= 45 ? 10 : p + 5)), []);
  const loop = useAutonomousLoop({ id: 512, interval: [1450, 2250], onStep });
  const activeBands = Math.ceil(yr / 7.5);

  return (
    <SpecimenCell id={512} label="Varve Layer yr" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 44" width="40" height="42" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="30" height="36" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect
              key={i}
              x="8"
              y={7 + i * 5.2}
              width="26"
              height="3.8"
              rx="1"
              fill={i % 2 === 0 ? 'var(--ink)' : 'var(--accent-2)'}
              opacity={i < activeBands ? 0.92 : 0.22}
            />
          ))}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{yr}yr</span>
          <span className="spec-sub">silt couplets</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 513. Cleavage Plane */
export const Cell513CleavagePlane: React.FC = () => {
  const [ang, setAng] = useState(60);
  const onStep = useCallback(() => setAng(p => (p === 60 ? 75 : p === 75 ? 90 : 60)), []);
  const loop = useAutonomousLoop({ id: 513, interval: [1700, 2600], onStep });
  const skew = Math.round(((90 - ang) / 30) * 10);

  return (
    <SpecimenCell id={513} label="Cleavage Plane" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="46" height="42" className="spec-svg" aria-hidden="true">
          <polygon
            points={`${10 + skew},10 ${36 + skew},10 ${36 - skew},34 ${10 - skew},34`}
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <line x1={23 + skew * 0.6} y1="10" x2={23 - skew * 0.6} y2="34" stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{ang}°</span>
          <span className="spec-sub">rhomb shear</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 514. Basalt Hexes */
export const Cell514BasaltHexes: React.FC = () => {
  const [sides, setSides] = useState(6);
  const onStep = useCallback(() => setSides(prev => stepBoundedWalk(prev, 4, 7)), []);
  const loop = useAutonomousLoop({ id: 514, interval: [1550, 2450], onStep });
  const polyPts = Array.from({ length: sides }, (_, i) => {
    const a = (i * 2 * Math.PI) / sides - Math.PI / 2;
    return `${(24 + 16 * Math.cos(a)).toFixed(1)},${(24 + 16 * Math.sin(a)).toFixed(1)}`;
  }).join(' ');
  const innerPts = Array.from({ length: sides }, (_, i) => {
    const a = (i * 2 * Math.PI) / sides - Math.PI / 2;
    return `${(24 + 7 * Math.cos(a)).toFixed(1)},${(24 + 7 * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

  return (
    <SpecimenCell id={514} label="Basalt Hexes" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <polygon points={polyPts} fill="var(--track)" stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
          {Array.from({ length: sides }, (_, i) => {
            const a = (i * 2 * Math.PI) / sides - Math.PI / 2;
            return <line key={i} x1={24 + 7 * Math.cos(a)} y1={24 + 7 * Math.sin(a)} x2={24 + 16 * Math.cos(a)} y2={24 + 16 * Math.sin(a)} stroke="var(--line)" strokeWidth="1.1" />;
          })}
          <polygon points={innerPts} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="2.2" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{sides}-gon</span>
          <span className="spec-sub">{sides === 6 ? 'ideal joint' : 'cooling crack'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 515. Aquifer Head m */
export const Cell515AquiferHead: React.FC = () => {
  const [head, setHead] = useState(38);
  const onStep = useCallback(() => setHead(prev => stepBoundedWalk(prev, 14, 76)), []);
  const loop = useAutonomousLoop({ id: 515, interval: [1650, 2600], onStep });
  const waterY = Math.round(42 - (head / 80) * 32);

  return (
    <SpecimenCell id={515} label="Aquifer Head m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 54 48" width="50" height="44" className="spec-svg" aria-hidden="true">
          <rect x="4" y="28" width="46" height="16" rx="2" fill="var(--track)" />
          <rect x="4" y="18" width="46" height="10" fill="var(--line)" opacity="0.35" />
          <rect x="21" y="4" width="12" height="38" rx="2" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="22.5" y={waterY} width="9" height={41 - waterY} fill="var(--green)" style={{ transition: 'y 0.45s ease, height 0.45s ease' }} />
          <line x1="15" y1={waterY} x2="39" y2={waterY} stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="2.5 2" style={{ transition: 'all 0.45s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{head} m</span>
          <span className="spec-sub">piezometer</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 516. Pyroclast Arc */
export const Cell516PyroclastArc: React.FC = () => {
  const [dist, setDist] = useState(3.4);
  const onStep = useCallback(() => setDist(prev => Number((stepBoundedWalk(Math.round(prev * 10), 15, 62) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 516, interval: [1550, 2400], onStep });
  const endX = 24 + Math.round((dist / 6.2) * 72);
  const peakY = 18 - Math.round((dist / 6.2) * 14);

  return (
    <SpecimenCell id={516} label="Pyroclast Arc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 38" width="104" height="36" className="spec-svg" aria-hidden="true">
          <line x1="4" y1="34" x2="104" y2="34" stroke="var(--line)" strokeWidth="1.2" />
          <polygon points="8,34 15,17 19,19 23,17 29,34" fill="var(--ink)" />
          <path d={`M 19 17 Q ${(19 + endX) / 2} ${peakY} ${endX} 33`} fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" strokeLinecap="round" />
          <circle cx={(19 + endX) / 2} cy={peakY + 4} r="1.8" fill="var(--accent-2)" />
          <circle cx={endX} cy="32" r="3" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{dist} km</span>
          <span className="spec-sub">ballistic tephra</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 517. Peat Horizon cm */
export const Cell517PeatHorizon: React.FC = () => {
  const [cm, setCm] = useState(64);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 20, 140)), []);
  const loop = useAutonomousLoop({ id: 517, interval: [1700, 2700], onStep });
  const layers = Math.max(2, Math.min(6, Math.round(cm / 22)));

  return (
    <SpecimenCell id={517} label="Peat Horizon cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 46" width="38" height="42" className="spec-svg" aria-hidden="true">
          <rect x="8" y="4" width="24" height="38" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          {Array.from({ length: layers }, (_, i) => (
            <g key={i}>
              <rect x="10" y={35 - i * 5.6} width="20" height="4.2" rx="1" fill={i === layers - 1 ? 'var(--green)' : 'var(--ink)'} opacity={0.38 + i * 0.1} />
              <line x1="34" y1={37 - i * 5.6} x2="38" y2={37 - i * 5.6} stroke="var(--muted)" strokeWidth="1" />
            </g>
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{cm} cm</span>
          <span className="spec-sub">{layers} bog horizons</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 518. Loess Silt µm */
export const Cell518LoessSilt: React.FC = () => {
  const [um, setUm] = useState(28);
  const onStep = useCallback(() => setUm(prev => stepBoundedWalk(prev, 8, 62)), []);
  const loop = useAutonomousLoop({ id: 518, interval: [1500, 2350], onStep });
  const r = Number((2.2 + (um / 62) * 5.4).toFixed(1));

  return (
    <SpecimenCell id={518} label="Loess Silt µm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="var(--track)" stroke="var(--line)" strokeWidth="1.2" />
          <line x1="12" y1="40" x2="36" y2="40" stroke="var(--muted)" strokeWidth="1.1" />
          <circle cx="16" cy="17" r={r} fill="var(--accent-2)" />
          <circle cx="32" cy="20" r={Math.max(1.8, r * 0.72)} fill="var(--ink)" opacity="0.7" />
          <circle cx="22" cy="30" r={Math.max(2, r * 0.85)} fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{um} µm</span>
          <span className="spec-sub">aeolian sieve</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 519. Strike & Dip ° */
export const Cell519StrikeDip: React.FC = () => {
  const [strike, setStrike] = useState(45);
  const onStep = useCallback(() => setStrike(p => (p + 35) % 180), []);
  const loop = useAutonomousLoop({ id: 519, interval: [1600, 2500], onStep });
  const dip = 22 + (strike % 45);

  return (
    <SpecimenCell id={519} label="Strike & Dip °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="var(--track)" strokeWidth="1.5" />
          <line x1="24" y1="4" x2="24" y2="8" stroke="var(--muted)" strokeWidth="1.3" />
          <line x1="40" y1="24" x2="44" y2="24" stroke="var(--muted)" strokeWidth="1.3" />
          <g transform={`rotate(${strike} 24 24)`} style={{ transition: 'transform 0.4s ease' }}>
            <line x1="24" y1="8" x2="24" y2="40" stroke="var(--ink)" strokeWidth="2.3" strokeLinecap="round" />
            <line x1="24" y1="24" x2="34" y2="24" stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="24" cy="24" r="2.2" fill="var(--accent)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{String(strike).padStart(3, '0')}°</span>
          <span className="spec-sub">{dip}° dip tick</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 520. Mineral Streak */
export const Cell520MineralStreak: React.FC = () => {
  const [idx, setIdx] = useState(2);
  const samples = [
    { name: 'hematite', color: 'var(--accent)' },
    { name: 'limonite', color: 'var(--accent-2)' },
    { name: 'malachite', color: 'var(--green)' },
    { name: 'graphite', color: 'var(--ink)' },
    { name: 'galena', color: 'var(--muted)' },
  ];
  const onStep = useCallback(() => setIdx(p => (p + 1) % samples.length), [samples.length]);
  const loop = useAutonomousLoop({ id: 520, interval: [1450, 2250], onStep });
  const current = samples[idx];

  return (
    <SpecimenCell id={520} label="Mineral Streak" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 98 34" width="96" height="32" className="spec-svg" aria-hidden="true">
          <rect x="8" y="8" width="72" height="20" rx="3" fill="var(--cell-bg)" stroke="var(--line)" strokeWidth="1.2" />
          <path d="M 16 18 Q 34 15 62 18" fill="none" stroke={current.color} strokeWidth="6" strokeLinecap="round" opacity="0.88" />
          <polygon points="62,12 72,6 78,14 68,21" fill={current.color} stroke="var(--ink)" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.94rem' }}>{current.name}</span>
          <span className="spec-sub">#{idx + 1}/5</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 521. Geode Cavity % */
export const Cell521GeodeCavity: React.FC = () => {
  const [pct, setPct] = useState(46);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 18, 82)), []);
  const loop = useAutonomousLoop({ id: 521, interval: [1650, 2550], onStep });
  const rInner = Math.round(5 + (pct / 100) * 9);

  return (
    <SpecimenCell id={521} label="Geode Cavity %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <polygon points="10,12 24,5 38,11 43,25 36,40 16,42 6,28" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" />
          <polygon points="15,16 24,10 34,15 37,25 32,35 19,36 12,26" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points={`24,${24 - rInner} ${24 + rInner * 0.7},${24 - rInner * 0.4} ${24 + rInner},24 ${24 + rInner * 0.5},${24 + rInner * 0.8} 24,${24 + rInner} ${24 - rInner * 0.8},${24 + rInner * 0.5} ${24 - rInner},24 ${24 - rInner * 0.5},${24 - rInner * 0.7}`} fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{pct}%</span>
          <span className="spec-sub">druzy vug</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 38" width="100" height="36" className="spec-svg" aria-hidden="true">
          <path d="M 10 34 Q 52 10 94 34 Z" fill="var(--track)" opacity="0.65" />
          <line x1="52" y1="2" x2="52" y2="12" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          {Array.from({ length: branches }, (_, i) => {
            const xEnd = branches === 1 ? 52 : 14 + (i * 76) / (branches - 1);
            return <path key={i} d={`M 52 11 Q ${(52 + xEnd) / 2} 20 ${xEnd} 34`} fill="none" stroke={i % 2 === 0 ? 'var(--accent)' : 'var(--green)'} strokeWidth="1.7" strokeLinecap="round" />;
          })}
        </svg>
        <span className="spec-sub">{branches} distributary channels</span>
      </div>
    </SpecimenCell>
  );
};

/* 523. Fumarole Vent °C */
export const Cell523FumaroleVent: React.FC = () => {
  const [temp, setTemp] = useState(215);
  const onStep = useCallback(() => setTemp(prev => stepBoundedWalk(prev, 110, 440)), []);
  const loop = useAutonomousLoop({ id: 523, interval: [1500, 2350], onStep });
  const plumeH = Math.round(((temp - 100) / 340) * 18);
  const hot = temp > 300;

  return (
    <SpecimenCell id={523} label="Fumarole Vent °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <polygon points="8,42 18,28 30,28 40,42" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="18" y1="28" x2="30" y2="28" stroke={hot ? 'var(--accent)' : 'var(--accent-2)'} strokeWidth="2.5" strokeLinecap="round" />
          <path d={`M 21 26 Q 17 ${20 - plumeH * 0.4} 23 ${14 - plumeH * 0.5}`} fill="none" stroke={hot ? 'var(--accent)' : 'var(--muted)'} strokeWidth="1.8" strokeLinecap="round" />
          <path d={`M 27 26 Q 32 ${19 - plumeH * 0.35} 26 ${12 - plumeH * 0.55}`} fill="none" stroke="var(--accent-2)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: hot ? 'var(--accent)' : 'var(--ink)' }}>{temp}°C</span>
          <span className="spec-sub">{hot ? 'superheated' : 'sulfur vent'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 524. Isostasy Float */
export const Cell524IsostasyFloat: React.FC = () => {
  const [rebound, setRebound] = useState(9);
  const onStep = useCallback(() => setRebound(prev => stepBoundedWalk(prev, 2, 18)), []);
  const loop = useAutonomousLoop({ id: 524, interval: [1650, 2600], onStep });
  const dy = Math.round((rebound / 18) * 9);

  return (
    <SpecimenCell id={524} label="Isostasy Float" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 46" width="46" height="42" className="spec-svg" aria-hidden="true">
          <rect x="4" y="25" width="42" height="16" rx="3" fill="var(--accent-soft)" stroke="var(--line)" strokeWidth="1" />
          <rect x="14" y={18 - dy} width="22" height="20" rx="2.5" fill="var(--ink)" style={{ transition: 'y 0.45s ease' }} />
          <line x1="17" y1={24 - dy} x2="33" y2={24 - dy} stroke="var(--accent-2)" strokeWidth="1.4" style={{ transition: 'all 0.45s ease' }} />
          <path d="M 25 4 L 22 9 L 28 9 Z" fill="var(--green)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">+{rebound} mm</span>
          <span className="spec-sub">Airy rebound</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <ellipse cx="24" cy="22" rx="18" ry="14" fill="var(--accent-2)" opacity="0.88" stroke="var(--ink)" strokeWidth="1.4" />
          <path d="M 13 15 Q 20 11 28 13" fill="none" stroke="var(--cell-bg)" strokeWidth="1.4" strokeLinecap="round" opacity="0.65" />
          {Array.from({ length: count }, (_, i) => (
            <circle key={i} cx={14 + (i % 3) * 10} cy={15 + Math.floor(i / 3) * 7} r="1.9" fill="var(--dark-card)" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{count}</span>
          <span className="spec-sub">resin fossils</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 526. Till Moraine m */
export const Cell526TillMoraine: React.FC = () => {
  const [m, setM] = useState(42);
  const onStep = useCallback(() => setM(p => (p >= 88 ? 18 : p + 14)), []);
  const loop = useAutonomousLoop({ id: 526, interval: [1600, 2500], onStep });
  const xRidge = 22 + Math.round((m / 90) * 58);

  return (
    <SpecimenCell id={526} label="Till Moraine m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 34" width="100" height="32" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="28" x2="98" y2="28" stroke="var(--line)" strokeWidth="1.2" />
          <path d={`M 8 28 L 8 11 Q ${xRidge * 0.55} 12 ${xRidge - 4} 28 Z`} fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <polygon points={`${xRidge - 5},28 ${xRidge + 4},13 ${xRidge + 13},28`} fill="var(--accent)" />
          <circle cx={xRidge + 4} cy="23" r="1.5" fill="var(--cell-bg)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{m} m</span>
          <span className="spec-sub">terminal ridge</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 527. Pumice Porosity */
export const Cell527PumicePorosity: React.FC = () => {
  const [voids, setVoids] = useState(72);
  const onStep = useCallback(() => setVoids(prev => stepBoundedWalk(prev, 45, 89)), []);
  const loop = useAutonomousLoop({ id: 527, interval: [1550, 2400], onStep });
  const pores = Math.max(4, Math.round((voids - 35) / 7));

  return (
    <SpecimenCell id={527} label="Pumice Porosity" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <rect x="6" y="14" width="36" height="24" rx="8" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="4" y1="22" x2="44" y2="22" stroke="var(--green)" strokeWidth="1.2" strokeDasharray="3 2" />
          {Array.from({ length: pores }, (_, i) => (
            <circle key={i} cx={12 + (i % 4) * 8} cy={19 + Math.floor(i / 4) * 8} r={i % 2 === 0 ? 2.1 : 1.5} fill="var(--cell-bg)" stroke="var(--muted)" strokeWidth="0.9" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{voids}%</span>
          <span className="spec-sub">vesicular void</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="3" fill="var(--accent-2)" />
          {Array.from({ length: rings }, (_, i) => (
            <circle key={i} cx="24" cy="24" r={6 + i * 3.4} fill="none" stroke={i === rings - 1 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.5" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{(rings * 0.4).toFixed(1)} mm</span>
          <span className="spec-sub">{rings} cortex layers</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          {Array.from({ length: 7 }, (_, i) => {
            const w = 12;
            const isN = (i % 2 === 0) === normal;
            return (
              <g key={i}>
                <rect x={6 + i * 14} y="6" width={w} height="20" rx="2" fill={isN ? 'var(--ink)' : 'var(--accent)'} />
                <line x1={6 + i * 14 + 6} y1={isN ? 10 : 22} x2={6 + i * 14 + 6} y2={isN ? 22 : 10} stroke="var(--cell-bg)" strokeWidth="1.2" />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.94rem' }}>{normal ? 'N+' : 'R−'}</span>
          <span className="spec-sub">chron #{chrons}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 530. Mantle Plume K */
export const Cell530MantlePlume: React.FC = () => {
  const [kelvin, setKelvin] = useState(1680);
  const onStep = useCallback(() => setKelvin(prev => stepBoundedWalk(prev, 1420, 1980)), []);
  const loop = useAutonomousLoop({ id: 530, interval: [1650, 2550], onStep });
  const headR = Math.round(7 + ((kelvin - 1400) / 600) * 5);

  return (
    <SpecimenCell id={530} label="Mantle Plume K" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <rect x="6" y="7" width="36" height="5" rx="2" fill="var(--ink)" />
          <line x1="24" y1="22" x2="24" y2="42" stroke="var(--accent)" strokeWidth="4.2" strokeLinecap="round" />
          <ellipse cx="24" cy="21" rx={headR + 3} ry={headR * 0.75} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
          <ellipse cx="24" cy="21" rx={headR * 0.55} ry={headR * 0.42} fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: 'var(--accent)' }}>{kelvin}K</span>
          <span className="spec-sub">diapir head</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
