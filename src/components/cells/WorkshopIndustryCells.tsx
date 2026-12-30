import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 50 44" width="46" height="40" aria-hidden="true">
          <rect x="4" y="4" width="42" height="36" rx="2" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1={pos[0]} y1="4" x2={pos[0]} y2="40" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="4" y1={pos[1]} x2="46" y2={pos[1]} stroke="var(--muted)" strokeWidth="1.2" />
          <circle cx={pos[0]} cy={pos[1]} r="4" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{pos[0]},{pos[1]}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 442. 3D LAYER SLICE ==================== */
export const Cell442LayerSlice: React.FC = () => {
  const [layer, setLayer] = useState(5);
  const onStep = useCallback(() => setLayer(p => (p >= 9 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 442, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={442} label="3D Layer Slice" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 44" width="42" height="40" aria-hidden="true">
          {Array.from({ length: layer }, (_, i) => (
            <rect key={i} x={10 + Math.floor(i / 3) * 2} y={36 - i * 3.5} width={26 - Math.floor(i / 3) * 4} height="2.6" rx="1" fill={i === layer - 1 ? 'var(--accent)' : 'var(--ink)'} />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>L{layer * 20}</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 92 30" width="88" height="28" aria-hidden="true">
          {Array.from({ length: 11 }, (_, i) => (
            <line key={i} x1={8 + i * 7.6} y1="4" x2={8 + i * 7.6} y2="26" stroke="var(--track)" strokeWidth="1.5" />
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
        <span className="roman-sub">pick #{pick}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 44" width="42" height="40" aria-hidden="true">
          <path d="M 10 8 Q 6 24 14 38 L 32 38 Q 40 24 36 8" fill="none" stroke="var(--accent)" strokeWidth={w} strokeLinecap="round" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{mm}mm</span>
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
          <line x1={10 + cut} y1="4" x2={10 + cut} y2="26" stroke="#ef4444" strokeWidth="2" />
          <circle cx={10 + cut} cy="26" r="3" fill="#f59e0b" />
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 44" width="42" height="40" aria-hidden="true">
          <rect x="6" y="36" width="34" height="5" fill="var(--ink)" />
          <rect x="14" y={36 - h} width="18" height={h} fill="var(--accent-2)" style={{ transition: 'all 0.45s ease' }} />
          <rect x="10" y={30 - h} width="26" height="6" fill="var(--accent)" style={{ transition: 'all 0.45s ease' }} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{tons}T</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="none" stroke="var(--track)" strokeWidth="2.5" />
          <circle cx="24" cy="24" r={r} fill="var(--accent-2)" opacity="0.55" stroke="var(--ink)" strokeWidth="1.5" />
          {[0, 120, 240].map(a => {
            const rad = ((a - 90) * Math.PI) / 180;
            const x1 = 24 + Math.cos(rad) * (r + 1);
            const y1 = 24 + Math.sin(rad) * (r + 1);
            const x2 = 24 + Math.cos(rad) * 19;
            const y2 = 24 + Math.sin(rad) * 19;
            return <line key={a} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--ink)" strokeWidth="3.5" />;
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>Ø{dia}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 44" width="42" height="40" aria-hidden="true">
          <rect x="8" y="34" width="30" height="6" rx="1" fill="var(--ink)" />
          <g transform={`translate(22 34) rotate(${bend})`} style={{ transition: 'transform 0.5s ease' }}>
            <polygon points="-4,0 0,-26 4,0" fill="var(--accent)" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>Δ0{cone}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 449. SILKSCREEN PASS ==================== */
export const Cell449SilkscreenPass: React.FC = () => {
  const [pass, setPass] = useState(2);
  const onStep = useCallback(() => setPass(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 449, interval: [1550, 2400], onStep });
  const colors = ['var(--accent)', 'var(--accent-2)', '#0ea5e9', 'var(--green)'];

  return (
    <SpecimenCell id={449} label="Silkscreen Pass" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          {Array.from({ length: pass }, (_, i) => (
            <circle key={i} cx={16 + i * 4} cy={16 + i * 4} r="10" fill={colors[i]} opacity="0.6" />
          ))}
        </svg>
        <span className="gauge-val">{pass}/4 ink</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 44" width="44" height="40" aria-hidden="true">
          <g transform={`rotate(${tilt} 22 18)`} style={{ transition: 'transform 0.5s ease' }}>
            <path d="M 10 10 L 30 10 L 28 24 L 12 24 Z" fill="var(--ink)" />
            <rect x="12" y="13" width="16" height="4" fill="#f97316" />
          </g>
          {tilt > 20 && <line x1="34" y1="22" x2="34" y2="40" stroke="#f97316" strokeWidth="3" strokeLinecap="round" />}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{degC}°</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 96 34" width="90" height="32" aria-hidden="true">
          <rect x="6" y="10" width="42" height="14" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <rect x="48" y="6" width="38" height="22" rx="2" fill="var(--ink)" />
          {[-2, -1, 0, 1, 2].map(d => (
            <line key={d} x1="50" y1={17 + d * 4} x2="62" y2={17 + d * 4} stroke="#fff" strokeWidth={d === 0 ? 2 : 1} />
          ))}
        </svg>
        <span className="roman-sub">{(ticks * 0.01 + 5).toFixed(2)} mm</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 44" width="34" height="40" aria-hidden="true">
          <polygon points="12,4 26,4 21,18 17,18" fill="var(--ink)" />
          <line x1="19" y1="18" x2="19" y2="40" stroke="#0ea5e9" strokeWidth={1 + Math.round((kpsi / 87) * 2.5)} />
          <circle cx="19" cy="40" r="3" fill="#38bdf8" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{kpsi}k PSI</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 44" width="44" height="40" aria-hidden="true">
          <line x1="24" y1="24" x2="24" y2="40" stroke="var(--ink)" strokeWidth="2.5" />
          <g transform={`rotate(${deg} 24 24)`} style={{ transition: 'transform 0.5s ease' }}>
            <rect x="6" y="21" width="36" height="6" rx="1" fill="#0ea5e9" stroke="var(--ink)" strokeWidth="1.2" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{deg > 0 ? `+${deg}` : deg}°</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 34 44" width="30" height="40" aria-hidden="true">
          <rect x="11" y="6" width="12" height="32" rx="4" fill="none" stroke="var(--ink)" strokeWidth="2" />
          <rect x="13" y={36 - h} width="8" height={h} rx="2" fill={level < 35 ? '#ef4444' : '#0ea5e9'} style={{ transition: 'all 0.45s ease' }} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{level}%</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 8 }} aria-hidden="true">
          {[0, 1, 2].map(b => {
            const on = (mask & (1 << b)) !== 0;
            return (
              <span
                key={b}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  border: '2px solid var(--ink)',
                  background: on ? 'var(--green)' : 'var(--track)',
                  display: 'grid',
                  placeItems: 'center'
                }}
              >
                <span style={{ width: 12, height: 3, background: '#fff', transform: `rotate(${on ? 0 : 90}deg)`, transition: 'transform 0.35s ease' }} />
              </span>
            );
          })}
        </div>
        <span className="roman-sub">mask {mask.toString(2).padStart(3, '0')}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 44" width="38" height="40" aria-hidden="true">
          <polygon points="15,4 27,4 23,24 19,24" fill="var(--ink)" />
          <circle cx="21" cy="30" r={4 + Math.round((amps / 185) * 6)} fill="#38bdf8" opacity="0.55" />
          <circle cx="21" cy="30" r="2.8" fill="#fff" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{amps}A</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 458. PALLET FORK HZ ==================== */
export const Cell458PalletFork: React.FC = () => {
  const [hz, setHz] = useState(18);
  const onStep = useCallback(() => setHz(prev => stepBoundedWalk(prev, 12, 30)), []);
  const loop = useAutonomousLoop({ id: 458, interval: [1200, 1900], onStep });

  return (
    <SpecimenCell id={458} label="Pallet Fork Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 44" width="42" height="40" aria-hidden="true">
          <circle cx="23" cy="24" r="14" fill="none" stroke="var(--ink)" strokeWidth="2" strokeDasharray="4 4" />
          <path d={`M 14 14 L 23 ${hz % 2 === 0 ? 20 : 28} L 32 14`} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{hz}Hz</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3, alignItems: 'center' }} aria-hidden="true">
          {Array.from({ length: sigs }, (_, i) => (
            <span key={i} style={{ width: 6, height: 22, borderRadius: 1, background: i === sigs - 1 ? 'var(--accent)' : 'var(--ink)' }} />
          ))}
        </div>
        <span className="roman-sub">{sigs * 16} pp</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 72 38" width="68" height="34" aria-hidden="true">
          <line x1="36" y1="4" x2={tx} y2="26" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" style={{ transition: 'all 0.4s ease' }} />
          {[16, 36, 56].map((x, i) => (
            <rect key={i} x={x - 7} y="28" width="14" height="8" rx="1" fill={bin === i + 1 ? 'var(--ink)' : 'var(--track)'} />
          ))}
        </svg>
        <span className="roman-sub">Bin #{bin}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 461. VENTURI ΔP KPA ==================== */
export const Cell461VenturiDP: React.FC = () => {
  const [kpa, setKpa] = useState(14);
  const onStep = useCallback(() => setKpa(prev => stepBoundedWalk(prev, 4, 28)), []);
  const loop = useAutonomousLoop({ id: 461, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={461} label="Venturi ΔP kPa" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 60 36" width="56" height="34" aria-hidden="true">
          <path d="M 4 8 L 22 14 L 38 14 L 56 8 M 4 28 L 22 22 L 38 22 L 56 28" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <line x1="30" y1="14" x2="30" y2={Math.max(4, 14 - Math.round(kpa * 0.3))} stroke="var(--accent)" strokeWidth="2.5" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{kpa} kPa</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 44" width="44" height="40" aria-hidden="true">
          <line x1="14" y1="10" x2="34" y2="10" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="2 2" />
          <polygon points={`18,${topY} 30,${topY} 38,38 10,38`} fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" style={{ transition: 'all 0.45s ease' }} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{slump}mm</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <line x1="12" y1="6" x2="12" y2="40" stroke="var(--ink)" strokeWidth="3" />
          <path d={`M 12 ${y} L 34 ${y}`} stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" style={{ transition: 'all 0.45s ease' }} />
          <rect x="18" y={y - 8} width="12" height="7" rx="1" fill="var(--accent-2)" style={{ transition: 'all 0.45s ease' }} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{m.toFixed(1)}m</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 466. DIESEL REDLINE ==================== */
export const Cell466DieselRedline: React.FC = () => {
  const [rpm, setRpm] = useState(2100);
  const onStep = useCallback(() => setRpm(prev => stepBoundedWalk(prev, 800, 3400)), []);
  const loop = useAutonomousLoop({ id: 466, interval: [1650, 2550], onStep });
  const pct = Math.round(((rpm - 800) / 2600) * 100);

  return (
    <SpecimenCell id={466} label="Diesel Redline" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: rpm >= 2900 ? '#ef4444' : 'var(--ink)' }}>
          {rpm}
        </span>
        <div style={{ width: 92, height: 7, borderRadius: 4, background: 'var(--track)', overflow: 'hidden' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: rpm >= 2900 ? '#ef4444' : 'var(--accent)', transition: 'width 0.4s ease' }} />
        </div>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 54 38" width="50" height="34" aria-hidden="true">
          <line x1="6" y1="19" x2="34" y2="19" stroke="var(--ink)" strokeWidth="2.5" />
          <ellipse cx="40" cy="19" rx="9" ry="7" fill="#f97316" opacity="0.85" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{degC}°</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 46" width="42" height="42" aria-hidden="true">
          <g transform={`rotate(${rot} 23 23)`} style={{ transition: 'transform 0.5s ease' }}>
            <circle cx="23" cy="23" r="16" fill="none" stroke="var(--ink)" strokeWidth="4" strokeDasharray={teeth === 24 ? '4 4' : teeth === 40 ? '2 2' : '1.5 1.5'} />
            <circle cx="23" cy="23" r="4" fill="var(--accent)" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{teeth}T</span>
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

  return (
    <SpecimenCell id={469} label="Boom Safe Load" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 44" width="44" height="40" aria-hidden="true">
          <rect x="6" y="34" width="14" height="7" fill="var(--ink)" />
          <g transform={`translate(14 34) rotate(${ang})`} style={{ transition: 'transform 0.5s ease' }}>
            <rect x="0" y="-2.5" width="32" height="5" fill={pct >= 88 ? '#ef4444' : 'var(--accent)'} />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem', color: pct >= 88 ? '#ef4444' : 'var(--ink)' }}>{pct}%</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 470. TORQUE CLICK N·M ==================== */
export const Cell470TorqueClick: React.FC = () => {
  const [nm, setNm] = useState(42);
  const onStep = useCallback(() => setNm(prev => stepBoundedWalk(prev, 18, 95)), []);
  const loop = useAutonomousLoop({ id: 470, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={470} label="Torque Click N·m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.25rem' }}>{nm} N·m</span>
        <span className="roman-sub">{nm >= 75 ? 'CLICK!' : 'tightening'}</span>
      </div>
    </SpecimenCell>
  );
};
