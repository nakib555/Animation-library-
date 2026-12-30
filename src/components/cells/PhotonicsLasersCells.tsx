import React, { useCallback, useId, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { computeMalusIntensity, computeSnellAngleDeg, stepBoundedWalk } from '../../utils/numberMotion';

/* 681. Snell Refract ° */
export const Cell681SnellRefract: React.FC = () => {
  const [inc, setInc] = useState(40);
  const onStep = useCallback(() => setInc(prev => stepBoundedWalk(prev, 15, 75)), []);
  const loop = useAutonomousLoop({ id: 681, interval: [1550, 2400], onStep });
  const refr = computeSnellAngleDeg(inc, 1.0, 1.5);
  const ix = 23 - Math.sin((inc * Math.PI) / 180) * 16;
  const rx = 23 + Math.sin((refr * Math.PI) / 180) * 16;

  return (
    <SpecimenCell id={681} label="Snell Refract °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <rect x="4" y="21" width="38" height="17" rx="2" fill="var(--accent-soft)" stroke="var(--line)" strokeWidth="0.9" />
          <line x1="23" y1="4" x2="23" y2="38" stroke="var(--muted)" strokeDasharray="2 2" strokeWidth="1" />
          <line x1={ix} y1="6" x2="23" y2="21" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <line x1="23" y1="21" x2={rx} y2="36" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <line x1="23" y1="21" x2={23 + Math.sin((inc * Math.PI) / 180) * 10} y2="11" stroke="var(--muted)" strokeWidth="1" opacity="0.55" />
          <circle cx="23" cy="21" r="2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{refr}°</span>
          <span className="spec-sub">n₁/n₂ 1.50</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 682. Malus Polar cos² */
export const Cell682MalusPolar: React.FC = () => {
  const [ang, setAng] = useState(30);
  const onStep = useCallback(() => setAng(a => (a + 15) % 105), []);
  const loop = useAutonomousLoop({ id: 682, interval: [1400, 2200], onStep });
  const pct = computeMalusIntensity(ang);

  return (
    <SpecimenCell id={682} label="Malus Polar cos²" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="17" cy="21" r="12" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="17" y1="11" x2="17" y2="31" stroke="var(--ink)" strokeWidth="1.4" />
          <g transform={`rotate(${ang} 27 21)`} style={{ transition: 'transform 0.35s ease' }}>
            <circle cx="27" cy="21" r="12" fill="var(--accent-soft)" opacity={Math.max(0.2, pct / 100)} stroke="var(--accent)" strokeWidth="1.5" />
            <line x1="27" y1="11" x2="27" y2="31" stroke="var(--accent)" strokeWidth="1.8" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{pct}%</span>
          <span className="spec-sub">θ={ang}° cos²</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 683. Fabry-Pérot Ring */
export const Cell683FabryPerotRing: React.FC = () => {
  const [order, setOrder] = useState(4);
  const onStep = useCallback(() => setOrder(o => (o >= 6 ? 2 : o + 1)), []);
  const loop = useAutonomousLoop({ id: 683, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={683} label="Fabry-Pérot Ring" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="22" cy="21" r="18" fill="var(--track)" opacity="0.24" stroke="var(--line)" strokeWidth="0.9" />
          {Array.from({ length: order }, (_, i) => (
            <circle key={i} cx="22" cy="21" r={3.5 + i * 2.7} fill="none" stroke="var(--accent)" strokeWidth="1.35" opacity={1 - i * 0.12} />
          ))}
          <circle cx="22" cy="21" r="1.8" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">m={order}</span>
          <span className="spec-sub">etalon ring</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 684. Bragg Grating nm */
export const Cell684BraggGrating: React.FC = () => {
  const [nm, setNm] = useState(1550);
  const onStep = useCallback(() => setNm(prev => stepBoundedWalk(prev, 1528, 1568)), []);
  const loop = useAutonomousLoop({ id: 684, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={684} label="Bragg Grating nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="10" width="96" height="10" rx="2" fill="var(--track)" opacity="0.32" stroke="var(--line)" strokeWidth="0.9" />
          {[22, 30, 38, 46, 54, 62, 70, 78].map(x => (
            <rect key={x} x={x} y="10.5" width="3" height="9" fill="var(--accent)" opacity="0.65" />
          ))}
          <line x1="6" y1="15" x2="98" y2="15" stroke="var(--ink)" strokeWidth="1.4" strokeDasharray="3 2" />
          <path d="M 38 6 L 26 6 M 29 4 L 25 6 L 29 8" fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{nm}nm</span>
          <span className="spec-sub">FBG C-band</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 685. Brewster Angle ° */
export const Cell685BrewsterAngle: React.FC = () => {
  const glasses = [
    { name: 'BK7', deg: 56.6 },
    { name: 'SiO₂', deg: 55.6 },
    { name: 'Diamond', deg: 67.5 }
  ];
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(i => (i + 1) % glasses.length), [glasses.length]);
  const loop = useAutonomousLoop({ id: 685, interval: [1600, 2500], onStep });
  const ang = glasses[idx].deg;

  return (
    <SpecimenCell id={685} label="Brewster Angle °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <rect x="4" y="21" width="38" height="16" rx="2" fill="var(--accent-soft)" />
          <line x1="23" y1="5" x2="23" y2="37" stroke="var(--muted)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1={23 - Math.sin((ang * Math.PI) / 180) * 16} y1="7" x2="23" y2="21" stroke="var(--ink)" strokeWidth="2" />
          <line x1="23" y1="21" x2="35" y2="35" stroke="var(--accent)" strokeWidth="2" />
          <line x1="23" y1="21" x2="36" y2="9" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="2 2" />
          <circle cx="23" cy="21" r="2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ang}°</span>
          <span className="spec-sub">{glasses[idx].name} Rp=0</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 686. Laser Cavity Gain */
export const Cell686LaserCavityGain: React.FC = () => {
  const [passes, setPasses] = useState(4);
  const onStep = useCallback(() => setPasses(p => (p >= 9 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 686, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={686} label="Laser Cavity Gain" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="26" y="7" width="52" height="16" rx="2" fill="var(--accent-soft)" stroke="var(--line)" strokeWidth="0.9" />
          <rect x="10" y="4" width="5" height="22" rx="1" fill="var(--ink)" />
          <rect x="82" y="4" width="5" height="22" rx="1" fill="var(--ink)" opacity="0.65" />
          <line x1="15" y1="15" x2="98" y2="15" stroke="var(--accent)" strokeWidth={1.6 + passes * 0.45} strokeLinecap="round" style={{ transition: 'stroke-width 0.3s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">+{passes * 3} dB</span>
          <span className="spec-sub">{passes} passes</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 687. Fresnel Step Ring */
export const Cell687FresnelStepRing: React.FC = () => {
  const [zones, setZones] = useState(5);
  const onStep = useCallback(() => setZones(z => (z >= 8 ? 3 : z + 1)), []);
  const loop = useAutonomousLoop({ id: 687, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={687} label="Fresnel Step Ring" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <line x1="6" y1="8" x2="22" y2="8" stroke="var(--accent)" strokeWidth="1.2" />
          <line x1="6" y1="21" x2="22" y2="21" stroke="var(--accent)" strokeWidth="1.2" />
          <line x1="6" y1="34" x2="22" y2="34" stroke="var(--accent)" strokeWidth="1.2" />
          <path d="M 19 6 L 24 11 L 19 11 L 24 16 L 19 16 L 23 21 L 19 26 L 24 26 L 19 31 L 24 31 L 19 36 Z" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
          <line x1="22" y1="8" x2="41" y2="21" stroke="var(--accent)" strokeWidth="1.3" />
          <line x1="22" y1="34" x2="41" y2="21" stroke="var(--accent)" strokeWidth="1.3" />
          <circle cx="41" cy="21" r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{zones} zn</span>
          <span className="spec-sub">f={zones * 12}mm</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 688. Double-Slit Lobes */
export const Cell688DoubleSlitLobes: React.FC = () => {
  const [fringe, setFringe] = useState(5);
  const onStep = useCallback(() => setFringe(prev => stepBoundedWalk(prev, 3, 9)), []);
  const loop = useAutonomousLoop({ id: 688, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={688} label="Double-Slit Lobes" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="25" x2="98" y2="25" stroke="var(--line)" strokeWidth="1" />
          {Array.from({ length: fringe }, (_, i) => {
            const x = 52 + (i - (fringe - 1) / 2) * 9;
            const d = Math.abs(i - (fringe - 1) / 2);
            const h = Math.max(4, 20 - d * 3.4);
            return <rect key={i} x={x - 2.4} y={25 - h} width="4.8" height={h} rx="1.5" fill="var(--accent)" opacity={1 - d * 0.14} />;
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{fringe}</span>
          <span className="spec-sub">maxima lobes</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 689. Aperture NA Cone */
export const Cell689ApertureNA: React.FC = () => {
  const [na, setNa] = useState(0.65);
  const onStep = useCallback(() => setNa(prev => Number((stepBoundedWalk(Math.round(prev * 100), 25, 95) / 100).toFixed(2))), []);
  const loop = useAutonomousLoop({ id: 689, interval: [1600, 2500], onStep });
  const half = Math.round(na * 16);

  return (
    <SpecimenCell id={689} label="Aperture NA Cone" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <polygon points={`22,34 ${22 - half},10 ${22 + half},10`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" style={{ transition: 'all 0.35s ease' }} />
          <ellipse cx="22" cy="10" rx={half} ry="3.2" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="22" y1="7" x2="22" y2="34" stroke="var(--muted)" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="22" cy="34" r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">NA {na.toFixed(2)}</span>
          <span className="spec-sub">{Math.round(Math.asin(na) * (180 / Math.PI))}° half</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 690. Q-Switch Pulse ns */
export const Cell690QSwitchPulse: React.FC = () => {
  const [ns, setNs] = useState(14);
  const onStep = useCallback(() => setNs(prev => stepBoundedWalk(prev, 4, 28)), []);
  const loop = useAutonomousLoop({ id: 690, interval: [1300, 2100], onStep });
  const halfW = 3 + ns * 0.45;

  return (
    <SpecimenCell id={690} label="Q-Switch Pulse ns" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="25" x2="98" y2="25" stroke="var(--line)" strokeWidth="1" />
          <path d={`M 6 25 L ${52 - halfW * 1.4} 25 Q ${52 - halfW * 0.4} 25 52 4 Q ${52 + halfW * 0.4} 25 ${52 + halfW * 1.4} 25 L 98 25`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.9" strokeLinejoin="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ color: 'var(--accent)' }}>{ns} ns</span>
          <span className="spec-sub">{Math.round(280 / ns)} kW peak</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 691. Faraday Isolator */
export const Cell691FaradayIsolator: React.FC = () => {
  const [isoDb, setIsoDb] = useState(42);
  const onStep = useCallback(() => setIsoDb(prev => stepBoundedWalk(prev, 28, 56)), []);
  const loop = useAutonomousLoop({ id: 691, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={691} label="Faraday Isolator" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <rect x="13" y="10" width="20" height="22" rx="3" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M 19 21 A 5 5 0 1 1 26 25" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="4" y1="21" x2="42" y2="21" stroke="var(--ink)" strokeWidth="1.4" />
          <polyline points="37,17 42,21 37,25" fill="none" stroke="var(--green)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{isoDb} dB</span>
          <span className="spec-sub">45° non-recip</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 692. Kerr Shutter ps */
export const Cell692KerrShutter: React.FC = () => {
  const [ps, setPs] = useState(18);
  const onStep = useCallback(() => setPs(prev => stepBoundedWalk(prev, 5, 45)), []);
  const loop = useAutonomousLoop({ id: 692, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={692} label="Kerr Shutter ps" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <rect x="14" y="6" width="18" height="3.5" rx="1" fill="var(--ink)" />
          <rect x="14" y="32.5" width="18" height="3.5" rx="1" fill="var(--ink)" />
          <rect x="15" y="13" width="16" height="16" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
          <line x1="4" y1="21" x2="42" y2="21" stroke="var(--ink)" strokeWidth="1.6" strokeDasharray="3 2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ps} ps</span>
          <span className="spec-sub">n₂ Kerr gate</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 693. Beam Waist µm */
export const Cell693BeamWaist: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const [um, setUm] = useState(32);
  const onStep = useCallback(() => setUm(prev => stepBoundedWalk(prev, 12, 68)), []);
  const loop = useAutonomousLoop({ id: 693, interval: [1550, 2400], onStep });
  const pinch = Math.max(2, Math.round((um / 68) * 10));

  return (
    <SpecimenCell id={693} label="Beam Waist µm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <defs>
            <linearGradient id={`bw-${uid}`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.2" />
              <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.7" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path d={`M 6 3 Q 52 ${15 - pinch} 98 3 L 98 27 Q 52 ${15 + pinch} 6 27 Z`} fill={`url(#bw-${uid})`} stroke="var(--accent)" strokeWidth="1.4" />
          <line x1="52" y1={15 - pinch} x2="52" y2={15 + pinch} stroke="var(--ink)" strokeWidth="1.4" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">w₀ {um}µm</span>
          <span className="spec-sub">TEM₀₀ focus</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 694. Cube Splitter */
export const Cell694CubeSplitter: React.FC = () => {
  const [pct, setPct] = useState(50);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 20, 80)), []);
  const loop = useAutonomousLoop({ id: 694, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={694} label="Cube Splitter" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <rect x="13" y="10" width="20" height="20" rx="1.5" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="13" y1="30" x2="33" y2="10" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="4" y1="20" x2="23" y2="20" stroke="var(--accent)" strokeWidth="2.4" />
          <line x1="23" y1="20" x2="42" y2="20" stroke="var(--accent)" strokeWidth={1 + (pct / 100) * 1.8} />
          <line x1="23" y1="20" x2="23" y2="39" stroke="var(--accent)" strokeWidth={1 + ((100 - pct) / 100) * 1.8} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{pct}:{100 - pct}</span>
          <span className="spec-sub">T / R cube</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 695. Raman Shift cm⁻¹ */
export const Cell695RamanShift: React.FC = () => {
  const [cm, setCm] = useState(1582);
  const onStep = useCallback(() => setCm(prev => stepBoundedWalk(prev, 520, 2950)), []);
  const loop = useAutonomousLoop({ id: 695, interval: [1600, 2500], onStep });
  const pk = 22 + Math.round(((cm - 520) / 2430) * 64);

  return (
    <SpecimenCell id={695} label="Raman Shift cm⁻¹" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="25" x2="98" y2="25" stroke="var(--line)" strokeWidth="1" />
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.7"
            strokeLinejoin="round"
            points={`6,25 14,25 16,6 18,25 ${pk - 5},25 ${pk},9 ${pk + 5},25 98,25`}
          />
          <circle cx={pk} cy="9" r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{cm}</span>
          <span className="spec-sub">Stokes cm⁻¹</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 696. Hologram Phase */
export const Cell696HologramPhase: React.FC = () => {
  const [radPi, setRadPi] = useState(0.5);
  const onStep = useCallback(() => setRadPi(prev => Number((stepBoundedWalk(Math.round(prev * 10), 1, 19) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 696, interval: [1550, 2400], onStep });
  const shift = radPi * 4;

  return (
    <SpecimenCell id={696} label="Hologram Phase" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="4" width="34" height="34" rx="4" fill="var(--track)" opacity="0.22" stroke="var(--ink)" strokeWidth="1.2" />
          {[0, 1, 2, 3, 4].map(i => (
            <path key={i} d={`M 6 ${8 + i * 6} Q 21 ${4 + i * 6 + shift} 36 ${8 + i * 6}`} fill="none" stroke={i % 2 === 0 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.35" strokeLinecap="round" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{radPi.toFixed(1)}π</span>
          <span className="spec-sub">Δφ fringe</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 697. Optical Tweezer */
export const Cell697OpticalTweezer: React.FC = () => {
  const [pn, setPn] = useState(18);
  const onStep = useCallback(() => setPn(prev => stepBoundedWalk(prev, 4, 42)), []);
  const loop = useAutonomousLoop({ id: 697, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={697} label="Optical Tweezer" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <polygon points="8,5 36,5 22,21" fill="var(--accent-soft)" opacity="0.7" />
          <polygon points="8,37 36,37 22,21" fill="var(--accent-soft)" opacity="0.7" />
          <line x1="8" y1="5" x2="36" y2="37" stroke="var(--accent)" strokeWidth="1.2" />
          <line x1="36" y1="5" x2="8" y2="37" stroke="var(--accent)" strokeWidth="1.2" />
          <circle cx="22" cy="21" r={4 + (pn / 42) * 2.5} fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.6" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{pn} pN</span>
          <span className="spec-sub">gradient trap</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 698. Dichroic Split */
export const Cell698DichroicSplit: React.FC = () => {
  const [cutoff, setCutoff] = useState(550);
  const onStep = useCallback(() => setCutoff(prev => stepBoundedWalk(Math.round(prev / 10), 45, 68) * 10), []);
  const loop = useAutonomousLoop({ id: 698, interval: [1600, 2500], onStep });
  const xEdge = 16 + Math.round(((cutoff - 450) / 230) * 72);

  return (
    <SpecimenCell id={698} label="Dichroic Split" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="25" x2="98" y2="25" stroke="var(--line)" strokeWidth="1" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" points={`6,24 ${xEdge - 4},24 ${xEdge + 4},6 98,6`} />
          <line x1={xEdge} y1="4" x2={xEdge} y2="26" stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{cutoff}nm</span>
          <span className="spec-sub">longpass edge</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 699. Rayleigh λ⁻⁴ */
export const Cell699RayleighScatter: React.FC = () => {
  const [nm, setNm] = useState(450);
  const onStep = useCallback(() => setNm(prev => stepBoundedWalk(Math.round(prev / 10), 40, 70) * 10), []);
  const loop = useAutonomousLoop({ id: 699, interval: [1650, 2550], onStep });
  const ratio = Math.pow(550 / nm, 4).toFixed(1);

  return (
    <SpecimenCell id={699} label="Rayleigh λ⁻⁴" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <line x1="4" y1="21" x2="21" y2="21" stroke="var(--ink)" strokeWidth="2" />
          <line x1="25" y1="21" x2="42" y2="21" stroke="var(--ink)" strokeWidth="1.2" opacity="0.5" />
          {[-65, -30, 30, 65, 130, -130].map((a, i) => {
            const rad = (a * Math.PI) / 180;
            const len = Math.min(16, 6 + Number(ratio) * 2.4);
            return <line key={i} x1="23" y1="21" x2={23 + len * Math.cos(rad)} y2={21 + len * Math.sin(rad)} stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />;
          })}
          <circle cx="23" cy="21" r="3" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ratio}×</span>
          <span className="spec-sub">at {nm} nm</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 700. Speckle Grain µm */
export const Cell700SpeckleGrain: React.FC = () => {
  const [um, setUm] = useState(14);
  const onStep = useCallback(() => setUm(prev => stepBoundedWalk(prev, 5, 32)), []);
  const loop = useAutonomousLoop({ id: 700, interval: [1550, 2400], onStep });
  const rScale = 0.7 + (um / 32) * 1.1;

  return (
    <SpecimenCell id={700} label="Speckle Grain µm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="4" width="34" height="34" rx="5" fill="var(--track)" opacity="0.25" stroke="var(--ink)" strokeWidth="1.2" />
          {[
            [11, 11, 2.2], [20, 10, 1.6], [30, 13, 2.5], [13, 21, 2.8],
            [23, 20, 2.0], [31, 24, 1.7], [11, 31, 1.9], [21, 30, 2.6], [30, 32, 2.1]
          ].map(([cx, cy, r], i) => (
            <circle key={i} cx={cx} cy={cy} r={r * rScale} fill="var(--accent)" opacity={i % 2 === 0 ? 0.9 : 0.55} />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{um} µm</span>
          <span className="spec-sub">laser grain</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 701. Chromatic Focus */
export const Cell701ChromaticFocus: React.FC = () => {
  const [shift, setShift] = useState(0.8);
  const onStep = useCallback(() => setShift(prev => Number((stepBoundedWalk(Math.round(prev * 10), 1, 18) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 701, interval: [1550, 2400], onStep });
  const dx = Math.round(shift * 14);

  return (
    <SpecimenCell id={701} label="Chromatic Focus" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <ellipse cx="22" cy="15" rx="3.5" ry="11" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.4" />
          <polyline points={`6,7 22,7 ${64},15 22,23 6,23`} fill="none" stroke="var(--green)" strokeWidth="1.3" />
          <polyline points={`6,10 22,10 ${64 + dx},15 22,20 6,20`} fill="none" stroke="var(--accent)" strokeWidth="1.4" />
          <circle cx="64" cy="15" r="2" fill="var(--green)" />
          <circle cx={64 + dx} cy="15" r="2" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Δ{shift.toFixed(1)}mm</span>
          <span className="spec-sub">R/B focal lag</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 702. Photodiode µA */
export const Cell702Photodiode: React.FC = () => {
  const [ua, setUa] = useState(412);
  const onStep = useCallback(() => setUa(prev => stepBoundedWalk(prev, 60, 880)), []);
  const loop = useAutonomousLoop({ id: 702, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={702} label="Photodiode µA" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <line x1="6" y1="25" x2="40" y2="25" stroke="var(--ink)" strokeWidth="1.5" />
          <polygon points="16,17 16,33 30,25" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="30" y1="17" x2="30" y2="33" stroke="var(--ink)" strokeWidth="2" />
          <line x1="15" y1="5" x2="21" y2="12" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="23" y1="5" x2="29" y2="12" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ua} µA</span>
          <span className="spec-sub">Si PIN diode</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 703. Acousto-Optic MHz */
export const Cell703AcoustoOptic: React.FC = () => {
  const [mhz, setMhz] = useState(80);
  const onStep = useCallback(() => setMhz(prev => stepBoundedWalk(prev, 40, 200)), []);
  const loop = useAutonomousLoop({ id: 703, interval: [1550, 2450], onStep });
  const defl = 4 + Math.round((mhz / 200) * 10);

  return (
    <SpecimenCell id={703} label="Acousto-Optic MHz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="34" y="6" width="28" height="18" rx="2" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.3" />
          {[10, 14, 18, 22].map(y => (
            <line key={y} x1="37" y1={y} x2="59" y2={y} stroke="var(--muted)" strokeWidth="0.8" strokeDasharray="2 2" />
          ))}
          <line x1="6" y1="15" x2="96" y2="15" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="48" y1="15" x2="96" y2={15 - defl} stroke="var(--accent)" strokeWidth="1.9" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{mhz} MHz</span>
          <span className="spec-sub">AOM Bragg RF</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 704. Frequency Comb */
export const Cell704FrequencyComb: React.FC = () => {
  const [teeth, setTeeth] = useState(7);
  const onStep = useCallback(() => setTeeth(prev => stepBoundedWalk(prev, 5, 11)), []);
  const loop = useAutonomousLoop({ id: 704, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={704} label="Frequency Comb" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="25" x2="98" y2="25" stroke="var(--line)" strokeWidth="1" />
          {Array.from({ length: teeth }, (_, i) => {
            const x = 52 + (i - (teeth - 1) / 2) * 8;
            const d = Math.abs(i - (teeth - 1) / 2);
            const h = Math.max(6, 20 - d * 2.2);
            return <line key={i} x1={x} y1="25" x2={x} y2={25 - h} stroke={d === 0 ? 'var(--ink)' : 'var(--accent)'} strokeWidth="2" strokeLinecap="round" />;
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{teeth}</span>
          <span className="spec-sub">mode teeth</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 705. Corner Cube 180° */
export const Cell705CornerCube: React.FC = () => {
  const [offset, setOffset] = useState(12);
  const onStep = useCallback(() => setOffset(prev => stepBoundedWalk(prev, 4, 20)), []);
  const loop = useAutonomousLoop({ id: 705, interval: [1550, 2400], onStep });
  const dy = offset * 0.48;

  return (
    <SpecimenCell id={705} label="Corner Cube 180°" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <polyline points="24,5 39,21 24,37" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
          <polyline points={`5,${21 - dy} 31,${21 - dy} 31,${21 + dy} 5,${21 + dy}`} fill="none" stroke="var(--accent)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points={`9,${21 + dy - 3} 5,${21 + dy} 9,${21 + dy + 3}`} fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">±{offset}</span>
          <span className="spec-sub">retro 180°</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 706. Evanescent Tail */
export const Cell706EvanescentTail: React.FC = () => {
  const [nm, setNm] = useState(180);
  const onStep = useCallback(() => setNm(prev => stepBoundedWalk(prev, 60, 320)), []);
  const loop = useAutonomousLoop({ id: 706, interval: [1600, 2500], onStep });
  const tail = 34 + Math.round((nm / 320) * 52);

  return (
    <SpecimenCell id={706} label="Evanescent Tail" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="4" width="22" height="22" rx="1.5" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.1" />
          <line x1="28" y1="25" x2="98" y2="25" stroke="var(--line)" strokeWidth="1" />
          <path d={`M 28 6 Q ${28 + tail * 0.35} 23 ${tail} 25 L 98 25`} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{nm} nm</span>
          <span className="spec-sub">1/e TIR decay</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 707. Airy Disk Ring */
export const Cell707AiryDiskRing: React.FC = () => {
  const [um, setUm] = useState(2.4);
  const onStep = useCallback(() => setUm(prev => Number((stepBoundedWalk(Math.round(prev * 10), 11, 48) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 707, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={707} label="Airy Disk Ring" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r={10 + um * 1.4} fill="none" stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 2" opacity="0.55" />
          <circle cx="21" cy="21" r={7 + um * 1.1} fill="none" stroke="var(--accent)" strokeWidth="1.2" opacity="0.7" />
          <circle cx="21" cy="21" r={3 + um * 0.9} fill="var(--accent)" style={{ transition: 'r 0.35s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{um.toFixed(1)}µm</span>
          <span className="spec-sub">1.22λf/D</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 708. Stokes Glow nm */
export const Cell708StokesGlow: React.FC = () => {
  const [shift, setShift] = useState(74);
  const onStep = useCallback(() => setShift(prev => stepBoundedWalk(prev, 25, 145)), []);
  const loop = useAutonomousLoop({ id: 708, interval: [1550, 2400], onStep });
  const gap = 12 + Math.round((shift / 145) * 34);

  return (
    <SpecimenCell id={708} label="Stokes Glow nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="25" x2="98" y2="25" stroke="var(--line)" strokeWidth="1" />
          <path d="M 10 25 Q 24 4 38 25" fill="var(--track)" opacity="0.35" stroke="var(--ink)" strokeWidth="1.4" />
          <path d={`M ${24 + gap - 14} 25 Q ${24 + gap} 5 ${24 + gap + 14} 25`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
          <line x1="24" y1="6" x2={24 + gap} y2="6" stroke="var(--ink)" strokeWidth="1.1" strokeDasharray="2 1" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ color: 'var(--accent)' }}>+{shift} nm</span>
          <span className="spec-sub">ex→em shift</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 709. Waveplate λ/4 */
export const Cell709Waveplate: React.FC = () => {
  const [deg, setDeg] = useState(45);
  const onStep = useCallback(() => setDeg(d => (d + 45) % 180), []);
  const loop = useAutonomousLoop({ id: 709, interval: [1450, 2250], onStep });
  const isCirc = deg === 45 || deg === 135;

  return (
    <SpecimenCell id={709} label="Waveplate λ/4" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <rect x="17" y="6" width="10" height="30" rx="2" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="19" y1="21" x2="25" y2="21" transform={`rotate(${deg} 22 21)`} stroke="var(--accent)" strokeWidth="1.8" />
          {isCirc ? (
            <circle cx="36" cy="21" r="6" fill="none" stroke="var(--accent)" strokeWidth="1.7" strokeDasharray="6 2" />
          ) : (
            <line x1="36" y1="12" x2="36" y2="30" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          )}
          <line x1="4" y1="21" x2="17" y2="21" stroke="var(--ink)" strokeWidth="1.6" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{isCirc ? 'Circ' : 'Linear'}</span>
          <span className="spec-sub">axis {deg}°</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 710. Dynode Cascade */
export const Cell710DynodeCascade: React.FC = () => {
  const [stages, setStages] = useState(6);
  const onStep = useCallback(() => setStages(s => (s >= 10 ? 3 : s + 1)), []);
  const loop = useAutonomousLoop({ id: 710, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={710} label="Dynode Cascade" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <polyline fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinejoin="round" points="8,14 22,22 36,8 50,22 64,8 78,22 94,10" />
          {[22, 36, 50, 64, 78].map((x, i) => (
            <line key={x} x1={x - 4} y1={i % 2 === 0 ? 24 : 6} x2={x + 4} y2={i % 2 === 0 ? 24 : 6} stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">4^{stages} e⁻</span>
          <span className="spec-sub">PMT {stages} stg</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
