import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 321. BOHR ORBITALS ==================== */
const ELEMENTS = [
  { z: 1, sym: 'H' },
  { z: 2, sym: 'He' },
  { z: 6, sym: 'C' },
  { z: 7, sym: 'N' },
  { z: 8, sym: 'O' },
  { z: 10, sym: 'Ne' }
];
export const Cell321BohrOrbitals: React.FC = () => {
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(p => (p + 1) % ELEMENTS.length), []);
  const loop = useAutonomousLoop({ id: 321, interval: [1750, 2750], onStep });
  const el = ELEMENTS[idx];

  return (
    <SpecimenCell id={321} label="Bohr Orbitals" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 60 44" width="56" height="40" aria-hidden="true">
          <circle cx="30" cy="22" r="10" fill="none" stroke="var(--line)" strokeWidth="1.2" />
          <circle cx="30" cy="22" r="18" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
          <text x="30" y="26" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ink)">{el.sym}</text>
        </svg>
        <span className="roman-sub">Z = {el.z}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 322. TITRATION FLASK ==================== */
export const Cell322TitrationFlask: React.FC = () => {
  const [drops, setDrops] = useState(14);
  const onStep = useCallback(() => setDrops(p => (p >= 25 ? 5 : p + 3)), []);
  const loop = useAutonomousLoop({ id: 322, interval: [1650, 2600], onStep });
  const pink = drops >= 18;

  return (
    <SpecimenCell id={322} label="Titration Flask" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 54 44" width="50" height="40" aria-hidden="true">
          <polygon points="22,6 32,6 44,38 10,38" fill={pink ? 'var(--accent-soft)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="27" cy="14" r="2.2" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{drops} mL</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 323. PIPETTE MENISCUS ==================== */
export const Cell323PipetteMeniscus: React.FC = () => {
  const [ml, setMl] = useState(6);
  const onStep = useCallback(() => setMl(prev => stepBoundedWalk(prev, 1, 10)), [ml]);
  const loop = useAutonomousLoop({ id: 323, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={323} label="Pipette Meniscus" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 8 }}>
        <svg viewBox="0 0 28 48" width="24" height="44" aria-hidden="true">
          <rect x="6" y="4" width="16" height="40" rx="3" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <path d={`M 7 ${40 - ml * 3} Q 14 ${44 - ml * 3} 21 ${40 - ml * 3} L 21 43 L 7 43 Z`} fill="var(--accent)" opacity="0.7" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{ml}.0 mL</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 324. BUNSEN CONE K ==================== */
export const Cell324BunsenCone: React.FC = () => {
  const [k, setK] = useState(1450);
  const onStep = useCallback(() => setK(prev => stepBoundedWalk(Math.round(prev / 10), 85, 195) * 10), []);
  const loop = useAutonomousLoop({ id: 324, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={324} label="Bunsen Cone K" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 48 44" width="44" height="40" aria-hidden="true">
          <path d="M 16 34 Q 24 4 32 34 Z" fill="var(--accent-2)" opacity="0.85" />
          <path d="M 20 34 Q 24 14 28 34 Z" fill="#38bdf8" />
          <rect x="19" y="34" width="10" height="8" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{k} K</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 325. BOND ANGLE ° ==================== */
const BOND_ANGLES = [104.5, 107.8, 109.5, 120.0, 180.0];
export const Cell325BondAngle: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(p => (p + 1) % BOND_ANGLES.length), []);
  const loop = useAutonomousLoop({ id: 325, interval: [1850, 2900], onStep });
  const ang = BOND_ANGLES[idx];

  return (
    <SpecimenCell id={325} label="Bond Angle °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 76 42" width="72" height="38" aria-hidden="true">
          <line x1="38" y1="14" x2="18" y2="34" stroke="var(--ink)" strokeWidth="2.2" />
          <line x1="38" y1="14" x2={ang >= 170 ? 64 : 58} y2={ang >= 170 ? 14 : 34} stroke="var(--ink)" strokeWidth="2.2" />
          <circle cx="38" cy="14" r="5" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{ang}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 326. CENTRIFUGE KRPM ==================== */
export const Cell326Centrifuge: React.FC = () => {
  const [krpm, setKrpm] = useState(12);
  const [rot, setRot] = useState(0);
  const onStep = useCallback(() => {
    setKrpm(prev => stepBoundedWalk(prev, 4, 18));
    setRot(r => r + 120);
  }, []);
  const loop = useAutonomousLoop({ id: 326, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={326} label="Centrifuge kRPM" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 56 44" width="52" height="40" aria-hidden="true">
          <g style={{ transform: `rotate(${rot}deg)`, transformOrigin: '28px 22px', transition: 'transform 0.4s ease' }}>
            {[0, 60, 120, 180, 240, 300].map(a => {
              const rad = (a * Math.PI) / 180;
              return <circle key={a} cx={28 + 13 * Math.cos(rad)} cy={22 + 13 * Math.sin(rad)} r="3.2" fill="var(--accent)" />;
            })}
          </g>
          <circle cx="28" cy="22" r="4" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{krpm}k RPM</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 327. ESPRESSO BAR ==================== */
export const Cell327EspressoBar: React.FC = () => {
  const [bar, setBar] = useState(9.0);
  const onStep = useCallback(() => setBar(prev => Number((stepBoundedWalk(Math.round(prev * 10), 75, 105) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 327, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={327} label="Espresso Bar" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 60 38" width="56" height="34" aria-hidden="true">
          <line x1="30" y1="6" x2="30" y2="18" stroke="var(--accent-2)" strokeWidth="2.5" />
          <path d="M 18 18 L 42 18 L 38 34 L 22 34 Z" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.5" />
        </svg>
        <span className="gauge-val">{bar.toFixed(1)} bar</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 328. DOUGH HYDRATION ==================== */
export const Cell328DoughHydration: React.FC = () => {
  const [pct, setPct] = useState(74);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 58, 86)), []);
  const loop = useAutonomousLoop({ id: 328, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={328} label="Dough Hydration" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 72 38" width="68" height="34" aria-hidden="true">
          <path d="M 12 32 A 24 20 0 0 1 60 32 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="gauge-val">{pct}% H₂O</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 329. MAILLARD SWATCH ==================== */
export const Cell329MaillardSwatch: React.FC = () => {
  const [deg, setDeg] = useState(165);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, 135, 195)), []);
  const loop = useAutonomousLoop({ id: 329, interval: [1850, 2900], onStep });
  const light = Math.round(78 - ((deg - 135) / 60) * 52);

  return (
    <SpecimenCell id={329} label="Maillard Swatch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 64, height: 26, borderRadius: 6, background: `hsl(32, 68%, ${light}%)`, border: '1px solid var(--cell-border)', transition: 'background 0.35s ease' }} aria-hidden="true" />
        <span className="gauge-val">{deg}°C</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 330. PAPER RF BAND ==================== */
export const Cell330PaperRfBand: React.FC = () => {
  const [rf, setRf] = useState(0.68);
  const onStep = useCallback(() => setRf(prev => Number((stepBoundedWalk(Math.round(prev * 100), 22, 91) / 100).toFixed(2))), []);
  const loop = useAutonomousLoop({ id: 330, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={330} label="Paper Rf Band" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 16, height: 48, border: '1.5px solid var(--ink)', borderRadius: 3, position: 'relative', background: 'var(--btn-bg)' }} aria-hidden="true">
          <span style={{ position: 'absolute', left: 2, right: 2, bottom: `${Math.round(rf * 78)}%`, height: 5, borderRadius: 2, background: 'var(--accent)', transition: 'bottom 0.35s ease' }} />
        </div>
        <span className="gauge-val">Rf {rf.toFixed(2)}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 331. DISTILL TRAYS ==================== */
export const Cell331DistillTrays: React.FC = () => {
  const [tray, setTray] = useState(4);
  const onStep = useCallback(() => setTray(p => (p >= 6 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 331, interval: [1650, 2650], onStep });

  return (
    <SpecimenCell id={331} label="Distill Trays" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 3, padding: 3, border: '1.5px solid var(--ink)', borderRadius: 4 }}>
          {[1, 2, 3, 4, 5, 6].map(t => (
            <span key={t} style={{ width: 18, height: 4, borderRadius: 1, background: t === tray ? 'var(--accent)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="gauge-val">Tray {tray}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 332. BRAVAIS LATTICE ==================== */
export const Cell332BravaisLattice: React.FC = () => {
  const [cn, setCn] = useState(8);
  const coords = [4, 6, 8, 12];
  const onStep = useCallback(() => setCn(c => coords[(coords.indexOf(c) + 1) % coords.length]), []);
  const loop = useAutonomousLoop({ id: 332, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={332} label="Bravais Lattice" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 52 44" width="48" height="40" aria-hidden="true">
          <rect x="8" y="10" width="24" height="24" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="18" y="4" width="24" height="24" fill="none" stroke="var(--line)" strokeWidth="1.2" />
          <circle cx="25" cy="19" r="3.8" fill="var(--accent)" />
        </svg>
        <span className="roman-sub">CN = {cn}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 333. GAS SYRINGE ML ==================== */
export const Cell333GasSyringe: React.FC = () => {
  const [ml, setMl] = useState(34);
  const onStep = useCallback(() => setMl(prev => stepBoundedWalk(prev, 10, 60)), []);
  const loop = useAutonomousLoop({ id: 333, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={333} label="Gas Syringe mL" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 82, height: 16, border: '1.5px solid var(--ink)', borderRadius: 3, position: 'relative', overflow: 'hidden' }} aria-hidden="true">
          <div style={{ width: `${Math.round((ml / 60) * 100)}%`, height: '100%', background: 'var(--accent-soft)', borderRight: '3px solid var(--accent)', transition: 'width 0.35s ease' }} />
        </div>
        <span className="gauge-val">{ml} mL</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 334. DEWPOINT BULB ==================== */
export const Cell334DewpointBulb: React.FC = () => {
  const [rh, setRh] = useState(62);
  const onStep = useCallback(() => setRh(prev => stepBoundedWalk(prev, 28, 94)), []);
  const loop = useAutonomousLoop({ id: 334, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={334} label="Dewpoint Bulb" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.4rem' }}>{rh}%</span>
        <span className="roman-sub">RH · {Math.round(rh * 0.22)}°C dew</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 335. AIRLOCK BUBBLES ==================== */
export const Cell335AirlockBubbles: React.FC = () => {
  const [bpm, setBpm] = useState(24);
  const onStep = useCallback(() => setBpm(prev => stepBoundedWalk(prev, 8, 52)), []);
  const loop = useAutonomousLoop({ id: 335, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={335} label="Airlock Bubbles" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', gap: 5 }} aria-hidden="true">
          {[4, 6, 8].map((sz, i) => (
            <span key={i} style={{ width: sz, height: sz, borderRadius: '50%', border: '1.6px solid var(--accent)', background: 'var(--accent-soft)' }} />
          ))}
        </div>
        <span className="gauge-val">{bpm} BPM</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 336. SIEVE MICRON ==================== */
export const Cell336SieveMicron: React.FC = () => {
  const [um, setUm] = useState(250);
  const onStep = useCallback(() => setUm(prev => stepBoundedWalk(Math.round(prev / 10), 10, 80) * 10), []);
  const loop = useAutonomousLoop({ id: 336, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={336} label="Sieve Micron" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 44 36" width="42" height="34" aria-hidden="true">
          {[8, 18, 28, 36].map(x => <line key={`v-${x}`} x1={x} y1="4" x2={x} y2="32" stroke="var(--ink)" strokeWidth="1.2" />)}
          {[8, 18, 28].map(y => <line key={`h-${y}`} x1="4" y1={y} x2="40" y2={y} stroke="var(--accent)" strokeWidth="1.2" />)}
        </svg>
        <span className="gauge-val">{um} μm</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 337. ROAST AGTRON ==================== */
export const Cell337RoastAgtron: React.FC = () => {
  const [ag, setAg] = useState(55);
  const onStep = useCallback(() => setAg(prev => stepBoundedWalk(prev, 32, 78)), []);
  const loop = useAutonomousLoop({ id: 337, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={337} label="Roast Agtron" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span style={{ width: 28, height: 20, borderRadius: '50%', background: `hsl(25, 45%, ${Math.round(14 + (ag / 80) * 32)}%)`, border: '1.5px solid var(--ink)' }} aria-hidden="true" />
        <span className="gauge-val">#{ag} Agtron</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 338. UV-VIS PEAKS ==================== */
export const Cell338UVVisPeaks: React.FC = () => {
  const [nm, setNm] = useState(465);
  const onStep = useCallback(() => setNm(prev => stepBoundedWalk(Math.round(prev / 10), 28, 66) * 10), []);
  const loop = useAutonomousLoop({ id: 338, interval: [1850, 2900], onStep });
  const px = 14 + Math.round(((nm - 280) / 380) * 56);

  return (
    <SpecimenCell id={338} label="UV-Vis Peaks" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 36" width="80" height="32" aria-hidden="true">
          <polyline points={`6,30 ${px - 6},30 ${px},6 ${px + 6},30 78,30`} fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="gauge-val">λ {nm} nm</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 339. CATALYST HILL ==================== */
export const Cell339CatalystHill: React.FC = () => {
  const [kj, setKj] = useState(42);
  const onStep = useCallback(() => setKj(prev => stepBoundedWalk(prev, 22, 85)), []);
  const loop = useAutonomousLoop({ id: 339, interval: [1900, 3000], onStep });

  return (
    <SpecimenCell id={339} label="Catalyst Hill" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 38" width="76" height="34" aria-hidden="true">
          <path d="M 8 30 Q 34 4 72 32" fill="none" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="3 2" />
          <path d={`M 8 30 Q 34 ${Math.round(30 - (kj / 90) * 20)} 72 32`} fill="none" stroke="var(--accent)" strokeWidth="2.2" />
        </svg>
        <span className="gauge-val">Ea {kj} kJ</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 340. MERCURY MMHG ==================== */
export const Cell340MercuryMmHg: React.FC = () => {
  const [mmhg, setMmhg] = useState(760);
  const onStep = useCallback(() => setMmhg(prev => stepBoundedWalk(prev, 736, 782)), []);
  const loop = useAutonomousLoop({ id: 340, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={340} label="Mercury mmHg" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.35rem' }}>{mmhg}</span>
        <span className="roman-sub">mmHg</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 341. TEA INFUSION ==================== */
export const Cell341TeaInfusion: React.FC = () => {
  const [mins, setMins] = useState(3);
  const onStep = useCallback(() => setMins(p => (p >= 5 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 341, interval: [1650, 2650], onStep });

  return (
    <SpecimenCell id={341} label="Tea Infusion" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 42, height: 28, border: '1.5px solid var(--ink)', borderRadius: '2px 2px 10px 10px', background: `rgba(201, 138, 18, ${(mins / 5) * 0.72})`, transition: 'background 0.35s ease' }} aria-hidden="true" />
        <span className="gauge-val">{mins} min steep</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 342. EMULSION DROPLET ==================== */
export const Cell342EmulsionDroplet: React.FC = () => {
  const [um, setUm] = useState(18);
  const onStep = useCallback(() => setUm(prev => stepBoundedWalk(prev, 4, 32)), []);
  const loop = useAutonomousLoop({ id: 342, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={342} label="Emulsion Droplet" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 68 38" width="64" height="34" aria-hidden="true">
          <circle cx="20" cy="18" r={3 + um * 0.16} fill="var(--accent-2)" />
          <circle cx="40" cy="14" r={2.5 + um * 0.12} fill="var(--accent)" />
          <circle cx="48" cy="26" r={2 + um * 0.1} fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{um} μm</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 343. CANDY CRACK °C ==================== */
const CANDY_STAGES = [
  { temp: 112, name: 'Thread' },
  { temp: 118, name: 'Soft Ball' },
  { temp: 132, name: 'Hard Ball' },
  { temp: 149, name: 'Hard Crack' }
];
export const Cell343CandyCrack: React.FC = () => {
  const [idx, setIdx] = useState(1);
  const onStep = useCallback(() => setIdx(p => (p + 1) % CANDY_STAGES.length), []);
  const loop = useAutonomousLoop({ id: 343, interval: [1850, 2900], onStep });
  const stage = CANDY_STAGES[idx];

  return (
    <SpecimenCell id={343} label="Candy Crack °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.35rem' }}>{stage.temp}°C</span>
        <span className="roman-sub">{stage.name}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 344. MOLARITY NECK ==================== */
export const Cell344MolarityNeck: React.FC = () => {
  const [mol, setMol] = useState(1.5);
  const onStep = useCallback(() => setMol(prev => Number((stepBoundedWalk(Math.round(prev * 10), 2, 50) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 344, interval: [1800, 2850], onStep });

  return (
    <SpecimenCell id={344} label="Molarity Neck" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 44 42" width="40" height="38" aria-hidden="true">
          <path d="M 18 4 L 26 4 L 26 16 L 38 36 L 6 36 L 18 16 Z" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="16" y1="10" x2="28" y2="10" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="gauge-val">{mol.toFixed(1)} M</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 345. ENZYME DOCK ==================== */
export const Cell345EnzymeDock: React.FC = () => {
  const [fit, setFit] = useState(true);
  const [pct, setPct] = useState(96);
  const onStep = useCallback(() => {
    setFit(f => !f);
    setPct(prev => stepBoundedWalk(prev, 64, 99));
  }, []);
  const loop = useAutonomousLoop({ id: 345, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={345} label="Enzyme Dock" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 72 36" width="68" height="32" aria-hidden="true">
          <path d="M 10 8 L 32 8 L 38 18 L 32 28 L 10 28 Z" fill="var(--ink)" />
          <polygon points={`${fit ? 34 : 46},10 62,10 62,26 ${fit ? 34 : 46},26 ${fit ? 40 : 52},18`} fill="var(--accent)" style={{ transition: 'all 0.3s ease' }} />
        </svg>
        <span className="gauge-val">{pct}% bind</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 346. BRIX HORIZON ==================== */
export const Cell346BrixHorizon: React.FC = () => {
  const [bx, setBx] = useState(14.2);
  const onStep = useCallback(() => setBx(prev => Number((stepBoundedWalk(Math.round(prev * 10), 45, 240) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 346, interval: [1850, 2900], onStep });
  const split = Math.round(18 + (bx / 25) * 64);

  return (
    <SpecimenCell id={346} label="Brix Horizon" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 38, height: 38, borderRadius: '50%', border: '2px solid var(--ink)', background: `linear-gradient(180deg, #3b82f6 ${split}%, #f8fafc ${split}%)` }} aria-hidden="true" />
        <span className="gauge-val">{bx.toFixed(1)} °Bx</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 347. OSMOSIS SPLIT ==================== */
export const Cell347OsmosisSplit: React.FC = () => {
  const [left, setLeft] = useState(4);
  const onStep = useCallback(() => setLeft(prev => stepBoundedWalk(prev, 2, 7)), [left]);
  const loop = useAutonomousLoop({ id: 347, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={347} label="Osmosis Split" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 74, height: 30, border: '1.5px solid var(--ink)', borderRadius: 5, display: 'grid', gridTemplateColumns: '1fr 2px 1fr', alignItems: 'center', textAlign: 'center', fontFamily: 'var(--font-mono)', fontSize: '0.75rem', fontWeight: 700 }}>
          <span>{left}</span>
          <span style={{ height: '100%', borderLeft: '2px dashed var(--accent)' }} />
          <span>{9 - left}</span>
        </div>
        <span className="roman-sub">mol/L</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 348. FALLING SPHERE CP ==================== */
export const Cell348FallingSphere: React.FC = () => {
  const [cp, setCp] = useState(420);
  const [drop, setDrop] = useState(12);
  const onStep = useCallback(() => {
    setCp(prev => stepBoundedWalk(Math.round(prev / 10), 12, 88) * 10);
    setDrop(d => (d > 26 ? 8 : d + 12));
  }, []);
  const loop = useAutonomousLoop({ id: 348, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={348} label="Falling Sphere cP" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 16, height: 46, border: '1.5px solid var(--ink)', borderRadius: 8, position: 'relative' }} aria-hidden="true">
          <span style={{ position: 'absolute', left: 3, top: drop, width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', transition: 'top 0.45s ease' }} />
        </div>
        <span className="gauge-val">{cp} cP</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 349. CONVECTION FAN ==================== */
export const Cell349ConvectionFan: React.FC = () => {
  const [deg, setDeg] = useState(210);
  const [rot, setRot] = useState(0);
  const onStep = useCallback(() => {
    setDeg(prev => stepBoundedWalk(Math.round(prev / 10), 16, 25) * 10);
    setRot(r => r + 90);
  }, []);
  const loop = useAutonomousLoop({ id: 349, interval: [1650, 2650], onStep });

  return (
    <SpecimenCell id={349} label="Convection Fan" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 44 44" width="38" height="38" aria-hidden="true">
          <g style={{ transform: `rotate(${rot}deg)`, transformOrigin: '22px 22px', transition: 'transform 0.45s ease' }}>
            <ellipse cx="22" cy="11" rx="4" ry="8" fill="var(--accent)" />
            <ellipse cx="22" cy="33" rx="4" ry="8" fill="var(--accent)" />
            <ellipse cx="11" cy="22" rx="8" ry="4" fill="var(--ink)" />
            <ellipse cx="33" cy="22" rx="8" ry="4" fill="var(--ink)" />
          </g>
        </svg>
        <span className="gauge-val">{deg}°C</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 350. BOMB CALORIMETER ==================== */
export const Cell350Calorimeter: React.FC = () => {
  const [kj, setKj] = useState(28.4);
  const onStep = useCallback(() => setKj(prev => Number((stepBoundedWalk(Math.round(prev * 10), 140, 420) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 350, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={350} label="Bomb Calorimeter" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.3rem' }}>{kj.toFixed(1)}</span>
        <span className="roman-sub">kJ / ΔT</span>
      </div>
    </SpecimenCell>
  );
};
