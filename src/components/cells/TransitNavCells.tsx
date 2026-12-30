import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 381. RAIL SEMAPHORE ==================== */
export const Cell381RailSemaphore: React.FC = () => {
  const [aspect, setAspect] = useState(0); // 0: Stop, 1: Caution, 2: Clear
  const onStep = useCallback(() => setAspect(p => (p + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 381, interval: [1700, 2600], onStep });
  const deg = aspect === 0 ? 0 : aspect === 1 ? -45 : -90;
  const code = aspect === 0 ? 'R-0' : aspect === 1 ? 'Y-45' : 'G-90';
  const color = aspect === 0 ? 'var(--accent)' : aspect === 1 ? 'var(--accent-2)' : 'var(--green)';

  return (
    <SpecimenCell id={381} label="Rail Semaphore" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 48" width="46" height="44" className="spec-svg" aria-hidden="true">
          <path d="M 16 14 A 24 24 0 0 1 40 38" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="16" y1="44" x2="16" y2="6" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="10" y="42" width="12" height="3" rx="1" fill="var(--muted)" />
          <line x1="16" y1="14" x2="36" y2="14" stroke="var(--track)" strokeWidth="0.9" opacity="0.7" />
          <line x1="16" y1="14" x2="30" y2="28" stroke="var(--track)" strokeWidth="0.9" opacity="0.7" />
          <g transform={`translate(16 14) rotate(${deg})`} style={{ transition: 'transform 0.45s cubic-bezier(.3,1.2,.4,1)' }}>
            <circle cx="-4" cy="0" r="2.6" fill="var(--muted)" />
            <rect x="0" y="-4" width="24" height="8" rx="2" fill={color} stroke="var(--ink)" strokeWidth="1.1" />
            <line x1="15" y1="-4" x2="18" y2="4" stroke="var(--cell-bg)" strokeWidth="1.5" opacity="0.7" />
            <circle cx="5" cy="0" r="2.4" fill="var(--cell-bg)" />
          </g>
          <circle cx="16" cy="14" r="2.5" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md" style={{ color }}>{code}</span>
          <span className="spec-sub">{aspect === 0 ? 'danger' : aspect === 1 ? 'caution' : 'proceed'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 382. SUBWAY LINE HOPS ==================== */
export const Cell382SubwayLineHops: React.FC = () => {
  const [stop, setStop] = useState(3);
  const onStep = useCallback(() => setStop(p => (p >= 6 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 382, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={382} label="Subway Line Hops" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 112 28" width="106" height="26" aria-hidden="true">
          <line x1="10" y1="14" x2="102" y2="14" stroke="var(--track)" strokeWidth="4" strokeLinecap="round" />
          <line x1="10" y1="14" x2={10 + (stop - 1) * 18.4} y2="14" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          {Array.from({ length: 6 }, (_, i) => {
            const x = 10 + i * 18.4;
            const passed = i + 1 <= stop;
            return (
              <circle
                key={i}
                cx={x}
                cy="14"
                r={i + 1 === stop ? 5.5 : 3.6}
                fill={passed ? 'var(--cell-bg)' : 'var(--bg)'}
                stroke={passed ? 'var(--accent)' : 'var(--muted)'}
                strokeWidth="2"
              />
            );
          })}
        </svg>
        <span className="roman-sub">stop {stop} / 6</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 383. FRESNEL BEAM ==================== */
export const Cell383FresnelBeam: React.FC = () => {
  const [deg, setDeg] = useState(30);
  const onStep = useCallback(() => setDeg(p => (p + 45) % 360), []);
  const loop = useAutonomousLoop({ id: 383, interval: [1300, 2100], onStep });
  const rad = ((deg - 90) * Math.PI) / 180;
  const x1 = 24 + Math.cos(rad - 0.32) * 20;
  const y1 = 24 + Math.sin(rad - 0.32) * 20;
  const x2 = 24 + Math.cos(rad + 0.32) * 20;
  const y2 = 24 + Math.sin(rad + 0.32) * 20;

  return (
    <SpecimenCell id={383} label="Fresnel Beam" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 50" width="46" height="46" className="spec-svg" aria-hidden="true">
          <circle cx="25" cy="25" r="21" fill="none" stroke="var(--track)" strokeWidth="1.2" strokeDasharray="2 2.5" />
          <circle cx="25" cy="25" r="13" fill="none" stroke="var(--line)" strokeWidth="0.9" />
          {[0, 90, 180, 270].map(a => {
            const r = (a * Math.PI) / 180;
            return <line key={a} x1={25 + Math.cos(r) * 18.5} y1={25 + Math.sin(r) * 18.5} x2={25 + Math.cos(r) * 22} y2={25 + Math.sin(r) * 22} stroke="var(--muted)" strokeWidth="1.2" strokeLinecap="round" />;
          })}
          <polygon points={`25,25 ${(x1 + 1).toFixed(1)},${(y1 + 1).toFixed(1)} ${(x2 + 1).toFixed(1)},${(y2 + 1).toFixed(1)}`} fill="var(--accent-soft)" opacity="0.9" />
          <line x1="25" y1="25" x2={25 + Math.cos(rad) * 20} y2={25 + Math.sin(rad) * 20} stroke="var(--accent-2)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="25" cy="25" r="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
          <circle cx="25" cy="25" r="2.8" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{deg}°</span>
          <span className="spec-sub">1st-order</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 384. CANAL LOCK M ==================== */
export const Cell384CanalLock: React.FC = () => {
  const [meters, setMeters] = useState(6);
  const onStep = useCallback(() => setMeters(p => stepBoundedWalk(p, 2, 12)), []);
  const loop = useAutonomousLoop({ id: 384, interval: [1750, 2700], onStep });
  const levelY = 40 - Math.round((meters / 12) * 28);

  return (
    <SpecimenCell id={384} label="Canal Lock m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 60 46" width="54" height="42" className="spec-svg" aria-hidden="true">
          <line x1="4" y1="40" x2="56" y2="40" stroke="var(--muted)" strokeWidth="1.2" />
          <rect x="6" y="7" width="6" height="33" rx="1" fill="var(--ink)" />
          <rect x="48" y="7" width="6" height="33" rx="1" fill="var(--ink)" />
          {[14, 22, 30].map(y => (
            <line key={y} x1="12" y1={y} x2="15" y2={y} stroke="var(--cell-bg)" strokeWidth="1" opacity="0.65" />
          ))}
          <rect x="12" y={levelY} width="36" height={40 - levelY} fill="var(--accent-soft)" opacity="0.7" style={{ transition: 'all 0.55s ease' }} />
          <line x1="12" y1={levelY} x2="48" y2={levelY} stroke="var(--accent-2)" strokeWidth="1.5" style={{ transition: 'all 0.55s ease' }} />
          <polygon points={`20,${levelY - 5} 40,${levelY - 5} 37,${levelY} 23,${levelY}`} fill="var(--accent)" style={{ transition: 'all 0.55s ease' }} />
          <rect x="26" y={levelY - 9} width="6" height="4" rx="0.8" fill="var(--ink)" style={{ transition: 'all 0.55s ease' }} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{meters}m</span>
          <span className="spec-sub">chamber</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 385. ILS GLIDESLOPE ==================== */
export const Cell385ILSGlideslope: React.FC = () => {
  const [dots, setDots] = useState(0); // -2 to +2
  const onStep = useCallback(() => setDots(p => stepBoundedWalk(p, -2, 2)), []);
  const loop = useAutonomousLoop({ id: 385, interval: [1600, 2500], onStep });
  const slopeY = 24 - dots * 6;

  return (
    <SpecimenCell id={385} label="ILS Glideslope" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="20" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="24" cy="12" r="1.4" fill="var(--muted)" />
          <circle cx="24" cy="18" r="1.4" fill="var(--muted)" />
          <circle cx="24" cy="30" r="1.4" fill="var(--muted)" />
          <circle cx="24" cy="36" r="1.4" fill="var(--muted)" />
          <line x1="24" y1="6" x2="24" y2="42" stroke="var(--track)" strokeWidth="1" />
          <line x1="8" y1={slopeY} x2="40" y2={slopeY} stroke="var(--accent)" strokeWidth="2.4" style={{ transition: 'all 0.4s ease' }} />
        </svg>
        <span className="gauge-val">{dots > 0 ? `+${dots}` : dots} GS</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 386. PLIMSOLL DRAFT ==================== */
export const Cell386PlimsollDraft: React.FC = () => {
  const [draft, setDraft] = useState(8.4);
  const onStep = useCallback(() => setDraft(prev => Number((stepBoundedWalk(Math.round(prev * 10), 60, 105) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 386, interval: [1750, 2700], onStep });
  const waterY = 38 - Math.round(((draft - 6) / 4.5) * 20);

  return (
    <SpecimenCell id={386} label="Plimsoll Draft" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 48" width="46" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="23" cy="22" r="10.5" fill="none" stroke="var(--ink)" strokeWidth="2" />
          <line x1="6" y1="22" x2="40" y2="22" stroke="var(--ink)" strokeWidth="1.9" strokeLinecap="round" />
          <line x1="36" y1="15" x2="44" y2="15" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="36" y1="29" x2="44" y2="29" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="40" y1="15" x2="40" y2="29" stroke="var(--muted)" strokeWidth="1" />
          <rect x="4" y={waterY} width="42" height={45 - waterY} rx="2" fill="var(--accent-soft)" opacity="0.6" style={{ transition: 'all 0.5s ease' }} />
          <line x1="4" y1={waterY} x2="46" y2={waterY} stroke="var(--accent-2)" strokeWidth="1.5" strokeDasharray="3 1.5" style={{ transition: 'all 0.5s ease' }} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{draft.toFixed(1)}m</span>
          <span className="spec-sub">loadline</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 387. TRAFFIC SIGNAL ==================== */
export const Cell387TrafficSignal: React.FC = () => {
  const [state, setState] = useState<0 | 1 | 2>(2); // 0 red, 1 amber, 2 green
  const onStep = useCallback(() => setState(p => (p === 2 ? 1 : p === 1 ? 0 : 2)), []);
  const loop = useAutonomousLoop({ id: 387, interval: [1550, 2400], onStep });
  const label = state === 0 ? 'STOP' : state === 1 ? 'WARN' : 'GO';
  const activeColor = state === 0 ? 'var(--accent)' : state === 1 ? 'var(--accent-2)' : 'var(--green)';

  return (
    <SpecimenCell id={387} label="Traffic Signal" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 28 48" width="26" height="44" className="spec-svg" aria-hidden="true">
          <rect x="4" y="3" width="20" height="42" rx="5" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.3" />
          {[0, 1, 2].map(idx => {
            const cy = 11 + idx * 13;
            const c = idx === 0 ? 'var(--accent)' : idx === 1 ? 'var(--accent-2)' : 'var(--green)';
            const on = state === idx;
            return (
              <g key={idx}>
                {on && <circle cx="14" cy={cy} r="6" fill={c} opacity="0.28" />}
                <circle cx="14" cy={cy} r="4.2" fill={on ? c : 'var(--track)'} opacity={on ? 1 : 0.35} />
                <path d={`M 9 ${cy - 2} A 5 5 0 0 1 19 ${cy - 2}`} fill="none" stroke="var(--muted)" strokeWidth="1" opacity="0.55" />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md" style={{ color: activeColor }}>{label}</span>
          <span className="spec-sub">aspect {state + 1}/3</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 388. FUNICULAR % ==================== */
export const Cell388Funicular: React.FC = () => {
  const [grade, setGrade] = useState(32);
  const onStep = useCallback(() => setGrade(prev => stepBoundedWalk(prev, 14, 58)), []);
  const loop = useAutonomousLoop({ id: 388, interval: [1800, 2850], onStep });
  const t = (grade - 14) / 44;
  const cx = 14 + t * 44;
  const cy = 38 - t * 26;

  return (
    <SpecimenCell id={388} label="Funicular %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 70 46" width="64" height="42" className="spec-svg" aria-hidden="true">
          <line x1="8" y1="40" x2="64" y2="40" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="8" cy="40" r="2.5" fill="var(--muted)" />
          <circle cx="62" cy="8" r="2.8" fill="var(--ink)" />
          <line x1="8" y1="40" x2="62" y2="8" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="8" y1="36" x2="62" y2="4" stroke="var(--accent-2)" strokeWidth="1" strokeDasharray="3 2" opacity="0.7" />
          <g transform={`translate(${cx} ${cy}) rotate(-30)`} style={{ transition: 'transform 0.55s ease' }}>
            <rect x="-6" y="-7" width="12" height="7" rx="1.5" fill="var(--accent)" />
            <circle cx="-3.5" cy="1" r="1.3" fill="var(--ink)" />
            <circle cx="3.5" cy="1" r="1.3" fill="var(--ink)" />
          </g>
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{grade}%</span>
          <span className="spec-sub">grade</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 389. GPS SAT LOCK ==================== */
export const Cell389GPSSatLock: React.FC = () => {
  const [sats, setSats] = useState(8);
  const onStep = useCallback(() => setSats(prev => stepBoundedWalk(prev, 3, 12)), []);
  const loop = useAutonomousLoop({ id: 389, interval: [1700, 2700], onStep });

  return (
    <SpecimenCell id={389} label="GPS Sat Lock" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="none" stroke="var(--track)" strokeWidth="1" />
          <circle cx="24" cy="24" r="10" fill="none" stroke="var(--track)" strokeWidth="1" />
          <line x1="24" y1="4" x2="24" y2="44" stroke="var(--track)" strokeWidth="1" />
          <line x1="4" y1="24" x2="44" y2="24" stroke="var(--track)" strokeWidth="1" />
          {Array.from({ length: sats }, (_, i) => {
            const ang = (i * 137.5 * Math.PI) / 180;
            const r = 6 + ((i * 5) % 12);
            return <circle key={i} cx={24 + Math.cos(ang) * r} cy={24 + Math.sin(ang) * r} r="2.1" fill={sats >= 4 ? 'var(--green)' : 'var(--accent)'} />;
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{sats} SV</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 390. RUNWAY HEADING ==================== */
export const Cell390RunwayHeading: React.FC = () => {
  const [rwy, setRwy] = useState(27);
  const onStep = useCallback(() => setRwy(p => stepBoundedWalk(p, 1, 36)), []);
  const loop = useAutonomousLoop({ id: 390, interval: [1750, 2700], onStep });
  const heading = rwy * 10;

  return (
    <SpecimenCell id={390} label="Runway Heading" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="21" fill="none" stroke="var(--track)" strokeWidth="1.2" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a => {
            const r = (a * Math.PI) / 180;
            return <line key={a} x1={24 + Math.cos(r) * 19} y1={24 + Math.sin(r) * 19} x2={24 + Math.cos(r) * 21.5} y2={24 + Math.sin(r) * 21.5} stroke={a % 90 === 0 ? 'var(--accent)' : 'var(--muted)'} strokeWidth={a % 90 === 0 ? 1.5 : 0.9} />;
          })}
          <g transform={`rotate(${heading} 24 24)`} style={{ transition: 'transform 0.55s ease' }}>
            <rect x="18.5" y="7" width="11" height="34" rx="1.5" fill="var(--ink)" />
            <line x1="21" y1="8.5" x2="21" y2="11" stroke="var(--cell-bg)" strokeWidth="1" />
            <line x1="27" y1="8.5" x2="27" y2="11" stroke="var(--cell-bg)" strokeWidth="1" />
            <line x1="24" y1="12" x2="24" y2="36" stroke="var(--cell-bg)" strokeWidth="1.2" strokeDasharray="3 2" />
            <polygon points="24,4 21,7 27,7" fill="var(--accent)" />
          </g>
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">RWY {String(rwy).padStart(2, '0')}</span>
          <span className="spec-sub">{String(heading).padStart(3, '0')}° mag</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 391. ROUNDABOUT EXIT ==================== */
export const Cell391RoundaboutExit: React.FC = () => {
  const [exit, setExit] = useState(2);
  const onStep = useCallback(() => setExit(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 391, interval: [1550, 2450], onStep });
  const rot = (exit - 1) * 90;

  return (
    <SpecimenCell id={391} label="Roundabout Exit" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="10" fill="none" stroke="var(--track)" strokeWidth="3.5" />
          <line x1="24" y1="34" x2="24" y2="45" stroke="var(--ink)" strokeWidth="3" />
          <g transform={`rotate(${rot} 24 24)`} style={{ transition: 'transform 0.45s ease' }}>
            <path d="M 24 34 A 10 10 0 1 1 34 24 L 44 24" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
            <polygon points="44,24 39,20 39,28" fill="var(--accent)" />
          </g>
        </svg>
        <span className="gauge-val">Exit {exit}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 392. EV REGEN KW ==================== */
export const Cell392EVRegen: React.FC = () => {
  const [kw, setKw] = useState(-24);
  const onStep = useCallback(() => setKw(p => (p < 0 ? randInt(12, 65) : -randInt(8, 38))), []);
  const loop = useAutonomousLoop({ id: 392, interval: [1650, 2600], onStep });
  const pct = Math.min(100, Math.round((Math.abs(kw) / 65) * 100));

  return (
    <SpecimenCell id={392} label="EV Regen kW" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <div className="spec-readout-row">
          <span className="spec-readout is-lg" style={{ color: kw < 0 ? 'var(--green)' : 'var(--accent)' }}>
            {kw > 0 ? `+${kw}` : kw} kW
          </span>
          <span className="spec-sub">{kw < 0 ? 'regen' : 'drive'}</span>
        </div>
        <svg viewBox="0 0 112 20" width="106" height="19" className="spec-svg" aria-hidden="true">
          <rect x="6" y="5" width="100" height="8" rx="4" fill="var(--track)" />
          {[16, 36, 56, 76, 96].map(x => (
            <line key={x} x1={x} y1="15" x2={x} y2="18" stroke="var(--muted)" strokeWidth={x === 56 ? 1.4 : 0.9} opacity={x === 56 ? 0.9 : 0.5} />
          ))}
          {kw < 0 ? (
            <rect x={56 - Math.round((pct / 100) * 50)} y="5" width={Math.round((pct / 100) * 50)} height="8" rx="2" fill="var(--green)" style={{ transition: 'all 0.4s ease' }} />
          ) : (
            <rect x="56" y="5" width={Math.round((pct / 100) * 50)} height="8" rx="2" fill="var(--accent)" style={{ transition: 'all 0.4s ease' }} />
          )}
          <line x1="56" y1="3" x2="56" y2="15" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 393. MAGLEV AIRGAP ==================== */
export const Cell393MaglevAirgap: React.FC = () => {
  const [gap, setGap] = useState(10);
  const onStep = useCallback(() => setGap(prev => stepBoundedWalk(prev, 6, 15)), []);
  const loop = useAutonomousLoop({ id: 393, interval: [1600, 2500], onStep });
  const floatOffset = Math.round((gap - 6) * 0.9);

  return (
    <SpecimenCell id={393} label="Maglev Airgap" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 66 44" width="60" height="40" className="spec-svg" aria-hidden="true">
          <rect x="6" y="34" width="54" height="6" rx="1.5" fill="var(--ink)" />
          {[14, 24, 34, 44, 54].map(x => (
            <rect key={x} x={x - 3} y="32" width="6" height="2" rx="0.5" fill="var(--accent-2)" />
          ))}
          <path d={`M 18 32 Q 33 ${29 - floatOffset * 0.3} 48 32`} fill="none" stroke="var(--accent-2)" strokeWidth="1.3" strokeDasharray="3 2" />
          <line x1="57" y1={28 - floatOffset} x2="57" y2="34" stroke="var(--accent)" strokeWidth="1.2" />
          <rect x="11" y={18 - floatOffset} width="42" height="10" rx="4.5" fill="var(--accent)" style={{ transition: 'all 0.45s ease' }} />
          <line x1="18" y1={21 - floatOffset} x2="46" y2={21 - floatOffset} stroke="var(--cell-bg)" strokeWidth="1.3" strokeLinecap="round" opacity="0.65" style={{ transition: 'all 0.45s ease' }} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{gap}mm</span>
          <span className="spec-sub">levitation</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 394. TOLL BARRIER ARM ==================== */
export const Cell394TollBarrierArm: React.FC = () => {
  const [open, setOpen] = useState(true);
  const [cars, setCars] = useState(14);
  const onStep = useCallback(() => {
    setOpen(prev => {
      if (!prev) setCars(c => (c >= 99 ? 1 : c + 1));
      return !prev;
    });
  }, []);
  const loop = useAutonomousLoop({ id: 394, interval: [1300, 2000], onStep });

  return (
    <SpecimenCell id={394} label="Toll Barrier Arm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 56 42" width="52" height="38" aria-hidden="true">
          <rect x="8" y="22" width="10" height="16" rx="1.5" fill="var(--ink)" />
          <g transform={`translate(13 24) rotate(${open ? -75 : 0})`} style={{ transition: 'transform 0.45s cubic-bezier(.3,1.2,.4,1)' }}>
            <rect x="0" y="-2.5" width="38" height="5" rx="2" fill="var(--accent)" />
            <line x1="8" y1="-2.5" x2="8" y2="2.5" stroke="var(--cell-bg)" strokeWidth="3" />
            <line x1="20" y1="-2.5" x2="20" y2="2.5" stroke="var(--cell-bg)" strokeWidth="3" />
            <line x1="32" y1="-2.5" x2="32" y2="2.5" stroke="var(--cell-bg)" strokeWidth="3" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>#{cars}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 395. TIRE TREAD PSI ==================== */
export const Cell395TireTreadPSI: React.FC = () => {
  const [psi, setPsi] = useState(34);
  const onStep = useCallback(() => setPsi(prev => stepBoundedWalk(prev, 26, 40)), []);
  const loop = useAutonomousLoop({ id: 395, interval: [1700, 2650], onStep });
  const bulge = Math.max(0, 35 - psi) * 0.45;

  return (
    <SpecimenCell id={395} label="Tire Tread PSI" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <line x1="5" y1="42" x2="45" y2="42" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="25" cy={24 + bulge * 0.5} rx={16.5 + bulge} ry={16.5 - bulge * 0.6} fill="none" stroke="var(--ink)" strokeWidth="5.5" />
          <ellipse cx="25" cy={24 + bulge * 0.5} rx={16.5 + bulge} ry={16.5 - bulge * 0.6} fill="none" stroke="var(--track)" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="25" cy="24" r="8.5" fill="none" stroke="var(--muted)" strokeWidth="1.5" />
          <circle cx="25" cy="24" r="3" fill={psi < 30 ? 'var(--accent)' : 'var(--ink)'} />
          <line x1="16" y1="42" x2="34" y2="42" stroke={psi < 30 ? 'var(--accent)' : 'var(--green)'} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md" style={{ color: psi < 30 ? 'var(--accent)' : 'var(--ink)' }}>{psi} PSI</span>
          <span className="spec-sub">{psi < 30 ? 'low load' : 'nominal'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 396. CARGO SHIP TEU ==================== */
export const Cell396CargoShipTEU: React.FC = () => {
  const [tiers, setTiers] = useState(8);
  const onStep = useCallback(() => setTiers(prev => stepBoundedWalk(prev, 4, 15)), []);
  const loop = useAutonomousLoop({ id: 396, interval: [1800, 2850], onStep });
  const colors = ['var(--accent)', 'var(--accent-2)', 'var(--muted)', 'var(--green)'];

  return (
    <SpecimenCell id={396} label="Cargo Ship TEU" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <svg viewBox="0 0 92 40" width="88" height="36" className="spec-svg" aria-hidden="true">
          <line x1="4" y1="36" x2="88" y2="36" stroke="var(--accent-2)" strokeWidth="1.2" opacity="0.6" strokeDasharray="3 2" />
          <polygon points="8,30 84,30 78,37 14,37" fill="var(--ink)" />
          <rect x="73" y="21" width="7" height="9" rx="1" fill="var(--muted)" />
          {Array.from({ length: tiers }, (_, i) => {
            const col = i % 5;
            const row = Math.floor(i / 5);
            return (
              <rect
                key={i}
                x={12 + col * 11.5}
                y={24 - row * 6}
                width="9.5"
                height="4.8"
                rx="0.8"
                fill={colors[i % colors.length]}
              />
            );
          })}
        </svg>
        <span className="spec-sub">{tiers * 240} TEU</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 397. CABLE GONDOLA ==================== */
export const Cell397CableGondola: React.FC = () => {
  const [pct, setPct] = useState(40);
  const onStep = useCallback(() => setPct(p => (p >= 85 ? 15 : p + 22)), []);
  const loop = useAutonomousLoop({ id: 397, interval: [1550, 2400], onStep });
  const x = 10 + (pct / 100) * 72;
  const y = 30 - (pct / 100) * 18;

  return (
    <SpecimenCell id={397} label="Cable Gondola" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <svg viewBox="0 0 94 42" width="90" height="38" className="spec-svg" aria-hidden="true">
          <line x1="8" y1="30" x2="8" y2="39" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" />
          <line x1="86" y1="10" x2="86" y2="39" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" />
          <path d="M 8 30 Q 48 25 86 10" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="8" y1="30" x2="86" y2="10" stroke="var(--ink)" strokeWidth="1.6" />
          <g style={{ transition: 'transform 0.55s ease' }}>
            <circle cx={x} cy={y} r="2.2" fill="var(--ink)" />
            <line x1={x} y1={y} x2={x} y2={y + 6} stroke="var(--muted)" strokeWidth="1.4" />
            <rect x={x - 6.5} y={y + 6} width="13" height="8" rx="2" fill="var(--accent)" />
            <line x1={x - 4} y1={y + 8.5} x2={x + 4} y2={y + 8.5} stroke="var(--cell-bg)" strokeWidth="1.2" opacity="0.7" />
          </g>
        </svg>
        <span className="spec-sub">{pct}% span</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 398. DRAWBRIDGE LEAF ==================== */
export const Cell398DrawbridgeLeaf: React.FC = () => {
  const [angle, setAngle] = useState(0);
  const onStep = useCallback(() => setAngle(p => (p === 0 ? 55 : 0)), []);
  const loop = useAutonomousLoop({ id: 398, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={398} label="Drawbridge Leaf" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 70 44" width="64" height="40" className="spec-svg" aria-hidden="true">
          <line x1="4" y1="38" x2="66" y2="38" stroke="var(--accent-2)" strokeWidth="1.4" strokeDasharray="3 2" opacity="0.7" />
          <line x1="15" y1="30" x2="55" y2="30" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <rect x="4" y="27" width="11" height="11" rx="1" fill="var(--ink)" />
          <rect x="55" y="27" width="11" height="11" rx="1" fill="var(--ink)" />
          <g transform={`translate(15 29) rotate(${-angle})`} style={{ transition: 'transform 0.6s ease' }}>
            <rect x="0" y="-2.5" width="20" height="4.5" rx="1" fill="var(--accent)" />
            <circle cx="0" cy="0" r="2" fill="var(--cell-bg)" />
          </g>
          <g transform={`translate(55 29) rotate(${angle})`} style={{ transition: 'transform 0.6s ease' }}>
            <rect x="-20" y="-2.5" width="20" height="4.5" rx="1" fill="var(--accent)" />
            <circle cx="0" cy="0" r="2" fill="var(--cell-bg)" />
          </g>
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{angle}°</span>
          <span className="spec-sub">{angle > 0 ? 'clear' : 'deck'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 399. TRACK TURNOUT ==================== */
export const Cell399TrackTurnout: React.FC = () => {
  const [branch, setBranch] = useState<1 | 2>(1);
  const onStep = useCallback(() => setBranch(p => (p === 1 ? 2 : 1)), []);
  const loop = useAutonomousLoop({ id: 399, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={399} label="Track Turnout" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 72 42" width="66" height="38" className="spec-svg" aria-hidden="true">
          {[10, 18, 28, 38, 48, 58].map(x => (
            <line key={x} x1={x} y1="24" x2={x} y2="34" stroke="var(--line)" strokeWidth="1.4" />
          ))}
          <path d="M 6 29 L 66 29" fill="none" stroke={branch === 1 ? 'var(--accent)' : 'var(--track)'} strokeWidth="3" strokeLinecap="round" />
          <path d="M 22 29 Q 42 29 64 10" fill="none" stroke={branch === 2 ? 'var(--accent)' : 'var(--track)'} strokeWidth="3" strokeLinecap="round" />
          <circle cx="22" cy="29" r="3.6" fill="var(--ink)" />
          <circle cx="22" cy="29" r="1.4" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">TRK {branch}</span>
          <span className="spec-sub">{branch === 1 ? 'main' : 'diverge'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 400. ANCHOR SHACKLE ==================== */
export const Cell400AnchorShackle: React.FC = () => {
  const [shackles, setShackles] = useState(5);
  const onStep = useCallback(() => setShackles(p => stepBoundedWalk(p, 2, 9)), []);
  const loop = useAutonomousLoop({ id: 400, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={400} label="Anchor Shackle" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 36 46" width="32" height="42" aria-hidden="true">
          {Array.from({ length: shackles }, (_, i) => (
            <ellipse key={i} cx="18" cy={6 + i * 4} rx="4" ry="2.2" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          ))}
          <path d={`M 18 ${6 + shackles * 4} L 18 ${12 + shackles * 4}`} stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{shackles * 27}m</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 401. CRANK CADENCE ==================== */
export const Cell401CrankCadence: React.FC = () => {
  const [rpm, setRpm] = useState(88);
  const [ang, setAng] = useState(0);
  const onStep = useCallback(() => {
    setRpm(prev => stepBoundedWalk(prev, 68, 108));
    setAng(a => (a + 120) % 360);
  }, []);
  const loop = useAutonomousLoop({ id: 401, interval: [1100, 1750], onStep });

  return (
    <SpecimenCell id={401} label="Crank Cadence" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 46" width="42" height="42" aria-hidden="true">
          <circle cx="23" cy="23" r="16" fill="none" stroke="var(--track)" strokeWidth="2" strokeDasharray="3 3" />
          <g transform={`rotate(${ang} 23 23)`} style={{ transition: 'transform 0.5s linear' }}>
            <line x1="23" y1="23" x2="39" y2="23" stroke="var(--ink)" strokeWidth="2.6" strokeLinecap="round" />
            <circle cx="39" cy="23" r="3" fill="var(--accent)" />
          </g>
          <circle cx="23" cy="23" r="3.5" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{rpm} RPM</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 402. DRONE GIMBAL ==================== */
export const Cell402DroneGimbal: React.FC = () => {
  const [roll, setRoll] = useState(-12);
  const onStep = useCallback(() => setRoll(prev => stepBoundedWalk(prev, -24, 24)), []);
  const loop = useAutonomousLoop({ id: 402, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={402} label="Drone Gimbal" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <g transform={`rotate(${roll} 24 24)`} style={{ transition: 'transform 0.45s ease' }}>
            <line x1="8" y1="24" x2="40" y2="24" stroke="var(--accent)" strokeWidth="2.2" />
            <polyline points="20,24 24,20 28,24" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          </g>
        </svg>
        <span className="gauge-val">{roll > 0 ? `+${roll}` : roll}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 403. PITOT AIRSPEED ==================== */
export const Cell403PitotAirspeed: React.FC = () => {
  const [kts, setKts] = useState(145);
  const onStep = useCallback(() => setKts(prev => stepBoundedWalk(prev, 85, 220)), []);
  const loop = useAutonomousLoop({ id: 403, interval: [1700, 2700], onStep });
  const pct = Math.round(((kts - 85) / 135) * 100);

  return (
    <SpecimenCell id={403} label="Pitot Airspeed" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 56 32" width="52" height="30" aria-hidden="true">
          <path d="M 6 16 L 38 16 L 44 12 L 44 20 L 38 16" fill="none" stroke="var(--ink)" strokeWidth="2" />
          <line x1="48" y1="12" x2="54" y2="12" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="46" y1="16" x2="55" y2="16" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="48" y1="20" x2="54" y2="20" stroke="var(--accent)" strokeWidth="1.5" />
          <rect x="6" y="25" width={Math.max(4, Math.round(pct * 0.48))} height="3" rx="1.5" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{kts}kt</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 404. TAXI METER FLAG ==================== */
export const Cell404TaxiMeterFlag: React.FC = () => {
  const [cents, setCents] = useState(1420);
  const onStep = useCallback(() => setCents(p => (p > 4500 ? 350 : p + randInt(40, 140))), []);
  const loop = useAutonomousLoop({ id: 404, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={404} label="Taxi Meter Flag" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="42" height="38" className="spec-svg" aria-hidden="true">
          <rect x="4" y="18" width="28" height="18" rx="3" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="9" y1="24" x2="27" y2="24" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" />
          <line x1="9" y1="30" x2="21" y2="30" stroke="var(--muted)" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="34" y1="28" x2="34" y2="8" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <rect x="34" y="7" width="10" height="7" rx="1.5" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">${(cents / 100).toFixed(2)}</span>
          <span className="spec-sub">hired · tariff</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 405. FERRY BERTH M ==================== */
export const Cell405FerryBerth: React.FC = () => {
  const [dist, setDist] = useState(18);
  const onStep = useCallback(() => setDist(p => (p <= 2 ? 40 : p - randInt(4, 9))), []);
  const loop = useAutonomousLoop({ id: 405, interval: [1550, 2400], onStep });
  const x = 16 + Math.round((dist / 40) * 50);

  return (
    <SpecimenCell id={405} label="Ferry Berth m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <svg viewBox="0 0 94 34" width="90" height="32" className="spec-svg" aria-hidden="true">
          <rect x="4" y="7" width="10" height="20" rx="1.5" fill="var(--ink)" />
          <rect x="14" y="10" width="2.5" height="14" rx="1" fill="var(--accent-2)" />
          <line x1="17" y1="17" x2={x} y2="17" stroke={dist <= 5 ? 'var(--green)' : 'var(--accent)'} strokeWidth="1.2" strokeDasharray="2.5 2" />
          <polygon points={`${x},11 ${x + 20},11 ${x + 24},17 ${x + 20},23 ${x},23`} fill={dist <= 5 ? 'var(--green)' : 'var(--accent)'} style={{ transition: 'all 0.5s ease' }} />
          <line x1="4" y1="30" x2="90" y2="30" stroke="var(--accent-2)" strokeWidth="1" opacity="0.6" />
        </svg>
        <span className="spec-sub">{dist}m clearance</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 406. BUOY DRIFT M ==================== */
export const Cell406BuoyDrift: React.FC = () => {
  const [dx, setDx] = useState(4);
  const onStep = useCallback(() => setDx(prev => stepBoundedWalk(prev, -12, 12)), []);
  const loop = useAutonomousLoop({ id: 406, interval: [1750, 2750], onStep });
  const bx = 24 + dx;
  const by = 24 - Math.round(dx * 0.4);

  return (
    <SpecimenCell id={406} label="Buoy Drift m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="none" stroke="var(--track)" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="24" cy="24" r="10" fill="none" stroke="var(--line)" strokeWidth="0.9" />
          <line x1="24" y1="5" x2="24" y2="43" stroke="var(--line)" strokeWidth="0.8" opacity="0.55" />
          <line x1="5" y1="24" x2="43" y2="24" stroke="var(--line)" strokeWidth="0.8" opacity="0.55" />
          <circle cx="24" cy="24" r="2" fill="var(--muted)" />
          <line x1="24" y1="24" x2={bx} y2={by} stroke="var(--muted)" strokeWidth="1.3" strokeDasharray="2 1.5" />
          <circle cx={bx} cy={by} r="6.5" fill="var(--accent-soft)" style={{ transition: 'all 0.5s ease' }} />
          <circle cx={bx} cy={by} r="3.6" fill="var(--accent)" style={{ transition: 'all 0.5s ease' }} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{Math.abs(dx)}m</span>
          <span className="spec-sub">watch rad</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 407. SCOOTER RANGE ==================== */
export const Cell407ScooterRange: React.FC = () => {
  const [km, setKm] = useState(28);
  const onStep = useCallback(() => setKm(p => (p <= 6 ? 42 : p - randInt(4, 9))), []);
  const loop = useAutonomousLoop({ id: 407, interval: [1650, 2600], onStep });
  const bars = Math.max(1, Math.round((km / 42) * 5));

  return (
    <SpecimenCell id={407} label="Scooter Range" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <div className="spec-readout-row">
          <span className="spec-readout is-md">{km} km</span>
          <span className="spec-sub">{Math.round((km / 42) * 100)}%</span>
        </div>
        <svg viewBox="0 0 94 24" width="90" height="22" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="76" height="16" rx="3" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="83" y="8" width="4" height="8" rx="1" fill="var(--ink)" />
          {Array.from({ length: 5 }, (_, i) => (
            <rect
              key={i}
              x={9 + i * 14.2}
              y="7"
              width="11.5"
              height="10"
              rx="1.5"
              fill={i < bars ? (bars <= 1 ? 'var(--accent)' : 'var(--green)') : 'var(--track)'}
            />
          ))}
        </svg>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 408. TURNSTILE TICK ==================== */
export const Cell408TurnstileTick: React.FC = () => {
  const [count, setCount] = useState(412);
  const [armAngle, setArmAngle] = useState(0);
  const onStep = useCallback(() => {
    setCount(p => p + 1);
    setArmAngle(a => a + 120);
  }, []);
  const loop = useAutonomousLoop({ id: 408, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={408} label="Turnstile Tick" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <circle cx="23" cy="23" r="18" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2.5" />
          <g transform={`rotate(${armAngle} 23 23)`} style={{ transition: 'transform 0.35s ease' }}>
            <line x1="23" y1="23" x2="23" y2="6" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" />
            <line x1="23" y1="23" x2="37.5" y2="31.5" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="23" y1="23" x2="8.5" y2="31.5" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <circle cx="23" cy="23" r="4.5" fill="var(--ink)" />
          <circle cx="23" cy="23" r="1.8" fill="var(--cell-bg)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{count}</span>
          <span className="spec-sub">entries</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 409. TANK FLOAT ARM ==================== */
export const Cell409TankFloatArm: React.FC = () => {
  const [pct, setPct] = useState(65);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 18, 92)), []);
  const loop = useAutonomousLoop({ id: 409, interval: [1750, 2750], onStep });
  const floatY = 38 - Math.round((pct / 100) * 28);

  return (
    <SpecimenCell id={409} label="Tank Float Arm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 56 44" width="52" height="40" className="spec-svg" aria-hidden="true">
          <rect x="6" y="6" width="44" height="34" rx="3" fill="none" stroke="var(--ink)" strokeWidth="1.7" />
          <rect x="7.5" y={floatY + 1} width="41" height={Math.max(0, 38 - floatY)} rx="2" fill="var(--accent-soft)" opacity="0.6" style={{ transition: 'all 0.5s ease' }} />
          {[14, 22, 30].map(y => (
            <line key={y} x1="6" y1={y} x2="10" y2={y} stroke="var(--muted)" strokeWidth="1" />
          ))}
          <circle cx="11" cy="18" r="2.2" fill="var(--ink)" />
          <line x1="11" y1="18" x2="38" y2={floatY} stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" style={{ transition: 'all 0.5s ease' }} />
          <circle cx="38" cy={floatY} r="4.6" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1" style={{ transition: 'all 0.5s ease' }} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{pct}%</span>
          <span className="spec-sub">fuel cap</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 410. AERO DRAG CD ==================== */
export const Cell410AeroDrag: React.FC = () => {
  const [cd, setCd] = useState(0.24);
  const onStep = useCallback(() => setCd(prev => Number((stepBoundedWalk(Math.round(prev * 100), 18, 42) / 100).toFixed(2))), []);
  const loop = useAutonomousLoop({ id: 410, interval: [1750, 2750], onStep });
  const bend = Math.round((cd - 0.18) * 32);

  return (
    <SpecimenCell id={410} label="Aero Drag Cd" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <svg viewBox="0 0 98 34" width="92" height="32" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="17" x2="92" y2="17" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <path d={`M 6 9 Q 48 ${9 - bend} 92 ${8 - bend * 0.5}`} fill="none" stroke="var(--accent-2)" strokeWidth="1.4" strokeLinecap="round" />
          <path d={`M 6 13 Q 48 ${13 - bend * 0.5} 92 ${13 - bend * 0.3}`} fill="none" stroke="var(--accent)" strokeWidth="1.1" opacity="0.7" strokeLinecap="round" />
          <path d={`M 6 25 Q 48 ${25 + bend} 92 ${26 + bend * 0.5}`} fill="none" stroke="var(--accent-2)" strokeWidth="1.4" strokeLinecap="round" />
          <ellipse cx="42" cy="17" rx="14" ry="5.5" fill="var(--ink)" />
          <circle cx="28" cy="17" r="2" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">Cd {cd.toFixed(2)}</span>
          <span className="spec-sub">tunnel</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
