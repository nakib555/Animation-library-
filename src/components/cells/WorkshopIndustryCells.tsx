import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 441. CNC GANTRY XY ==================== */
export const Cell441CNCGantry: React.FC = () => {
  const [pos, setPos] = useState<[number, number]>([28, 20]);
  const onStep = useCallback(() => setPos(([px, py]) => [stepBoundedWalk(px, 8, 42, 6), stepBoundedWalk(py, 8, 36, 5)]), []);
  const loop = useAutonomousLoop({ id: 441, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={441} label="CNC Gantry XY" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 44" width="46" height="40" className="spec-svg" aria-hidden="true">
          <rect x="4" y="4" width="42" height="36" rx="2.5" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="18" y1="4" x2="18" y2="40" stroke="var(--line)" strokeWidth="0.7" strokeDasharray="2 2" opacity="0.55" />
          <line x1="32" y1="4" x2="32" y2="40" stroke="var(--line)" strokeWidth="0.7" strokeDasharray="2 2" opacity="0.55" />
          <line x1={pos[0]} y1="4" x2={pos[0]} y2="40" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="4" y1={pos[1]} x2="46" y2={pos[1]} stroke="var(--muted)" strokeWidth="1.2" />
          <circle cx={pos[0]} cy={pos[1]} r="6" fill="var(--accent-soft)" />
          <circle cx={pos[0]} cy={pos[1]} r="3.4" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{pos[0]},{pos[1]}</span>
          <span className="spec-sub">G01 mm</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 442. 3D LAYER SLICE ==================== */
export const Cell442LayerSlice: React.FC = () => {
  const [layer, setLayer] = useState(5);
  const onStep = useCallback(() => setLayer(p => (p >= 9 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 442, interval: [1200, 1950], onStep });
  const topY = 36 - (layer - 1) * 3.5;

  return (
    <SpecimenCell id={442} label="3D Layer Slice" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 46" width="44" height="42" className="spec-svg" aria-hidden="true">
          <rect x="6" y="40" width="36" height="3" rx="1" fill="var(--muted)" />
          {Array.from({ length: layer }, (_, i) => (
            <rect key={i} x={11 + Math.floor(i / 3) * 2} y={36 - i * 3.5} width={26 - Math.floor(i / 3) * 4} height="2.6" rx="1" fill={i === layer - 1 ? 'var(--accent)' : 'var(--ink)'} />
          ))}
          <polygon points={`21,${Math.max(2, topY - 7)} 27,${Math.max(2, topY - 7)} 24,${Math.max(5, topY - 1)}`} fill="var(--accent-2)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">L{layer * 20}</span>
          <span className="spec-sub">0.2mm Z</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 443. LOOM SHUTTLE ==================== */
export const Cell443LoomShuttle: React.FC = () => {
  const [pick, setPick] = useState(24);
  const [dir, setDir] = useState<1 | -1>(1);
  const onStep = useCallback(() => {
    setPick(p => (p >= 99 ? 10 : p + 1));
    setDir(d => (d === 1 ? -1 : 1));
  }, []);
  const loop = useAutonomousLoop({ id: 443, interval: [1100, 1750], onStep });

  return (
    <SpecimenCell id={443} label="Loom Shuttle" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <svg viewBox="0 0 92 30" width="88" height="28" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="15" x2="86" y2="15" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          {Array.from({ length: 11 }, (_, i) => (
            <line key={i} x1={8 + i * 7.6} y1="4" x2={8 + i * 7.6} y2="26" stroke="var(--track)" strokeWidth="1.5" strokeLinecap="round" />
          ))}
          <ellipse
            cx="20"
            cy="15"
            rx="9"
            ry="4"
            fill="var(--accent)"
            style={{
              transform: `translateX(${dir === 1 ? 52 : 0}px)`,
              transition: `transform ${0.42 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          />
        </svg>
        <span className="spec-sub">pick #{pick}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 444. POTTERY WALL MM ==================== */
export const Cell444PotteryWall: React.FC = () => {
  const [mm, setMm] = useState(7);
  const onStep = useCallback(() => setMm(prev => stepBoundedWalk(prev, 4, 14)), []);
  const loop = useAutonomousLoop({ id: 444, interval: [1750, 2750], onStep });
  const w = Math.max(2, Math.round(mm * 0.6));

  return (
    <SpecimenCell id={444} label="Pottery Wall mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 46" width="44" height="42" className="spec-svg" aria-hidden="true">
          <rect x="6" y="40" width="36" height="3" rx="1.5" fill="var(--ink)" />
          <path d="M 11 8 Q 7 24 15 39 L 33 39 Q 41 24 37 8 Z" fill="var(--accent-soft)" opacity="0.55" />
          <path d="M 11 8 Q 7 24 15 39 L 33 39 Q 41 24 37 8" fill="none" stroke="var(--accent)" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
          <line x1="11" y1="8" x2="37" y2="8" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{mm}mm</span>
          <span className="spec-sub">caliper</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 445. LASER KERF W ==================== */
export const Cell445LaserKerf: React.FC = () => {
  const [watts, setWatts] = useState(65);
  const onStep = useCallback(() => setWatts(prev => stepBoundedWalk(prev, 25, 130)), []);
  const loop = useAutonomousLoop({ id: 445, interval: [1650, 2600], onStep });
  const cut = Math.round((watts / 130) * 70);

  return (
    <SpecimenCell id={445} label="Laser Kerf W" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <line x1="10" y1="26" x2="82" y2="26" stroke="var(--track)" strokeWidth="4" strokeLinecap="round" />
          <line x1="10" y1="26" x2={10 + cut} y2="26" stroke="var(--ink)" strokeWidth="4" strokeLinecap="round" />
          <line x1={10 + cut} y1="4" x2={10 + cut} y2="26" stroke="var(--accent)" strokeWidth="2" />
          <circle cx={10 + cut} cy="26" r="3" fill="var(--accent-2)" />
        </svg>
        <span className="roman-sub">{watts} W beam</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 446. HYDRAULIC PRESS ==================== */
export const Cell446HydraulicPress: React.FC = () => {
  const [tons, setTons] = useState(12);
  const onStep = useCallback(() => setTons(prev => stepBoundedWalk(prev, 4, 24)), []);
  const loop = useAutonomousLoop({ id: 446, interval: [1750, 2750], onStep });
  const h = Math.max(4, 18 - Math.round((tons / 24) * 14));

  return (
    <SpecimenCell id={446} label="Hydraulic Press" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 46" width="44" height="42" className="spec-svg" aria-hidden="true">
          <line x1="7" y1="6" x2="7" y2="38" stroke="var(--muted)" strokeWidth="1.5" />
          <line x1="41" y1="6" x2="41" y2="38" stroke="var(--muted)" strokeWidth="1.5" />
          <line x1="24" y1="4" x2="24" y2={30 - h} stroke="var(--ink)" strokeWidth="3" style={{ transition: 'all 0.45s ease' }} />
          <rect x="6" y="37" width="36" height="5" rx="1" fill="var(--ink)" />
          <rect x="14" y={37 - h} width="20" height={h} rx="1" fill="var(--accent-2)" style={{ transition: 'all 0.45s ease' }} />
          <rect x="10" y={31 - h} width="28" height="6" rx="1" fill="var(--accent)" style={{ transition: 'all 0.45s ease' }} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{tons}T</span>
          <span className="spec-sub">ram force</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 447. LATHE 3-JAW MM ==================== */
export const Cell447Lathe3Jaw: React.FC = () => {
  const [dia, setDia] = useState(24);
  const onStep = useCallback(() => setDia(prev => stepBoundedWalk(prev, 10, 36)), []);
  const loop = useAutonomousLoop({ id: 447, interval: [1750, 2750], onStep });
  const r = Math.max(4, Math.round((dia / 36) * 14));

  return (
    <SpecimenCell id={447} label="Lathe 3-Jaw mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="none" stroke="var(--track)" strokeWidth="2.5" />
          <circle cx="24" cy="24" r={r} fill="var(--accent-2)" opacity="0.55" stroke="var(--ink)" strokeWidth="1.5" />
          {[0, 120, 240].map(a => {
            const rad = ((a - 90) * Math.PI) / 180;
            const x1 = 24 + Math.cos(rad) * (r + 1);
            const y1 = 24 + Math.sin(rad) * (r + 1);
            const x2 = 24 + Math.cos(rad) * 19;
            const y2 = 24 + Math.sin(rad) * 19;
            return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round" />;
          })}
          <circle cx="24" cy="24" r="2" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">Ø{dia}</span>
          <span className="spec-sub">chuck mm</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 448. KILN PYROMETRIC ==================== */
export const Cell448KilnPyrometric: React.FC = () => {
  const [cone, setCone] = useState(6);
  const onStep = useCallback(() => setCone(p => stepBoundedWalk(p, 1, 10)), []);
  const loop = useAutonomousLoop({ id: 448, interval: [1750, 2750], onStep });
  const bend = Math.round((cone / 10) * 55);

  return (
    <SpecimenCell id={448} label="Kiln Pyrometric" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 22 8 A 26 26 0 0 1 44 26" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="22" y1="34" x2="22" y2="8" stroke="var(--track)" strokeWidth="1" />
          <rect x="7" y="34" width="32" height="6" rx="1.5" fill="var(--ink)" />
          <g transform={`translate(22 34) rotate(${bend})`} style={{ transition: 'transform 0.5s ease' }}>
            <polygon points="-4,0 0,-26 4,0" fill="var(--accent)" stroke="var(--ink)" strokeWidth="0.9" />
          </g>
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">Δ0{cone}</span>
          <span className="spec-sub">witness</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 449. SILKSCREEN PASS ==================== */
export const Cell449SilkscreenPass: React.FC = () => {
  const [pass, setPass] = useState(2);
  const onStep = useCallback(() => setPass(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 449, interval: [1550, 2400], onStep });
  const colors = ['var(--accent)', 'var(--accent-2)', 'var(--muted)', 'var(--green)'];

  return (
    <SpecimenCell id={449} label="Silkscreen Pass" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <rect x="4" y="4" width="38" height="38" rx="3" fill="none" stroke="var(--line)" strokeWidth="1.1" />
          <line x1="4" y1="9" x2="9" y2="9" stroke="var(--muted)" strokeWidth="1" />
          <line x1="9" y1="4" x2="9" y2="9" stroke="var(--muted)" strokeWidth="1" />
          {Array.from({ length: pass }, (_, i) => (
            <circle key={i} cx={16 + i * 4.2} cy={16 + i * 4.2} r="9" fill={colors[i]} opacity="0.62" />
          ))}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{pass}/4 ink</span>
          <span className="spec-sub">register</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 450. FOUNDRY LADLE ==================== */
export const Cell450FoundryLadle: React.FC = () => {
  const [degC, setDegC] = useState(1420);
  const onStep = useCallback(() => setDegC(prev => stepBoundedWalk(prev, 1180, 1560)), []);
  const loop = useAutonomousLoop({ id: 450, interval: [1800, 2850], onStep });
  const tilt = degC > 1380 ? 35 : 8;

  return (
    <SpecimenCell id={450} label="Foundry Ladle" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 46" width="46" height="42" className="spec-svg" aria-hidden="true">
          <line x1="22" y1="4" x2="22" y2="18" stroke="var(--muted)" strokeWidth="1.5" />
          <g transform={`rotate(${tilt} 22 18)`} style={{ transition: 'transform 0.5s ease' }}>
            <path d="M 10 10 L 30 10 L 28 24 L 12 24 Z" fill="var(--ink)" />
            <rect x="12" y="13" width="16" height="4.5" rx="1" fill="var(--accent)" />
          </g>
          <circle cx="22" cy="18" r="2.2" fill="var(--accent-2)" />
          {tilt > 20 && (
            <g>
              <line x1="34" y1="22" x2="34" y2="41" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
              <circle cx="31" cy="40" r="1.4" fill="var(--accent-2)" />
              <circle cx="37" cy="41" r="1.3" fill="var(--accent)" />
            </g>
          )}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{degC}°</span>
          <span className="spec-sub">{tilt > 20 ? 'pouring' : 'holding'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 451. 2-DOF ARM JOINT ==================== */
export const Cell451ArmJoint: React.FC = () => {
  const [a1, setA1] = useState(-35);
  const [a2, setA2] = useState(50);
  const onStep = useCallback(() => {
    setA1(prev => stepBoundedWalk(prev, -70, 10));
    setA2(prev => stepBoundedWalk(prev, 20, 95));
  }, []);
  const loop = useAutonomousLoop({ id: 451, interval: [1650, 2600], onStep });
  const r1 = ((a1 - 90) * Math.PI) / 180;
  const x1 = 22 + Math.cos(r1) * 16;
  const y1 = 38 + Math.sin(r1) * 16;
  const r2 = ((a1 + a2 - 90) * Math.PI) / 180;
  const x2 = x1 + Math.cos(r2) * 14;
  const y2 = y1 + Math.sin(r2) * 14;

  return (
    <SpecimenCell id={451} label="2-DOF Arm Joint" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 44" width="44" height="40" aria-hidden="true">
          <rect x="14" y="38" width="16" height="4" fill="var(--ink)" />
          <line x1="22" y1="38" x2={x1} y2={y1} stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" />
          <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
          <circle cx={x1} cy={y1} r="2.8" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.4" />
        </svg>
        <span className="gauge-val">{a2}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 452. MICROMETER DRUM ==================== */
export const Cell452MicrometerDrum: React.FC = () => {
  const [ticks, setTicks] = useState(25);
  const onStep = useCallback(() => setTicks(prev => stepBoundedWalk(prev, 5, 49)), []);
  const loop = useAutonomousLoop({ id: 452, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={452} label="Micrometer Drum" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <svg viewBox="0 0 98 36" width="92" height="34" className="spec-svg" aria-hidden="true">
          <rect x="6" y="14" width="14" height="8" rx="1" fill="var(--muted)" />
          <rect x="20" y="11" width="30" height="14" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          {[24, 30, 36, 42].map(x => (
            <line key={x} x1={x} y1="11" x2={x} y2="16" stroke="var(--ink)" strokeWidth="1" />
          ))}
          <rect x="50" y="7" width="40" height="22" rx="2.5" fill="var(--ink)" />
          {[-2, -1, 0, 1, 2].map(d => (
            <line key={d} x1="52" y1={18 + d * 4} x2="64" y2={18 + d * 4} stroke={d === 0 ? 'var(--accent)' : 'var(--cell-bg)'} strokeWidth={d === 0 ? 2 : 1} />
          ))}
          <line x1="78" y1="9" x2="78" y2="27" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{(ticks * 0.01 + 5).toFixed(2)} mm</span>
          <span className="spec-sub">thimble</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 453. WATERJET PSI ==================== */
export const Cell453WaterjetPSI: React.FC = () => {
  const [kpsi, setKpsi] = useState(55);
  const onStep = useCallback(() => setKpsi(prev => stepBoundedWalk(prev, 30, 87)), []);
  const loop = useAutonomousLoop({ id: 453, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={453} label="Waterjet PSI" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 46" width="38" height="42" className="spec-svg" aria-hidden="true">
          <polygon points="13,4 29,4 23,18 19,18" fill="var(--ink)" />
          <line x1="21" y1="18" x2="21" y2="39" stroke="var(--accent-2)" strokeWidth={1.4 + Math.round((kpsi / 87) * 2.2)} strokeLinecap="round" />
          <rect x="6" y="34" width="12" height="5" rx="1" fill="var(--track)" stroke="var(--ink)" strokeWidth="0.9" />
          <rect x="24" y="34" width="12" height="5" rx="1" fill="var(--track)" stroke="var(--ink)" strokeWidth="0.9" />
          <circle cx="17" cy="41" r="1.4" fill="var(--accent-2)" />
          <circle cx="25" cy="41" r="1.4" fill="var(--accent-2)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{kpsi}k</span>
          <span className="spec-sub">PSI garnet</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 454. SOLAR TRACKER ==================== */
export const Cell454SolarTracker: React.FC = () => {
  const [deg, setDeg] = useState(-25);
  const onStep = useCallback(() => setDeg(p => (p >= 45 ? -45 : p + 15)), []);
  const loop = useAutonomousLoop({ id: 454, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={454} label="Solar Tracker" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 46" width="46" height="42" className="spec-svg" aria-hidden="true">
          <path d="M 10 24 A 15 15 0 0 1 40 24" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <rect x="15" y="39" width="20" height="3.5" rx="1" fill="var(--muted)" />
          <line x1="25" y1="24" x2="25" y2="39" stroke="var(--ink)" strokeWidth="2.6" />
          <g transform={`rotate(${deg} 25 24)`} style={{ transition: 'transform 0.5s ease' }}>
            <rect x="6" y="20.5" width="38" height="6.5" rx="1.2" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.2" />
            <line x1="18" y1="20.5" x2="18" y2="27" stroke="var(--cell-bg)" strokeWidth="0.9" opacity="0.7" />
            <line x1="32" y1="20.5" x2="32" y2="27" stroke="var(--cell-bg)" strokeWidth="0.9" opacity="0.7" />
          </g>
          <circle cx="25" cy="24" r="2.2" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{deg > 0 ? `+${deg}` : deg}°</span>
          <span className="spec-sub">tilt axis</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 455. BOILER GLASS ==================== */
export const Cell455BoilerGlass: React.FC = () => {
  const [level, setLevel] = useState(62);
  const onStep = useCallback(() => setLevel(prev => stepBoundedWalk(prev, 25, 88)), []);
  const loop = useAutonomousLoop({ id: 455, interval: [1750, 2750], onStep });
  const h = Math.round((level / 100) * 28);

  return (
    <SpecimenCell id={455} label="Boiler Glass" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 38 46" width="34" height="42" className="spec-svg" aria-hidden="true">
          <rect x="9" y="4" width="20" height="4" rx="1" fill="var(--muted)" />
          <rect x="9" y="38" width="20" height="4" rx="1" fill="var(--muted)" />
          <rect x="13" y="8" width="12" height="30" rx="3" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <rect x="14.5" y={36 - h} width="9" height={h} rx="1.5" fill={level < 35 ? 'var(--accent)' : 'var(--accent-2)'} style={{ transition: 'all 0.45s ease' }} />
          <line x1="9" y1="26" x2="13" y2="26" stroke="var(--accent)" strokeWidth="1.2" />
          <line x1="9" y1="15" x2="13" y2="15" stroke="var(--muted)" strokeWidth="1" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md" style={{ color: level < 35 ? 'var(--accent)' : 'var(--ink)' }}>{level}%</span>
          <span className="spec-sub">sight lvl</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 456. VALVE MANIFOLD ==================== */
export const Cell456ValveManifold: React.FC = () => {
  const [mask, setMask] = useState(5); // 3 bits
  const onStep = useCallback(() => setMask(p => stepBoundedWalk(p, 1, 7)), []);
  const loop = useAutonomousLoop({ id: 456, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={456} label="Valve Manifold" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 96 34" width="90" height="32" className="spec-svg" aria-hidden="true">
          <line x1="8" y1="17" x2="88" y2="17" stroke="var(--track)" strokeWidth="4" strokeLinecap="round" />
          {[0, 1, 2].map(b => {
            const on = (mask & (1 << b)) !== 0;
            const cx = 20 + b * 28;
            return (
              <g key={b}>
                <circle cx={cx} cy="17" r="11" fill={on ? 'var(--green)' : 'var(--cell-bg)'} stroke="var(--ink)" strokeWidth="1.8" />
                <g transform={`rotate(${on ? 0 : 90} ${cx} 17)`} style={{ transition: 'transform 0.35s ease' }}>
                  <rect x={cx - 6} y="15.2" width="12" height="3.6" rx="1.4" fill={on ? 'var(--accent-ink)' : 'var(--muted)'} />
                </g>
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{mask.toString(2).padStart(3, '0')}</span>
          <span className="spec-sub">manifold</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 457. TIG WELD AMPS ==================== */
export const Cell457TIGWeldAmps: React.FC = () => {
  const [amps, setAmps] = useState(115);
  const onStep = useCallback(() => setAmps(prev => stepBoundedWalk(prev, 60, 185)), []);
  const loop = useAutonomousLoop({ id: 457, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={457} label="TIG Weld Amps" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <polygon points="15,4 31,4 26,20 20,20" fill="var(--ink)" />
          <polygon points="21.5,20 24.5,20 23,27" fill="var(--muted)" />
          <line x1="6" y1="38" x2="40" y2="38" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="23" cy="31" r={4.5 + Math.round((amps / 185) * 6.5)} fill="var(--accent-soft)" opacity="0.85" />
          <circle cx="23" cy="31" r="2.8" fill="var(--accent-2)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{amps}A</span>
          <span className="spec-sub">DCEN arc</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 458. PALLET FORK HZ ==================== */
export const Cell458PalletFork: React.FC = () => {
  const [hz, setHz] = useState(18);
  const onStep = useCallback(() => setHz(prev => stepBoundedWalk(prev, 12, 30)), []);
  const loop = useAutonomousLoop({ id: 458, interval: [1200, 1900], onStep });
  const tipY = hz % 2 === 0 ? 19 : 27;

  return (
    <SpecimenCell id={458} label="Pallet Fork Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 46" width="44" height="42" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="25" r="15" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="3.5 3.5" />
          <circle cx="24" cy="25" r="4" fill="none" stroke="var(--muted)" strokeWidth="1.2" />
          <path d={`M 13 13 L 24 ${tipY} L 35 13`} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="24" cy="11" r="2.2" fill="var(--ink)" />
          <circle cx="13" cy="13" r="1.8" fill="var(--accent-2)" />
          <circle cx="35" cy="13" r="1.8" fill="var(--accent-2)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{hz}Hz</span>
          <span className="spec-sub">impulse</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 459. SIGNATURE STITCH ==================== */
export const Cell459SignatureStitch: React.FC = () => {
  const [sigs, setSigs] = useState(6);
  const onStep = useCallback(() => setSigs(p => stepBoundedWalk(p, 2, 10)), []);
  const loop = useAutonomousLoop({ id: 459, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={459} label="Signature Stitch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <svg viewBox="0 0 92 28" width="88" height="26" className="spec-svg" aria-hidden="true">
          <line x1="12" y1="8" x2={12 + (sigs - 1) * 7.2} y2="8" stroke="var(--accent-2)" strokeWidth="1.3" strokeLinecap="round" />
          <line x1="12" y1="20" x2={12 + (sigs - 1) * 7.2} y2="20" stroke="var(--accent-2)" strokeWidth="1.3" strokeLinecap="round" />
          {Array.from({ length: sigs }, (_, i) => (
            <rect key={i} x={10 + i * 7.2} y="4" width="4.6" height="20" rx="1" fill={i === sigs - 1 ? 'var(--accent)' : 'var(--ink)'} />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{sigs * 16} pp</span>
          <span className="spec-sub">sewn</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 460. SORTER CHUTE ==================== */
export const Cell460SorterChute: React.FC = () => {
  const [bin, setBin] = useState<1 | 2 | 3>(2);
  const onStep = useCallback(() => setBin(p => ((p % 3) + 1) as 1 | 2 | 3), []);
  const loop = useAutonomousLoop({ id: 460, interval: [1450, 2250], onStep });
  const tx = bin === 1 ? 16 : bin === 2 ? 36 : 56;

  return (
    <SpecimenCell id={460} label="Sorter Chute" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <svg viewBox="0 0 74 38" width="70" height="34" className="spec-svg" aria-hidden="true">
          <line x1="16" y1="26" x2="36" y2="5" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="56" y1="26" x2="36" y2="5" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="36" y1="5" x2={tx} y2="26" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" style={{ transition: 'all 0.4s ease' }} />
          <circle cx="36" cy="5" r="2.5" fill="var(--ink)" />
          {[16, 36, 56].map((x, i) => (
            <rect key={i} x={x - 7} y="28" width="14" height="8" rx="1.5" fill={bin === i + 1 ? 'var(--ink)' : 'var(--track)'} />
          ))}
        </svg>
        <span className="spec-sub">Bin #{bin}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 461. VENTURI ΔP KPA ==================== */
export const Cell461VenturiDP: React.FC = () => {
  const [kpa, setKpa] = useState(14);
  const onStep = useCallback(() => setKpa(prev => stepBoundedWalk(prev, 4, 28)), []);
  const loop = useAutonomousLoop({ id: 461, interval: [1750, 2750], onStep });
  const manY = Math.max(4, 15 - Math.round(kpa * 0.35));

  return (
    <SpecimenCell id={461} label="Venturi ΔP kPa" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 62 38" width="56" height="36" className="spec-svg" aria-hidden="true">
          <path d="M 4 10 L 23 16 L 39 16 L 58 10 M 4 30 L 23 24 L 39 24 L 58 30" fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="8" y1="20" x2="54" y2="20" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 2" />
          <rect x="28" y="3" width="6" height="13" rx="1" fill="none" stroke="var(--muted)" strokeWidth="1" />
          <line x1="31" y1="16" x2="31" y2={manY} stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{kpa} kPa</span>
          <span className="spec-sub">throat ΔP</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 462. COIL TURNS RATIO ==================== */
export const Cell462CoilTurnsRatio: React.FC = () => {
  const [turns, setTurns] = useState(5);
  const onStep = useCallback(() => setTurns(p => stepBoundedWalk(p, 2, 8)), []);
  const loop = useAutonomousLoop({ id: 462, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={462} label="Coil Turns Ratio" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 54 36" width="50" height="34" aria-hidden="true">
          <line x1="4" y1="18" x2="50" y2="18" stroke="var(--track)" strokeWidth="4" />
          {Array.from({ length: turns }, (_, i) => (
            <ellipse key={i} cx={10 + i * 5} cy="18" rx="2.4" ry="11" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>1:{turns}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 463. INK ROLLER NIP ==================== */
export const Cell463InkRollerNip: React.FC = () => {
  const [rpm, setRpm] = useState(140);
  const [ang, setAng] = useState(0);
  const onStep = useCallback(() => {
    setRpm(prev => stepBoundedWalk(prev, 90, 220));
    setAng(a => a + 90);
  }, []);
  const loop = useAutonomousLoop({ id: 463, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={463} label="Ink Roller Nip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 46" width="42" height="42" aria-hidden="true">
          <g transform={`rotate(${ang} 16 23)`} style={{ transition: 'transform 0.45s linear' }}>
            <circle cx="16" cy="23" r="10" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
            <line x1="16" y1="13" x2="16" y2="33" stroke="var(--accent)" strokeWidth="1.6" />
          </g>
          <g transform={`rotate(${-ang} 34 23)`} style={{ transition: 'transform 0.45s linear' }}>
            <circle cx="34" cy="23" r="8" fill="none" stroke="var(--ink)" strokeWidth="2" />
            <line x1="34" y1="15" x2="34" y2="31" stroke="var(--accent-2)" strokeWidth="1.6" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{rpm}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 464. CONCRETE SLUMP ==================== */
export const Cell464ConcreteSlump: React.FC = () => {
  const [slump, setSlump] = useState(75);
  const onStep = useCallback(() => setSlump(prev => stepBoundedWalk(prev, 25, 150)), []);
  const loop = useAutonomousLoop({ id: 464, interval: [1800, 2850], onStep });
  const topY = 10 + Math.round((slump / 150) * 18);

  return (
    <SpecimenCell id={464} label="Concrete Slump" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 44" width="46" height="40" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="39" x2="44" y2="39" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
          <polygon points="18,10 32,10 38,39 12,39" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="25" y1="10" x2="25" y2={topY} stroke="var(--accent)" strokeWidth="1.4" />
          <polygon points={`18,${topY} 32,${topY} 39,39 11,39`} fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" style={{ transition: 'all 0.45s ease' }} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{slump}mm</span>
          <span className="spec-sub">cone drop</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 465. FORKLIFT MAST M ==================== */
export const Cell465ForkliftMast: React.FC = () => {
  const [m, setM] = useState(2.8);
  const onStep = useCallback(() => setM(prev => Number((stepBoundedWalk(Math.round(prev * 10), 10, 45) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 465, interval: [1700, 2650], onStep });
  const y = 36 - Math.round((m / 4.5) * 24);

  return (
    <SpecimenCell id={465} label="Forklift Mast m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="41" x2="40" y2="41" stroke="var(--muted)" strokeWidth="1.4" />
          <line x1="12" y1="6" x2="12" y2="41" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
          <path d={`M 12 ${y} L 35 ${y}`} stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" style={{ transition: 'all 0.45s ease' }} />
          <rect x="18" y={y - 8} width="13" height="7" rx="1.2" fill="var(--accent-2)" style={{ transition: 'all 0.45s ease' }} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{m.toFixed(1)}m</span>
          <span className="spec-sub">lift Z</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 466. DIESEL REDLINE ==================== */
export const Cell466DieselRedline: React.FC = () => {
  const [rpm, setRpm] = useState(2100);
  const onStep = useCallback(() => setRpm(prev => stepBoundedWalk(prev, 800, 3400)), []);
  const loop = useAutonomousLoop({ id: 466, interval: [1650, 2550], onStep });
  const pct = Math.max(8, Math.min(100, Math.round(((rpm - 800) / 2600) * 100)));

  return (
    <SpecimenCell id={466} label="Diesel Redline" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <div className="spec-readout-row">
          <span className="spec-readout is-lg" style={{ color: rpm >= 2900 ? 'var(--accent)' : 'var(--ink)' }}>{rpm}</span>
          <span className="spec-sub">RPM</span>
        </div>
        <svg viewBox="0 0 108 18" width="102" height="17" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="96" height="7" rx="3.5" fill="var(--track)" />
          <rect x="83" y="4" width="19" height="7" rx="3" fill="var(--accent)" opacity="0.25" />
          <rect x="6" y="4" width={Math.round((pct / 100) * 96)} height="7" rx="3.5" fill={rpm >= 2900 ? 'var(--accent)' : 'var(--ink)'} style={{ transition: 'width 0.4s ease' }} />
          <line x1="83" y1="2" x2="83" y2="14" stroke="var(--accent)" strokeWidth="1.2" />
        </svg>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 467. GLORY HOLE GATHER ==================== */
export const Cell467GloryHoleGather: React.FC = () => {
  const [degC, setDegC] = useState(1120);
  const onStep = useCallback(() => setDegC(prev => stepBoundedWalk(prev, 920, 1240)), []);
  const loop = useAutonomousLoop({ id: 467, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={467} label="Glory Hole Gather" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 56 40" width="52" height="36" className="spec-svg" aria-hidden="true">
          <circle cx="40" cy="20" r="14" fill="none" stroke="var(--line)" strokeWidth="1.4" strokeDasharray="3 2" />
          <line x1="6" y1="20" x2="34" y2="20" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="41" cy="20" rx="10" ry="7.5" fill="var(--accent)" opacity="0.88" />
          <ellipse cx="39" cy="18" rx="4" ry="2.2" fill="var(--accent-2)" opacity="0.85" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{degC}°</span>
          <span className="spec-sub">molten</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 468. RIP BLADE KERF ==================== */
export const Cell468RipBladeKerf: React.FC = () => {
  const [teeth, setTeeth] = useState(24);
  const [rot, setRot] = useState(0);
  const onStep = useCallback(() => {
    setTeeth(p => (p === 24 ? 40 : p === 40 ? 60 : 24));
    setRot(r => r + 45);
  }, []);
  const loop = useAutonomousLoop({ id: 468, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={468} label="Rip Blade Kerf" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <g transform={`rotate(${rot} 23 23)`} style={{ transition: 'transform 0.5s ease' }}>
            <circle cx="23" cy="23" r="16" fill="none" stroke="var(--ink)" strokeWidth="4" strokeDasharray={teeth === 24 ? '4 4' : teeth === 40 ? '2 2' : '1.5 1.5'} />
            <circle cx="23" cy="23" r="11" fill="none" stroke="var(--line)" strokeWidth="1" />
            <circle cx="23" cy="23" r="4" fill="var(--accent)" />
          </g>
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{teeth}T</span>
          <span className="spec-sub">carbide</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 469. BOOM SAFE LOAD ==================== */
export const Cell469BoomSafeLoad: React.FC = () => {
  const [pct, setPct] = useState(68);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 30, 96)), []);
  const loop = useAutonomousLoop({ id: 469, interval: [1750, 2750], onStep });
  const ang = -25 - Math.round((pct / 100) * 45);
  const rad = (ang * Math.PI) / 180;
  const tipX = 14 + Math.cos(rad) * 32;
  const tipY = 34 + Math.sin(rad) * 32;

  return (
    <SpecimenCell id={469} label="Boom Safe Load" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 46" width="46" height="42" className="spec-svg" aria-hidden="true">
          <path d="M 38 34 A 24 24 0 0 0 21 12" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <rect x="6" y="34" width="15" height="7" rx="1" fill="var(--ink)" />
          <line x1={tipX} y1={tipY} x2={tipX} y2={Math.min(39, tipY + 12)} stroke="var(--muted)" strokeWidth="1.2" />
          <rect x={tipX - 3} y={Math.min(36, tipY + 11)} width="6" height="4.5" rx="1" fill={pct >= 88 ? 'var(--accent)' : 'var(--accent-2)'} />
          <g transform={`translate(14 34) rotate(${ang})`} style={{ transition: 'transform 0.5s ease' }}>
            <rect x="0" y="-2.5" width="32" height="5" rx="1.5" fill={pct >= 88 ? 'var(--accent)' : 'var(--green)'} />
          </g>
          <circle cx="14" cy="34" r="2.2" fill="var(--cell-bg)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md" style={{ color: pct >= 88 ? 'var(--accent)' : 'var(--ink)' }}>{pct}%</span>
          <span className="spec-sub">SWL cap</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 470. TORQUE CLICK N·M ==================== */
export const Cell470TorqueClick: React.FC = () => {
  const [nm, setNm] = useState(42);
  const onStep = useCallback(() => setNm(prev => stepBoundedWalk(prev, 18, 95)), []);
  const loop = useAutonomousLoop({ id: 470, interval: [1700, 2650], onStep });
  const clicked = nm >= 75;
  const ang = -55 + Math.round(((nm - 18) / 77) * 110);

  return (
    <SpecimenCell id={470} label="Torque Click N·m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 8 30 A 18 18 0 0 1 40 30" fill="none" stroke="var(--track)" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M 31 14 A 18 18 0 0 1 40 30" fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" />
          <g transform={`rotate(${ang} 24 30)`} style={{ transition: 'transform 0.4s cubic-bezier(.3,1.3,.4,1)' }}>
            <line x1="24" y1="30" x2="24" y2="10" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="24" cy="11" r="2.2" fill={clicked ? 'var(--accent)' : 'var(--ink)'} />
          </g>
          <circle cx="24" cy="30" r="4" fill="var(--ink)" />
          <circle cx="24" cy="30" r="1.6" fill="var(--cell-bg)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md" style={{ color: clicked ? 'var(--accent)' : 'var(--ink)' }}>{nm} N·m</span>
          <span className="spec-sub">{clicked ? 'CLICK!' : 'tightening'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
