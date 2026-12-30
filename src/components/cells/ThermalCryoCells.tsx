import React, { useCallback, useId, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { computeCarnotEfficiency, randInt, stepBoundedWalk } from '../../utils/numberMotion';

/* 951. Carnot Limit η% */
export const Cell951CarnotLimit: React.FC = () => {
  const [thot, setThot] = useState(600);
  const onStep = useCallback(() => setThot(p => stepBoundedWalk(p, 400, 1200)), []);
  const loop = useAutonomousLoop({ id: 951, interval: [1550, 2400], onStep });
  const eta = computeCarnotEfficiency(300, thot);
  const lift = Math.round(((thot - 400) / 800) * 10);

  return (
    <SpecimenCell id={951} label="Carnot Limit η%" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="7" y1="6" x2="7" y2="35" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="7" y1="35" x2="36" y2="35" stroke="var(--ink)" strokeWidth="1.2" />
          <path d={`M 12 ${21 - lift} Q 22 ${19 - lift} 32 ${23 - lift} L 28 31 Q 19 29 14 29 Z`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" strokeLinejoin="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">η {eta}%</span>
          <span className="spec-sub">300→{thot} K</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="15" y1="4" x2="15" y2="32" stroke="var(--muted)" strokeWidth="1" />
          <line x1="27" y1="4" x2="27" y2="32" stroke="var(--muted)" strokeWidth="1" />
          {[7, 15, 23, 31].map((y, i) => (
            <rect key={y} x={7 + i * 2.5} y={y} width={28 - i * 5} height="4.5" rx="1.2" fill={i === 3 ? 'var(--accent-2)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="1" />
          ))}
          <circle cx="21" cy="37" r="2.2" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{mk} mK</span>
          <span className="spec-sub">mixing stage</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="12" y1="7" x2="30" y2="7" stroke="var(--muted)" strokeWidth="1.5" />
          <rect x="7" y="9" width="11" height="26" rx="1.5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="24" y="9" width="11" height="26" rx="1.5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="8.5" y={18 + p1} width="8" height="6" rx="1" fill="var(--accent)" style={{ transition: 'y 0.3s ease' }} />
          <rect x="25.5" y={18 + p2} width="8" height="6" rx="1" fill="var(--accent-2)" style={{ transition: 'y 0.3s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg}°</span>
          <span className="spec-sub">90° alpha</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 954. Peltier Cold ΔT */
export const Cell954PeltierCold: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const [dt, setDt] = useState(28);
  const onStep = useCallback(() => setDt(p => stepBoundedWalk(p, 8, 52)), []);
  const loop = useAutonomousLoop({ id: 954, interval: [1550, 2400], onStep });
  const gradId = `${uid}pelt`;

  return (
    <SpecimenCell id={954} label="Peltier Cold ΔT" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--accent-2)" />
              <stop offset="100%" stopColor="var(--accent)" />
            </linearGradient>
          </defs>
          <rect x="10" y="6" width="84" height="18" rx="3" fill={`url(#${gradId})`} stroke="var(--ink)" strokeWidth="1" />
          {[22, 37, 52, 67, 82].map(x => (
            <rect key={x} x={x - 3} y="10" width="6" height="10" rx="1" fill="var(--cell-bg)" opacity="0.55" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">ΔT {dt}°C</span>
          <span className="spec-sub">peltier BiTe</span>
        </div>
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
  const peakX = Math.round(18 + ((peakNm - 320) / 890) * 68);

  return (
    <SpecimenCell id={955} label="Wien Peak nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="25" x2="96" y2="25" stroke="var(--ink)" strokeWidth="1.1" />
          <path d={`M 10 25 Q ${peakX * 0.85} 4 ${peakX} 6 T 94 25`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" style={{ transition: 'all 0.35s ease' }} />
          <line x1={peakX} y1="6" x2={peakX} y2="25" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="2 1.5" />
          <circle cx={peakX} cy="6" r="2.5" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{peakNm} nm</span>
          <span className="spec-sub">{kelvin} K peak</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 956. Latent 0°C Hold */
export const Cell956LatentHold: React.FC = () => {
  const [icePct, setIcePct] = useState(50);
  const onStep = useCallback(() => setIcePct(p => stepBoundedWalk(p, 10, 90)), []);
  const loop = useAutonomousLoop({ id: 956, interval: [1500, 2350], onStep });
  const xDot = 30 + (icePct / 100) * 44;

  return (
    <SpecimenCell id={956} label="Latent 0°C Hold" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="15" x2="96" y2="15" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <polyline points="10,25 30,15 74,15 94,5" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={xDot} cy="15" r="3.4" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="0.9" style={{ transition: 'cx 0.35s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">0.0°C</span>
          <span className="spec-sub">{icePct}% melt</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 10 9 L 10 29 L 32 29 L 32 9" fill="none" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="11" y="18" width="20" height="10" fill="var(--accent-2)" opacity="0.45" />
          <path d="M 9 18 L 9 7 L 33 7 L 33 22" fill="none" stroke="var(--accent-2)" strokeWidth="1.4" strokeDasharray="3 1.5" />
          <circle cx="21" cy={32 + (drop % 3) * 2.5} r="2.3" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">2.17 K</span>
          <span className="spec-sub">Rollin film</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 958. Dewar Vacuum Pa */
export const Cell958DewarVacuum: React.FC = () => {
  const [exp, setExp] = useState(-4);
  const onStep = useCallback(() => setExp(p => stepBoundedWalk(p, -6, -1)), []);
  const loop = useAutonomousLoop({ id: 958, interval: [1550, 2400], onStep });
  const dots = Math.max(1, 7 + exp);

  return (
    <SpecimenCell id={958} label="Dewar Vacuum Pa" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="7" y="6" width="28" height="30" rx="5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="12" y="10" width="18" height="22" rx="3" fill="var(--cell-bg)" stroke="var(--accent-2)" strokeWidth="1.2" />
          {Array.from({ length: dots }, (_, i) => (
            <circle key={i} cx={10 + (i % 2) * 22} cy={12 + i * 3.5} r="1.1" fill="var(--accent)" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">10^{exp} Pa</span>
          <span className="spec-sub">MLI vacuum</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <circle cx="12" cy="15" r="2.2" fill="var(--ink)" />
          <circle cx="92" cy="15" r="2.2" fill="var(--ink)" />
          <path d="M 14 15 L 28 15 L 33 7 L 40 23 L 47 7 L 54 23 L 61 7 L 68 23 L 73 15 L 90 15" fill="none" stroke={uw > 60 ? 'var(--accent)' : 'var(--accent-2)'} strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M 46 3 Q 52 1 58 3" fill="none" stroke="var(--accent)" strokeWidth="1.2" opacity={uw / 95} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{uw} µW</span>
          <span className="spec-sub">IR bolo</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="6" width="88" height="18" rx="9" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="20" y1="12" x2="84" y2="12" stroke="var(--accent)" strokeWidth="2.1" strokeDasharray="5 3" strokeLinecap="round" />
          <line x1="84" y1="18" x2="20" y2="18" stroke="var(--accent-2)" strokeWidth="2.1" strokeDasharray="4 3" strokeLinecap="round" />
          <polygon points="84,12 78,9.5 78,14.5" fill="var(--accent)" />
          <polygon points="20,18 26,15.5 26,20.5" fill="var(--accent-2)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{watts} W</span>
          <span className="spec-sub">vapor / wick</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="31" width="34" height="4" rx="1.5" fill="var(--accent)" />
          {hovering && (
            <path d="M 11 28 Q 21 25 31 28" fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="2 1.5" />
          )}
          <ellipse cx="21" cy={hovering ? 18 : 25} rx="7.5" ry={hovering ? 6 : 5} fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1" style={{ transition: 'all 0.35s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{temp}°C</span>
          <span className="spec-sub">{hovering ? 'vapor hover' : 'nucleate'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 962. Seebeck mV */
export const Cell962SeebeckMV: React.FC = () => {
  const [mv, setMv] = useState(14.2);
  const onStep = useCallback(() => setMv(prev => Number((stepBoundedWalk(Math.round(prev * 10), 40, 320) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 962, interval: [1550, 2400], onStep });
  const needle = Math.round(((mv - 4) / 28) * 32 - 16);

  return (
    <SpecimenCell id={962} label="Seebeck mV" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <circle cx="14" cy="15" r="4" fill="var(--accent)" />
          <circle cx="90" cy="15" r="4" fill="var(--accent-2)" />
          <path d="M 18 13 Q 52 3 86 13" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
          <path d="M 18 17 Q 52 27 86 17" fill="none" stroke="var(--accent-2)" strokeWidth="1.4" />
          <circle cx="52" cy="15" r="8" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.1" />
          <line x1="52" y1="15" x2={52 + needle * 0.4} y2="9" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ color: 'var(--accent)' }}>+{mv.toFixed(1)} mV</span>
          <span className="spec-sub">Bi₂Te₃ ΔT</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <polygon points="10,7 44,12 44,18 10,23" fill="var(--accent)" opacity="0.35" stroke="var(--ink)" strokeWidth="1" />
          <rect x="44" y="11" width="10" height="8" rx="1" fill="var(--ink)" />
          <polygon points="54,12 94,5 94,25 54,18" fill="var(--accent-2)" opacity="0.32" stroke="var(--accent-2)" strokeWidth="1" />
          <circle cx="72" cy="14" r="1.5" fill="var(--accent-2)" />
          <circle cx="82" cy="18" r="1.5" fill="var(--accent-2)" />
          <circle cx="86" cy="11" r="1.5" fill="var(--accent-2)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{k} K</span>
          <span className="spec-sub">{bar}→1 bar</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="4" width="88" height="22" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          {[0, 1, 2, 3, 4].map(i => {
            const x = 18 + i * 17;
            const up = i % 2 === 0 || tesla > 3;
            return (
              <g key={i}>
                <line x1={x} y1={up ? 21 : 9} x2={x} y2={up ? 9 : 21} stroke={up ? 'var(--accent-2)' : 'var(--accent)'} strokeWidth="2" strokeLinecap="round" />
                <polygon points={up ? `${x},7 ${x - 2.6},11 ${x + 2.6},11` : `${x},23 ${x - 2.6},19 ${x + 2.6},19`} fill={up ? 'var(--accent-2)' : 'var(--accent)'} />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{tesla} T</span>
          <span className="spec-sub">{tesla * 12} mK AD</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="4" width="88" height="22" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          {[22, 42, 62, 82].map(cx => (
            <rect
              key={cx}
              x={cx - 2}
              y="7"
              width="4"
              height="16"
              rx="1.5"
              fill="var(--accent)"
              transform={`rotate(${ang} ${cx} 15)`}
              style={{ transition: 'transform 0.3s ease' }}
            />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{ang}°</span>
          <span className="spec-sub">IR louver</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 966. Thermal Break R */
export const Cell966ThermalBreakR: React.FC = () => {
  const [rVal, setRVal] = useState(24);
  const onStep = useCallback(() => setRVal(p => stepBoundedWalk(p, 8, 42)), []);
  const loop = useAutonomousLoop({ id: 966, interval: [1550, 2400], onStep });
  const gapW = Math.round(rVal * 0.65);
  const gapX = 52 - gapW / 2;

  return (
    <SpecimenCell id={966} label="Thermal Break R" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="6" width={gapX - 10} height="18" rx="2" fill="var(--accent)" stroke="var(--ink)" strokeWidth="0.9" style={{ transition: 'width 0.3s ease' }} />
          <rect x={gapX} y="4" width={gapW} height="22" rx="2" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 1.5" style={{ transition: 'all 0.3s ease' }} />
          <rect x={gapX + gapW + 2} y="6" width={96 - gapX - gapW - 2} height="18" rx="2" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="0.9" style={{ transition: 'all 0.3s ease' }} />
          <path d="M 16 15 H 34" stroke="var(--cell-bg)" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 70 15 H 88" stroke="var(--cell-bg)" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">R-{rVal}</span>
          <span className="spec-sub">polyamide gap</span>
        </div>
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
  const angles = ferro ? [0, 0, 0, 0] : [-42, 130, 55, -145];

  return (
    <SpecimenCell id={967} label="Curie Point Tc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="4" width="92" height="22" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="0.9" />
          {[20, 41, 62, 83].map((cx, i) => (
            <g key={cx} transform={`rotate(${angles[i]} ${cx} 15)`} style={{ transition: 'transform 0.35s ease' }}>
              <line x1={cx} y1="22" x2={cx} y2="9" stroke={ferro ? 'var(--accent)' : 'var(--muted)'} strokeWidth="2" strokeLinecap="round" />
              <polygon points={`${cx},6.5 ${cx - 3},11.5 ${cx + 3},11.5`} fill={ferro ? 'var(--accent)' : 'var(--muted)'} />
            </g>
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{temp}°C</span>
          <span className="spec-sub">{ferro ? 'ferro order' : 'para Tc>770'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 968. Triple Point kPa */
export const Cell968TriplePoint: React.FC = () => {
  const [phase, setPhase] = useState(0);
  const onStep = useCallback(() => setPhase(p => (p + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 968, interval: [1300, 2100], onStep });
  const states = ['solid', 'liquid', 'vapor'];
  const pts: [number, number][] = [
    [13, 14],
    [22, 12],
    [32, 30]
  ];
  const [px, py] = pts[phase];

  return (
    <SpecimenCell id={968} label="Triple Point kPa" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 6 6 V 36 H 38" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
          <path d="M 8 34 Q 16 27 21 22 L 24 8 M 21 22 Q 29 24 36 28" fill="none" stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="21" cy="22" r="3" fill="var(--accent-2)" stroke="var(--cell-bg)" strokeWidth="0.9" />
          <circle cx={px} cy={py} r="2.8" fill="var(--accent)" style={{ transition: 'all 0.3s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">0.61 kPa</span>
          <span className="spec-sub">{states[phase]} phase</span>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          {[0, 60, 120, 180, 240, 300].map(a => (
            <g key={a} transform={`rotate(${a} 21 21)`}>
              <line x1="21" y1="21" x2="21" y2={17 - arms * 2.2} stroke="var(--accent-2)" strokeWidth="1.5" strokeLinecap="round" style={{ transition: 'all 0.25s ease' }} />
              {arms >= 2 && <path d="M 18 11 L 21 14 L 24 11" fill="none" stroke="var(--accent)" strokeWidth="1" strokeLinecap="round" />}
            </g>
          ))}
          <polygon points="21,16 25.3,18.5 25.3,23.5 21,26 16.7,23.5 16.7,18.5" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">−15°C</span>
          <span className="spec-sub">tier {arms} hex</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 970. Type-K Junction */
export const Cell970TypeKJunction: React.FC = () => {
  const [deg, setDeg] = useState(420);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, 120, 980)), []);
  const loop = useAutonomousLoop({ id: 970, interval: [1550, 2400], onStep });
  const mv = (deg * 0.041).toFixed(1);

  return (
    <SpecimenCell id={970} label="Type-K Junction" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 10 8 L 72 15" fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 10 22 L 72 15" fill="none" stroke="var(--accent-2)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="72" cy="15" r="4.5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx="86" cy="15" r="7" fill="none" stroke="var(--accent-2)" strokeWidth="1" strokeDasharray="2 1.5" opacity={0.4 + deg / 1800} />
          <rect x="6" y="5" width="7" height="6" rx="1" fill="var(--ink)" />
          <rect x="6" y="19" width="7" height="6" rx="1" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{deg}°C</span>
          <span className="spec-sub">{mv} mV</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 971. Pyroelectric ΔQ */
export const Cell971Pyroelectric: React.FC = () => {
  const [pc, setPc] = useState(18);
  const onStep = useCallback(() => setPc(p => stepBoundedWalk(p, -28, 28)), []);
  const loop = useAutonomousLoop({ id: 971, interval: [1450, 2300], onStep });
  const pos = pc >= 0;

  return (
    <SpecimenCell id={971} label="Pyroelectric ΔQ" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="34" y="6" width="36" height="18" rx="3" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.1" />
          <polygon points="44,9 52,15 44,21" fill={pos ? 'var(--accent)' : 'var(--accent-2)'} />
          <polygon points="60,9 52,15 60,21" fill={pos ? 'var(--accent-2)' : 'var(--accent)'} />
          <line x1="12" y1="15" x2="34" y2="15" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="70" y1="15" x2="92" y2="15" stroke="var(--ink)" strokeWidth="1.4" />
          <text x="19" y="12" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={pos ? 'var(--accent)' : 'var(--accent-2)'}>{pos ? '+' : '−'}</text>
          <text x="85" y="12" textAnchor="middle" fontSize="9" fontWeight="700" fontFamily="var(--font-mono)" fill={pos ? 'var(--accent-2)' : 'var(--accent)'}>{pos ? '−' : '+'}</text>
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{pos ? `+${pc}` : pc} pC</span>
          <span className="spec-sub">dT/dt pulse</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="5" width="88" height="20" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          {[14, 24, 34, 44, 54, 64, 74, 84].map((x, i) => (
            <g key={x}>
              <line x1={x} y1="7" x2={x + 6} y2="23" stroke={i * 12 < eff ? 'var(--accent-2)' : 'var(--line)'} strokeWidth="1.4" />
              <line x1={x + 6} y1="7" x2={x} y2="23" stroke={i * 12 < eff ? 'var(--accent)' : 'var(--line)'} strokeWidth="1.4" />
            </g>
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{eff}%</span>
          <span className="spec-sub">mesh recovery</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 973. PCM Wax Melt % */
export const Cell973PCMWaxMelt: React.FC = () => {
  const [melt, setMelt] = useState(60);
  const onStep = useCallback(() => setMelt(p => stepBoundedWalk(p, 10, 95)), []);
  const loop = useAutonomousLoop({ id: 973, interval: [1500, 2350], onStep });
  const liqH = (melt / 100) * 28;
  const liqY = 35 - liqH;

  return (
    <SpecimenCell id={973} label="PCM Wax Melt %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="10" y="6" width="22" height="30" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <rect x="11.5" y={liqY} width="19" height={liqH} rx="2.5" fill="var(--accent)" style={{ transition: 'all 0.3s ease' }} />
          <line x1="11.5" y1={liqY} x2="30.5" y2={liqY} stroke="var(--accent-2)" strokeWidth="1.4" />
          <circle cx="17" cy="28" r="1.4" fill="var(--cell-bg)" opacity="0.7" />
          <circle cx="24" cy="23" r="1.1" fill="var(--cell-bg)" opacity="0.7" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{melt}%</span>
          <span className="spec-sub">latent melt</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 974. Stefan-Boltz T⁴ */
export const Cell974StefanBoltz: React.FC = () => {
  const [t, setT] = useState(2);
  const onStep = useCallback(() => setT(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 974, interval: [1300, 2100], onStep });
  const pow = Math.pow(t, 4);

  return (
    <SpecimenCell id={974} label="Stefan-Boltz T⁴" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="6" fill="var(--accent)" />
          {[1, 2, 3, 4].map(ring => (
            <circle
              key={ring}
              cx="21"
              cy="21"
              r={7 + ring * 3.2}
              fill="none"
              stroke={ring <= t ? 'var(--accent-2)' : 'var(--line)'}
              strokeWidth="1.2"
              strokeDasharray="3 2"
              opacity={ring <= t ? 0.95 : 0.25}
              style={{ transition: 'opacity 0.25s ease' }}
            />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{pow}×</span>
          <span className="spec-sub">σ·{t}⁴ flux</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="11" y="4" width="20" height="5" rx="1.5" fill="var(--ink)" />
          <rect x="16" y="9" width="10" height="19" fill="var(--muted)" stroke="var(--ink)" strokeWidth="1" />
          <circle cx="21" cy="31" r="6" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1" opacity={k < 80 ? 1 : 0.55} />
          <circle cx="21" cy="31" r="10" fill="none" stroke="var(--accent-2)" strokeWidth="1" strokeDasharray="2 2" opacity={k < 80 ? 0.85 : 0.2} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{k} K</span>
          <span className="spec-sub">{k <= 77 ? 'LN₂ cold' : 'stage warm'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 976. Bimetal Curl ° */
export const Cell976BimetalCurl: React.FC = () => {
  const [curl, setCurl] = useState(24);
  const onStep = useCallback(() => setCurl(p => stepBoundedWalk(p, -25, 45)), []);
  const loop = useAutonomousLoop({ id: 976, interval: [1450, 2300], onStep });
  const tipY = 16 - curl * 0.24;

  return (
    <SpecimenCell id={976} label="Bimetal Curl °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="10" width="7" height="12" rx="1.5" fill="var(--ink)" />
          <line x1="15" y1="16" x2="90" y2="16" stroke="var(--line)" strokeWidth="0.8" strokeDasharray="2 2" />
          <path d={`M 15 14 Q 56 ${14 - curl * 0.14} 90 ${tipY - 1.5}`} fill="none" stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" style={{ transition: 'd 0.3s ease' }} />
          <path d={`M 15 17 Q 56 ${17 - curl * 0.14} 90 ${tipY + 1.5}`} fill="none" stroke="var(--accent-2)" strokeWidth="2.8" strokeLinecap="round" style={{ transition: 'd 0.3s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{curl}°</span>
          <span className="spec-sub">Δα deflection</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 977. Quench Coil Dump */
export const Cell977QuenchCoil: React.FC = () => {
  const [ka, setKa] = useState(11);
  const onStep = useCallback(() => setKa(p => (p <= 1 ? 14 : Math.max(0, p - 3))), []);
  const loop = useAutonomousLoop({ id: 977, interval: [1300, 2100], onStep });
  const bars = Math.ceil((ka / 14) * 5);

  return (
    <SpecimenCell id={977} label="Quench Coil Dump" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="6" width="52" height="18" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          {[0, 1, 2, 3, 4].map(i => (
            <ellipse
              key={i}
              cx={16 + i * 9}
              cy="15"
              rx="3.2"
              ry="7"
              fill="none"
              stroke={i < bars ? 'var(--accent)' : 'var(--muted)'}
              strokeWidth="1.6"
              opacity={i < bars ? 1 : 0.35}
            />
          ))}
          <path d="M 60 15 H 70 L 73 10 L 77 20 L 81 10 L 85 20 L 88 15 H 96" fill="none" stroke={ka === 0 ? 'var(--green)' : 'var(--accent-2)'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{ka} kA</span>
          <span className="spec-sub">{ka === 0 ? 'safe dump' : 'He boil-off'}</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="10" fill="var(--accent)" opacity={0.18 + (eps / 100) * 0.82} stroke="var(--ink)" strokeWidth="1.1" style={{ transition: 'opacity 0.3s ease' }} />
          {[0, 45, 90, 135, 180, 225, 270, 315].map(a => (
            <line
              key={a}
              x1="21"
              y1="8"
              x2="21"
              y2="4"
              stroke="var(--accent-2)"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity={eps / 100}
              transform={`rotate(${a} 21 21)`}
            />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">ε 0.{eps}</span>
          <span className="spec-sub">IR graybody</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="12" y1="4" x2="12" y2="38" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
          {[1, 2, 3, 4, 5].map(v => {
            const active = v === slot;
            const y = 4 + (v - 1) * 6.8;
            return (
              <g key={v}>
                <rect x="14" y={y} width="18" height="5" rx="2" fill={active ? 'var(--accent-2)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="0.9" style={{ transition: 'fill 0.25s ease' }} />
                <rect x="30" y={y} width="3" height="5" rx="0.8" fill={active ? 'var(--accent)' : 'var(--muted)'} />
              </g>
            );
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">Vial #{slot}</span>
          <span className="spec-sub">LN₂ dewar</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 980. Entropy ΔS J/K */
export const Cell980EntropyDeltaS: React.FC = () => {
  const [ds, setDs] = useState(14);
  const onStep = useCallback(() => setDs(p => p + randInt(1, 6)), []);
  const loop = useAutonomousLoop({ id: 980, interval: [1450, 2300], onStep });
  const spread = (ds % 8) + 1;

  return (
    <SpecimenCell id={980} label="Entropy ΔS J/K" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="4" width="38" height="22" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="0.9" />
          <rect x="58" y="4" width="38" height="22" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="0.9" />
          {[0, 1, 2, 3].map(i => (
            <circle key={`l${i}`} cx={17 + (i % 2) * 9} cy={11 + Math.floor(i / 2) * 8} r="2.2" fill="var(--accent-2)" />
          ))}
          {[0, 1, 2, 3].map(i => (
            <circle key={`r${i}`} cx={65 + ((i * 7 + spread * 3) % 24)} cy={9 + ((i * 5 + spread * 2) % 12)} r="2.2" fill="var(--accent)" style={{ transition: 'all 0.3s ease' }} />
          ))}
          <path d="M 48 15 H 55" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">+{ds} J/K</span>
          <span className="spec-sub">ΔS ≥ 0 arrow</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
