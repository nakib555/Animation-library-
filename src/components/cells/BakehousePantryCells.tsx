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

  return (
    <SpecimenCell id={591} label="Sourdough Bulk %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 22, height: 38, borderRadius: 4, border: '1.5px solid var(--ink)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: `${rise}%`, background: 'var(--accent-2)', transition: 'height 0.45s ease' }} />
        </div>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>+{rise}%</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.3rem' }}>{layers}×</span>
        <span className="roman-sub">{turns} book turns</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 38" width="42" height="34" aria-hidden="true">
          <path d={`M 6 32 Q 23 ${26 - cm * 1.8} 40 32 Z`} fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.4" />
        </svg>
        <span className="gauge-val">+{cm}cm</span>
      </div>
    </SpecimenCell>
  );
};

/* 594. Scoville SHU */
export const Cell594ScovilleSHU: React.FC = () => {
  const [shu, setShu] = useState(35);
  const onStep = useCallback(() => setShu(prev => stepBoundedWalk(prev, 5, 350)), []);
  const loop = useAutonomousLoop({ id: 594, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={594} label="Scoville SHU" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.16rem', color: shu > 150 ? 'var(--accent)' : 'var(--ink)' }}>{shu}k</span>
        <span className="roman-sub">SHU capsaicin</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 84 30" width="80" height="28" aria-hidden="true">
          <polyline fill="none" stroke="var(--ink)" strokeWidth="1.6" points="6,24 28,6 54,22 78,15" />
          <circle cx={[28, 54, 78][idx]} cy={[6, 22, 15][idx]} r="3.5" fill="var(--accent)" />
        </svg>
        <span className="roman-sub">Beta-V {stages[idx]}°C</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.25rem' }}>{rh}%</span>
        <span className="roman-sub">27°C ferment</span>
      </div>
    </SpecimenCell>
  );
};

/* 597. Wok Hei BTU */
export const Cell597WokHeiBTU: React.FC = () => {
  const [kbtu, setKbtu] = useState(85);
  const onStep = useCallback(() => setKbtu(prev => stepBoundedWalk(prev, 35, 165)), []);
  const loop = useAutonomousLoop({ id: 597, interval: [1450, 2250], onStep });
  const fh = Math.round((kbtu / 165) * 20);

  return (
    <SpecimenCell id={597} label="Wok Hei BTU" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 40" width="34" height="36" aria-hidden="true">
          <path d="M 6 12 Q 19 22 32 12" fill="none" stroke="var(--ink)" strokeWidth="2.4" />
          <polygon points={`19,${36 - fh} 13,36 25,36`} fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{kbtu}k</span>
      </div>
    </SpecimenCell>
  );
};

/* 598. Brine Salt % */
export const Cell598BrineSalt: React.FC = () => {
  const [pct, setPct] = useState(2.5);
  const onStep = useCallback(() => setPct(prev => Number((stepBoundedWalk(Math.round(prev * 10), 15, 55) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 598, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={598} label="Brine Salt %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{pct.toFixed(1)}%</span>
        <span className="roman-sub">NaCl salinity</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
          <circle cx="20" cy="20" r="16" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.4" />
          <circle cx="20" cy="20" r={4 + (die % 6)} fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.12rem' }}>#{die}</span>
      </div>
    </SpecimenCell>
  );
};

/* 600. Yeast Cells M */
export const Cell600YeastCells: React.FC = () => {
  const [m, setM] = useState(24);
  const onStep = useCallback(() => setM(p => (p >= 96 ? 12 : p * 2)), []);
  const loop = useAutonomousLoop({ id: 600, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={600} label="Yeast Cells M" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{m}M</span>
        <span className="roman-sub">cells / mL</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 38" width="42" height="34" aria-hidden="true">
          <rect x="4" y="6" width="38" height="26" rx="8" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {Array.from({ length: pores }, (_, i) => (
            <circle key={i} cx={11 + (i % 4) * 8} cy={14 + Math.floor(i / 4) * 8} r={1.8 + (i % 2)} fill="var(--cell-bg)" />
          ))}
        </svg>
        <span className="gauge-val">{pores}0%</span>
      </div>
    </SpecimenCell>
  );
};

/* 602. Caramel Stage °C */
export const Cell602CaramelStage: React.FC = () => {
  const [c, setC] = useState(168);
  const onStep = useCallback(() => setC(p => (p >= 186 ? 156 : p + 6)), []);
  const loop = useAutonomousLoop({ id: 602, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={602} label="Caramel Stage °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: c >= 175 ? 'var(--accent)' : 'var(--accent-2)' }}>{c}°C</span>
        <span className="roman-sub">{c >= 178 ? 'dark amber' : 'light amber'}</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{temp.toFixed(1)}°</span>
        <span className="roman-sub">±0.1°C circ</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 36" width="40" height="32" aria-hidden="true">
          <path d="M 6 28 L 38 14 L 38 28 Z" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.4" />
        </svg>
        <span className="gauge-val">{days}d</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: 'var(--green)' }}>{yieldPct}%</span>
        <span className="roman-sub">24°C extra virgin</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: 'var(--accent)' }}>{strands}</span>
        <span className="roman-sub">stigmas steep</span>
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

  return (
    <SpecimenCell id={607} label="Grain Mill Mesh" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.25rem' }}>{types[idx]}</span>
        <span className="roman-sub">{[55, 65, 80, 88][idx]}% extract</span>
      </div>
    </SpecimenCell>
  );
};

/* 608. Honey Moisture % */
export const Cell608HoneyMoisture: React.FC = () => {
  const [pct, setPct] = useState(17.2);
  const onStep = useCallback(() => setPct(prev => Number((stepBoundedWalk(Math.round(prev * 10), 148, 198) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 608, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={608} label="Honey Moisture %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: 'var(--accent-2)' }}>{pct.toFixed(1)}%</span>
        <span className="roman-sub">{pct <= 18.6 ? 'capped hive' : 'unripe nectar'}</span>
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

  return (
    <SpecimenCell id={609} label="Cask Angel Share" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{left}%</span>
        <span className="roman-sub">oak yr {yr}</span>
      </div>
    </SpecimenCell>
  );
};

/* 610. Koji Spore h */
export const Cell610KojiSpore: React.FC = () => {
  const [hr, setHr] = useState(24);
  const onStep = useCallback(() => setHr(h => (h >= 48 ? 12 : h + 6)), []);
  const loop = useAutonomousLoop({ id: 610, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={610} label="Koji Spore h" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{hr}h</span>
        <span className="roman-sub">32°C mycelium</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: 'var(--green)' }}>{rpm}</span>
        <span className="roman-sub">chasen microfoam</span>
      </div>
    </SpecimenCell>
  );
};

/* 612. Smoke Ring mm */
export const Cell612SmokeRing: React.FC = () => {
  const [mm, setMm] = useState(7);
  const onStep = useCallback(() => setMm(prev => stepBoundedWalk(prev, 2, 12)), []);
  const loop = useAutonomousLoop({ id: 612, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={612} label="Smoke Ring mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 34, height: 24, borderRadius: 6, border: `${Math.max(2, mm * 0.45)}px solid var(--accent)`, background: 'var(--track)' }} />
        <span className="gauge-val">{mm}mm</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>+{air}%</span>
        <span className="roman-sub">whipped air</span>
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

  return (
    <SpecimenCell id={614} label="Gelatin Bloom g" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{grades[idx]}g</span>
        <span className="roman-sub">{idx >= 3 ? 'platinum' : 'silver'} leaf</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{beads * 25}g</span>
        <span className="roman-sub">{beads} ceramic beads</span>
      </div>
    </SpecimenCell>
  );
};

/* 616. Cider Gravity SG */
export const Cell616CiderGravitySG: React.FC = () => {
  const [pts, setPts] = useState(52);
  const onStep = useCallback(() => setPts(p => (p <= 4 ? 54 : p - 8)), []);
  const loop = useAutonomousLoop({ id: 616, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={616} label="Cider Gravity SG" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.16rem' }}>1.{String(pts).padStart(3, '0')}</span>
        <span className="roman-sub">{((56 - pts) * 0.13).toFixed(1)}% ABV</span>
      </div>
    </SpecimenCell>
  );
};

/* 617. Chili Drying % */
export const Cell617ChiliDrying: React.FC = () => {
  const [moist, setMoist] = useState(44);
  const onStep = useCallback(() => setMoist(m => (m <= 12 ? 78 : m - 14)), []);
  const loop = useAutonomousLoop({ id: 617, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={617} label="Chili Drying %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: moist < 25 ? 'var(--accent)' : 'var(--ink)' }}>{moist}%</span>
        <span className="roman-sub">residual H₂O</span>
      </div>
    </SpecimenCell>
  );
};

/* 618. Biscuit Lamina */
export const Cell618BiscuitLamina: React.FC = () => {
  const [folds, setFolds] = useState(8);
  const onStep = useCallback(() => setFolds(f => (f >= 32 ? 4 : f * 2)), []);
  const loop = useAutonomousLoop({ id: 618, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={618} label="Biscuit Lamina" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{folds}</span>
        <span className="roman-sub">flaky strata</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{acidity.toFixed(1)}%</span>
        <span className="roman-sub">acetic acid</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: 'var(--accent)' }}>{deg}°C</span>
        <span className="roman-sub">90s Neapolitan</span>
      </div>
    </SpecimenCell>
  );
};
