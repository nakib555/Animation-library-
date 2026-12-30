import React, { useCallback, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { stepBoundedWalk } from '../../utils/numberMotion';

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
  const labels = ['N', 'P', 'K'];
  const fills = ['var(--green)', 'var(--accent)', 'var(--accent-2)'];

  return (
    <SpecimenCell id={861} label="NPK Ratio Triad" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          {[8, 16, 24].map(y => (
            <line key={y} x1="8" y1={y} x2="96" y2={y} stroke="var(--line)" strokeWidth="0.7" strokeDasharray="2 2" />
          ))}
          <line x1="8" y1="26" x2="96" y2="26" stroke="var(--ink)" strokeWidth="1" />
          {npk.map((v, i) => {
            const h = Math.max(4, (v / 24) * 20);
            const x = 16 + i * 28;
            return (
              <g key={labels[i]}>
                <rect x={x} y="5" width="16" height="21" rx="2" fill="var(--track)" />
                <rect x={x} y={26 - h} width="16" height={h} rx="2" fill={fills[i]} style={{ transition: 'all 0.35s ease' }} />
                <line x1={x + 2} y1={26 - h + 2} x2={x + 14} y2={26 - h + 2} stroke="var(--cell-bg)" strokeWidth="0.9" opacity="0.65" />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{npk.join('·')}</span>
          <span className="spec-sub">N·P·K %</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 862. Soil VWC % */
export const Cell862SoilVWC: React.FC = () => {
  const [vwc, setVwc] = useState(34);
  const onStep = useCallback(() => setVwc(p => stepBoundedWalk(p, 12, 62)), []);
  const loop = useAutonomousLoop({ id: 862, interval: [1600, 2500], onStep });
  const h = (vwc / 62) * 26;

  return (
    <SpecimenCell id={862} label="Soil VWC %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="6" y="10" width="30" height="28" rx="3" fill="var(--track)" stroke="var(--line)" strokeWidth="1" />
          <rect x="6" y={38 - h} width="30" height={h} rx="2" fill="var(--accent-2)" opacity="0.45" style={{ transition: 'all 0.35s ease' }} />
          <line x1="6" y1="14" x2="36" y2="14" stroke="var(--muted)" strokeWidth="0.8" strokeDasharray="2 2" />
          <rect x="11" y="4" width="20" height="6" rx="2" fill="var(--ink)" />
          <line x1="16" y1="10" x2="16" y2="35" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="26" y1="10" x2="26" y2="35" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <path d={`M 18 ${36 - h} Q 21 ${34 - h} 24 ${36 - h}`} fill="none" stroke="var(--accent)" strokeWidth="1.3" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{vwc}%</span>
          <span className="spec-sub">TDR probe</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 863. Growing Deg Days */
export const Cell863GDD: React.FC = () => {
  const [gdd, setGdd] = useState(420);
  const onStep = useCallback(() => setGdd(p => (p >= 1200 ? 150 : p + 85)), []);
  const loop = useAutonomousLoop({ id: 863, interval: [1300, 2100], onStep });
  const ratio = Math.min(1, gdd / 1200);
  const fillX = 12 + ratio * 78;

  return (
    <SpecimenCell id={863} label="Growing Deg Days" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="10" y1="24" x2="94" y2="24" stroke="var(--ink)" strokeWidth="1.1" />
          <line x1="10" y1="18" x2="94" y2="18" stroke="var(--muted)" strokeWidth="0.7" strokeDasharray="2 2" />
          <path d="M 12 24 C 32 23, 54 14, 90 5" fill="none" stroke="var(--track)" strokeWidth="2.2" />
          <path d={`M 12 24 Q ${(12 + fillX) / 2} 22 ${fillX} ${24 - ratio * 19} L ${fillX} 24 Z`} fill="var(--green)" opacity="0.28" style={{ transition: 'all 0.35s ease' }} />
          <path d={`M 12 24 Q ${(12 + fillX) / 2} 22 ${fillX} ${24 - ratio * 19}`} fill="none" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <circle cx={fillX} cy={24 - ratio * 19} r="2.6" fill="var(--accent)" style={{ transition: 'all 0.35s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{gdd}</span>
          <span className="spec-sub">GDD Σ</span>
        </div>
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
  const trailRad = ((deg - 135) * Math.PI) / 180;
  const xEnd = 21 + Math.cos(rad) * 16;
  const yEnd = 21 + Math.sin(rad) * 16;
  const xTrail = 21 + Math.cos(trailRad) * 16;
  const yTrail = 21 + Math.sin(trailRad) * 16;

  return (
    <SpecimenCell id={864} label="Pivot Sweep Arm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="17" fill="var(--accent-soft)" stroke="var(--green)" strokeWidth="1.2" />
          <circle cx="21" cy="21" r="11" fill="none" stroke="var(--green)" strokeWidth="0.7" opacity="0.5" strokeDasharray="2 2" />
          <path d={`M 21 21 L ${xTrail} ${yTrail} A 16 16 0 0 1 ${xEnd} ${yEnd} Z`} fill="var(--accent-2)" opacity="0.28" />
          <line x1="21" y1="21" x2={xEnd} y2={yEnd} stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          {[0.38, 0.68, 0.94].map((t, i) => (
            <circle key={i} cx={21 + Math.cos(rad) * 16 * t} cy={21 + Math.sin(rad) * 16 * t} r="1.3" fill="var(--accent-2)" />
          ))}
          <circle cx="21" cy="21" r="2.6" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg}°</span>
          <span className="spec-sub">pivot boom</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 865. Silage Bunker pH */
export const Cell865SilagePH: React.FC = () => {
  const [ph, setPh] = useState(4.1);
  const onStep = useCallback(() => setPh(prev => Number((stepBoundedWalk(Math.round(prev * 10), 36, 56) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 865, interval: [1550, 2400], onStep });
  const ratio = (ph - 3.6) / 2.0;
  const ang = ((-135 + ratio * 180) * Math.PI) / 180;

  return (
    <SpecimenCell id={865} label="Silage Bunker pH" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 7 29 A 15 15 0 1 1 35 29" fill="none" stroke="var(--track)" strokeWidth="4" strokeLinecap="round" />
          <path d="M 7 29 A 15 15 0 0 1 16 11" fill="none" stroke="var(--green)" strokeWidth="4" strokeLinecap="round" />
          <line x1="21" y1="26" x2={21 + Math.cos(ang) * 13} y2={26 + Math.sin(ang) * 13} stroke={ph <= 4.3 ? 'var(--green)' : 'var(--accent)'} strokeWidth="2.1" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <circle cx="21" cy="26" r="2.6" fill="var(--ink)" />
          <line x1="12" y1="35" x2="30" y2="35" stroke="var(--line)" strokeWidth="1" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: ph <= 4.3 ? 'var(--green)' : 'var(--accent)' }}>pH {ph.toFixed(1)}</span>
          <span className="spec-sub">{ph <= 4.3 ? 'lactic safe' : 'acidifying'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 866. Seed Furrow cm */
export const Cell866SeedFurrow: React.FC = () => {
  const [cm, setCm] = useState(5);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 2, 9)), []);
  const loop = useAutonomousLoop({ id: 866, interval: [1450, 2300], onStep });
  const depthY = 12 + cm * 2.4;

  return (
    <SpecimenCell id={866} label="Seed Furrow cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d={`M 3 12 L 15 12 L 21 ${depthY} L 27 12 L 39 12 L 39 39 L 3 39 Z`} fill="var(--track)" />
          <path d={`M 3 12 L 15 12 L 21 ${depthY} L 27 12 L 39 12`} fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="6" y1="12" x2="6" y2={depthY} stroke="var(--muted)" strokeWidth="1" strokeDasharray="2 1.5" />
          <line x1="4" y1={depthY} x2="8" y2={depthY} stroke="var(--accent)" strokeWidth="1.2" />
          <ellipse cx="21" cy={depthY - 2} rx="3.4" ry="2.2" fill="var(--accent)" stroke="var(--ink)" strokeWidth="0.8" />
          <path d={`M 21 ${depthY - 4} Q 22 ${depthY - 9} 24 ${depthY - 11}`} fill="none" stroke="var(--green)" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{cm} cm</span>
          <span className="spec-sub">furrow depth</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 867. Grain Auger RPM */
export const Cell867GrainAuger: React.FC = () => {
  const [rpm, setRpm] = useState(320);
  const onStep = useCallback(() => setRpm(p => stepBoundedWalk(p, 180, 540)), []);
  const loop = useAutonomousLoop({ id: 867, interval: [1400, 2200], onStep });
  const shift = (rpm % 14) - 4;

  return (
    <SpecimenCell id={867} label="Grain Auger RPM" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="10" y="7" width="84" height="16" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="12" y1="15" x2="92" y2="15" stroke="var(--muted)" strokeWidth="2.4" />
          {[0, 1, 2, 3, 4, 5].map(i => (
            <g key={i}>
              <line x1={15 + i * 13 + shift} y1="8" x2={22 + i * 13 + shift} y2="22" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
              <circle cx={19 + i * 13 + shift} cy={i % 2 === 0 ? 11 : 19} r="1.4" fill="var(--accent-2)" />
            </g>
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{rpm} rpm</span>
          <span className="spec-sub">screw auger</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 868. Hive Scale kg */
export const Cell868HiveScale: React.FC = () => {
  const [kg, setKg] = useState(38.4);
  const onStep = useCallback(() => setKg(prev => Number((stepBoundedWalk(Math.round(prev * 10), 240, 580) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 868, interval: [1600, 2500], onStep });
  const filledSupers = kg > 44 ? 3 : kg > 32 ? 2 : 1;

  return (
    <SpecimenCell id={868} label="Hive Scale kg" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <polygon points="7,10 21,5 35,10" fill="var(--ink)" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x="9" y={11 + i * 7.5} width="24" height="6.5" rx="1" fill={i < filledSupers ? 'var(--accent-2)' : 'var(--track)'} opacity={i < filledSupers ? 0.72 : 1} stroke="var(--ink)" strokeWidth="1" />
              <line x1="17" y1={14 + i * 7.5} x2="25" y2={14 + i * 7.5} stroke="var(--ink)" strokeWidth="1" />
            </g>
          ))}
          <rect x="7" y="34.5" width="28" height="3" rx="1" fill="var(--accent)" />
          <line x1="12" y1="38" x2="30" y2="38" stroke="var(--muted)" strokeWidth="1.2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{kg.toFixed(1)} kg</span>
          <span className="spec-sub">nectar flow</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="17" fill="none" stroke="var(--accent-2)" strokeWidth="1" strokeDasharray="3 3" opacity="0.7" />
          <g transform={`rotate(${rpm % 180} 21 21)`} style={{ transition: 'transform 0.35s ease' }}>
            <ellipse cx="21" cy="11" rx="2.6" ry="8.5" fill="var(--ink)" />
            <ellipse cx="21" cy="31" rx="2.6" ry="8.5" fill="var(--ink)" />
            <ellipse cx="11" cy="21" rx="8.5" ry="2.2" fill="var(--accent-2)" opacity="0.75" />
            <ellipse cx="31" cy="21" rx="8.5" ry="2.2" fill="var(--accent-2)" opacity="0.75" />
          </g>
          <circle cx="21" cy="21" r="3" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{rpm} rpm</span>
          <span className="spec-sub">inversion mix</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 870. Drip Emitter L/h */
export const Cell870DripEmitter: React.FC = () => {
  const [lph, setLph] = useState(4);
  const onStep = useCallback(() => setLph(p => stepBoundedWalk(p, 1, 8)), []);
  const loop = useAutonomousLoop({ id: 870, interval: [1300, 2100], onStep });
  const drops = Math.min(4, Math.ceil(lph / 2));

  return (
    <SpecimenCell id={870} label="Drip Emitter L/h" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="6" x2="96" y2="6" stroke="var(--ink)" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="8" y1="26" x2="96" y2="26" stroke="var(--muted)" strokeWidth="1" />
          {[0, 1, 2, 3].map(i => {
            const x = 20 + i * 21;
            const active = i < drops;
            return (
              <g key={i} opacity={active ? 1 : 0.25}>
                <rect x={x - 2.5} y="4" width="5" height="5" rx="1" fill="var(--accent)" />
                <path d={`M ${x} 11 Q ${x + 3.2} 17 ${x} 20 Q ${x - 3.2} 17 ${x} 11 Z`} fill="var(--accent-2)" />
                {active && <ellipse cx={x} cy="26" rx={4 + lph * 0.45} ry="2.2" fill="var(--accent-2)" opacity="0.35" />}
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{lph}.0 L/h</span>
          <span className="spec-sub">wetting bulb</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 871. Loam Ternary Dot */
export const Cell871LoamTernary: React.FC = () => {
  const [clay, setClay] = useState(20);
  const onStep = useCallback(() => setClay(p => stepBoundedWalk(p, 10, 60)), []);
  const loop = useAutonomousLoop({ id: 871, interval: [1550, 2400], onStep });
  const x = 14 + ((100 - clay) / 100) * 16;
  const y = 36 - (clay / 100) * 28;

  return (
    <SpecimenCell id={871} label="Loam Ternary Dot" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <polygon points="21,5 5,36 37,36" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="13" y1="20.5" x2="29" y2="20.5" stroke="var(--line)" strokeWidth="0.8" />
          <polygon points="16,24 26,24 29,31 13,31" fill="var(--green)" opacity="0.22" />
          <line x1={x} y1="15" x2={x} y2="36" stroke="var(--muted)" strokeWidth="0.7" strokeDasharray="1.5 1.5" />
          <circle cx={x} cy={y} r="3.4" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1" style={{ transition: 'all 0.35s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{clay}% Clay</span>
          <span className="spec-sub">USDA loam</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="6" width="52" height="18" rx="3" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="21" y1="6" x2="21" y2="24" stroke="var(--muted)" strokeWidth="1.1" />
          <line x1="44" y1="6" x2="44" y2="24" stroke="var(--muted)" strokeWidth="1.1" />
          <line x1="36" y1="15" x2="86" y2="15" stroke={pct > 20 ? 'var(--accent)' : 'var(--green)'} strokeWidth="2.4" strokeLinecap="round" />
          <rect x="84" y="10" width="12" height="10" rx="2" fill="var(--ink)" />
          <circle cx="90" cy="15" r="2" fill={pct > 20 ? 'var(--accent)' : 'var(--green)'} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{pct}% H₂O</span>
          <span className="spec-sub">bale core</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 873. Ridge Vent Louver */
export const Cell873RidgeVent: React.FC = () => {
  const [open, setOpen] = useState(35);
  const onStep = useCallback(() => setOpen(p => stepBoundedWalk(p, 5, 65)), []);
  const loop = useAutonomousLoop({ id: 873, interval: [1450, 2300], onStep });
  const lift = (open / 65) * 12;

  return (
    <SpecimenCell id={873} label="Ridge Vent Louver" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <polygon points="5,32 21,18 37,32" fill="var(--accent-soft)" opacity="0.5" />
          <line x1="5" y1="32" x2="21" y2="18" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="37" y1="32" x2="21" y2={18 - lift} stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <line x1="21" y1="18" x2="21" y2={18 - lift} stroke="var(--muted)" strokeWidth="1" strokeDasharray="1.5 1.5" />
          <path d="M 19 25 Q 24 14 28 7" fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{open}°</span>
          <span className="spec-sub">ridge vent</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 874. Compost Pile °C */
export const Cell874CompostPile: React.FC = () => {
  const [temp, setTemp] = useState(58);
  const onStep = useCallback(() => setTemp(p => stepBoundedWalk(p, 38, 72)), []);
  const loop = useAutonomousLoop({ id: 874, interval: [1550, 2400], onStep });
  const thermo = temp >= 55;

  return (
    <SpecimenCell id={874} label="Compost Pile °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 14 27 Q 52 5 90 27 Z" fill={thermo ? 'var(--accent-soft)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="1.2" />
          <ellipse cx="52" cy="21" rx="16" ry="5" fill={thermo ? 'var(--accent)' : 'var(--muted)'} opacity="0.3" />
          <circle cx="52" cy="21" r="4" fill={thermo ? 'var(--accent)' : 'var(--accent-2)'} />
          <path d="M 44 10 Q 41 6 45 3 M 52 9 Q 55 5 51 2 M 60 10 Q 57 6 61 3" fill="none" stroke="var(--muted)" strokeWidth="1.1" strokeLinecap="round" opacity={thermo ? 0.9 : 0.35} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{temp}°C</span>
          <span className="spec-sub">{thermo ? 'thermophilic' : 'mesophilic'}</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="20" x2="98" y2="20" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 2" />
          <path d="M 8 20 Q 52 13 96 18" fill="none" stroke="var(--ink)" strokeWidth="2.1" strokeLinecap="round" />
          {Array.from({ length: buds }, (_, i) => {
            const x = 13 + i * 8.6;
            const y = 16 - (i % 2) * 3.5;
            return (
              <g key={i}>
                <line x1={x} y1="17" x2={x} y2={y} stroke="var(--ink)" strokeWidth="1" />
                <circle cx={x} cy={y - 2} r="2.6" fill="var(--green)" />
                <circle cx={x} cy={y - 2} r="1" fill="var(--accent-2)" />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{buds} buds</span>
          <span className="spec-sub">spur cane</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 876. Windbreak Zone H */
export const Cell876WindbreakZone: React.FC = () => {
  const [h, setH] = useState(14);
  const onStep = useCallback(() => setH(p => stepBoundedWalk(p, 6, 22)), []);
  const loop = useAutonomousLoop({ id: 876, interval: [1550, 2400], onStep });
  const reach = Math.round(24 + (h / 22) * 66);

  return (
    <SpecimenCell id={876} label="Windbreak Zone H" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="26" x2="98" y2="26" stroke="var(--ink)" strokeWidth="1.2" />
          <polygon points={`22,9 22,26 ${reach},26`} fill="var(--green)" opacity="0.22" style={{ transition: 'all 0.35s ease' }} />
          <path d="M 6 12 Q 20 5 52 8 T 96 14" fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="17" y="16" width="3" height="10" fill="var(--ink)" />
          <polygon points="18.5,4 12,19 25,19" fill="var(--green)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{h}H</span>
          <span className="spec-sub">shelter zone</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 877. Paddy Step Weir */
export const Cell877PaddyStepWeir: React.FC = () => {
  const [cm, setCm] = useState(9);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 4, 18)), []);
  const loop = useAutonomousLoop({ id: 877, interval: [1500, 2350], onStep });
  const lvl = Math.max(2, Math.round((cm / 18) * 5));

  return (
    <SpecimenCell id={877} label="Paddy Step Weir" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 6 12 L 34 12 L 34 19 L 66 19 L 66 26 L 98 26" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <rect x="8" y={12 - lvl} width="24" height={lvl} fill="var(--accent-2)" opacity="0.7" />
          <rect x="36" y={19 - lvl} width="28" height={lvl} fill="var(--accent-2)" opacity="0.82" />
          <rect x="68" y={26 - lvl} width="28" height={lvl} fill="var(--accent)" opacity="0.85" />
          <path d="M 33 10 Q 36 12 36 16 M 65 17 Q 68 19 68 23" fill="none" stroke="var(--accent-2)" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{cm} cm</span>
          <span className="spec-sub">paddy weir</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 878. Hydroponic EC mS */
export const Cell878HydroponicEC: React.FC = () => {
  const [ec, setEc] = useState(1.8);
  const onStep = useCallback(() => setEc(prev => Number((stepBoundedWalk(Math.round(prev * 10), 8, 32) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 878, interval: [1450, 2300], onStep });
  const bars = Math.max(1, Math.min(4, Math.round((ec / 3.2) * 4)));

  return (
    <SpecimenCell id={878} label="Hydroponic EC mS" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="8" y="13" width="26" height="23" rx="3" fill="var(--accent-2)" opacity="0.2" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="15" y1="6" x2="15" y2="30" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="27" y1="6" x2="27" y2="30" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
          {Array.from({ length: bars }, (_, i) => (
            <line key={i} x1="17" y1={18 + i * 3.5} x2="25" y2={18 + i * 3.5} stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="2 1.5" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ec.toFixed(1)}</span>
          <span className="spec-sub">mS/cm EC</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 879. Chill Hours Acc */
export const Cell879ChillHours: React.FC = () => {
  const [hrs, setHrs] = useState(640);
  const onStep = useCallback(() => setHrs(p => (p >= 1100 ? 120 : p + 110)), []);
  const loop = useAutonomousLoop({ id: 879, interval: [1300, 2100], onStep });
  const hFill = Math.round((hrs / 1100) * 20);

  return (
    <SpecimenCell id={879} label="Chill Hours Acc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="11" y="6" width="8" height="24" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx="15" cy="33" r="5" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="13" y={29 - hFill} width="4" height={hFill} rx="2" fill="var(--accent-2)" style={{ transition: 'all 0.35s ease' }} />
          {[0, 60, 120].map(a => (
            <line key={a} x1="31" y1="11" x2="31" y2="23" stroke="var(--accent-2)" strokeWidth="1.4" transform={`rotate(${a} 31 17)`} />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: 'var(--accent-2)' }}>{hrs} h</span>
          <span className="spec-sub">0–7°C chill</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 880. Silo Cone Fill % */
export const Cell880SiloConeFill: React.FC = () => {
  const [pct, setPct] = useState(72);
  const onStep = useCallback(() => setPct(p => stepBoundedWalk(p, 15, 96)), []);
  const loop = useAutonomousLoop({ id: 880, interval: [1550, 2400], onStep });
  const h = (pct / 100) * 24;

  return (
    <SpecimenCell id={880} label="Silo Cone Fill %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 21 4 L 33 12 L 33 32 L 21 39 L 9 32 L 9 12 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <path d={`M 10 32 L 21 38 L 32 32 L 32 ${34 - h} L 21 ${31 - h} L 10 ${34 - h} Z`} fill="var(--accent-2)" opacity="0.82" style={{ transition: 'all 0.35s ease' }} />
          <line x1="9" y1="12" x2="33" y2="12" stroke="var(--line)" strokeWidth="0.9" />
          <circle cx="21" cy="39" r="1.8" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{pct}%</span>
          <span className="spec-sub">hopper fill</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 881. Combine Swath ft */
export const Cell881CombineSwath: React.FC = () => {
  const [ft, setFt] = useState(30);
  const onStep = useCallback(() => setFt(p => stepBoundedWalk(p, 18, 45)), []);
  const loop = useAutonomousLoop({ id: 881, interval: [1500, 2350], onStep });
  const w = Math.round((ft / 45) * 80);
  const x0 = 52 - w / 2;

  return (
    <SpecimenCell id={881} label="Combine Swath ft" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          {[14, 24, 34, 44, 54, 64, 74, 84, 90].map(x => (
            <line key={x} x1={x} y1="6" x2={x} y2="25" stroke="var(--accent-2)" strokeWidth="1.2" opacity="0.45" />
          ))}
          <rect x={x0} y="10" width={w} height="10" rx="2" fill="var(--accent)" opacity="0.88" stroke="var(--ink)" strokeWidth="1.1" style={{ transition: 'all 0.35s ease' }} />
          <line x1={x0} y1="15" x2={x0 + w} y2="15" stroke="var(--cell-bg)" strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="44" y="5" width="16" height="5" rx="1.5" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{ft} ft</span>
          <span className="spec-sub">header cut</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 882. Humus Carbon % */
export const Cell882HumusCarbon: React.FC = () => {
  const [om, setOm] = useState(4.6);
  const onStep = useCallback(() => setOm(prev => Number((stepBoundedWalk(Math.round(prev * 10), 18, 84) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 882, interval: [1600, 2500], onStep });
  const aDepth = Math.round(6 + (om / 8.4) * 14);

  return (
    <SpecimenCell id={882} label="Humus Carbon %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="7" y="7" width="28" height="28" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="7" y="7" width="28" height={aDepth} rx="2" fill="var(--ink)" opacity="0.88" style={{ transition: 'height 0.35s ease' }} />
          <path d="M 14 7 Q 16 3 21 5 Q 25 3 28 7" fill="none" stroke="var(--green)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="15" cy={7 + aDepth / 2} r="1.2" fill="var(--accent-2)" />
          <circle cx="26" cy={6 + aDepth / 2} r="1.2" fill="var(--green)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{om.toFixed(1)}%</span>
          <span className="spec-sub">SOC organic</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="3" width="88" height="24" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.1" />
          {[0, 1, 2, 3, 4, 5].map(idx => {
            const col = idx % 3;
            const row = Math.floor(idx / 3);
            const active = idx + 1 === pad;
            const x = 11 + col * 28;
            const y = 5 + row * 11;
            return (
              <g key={idx}>
                <rect x={x} y={y} width="25" height="9" rx="1.5" fill={active ? 'var(--green)' : 'var(--cell-bg)'} stroke={active ? 'var(--ink)' : 'var(--line)'} strokeWidth="0.9" />
                <circle cx={x + 12.5} cy={y + 4.5} r={active ? 2.4 : 1.3} fill={active ? 'var(--cell-bg)' : 'var(--muted)'} />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Lot P{pad}</span>
          <span className="spec-sub">rotational</span>
        </div>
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
  const lineY = Math.round(30 - ((brix - 1.4) / 2.8) * 16);

  return (
    <SpecimenCell id={884} label="Maple Sap Brix" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <path d={`M 5.5 21 A 15.5 15.5 0 0 0 36.5 21 L 35 ${lineY} L 7 ${lineY} Z`} fill="var(--accent-2)" opacity="0.45" />
          <line x1="6" y1={lineY} x2="36" y2={lineY} stroke="var(--accent)" strokeWidth="1.8" />
          <line x1="21" y1="6" x2="21" y2="36" stroke="var(--line)" strokeWidth="0.9" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{brix.toFixed(1)}°Bx</span>
          <span className="spec-sub">{ratio}:1 boil</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <polygon points="8,10 21,6 34,10" fill="var(--ink)" />
          {[1, 2, 3, 4].map(t => (
            <g key={t}>
              <rect x="8" y={5 + t * 6.5} width="26" height="5.2" rx="1.2" fill={t === tier ? 'var(--accent)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="0.9" />
              {t === tier && <path d={`M 14 ${7.8 + t * 6.5} Q 18 ${6.5 + t * 6.5} 22 ${7.8 + t * 6.5} T 29 ${7.8 + t * 6.5}`} fill="none" stroke="var(--cell-bg)" strokeWidth="1.2" strokeLinecap="round" />}
            </g>
          ))}
          <line x1="12" y1="36" x2="12" y2="39" stroke="var(--ink)" strokeWidth="2" />
          <line x1="30" y1="36" x2="30" y2="39" stroke="var(--ink)" strokeWidth="2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">Tier {tier}/4</span>
          <span className="spec-sub">vermi stack</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 886. Legume N Nodules */
export const Cell886LegumeNodules: React.FC = () => {
  const [count, setCount] = useState(9);
  const onStep = useCallback(() => setCount(p => stepBoundedWalk(p, 3, 14)), []);
  const loop = useAutonomousLoop({ id: 886, interval: [1500, 2350], onStep });
  const coords: [number, number][] = [
    [16, 14], [25, 16], [12, 22], [29, 24], [19, 27], [14, 32], [26, 33]
  ];

  return (
    <SpecimenCell id={886} label="Legume N Nodules" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 21 5 L 21 37 M 21 13 L 10 24 M 21 18 L 32 28 M 21 25 L 13 35" fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
          {coords.slice(0, Math.min(7, Math.ceil(count / 2))).map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2.7" fill="var(--green)" stroke="var(--ink)" strokeWidth="0.7" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{count} N₂</span>
          <span className="spec-sub">rhizobia</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 887. Trellis Wire cm */
export const Cell887TrellisWire: React.FC = () => {
  const [cm, setCm] = useState(145);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 95, 195)), []);
  const loop = useAutonomousLoop({ id: 887, interval: [1550, 2400], onStep });
  const yWire = Math.round(24 - ((cm - 95) / 100) * 16);

  return (
    <SpecimenCell id={887} label="Trellis Wire cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="26" x2="96" y2="26" stroke="var(--line)" strokeWidth="1" />
          <line x1="16" y1="4" x2="16" y2="26" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="88" y1="4" x2="88" y2="26" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="16" y1="20" x2="88" y2="20" stroke="var(--muted)" strokeWidth="1" strokeDasharray="3 2" />
          <path d={`M 16 ${yWire} Q 52 ${yWire + 3} 88 ${yWire}`} fill="none" stroke="var(--accent)" strokeWidth="2" style={{ transition: 'all 0.35s ease' }} />
          <circle cx="16" cy={yWire} r="2" fill="var(--green)" />
          <circle cx="88" cy={yWire} r="2" fill="var(--green)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{cm} cm</span>
          <span className="spec-sub">trellis wire</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 888. Milk Vat Chill °C */
export const Cell888MilkVatChill: React.FC = () => {
  const [deg, setDeg] = useState(3.8);
  const onStep = useCallback(() => setDeg(prev => Number((stepBoundedWalk(Math.round(prev * 10), 25, 120) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 888, interval: [1450, 2300], onStep });
  const chill = deg <= 4.0;

  return (
    <SpecimenCell id={888} label="Milk Vat Chill °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="7" y="12" width="28" height="22" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <rect x="8.5" y="18" width="25" height="14.5" rx="2.5" fill={chill ? 'var(--accent-2)' : 'var(--accent)'} opacity="0.35" />
          <line x1="21" y1="6" x2="21" y2="29" stroke="var(--ink)" strokeWidth="1.6" />
          <line x1="13" y1="26" x2="29" y2="26" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="17" y="5" width="8" height="4" rx="1" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: chill ? 'var(--accent-2)' : 'var(--accent)' }}>{deg.toFixed(1)}°C</span>
          <span className="spec-sub">{chill ? 'chilled ≤4°' : 'cooling'}</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 21 5 Q 32 13 32 25 A 11 12 0 0 1 10 25 Q 10 13 21 5 Z" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="21" cy="24" r={2.2 + (day / 21) * 6.5} fill="var(--accent)" opacity="0.88" style={{ transition: 'r 0.35s ease' }} />
          <path d="M 15 35 Q 21 31 27 35" fill="none" stroke="var(--accent-2)" strokeWidth="1.2" />
          <rect x="16" y="37" width="10" height="3" rx="1" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">Day {day}</span>
          <span className="spec-sub">of 21 incub</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 890. Harvest Index % */
export const Cell890HarvestIndex: React.FC = () => {
  const [hi, setHi] = useState(48);
  const onStep = useCallback(() => setHi(p => stepBoundedWalk(p, 28, 62)), []);
  const loop = useAutonomousLoop({ id: 890, interval: [1550, 2400], onStep });
  const grainW = (hi / 100) * 84;

  return (
    <SpecimenCell id={890} label="Harvest Index %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="10" y="9" width="84" height="12" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <rect x="10" y="9" width={grainW} height="12" rx="4" fill="var(--green)" style={{ transition: 'width 0.35s ease' }} />
          <line x1={10 + grainW} y1="6" x2={10 + grainW} y2="24" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">HI 0.{hi}</span>
          <span className="spec-sub">grain share</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
