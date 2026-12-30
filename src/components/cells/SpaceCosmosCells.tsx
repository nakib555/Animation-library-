import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 291. KEPLER SWEEP ==================== */
export const Cell291KeplerSweep: React.FC = () => {
  const [au, setAu] = useState(1.4);
  const [ang, setAng] = useState(30);
  const onStep = useCallback(() => {
    setAu(prev => Number((stepBoundedWalk(Math.round(prev * 10), 5, 28) / 10).toFixed(1)));
    setAng(a => (a + 55) % 360);
  }, []);
  const loop = useAutonomousLoop({ id: 291, interval: [1850, 2900], onStep });
  const rad = (ang * Math.PI) / 180;
  const px = 42 + 28 * Math.cos(rad);
  const py = 24 + 16 * Math.sin(rad);

  return (
    <SpecimenCell id={291} label="Kepler Sweep" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 48" width="80" height="44" aria-hidden="true">
          <ellipse cx="42" cy="24" rx="28" ry="16" fill="none" stroke="var(--line)" strokeWidth="1.4" />
          <polygon points={`28,24 ${px.toFixed(1)},${py.toFixed(1)} 42,8`} fill="var(--accent-soft)" />
          <circle cx="28" cy="24" r="4" fill="var(--accent-2)" />
          <circle cx={px.toFixed(1)} cy={py.toFixed(1)} r="3.2" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{au.toFixed(1)} AU</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 292. PULSAR BEAM MS ==================== */
export const Cell292PulsarBeam: React.FC = () => {
  const [ms, setMs] = useState(33);
  const [rot, setRot] = useState(25);
  const onStep = useCallback(() => {
    setMs(prev => stepBoundedWalk(prev, 12, 88));
    setRot(r => r + 75);
  }, []);
  const loop = useAutonomousLoop({ id: 292, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={292} label="Pulsar Beam ms" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 68 48" width="64" height="44" aria-hidden="true">
          <g style={{ transform: `rotate(${rot}deg)`, transformOrigin: '34px 24px', transition: 'transform 0.35s ease' }}>
            <polygon points="34,24 18,4 28,4" fill="var(--accent-soft)" />
            <polygon points="34,24 40,44 50,44" fill="var(--accent-soft)" />
          </g>
          <circle cx="34" cy="24" r="5" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{ms} ms</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 293. TRANSIT DIP ==================== */
export const Cell293TransitDip: React.FC = () => {
  const [dip, setDip] = useState(1.8);
  const onStep = useCallback(() => setDip(prev => Number((stepBoundedWalk(Math.round(prev * 10), 4, 34) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 293, interval: [1850, 2900], onStep });
  const depth = Math.round(10 + dip * 7);

  return (
    <SpecimenCell id={293} label="Transit Dip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 38" width="84" height="34" aria-hidden="true">
          <polyline points={`6,10 26,10 34,${depth} 54,${depth} 62,10 82,10`} fill="none" stroke="var(--accent)" strokeWidth="2.2" />
        </svg>
        <span className="gauge-val">-{dip.toFixed(1)}% flux</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 294. ROCKET STAGES ==================== */
export const Cell294RocketStages: React.FC = () => {
  const [stage, setStage] = useState(1);
  const onStep = useCallback(() => setStage(p => (p >= 3 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 294, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={294} label="Rocket Stages" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }} aria-hidden="true">
          <span style={{ width: 10, height: 12, background: 'var(--accent)', clipPath: 'polygon(50% 0, 100% 100%, 0 100%)' }} />
          <span style={{ width: 10, height: 10, background: stage <= 2 ? 'var(--ink)' : 'var(--track)', borderRadius: 2 }} />
          <span style={{ width: 12, height: 12, background: stage === 1 ? 'var(--ink)' : 'var(--track)', borderRadius: 2, transform: stage > 1 ? 'translateY(3px)' : 'none', transition: 'transform 0.25s ease' }} />
        </div>
        <span className="gauge-val">Stage {stage}/3</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 295. SATURN RING TILT ==================== */
export const Cell295SaturnRingTilt: React.FC = () => {
  const [tilt, setTilt] = useState(18);
  const onStep = useCallback(() => setTilt(prev => stepBoundedWalk(prev, -26, 26)), []);
  const loop = useAutonomousLoop({ id: 295, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={295} label="Saturn Ring Tilt" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 42" width="76" height="38" aria-hidden="true">
          <g transform={`rotate(${tilt} 40 21)`}>
            <ellipse cx="40" cy="21" rx="30" ry="7" fill="none" stroke="var(--accent-2)" strokeWidth="2.4" />
            <circle cx="40" cy="21" r="10" fill="var(--ink)" />
          </g>
        </svg>
        <span className="gauge-val">{tilt}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 296. LAGRANGE POINTS ==================== */
export const Cell296LagrangePoints: React.FC = () => {
  const [pt, setPt] = useState(2);
  const coords: Array<[number, number]> = [[52, 22], [72, 22], [12, 22], [44, 6], [44, 38]];
  const onStep = useCallback(() => setPt(p => (p % 5) + 1), []);
  const loop = useAutonomousLoop({ id: 296, interval: [1600, 2500], onStep });
  const [lx, ly] = coords[pt - 1];

  return (
    <SpecimenCell id={296} label="Lagrange Points" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 44" width="80" height="40" aria-hidden="true">
          <circle cx="34" cy="22" r="5" fill="var(--accent-2)" />
          <circle cx="62" cy="22" r="3" fill="var(--ink)" />
          <circle cx={lx} cy={ly} r="4" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">L{pt}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 297. BINARY BARYCENTER ==================== */
export const Cell297BinaryBarycenter: React.FC = () => {
  const [mass, setMass] = useState(2.4);
  const [rot, setRot] = useState(0);
  const onStep = useCallback(() => {
    setMass(prev => Number((stepBoundedWalk(Math.round(prev * 10), 11, 45) / 10).toFixed(1)));
    setRot(r => r + 60);
  }, []);
  const loop = useAutonomousLoop({ id: 297, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={297} label="Binary Barycenter" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 72 44" width="68" height="40" aria-hidden="true">
          <g style={{ transform: `rotate(${rot}deg)`, transformOrigin: '36px 22px', transition: 'transform 0.45s ease' }}>
            <line x1="18" y1="22" x2="54" y2="22" stroke="var(--line)" strokeWidth="1.2" strokeDasharray="2 2" />
            <circle cx="18" cy="22" r="6" fill="var(--accent)" />
            <circle cx="54" cy="22" r="4" fill="var(--ink)" />
          </g>
          <text x="36" y="25" textAnchor="middle" fontSize="9" fill="var(--muted)">+</text>
        </svg>
        <span className="gauge-val">{mass.toFixed(1)} M☉</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 298. EINSTEIN ARC ==================== */
export const Cell298EinsteinArc: React.FC = () => {
  const [arc, setArc] = useState(65);
  const onStep = useCallback(() => setArc(prev => stepBoundedWalk(prev, 30, 95)), []);
  const loop = useAutonomousLoop({ id: 298, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={298} label="Einstein Arc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 60 44" width="56" height="40" aria-hidden="true">
          <circle cx="30" cy="22" r="6" fill="var(--ink)" />
          <circle cx="30" cy="22" r="15" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray={`${arc * 0.7} 100`} />
        </svg>
        <span className="roman-sub">{arc}% ring</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 299. COMET PERIHELION ==================== */
export const Cell299CometPerihelion: React.FC = () => {
  const [kms, setKms] = useState(48);
  const onStep = useCallback(() => setKms(prev => stepBoundedWalk(prev, 18, 86)), []);
  const loop = useAutonomousLoop({ id: 299, interval: [1800, 2850], onStep });
  const tail = Math.round(16 + (kms / 90) * 38);

  return (
    <SpecimenCell id={299} label="Comet Perihelion" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 36" width="80" height="32" aria-hidden="true">
          <polygon points={`22,18 ${22 + tail},8 ${22 + tail},28`} fill="var(--accent-soft)" />
          <circle cx="22" cy="18" r="5" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{kms} km/s</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 300. ISS HORIZON KM ==================== */
export const Cell300ISSHorizon: React.FC = () => {
  const [km, setKm] = useState(418);
  const onStep = useCallback(() => setKm(prev => stepBoundedWalk(prev, 404, 428)), []);
  const loop = useAutonomousLoop({ id: 300, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={300} label="ISS Horizon km" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 40" width="80" height="36" aria-hidden="true">
          <path d="M 8 36 Q 42 18 76 36" fill="none" stroke="var(--ink)" strokeWidth="2.4" />
          <rect x="37" y={10 + (km % 5)} width="10" height="4" rx="1" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{km} km</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 301. DEEP SPACE DISH ==================== */
export const Cell301DeepSpaceDish: React.FC = () => {
  const [elev, setElev] = useState(52);
  const onStep = useCallback(() => setElev(prev => stepBoundedWalk(prev, 15, 85)), []);
  const loop = useAutonomousLoop({ id: 301, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={301} label="Deep Space Dish" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 64 44" width="60" height="40" aria-hidden="true">
          <line x1="32" y1="28" x2="32" y2="40" stroke="var(--ink)" strokeWidth="2.5" />
          <path d="M 16 24 A 16 14 0 0 0 48 24" fill="none" stroke="var(--accent)" strokeWidth="2.6" transform={`rotate(${elev - 55} 32 28)`} />
        </svg>
        <span className="gauge-val">EL {elev}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 302. HOHMANN ORBIT ==================== */
export const Cell302HohmannOrbit: React.FC = () => {
  const [days, setDays] = useState(259);
  const onStep = useCallback(() => setDays(prev => stepBoundedWalk(prev, 140, 390)), []);
  const loop = useAutonomousLoop({ id: 302, interval: [1950, 3050], onStep });

  return (
    <SpecimenCell id={302} label="Hohmann Orbit" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 76 46" width="72" height="42" aria-hidden="true">
          <circle cx="38" cy="23" r="10" fill="none" stroke="var(--line)" strokeWidth="1.2" />
          <circle cx="38" cy="23" r="20" fill="none" stroke="var(--line)" strokeWidth="1.2" />
          <path d="M 28 23 A 15 15 0 0 1 58 23" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="38" cy="23" r="3.5" fill="var(--accent-2)" />
        </svg>
        <span className="gauge-val">{days} d</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 303. SOLAR KP INDEX ==================== */
export const Cell303SolarKp: React.FC = () => {
  const [kp, setKp] = useState(4);
  const onStep = useCallback(() => setKp(prev => stepBoundedWalk(prev, 1, 9)), [kp]);
  const loop = useAutonomousLoop({ id: 303, interval: [1650, 2650], onStep });

  return (
    <SpecimenCell id={303} label="Solar Kp Index" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', gap: 2, alignItems: 'flex-end', height: 28 }} aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} style={{ width: 5, height: `${10 + i * 2}px`, borderRadius: 1, background: i < kp ? (kp >= 6 ? 'var(--accent)' : 'var(--green)') : 'var(--track)' }} />
          ))}
        </div>
        <span className="gauge-val">Kp {kp}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 304. METEOR ZHR ==================== */
export const Cell304MeteorZHR: React.FC = () => {
  const [zhr, setZhr] = useState(80);
  const onStep = useCallback(() => setZhr(prev => stepBoundedWalk(prev, 15, 140)), []);
  const loop = useAutonomousLoop({ id: 304, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={304} label="Meteor ZHR" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 38" width="76" height="34" aria-hidden="true">
          <line x1="16" y1="28" x2="36" y2="8" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="32" x2="58" y2="10" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="52" y1="26" x2="68" y2="10" stroke="var(--accent-2)" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <span className="gauge-val">{zhr}/hr</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 305. REDSHIFT Z LINE ==================== */
export const Cell305RedshiftLine: React.FC = () => {
  const [z, setZ] = useState(0.45);
  const onStep = useCallback(() => setZ(prev => Number((stepBoundedWalk(Math.round(prev * 100), 8, 165) / 100).toFixed(2))), []);
  const loop = useAutonomousLoop({ id: 305, interval: [1850, 2900], onStep });
  const shift = Math.round(z * 16);

  return (
    <SpecimenCell id={305} label="Redshift z Line" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 84, height: 14, borderRadius: 4, background: 'linear-gradient(90deg, #3b82f6, #10b981, #eab308, #ef4444)', position: 'relative' }} aria-hidden="true">
          <span style={{ position: 'absolute', left: `${28 + shift}%`, top: 0, bottom: 0, width: 3, background: '#111', transition: 'left 0.35s ease' }} />
        </div>
        <span className="gauge-val">z = {z.toFixed(2)}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 306. CRATER DEPTH ==================== */
export const Cell306CraterDepth: React.FC = () => {
  const [depth, setDepth] = useState(3.2);
  const onStep = useCallback(() => setDepth(prev => Number((stepBoundedWalk(Math.round(prev * 10), 12, 65) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 306, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={306} label="Crater Depth" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 36" width="80" height="32" aria-hidden="true">
          <path d={`M 6 12 L 24 12 Q 42 ${16 + depth * 3} 60 12 L 78 12`} fill="none" stroke="var(--ink)" strokeWidth="2.2" />
        </svg>
        <span className="gauge-val">{depth.toFixed(1)} km</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 307. AURORA LATITUDE ==================== */
export const Cell307AuroraLatitude: React.FC = () => {
  const [lat, setLat] = useState(64);
  const onStep = useCallback(() => setLat(prev => stepBoundedWalk(prev, 52, 74)), []);
  const loop = useAutonomousLoop({ id: 307, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={307} label="Aurora Latitude" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 56 46" width="52" height="42" aria-hidden="true">
          <circle cx="28" cy="23" r="18" fill="var(--dark-card)" stroke="var(--line)" strokeWidth="1.4" />
          <ellipse cx="28" cy="14" rx={Math.round((78 - lat) * 0.6)} ry="4" fill="none" stroke="var(--green)" strokeWidth="2.2" />
        </svg>
        <span className="gauge-val">{lat}° N</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 308. DYSON CAPTURE % ==================== */
export const Cell308DysonCapture: React.FC = () => {
  const [pct, setPct] = useState(45);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 15, 95)), []);
  const loop = useAutonomousLoop({ id: 308, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={308} label="Dyson Capture %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 60 44" width="56" height="40" aria-hidden="true">
          <circle cx="30" cy="22" r="7" fill="var(--accent-2)" />
          <circle cx="30" cy="22" r="16" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray={`${pct} 100`} />
        </svg>
        <span className="gauge-val">{pct}%</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 309. STAR CLASS K ==================== */
const STAR_CLASSES = [
  { cls: 'O', k: 34000, col: '#60a5fa' },
  { cls: 'A', k: 9200, col: '#93c5fd' },
  { cls: 'G', k: 5778, col: '#fde047' },
  { cls: 'K', k: 4200, col: '#fb923c' },
  { cls: 'M', k: 3100, col: '#ef4444' }
];
export const Cell309StarClass: React.FC = () => {
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(p => (p + 1) % STAR_CLASSES.length), []);
  const loop = useAutonomousLoop({ id: 309, interval: [1850, 2900], onStep });
  const item = STAR_CLASSES[idx];

  return (
    <SpecimenCell id={309} label="Star Class K" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span style={{ width: 24, height: 24, borderRadius: '50%', background: item.col, boxShadow: `0 0 12px ${item.col}` }} aria-hidden="true" />
        <span className="gauge-val">{item.cls} · {item.k}K</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 310. AU SIGNAL GAIN ==================== */
export const Cell310AUSignalGain: React.FC = () => {
  const [au, setAu] = useState(162);
  const onStep = useCallback(() => setAu(p => p + randInt(1, 3)), []);
  const loop = useAutonomousLoop({ id: 310, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={310} label="AU Signal Gain" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.35rem' }}>{au} AU</span>
        <span className="roman-sub">DSN lock</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 311. LUNAR LIBRATION ==================== */
export const Cell311LunarLibration: React.FC = () => {
  const [deg, setDeg] = useState(5.4);
  const onStep = useCallback(() => setDeg(prev => Number((stepBoundedWalk(Math.round(prev * 10), -79, 79) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 311, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={311} label="Lunar Libration" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 34, height: 34, borderRadius: '50%', border: '2px solid var(--ink)', background: 'var(--track)', display: 'grid', placeItems: 'center', transform: `rotate(${deg * 2}deg)`, transition: 'transform 0.35s ease' }} aria-hidden="true">
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', transform: `translateX(${deg}px)` }} />
        </div>
        <span className="gauge-val">{deg >= 0 ? `+${deg}` : deg}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 312. DELTA-V NOZZLE ==================== */
export const Cell312DeltaVNozzle: React.FC = () => {
  const [dv, setDv] = useState(1420);
  const onStep = useCallback(() => setDv(p => (p <= 400 ? 2200 : p - 180)), []);
  const loop = useAutonomousLoop({ id: 312, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={312} label="Delta-V Nozzle" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 60 36" width="56" height="32" aria-hidden="true">
          <polygon points="22,4 38,4 44,18 16,18" fill="var(--ink)" />
          <polygon points="20,18 40,18 30,34" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{dv} m/s</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 313. STAR MAGNITUDE ==================== */
export const Cell313StarMagnitude: React.FC = () => {
  const [mag, setMag] = useState(1.2);
  const onStep = useCallback(() => setMag(prev => Number((stepBoundedWalk(Math.round(prev * 10), -14, 58) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 313, interval: [1800, 2850], onStep });
  const r = Math.max(2, Math.round(12 - mag * 1.4));

  return (
    <SpecimenCell id={313} label="Star Magnitude" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 48 36" width="44" height="34" aria-hidden="true">
          <circle cx="24" cy="18" r={r} fill="var(--accent-2)" />
        </svg>
        <span className="gauge-val">mag {mag.toFixed(1)}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 314. SUNSPOT PAIRS ==================== */
export const Cell314SunspotPairs: React.FC = () => {
  const [spots, setSpots] = useState(6);
  const onStep = useCallback(() => setSpots(p => stepBoundedWalk(p, 2, 12)), []);
  const loop = useAutonomousLoop({ id: 314, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={314} label="Sunspot Pairs" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 56 44" width="52" height="40" aria-hidden="true">
          <circle cx="28" cy="22" r="17" fill="var(--accent-2)" />
          {Array.from({ length: Math.min(6, spots) }, (_, i) => (
            <circle key={i} cx={19 + (i % 3) * 8} cy={17 + Math.floor(i / 3) * 9} r="2" fill="#181818" />
          ))}
        </svg>
        <span className="roman-sub">{spots} spots</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 315. ORBITAL TRAIN ==================== */
export const Cell315OrbitalTrain: React.FC = () => {
  const [sats, setSats] = useState(7);
  const onStep = useCallback(() => setSats(p => (p >= 9 ? 3 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 315, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={315} label="Orbital Train" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 36" width="80" height="32" aria-hidden="true">
          {Array.from({ length: sats }, (_, i) => (
            <circle key={i} cx={10 + i * 8} cy={28 - i * 2.5} r="2.2" fill={i === sats - 1 ? 'var(--accent)' : 'var(--ink)'} />
          ))}
        </svg>
        <span className="roman-sub">{sats} sats</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 316. EVENT HORIZON ==================== */
export const Cell316EventHorizon: React.FC = () => {
  const [rs, setRs] = useState(28);
  const onStep = useCallback(() => setRs(prev => stepBoundedWalk(prev, 12, 64)), []);
  const loop = useAutonomousLoop({ id: 316, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={316} label="Event Horizon" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#050505', border: '2.5px solid var(--accent-2)', boxShadow: '0 0 12px var(--accent)' }} aria-hidden="true" />
        <span className="gauge-val">{rs} km Rs</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 317. PARSEC PARALLAX ==================== */
export const Cell317ParsecParallax: React.FC = () => {
  const [pc, setPc] = useState(4.3);
  const onStep = useCallback(() => setPc(prev => Number((stepBoundedWalk(Math.round(prev * 10), 13, 98) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 317, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={317} label="Parsec Parallax" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 38" width="76" height="34" aria-hidden="true">
          <polygon points="16,32 64,32 40,8" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <circle cx="40" cy="8" r="3" fill="var(--accent-2)" />
        </svg>
        <span className="gauge-val">{pc.toFixed(1)} pc</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 318. ENTRY ABLATION ==================== */
export const Cell318EntryAblation: React.FC = () => {
  const [temp, setTemp] = useState(1650);
  const onStep = useCallback(() => setTemp(prev => stepBoundedWalk(Math.round(prev / 10), 95, 225) * 10), []);
  const loop = useAutonomousLoop({ id: 318, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={318} label="Entry Ablation" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 64 38" width="60" height="34" aria-hidden="true">
          <path d="M 14 28 Q 32 36 50 28" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
          <polygon points="32,8 46,26 18,26" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{temp}°C</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 319. REACTION WHEEL ==================== */
export const Cell319ReactionWheel: React.FC = () => {
  const [rpm, setRpm] = useState(3400);
  const [spin, setSpin] = useState(0);
  const onStep = useCallback(() => {
    setRpm(prev => stepBoundedWalk(Math.round(prev / 100), 12, 58) * 100);
    setSpin(s => s + 110);
  }, []);
  const loop = useAutonomousLoop({ id: 319, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={319} label="Reaction Wheel" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 34, height: 34, borderRadius: '50%', border: '3px solid var(--ink)', borderTopColor: 'var(--accent)', transform: `rotate(${spin}deg)`, transition: 'transform 0.45s ease' }} aria-hidden="true" />
        <span className="gauge-val">{rpm} RPM</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 320. CMB DIPOLE MK ==================== */
export const Cell320CMBDipole: React.FC = () => {
  const [mk, setMk] = useState(2.73);
  const onStep = useCallback(() => setMk(prev => Number((stepBoundedWalk(Math.round(prev * 100), 271, 275) / 100).toFixed(2))), []);
  const loop = useAutonomousLoop({ id: 320, interval: [2000, 3100], onStep });

  return (
    <SpecimenCell id={320} label="CMB Dipole mK" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 58, height: 32, borderRadius: '50%', background: 'linear-gradient(110deg, #3b82f6, #10b981, #ef4444)', border: '1px solid var(--line)' }} aria-hidden="true" />
        <span className="gauge-val">{mk.toFixed(2)} K</span>
      </div>
    </SpecimenCell>
  );
};
