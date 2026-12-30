import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 591. Sourdough Bulk % */
export const Cell591SourdoughBulk: React.FC = () => {
  const [rise, setRise] = useState(50);
  const onStep = useCallback(() => setRise(r => (r >= 95 ? 25 : r + 15)), []);
  const loop = useAutonomousLoop({ id: 591, interval: [1550, 2400], onStep });
  const domeY = Math.round(40 - (rise / 100) * 28);

  return (
    <SpecimenCell id={591} label="Sourdough Bulk %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 48" width="40" height="44" className="spec-svg" aria-hidden="true">
          <rect x="9" y="6" width="26" height="36" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          <path d={`M 10 ${domeY + 4} Q 22 ${domeY - 3} 34 ${domeY + 4} L 34 41 L 10 41 Z`} fill="var(--accent-2)" opacity="0.82" style={{ transition: 'd 0.4s ease' }} />
          {[16, 26, 34].map(y => <line key={y} x1="9" y1={y} x2="15" y2={y} stroke="var(--ink)" strokeWidth="1" opacity="0.55" />)}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">+{rise}%</span>
          <span className="spec-sub">aliquot jar</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 592. Laminate Folds */
export const Cell592LaminateFolds: React.FC = () => {
  const [turns, setTurns] = useState(3);
  const onStep = useCallback(() => setTurns(t => (t >= 4 ? 1 : t + 1)), []);
  const loop = useAutonomousLoop({ id: 592, interval: [1500, 2350], onStep });
  const layers = Math.pow(3, turns);

  return (
    <SpecimenCell id={592} label="Laminate Folds" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          {Array.from({ length: turns + 2 }, (_, i) => (
            <rect key={i} x="6" y={34 - i * 5.2} width="36" height="3.4" rx="1.5" fill={i % 2 === 0 ? 'var(--accent-2)' : 'var(--ink)'} opacity={0.45 + i * 0.1} />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{layers}×</span>
          <span className="spec-sub">{turns} book turns</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 593. Oven Spring cm */
export const Cell593OvenSpring: React.FC = () => {
  const [cm, setCm] = useState(6);
  const onStep = useCallback(() => setCm(prev => stepBoundedWalk(prev, 3, 12)), []);
  const loop = useAutonomousLoop({ id: 593, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={593} label="Oven Spring cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 54 44" width="50" height="40" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="36" x2="48" y2="36" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <path d={`M 8 36 Q 27 ${26 - cm * 1.6} 46 36 Z`} fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M 20 26 Q 27 20 34 26" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">+{cm} cm</span>
          <span className="spec-sub">ear bloom</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 594. Scoville SHU */
export const Cell594ScovilleSHU: React.FC = () => {
  const [shu, setShu] = useState(35);
  const onStep = useCallback(() => setShu(prev => stepBoundedWalk(prev, 5, 350)), []);
  const loop = useAutonomousLoop({ id: 594, interval: [1550, 2400], onStep });
  const bars = Math.max(1, Math.min(6, Math.round(shu / 55)));
  const hot = shu > 150;

  return (
    <SpecimenCell id={594} label="Scoville SHU" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 10 14 Q 16 10 22 14 C 24 26 16 36 8 36 C 14 29 14 22 10 14 Z" fill={hot ? 'var(--accent)' : 'var(--accent-2)'} stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M 15 11 Q 17 5 21 6" fill="none" stroke="var(--green)" strokeWidth="1.8" strokeLinecap="round" />
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x="29" y={34 - i * 5} width="12" height="3.2" rx="1" fill={i < bars ? 'var(--accent)' : 'var(--track)'} />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: hot ? 'var(--accent)' : 'var(--ink)' }}>{shu}k</span>
          <span className="spec-sub">SHU heat</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 595. Temper Curve °C */
export const Cell595TemperCurve: React.FC = () => {
  const stages = [45, 27, 32];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(i => (i + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 595, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={595} label="Temper Curve °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <polyline fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" points="8,24 34,6 68,24 98,15" />
          {[34, 68, 98].map((x, i) => (
            <circle key={x} cx={x} cy={[6, 24, 15][i]} r={idx === i ? 4 : 2.2} fill={idx === i ? 'var(--accent)' : 'var(--muted)'} />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{stages[idx]}°C</span>
          <span className="spec-sub">{idx === 2 ? 'Beta-V work' : idx === 1 ? 'seed cool' : 'melt'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 596. Proof Box RH% */
export const Cell596ProofBoxRH: React.FC = () => {
  const [rh, setRh] = useState(78);
  const onStep = useCallback(() => setRh(prev => stepBoundedWalk(prev, 68, 86)), []);
  const loop = useAutonomousLoop({ id: 596, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={596} label="Proof Box RH%" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <rect x="6" y="8" width="36" height="30" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          <path d="M 13 33 Q 24 22 35 33 Z" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.1" />
          {[14, 24, 34].map(x => (
            <path key={x} d={`M ${x} 20 Q ${x - 2} 15 ${x + 1} 12`} fill="none" stroke="var(--green)" strokeWidth="1.4" strokeLinecap="round" opacity={rh / 95} />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{rh}%</span>
          <span className="spec-sub">27°C chamber</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 597. Wok Hei BTU */
export const Cell597WokHeiBTU: React.FC = () => {
  const [kbtu, setKbtu] = useState(85);
  const onStep = useCallback(() => setKbtu(prev => stepBoundedWalk(prev, 35, 165)), []);
  const loop = useAutonomousLoop({ id: 597, interval: [1450, 2250], onStep });
  const fh = Math.round((kbtu / 165) * 18);

  return (
    <SpecimenCell id={597} label="Wok Hei BTU" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 46" width="44" height="42" className="spec-svg" aria-hidden="true">
          <path d="M 8 12 Q 24 25 40 12" fill="none" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="40" y1="12" x2="46" y2="9" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <polygon points={`24,${39 - fh} 16,39 32,39`} fill="var(--accent)" opacity="0.88" />
          <polygon points={`24,${40 - fh * 0.65} 19,40 29,40`} fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{kbtu}k</span>
          <span className="spec-sub">BTU jet ring</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 598. Brine Salt % */
export const Cell598BrineSalt: React.FC = () => {
  const [pct, setPct] = useState(2.5);
  const onStep = useCallback(() => setPct(prev => Number((stepBoundedWalk(Math.round(prev * 10), 15, 55) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 598, interval: [1600, 2500], onStep });
  const grains = Math.max(3, Math.round(pct * 2));

  return (
    <SpecimenCell id={598} label="Brine Salt %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 46" width="40" height="42" className="spec-svg" aria-hidden="true">
          <rect x="8" y="8" width="28" height="32" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="10" y="18" width="24" height="20" rx="2" fill="var(--green)" opacity="0.35" />
          {Array.from({ length: grains }, (_, i) => (
            <rect key={i} x={13 + (i % 3) * 7} y={22 + Math.floor(i / 3) * 5} width="2.6" height="2.6" rx="0.5" fill="var(--ink)" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{pct.toFixed(1)}%</span>
          <span className="spec-sub">NaCl lacto</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 599. Pasta Die # */
export const Cell599PastaDie: React.FC = () => {
  const [die, setDie] = useState(14);
  const onStep = useCallback(() => setDie(prev => stepBoundedWalk(prev, 1, 92)), []);
  const loop = useAutonomousLoop({ id: 599, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={599} label="Pasta Die #" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="24" cy="24" r={5 + (die % 6)} fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.4" />
          {[0, 60, 120, 180, 240, 300].map(a => (
            <circle key={a} cx={24 + 13 * Math.cos((a * Math.PI) / 180)} cy={24 + 13 * Math.sin((a * Math.PI) / 180)} r="1.4" fill="var(--ink)" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">#{die}</span>
          <span className="spec-sub">bronze die</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 600. Yeast Cells M */
export const Cell600YeastCells: React.FC = () => {
  const [m, setM] = useState(24);
  const onStep = useCallback(() => setM(p => (p >= 96 ? 12 : p * 2)), []);
  const loop = useAutonomousLoop({ id: 600, interval: [1400, 2200], onStep });
  const buds = m <= 12 ? 3 : m <= 24 ? 5 : m <= 48 ? 7 : 9;

  return (
    <SpecimenCell id={600} label="Yeast Cells M" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          {Array.from({ length: buds }, (_, i) => (
            <ellipse key={i} cx={14 + (i % 3) * 10} cy={14 + Math.floor(i / 3) * 10} rx="3.4" ry="2.4" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="0.9" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{m}M</span>
          <span className="spec-sub">cells / mL</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 601. Crumb Alveoli */
export const Cell601CrumbAlveoli: React.FC = () => {
  const [pores, setPores] = useState(6);
  const onStep = useCallback(() => setPores(prev => stepBoundedWalk(prev, 3, 10)), []);
  const loop = useAutonomousLoop({ id: 601, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={601} label="Crumb Alveoli" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 42" width="46" height="38" className="spec-svg" aria-hidden="true">
          <path d="M 6 24 C 6 10 44 10 44 24 L 42 36 L 8 36 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          {Array.from({ length: pores }, (_, i) => (
            <circle key={i} cx={12 + (i % 5) * 6.5} cy={21 + Math.floor(i / 5) * 8} r={1.8 + (i % 2) * 0.9} fill="var(--cell-bg)" stroke="var(--muted)" strokeWidth="0.8" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{pores}0%</span>
          <span className="spec-sub">open crumb</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 602. Caramel Stage °C */
export const Cell602CaramelStage: React.FC = () => {
  const [c, setC] = useState(168);
  const onStep = useCallback(() => setC(p => (p >= 186 ? 156 : p + 6)), []);
  const loop = useAutonomousLoop({ id: 602, interval: [1450, 2300], onStep });
  const dark = c >= 175;

  return (
    <SpecimenCell id={602} label="Caramel Stage °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 6 20 L 42 20 L 38 38 L 10 38 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="2" y1="22" x2="8" y2="22" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 10 27 Q 24 23 38 27 L 36 36 L 12 36 Z" fill={dark ? 'var(--accent)' : 'var(--accent-2)'} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: dark ? 'var(--accent)' : 'var(--accent-2)' }}>{c}°C</span>
          <span className="spec-sub">{c >= 178 ? 'dark amber' : 'light amber'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 603. Sous-Vide Bath */
export const Cell603SousVideBath: React.FC = () => {
  const [temp, setTemp] = useState(56.5);
  const onStep = useCallback(() => setTemp(prev => Number((stepBoundedWalk(Math.round(prev * 10), 520, 645) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 603, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={603} label="Sous-Vide Bath" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 46" width="44" height="42" className="spec-svg" aria-hidden="true">
          <rect x="6" y="16" width="36" height="24" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          <path d="M 8 24 Q 16 20 24 24 T 40 24" fill="none" stroke="var(--green)" strokeWidth="1.6" />
          <rect x="30" y="6" width="7" height="26" rx="2" fill="var(--ink)" />
          <circle cx="33.5" cy="11" r="1.8" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{temp.toFixed(1)}°</span>
          <span className="spec-sub">±0.1°C circ</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 604. Cheese Rind Days */
export const Cell604CheeseRind: React.FC = () => {
  const [days, setDays] = useState(90);
  const onStep = useCallback(() => setDays(p => (p >= 360 ? 30 : p + 45)), []);
  const loop = useAutonomousLoop({ id: 604, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={604} label="Cheese Rind Days" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 40" width="46" height="36" className="spec-svg" aria-hidden="true">
          <path d="M 6 30 L 42 12 L 42 30 Z" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1="6" y1="30" x2="42" y2="30" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
          <circle cx="29" cy="24" r="2.2" fill="var(--cell-bg)" />
          <circle cx="36" cy="21" r="1.6" fill="var(--cell-bg)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{days}d</span>
          <span className="spec-sub">cave affinage</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 605. Olive Press Cold */
export const Cell605OlivePress: React.FC = () => {
  const [yieldPct, setYieldPct] = useState(19);
  const onStep = useCallback(() => setYieldPct(prev => stepBoundedWalk(prev, 11, 26)), []);
  const loop = useAutonomousLoop({ id: 605, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={605} label="Olive Press Cold" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <line x1="23" y1="6" x2="23" y2="20" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="9" y="18" width="28" height="7" rx="2" fill="var(--ink)" />
          <ellipse cx="18" cy="29" rx="4" ry="3" fill="var(--green)" />
          <ellipse cx="28" cy="29" rx="4" ry="3" fill="var(--green)" />
          <path d="M 23 34 C 26 37 26 42 23 42 C 20 42 20 37 23 34 Z" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: 'var(--green)' }}>{yieldPct}%</span>
          <span className="spec-sub">24°C cold press</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 606. Saffron Bloom */
export const Cell606SaffronBloom: React.FC = () => {
  const [strands, setStrands] = useState(12);
  const onStep = useCallback(() => setStrands(prev => stepBoundedWalk(prev, 4, 24)), []);
  const loop = useAutonomousLoop({ id: 606, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={606} label="Saffron Bloom" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <path d="M 8 22 C 8 36 38 36 38 22 Z" fill="var(--accent-2)" opacity={0.3 + (strands / 24) * 0.6} stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          {[16, 23, 30].map((x, idx) => (
            <path key={x} d={`M ${x} 22 Q ${x - 2 + idx} 13 ${x + 3} 9`} fill="none" stroke="var(--accent)" strokeWidth="1.7" strokeLinecap="round" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: 'var(--accent)' }}>{strands}</span>
          <span className="spec-sub">stigmas steep</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 607. Grain Mill Mesh */
export const Cell607GrainMillMesh: React.FC = () => {
  const types = ['00', 'T55', 'T80', 'T110'];
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(i => (i + 1) % types.length), [types.length]);
  const loop = useAutonomousLoop({ id: 607, interval: [1500, 2350], onStep });
  const gap = 4 + idx * 2;

  return (
    <SpecimenCell id={607} label="Grain Mill Mesh" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <circle cx="23" cy="23" r="17" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          {[14, 23, 32].map(p => (
            <g key={p}>
              <line x1={p} y1="10" x2={p} y2="36" stroke="var(--ink)" strokeWidth={gap > 6 ? 1.2 : 1.7} opacity="0.7" />
              <line x1="10" y1={p} x2="36" y2={p} stroke="var(--ink)" strokeWidth={gap > 6 ? 1.2 : 1.7} opacity="0.7" />
            </g>
          ))}
          <circle cx="23" cy="23" r="3" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{types[idx]}</span>
          <span className="spec-sub">{[55, 65, 80, 88][idx]}% extract</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 608. Honey Moisture % */
export const Cell608HoneyMoisture: React.FC = () => {
  const [pct, setPct] = useState(17.2);
  const onStep = useCallback(() => setPct(prev => Number((stepBoundedWalk(Math.round(prev * 10), 148, 198) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 608, interval: [1650, 2550], onStep });
  const capped = pct <= 18.6;

  return (
    <SpecimenCell id={608} label="Honey Moisture %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <polygon points="23,5 37,13 37,29 23,37 9,29 9,13" fill="var(--accent-2)" opacity="0.88" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <polygon points="23,11 31,16 31,26 23,31 15,26 15,16" fill="none" stroke="var(--cell-bg)" strokeWidth="1.2" />
          <circle cx="23" cy="21" r="3.2" fill={capped ? 'var(--green)' : 'var(--accent)'} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: 'var(--accent-2)' }}>{pct.toFixed(1)}%</span>
          <span className="spec-sub">{capped ? 'capped hive' : 'unripe nectar'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 609. Cask Angel Share */
export const Cell609CaskAngelShare: React.FC = () => {
  const [yr, setYr] = useState(8);
  const onStep = useCallback(() => setYr(y => (y >= 20 ? 2 : y + 3)), []);
  const loop = useAutonomousLoop({ id: 609, interval: [1550, 2400], onStep });
  const left = 100 - yr * 2;
  const fillH = Math.round((left / 100) * 26);

  return (
    <SpecimenCell id={609} label="Cask Angel Share" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 46" width="40" height="42" className="spec-svg" aria-hidden="true">
          <path d="M 12 8 Q 6 23 12 38 L 32 38 Q 38 23 32 8 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="11" y={37 - fillH} width="22" height={fillH} rx="2" fill="var(--accent-2)" opacity="0.75" style={{ transition: 'y 0.4s ease, height 0.4s ease' }} />
          <line x1="9" y1="16" x2="35" y2="16" stroke="var(--ink)" strokeWidth="1.6" />
          <line x1="9" y1="30" x2="35" y2="30" stroke="var(--ink)" strokeWidth="1.6" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{left}%</span>
          <span className="spec-sub">oak yr {yr}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 610. Koji Spore h */
export const Cell610KojiSpore: React.FC = () => {
  const [hr, setHr] = useState(24);
  const onStep = useCallback(() => setHr(h => (h >= 48 ? 12 : h + 6)), []);
  const loop = useAutonomousLoop({ id: 610, interval: [1450, 2250], onStep });
  const hypha = Math.round((hr / 48) * 14);

  return (
    <SpecimenCell id={610} label="Koji Spore h" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <ellipse cx="24" cy="24" rx="14" ry="8" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
            <line key={a} x1="24" y1="24" x2={24 + (6 + hypha) * Math.cos((a * Math.PI) / 180)} y2={24 + (4 + hypha * 0.55) * Math.sin((a * Math.PI) / 180)} stroke="var(--green)" strokeWidth="1.3" strokeLinecap="round" />
          ))}
          <circle cx="24" cy="24" r="3" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{hr}h</span>
          <span className="spec-sub">32°C mycelium</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 611. Matcha Whisk rpm */
export const Cell611MatchaWhisk: React.FC = () => {
  const [rpm, setRpm] = useState(260);
  const onStep = useCallback(() => setRpm(prev => stepBoundedWalk(prev, 140, 380)), []);
  const loop = useAutonomousLoop({ id: 611, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={611} label="Matcha Whisk rpm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 46" width="44" height="42" className="spec-svg" aria-hidden="true">
          <path d="M 8 24 C 8 38 40 38 40 24 Z" fill="var(--green)" opacity="0.28" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M 18 8 L 30 8 L 33 22 C 33 27 15 27 15 22 Z" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          {[19, 24, 29].map(x => <line key={x} x1={x} y1="12" x2={x} y2="25" stroke="var(--green)" strokeWidth="1.4" strokeLinecap="round" />)}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: 'var(--green)' }}>{rpm}</span>
          <span className="spec-sub">chasen microfoam</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 612. Smoke Ring mm */
export const Cell612SmokeRing: React.FC = () => {
  const [mm, setMm] = useState(7);
  const onStep = useCallback(() => setMm(prev => stepBoundedWalk(prev, 2, 12)), []);
  const loop = useAutonomousLoop({ id: 612, interval: [1600, 2500], onStep });
  const ring = Number((1.5 + mm * 0.42).toFixed(1));

  return (
    <SpecimenCell id={612} label="Smoke Ring mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 52 40" width="48" height="36" className="spec-svg" aria-hidden="true">
          <rect x="4" y="6" width="44" height="28" rx="9" fill="var(--accent)" />
          <rect x={4 + ring} y={6 + ring} width={44 - ring * 2} height={28 - ring * 2} rx="5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{mm} mm</span>
          <span className="spec-sub">NO myoglobin</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 613. Gelato Overrun % */
export const Cell613GelatoOverrun: React.FC = () => {
  const [air, setAir] = useState(32);
  const onStep = useCallback(() => setAir(prev => stepBoundedWalk(prev, 18, 55)), []);
  const loop = useAutonomousLoop({ id: 613, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={613} label="Gelato Overrun %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <path d="M 14 23 A 9 9 0 0 1 32 23 Z" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.4" />
          <polygon points="15,24 31,24 23,41" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          <circle cx="20" cy="18" r="1.4" fill="var(--cell-bg)" />
          <circle cx="26" cy="19" r="1.1" fill="var(--cell-bg)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">+{air}%</span>
          <span className="spec-sub">whipped air</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 614. Gelatin Bloom g */
export const Cell614GelatinBloom: React.FC = () => {
  const grades = [125, 160, 200, 240, 280];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(i => (i + 1) % grades.length), [grades.length]);
  const loop = useAutonomousLoop({ id: 614, interval: [1550, 2450], onStep });
  const dip = 6 - idx;

  return (
    <SpecimenCell id={614} label="Gelatin Bloom g" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <rect x="8" y="20" width="30" height="18" rx="3" fill="var(--accent-2)" opacity="0.6" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="18" y={7 + dip} width="10" height="16" rx="2" fill="var(--ink)" style={{ transition: 'y 0.35s ease' }} />
          <path d={`M 10 20 Q 23 ${20 + dip * 1.4} 36 20`} fill="none" stroke="var(--accent)" strokeWidth="1.8" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{grades[idx]}g</span>
          <span className="spec-sub">{idx >= 3 ? 'platinum' : 'silver'} leaf</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 615. Blind Pie Weight */
export const Cell615BlindPieWeight: React.FC = () => {
  const [beads, setBeads] = useState(14);
  const onStep = useCallback(() => setBeads(prev => stepBoundedWalk(prev, 8, 20)), []);
  const loop = useAutonomousLoop({ id: 615, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={615} label="Blind Pie Weight" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 42" width="46" height="38" className="spec-svg" aria-hidden="true">
          <polygon points="5,18 45,18 39,34 11,34" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          {Array.from({ length: Math.min(8, Math.round(beads / 2)) }, (_, i) => (
            <circle key={i} cx={13 + (i % 4) * 7.5} cy={22 + Math.floor(i / 4) * 6} r="2.6" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="0.9" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{beads * 25}g</span>
          <span className="spec-sub">{beads} ceramic beads</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 616. Cider Gravity SG */
export const Cell616CiderGravitySG: React.FC = () => {
  const [pts, setPts] = useState(52);
  const onStep = useCallback(() => setPts(p => (p <= 4 ? 54 : p - 8)), []);
  const loop = useAutonomousLoop({ id: 616, interval: [1550, 2400], onStep });
  const stemY = 8 + Math.round(((54 - pts) / 50) * 14);

  return (
    <SpecimenCell id={616} label="Cider Gravity SG" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 48" width="38" height="44" className="spec-svg" aria-hidden="true">
          <rect x="12" y="14" width="18" height="28" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <rect x="13" y="20" width="16" height="21" rx="2" fill="var(--accent-2)" opacity="0.55" />
          <g transform={`translate(0, ${stemY - 12})`} style={{ transition: 'transform 0.4s ease' }}>
            <line x1="21" y1="6" x2="21" y2="30" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="21" cy="31" r="3.4" fill="var(--accent)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">1.{String(pts).padStart(3, '0')}</span>
          <span className="spec-sub">{((56 - pts) * 0.13).toFixed(1)}% ABV</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 617. Chili Drying % */
export const Cell617ChiliDrying: React.FC = () => {
  const [moist, setMoist] = useState(44);
  const onStep = useCallback(() => setMoist(m => (m <= 12 ? 78 : m - 14)), []);
  const loop = useAutonomousLoop({ id: 617, interval: [1500, 2350], onStep });
  const dry = moist < 25;

  return (
    <SpecimenCell id={617} label="Chili Drying %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <rect x="8" y="10" width="92" height="12" rx="6" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="10" y="12" width={Math.max(8, Math.round((moist / 80) * 88))} height="8" rx="4" fill={dry ? 'var(--accent)' : 'var(--green)'} style={{ transition: 'width 0.4s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem', color: dry ? 'var(--accent)' : 'var(--ink)' }}>{moist}%</span>
          <span className="spec-sub">residual H₂O</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 618. Biscuit Lamina */
export const Cell618BiscuitLamina: React.FC = () => {
  const [folds, setFolds] = useState(8);
  const onStep = useCallback(() => setFolds(f => (f >= 32 ? 4 : f * 2)), []);
  const loop = useAutonomousLoop({ id: 618, interval: [1450, 2250], onStep });
  const stack = folds <= 4 ? 3 : folds <= 8 ? 4 : folds <= 16 ? 5 : 6;

  return (
    <SpecimenCell id={618} label="Biscuit Lamina" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          {Array.from({ length: stack }, (_, i) => (
            <rect key={i} x="7" y={34 - i * 5} width="34" height="3.6" rx="1.8" fill={i % 2 === 0 ? 'var(--accent-2)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="0.9" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{folds}</span>
          <span className="spec-sub">flaky strata</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 619. Vinegar Mother */
export const Cell619VinegarMother: React.FC = () => {
  const [acidity, setAcidity] = useState(4.8);
  const onStep = useCallback(() => setAcidity(prev => Number((stepBoundedWalk(Math.round(prev * 10), 32, 68) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 619, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={619} label="Vinegar Mother" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 46" width="40" height="42" className="spec-svg" aria-hidden="true">
          <rect x="8" y="8" width="28" height="32" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="10" y="20" width="24" height="18" rx="2" fill="var(--accent-2)" opacity="0.55" />
          <ellipse cx="22" cy="19" rx="11" ry="3.2" fill="var(--accent)" opacity="0.78" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{acidity.toFixed(1)}%</span>
          <span className="spec-sub">acetic pellicle</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 620. Hearth Dome °C */
export const Cell620HearthDome: React.FC = () => {
  const [deg, setDeg] = useState(455);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, 380, 495)), []);
  const loop = useAutonomousLoop({ id: 620, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={620} label="Hearth Dome °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 44" width="46" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 6 34 A 19 19 0 0 1 44 34 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M 16 34 A 9 9 0 0 1 34 34 Z" fill="var(--dark-card)" />
          <polygon points="25,22 21,33 29,33" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: 'var(--accent)' }}>{deg}°C</span>
          <span className="spec-sub">90s Neapolitan</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
