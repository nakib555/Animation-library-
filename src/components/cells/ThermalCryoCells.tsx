import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { computeCarnotEfficiency,
  pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 951. Carnot Limit η% */
export const Cell951CarnotLimit: React.FC = () => {
  const [thot, setThot] = useState(600);
  const onStep = useCallback(() => setThot(p => stepBoundedWalk(p, 400, 1200)), []);
  const loop = useAutonomousLoop({ id: 951, interval: [1550, 2400], onStep });
  const eta = computeCarnotEfficiency(300, thot);

  return (
    <SpecimenCell id={951} label="Carnot Limit η%" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.35rem' }}>η {eta}%</div>
        <span className="roman-sub">300K → {thot}K</span>
      </div>
    </SpecimenCell>
  );
};

/* 952. Cryostat mK */
export const Cell952CryostatMK: React.FC = () => {
  const [mk, setMk] = useState(15);
  const onStep = useCallback(() => setMk(p => stepBoundedWalk(p, 8, 95)), []);
  const loop = useAutonomousLoop({ id: 952, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={952} label="Cryostat mK" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 36 44" width="32" height="40" aria-hidden="true">
          {[8, 16, 24, 32].map((y, i) => (
            <rect key={y} x={6 + i * 2} y={y} width={24 - i * 4} height="4" rx="1" fill={i === 3 ? 'var(--accent-2)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="0.9" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{mk}mK</span>
      </div>
    </SpecimenCell>
  );
};

/* 953. Stirling Phase */
export const Cell953StirlingPhase: React.FC = () => {
  const [deg, setDeg] = useState(0);
  const onStep = useCallback(() => setDeg(p => (p + 90) % 360), []);
  const loop = useAutonomousLoop({ id: 953, interval: [1100, 1750], onStep });
  const p1 = Math.sin((deg * Math.PI) / 180) * 6;
  const p2 = Math.sin(((deg + 90) * Math.PI) / 180) * 6;

  return (
    <SpecimenCell id={953} label="Stirling Phase" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 40" width="38" height="36" aria-hidden="true">
          <rect x="8" y="6" width="10" height="28" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="24" y="6" width="10" height="28" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="9" y={18 + p1} width="8" height="6" fill="var(--accent)" />
          <rect x="25" y={18 + p2} width="8" height="6" fill="var(--accent-2)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{deg}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 954. Peltier Cold ΔT */
export const Cell954PeltierCold: React.FC = () => {
  const [dt, setDt] = useState(28);
  const onStep = useCallback(() => setDt(p => stepBoundedWalk(p, 8, 52)), []);
  const loop = useAutonomousLoop({ id: 954, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={954} label="Peltier Cold ΔT" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 84, height: 14, borderRadius: 4, background: 'linear-gradient(90deg, var(--accent-2), var(--accent))' }} />
        <span className="gauge-val">ΔT {dt}°C</span>
      </div>
    </SpecimenCell>
  );
};

/* 955. Wien Peak nm */
export const Cell955WienPeakNm: React.FC = () => {
  const [kelvin, setKelvin] = useState(4800);
  const onStep = useCallback(() => setKelvin(p => stepBoundedWalk(p, 2400, 9000)), []);
  const loop = useAutonomousLoop({ id: 955, interval: [1500, 2350], onStep });
  const peakNm = Math.round(2898000 / kelvin);

  return (
    <SpecimenCell id={955} label="Wien Peak nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem' }}>{peakNm}nm</div>
        <span className="roman-sub">{kelvin}K Blackbody</span>
      </div>
    </SpecimenCell>
  );
};

/* 956. Latent 0°C Hold */
export const Cell956LatentHold: React.FC = () => {
  const [icePct, setIcePct] = useState(50);
  const onStep = useCallback(() => setIcePct(p => stepBoundedWalk(p, 10, 90)), []);
  const loop = useAutonomousLoop({ id: 956, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={956} label="Latent 0°C Hold" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 26" width="88" height="24" aria-hidden="true">
          <polyline points="6,22 28,13 64,13 86,4" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx={28 + (icePct / 100) * 36} cy="13" r="3.2" fill="var(--accent-2)" />
        </svg>
        <span className="roman-sub">0.0°C · {icePct}% Melt</span>
      </div>
    </SpecimenCell>
  );
};

/* 957. Superfluid Climb */
export const Cell957SuperfluidClimb: React.FC = () => {
  const [drop, setDrop] = useState(3);
  const onStep = useCallback(() => setDrop(p => (p % 6) + 1), []);
  const loop = useAutonomousLoop({ id: 957, interval: [1250, 2000], onStep });

  return (
    <SpecimenCell id={957} label="Superfluid Climb" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 40 44" width="36" height="40" aria-hidden="true">
          <path d="M10,8 L10,32 L30,32 L30,8" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M11,20 L29,20 L29,31 L11,31 Z" fill="var(--accent-2)" opacity="0.5" />
          <circle cx="20" cy={34 + (drop % 3) * 2.5} r="2.2" fill="var(--accent-2)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>2.17K</span>
      </div>
    </SpecimenCell>
  );
};

/* 958. Dewar Vacuum Pa */
export const Cell958DewarVacuum: React.FC = () => {
  const [exp, setExp] = useState(-4);
  const onStep = useCallback(() => setExp(p => stepBoundedWalk(p, -6, -1)), []);
  const loop = useAutonomousLoop({ id: 958, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={958} label="Dewar Vacuum Pa" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem' }}>
          10<sup style={{ color: 'var(--accent-2)', fontSize: '0.85rem' }}>{exp}</sup> Pa
        </div>
        <span className="roman-sub">MLI Jacket</span>
      </div>
    </SpecimenCell>
  );
};

/* 959. Bolometer µW */
export const Cell959BolometerUW: React.FC = () => {
  const [uw, setUw] = useState(42);
  const onStep = useCallback(() => setUw(p => stepBoundedWalk(p, 8, 95)), []);
  const loop = useAutonomousLoop({ id: 959, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={959} label="Bolometer µW" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 26" width="88" height="24" aria-hidden="true">
          <path d="M10,13 L26,13 L30,7 L36,19 L42,7 L48,19 L54,7 L60,19 L64,13 L82,13" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
        </svg>
        <span className="gauge-val">{uw} µW IR</span>
      </div>
    </SpecimenCell>
  );
};

/* 960. Heat Pipe Wick */
export const Cell960HeatPipeWick: React.FC = () => {
  const [watts, setWatts] = useState(65);
  const onStep = useCallback(() => setWatts(p => stepBoundedWalk(p, 20, 125)), []);
  const loop = useAutonomousLoop({ id: 960, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={960} label="Heat Pipe Wick" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 24" width="88" height="22" aria-hidden="true">
          <rect x="6" y="4" width="80" height="16" rx="8" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="16" y1="10" x2="76" y2="10" stroke="var(--accent)" strokeWidth="2" strokeDasharray="4 3" />
          <line x1="76" y1="15" x2="16" y2="15" stroke="var(--accent-2)" strokeWidth="2" strokeDasharray="4 3" />
        </svg>
        <span className="roman-sub">{watts}W Flux</span>
      </div>
    </SpecimenCell>
  );
};

/* 961. Leidenfrost Hover */
export const Cell961LeidenfrostHover: React.FC = () => {
  const [temp, setTemp] = useState(210);
  const onStep = useCallback(() => setTemp(p => stepBoundedWalk(p, 140, 280)), []);
  const loop = useAutonomousLoop({ id: 961, interval: [1450, 2300], onStep });
  const hovering = temp >= 193;

  return (
    <SpecimenCell id={961} label="Leidenfrost Hover" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 38" width="38" height="34" aria-hidden="true">
          <line x1="4" y1="32" x2="38" y2="32" stroke="var(--accent)" strokeWidth="3" />
          <circle cx="21" cy={hovering ? 20 : 25} r="7" fill="var(--accent-2)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{temp}°C</span>
      </div>
    </SpecimenCell>
  );
};

/* 962. Seebeck mV */
export const Cell962SeebeckMV: React.FC = () => {
  const [mv, setMv] = useState(14.2);
  const onStep = useCallback(() => setMv(prev => Number((stepBoundedWalk(Math.round(prev * 10), 40, 320) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 962, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={962} label="Seebeck mV" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem', color: 'var(--accent)' }}>+{mv.toFixed(1)}mV</div>
        <span className="roman-sub">Bi₂Te₃ ΔT</span>
      </div>
    </SpecimenCell>
  );
};

/* 963. Joule-Thomson K */
export const Cell963JouleThomson: React.FC = () => {
  const [bar, setBar] = useState(120);
  const onStep = useCallback(() => setBar(p => stepBoundedWalk(p, 40, 200)), []);
  const loop = useAutonomousLoop({ id: 963, interval: [1550, 2400], onStep });
  const k = Math.max(77, Math.round(290 - bar * 1.05));

  return (
    <SpecimenCell id={963} label="Joule-Thomson K" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem' }}>{k} K</div>
        <span className="roman-sub">{bar} → 1 bar</span>
      </div>
    </SpecimenCell>
  );
};

/* 964. Spin Demag mK */
export const Cell964SpinDemag: React.FC = () => {
  const [tesla, setTesla] = useState(6);
  const onStep = useCallback(() => setTesla(p => (p <= 1 ? 8 : p - 2)), []);
  const loop = useAutonomousLoop({ id: 964, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={964} label="Spin Demag mK" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 6, fontSize: '0.95rem', fontWeight: 700, color: 'var(--accent-2)' }}>
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i}>{i % 2 === 0 || tesla > 3 ? '↑' : '↓'}</span>
          ))}
        </div>
        <span className="gauge-val">{tesla}T → {tesla * 12}mK</span>
      </div>
    </SpecimenCell>
  );
};

/* 965. Radiator Louver */
export const Cell965RadiatorLouver: React.FC = () => {
  const [ang, setAng] = useState(45);
  const onStep = useCallback(() => setAng(p => stepBoundedWalk(p, 5, 85)), []);
  const loop = useAutonomousLoop({ id: 965, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={965} label="Radiator Louver" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 8 }}>
          {[0, 1, 2, 3].map(i => (
            <span key={i} style={{ width: 4, height: 22, borderRadius: 2, background: 'var(--accent)', transform: `rotate(${ang}deg)`, transition: 'transform 0.3s ease' }} />
          ))}
        </div>
        <span className="roman-sub">{ang}° Open</span>
      </div>
    </SpecimenCell>
  );
};

/* 966. Thermal Break R */
export const Cell966ThermalBreakR: React.FC = () => {
  const [rVal, setRVal] = useState(24);
  const onStep = useCallback(() => setRVal(p => stepBoundedWalk(p, 8, 42)), []);
  const loop = useAutonomousLoop({ id: 966, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={966} label="Thermal Break R" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <span style={{ width: 22, height: 18, background: 'var(--accent)', borderRadius: 2 }} />
          <span style={{ width: Math.round(rVal * 0.45), height: 18, background: 'var(--track)', border: '1px solid var(--ink)', borderRadius: 2, transition: 'width 0.3s ease' }} />
          <span style={{ width: 22, height: 18, background: 'var(--accent-2)', borderRadius: 2 }} />
        </div>
        <span className="gauge-val">R-{rVal} Barrier</span>
      </div>
    </SpecimenCell>
  );
};

/* 967. Curie Point Tc */
export const Cell967CuriePoint: React.FC = () => {
  const [temp, setTemp] = useState(680);
  const onStep = useCallback(() => setTemp(p => stepBoundedWalk(p, 520, 880)), []);
  const loop = useAutonomousLoop({ id: 967, interval: [1500, 2350], onStep });
  const ferro = temp < 770;

  return (
    <SpecimenCell id={967} label="Curie Point Tc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.2rem', color: ferro ? 'var(--accent)' : 'var(--muted)' }}>
          {temp}°C
        </div>
        <span className="roman-sub">{ferro ? 'Ferro' : 'Para (Tc 770)'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 968. Triple Point kPa */
export const Cell968TriplePoint: React.FC = () => {
  const [phase, setPhase] = useState(0);
  const onStep = useCallback(() => setPhase(p => (p + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 968, interval: [1300, 2100], onStep });
  const states = ['Solid', 'Liquid', 'Vapor'];

  return (
    <SpecimenCell id={968} label="Triple Point kPa" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 40" width="38" height="36" aria-hidden="true">
          <path d="M6,34 L21,22 L34,8 M21,22 L36,28" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="21" cy="22" r="3.5" fill="var(--accent)" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left' }}>
          <span className="num-main" style={{ fontSize: '1rem' }}>0.61kPa</span>
          <span className="roman-sub">{states[phase]}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 969. Dendrite Hex Ice */
export const Cell969DendriteHexIce: React.FC = () => {
  const [arms, setArms] = useState(3);
  const onStep = useCallback(() => setArms(p => (p % 5) + 1), []);
  const loop = useAutonomousLoop({ id: 969, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={969} label="Dendrite Hex Ice" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          {[0, 60, 120].map(a => (
            <line key={a} x1="22" y1="6" x2="22" y2="38" stroke="var(--accent-2)" strokeWidth="1.6" transform={`rotate(${a} 22 22)`} />
          ))}
          <circle cx="22" cy="22" r={2 + arms * 1.3} fill="none" stroke="var(--ink)" strokeWidth="1.2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>-15°C</span>
      </div>
    </SpecimenCell>
  );
};

/* 970. Type-K Junction */
export const Cell970TypeKJunction: React.FC = () => {
  const [deg, setDeg] = useState(420);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, 120, 980)), []);
  const loop = useAutonomousLoop({ id: 970, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={970} label="Type-K Junction" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem' }}>{deg}°C</div>
        <span className="roman-sub">{(deg * 0.041).toFixed(1)} mV EMF</span>
      </div>
    </SpecimenCell>
  );
};

/* 971. Pyroelectric ΔQ */
export const Cell971Pyroelectric: React.FC = () => {
  const [pc, setPc] = useState(18);
  const onStep = useCallback(() => setPc(p => stepBoundedWalk(p, -28, 28)), []);
  const loop = useAutonomousLoop({ id: 971, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={971} label="Pyroelectric ΔQ" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem', color: pc >= 0 ? 'var(--accent)' : 'var(--accent-2)' }}>
          {pc >= 0 ? `+${pc}` : pc} pC
        </div>
        <span className="roman-sub">dT/dt Pulse</span>
      </div>
    </SpecimenCell>
  );
};

/* 972. Regenerator Mesh */
export const Cell972RegeneratorMesh: React.FC = () => {
  const [eff, setEff] = useState(86);
  const onStep = useCallback(() => setEff(p => stepBoundedWalk(p, 68, 96)), []);
  const loop = useAutonomousLoop({ id: 972, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={972} label="Regenerator Mesh" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 88, height: 14, borderRadius: 4, background: 'repeating-linear-gradient(45deg, var(--accent-2) 0 4px, var(--track) 4px 8px)' }} />
        <span className="gauge-val">{eff}% Recovery</span>
      </div>
    </SpecimenCell>
  );
};

/* 973. PCM Wax Melt % */
export const Cell973PCMWaxMelt: React.FC = () => {
  const [melt, setMelt] = useState(60);
  const onStep = useCallback(() => setMelt(p => stepBoundedWalk(p, 10, 95)), []);
  const loop = useAutonomousLoop({ id: 973, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={973} label="PCM Wax Melt %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 28, height: 32, borderRadius: 4, border: '1.5px solid var(--ink)', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div style={{ height: `${100 - melt}%`, background: 'var(--track)' }} />
          <div style={{ height: `${melt}%`, background: 'var(--accent)' }} />
        </div>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{melt}%</span>
      </div>
    </SpecimenCell>
  );
};

/* 974. Stefan-Boltz T⁴ */
export const Cell974StefanBoltz: React.FC = () => {
  const [t, setT] = useState(2);
  const onStep = useCallback(() => setT(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 974, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={974} label="Stefan-Boltz T⁴" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem' }}>{t}⁴ = {Math.pow(t, 4)}×</div>
        <span className="roman-sub">σT⁴ Radiance</span>
      </div>
    </SpecimenCell>
  );
};

/* 975. Cold Finger Tip */
export const Cell975ColdFingerTip: React.FC = () => {
  const [k, setK] = useState(77);
  const onStep = useCallback(() => setK(p => stepBoundedWalk(p, 4, 140)), []);
  const loop = useAutonomousLoop({ id: 975, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={975} label="Cold Finger Tip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 36 44" width="32" height="40" aria-hidden="true">
          <rect x="12" y="4" width="12" height="24" fill="var(--ink)" />
          <circle cx="18" cy="31" r="6" fill="var(--accent-2)" opacity={k < 80 ? 0.95 : 0.45} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{k}K</span>
      </div>
    </SpecimenCell>
  );
};

/* 976. Bimetal Curl ° */
export const Cell976BimetalCurl: React.FC = () => {
  const [curl, setCurl] = useState(24);
  const onStep = useCallback(() => setCurl(p => stepBoundedWalk(p, -25, 45)), []);
  const loop = useAutonomousLoop({ id: 976, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={976} label="Bimetal Curl °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 38" width="42" height="34" aria-hidden="true">
          <path d={`M8,30 Q24,${26 - curl * 0.45} 40,${30 - curl * 0.45}`} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
          <path d={`M8,32 Q24,${28 - curl * 0.45} 40,${32 - curl * 0.45}`} fill="none" stroke="var(--accent-2)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{curl}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 977. Quench Coil Dump */
export const Cell977QuenchCoil: React.FC = () => {
  const [ka, setKa] = useState(11);
  const onStep = useCallback(() => setKa(p => (p <= 1 ? 14 : Math.max(0, p - 3))), []);
  const loop = useAutonomousLoop({ id: 977, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={977} label="Quench Coil Dump" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem', color: ka === 0 ? 'var(--green)' : 'var(--accent)' }}>
          {ka} kA
        </div>
        <span className="roman-sub">{ka === 0 ? 'Safe Dump' : 'Boil-Off He'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 978. Emissivity ε */
export const Cell978Emissivity: React.FC = () => {
  const [eps, setEps] = useState(88);
  const onStep = useCallback(() => setEps(p => stepBoundedWalk(p, 12, 98)), []);
  const loop = useAutonomousLoop({ id: 978, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={978} label="Emissivity ε" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <span style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--accent)', opacity: eps / 100 }} />
        <span className="num-main" style={{ fontSize: '1.1rem' }}>ε 0.{eps}</span>
      </div>
    </SpecimenCell>
  );
};

/* 979. Cryo Vial Cane */
export const Cell979CryoVialCane: React.FC = () => {
  const [slot, setSlot] = useState(2);
  const onStep = useCallback(() => setSlot(p => (p % 5) + 1), []);
  const loop = useAutonomousLoop({ id: 979, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={979} label="Cryo Vial Cane" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {[1, 2, 3, 4, 5].map(v => (
            <span key={v} style={{ width: 16, height: 5, borderRadius: 2, background: v === slot ? 'var(--accent-2)' : 'var(--track)', border: '1px solid var(--ink)' }} />
          ))}
        </div>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>Vial {slot}</span>
      </div>
    </SpecimenCell>
  );
};

/* 980. Entropy ΔS J/K */
export const Cell980EntropyDeltaS: React.FC = () => {
  const [ds, setDs] = useState(14);
  const onStep = useCallback(() => setDs(p => p + randInt(1, 6)), []);
  const loop = useAutonomousLoop({ id: 980, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={980} label="Entropy ΔS J/K" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem' }}>+{ds} J/K</div>
        <span className="roman-sub">ΔS ≥ 0 Arrow</span>
      </div>
    </SpecimenCell>
  );
};
