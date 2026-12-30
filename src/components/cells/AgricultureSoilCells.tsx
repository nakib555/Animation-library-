import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepWeightedSeries,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 861. NPK Ratio Triad */
export const Cell861NPKTriad: React.FC = () => {
  const [npk, setNpk] = useState<[number, number, number]>([10, 10, 10]);
  const onStep = useCallback(
    () =>
      setNpk(([n, p, k]) => [
        stepBoundedWalk(n, 4, 24, 3),
        stepBoundedWalk(p, 4, 24, 3),
        stepBoundedWalk(k, 4, 24, 3)
      ]),
    []
  );
  const loop = useAutonomousLoop({ id: 861, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={861} label="NPK Ratio Triad" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 28 }}>
          {npk.map((v, i) => (
            <div key={i} style={{ width: 18, height: Math.max(6, (v / 24) * 26), borderRadius: 3, background: i === 0 ? 'var(--green)' : i === 1 ? 'var(--accent)' : 'var(--accent-2)', transition: 'height 0.35s ease' }} />
          ))}
        </div>
        <span className="roman-sub">{npk.join(' · ')}</span>
      </div>
    </SpecimenCell>
  );
};

/* 862. Soil VWC % */
export const Cell862SoilVWC: React.FC = () => {
  const [vwc, setVwc] = useState(34);
  const onStep = useCallback(() => setVwc(p => stepBoundedWalk(p, 12, 62)), []);
  const loop = useAutonomousLoop({ id: 862, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={862} label="Soil VWC %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 34 44" width="30" height="40" aria-hidden="true">
          <line x1="12" y1="6" x2="12" y2="38" stroke="var(--ink)" strokeWidth="2.2" />
          <line x1="22" y1="6" x2="22" y2="38" stroke="var(--ink)" strokeWidth="2.2" />
          <rect x="6" y={38 - (vwc / 62) * 26} width="22" height={(vwc / 62) * 26} rx="2" fill="var(--accent-2)" opacity="0.5" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{vwc}%</span>
      </div>
    </SpecimenCell>
  );
};

/* 863. Growing Deg Days */
export const Cell863GDD: React.FC = () => {
  const [gdd, setGdd] = useState(420);
  const onStep = useCallback(() => setGdd(p => (p >= 1200 ? 150 : p + 85)), []);
  const loop = useAutonomousLoop({ id: 863, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={863} label="Growing Deg Days" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem' }}>{gdd}</div>
        <div style={{ width: 88, height: 6, borderRadius: 3, background: 'var(--track)', overflow: 'hidden' }}>
          <div style={{ width: `${(gdd / 1200) * 100}%`, height: '100%', background: 'var(--green)', transition: 'width 0.35s ease' }} />
        </div>
        <span className="roman-sub">GDD Σ</span>
      </div>
    </SpecimenCell>
  );
};

/* 864. Pivot Sweep Arm */
export const Cell864PivotSweep: React.FC = () => {
  const [deg, setDeg] = useState(60);
  const onStep = useCallback(() => setDeg(p => (p + 30) % 360), []);
  const loop = useAutonomousLoop({ id: 864, interval: [1150, 1850], onStep });
  const rad = ((deg - 90) * Math.PI) / 180;

  return (
    <SpecimenCell id={864} label="Pivot Sweep Arm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <circle cx="22" cy="22" r="18" fill="var(--accent-soft)" stroke="var(--green)" strokeWidth="1.2" />
          <line x1="22" y1="22" x2={22 + Math.cos(rad) * 18} y2={22 + Math.sin(rad) * 18} stroke="var(--ink)" strokeWidth="2" />
          <circle cx="22" cy="22" r="2.5" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{deg}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 865. Silage Bunker pH */
export const Cell865SilagePH: React.FC = () => {
  const [ph, setPh] = useState(4.1);
  const onStep = useCallback(() => setPh(prev => Number((stepBoundedWalk(Math.round(prev * 10), 36, 56) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 865, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={865} label="Silage Bunker pH" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.35rem', color: ph <= 4.3 ? 'var(--green)' : 'var(--accent)' }}>
          pH {ph.toFixed(1)}
        </div>
        <span className="roman-sub">{ph <= 4.3 ? 'Stable' : 'Acidifying'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 866. Seed Furrow cm */
export const Cell866SeedFurrow: React.FC = () => {
  const [cm, setCm] = useState(5);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 2, 9)), []);
  const loop = useAutonomousLoop({ id: 866, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={866} label="Seed Furrow cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 42" width="44" height="38" aria-hidden="true">
          <path d={`M4,12 L18,12 L24,${12 + cm * 2.6} L30,12 L44,12`} fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <ellipse cx="24" cy={10 + cm * 2.3} rx="3.5" ry="2.2" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{cm}cm</span>
      </div>
    </SpecimenCell>
  );
};

/* 867. Grain Auger RPM */
export const Cell867GrainAuger: React.FC = () => {
  const [rpm, setRpm] = useState(320);
  const onStep = useCallback(() => setRpm(p => stepBoundedWalk(p, 180, 540)), []);
  const loop = useAutonomousLoop({ id: 867, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={867} label="Grain Auger RPM" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 26" width="88" height="24" aria-hidden="true">
          <rect x="6" y="6" width="80" height="14" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {[0, 1, 2, 3, 4].map(i => (
            <line key={i} x1={14 + i * 15} y1="7" x2={22 + i * 15} y2="19" stroke="var(--accent)" strokeWidth="2.2" />
          ))}
        </svg>
        <span className="gauge-val">{rpm} rpm</span>
      </div>
    </SpecimenCell>
  );
};

/* 868. Hive Scale kg */
export const Cell868HiveScale: React.FC = () => {
  const [kg, setKg] = useState(38.4);
  const onStep = useCallback(() => setKg(prev => Number((stepBoundedWalk(Math.round(prev * 10), 240, 580) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 868, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={868} label="Hive Scale kg" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          {[10, 18, 26].map((y, i) => (
            <rect key={i} x="8" y={y} width="26" height="7" rx="1.5" fill={i === 0 ? 'var(--accent)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="1" />
          ))}
          <rect x="6" y="34" width="30" height="4" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{kg.toFixed(1)}kg</span>
      </div>
    </SpecimenCell>
  );
};

/* 869. Frost Fan RPM */
export const Cell869FrostFan: React.FC = () => {
  const [rpm, setRpm] = useState(540);
  const onStep = useCallback(() => setRpm(p => stepBoundedWalk(p, 240, 720)), []);
  const loop = useAutonomousLoop({ id: 869, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={869} label="Frost Fan RPM" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <g transform={`rotate(${(rpm % 180)} 21 21)`}>
            <line x1="6" y1="21" x2="36" y2="21" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
            <line x1="21" y1="6" x2="21" y2="36" stroke="var(--accent-2)" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <circle cx="21" cy="21" r="3" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{rpm}</span>
      </div>
    </SpecimenCell>
  );
};

/* 870. Drip Emitter L/h */
export const Cell870DripEmitter: React.FC = () => {
  const [lph, setLph] = useState(4);
  const onStep = useCallback(() => setLph(p => stepBoundedWalk(p, 1, 8)), []);
  const loop = useAutonomousLoop({ id: 870, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={870} label="Drip Emitter L/h" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 30" width="84" height="28" aria-hidden="true">
          <line x1="6" y1="8" x2="82" y2="8" stroke="var(--ink)" strokeWidth="3" />
          {Array.from({ length: Math.min(4, Math.ceil(lph / 2)) }, (_, i) => (
            <path key={i} d={`M${18 + i * 18},13 Q${21 + i * 18},20 ${18 + i * 18},24 Q${15 + i * 18},20 ${18 + i * 18},13 Z`} fill="var(--accent-2)" />
          ))}
        </svg>
        <span className="roman-sub">{lph}.0 L/h</span>
      </div>
    </SpecimenCell>
  );
};

/* 871. Loam Ternary Dot */
export const Cell871LoamTernary: React.FC = () => {
  const [clay, setClay] = useState(20);
  const onStep = useCallback(() => setClay(p => stepBoundedWalk(p, 10, 60)), []);
  const loop = useAutonomousLoop({ id: 871, interval: [1550, 2400], onStep });
  const x = 14 + ((100 - clay) / 100) * 18;
  const y = 36 - (clay / 100) * 28;

  return (
    <SpecimenCell id={871} label="Loam Ternary Dot" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 42" width="40" height="38" aria-hidden="true">
          <polygon points="22,6 6,37 38,37" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx={x} cy={y} r="3.5" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{clay}%C</span>
      </div>
    </SpecimenCell>
  );
};

/* 872. Bale Probe % */
export const Cell872BaleProbe: React.FC = () => {
  const [pct, setPct] = useState(14);
  const onStep = useCallback(() => setPct(p => stepBoundedWalk(p, 9, 26)), []);
  const loop = useAutonomousLoop({ id: 872, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={872} label="Bale Probe %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 30" width="84" height="28" aria-hidden="true">
          <rect x="6" y="8" width="48" height="18" rx="3" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="34" y1="17" x2="82" y2="17" stroke="var(--accent)" strokeWidth="2.4" />
        </svg>
        <span className="gauge-val">{pct}% H₂O</span>
      </div>
    </SpecimenCell>
  );
};

/* 873. Ridge Vent Louver */
export const Cell873RidgeVent: React.FC = () => {
  const [open, setOpen] = useState(35);
  const onStep = useCallback(() => setOpen(p => stepBoundedWalk(p, 5, 65)), []);
  const loop = useAutonomousLoop({ id: 873, interval: [1450, 2300], onStep });
  const lift = (open / 65) * 14;

  return (
    <SpecimenCell id={873} label="Ridge Vent Louver" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 40" width="44" height="36" aria-hidden="true">
          <line x1="6" y1="30" x2="24" y2="16" stroke="var(--ink)" strokeWidth="1.8" />
          <line x1="42" y1="30" x2="24" y2={16 - lift} stroke="var(--accent)" strokeWidth="2.2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{open}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 874. Compost Pile °C */
export const Cell874CompostPile: React.FC = () => {
  const [temp, setTemp] = useState(58);
  const onStep = useCallback(() => setTemp(p => stepBoundedWalk(p, 38, 72)), []);
  const loop = useAutonomousLoop({ id: 874, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={874} label="Compost Pile °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 30" width="80" height="28" aria-hidden="true">
          <path d="M12,28 Q42,4 72,28 Z" fill={temp >= 55 ? 'var(--accent-soft)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="42" cy="19" r="4" fill={temp >= 55 ? 'var(--accent)' : 'var(--muted)'} />
        </svg>
        <span className="roman-sub">{temp}°C Thermophilic</span>
      </div>
    </SpecimenCell>
  );
};

/* 875. Vine Bud Count */
export const Cell875VineBudCount: React.FC = () => {
  const [buds, setBuds] = useState(6);
  const onStep = useCallback(() => setBuds(p => stepBoundedWalk(p, 2, 10)), []);
  const loop = useAutonomousLoop({ id: 875, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={875} label="Vine Bud Count" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 26" width="88" height="24" aria-hidden="true">
          <path d="M6,16 Q46,10 86,15" fill="none" stroke="var(--ink)" strokeWidth="2" />
          {Array.from({ length: buds }, (_, i) => (
            <circle key={i} cx={12 + i * 8} cy={12 - (i % 2) * 3} r="2.8" fill="var(--green)" />
          ))}
        </svg>
        <span className="gauge-val">{buds} Buds/Cane</span>
      </div>
    </SpecimenCell>
  );
};

/* 876. Windbreak Zone H */
export const Cell876WindbreakZone: React.FC = () => {
  const [h, setH] = useState(14);
  const onStep = useCallback(() => setH(p => stepBoundedWalk(p, 6, 22)), []);
  const loop = useAutonomousLoop({ id: 876, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={876} label="Windbreak Zone H" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <rect x="14" y="8" width="5" height="20" fill="var(--green)" />
          <polygon points="19,10 19,28 84,28" fill="var(--accent-soft)" />
          <line x1="6" y1="28" x2="88" y2="28" stroke="var(--ink)" strokeWidth="1.4" />
        </svg>
        <span className="roman-sub">{h}H Shelter</span>
      </div>
    </SpecimenCell>
  );
};

/* 877. Paddy Step Weir */
export const Cell877PaddyStepWeir: React.FC = () => {
  const [cm, setCm] = useState(9);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 4, 18)), []);
  const loop = useAutonomousLoop({ id: 877, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={877} label="Paddy Step Weir" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <rect x="6" y="10" width="26" height="6" fill="var(--accent-2)" opacity="0.7" />
          <rect x="34" y="16" width="26" height="6" fill="var(--accent-2)" opacity="0.85" />
          <rect x="62" y="22" width="24" height="6" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{cm}cm Depth</span>
      </div>
    </SpecimenCell>
  );
};

/* 878. Hydroponic EC mS */
export const Cell878HydroponicEC: React.FC = () => {
  const [ec, setEc] = useState(1.8);
  const onStep = useCallback(() => setEc(prev => Number((stepBoundedWalk(Math.round(prev * 10), 8, 32) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 878, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={878} label="Hydroponic EC mS" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem' }}>{ec.toFixed(1)}</div>
        <span className="roman-sub">mS/cm EC</span>
      </div>
    </SpecimenCell>
  );
};

/* 879. Chill Hours Acc */
export const Cell879ChillHours: React.FC = () => {
  const [hrs, setHrs] = useState(640);
  const onStep = useCallback(() => setHrs(p => (p >= 1100 ? 120 : p + 110)), []);
  const loop = useAutonomousLoop({ id: 879, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={879} label="Chill Hours Acc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem', color: 'var(--accent-2)' }}>{hrs}h</div>
        <span className="roman-sub">0–7°C Chill</span>
      </div>
    </SpecimenCell>
  );
};

/* 880. Silo Cone Fill % */
export const Cell880SiloConeFill: React.FC = () => {
  const [pct, setPct] = useState(72);
  const onStep = useCallback(() => setPct(p => stepBoundedWalk(p, 15, 96)), []);
  const loop = useAutonomousLoop({ id: 880, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={880} label="Silo Cone Fill %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 36 44" width="32" height="40" aria-hidden="true">
          <path d="M18,4 L30,12 L30,36 L18,42 L6,36 L6,12 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="7" y={38 - (pct / 100) * 26} width="22" height={(pct / 100) * 26} fill="var(--accent)" opacity="0.75" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{pct}%</span>
      </div>
    </SpecimenCell>
  );
};

/* 881. Combine Swath ft */
export const Cell881CombineSwath: React.FC = () => {
  const [ft, setFt] = useState(30);
  const onStep = useCallback(() => setFt(p => stepBoundedWalk(p, 18, 45)), []);
  const loop = useAutonomousLoop({ id: 881, interval: [1500, 2350], onStep });
  const w = Math.round((ft / 45) * 76);

  return (
    <SpecimenCell id={881} label="Combine Swath ft" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 88, height: 14, borderRadius: 3, background: 'var(--track)', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <div style={{ width: w, height: 10, borderRadius: 2, background: 'var(--accent)', transition: 'width 0.35s ease' }} />
        </div>
        <span className="gauge-val">{ft} ft Header</span>
      </div>
    </SpecimenCell>
  );
};

/* 882. Humus Carbon % */
export const Cell882HumusCarbon: React.FC = () => {
  const [om, setOm] = useState(4.6);
  const onStep = useCallback(() => setOm(prev => Number((stepBoundedWalk(Math.round(prev * 10), 18, 84) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 882, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={882} label="Humus Carbon %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem' }}>{om.toFixed(1)}%</div>
        <span className="roman-sub">SOC Organic</span>
      </div>
    </SpecimenCell>
  );
};

/* 883. Paddock Rotate */
export const Cell883PaddockRotate: React.FC = () => {
  const [pad, setPad] = useState(1);
  const onStep = useCallback(() => setPad(p => (p % 6) + 1), []);
  const loop = useAutonomousLoop({ id: 883, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={883} label="Paddock Rotate" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 24px)', gap: 3 }}>
          {[1, 2, 3, 4, 5, 6].map(n => (
            <span key={n} style={{ height: 14, borderRadius: 2, fontSize: '0.6rem', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', background: n === pad ? 'var(--green)' : 'var(--track)', color: n === pad ? '#fff' : 'var(--muted)' }}>
              P{n}
            </span>
          ))}
        </div>
        <span className="roman-sub">Lot #{pad} Active</span>
      </div>
    </SpecimenCell>
  );
};

/* 884. Maple Sap Brix */
export const Cell884MapleSap: React.FC = () => {
  const [brix, setBrix] = useState(2.4);
  const onStep = useCallback(() => setBrix(prev => Number((stepBoundedWalk(Math.round(prev * 10), 14, 42) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 884, interval: [1550, 2400], onStep });
  const ratio = Math.round(86 / brix);

  return (
    <SpecimenCell id={884} label="Maple Sap Brix" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem' }}>{brix.toFixed(1)}°Bx</div>
        <span className="roman-sub">{ratio}:1 Boil</span>
      </div>
    </SpecimenCell>
  );
};

/* 885. Vermicompost Tray */
export const Cell885Vermicompost: React.FC = () => {
  const [tier, setTier] = useState(2);
  const onStep = useCallback(() => setTier(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 885, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={885} label="Vermicompost Tray" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {[1, 2, 3, 4].map(t => (
            <span key={t} style={{ width: 28, height: 6, borderRadius: 2, background: t === tier ? 'var(--accent)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>T{tier}/4</span>
      </div>
    </SpecimenCell>
  );
};

/* 886. Legume N Nodules */
export const Cell886LegumeNodules: React.FC = () => {
  const [count, setCount] = useState(9);
  const onStep = useCallback(() => setCount(p => stepBoundedWalk(p, 3, 14)), []);
  const loop = useAutonomousLoop({ id: 886, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={886} label="Legume N Nodules" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <path d="M21,4 L21,36 M21,14 L10,26 M21,20 L32,32" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          {Array.from({ length: Math.min(7, count) }, (_, i) => (
            <circle key={i} cx={12 + (i % 3) * 9} cy={12 + Math.floor(i / 3) * 10} r="2.6" fill="var(--green)" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{count} N₂</span>
      </div>
    </SpecimenCell>
  );
};

/* 887. Trellis Wire cm */
export const Cell887TrellisWire: React.FC = () => {
  const [cm, setCm] = useState(145);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 95, 195)), []);
  const loop = useAutonomousLoop({ id: 887, interval: [1550, 2400], onStep });
  const yWire = Math.round(36 - ((cm - 95) / 100) * 24);

  return (
    <SpecimenCell id={887} label="Trellis Wire cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 38" width="88" height="34" aria-hidden="true">
          <line x1="12" y1="6" x2="12" y2="34" stroke="var(--ink)" strokeWidth="2.4" />
          <line x1="80" y1="6" x2="80" y2="34" stroke="var(--ink)" strokeWidth="2.4" />
          <line x1="12" y1={yWire} x2="80" y2={yWire} stroke="var(--accent)" strokeWidth="1.8" />
        </svg>
        <span className="gauge-val">{cm} cm Wire</span>
      </div>
    </SpecimenCell>
  );
};

/* 888. Milk Vat Chill °C */
export const Cell888MilkVatChill: React.FC = () => {
  const [deg, setDeg] = useState(3.8);
  const onStep = useCallback(() => setDeg(prev => Number((stepBoundedWalk(Math.round(prev * 10), 25, 120) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 888, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={888} label="Milk Vat Chill °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem', color: deg <= 4.0 ? 'var(--accent-2)' : 'var(--accent)' }}>
          {deg.toFixed(1)}°C
        </div>
        <span className="roman-sub">{deg <= 4.0 ? 'Chilled' : 'Cooling'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 889. Egg Candle Day */
export const Cell889EggCandleDay: React.FC = () => {
  const [day, setDay] = useState(7);
  const onStep = useCallback(() => setDay(p => (p >= 21 ? 1 : p + 3)), []);
  const loop = useAutonomousLoop({ id: 889, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={889} label="Egg Candle Day" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 36 44" width="32" height="40" aria-hidden="true">
          <path d="M18,5 Q29,14 29,27 A11,13 0 0,1 7,27 Q7,14 18,5 Z" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="18" cy="25" r={2 + (day / 21) * 7} fill="var(--accent)" opacity="0.85" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>D{day}/21</span>
      </div>
    </SpecimenCell>
  );
};

/* 890. Harvest Index % */
export const Cell890HarvestIndex: React.FC = () => {
  const [hi, setHi] = useState(48);
  const onStep = useCallback(() => setHi(p => stepBoundedWalk(p, 28, 62)), []);
  const loop = useAutonomousLoop({ id: 890, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={890} label="Harvest Index %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 88, height: 10, borderRadius: 4, background: 'var(--track)', overflow: 'hidden' }}>
          <div style={{ width: `${hi}%`, height: '100%', background: 'var(--green)', transition: 'width 0.35s ease' }} />
        </div>
        <span className="gauge-val">HI 0.{hi}</span>
      </div>
    </SpecimenCell>
  );
};
