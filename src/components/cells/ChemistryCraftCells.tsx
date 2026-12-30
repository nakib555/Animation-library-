import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 54 44" width="50" height="40" aria-hidden="true">
          <line x1="27" y1="0" x2="27" y2="6" stroke="var(--muted)" strokeWidth="1.4" />
          <polygon points="22,6 32,6 44,38 10,38" fill={pink ? 'var(--accent-soft)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="15" y1="26" x2="39" y2="26" stroke="var(--accent)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="27" cy="14" r="2.3" fill="var(--accent)" />
        </svg>
        <span className="spec-readout">{drops} mL</span>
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
          <path d="M 20 34 Q 24 14 28 34 Z" fill="var(--accent)" />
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 76 42" width="72" height="38" aria-hidden="true">
          <path d="M 27 25 A 14 14 0 0 0 49 25" fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="2 2" />
          <line x1="38" y1="14" x2="18" y2="34" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="38" y1="14" x2={ang >= 170 ? 64 : 58} y2={ang >= 170 ? 14 : 34} stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="38" cy="14" r="5" fill="var(--accent)" />
          <circle cx="18" cy="34" r="3" fill="var(--muted)" />
          <circle cx={ang >= 170 ? 64 : 58} cy={ang >= 170 ? 14 : 34} r="3" fill="var(--muted)" />
        </svg>
        <span className="spec-readout">{ang}°</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 60 38" width="56" height="34" aria-hidden="true">
          <rect x="20" y="3" width="20" height="4" rx="1.5" fill="var(--muted)" />
          <line x1="30" y1="7" x2="30" y2="18" stroke="var(--accent-2)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 18 18 L 42 18 L 38 34 L 22 34 Z" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="21" y1="24" x2="39" y2="24" stroke="var(--accent-2)" strokeWidth="1.5" />
        </svg>
        <span className="spec-readout">{bar.toFixed(1)} bar</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 72 38" width="68" height="34" aria-hidden="true">
          <line x1="8" y1="32" x2="64" y2="32" stroke="var(--line)" strokeWidth="1.4" />
          <path d="M 12 32 A 24 20 0 0 1 60 32 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="28" cy="24" r="2" fill="var(--accent)" fillOpacity="0.45" />
          <circle cx="42" cy="21" r="2.6" fill="var(--accent)" fillOpacity="0.45" />
        </svg>
        <span className="spec-readout">{pct}% H₂O</span>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 84 34" width="80" height="32" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="72" height="24" rx="5" fill={`hsl(32, 68%, ${light}%)`} stroke="var(--ink)" strokeWidth="1.4" style={{ transition: 'fill 0.35s ease' }} />
          {[18, 34, 50, 66].map((x, i) => (
            <line key={x} x1={x} y1="24" x2={x} y2="28" stroke="var(--cell-bg)" strokeWidth="1.2" opacity={0.55 + i * 0.1} />
          ))}
          <circle cx={14 + ((deg - 135) / 60) * 56} cy="16" r="3" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.1" style={{ transition: 'cx 0.35s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{deg}°C</span>
          <span className="spec-sub">browning</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 330. PAPER RF BAND ==================== */
export const Cell330PaperRfBand: React.FC = () => {
  const [rf, setRf] = useState(0.68);
  const onStep = useCallback(() => setRf(prev => Number((stepBoundedWalk(Math.round(prev * 100), 22, 91) / 100).toFixed(2))), []);
  const loop = useAutonomousLoop({ id: 330, interval: [1850, 2900], onStep });
  const spotY = Math.round(38 - rf * 28);

  return (
    <SpecimenCell id={330} label="Paper Rf Band" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 28 46" width="26" height="44" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="16" height="38" rx="2.5" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="6" y1="9" x2="22" y2="9" stroke="var(--accent-2)" strokeWidth="1.1" strokeDasharray="2 1.5" />
          <line x1="6" y1="38" x2="22" y2="38" stroke="var(--muted)" strokeWidth="1" />
          <ellipse cx="14" cy={spotY} rx="5" ry="2.6" fill="var(--accent)" style={{ transition: 'cy 0.35s ease' }} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">Rf {rf.toFixed(2)}</span>
          <span className="spec-sub">eluent</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 32 46" width="30" height="44" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="20" height="38" rx="4" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          {[1, 2, 3, 4, 5, 6].map(t => {
            const y = 39 - t * 5.2;
            const active = t === tray;
            return (
              <g key={t}>
                <rect x="8.5" y={y} width="15" height="3.2" rx="1" fill={active ? 'var(--accent)' : 'var(--track)'} />
                {active && <circle cx="16" cy={y - 1.5} r="1.4" fill="var(--accent-2)" />}
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">Tray {tray}</span>
          <span className="spec-sub">plate ΔT</span>
        </div>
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

  const fillW = Math.round((ml / 60) * 56);

  return (
    <SpecimenCell id={333} label="Gas Syringe mL" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 96 26" width="90" height="24" className="spec-svg" aria-hidden="true">
          <line x1="2" y1="13" x2="10" y2="13" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" />
          <rect x="10" y="6" width="60" height="14" rx="2.5" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="11.5" y="7.5" width={fillW} height="11" rx="1.5" fill="var(--accent-soft)" style={{ transition: 'width 0.35s ease' }} />
          <rect x={10 + fillW} y="7" width="4" height="12" rx="1" fill="var(--accent)" style={{ transition: 'x 0.35s ease' }} />
          <line x1={14 + fillW} y1="13" x2="88" y2="13" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="88" y1="8" x2="88" y2="18" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
          {[22, 34, 46, 58].map(x => (
            <line key={x} x1={x} y1="6" x2={x} y2="10" stroke="var(--muted)" strokeWidth="0.9" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{ml} mL</span>
          <span className="spec-sub">syringe</span>
        </div>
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
      <div className="spec-stack" style={{ width: '86%' }}>
        <svg className="spec-svg" viewBox="0 0 84 26" width="80" height="22" aria-hidden="true">
          <rect x="6" y="10" width="72" height="6" rx="3" fill="var(--track)" />
          <rect x="6" y="10" width={Math.round((rh / 100) * 72)} height="6" rx="3" fill="var(--accent)" />
          <circle cx={6 + Math.round((rh / 100) * 72)} cy="13" r="4.5" fill="var(--ink)" />
        </svg>
        <span className="spec-readout">{rh}% RH · {Math.round(rh * 0.22)}°C</span>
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
      <div className="spec-row">
        <svg viewBox="0 0 38 44" width="34" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 11 40 L 11 26 A 8 8 0 0 0 27 26 L 27 12 A 5 5 0 0 0 17 12" fill="none" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="15" cy="30" r="2.2" fill="var(--accent)" />
          <circle cx="21" cy="24" r="2.7" fill="var(--accent-2)" />
          <circle cx="27" cy="16" r="3" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{bpm}</span>
          <span className="spec-sub">BPM CO₂</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 44 44" width="40" height="40" className="spec-svg" aria-hidden="true">
          <circle cx="22" cy="22" r="18" fill="none" stroke="var(--track)" strokeWidth="1.5" strokeDasharray="3 2" />
          <ellipse cx="22" cy="22" rx="12" ry="8.5" transform="rotate(-24 22 22)" fill={`hsl(25, 45%, ${Math.round(14 + (ag / 80) * 32)}%)`} stroke="var(--ink)" strokeWidth="1.4" style={{ transition: 'fill 0.35s ease' }} />
          <path d="M 13 26 Q 22 21 31 18" fill="none" stroke="var(--cell-bg)" strokeWidth="1.4" strokeLinecap="round" opacity="0.8" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">#{ag}</span>
          <span className="spec-sub">Agtron</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 84 38" width="80" height="34" aria-hidden="true">
          <line x1="6" y1="30" x2="78" y2="30" stroke="var(--line)" strokeWidth="1.2" />
          <line x1={px} y1="6" x2={px} y2="30" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <polygon points={`6,30 ${px - 8},30 ${px},6 ${px + 8},30 78,30`} fill="var(--accent)" fillOpacity="0.16" />
          <polyline points={`6,30 ${px - 8},30 ${px},6 ${px + 8},30 78,30`} fill="none" stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={px} cy="6" r="2.6" fill="var(--ink)" />
        </svg>
        <span className="spec-readout">λ {nm} nm</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 339. CATALYST HILL ==================== */
export const Cell339CatalystHill: React.FC = () => {
  const [kj, setKj] = useState(42);
  const onStep = useCallback(() => setKj(prev => stepBoundedWalk(prev, 22, 85)), []);
  const loop = useAutonomousLoop({ id: 339, interval: [1900, 3000], onStep });
  const peakY = Math.round(30 - (kj / 90) * 20);

  return (
    <SpecimenCell id={339} label="Catalyst Hill" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 80 38" width="76" height="34" aria-hidden="true">
          <line x1="6" y1="32" x2="74" y2="32" stroke="var(--line)" strokeWidth="1" />
          <path d="M 8 30 Q 34 4 72 32" fill="none" stroke="var(--muted)" strokeOpacity="0.5" strokeWidth="1.4" strokeDasharray="3 2" />
          <path d={`M 8 30 Q 34 ${peakY} 72 32`} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="36" cy={(30 + peakY) / 2} r="2.4" fill="var(--accent)" />
        </svg>
        <span className="spec-readout">Ea {kj} kJ</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 340. MERCURY MMHG ==================== */
export const Cell340MercuryMmHg: React.FC = () => {
  const [mmhg, setMmhg] = useState(760);
  const onStep = useCallback(() => setMmhg(prev => stepBoundedWalk(prev, 736, 782)), []);
  const loop = useAutonomousLoop({ id: 340, interval: [1850, 2900], onStep });
  const colY = Math.round(34 - ((mmhg - 730) / 60) * 26);

  return (
    <SpecimenCell id={340} label="Mercury mmHg" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row" style={{ gap: 10 }}>
        <svg className="spec-svg" viewBox="0 0 22 44" width="20" height="40" aria-hidden="true">
          <rect x="7" y="4" width="8" height="32" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="8.5" y={colY} width="5" height={35 - colY} rx="2" fill="var(--accent)" />
          <circle cx="11" cy="37" r="5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.2" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <span className="num-main" style={{ fontSize: '1.25rem' }}>{mmhg}</span>
          <span className="spec-sub">mmHg</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 8 15 L 34 15 L 31 35 Q 21 39 11 35 Z" fill="var(--accent-2)" fillOpacity={Number((0.2 + (mins / 5) * 0.65).toFixed(2))} stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" style={{ transition: 'fill-opacity 0.35s ease' }} />
          <path d="M 34 19 A 5 5 0 0 1 34 29" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="21" y1="6" x2="21" y2="23" stroke="var(--muted)" strokeWidth="1" />
          <rect x="17" y="22" width="8" height="7" rx="1.2" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1" />
          <path d="M 15 11 Q 17 7 15 4" fill="none" stroke="var(--muted)" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M 27 11 Q 29 7 27 4" fill="none" stroke="var(--muted)" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{mins}m</span>
          <span className="spec-sub">steep</span>
        </div>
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
  const ratioPct = Math.max(10, Math.min(100, Math.round(((stage.temp - 100) / 55) * 100)));

  return (
    <SpecimenCell id={343} label="Candy Crack °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact" style={{ width: '88%' }}>
        <svg viewBox="0 0 88 22" width="84" height="20" className="spec-svg" aria-hidden="true">
          <rect x="8" y="8" width="66" height="6" rx="3" fill="var(--track)" stroke="var(--line)" strokeWidth="0.9" />
          <rect x="8" y="9" width={(ratioPct / 100 * 64).toFixed(1)} height="4" rx="2" fill="var(--accent)" />
          <circle cx="8" cy="11" r="5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1" />
          {[0.22, 0.33, 0.58, 0.89].map((t, i) => (
            <line key={i} x1={(8 + t * 66).toFixed(1)} y1="4" x2={(8 + t * 66).toFixed(1)} y2="18" stroke="var(--muted)" strokeWidth="1" opacity="0.65" />
          ))}
        </svg>
        <div className="spec-readout-col">
          <span className="spec-readout is-md">{stage.temp}°C</span>
          <span className="spec-sub">{stage.name}</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 44 42" width="40" height="38" aria-hidden="true">
          <path d="M 18 4 L 26 4 L 26 16 L 38 36 L 6 36 L 18 16 Z" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="16" y1="10" x2="28" y2="10" stroke="var(--accent)" strokeWidth="2.2" />
          <line x1="11" y1="28" x2="33" y2="28" stroke="var(--accent)" strokeWidth="1" strokeDasharray="2 2" />
        </svg>
        <span className="spec-readout">{mol.toFixed(1)} M</span>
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
  const horizonY = Math.round(10 + (bx / 25) * 22);

  return (
    <SpecimenCell id={346} label="Brix Horizon" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 44" width="40" height="40" className="spec-svg" aria-hidden="true">
          <circle cx="22" cy="22" r="17" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.6" />
          <path d={`M 5.5 ${horizonY} L 38.5 ${horizonY} A 17 17 0 0 0 5.5 ${horizonY} Z`} fill="var(--accent-2)" opacity="0.55" style={{ transition: 'd 0.35s ease' }} />
          <line x1="6" y1={horizonY} x2="38" y2={horizonY} stroke="var(--accent)" strokeWidth="1.6" />
          <line x1="22" y1="6" x2="22" y2="38" stroke="var(--muted)" strokeWidth="0.9" strokeDasharray="2 2" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{bx.toFixed(1)}</span>
          <span className="spec-sub">°Brix</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 84 34" width="80" height="32" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="72" height="26" rx="4" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="42" y1="4" x2="42" y2="30" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="2.5 2" />
          {Array.from({ length: left }, (_, i) => (
            <circle key={`l-${i}`} cx={13 + (i % 3) * 9} cy={10 + Math.floor(i / 3) * 7.5} r="2.2" fill="var(--accent)" />
          ))}
          {Array.from({ length: 9 - left }, (_, i) => (
            <circle key={`r-${i}`} cx={50 + (i % 3) * 9} cy={10 + Math.floor(i / 3) * 7.5} r="2.2" fill="var(--accent-2)" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{left} : {9 - left}</span>
          <span className="spec-sub">mol/L</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 26 46" width="24" height="42" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="14" height="38" rx="7" fill="var(--accent-soft)" opacity="0.45" stroke="var(--ink)" strokeWidth="1.4" />
          {[14, 24, 34].map(y => (
            <line key={y} x1="6" y1={y} x2="10" y2={y} stroke="var(--muted)" strokeWidth="1" />
          ))}
          <line x1="13" y1="8" x2="13" y2={drop + 4} stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="2 2" opacity="0.65" />
          <circle cx="13" cy={drop + 4} r="3.8" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="0.9" style={{ transition: 'cy 0.45s ease' }} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{cp}</span>
          <span className="spec-sub">cP visc</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 80 28" width="76" height="24" aria-hidden="true">
          <rect x="6" y="4" width="68" height="20" rx="5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <line x1="14" y1="14" x2="66" y2="14" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="40" cy="14" r={4 + ((kj - 14) / 28) * 4} fill="var(--accent)" fillOpacity="0.3" />
          <circle cx="40" cy="14" r="3.2" fill="var(--accent)" />
        </svg>
        <span className="spec-readout">{kj.toFixed(1)} kJ/ΔT</span>
      </div>
    </SpecimenCell>
  );
};
