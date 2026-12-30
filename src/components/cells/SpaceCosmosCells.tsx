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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 88 38" width="84" height="34" aria-hidden="true">
          <line x1="6" y1="10" x2="82" y2="10" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <polygon points={`6,10 26,10 34,${depth} 54,${depth} 62,10 82,10 82,36 6,36`} fill="var(--accent)" fillOpacity="0.1" />
          <polyline points={`6,10 26,10 34,${depth} 54,${depth} 62,10 82,10`} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="44" cy={depth} r="2.6" fill="var(--ink)" />
        </svg>
        <span className="spec-readout">-{dip.toFixed(1)}% flux</span>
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
      <div className="spec-row" style={{ gap: 10 }}>
        <svg viewBox="0 0 28 54" width="26" height="50" className="spec-svg" aria-hidden="true">
          <polygon points="14,3 20,16 8,16" fill="var(--accent)" />
          <rect x="9" y="18" width="10" height="12" rx="1.5" fill={stage <= 2 ? 'var(--ink)' : 'var(--track)'} />
          <rect x="8" y={stage > 1 ? 34 : 32} width="12" height="14" rx="2" fill={stage === 1 ? 'var(--ink)' : 'var(--track)'} />
          <polygon points={`11,${stage > 1 ? 49 : 47} 17,${stage > 1 ? 49 : 47} 14,53`} fill="var(--accent-2)" opacity={stage === 1 ? 0.9 : 0.35} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">Stage {stage}/3</span>
          <span className="spec-sub">{stage === 1 ? 'booster' : stage === 2 ? 'core burn' : 'payload'}</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 80 42" width="76" height="38" aria-hidden="true">
          <line x1="8" y1="21" x2="72" y2="21" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <g transform={`rotate(${tilt} 40 21)`}>
            <ellipse cx="40" cy="21" rx="31" ry="8" fill="none" stroke="var(--accent-2)" strokeWidth="2.4" />
            <ellipse cx="40" cy="21" rx="24" ry="5.5" fill="none" stroke="var(--accent)" strokeWidth="1" strokeOpacity="0.65" />
            <circle cx="40" cy="21" r="9.5" fill="var(--ink)" />
          </g>
        </svg>
        <span className="spec-readout">{tilt}°</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 84 44" width="80" height="40" aria-hidden="true">
          <circle cx="34" cy="22" r="28" fill="none" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 3" />
          <line x1="12" y1="22" x2="72" y2="22" stroke="var(--line)" strokeWidth="0.9" />
          <circle cx="34" cy="22" r="5" fill="var(--accent-2)" />
          <circle cx="62" cy="22" r="3.2" fill="var(--ink)" />
          <circle cx={lx} cy={ly} r="6.2" fill="var(--accent)" fillOpacity="0.22" />
          <circle cx={lx} cy={ly} r="3.8" fill="var(--accent)" />
        </svg>
        <span className="spec-readout">L{pt}</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 60 44" width="56" height="40" aria-hidden="true">
          <circle cx="30" cy="22" r="15" fill="none" stroke="var(--track)" strokeWidth="2.5" />
          <circle cx="30" cy="22" r="15" fill="none" stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" strokeDasharray={`${arc * 0.72} 100`} />
          <circle cx="30" cy="22" r="7" fill="var(--ink)" />
          <circle cx="30" cy="22" r="2.2" fill="var(--accent-2)" />
        </svg>
        <span className="spec-readout">{arc}% ring</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 84 36" width="80" height="32" aria-hidden="true">
          <line x1="6" y1="30" x2="78" y2="30" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 3" />
          <polygon points={`22,18 ${22 + tail},7 ${22 + tail},29`} fill="var(--accent-soft)" />
          <line x1="22" y1="18" x2={22 + tail} y2="18" stroke="var(--accent)" strokeWidth="1.2" strokeOpacity="0.6" />
          <circle cx="22" cy="18" r="7.5" fill="var(--accent)" fillOpacity="0.2" />
          <circle cx="22" cy="18" r="4.8" fill="var(--accent)" />
        </svg>
        <span className="spec-readout">{kms} km/s</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 84 40" width="80" height="36" aria-hidden="true">
          <path d="M 8 36 Q 42 18 76 36" fill="var(--track)" fillOpacity="0.4" stroke="var(--ink)" strokeWidth="2.2" />
          <path d="M 14 24 Q 42 7 70 24" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 3" />
          <rect x="37" y={10 + (km % 5)} width="10" height="4" rx="1" fill="var(--accent)" />
          <line x1="34" y1={12 + (km % 5)} x2="50" y2={12 + (km % 5)} stroke="var(--ink)" strokeWidth="1.2" />
        </svg>
        <span className="spec-readout">{km} km</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 64 44" width="60" height="40" aria-hidden="true">
          <line x1="12" y1="40" x2="52" y2="40" stroke="var(--line)" strokeWidth="1.4" />
          <line x1="32" y1="28" x2="32" y2="40" stroke="var(--ink)" strokeWidth="2.5" />
          <g transform={`rotate(${elev - 55} 32 28)`}>
            <path d="M 16 22 A 16 12 0 0 0 48 22" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2.4" />
            <line x1="32" y1="26" x2="32" y2="12" stroke="var(--ink)" strokeWidth="1.4" />
            <circle cx="32" cy="12" r="2" fill="var(--accent)" />
          </g>
        </svg>
        <span className="spec-readout">EL {elev}°</span>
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
      <div className="spec-stack">
        <svg viewBox="0 0 86 34" width="82" height="32" className="spec-svg" aria-hidden="true">
          <line x1="4" y1="30" x2="82" y2="30" stroke="var(--line)" strokeWidth="1" />
          <line x1="4" y1="14" x2="82" y2="14" stroke="var(--accent)" strokeOpacity="0.45" strokeWidth="0.9" strokeDasharray="2 2" />
          {Array.from({ length: 9 }, (_, i) => {
            const h = 8 + i * 2.2;
            const lit = i < kp;
            return (
              <rect
                key={i}
                x={6 + i * 8.5}
                y={29 - h}
                width="6"
                height={h}
                rx="1.2"
                fill={lit ? (i >= 5 ? 'var(--accent)' : 'var(--green)') : 'var(--track)'}
              />
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-md">Kp {kp}</span>
          <span className="spec-sub">{kp >= 6 ? 'storm' : kp >= 4 ? 'active' : 'quiet'}</span>
        </div>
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
  const shiftX = Math.round(18 + z * 34);

  return (
    <SpecimenCell id={305} label="Redshift z Line" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="6" width="88" height="18" rx="3" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1" />
          {[22, 34, 48, 62, 76].map(rx => (
            <line key={rx} x1={rx} y1="8" x2={rx} y2="12" stroke="var(--muted)" strokeWidth="1" opacity="0.55" />
          ))}
          <line x1={shiftX} y1="7" x2={shiftX} y2="23" stroke="var(--accent)" strokeWidth="2.2" style={{ transition: 'all 0.35s ease' }} />
          <line x1={shiftX + 10} y1="7" x2={shiftX + 10} y2="23" stroke="var(--accent-2)" strokeWidth="1.6" style={{ transition: 'all 0.35s ease' }} />
          <line x1={shiftX + 18} y1="7" x2={shiftX + 18} y2="23" stroke="var(--green)" strokeWidth="1.2" style={{ transition: 'all 0.35s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">z = {z.toFixed(2)}</span>
          <span className="spec-sub">Hα shift</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 84 38" width="80" height="34" aria-hidden="true">
          <line x1="6" y1="12" x2="78" y2="12" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <path d={`M 6 12 L 24 12 Q 42 ${16 + depth * 3} 60 12 L 78 12 L 78 35 L 6 35 Z`} fill="var(--track)" fillOpacity="0.45" />
          <path d={`M 6 12 L 24 12 Q 42 ${16 + depth * 3} 60 12 L 78 12`} fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="42" y1="12" x2="42" y2={14 + depth * 1.5} stroke="var(--accent)" strokeWidth="1.4" />
        </svg>
        <span className="spec-readout">{depth.toFixed(1)} km</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 56 46" width="52" height="42" aria-hidden="true">
          <circle cx="28" cy="23" r="18" fill="var(--dark-card)" stroke="var(--line)" strokeWidth="1.4" />
          <line x1="10" y1="23" x2="46" y2="23" stroke="var(--line)" strokeWidth="0.7" strokeOpacity="0.45" />
          <ellipse cx="28" cy="14" rx={Math.round((78 - lat) * 0.6)} ry="4" fill="none" stroke="var(--green)" strokeWidth="2.4" />
        </svg>
        <span className="spec-readout">{lat}° N</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 60 44" width="56" height="40" aria-hidden="true">
          <circle cx="30" cy="22" r="16" fill="none" stroke="var(--track)" strokeWidth="2.5" />
          <circle cx="30" cy="22" r="16" fill="none" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" strokeDasharray={`${pct} 100`} />
          <circle cx="30" cy="22" r="10" fill="var(--accent-2)" fillOpacity="0.22" />
          <circle cx="30" cy="22" r="6.5" fill="var(--accent-2)" />
        </svg>
        <span className="spec-readout">{pct}%</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 309. STAR CLASS K ==================== */
const STAR_CLASSES = [
  { cls: 'O', k: 34000, col: 'var(--green)', r: 11 },
  { cls: 'A', k: 9200, col: 'var(--dark-card-ink)', r: 9.5 },
  { cls: 'G', k: 5778, col: 'var(--accent-2)', r: 8.5 },
  { cls: 'K', k: 4200, col: 'var(--accent)', r: 7.5 },
  { cls: 'M', k: 3100, col: 'var(--accent)', r: 6.5 }
];
export const Cell309StarClass: React.FC = () => {
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(p => (p + 1) % STAR_CLASSES.length), []);
  const loop = useAutonomousLoop({ id: 309, interval: [1850, 2900], onStep });
  const item = STAR_CLASSES[idx];

  return (
    <SpecimenCell id={309} label="Star Class K" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="17" fill="var(--dark-card)" stroke="var(--line)" strokeWidth="1" />
          <circle cx="21" cy="21" r={item.r + 3.5} fill={item.col} opacity="0.25" style={{ transition: 'all 0.3s ease' }} />
          <circle cx="21" cy="21" r={item.r} fill={item.col} style={{ transition: 'all 0.3s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{item.cls}-type</span>
          <span className="spec-sub">{item.k} K</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 88 26" width="84" height="24" aria-hidden="true">
          <circle cx="12" cy="13" r="4" fill="var(--ink)" />
          <path d="M 19 8 A 7 7 0 0 1 19 18" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M 24 5 A 11 11 0 0 1 24 21" fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.6" />
          <line x1="28" y1="13" x2="76" y2="13" stroke="var(--line)" strokeWidth="1.2" strokeDasharray="3 2" />
          <circle cx="76" cy="13" r="3" fill="var(--accent)" />
        </svg>
        <span className="spec-readout">{au} AU · DSN</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 311. LUNAR LIBRATION ==================== */
export const Cell311LunarLibration: React.FC = () => {
  const [deg, setDeg] = useState(5.4);
  const onStep = useCallback(() => setDeg(prev => Number((stepBoundedWalk(Math.round(prev * 10), -79, 79) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 311, interval: [1850, 2900], onStep });
  const offset = (deg / 8) * 6;

  return (
    <SpecimenCell id={311} label="Lunar Libration" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          <ellipse cx={21 + offset} cy="21" rx="9" ry="15" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" style={{ transition: 'cx 0.35s ease' }} />
          <line x1="21" y1="5" x2="21" y2="37" stroke="var(--line)" strokeWidth="0.8" />
          <circle cx={21 + offset} cy="21" r="3.2" fill="var(--accent)" style={{ transition: 'cx 0.35s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg >= 0 ? `+${deg}` : deg}°</span>
          <span className="spec-sub">sub-Earth</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 60 38" width="56" height="34" aria-hidden="true">
          <polygon points="22,4 38,4 44,18 16,18" fill="var(--ink)" />
          <polygon points="18,18 42,18 30,36" fill="var(--accent)" fillOpacity="0.28" />
          <polygon points="22,18 38,18 30,32" fill="var(--accent)" />
        </svg>
        <span className="spec-readout">{dv} m/s</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 48 36" width="44" height="34" aria-hidden="true">
          <line x1="6" y1="18" x2="42" y2="18" stroke="var(--line)" strokeWidth="0.9" strokeOpacity="0.6" />
          <line x1="24" y1="3" x2="24" y2="33" stroke="var(--line)" strokeWidth="0.9" strokeOpacity="0.6" />
          <circle cx="24" cy="18" r={r + 3.5} fill="var(--accent-2)" fillOpacity="0.24" />
          <circle cx="24" cy="18" r={r} fill="var(--accent-2)" />
        </svg>
        <span className="spec-readout">mag {mag.toFixed(1)}</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 56 44" width="52" height="40" aria-hidden="true">
          <circle cx="28" cy="22" r="20" fill="var(--accent-2)" fillOpacity="0.2" />
          <circle cx="28" cy="22" r="16.5" fill="var(--accent-2)" />
          {Array.from({ length: Math.min(6, spots) }, (_, i) => (
            <circle key={i} cx={19 + (i % 3) * 8} cy={17 + Math.floor(i / 3) * 9} r="2" fill="var(--dark-card)" />
          ))}
        </svg>
        <span className="spec-readout">{spots} spots</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 84 36" width="80" height="32" aria-hidden="true">
          <line x1="8" y1="28.5" x2="76" y2="8.5" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          {Array.from({ length: sats }, (_, i) => (
            <circle key={i} cx={10 + i * 8} cy={28 - i * 2.5} r="2.3" fill={i === sats - 1 ? 'var(--accent)' : 'var(--ink)'} />
          ))}
        </svg>
        <span className="spec-readout">{sats} sats</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 316. EVENT HORIZON ==================== */
export const Cell316EventHorizon: React.FC = () => {
  const [rs, setRs] = useState(28);
  const onStep = useCallback(() => setRs(prev => stepBoundedWalk(prev, 12, 64)), []);
  const loop = useAutonomousLoop({ id: 316, interval: [1850, 2900], onStep });
  const r = 5 + (rs / 64) * 5;

  return (
    <SpecimenCell id={316} label="Event Horizon" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <ellipse cx="21" cy="21" rx="18" ry="6.5" fill="none" stroke="var(--accent-2)" strokeWidth="1.8" transform="rotate(-18 21 21)" />
          <circle cx="21" cy="21" r={r + 3} fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="3 2" opacity="0.7" />
          <circle cx="21" cy="21" r={r} fill="var(--dark-card)" stroke="var(--accent-2)" strokeWidth="1.4" style={{ transition: 'r 0.3s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{rs} km</span>
          <span className="spec-sub">Rs horizon</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 80 38" width="76" height="34" aria-hidden="true">
          <ellipse cx="40" cy="31" rx="24" ry="4" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <polygon points="16,31 64,31 40,8" fill="var(--accent)" fillOpacity="0.1" stroke="var(--accent)" strokeWidth="1.5" />
          <circle cx="16" cy="31" r="2.2" fill="var(--ink)" />
          <circle cx="64" cy="31" r="2.2" fill="var(--ink)" />
          <circle cx="40" cy="8" r="3.2" fill="var(--accent-2)" />
        </svg>
        <span className="spec-readout">{pc.toFixed(1)} pc</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 64 38" width="60" height="34" aria-hidden="true">
          <path d="M 10 29 Q 32 38 54 29" fill="none" stroke="var(--accent-2)" strokeWidth="5.5" strokeOpacity="0.32" strokeLinecap="round" />
          <path d="M 14 28 Q 32 36 50 28" fill="none" stroke="var(--accent)" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="32,8 46,26 18,26" fill="var(--ink)" />
        </svg>
        <span className="spec-readout">{temp}°C</span>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="15" fill="var(--track)" stroke="var(--ink)" strokeWidth="2.4" />
          <g transform={`rotate(${spin} 21 21)`} style={{ transition: 'transform 0.45s ease' }}>
            <line x1="21" y1="7" x2="21" y2="35" stroke="var(--ink)" strokeWidth="1.6" />
            <line x1="7" y1="21" x2="35" y2="21" stroke="var(--ink)" strokeWidth="1.6" />
            <circle cx="21" cy="9" r="2.6" fill="var(--accent)" />
          </g>
          <circle cx="21" cy="21" r="3.5" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{rpm}</span>
          <span className="spec-sub">flywheel RPM</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 320. CMB DIPOLE MK ==================== */
export const Cell320CMBDipole: React.FC = () => {
  const [mk, setMk] = useState(2.73);
  const onStep = useCallback(() => setMk(prev => Number((stepBoundedWalk(Math.round(prev * 100), 271, 275) / 100).toFixed(2))), []);
  const loop = useAutonomousLoop({ id: 320, interval: [2000, 3100], onStep });
  const shift = (mk - 2.73) * 180;

  return (
    <SpecimenCell id={320} label="CMB Dipole mK" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <ellipse cx="52" cy="15" rx="40" ry="12" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.1" />
          <path d="M 12 15 Q 52 10 92 15" fill="none" stroke="var(--line)" strokeWidth="0.7" strokeDasharray="2 2" />
          <circle cx={34 + shift} cy="15" r="7" fill="var(--green)" opacity="0.45" />
          <circle cx={70 + shift} cy="15" r="7" fill="var(--accent)" opacity="0.45" />
          <ellipse cx="52" cy="15" rx="16" ry="12" fill="none" stroke="var(--line)" strokeWidth="0.7" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{mk.toFixed(2)} K</span>
          <span className="spec-sub">±3.36 mK</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
