import React, { useCallback, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { randInt, stepBoundedWalk } from '../../utils/numberMotion';

/* 891. Bathymetry m */
export const Cell891Bathymetry: React.FC = () => {
  const [depth, setDepth] = useState(2400);
  const onStep = useCallback(() => setDepth(prev => stepBoundedWalk(prev, 400, 6200)), []);
  const loop = useAutonomousLoop({ id: 891, interval: [1550, 2450], onStep });
  const yFloor = Math.round(13 + (depth / 6200) * 12);

  return (
    <SpecimenCell id={891} label="Bathymetry m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 6 5 Q 20 3 34 5 T 64 5 T 98 5" fill="none" stroke="var(--accent-2)" strokeWidth="1.2" />
          <polygon points={`52,6 28,${yFloor + 2} 76,${yFloor + 2}`} fill="var(--accent-2)" opacity="0.16" />
          <path d={`M 6 28 L 6 ${yFloor} L 28 ${yFloor - 4} L 52 ${yFloor + 3} L 76 ${yFloor - 2} L 98 ${yFloor} L 98 28 Z`} fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx="52" cy={yFloor + 3} r="2" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">-{depth} m</span>
          <span className="spec-sub">multibeam</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 892. Ballast Trim Tank */
export const Cell892BallastTrim: React.FC = () => {
  const [fwd, setFwd] = useState(45);
  const onStep = useCallback(() => setFwd(p => stepBoundedWalk(p, 15, 85)), []);
  const loop = useAutonomousLoop({ id: 892, interval: [1450, 2300], onStep });
  const aft = 100 - fwd;

  return (
    <SpecimenCell id={892} label="Ballast Trim Tank" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="6" width="88" height="18" rx="9" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="16" y="9" width="24" height="12" rx="2" fill="var(--cell-bg)" stroke="var(--line)" strokeWidth="0.9" />
          <rect x="16" y={21 - (fwd / 100) * 12} width="24" height={(fwd / 100) * 12} fill="var(--accent-2)" opacity="0.8" style={{ transition: 'all 0.35s ease' }} />
          <rect x="64" y="9" width="24" height="12" rx="2" fill="var(--cell-bg)" stroke="var(--line)" strokeWidth="0.9" />
          <rect x="64" y={21 - (aft / 100) * 12} width="24" height={(aft / 100) * 12} fill="var(--accent)" opacity="0.8" style={{ transition: 'all 0.35s ease' }} />
          <line x1="40" y1="15" x2="64" y2="15" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="52" cy="15" r="2.2" fill="var(--green)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{fwd}/{aft}</span>
          <span className="spec-sub">trim tanks</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 893. Sextant Horizon ° */
export const Cell893SextantHorizon: React.FC = () => {
  const [deg, setDeg] = useState(42);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, 12, 78)), []);
  const loop = useAutonomousLoop({ id: 893, interval: [1550, 2400], onStep });
  const rad = (deg * Math.PI) / 180;

  return (
    <SpecimenCell id={893} label="Sextant Horizon °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 10 8 L 10 34 A 26 26 0 0 0 36 24 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <path d="M 12 32 A 23 23 0 0 0 33 23" fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="1.5 2" />
          <line x1="10" y1="8" x2={10 + Math.sin(rad) * 26} y2={8 + Math.cos(rad) * 26} stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <circle cx="10" cy="8" r="2.6" fill="var(--ink)" />
          <rect x="6" y="15" width="4" height="6" rx="1" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg}° Alt</span>
          <span className="spec-sub">limb vernier</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 894. Hydrophone Ping */
export const Cell894HydrophonePing: React.FC = () => {
  const [rng, setRng] = useState(4);
  const onStep = useCallback(() => setRng(p => (p % 5) + 1), []);
  const loop = useAutonomousLoop({ id: 894, interval: [1150, 1850], onStep });

  return (
    <SpecimenCell id={894} label="Hydrophone Ping" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="18" fill="var(--dark-card)" stroke="var(--line)" strokeWidth="1" />
          <line x1="5" y1="21" x2="37" y2="21" stroke="var(--muted)" strokeWidth="0.6" opacity="0.5" />
          <line x1="21" y1="5" x2="21" y2="37" stroke="var(--muted)" strokeWidth="0.6" opacity="0.5" />
          {[1, 2, 3, 4, 5].slice(0, rng).map(r => (
            <circle key={r} cx="21" cy="21" r={r * 3.1} fill="none" stroke={r === rng ? 'var(--accent)' : 'var(--green)'} strokeWidth="1.2" opacity={r === rng ? 0.95 : 0.45} />
          ))}
          <circle cx="21" cy="21" r="2.2" fill="var(--dark-card-ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{rng * 240} m</span>
          <span className="spec-sub">sonar ping</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 895. Capstan Turns */
export const Cell895CapstanTurns: React.FC = () => {
  const [turns, setTurns] = useState(3);
  const onStep = useCallback(() => setTurns(p => stepBoundedWalk(p, 1, 6)), []);
  const loop = useAutonomousLoop({ id: 895, interval: [1400, 2250], onStep });

  return (
    <SpecimenCell id={895} label="Capstan Turns" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="8" y="33" width="26" height="4" rx="1.5" fill="var(--ink)" />
          <path d="M 11 7 L 31 7 L 28 33 L 14 33 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {Array.from({ length: turns }, (_, i) => (
            <line key={i} x1="12" y1={11 + i * 3.8} x2="30" y2={13 + i * 3.8} stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          ))}
          <line x1="4" y1="12" x2="12" y2="12" stroke="var(--accent-2)" strokeWidth="1.5" />
          <line x1="30" y1={13 + (turns - 1) * 3.8} x2="38" y2={13 + (turns - 1) * 3.8} stroke="var(--green)" strokeWidth="1.5" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">×{Math.pow(3, turns)}</span>
          <span className="spec-sub">{turns} hawser</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 896. Rudder Helm ° */
export const Cell896RudderHelm: React.FC = () => {
  const [deg, setDeg] = useState(-15);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, -35, 35)), []);
  const loop = useAutonomousLoop({ id: 896, interval: [1350, 2150], onStep });
  const rad = (deg * Math.PI) / 180;

  return (
    <SpecimenCell id={896} label="Rudder Helm °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 7 29 A 15 15 0 0 1 21 14" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <path d="M 21 14 A 15 15 0 0 1 35 29" fill="none" stroke="var(--green)" strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <line x1="21" y1="11" x2="21" y2="16" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="21" y1="29" x2={21 + Math.sin(rad) * 16} y2={29 - Math.cos(rad) * 16} stroke={deg < 0 ? 'var(--accent)' : 'var(--green)'} strokeWidth="2.4" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <circle cx="21" cy="29" r="3" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg > 0 ? `+${deg}` : deg}°</span>
          <span className="spec-sub">{deg < 0 ? 'port helm' : deg > 0 ? 'stbd helm' : 'amidships'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 897. Bilge Float Pump */
export const Cell897BilgeFloat: React.FC = () => {
  const [cm, setCm] = useState(14);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 4, 24)), []);
  const loop = useAutonomousLoop({ id: 897, interval: [1450, 2300], onStep });
  const pumpOn = cm >= 15;
  const h = (cm / 24) * 20;

  return (
    <SpecimenCell id={897} label="Bilge Float Pump" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 6 14 L 11 35 L 31 35 L 36 14" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          <rect x="11" y={35 - h} width="20" height={h} fill="var(--accent-2)" opacity="0.48" style={{ transition: 'all 0.35s ease' }} />
          <line x1="12" y1="22" x2="26" y2={34 - h} stroke="var(--ink)" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="27" cy={34 - h} r="3" fill={pumpOn ? 'var(--accent)' : 'var(--green)'} />
          <path d="M 16 14 L 16 7 L 31 7" fill="none" stroke={pumpOn ? 'var(--accent)' : 'var(--muted)'} strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{cm} cm</span>
          <span className="spec-sub">{pumpOn ? 'pump active' : 'dry watch'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 898. Periscope Azimuth */
export const Cell898PeriscopeAzimuth: React.FC = () => {
  const [az, setAz] = useState(215);
  const onStep = useCallback(() => setAz(p => (p + randInt(25, 95)) % 360), []);
  const loop = useAutonomousLoop({ id: 898, interval: [1400, 2250], onStep });
  const shift = ((az % 60) - 30) * 0.45;

  return (
    <SpecimenCell id={898} label="Periscope Azimuth" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="3" width="92" height="24" rx="12" fill="var(--dark-card)" stroke="var(--line)" strokeWidth="1" />
          <line x1="16" y1="15" x2="88" y2="15" stroke="var(--muted)" strokeWidth="0.9" />
          {[-24, -12, 0, 12, 24].map(dx => (
            <line key={dx} x1={52 + dx + shift * 0.4} y1="12" x2={52 + dx + shift * 0.4} y2="18" stroke="var(--muted)" strokeWidth="0.8" />
          ))}
          <line x1="52" y1="5" x2="52" y2="25" stroke="var(--accent)" strokeWidth="1.5" />
          <polygon points={`${52 + shift},6 ${49 + shift},10 ${55 + shift},10`} fill="var(--accent-2)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{String(az).padStart(3, '0')}°</span>
          <span className="spec-sub">optic brg</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 899. Halyard Load kN */
export const Cell899HalyardLoad: React.FC = () => {
  const [kn, setKn] = useState(14);
  const onStep = useCallback(() => setKn(p => stepBoundedWalk(p, 4, 28)), []);
  const loop = useAutonomousLoop({ id: 899, interval: [1500, 2350], onStep });
  const w = (kn / 28) * 68;

  return (
    <SpecimenCell id={899} label="Halyard Load kN" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <circle cx="14" cy="15" r="7" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="14" cy="15" r="2.2" fill="var(--accent)" />
          <line x1="21" y1="11" x2="96" y2="11" stroke="var(--muted)" strokeWidth="1.2" />
          <rect x="24" y="15" width="70" height="8" rx="4" fill="var(--track)" />
          <rect x="24" y="15" width={w} height="8" rx="4" fill={kn > 22 ? 'var(--accent)' : 'var(--accent-2)'} style={{ transition: 'width 0.35s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{kn}.0 kN</span>
          <span className="spec-sub">rig load</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 900. Horizon View nm */
export const Cell900HorizonView: React.FC = () => {
  const [eyeM, setEyeM] = useState(12);
  const onStep = useCallback(() => setEyeM(p => stepBoundedWalk(p, 2, 36)), []);
  const loop = useAutonomousLoop({ id: 900, interval: [1550, 2400], onStep });
  const nm = (2.07 * Math.sqrt(eyeM)).toFixed(1);
  const mastTop = Math.round(21 - (eyeM / 36) * 14);

  return (
    <SpecimenCell id={900} label="Horizon View nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 6 27 Q 52 15 98 27" fill="var(--accent-2)" opacity="0.22" stroke="var(--accent-2)" strokeWidth="1.4" />
          <line x1="20" y1="23" x2="20" y2={mastTop} stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="20" y1={mastTop} x2={52 + (eyeM / 36) * 32} y2="21.5" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="20" cy={mastTop} r="2.2" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{nm} nm</span>
          <span className="spec-sub">eye {eyeM}m</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 901. Dead Reckon nm */
export const Cell901DeadReckon: React.FC = () => {
  const [leg, setLeg] = useState(1);
  const onStep = useCallback(() => setLeg(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 901, interval: [1300, 2100], onStep });
  const pts = ['12,24', '36,9', '66,22', '92,8'];

  return (
    <SpecimenCell id={901} label="Dead Reckon nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="15" x2="96" y2="15" stroke="var(--line)" strokeWidth="0.7" />
          <line x1="52" y1="4" x2="52" y2="26" stroke="var(--line)" strokeWidth="0.7" />
          <polyline points={pts.slice(0, leg).join(' ')} fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" strokeLinecap="round" strokeLinejoin="round" />
          {pts.slice(0, leg).map((pt, i) => {
            const [cx, cy] = pt.split(',');
            return <circle key={i} cx={cx} cy={cy} r={i === leg - 1 ? 3 : 2.3} fill={i === leg - 1 ? 'var(--accent)' : 'var(--ink)'} />;
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Leg {leg}</span>
          <span className="spec-sub">+{leg * 8} nm DR</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 902. Hull Crush MPa */
export const Cell902HullCrush: React.FC = () => {
  const [mpa, setMpa] = useState(32);
  const onStep = useCallback(() => setMpa(p => stepBoundedWalk(p, 8, 65)), []);
  const loop = useAutonomousLoop({ id: 902, interval: [1550, 2400], onStep });
  const squeeze = (mpa / 65) * 3.8;
  const r = 13.5 - squeeze;

  return (
    <SpecimenCell id={902} label="Hull Crush MPa" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="15" fill="none" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="21" cy="21" r={r} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.1" style={{ transition: 'r 0.35s ease' }} />
          <line x1="3" y1="21" x2="9" y2="21" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="39" y1="21" x2="33" y2="21" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="21" y1="3" x2="21" y2="9" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="21" y1="39" x2="21" y2="33" stroke="var(--ink)" strokeWidth="1.4" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{mpa} MPa</span>
          <span className="spec-sub">bathysphere</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 903. Astrolabe Sight ° */
export const Cell903AstrolabeSight: React.FC = () => {
  const [deg, setDeg] = useState(54);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, 18, 82)), []);
  const loop = useAutonomousLoop({ id: 903, interval: [1500, 2350], onStep });
  const rad = ((deg - 90) * Math.PI) / 180;

  return (
    <SpecimenCell id={903} label="Astrolabe Sight °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="5" r="2.2" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx="21" cy="22" r="15" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="6" y1="22" x2="36" y2="22" stroke="var(--line)" strokeWidth="0.9" />
          <line x1="21" y1="7" x2="21" y2="37" stroke="var(--line)" strokeWidth="0.9" />
          <line x1={21 - Math.cos(rad) * 16} y1={22 - Math.sin(rad) * 16} x2={21 + Math.cos(rad) * 16} y2={22 + Math.sin(rad) * 16} stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <circle cx="21" cy="22" r="2.5" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg}° N</span>
          <span className="spec-sub">alidade fix</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 904. Cleat Figure-8 */
export const Cell904CleatFigure8: React.FC = () => {
  const [wraps, setWraps] = useState(2);
  const onStep = useCallback(() => setWraps(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 904, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={904} label="Cleat Figure-8" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="24" y="22" width="56" height="4" rx="1.5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <path d="M 16 14 L 88 14 M 36 14 L 36 22 M 68 14 L 68 22" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 28 14 C 28 4 52 4 52 14 C 52 24 76 24 76 14 C 76 4 52 4 52 14" fill="none" stroke="var(--accent)" strokeWidth={1.1 + wraps * 0.55} strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{wraps} turns</span>
          <span className="spec-sub">fig-8 belay</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 905. Slack Tide Window */
export const Cell905SlackTide: React.FC = () => {
  const [min, setMin] = useState(18);
  const onStep = useCallback(() => setMin(p => stepBoundedWalk(p, 5, 45)), []);
  const loop = useAutonomousLoop({ id: 905, interval: [1500, 2350], onStep });
  const winW = Math.max(8, min * 0.65);

  return (
    <SpecimenCell id={905} label="Slack Tide Window" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="15" x2="96" y2="15" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <rect x={52 - winW / 2} y="4" width={winW} height="22" rx="2" fill="var(--green)" opacity="0.22" style={{ transition: 'all 0.35s ease' }} />
          <path d="M 8 25 Q 30 3 52 15 T 96 5" fill="none" stroke="var(--accent-2)" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="52" cy="15" r="2.6" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{min} min</span>
          <span className="spec-sub">slack tide</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 906. Keel GM Heel ° */
export const Cell906KeelGMHeel: React.FC = () => {
  const [heel, setHeel] = useState(14);
  const onStep = useCallback(() => setHeel(p => stepBoundedWalk(p, -24, 24)), []);
  const loop = useAutonomousLoop({ id: 906, interval: [1400, 2250], onStep });

  return (
    <SpecimenCell id={906} label="Keel GM Heel °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="4" y1="24" x2="38" y2="24" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="3 2" />
          <g transform={`rotate(${heel} 21 24)`} style={{ transition: 'transform 0.35s ease' }}>
            <polygon points="10,19 32,19 26,27 16,27" fill="var(--ink)" />
            <line x1="21" y1="5" x2="21" y2="36" stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="21" cy="36" r="2.6" fill="var(--accent)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{Math.abs(heel)}°</span>
          <span className="spec-sub">{heel < 0 ? 'port heel' : 'stbd heel'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 907. Diaphone Blast */
export const Cell907DiaphoneBlast: React.FC = () => {
  const [sec, setSec] = useState(4);
  const onStep = useCallback(() => setSec(p => stepBoundedWalk(p, 2, 8)), []);
  const loop = useAutonomousLoop({ id: 907, interval: [1450, 2300], onStep });
  const w = sec * 6.5;

  return (
    <SpecimenCell id={907} label="Diaphone Blast" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="19" x2="96" y2="19" stroke="var(--line)" strokeWidth="1" />
          <rect x="10" y="9" width={w} height="10" rx="2.5" fill="var(--accent)" style={{ transition: 'width 0.3s ease' }} />
          <rect x={14 + w} y="12" width="14" height="7" rx="2" fill="var(--track)" />
          <rect x={32 + w} y="9" width="12" height="10" rx="2.5" fill="var(--accent-2)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{sec}s Blast</span>
          <span className="spec-sub">30s cycle</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 908. Prop Pitch Blade */
export const Cell908PropPitch: React.FC = () => {
  const [inPitch, setInPitch] = useState(19);
  const onStep = useCallback(() => setInPitch(p => stepBoundedWalk(p, 11, 27)), []);
  const loop = useAutonomousLoop({ id: 908, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={908} label="Prop Pitch Blade" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <ellipse cx="21" cy="11" rx="4.2" ry="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" transform={`rotate(${inPitch} 21 11)`} />
          <ellipse cx="21" cy="31" rx="4.2" ry="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" transform={`rotate(${inPitch} 21 31)`} />
          <circle cx="21" cy="21" r="4.2" fill="var(--ink)" />
          <circle cx="21" cy="21" r="1.5" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{inPitch}″</span>
          <span className="spec-sub">blade pitch</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 909. Lead Line Fathom */
export const Cell909LeadLineFathom: React.FC = () => {
  const [fath, setFath] = useState(7);
  const onStep = useCallback(() => setFath(p => stepBoundedWalk(p, 2, 12)), []);
  const loop = useAutonomousLoop({ id: 909, interval: [1450, 2300], onStep });
  const leadY = 10 + fath * 2.1;

  return (
    <SpecimenCell id={909} label="Lead Line Fathom" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="8" y1="6" x2="34" y2="6" stroke="var(--accent-2)" strokeWidth="1.4" />
          <line x1="21" y1="4" x2="21" y2={leadY} stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="3 1.5" />
          <polygon points={`16,${leadY} 26,${leadY} 21,${leadY + 6.5}`} fill="var(--accent)" />
          <line x1="29" y1="9" x2="32" y2="9" stroke="var(--muted)" strokeWidth="1" />
          <line x1="29" y1="18" x2="33" y2="18" stroke="var(--muted)" strokeWidth="1" />
          <line x1="29" y1="27" x2="32" y2="27" stroke="var(--muted)" strokeWidth="1" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{fath} fth</span>
          <span className="spec-sub">{fath * 6} ft lead</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 910. Gyro Rudder Trim */
export const Cell910GyroRudder: React.FC = () => {
  const [hdg, setHdg] = useState(275);
  const onStep = useCallback(() => setHdg(p => (p + randInt(-12, 12) + 360) % 360), []);
  const loop = useAutonomousLoop({ id: 910, interval: [1300, 2100], onStep });
  const rad = ((hdg - 90) * Math.PI) / 180;

  return (
    <SpecimenCell id={910} label="Gyro Rudder Trim" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="21" cy="21" r="11" fill="none" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <polygon points="21,4 23.5,8 18.5,8" fill="var(--accent)" />
          <line x1={21 - Math.cos(rad) * 11} y1={21 - Math.sin(rad) * 11} x2={21 + Math.cos(rad) * 13} y2={21 + Math.sin(rad) * 13} stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <circle cx="21" cy="21" r="2.5" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{String(hdg).padStart(3, '0')}°</span>
          <span className="spec-sub">PID gyro</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 911. Diving Bell Air */
export const Cell911DivingBellAir: React.FC = () => {
  const [ata, setAta] = useState(4);
  const onStep = useCallback(() => setAta(p => stepBoundedWalk(p, 1, 9)), []);
  const loop = useAutonomousLoop({ id: 911, interval: [1500, 2350], onStep });
  const airH = Math.max(5, Math.round(20 / ata));

  return (
    <SpecimenCell id={911} label="Diving Bell Air" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="21" y1="3" x2="21" y2="8" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M 9 36 L 9 18 A 12 12 0 0 1 33 18 L 33 36 Z" fill="var(--accent-2)" opacity="0.35" stroke="var(--ink)" strokeWidth="1.3" />
          <path d={`M 10 ${9 + airH} L 10 18 A 11 11 0 0 1 32 18 L 32 ${9 + airH} Z`} fill="var(--cell-bg)" style={{ transition: 'all 0.35s ease' }} />
          <line x1="10" y1={9 + airH} x2="32" y2={9 + airH} stroke="var(--accent)" strokeWidth="1.4" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ata} ATA</span>
          <span className="spec-sub">{(ata - 1) * 10}m dive</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 912. Chip Log Knots */
export const Cell912ChipLogKnots: React.FC = () => {
  const [kt, setKt] = useState(9);
  const onStep = useCallback(() => setKt(p => stepBoundedWalk(p, 3, 16)), []);
  const loop = useAutonomousLoop({ id: 912, interval: [1450, 2300], onStep });
  const knots = Math.min(8, Math.ceil(kt / 2));

  return (
    <SpecimenCell id={912} label="Chip Log Knots" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 8 15 L 18 8 A 10 10 0 0 1 18 22 Z" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.1" />
          <line x1="18" y1="15" x2="96" y2="15" stroke="var(--ink)" strokeWidth="1.5" />
          {Array.from({ length: knots }, (_, i) => (
            <circle key={i} cx={27 + i * 9} cy="15" r="2.7" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="0.7" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{kt} kt</span>
          <span className="spec-sub">chip log</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 913. Bow Thruster kW */
export const Cell913BowThruster: React.FC = () => {
  const [kw, setKw] = useState(180);
  const onStep = useCallback(() => setKw(p => stepBoundedWalk(p, -250, 250)), []);
  const loop = useAutonomousLoop({ id: 913, interval: [1450, 2300], onStep });
  const w = Math.round((Math.abs(kw) / 250) * 38);
  const xStart = kw >= 0 ? 52 : 52 - w;

  return (
    <SpecimenCell id={913} label="Bow Thruster kW" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="10" y="9" width="84" height="12" rx="6" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <rect x={xStart} y="10.5" width={Math.max(3, w)} height="9" rx="3" fill={kw >= 0 ? 'var(--green)' : 'var(--accent)'} style={{ transition: 'all 0.35s ease' }} />
          <line x1="52" y1="5" x2="52" y2="25" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="52" cy="15" r="2.2" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{kw >= 0 ? `S+${kw}` : `P${kw}`}</span>
          <span className="spec-sub">kW tunnel</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 914. Azimuth Pod 360° */
export const Cell914AzimuthPod: React.FC = () => {
  const [deg, setDeg] = useState(30);
  const onStep = useCallback(() => setDeg(p => (p + 45) % 360), []);
  const loop = useAutonomousLoop({ id: 914, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={914} label="Azimuth Pod 360°" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="var(--track)" stroke="var(--line)" strokeWidth="1.2" />
          <circle cx="21" cy="21" r="12" fill="none" stroke="var(--muted)" strokeWidth="0.7" strokeDasharray="2 2" />
          <g transform={`rotate(${deg} 21 21)`} style={{ transition: 'transform 0.35s ease' }}>
            <polygon points="21,28 16,37 26,37" fill="var(--accent-2)" opacity="0.45" />
            <rect x="18" y="11" width="6" height="17" rx="3" fill="var(--ink)" />
            <polygon points="21,4 25,11 17,11" fill="var(--accent)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg}°</span>
          <span className="spec-sub">azi pod</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 915. Thermocline m */
export const Cell915Thermocline: React.FC = () => {
  const [m, setM] = useState(45);
  const onStep = useCallback(() => setM(p => stepBoundedWalk(p, 18, 85)), []);
  const loop = useAutonomousLoop({ id: 915, interval: [1550, 2400], onStep });
  const yLayer = Math.round(7 + (m / 85) * 19);

  return (
    <SpecimenCell id={915} label="Thermocline m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="6" y="6" width="30" height={yLayer} fill="var(--accent-soft)" />
          <rect x="6" y={6 + yLayer} width="30" height={30 - yLayer} fill="var(--accent-2)" opacity="0.42" />
          <rect x="6" y="6" width="30" height="30" rx="3" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="6" y1={6 + yLayer} x2="36" y2={6 + yLayer} stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" style={{ transition: 'all 0.35s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">-{m} m</span>
          <span className="spec-sub">thermocline</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 916. Drogue Anchor */
export const Cell916DrogueAnchor: React.FC = () => {
  const [drag, setDrag] = useState(42);
  const onStep = useCallback(() => setDrag(p => stepBoundedWalk(p, 18, 88)), []);
  const loop = useAutonomousLoop({ id: 916, interval: [1500, 2350], onStep });
  const spread = 6 + (drag / 88) * 6;

  return (
    <SpecimenCell id={916} label="Drogue Anchor" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="15" x2="46" y2="15" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="46" y1="15" x2="70" y2={15 - spread} stroke="var(--muted)" strokeWidth="1" />
          <line x1="46" y1="15" x2="70" y2={15 + spread} stroke="var(--muted)" strokeWidth="1" />
          <path d={`M 70 ${15 - spread} L 86 11 L 86 19 L 70 ${15 + spread} Q 64 15 70 ${15 - spread} Z`} fill="var(--accent)" opacity="0.85" stroke="var(--ink)" strokeWidth="1" />
          <line x1="89" y1="12" x2="97" y2="12" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="2 2" />
          <line x1="89" y1="18" x2="97" y2="18" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{drag}%</span>
          <span className="spec-sub">drogue hold</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 917. Celestial 3-Fix */
export const Cell917CelestialFix: React.FC = () => {
  const [err, setErr] = useState(4);
  const onStep = useCallback(() => setErr(p => stepBoundedWalk(p, 1, 9)), []);
  const loop = useAutonomousLoop({ id: 917, interval: [1450, 2300], onStep });
  const gap = err * 0.75;

  return (
    <SpecimenCell id={917} label="Celestial 3-Fix" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r={Math.max(4, gap * 1.6)} fill="var(--accent-soft)" />
          <line x1="5" y1={21 - gap} x2="37" y2={21 - gap} stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" />
          <line x1={12 - gap} y1="6" x2="31" y2="36" stroke="var(--accent-2)" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="31" y1="6" x2={12 + gap} y2="36" stroke="var(--green)" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="21" cy="21" r="1.8" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">±{err} nm</span>
          <span className="spec-sub">3-star LOP</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 918. Deco Stop Hold */
export const Cell918DecoStopHold: React.FC = () => {
  const [min, setMin] = useState(9);
  const onStep = useCallback(() => setMin(p => (p <= 1 ? 12 : p - 1)), []);
  const loop = useAutonomousLoop({ id: 918, interval: [1000, 1450], onStep });
  const arcDash = (min / 12) * 56;

  return (
    <SpecimenCell id={918} label="Deco Stop Hold" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="6" y1="7" x2="36" y2="7" stroke="var(--accent-2)" strokeWidth="1.4" />
          <line x1="6" y1="15" x2="36" y2="15" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="21" cy="27" r="9" fill="none" stroke="var(--track)" strokeWidth="3" />
          <circle cx="21" cy="27" r="9" fill="none" stroke="var(--accent)" strokeWidth="3" strokeDasharray={`${arcDash} 60`} transform="rotate(-90 21 27)" strokeLinecap="round" style={{ transition: 'stroke-dasharray 0.35s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: 'var(--accent)' }}>-6m · {min}m</span>
          <span className="spec-sub">safety stop</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 919. Icebreaker Ram */
export const Cell919IcebreakerRam: React.FC = () => {
  const [mn, setMn] = useState(28);
  const onStep = useCallback(() => setMn(p => stepBoundedWalk(p, 12, 54)), []);
  const loop = useAutonomousLoop({ id: 919, interval: [1550, 2400], onStep });
  const push = Math.round((mn / 54) * 8);

  return (
    <SpecimenCell id={919} label="Icebreaker Ram" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="46" y="18" width="48" height="8" rx="1.5" fill="var(--accent-soft)" stroke="var(--accent-2)" strokeWidth="1.2" />
          <polyline points="62,18 67,22 64,26" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
          <polygon points={`${8 + push},9 ${48 + push},9 ${58 + push},20 ${12 + push},22`} fill="var(--ink)" style={{ transition: 'all 0.35s ease' }} />
          <line x1="8" y1="26" x2="96" y2="26" stroke="var(--accent-2)" strokeWidth="1.1" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{mn} MN</span>
          <span className="spec-sub">ice bow ram</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 920. Caisson Sill m */
export const Cell920CaissonSill: React.FC = () => {
  const [sill, setSill] = useState(14);
  const onStep = useCallback(() => setSill(p => stepBoundedWalk(p, 6, 22)), []);
  const loop = useAutonomousLoop({ id: 920, interval: [1550, 2400], onStep });
  const gateH = Math.round((sill / 22) * 18) + 4;

  return (
    <SpecimenCell id={920} label="Caisson Sill m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="5" width="88" height="21" rx="2" fill="var(--accent-2)" opacity="0.22" stroke="var(--line)" strokeWidth="1" />
          <rect x="38" y={26 - gateH} width="28" height={gateH} rx="2" fill="var(--ink)" style={{ transition: 'all 0.35s ease' }} />
          <line x1="12" y1={26 - gateH} x2="92" y2={26 - gateH} stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{sill} m</span>
          <span className="spec-sub">sill clear</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
