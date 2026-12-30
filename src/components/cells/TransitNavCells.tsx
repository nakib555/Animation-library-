import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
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
  const color = aspect === 0 ? '#ef4444' : aspect === 1 ? '#f59e0b' : 'var(--green)';

  return (
    <SpecimenCell id={381} label="Rail Semaphore" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 46" width="44" height="44" aria-hidden="true">
          <line x1="14" y1="6" x2="14" y2="42" stroke="var(--ink)" strokeWidth="2.5" />
          <g transform={`translate(14 14) rotate(${deg})`} style={{ transition: 'transform 0.45s cubic-bezier(.3,1.2,.4,1)' }}>
            <rect x="0" y="-4" width="24" height="8" rx="2" fill={color} stroke="var(--ink)" strokeWidth="1" />
            <circle cx="5" cy="0" r="2.2" fill="var(--cell-bg)" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem', color }}>{code}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="none" stroke="var(--track)" strokeWidth="1.2" strokeDasharray="2 2" />
          <polygon points={`24,24 ${x1.toFixed(1)},${y1.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}`} fill="var(--accent-2)" opacity="0.45" />
          <circle cx="24" cy="24" r="4" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{deg}°</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 56 44" width="52" height="42" aria-hidden="true">
          <rect x="6" y="6" width="6" height="34" fill="var(--ink)" />
          <rect x="44" y="6" width="6" height="34" fill="var(--ink)" />
          <rect x="12" y={levelY} width="32" height={40 - levelY} fill="#38bdf8" opacity="0.45" style={{ transition: 'all 0.55s ease' }} />
          <rect x="20" y={levelY - 6} width="16" height="6" rx="1.5" fill="var(--accent)" style={{ transition: 'all 0.55s ease' }} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{meters}m</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 46" width="44" height="44" aria-hidden="true">
          <circle cx="23" cy="23" r="11" fill="none" stroke="var(--ink)" strokeWidth="2" />
          <line x1="7" y1="23" x2="39" y2="23" stroke="var(--ink)" strokeWidth="2" />
          <rect x="4" y={waterY} width="38" height={44 - waterY} fill="#0ea5e9" opacity="0.32" style={{ transition: 'all 0.5s ease' }} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{draft.toFixed(1)}m</span>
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

  return (
    <SpecimenCell id={387} label="Traffic Signal" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3, padding: '4px 5px', borderRadius: 6, background: '#171717' }} aria-hidden="true">
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: state === 0 ? '#ef4444' : '#333' }} />
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: state === 1 ? '#f59e0b' : '#333' }} />
          <span style={{ width: 9, height: 9, borderRadius: '50%', background: state === 2 ? '#22c55e' : '#333' }} />
        </div>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{label}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 8 }}>
        <svg viewBox="0 0 68 44" width="62" height="40" aria-hidden="true">
          <line x1="8" y1="40" x2="62" y2="8" stroke="var(--ink)" strokeWidth="2" />
          <rect x={cx - 5} y={cy - 6} width="10" height="7" rx="1.5" fill="var(--accent)" transform={`rotate(-30 ${cx} ${cy})`} style={{ transition: 'all 0.55s ease' }} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{grade}%</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 46" width="42" height="42" aria-hidden="true">
          <circle cx="23" cy="23" r="20" fill="none" stroke="var(--track)" strokeWidth="1.4" />
          <g transform={`rotate(${heading} 23 23)`} style={{ transition: 'transform 0.55s ease' }}>
            <rect x="17" y="6" width="12" height="34" rx="1.5" fill="var(--ink)" />
            <line x1="23" y1="9" x2="23" y2="37" stroke="var(--cell-bg)" strokeWidth="1.2" strokeDasharray="3 2" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>RWY {String(rwy).padStart(2, '0')}</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: kw < 0 ? 'var(--green)' : 'var(--accent)' }}>
          {kw > 0 ? `+${kw}` : kw} kW
        </span>
        <div style={{ width: 96, height: 8, background: 'var(--track)', borderRadius: 4, display: 'flex', overflow: 'hidden' }}>
          <div style={{ width: '50%', display: 'flex', justifyContent: 'flex-end' }}>
            {kw < 0 && <div style={{ width: `${pct}%`, height: '100%', background: 'var(--green)', transition: 'width 0.4s ease' }} />}
          </div>
          <div style={{ width: '50%' }}>
            {kw > 0 && <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.4s ease' }} />}
          </div>
        </div>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 64 42" width="58" height="38" aria-hidden="true">
          <rect x="6" y="34" width="52" height="5" rx="1" fill="var(--ink)" />
          <line x1="16" y1="31" x2="48" y2="31" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="12" y={18 - floatOffset} width="40" height="10" rx="4" fill="var(--accent)" style={{ transition: 'all 0.45s ease' }} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{gap}mm</span>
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
            <line x1="8" y1="-2.5" x2="8" y2="2.5" stroke="#fff" strokeWidth="3" />
            <line x1="20" y1="-2.5" x2="20" y2="2.5" stroke="#fff" strokeWidth="3" />
            <line x1="32" y1="-2.5" x2="32" y2="2.5" stroke="#fff" strokeWidth="3" />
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
          <ellipse cx="24" cy={24 + bulge * 0.5} rx={17 + bulge} ry={17 - bulge * 0.6} fill="none" stroke="var(--ink)" strokeWidth="5.5" />
          <circle cx="24" cy="24" r="9" fill="none" stroke="var(--muted)" strokeWidth="1.5" />
          <line x1="6" y1="42" x2="42" y2="42" stroke="var(--track)" strokeWidth="2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem', color: psi < 30 ? 'var(--accent)' : 'var(--ink)' }}>{psi} PSI</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 396. CARGO SHIP TEU ==================== */
export const Cell396CargoShipTEU: React.FC = () => {
  const [tiers, setTiers] = useState(8);
  const onStep = useCallback(() => setTiers(prev => stepBoundedWalk(prev, 4, 15)), []);
  const loop = useAutonomousLoop({ id: 396, interval: [1800, 2850], onStep });
  const colors = ['var(--accent)', 'var(--accent-2)', '#0ea5e9', 'var(--green)'];

  return (
    <SpecimenCell id={396} label="Cargo Ship TEU" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 40" width="88" height="36" aria-hidden="true">
          <polygon points="8,30 84,30 78,38 14,38" fill="var(--ink)" />
          {Array.from({ length: tiers }, (_, i) => {
            const col = i % 5;
            const row = Math.floor(i / 5);
            return (
              <rect
                key={i}
                x={16 + col * 12}
                y={24 - row * 6}
                width="10"
                height="5"
                rx="0.8"
                fill={colors[i % colors.length]}
              />
            );
          })}
        </svg>
        <span className="roman-sub">{tiers * 240} TEU</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 92 42" width="88" height="38" aria-hidden="true">
          <line x1="6" y1="32" x2="86" y2="12" stroke="var(--ink)" strokeWidth="1.5" />
          <g style={{ transition: 'transform 0.55s ease' }}>
            <line x1={x} y1={y} x2={x} y2={y + 6} stroke="var(--muted)" strokeWidth="1.4" />
            <rect x={x - 6} y={y + 6} width="12" height="8" rx="2" fill="var(--accent)" />
          </g>
        </svg>
        <span className="roman-sub">{pct}% span</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 68 42" width="64" height="38" aria-hidden="true">
          <rect x="4" y="28" width="10" height="10" fill="var(--ink)" />
          <rect x="54" y="28" width="10" height="10" fill="var(--ink)" />
          <g transform={`translate(14 30) rotate(${-angle})`} style={{ transition: 'transform 0.6s ease' }}>
            <rect x="0" y="-2.5" width="20" height="4" fill="var(--accent)" />
          </g>
          <g transform={`translate(54 30) rotate(${angle})`} style={{ transition: 'transform 0.6s ease' }}>
            <rect x="-20" y="-2.5" width="20" height="4" fill="var(--accent)" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{angle}°</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 70 40" width="66" height="36" aria-hidden="true">
          <path d="M 6 28 L 64 28" fill="none" stroke={branch === 1 ? 'var(--accent)' : 'var(--track)'} strokeWidth="3" strokeLinecap="round" />
          <path d="M 22 28 Q 40 28 62 10" fill="none" stroke={branch === 2 ? 'var(--accent)' : 'var(--track)'} strokeWidth="3" strokeLinecap="round" />
          <circle cx="22" cy="28" r="3.5" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">TRK {branch}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <span style={{ padding: '3px 7px', borderRadius: 4, background: 'var(--accent)', color: '#fff', fontFamily: 'var(--font-mono)', fontSize: '0.68rem', fontWeight: 700 }}>
          HIRED
        </span>
        <span className="num-main" style={{ fontSize: '1.2rem' }}>${(cents / 100).toFixed(2)}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 405. FERRY BERTH M ==================== */
export const Cell405FerryBerth: React.FC = () => {
  const [dist, setDist] = useState(18);
  const onStep = useCallback(() => setDist(p => (p <= 2 ? 40 : p - randInt(4, 9))), []);
  const loop = useAutonomousLoop({ id: 405, interval: [1550, 2400], onStep });
  const x = 14 + Math.round((dist / 40) * 52);

  return (
    <SpecimenCell id={405} label="Ferry Berth m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <rect x="4" y="8" width="10" height="18" rx="1" fill="var(--ink)" />
          <polygon points={`${x},12 ${x + 22},12 ${x + 26},17 ${x + 22},22 ${x},22`} fill={dist <= 5 ? 'var(--green)' : 'var(--accent)'} style={{ transition: 'all 0.5s ease' }} />
        </svg>
        <span className="roman-sub">{dist}m clearance</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 406. BUOY DRIFT M ==================== */
export const Cell406BuoyDrift: React.FC = () => {
  const [dx, setDx] = useState(4);
  const onStep = useCallback(() => setDx(prev => stepBoundedWalk(prev, -12, 12)), []);
  const loop = useAutonomousLoop({ id: 406, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={406} label="Buoy Drift m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="var(--track)" strokeWidth="1.5" strokeDasharray="3 2" />
          <circle cx="24" cy="24" r="2" fill="var(--muted)" />
          <line x1="24" y1="24" x2={24 + dx} cy="24" y2={24 - Math.round(dx * 0.4)} stroke="var(--muted)" strokeWidth="1" />
          <circle cx={24 + dx} cy={24 - Math.round(dx * 0.4)} r="4" fill="var(--accent)" style={{ transition: 'all 0.5s ease' }} />
        </svg>
        <span className="gauge-val">{Math.abs(dx)}m</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 4 }} aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              style={{
                width: 14,
                height: 12,
                borderRadius: 2,
                background: i < bars ? (bars <= 1 ? '#ef4444' : 'var(--green)') : 'var(--track)'
              }}
            />
          ))}
        </div>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{km} km</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <g transform={`rotate(${armAngle} 21 21)`} style={{ transition: 'transform 0.35s ease' }}>
            <line x1="21" y1="21" x2="21" y2="5" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="21" y1="21" x2="35" y2="29" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="21" y1="21" x2="7" y2="29" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
          </g>
          <circle cx="21" cy="21" r="4" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{count}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 54 44" width="50" height="40" aria-hidden="true">
          <rect x="6" y="6" width="42" height="34" rx="3" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <line x1="12" y1="18" x2="36" y2={floatY} stroke="var(--muted)" strokeWidth="2" style={{ transition: 'all 0.5s ease' }} />
          <circle cx="36" cy={floatY} r="4.5" fill="var(--accent)" style={{ transition: 'all 0.5s ease' }} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{pct}%</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 96 34" width="90" height="30" aria-hidden="true">
          <path d={`M 6 10 Q 48 ${10 - bend} 90 ${8 - bend * 0.5}`} fill="none" stroke="var(--accent-2)" strokeWidth="1.4" />
          <path d={`M 6 24 Q 48 ${24 + bend} 90 ${26 + bend * 0.5}`} fill="none" stroke="var(--accent-2)" strokeWidth="1.4" />
          <ellipse cx="42" cy="17" rx="14" ry="6" fill="var(--ink)" />
        </svg>
        <span className="roman-sub">Cd {cd.toFixed(2)}</span>
      </div>
    </SpecimenCell>
  );
};
