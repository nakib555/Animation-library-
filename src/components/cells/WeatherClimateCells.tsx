import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 531. Isobar hPa */
export const Cell531IsobarHPa: React.FC = () => {
  const [hpa, setHpa] = useState(1013);
  const onStep = useCallback(() => setHpa(prev => stepBoundedWalk(prev, 972, 1038)), []);
  const loop = useAutonomousLoop({ id: 531, interval: [1600, 2500], onStep });
  const rScale = ((hpa - 970) / 70) * 10;

  return (
    <SpecimenCell id={531} label="Isobar hPa" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          {[6, 11, 16].map((r, i) => (
            <ellipse key={i} cx="22" cy="22" rx={r + rScale * 0.2} ry={r} fill="none" stroke={i === 0 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.3" opacity={0.45 + i * 0.25} />
          ))}
        </svg>
        <span className="gauge-val">{hpa}</span>
      </div>
    </SpecimenCell>
  );
};

/* 532. Beaufort Bft */
export const Cell532BeaufortBft: React.FC = () => {
  const [bft, setBft] = useState(5);
  const onStep = useCallback(() => setBft(p => stepBoundedWalk(p, 1, 12)), []);
  const loop = useAutonomousLoop({ id: 532, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={532} label="Beaufort Bft" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 36" width="104" height="34" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="32" x2="102" y2="32" stroke="var(--line)" strokeWidth="1" />
          {Array.from({ length: 12 }, (_, i) => {
            const h = 7 + i * 1.9;
            const active = i < bft;
            return (
              <rect
                key={i}
                x={8 + i * 8}
                y={32 - h}
                width="5.5"
                height={h}
                rx="1.5"
                fill={active ? (bft >= 9 ? 'var(--accent)' : bft >= 6 ? 'var(--accent-2)' : 'var(--ink)') : 'var(--track)'}
              />
            );
          })}
        </svg>
        <span className="spec-sub">Force {bft} Bft · {bft * 5}kt</span>
      </div>
    </SpecimenCell>
  );
};

/* 533. Cloud Ceiling ft */
export const Cell533CloudCeiling: React.FC = () => {
  const [ft, setFt] = useState(3200);
  const onStep = useCallback(() => setFt(prev => stepBoundedWalk(Math.round(prev / 100), 6, 65) * 100), []);
  const loop = useAutonomousLoop({ id: 533, interval: [1650, 2550], onStep });
  const yCloud = 34 - Math.round((ft / 6500) * 24);

  return (
    <SpecimenCell id={533} label="Cloud Ceiling ft" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="46" height="42" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="38" x2="42" y2="38" stroke="var(--muted)" strokeWidth="1.5" />
          <line x1="24" y1="38" x2="24" y2={yCloud + 4} stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="2 2" />
          <circle cx="18" cy={yCloud - 2} r="5" fill="var(--ink)" />
          <circle cx="26" cy={yCloud - 3} r="6" fill="var(--ink)" />
          <rect x="12" y={yCloud - 2} width="24" height="7" rx="3.5" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{ft}</span>
          <span className="spec-sub">ft base</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 534. Hailstone mm */
export const Cell534Hailstone: React.FC = () => {
  const [mm, setMm] = useState(18);
  const onStep = useCallback(() => setMm(prev => stepBoundedWalk(prev, 6, 48)), []);
  const loop = useAutonomousLoop({ id: 534, interval: [1500, 2350], onStep });
  const r = Math.max(4, Math.round((mm / 48) * 16));

  return (
    <SpecimenCell id={534} label="Hailstone mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 44" width="42" height="42" className="spec-svg" aria-hidden="true">
          <circle cx="22" cy="22" r={r} fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="22" cy="22" r={Math.max(2, r * 0.62)} fill="none" stroke="var(--accent)" strokeWidth="1.1" />
          <circle cx="22" cy="22" r={Math.max(1.2, r * 0.28)} fill="var(--accent-2)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{mm}mm</span>
          <span className="spec-sub">ice onion</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 535. UV Index 1–11 */
export const Cell535UVIndex: React.FC = () => {
  const [uv, setUv] = useState(7);
  const onStep = useCallback(() => setUv(p => stepBoundedWalk(p, 1, 11)), []);
  const loop = useAutonomousLoop({ id: 535, interval: [1450, 2300], onStep });
  const ratio = uv / 11;
  const ang = (-90 + ratio * 180) * (Math.PI / 180);
  const tone = uv >= 8 ? 'var(--accent)' : uv >= 5 ? 'var(--accent-2)' : 'var(--green)';

  return (
    <SpecimenCell id={535} label="UV Index 1–11" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-tight">
        <svg viewBox="0 0 96 48" width="92" height="45" className="spec-svg" aria-hidden="true">
          <path d="M 16 42 A 32 32 0 0 1 80 42" fill="none" stroke="var(--track)" strokeWidth="5" strokeLinecap="round" />
          <path d="M 16 42 A 32 32 0 0 1 80 42" fill="none" stroke={tone} strokeWidth="5" strokeLinecap="round" strokeDasharray="100.5" strokeDashoffset={(100.5 * (1 - ratio)).toFixed(1)} />
          <circle cx="48" cy="30" r="6" fill="var(--accent-2)" opacity="0.25" />
          <line x1="48" y1="42" x2={(48 + 24 * Math.sin(ang)).toFixed(1)} y2={(42 - 24 * Math.cos(ang)).toFixed(1)} stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="48" cy="42" r="3.2" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-md" style={{ color: tone }}>UV {uv}</span>
          <span className="spec-sub">{uv >= 8 ? 'very high' : uv >= 5 ? 'moderate' : 'low'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 536. Jet Stream kt */
export const Cell536JetStream: React.FC = () => {
  const [kt, setKt] = useState(145);
  const onStep = useCallback(() => setKt(prev => stepBoundedWalk(prev, 80, 210)), []);
  const loop = useAutonomousLoop({ id: 536, interval: [1550, 2400], onStep });
  const amp = Math.round(((kt - 80) / 130) * 10);

  return (
    <SpecimenCell id={536} label="Jet Stream kt" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 36" width="102" height="34" className="spec-svg" aria-hidden="true">
          <path d={`M 4 12 Q 28 ${2 - amp * 0.3} 52 12 T 100 12`} fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <path d={`M 4 18 Q 28 ${5 - amp * 0.35} 52 18 T 100 18`} fill="none" stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" />
          <path d={`M 4 24 Q 28 ${11 - amp * 0.3} 52 24 T 100 24`} fill="none" stroke="var(--muted)" strokeWidth="1" opacity="0.55" />
          <circle cx="52" cy="18" r="2.6" fill="var(--accent-2)" />
        </svg>
        <span className="spec-sub">{kt} kt Rossby</span>
      </div>
    </SpecimenCell>
  );
};

/* 537. Frost Line cm */
export const Cell537FrostLine: React.FC = () => {
  const [cm, setCm] = useState(34);
  const onStep = useCallback(() => setCm(prev => stepBoundedWalk(prev, 10, 90)), []);
  const loop = useAutonomousLoop({ id: 537, interval: [1700, 2650], onStep });
  const depthY = 6 + Math.round((cm / 100) * 34);

  return (
    <SpecimenCell id={537} label="Frost Line cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 36 46" width="34" height="44" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="24" height="38" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="7" y="5" width="22" height={depthY - 5} rx="2" fill="var(--accent-soft)" />
          <line x1="4" y1={depthY} x2="32" y2={depthY} stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">-{cm}cm</span>
          <span className="spec-sub">0°C isotherm</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 538. Monsoon Surge */
export const Cell538MonsoonSurge: React.FC = () => {
  const [wet, setWet] = useState(true);
  const [mm, setMm] = useState(118);
  const onStep = useCallback(() => {
    setWet(w => !w);
    setMm(prev => stepBoundedWalk(prev, 25, 240));
  }, []);
  const loop = useAutonomousLoop({ id: 538, interval: [1550, 2400], onStep });
  const rot = wet ? 45 : 225;

  return (
    <SpecimenCell id={538} label="Monsoon Surge" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="23" cy="23" r="18" fill="none" stroke="var(--track)" strokeWidth="1.5" />
          <circle cx="23" cy="23" r="12" fill="none" stroke={wet ? 'var(--green)' : 'var(--accent-2)'} strokeWidth="1" strokeDasharray="2 2" />
          <g transform={`rotate(${rot} 23 23)`}>
            <line x1="23" y1="34" x2="23" y2="11" stroke={wet ? 'var(--green)' : 'var(--accent-2)'} strokeWidth="2.2" strokeLinecap="round" />
            <polygon points="23,7 18,15 28,15" fill={wet ? 'var(--green)' : 'var(--accent-2)'} />
          </g>
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md" style={{ color: wet ? 'var(--green)' : 'var(--accent-2)' }}>
            {wet ? 'SW ↗' : 'NE ↙'}
          </span>
          <span className="spec-sub">{mm} mm/d</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 539. Lightning kA */
export const Cell539LightningKA: React.FC = () => {
  const [ka, setKa] = useState(32);
  const onStep = useCallback(() => setKa(prev => stepBoundedWalk(prev, 14, 120)), []);
  const loop = useAutonomousLoop({ id: 539, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={539} label="Lightning kA" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 38 46" width="36" height="44" className="spec-svg" aria-hidden="true">
          <rect x="6" y="3" width="26" height="7" rx="3.5" fill="var(--ink)" opacity="0.85" />
          <polygon points="20,9 10,24 18,24 14,42 29,21 20,21" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1" strokeLinejoin="round" />
          <ellipse cx="14" cy="43" rx="6" ry="1.8" fill="var(--accent-soft)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{ka}kA</span>
          <span className="spec-sub">cloud-gnd</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 540. Hygrometer RH% */
export const Cell540HygrometerRH: React.FC = () => {
  const [rh, setRh] = useState(58);
  const onStep = useCallback(() => setRh(prev => stepBoundedWalk(prev, 22, 96)), []);
  const loop = useAutonomousLoop({ id: 540, interval: [1600, 2500], onStep });
  const ang = -110 + (rh / 100) * 220;

  return (
    <SpecimenCell id={540} label="Hygrometer RH%" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="23" cy="23" r="18" fill="none" stroke="var(--track)" strokeWidth="3" />
          <circle cx="23" cy="23" r="18" fill="none" stroke="var(--green)" strokeWidth="3" strokeDasharray="34 80" strokeDashoffset="-18" opacity="0.55" />
          <g transform={`rotate(${ang} 23 23)`}>
            <line x1="23" y1="23" x2="23" y2="8" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
          </g>
          <circle cx="23" cy="23" r="2.8" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{rh}%</span>
          <span className="spec-sub">rel humid</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 541. Albedo Reflect % */
export const Cell541AlbedoReflect: React.FC = () => {
  const [alb, setAlb] = useState(64);
  const onStep = useCallback(() => setAlb(prev => stepBoundedWalk(prev, 12, 92)), []);
  const loop = useAutonomousLoop({ id: 541, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={541} label="Albedo Reflect %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 42" width="48" height="40" className="spec-svg" aria-hidden="true">
          <rect x="4" y="31" width="42" height="7" rx="2.5" fill={alb > 55 ? 'var(--track)' : 'var(--ink)'} stroke="var(--line)" strokeWidth="0.9" />
          <line x1="10" y1="6" x2="25" y2="31" stroke="var(--accent-2)" strokeWidth="1.9" strokeLinecap="round" />
          <line x1="25" y1="31" x2="40" y2="6" stroke="var(--accent)" strokeWidth={1 + alb / 45} strokeLinecap="round" />
          <circle cx="25" cy="31" r="2.2" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{alb}%</span>
          <span className="spec-sub">α reflect</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 542. Inversion Lid m */
export const Cell542InversionLid: React.FC = () => {
  const [lid, setLid] = useState(420);
  const onStep = useCallback(() => setLid(prev => stepBoundedWalk(Math.round(prev / 10), 18, 95) * 10), []);
  const loop = useAutonomousLoop({ id: 542, interval: [1600, 2500], onStep });
  const y = 32 - Math.round((lid / 950) * 22);

  return (
    <SpecimenCell id={542} label="Inversion Lid m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 96 36" width="94" height="34" className="spec-svg" aria-hidden="true">
          <rect x="6" y={y} width="84" height={34 - y} rx="2" fill="var(--track)" opacity="0.82" />
          <line x1="4" y1={y} x2="92" y2={y} stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
          <path d={`M 26 32 Q 38 ${y + 3} 64 ${y + 3}`} fill="none" stroke="var(--muted)" strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
        <span className="spec-sub">cap {lid}m thermal</span>
      </div>
    </SpecimenCell>
  );
};

/* 543. Fog Vis m */
export const Cell543FogVis: React.FC = () => {
  const [vis, setVis] = useState(250);
  const onStep = useCallback(() => setVis(prev => stepBoundedWalk(Math.round(prev / 10), 5, 90) * 10), []);
  const loop = useAutonomousLoop({ id: 543, interval: [1550, 2450], onStep });
  const beamOpacity = Math.max(0.22, vis / 900);

  return (
    <SpecimenCell id={543} label="Fog Vis m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <div className="spec-readout-row">
          <span className="spec-readout">{vis}m</span>
          <span className="spec-sub">{vis < 200 ? 'CAT III' : 'RVR ok'}</span>
        </div>
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <rect x="6" y="10" width="8" height="12" rx="2" fill="var(--ink)" />
          <rect x="94" y="10" width="8" height="12" rx="2" fill="var(--ink)" />
          <polygon points="14,13 94,9 94,23 14,19" fill="var(--accent)" opacity={beamOpacity} />
          {[0, 1, 2].map(i => (
            <line key={i} x1="22" y1={9 + i * 7} x2="86" y2={9 + i * 7} stroke="var(--muted)" strokeWidth="2.2" strokeLinecap="round" opacity={1 - beamOpacity * 0.72} />
          ))}
        </svg>
      </div>
    </SpecimenCell>
  );
};

/* 544. El Niño SST °C */
export const Cell544ElNinoSST: React.FC = () => {
  const [anom, setAnom] = useState(1.4);
  const onStep = useCallback(() => setAnom(prev => Number((stepBoundedWalk(Math.round(prev * 10), -18, 24) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 544, interval: [1700, 2650], onStep });
  const tilt = (anom / 2.4) * 7;
  const tone = anom >= 0.5 ? 'var(--accent)' : anom <= -0.5 ? 'var(--green)' : 'var(--accent-2)';

  return (
    <SpecimenCell id={544} label="El Niño SST °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ color: tone }}>
            {anom >= 0 ? `+${anom.toFixed(1)}` : anom.toFixed(1)}°
          </span>
          <span className="spec-sub">{anom >= 0.5 ? 'El Niño' : anom <= -0.5 ? 'La Niña' : 'Neutral'}</span>
        </div>
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <rect x="6" y="6" width="96" height="22" rx="4" fill="var(--track)" stroke="var(--line)" strokeWidth="0.9" />
          <path d={`M 6 ${16 - tilt} Q 54 16 102 ${16 + tilt} L 102 6 L 6 6 Z`} fill={tone} opacity="0.45" />
          <line x1="6" y1={16 - tilt} x2="102" y2={16 + tilt} stroke={tone} strokeWidth="2" strokeLinecap="round" />
        </svg>
      </div>
    </SpecimenCell>
  );
};

/* 545. Graupel Rate */
export const Cell545GraupelRate: React.FC = () => {
  const [pellets, setPellets] = useState(6);
  const onStep = useCallback(() => setPellets(prev => stepBoundedWalk(prev, 2, 12)), []);
  const loop = useAutonomousLoop({ id: 545, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={545} label="Graupel Rate" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 96 36" width="94" height="34" className="spec-svg" aria-hidden="true">
          {Array.from({ length: pellets }, (_, i) => {
            const cx = 10 + (i % 6) * 15;
            const cy = 11 + Math.floor(i / 6) * 14;
            return (
              <g key={i}>
                <line x1={cx} y1={cy - 6} x2={cx} y2={cy - 2} stroke="var(--muted)" strokeWidth="1" opacity="0.6" />
                <circle cx={cx} cy={cy} r="3.2" fill={i % 2 === 0 ? 'var(--ink)' : 'var(--accent)'} />
              </g>
            );
          })}
        </svg>
        <span className="spec-sub">{pellets * 2} mm/h rime</span>
      </div>
    </SpecimenCell>
  );
};

/* 546. Tornado EF Scale */
export const Cell546TornadoEF: React.FC = () => {
  const [ef, setEf] = useState(2);
  const onStep = useCallback(() => setEf(p => (p >= 5 ? 0 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 546, interval: [1500, 2350], onStep });
  const topW = 7 + ef * 2.5;
  const winds = ['85 mph', '110 mph', '135 mph', '165 mph', '200 mph', '220+ mph'];

  return (
    <SpecimenCell id={546} label="Tornado EF Scale" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <rect x="6" y="5" width="36" height="7" rx="3.5" fill="var(--ink)" opacity="0.82" />
          <path d={`M ${24 - topW} 12 Q 21 25 22 41 L 26 41 Q 27 25 ${24 + topW} 12 Z`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" strokeLinejoin="round" />
          {[18, 25, 32].map((y, idx) => (
            <ellipse key={y} cx="24" cy={y} rx={Math.max(2.2, topW - idx * 3.8)} ry="1.8" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">EF{ef}</span>
          <span className="spec-sub">{winds[ef]}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 547. Sun Halo 22° */
export const Cell547SunHalo22: React.FC = () => {
  const [clarity, setClarity] = useState(76);
  const onStep = useCallback(() => setClarity(prev => stepBoundedWalk(prev, 25, 95)), []);
  const loop = useAutonomousLoop({ id: 547, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={547} label="Sun Halo 22°" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="var(--accent-2)" strokeWidth="2.4" strokeDasharray="5 2.5" opacity={0.25 + clarity / 130} />
          <circle cx="24" cy="24" r="14" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.45" />
          <circle cx="6" cy="24" r="2.2" fill="var(--accent)" />
          <circle cx="42" cy="24" r="2.2" fill="var(--accent)" />
          <circle cx="24" cy="24" r="5" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{clarity}%</span>
          <span className="spec-sub">ice prism ring</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 548. Squall Gust kt */
export const Cell548SquallGust: React.FC = () => {
  const [gust, setGust] = useState(44);
  const onStep = useCallback(() => setGust(prev => stepBoundedWalk(prev, 18, 74)), []);
  const loop = useAutonomousLoop({ id: 548, interval: [1450, 2250], onStep });
  const peak = Math.round(gust * 1.3);
  const spikeH = Math.round((gust / 74) * 20);

  return (
    <SpecimenCell id={548} label="Squall Gust kt" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="27" x2="102" y2="27" stroke="var(--line)" strokeWidth="1" />
          <path d={`M 8 24 L 34 22 L 46 ${24 - spikeH * 0.6} L 58 ${24 - spikeH} L 70 19 L 98 22`} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="58" cy={24 - spikeH} r="2.6" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{gust} kt</span>
          <span className="spec-sub">{peak} kt peak</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 549. Snowpack SWE */
export const Cell549SnowpackSWE: React.FC = () => {
  const [swe, setSwe] = useState(28);
  const onStep = useCallback(() => setSwe(prev => stepBoundedWalk(prev, 12, 68)), []);
  const loop = useAutonomousLoop({ id: 549, interval: [1650, 2600], onStep });
  const h = Number((swe * 0.48).toFixed(1));

  return (
    <SpecimenCell id={549} label="Snowpack SWE" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 48" width="42" height="44" className="spec-svg" aria-hidden="true">
          <rect x="6" y="6" width="14" height="36" rx="2" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {[14, 22, 30].map(y => <line key={y} x1="8" y1={y} x2="18" y2={y} stroke="var(--line)" strokeWidth="1" />)}
          <rect x="26" y="6" width="14" height="36" rx="2" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="27" y={41 - h} width="12" height={h} rx="1" fill="var(--accent)" style={{ transition: 'y 0.45s ease, height 0.45s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{swe} cm</span>
          <span className="spec-sub">H₂O equiv.</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 550. Trade Wind ° */
export const Cell550TradeWind: React.FC = () => {
  const [deg, setDeg] = useState(65);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, 35, 115)), []);
  const loop = useAutonomousLoop({ id: 550, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={550} label="Trade Wind °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="var(--track)" stroke="var(--line)" strokeWidth="1.4" />
          <circle cx="24" cy="24" r="11" fill="none" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <g transform={`rotate(${deg} 24 24)`} style={{ transition: 'transform 0.45s ease' }}>
            <line x1="24" y1="36" x2="24" y2="11" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
            <polygon points="24,7 19,15 29,15" fill="var(--accent)" />
            <circle cx="24" cy="24" r="2.2" fill="var(--accent)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{deg}°</span>
          <span className="spec-sub">ENE belt</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 551. Dust Devil rpm */
export const Cell551DustDevil: React.FC = () => {
  const [rpm, setRpm] = useState(140);
  const [spin, setSpin] = useState(0);
  const onStep = useCallback(() => {
    setRpm(prev => stepBoundedWalk(prev, 80, 290));
    setSpin(s => (s + 145) % 360);
  }, []);
  const loop = useAutonomousLoop({ id: 551, interval: [1200, 1900], onStep });

  return (
    <SpecimenCell id={551} label="Dust Devil rpm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="var(--track)" strokeWidth="1.4" />
          <g transform={`rotate(${spin} 24 24)`} style={{ transition: 'transform 0.4s ease' }}>
            <path d="M 24 24 C 31 24 33 14 24 12 C 12 12 10 31 24 36" fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 24 24 C 19 24 18 30 24 31" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="24" cy="24" r="2" fill="var(--accent-2)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{rpm}</span>
          <span className="spec-sub">rpm vortex</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 552. Virga Streak */
export const Cell552VirgaStreak: React.FC = () => {
  const [drop, setDrop] = useState(62);
  const onStep = useCallback(() => setDrop(prev => stepBoundedWalk(prev, 24, 92)), []);
  const loop = useAutonomousLoop({ id: 552, interval: [1550, 2400], onStep });
  const len = Math.round((drop / 100) * 24);

  return (
    <SpecimenCell id={552} label="Virga Streak" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 46" width="44" height="42" className="spec-svg" aria-hidden="true">
          <path d="M 10 13 Q 16 5 24 7 Q 32 4 38 13 Z" fill="var(--ink)" />
          {[14, 21, 28, 34].map((x, idx) => (
            <line key={x} x1={x} y1="14" x2={x - 4} y2={14 + len - (idx % 2) * 3} stroke={idx % 2 === 0 ? 'var(--accent)' : 'var(--muted)'} strokeWidth="1.6" strokeDasharray="3 2" strokeLinecap="round" />
          ))}
          <line x1="6" y1="42" x2="42" y2="42" stroke="var(--line)" strokeWidth="1.1" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{drop}%</span>
          <span className="spec-sub">evaporated</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 553. Ice Core ppm */
export const Cell553IceCore: React.FC = () => {
  const [ppm, setPpm] = useState(280);
  const onStep = useCallback(() => setPpm(prev => stepBoundedWalk(prev, 185, 422)), []);
  const loop = useAutonomousLoop({ id: 553, interval: [1650, 2600], onStep });
  const bubbles = Math.max(3, Math.round((ppm - 150) / 36));

  return (
    <SpecimenCell id={553} label="Ice Core ppm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 48" width="40" height="44" className="spec-svg" aria-hidden="true">
          <rect x="11" y="4" width="22" height="40" rx="5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          {[14, 24, 34].map(y => <line key={y} x1="11" y1={y} x2="33" y2={y} stroke="var(--line)" strokeWidth="1" />)}
          {Array.from({ length: bubbles }, (_, i) => (
            <circle key={i} cx={16 + (i % 3) * 6} cy={10 + Math.floor(i / 3) * 9} r="1.8" fill={ppm > 340 ? 'var(--accent)' : 'var(--accent-2)'} />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{ppm}</span>
          <span className="spec-sub">ppm CO₂</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 554. CAPE Updraft J */
export const Cell554CapeUpdraft: React.FC = () => {
  const [cape, setCape] = useState(1850);
  const onStep = useCallback(() => setCape(prev => stepBoundedWalk(Math.round(prev / 100), 4, 38) * 100), []);
  const loop = useAutonomousLoop({ id: 554, interval: [1550, 2400], onStep });
  const bars = Math.max(2, Math.min(6, Math.round(cape / 600)));

  return (
    <SpecimenCell id={554} label="CAPE Updraft J" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 48" width="42" height="44" className="spec-svg" aria-hidden="true">
          <path d="M 10 38 Q 14 26 24 12 Q 32 10 38 14" fill="none" stroke="var(--muted)" strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M 10 38 Q 22 24 27 8" fill="none" stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" />
          {Array.from({ length: bars }, (_, i) => (
            <line key={i} x1="36" y1={38 - i * 5} x2="42" y2={38 - i * 5} stroke={cape >= 2500 ? 'var(--accent)' : 'var(--green)'} strokeWidth="2" strokeLinecap="round" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: cape >= 2500 ? 'var(--accent)' : 'var(--ink)' }}>{cape}</span>
          <span className="spec-sub">J/kg lift</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 555. Sea Fog Advect */
export const Cell555SeaFogAdvect: React.FC = () => {
  const [km, setKm] = useState(6);
  const onStep = useCallback(() => setKm(p => (p >= 15 ? 2 : p + 3)), []);
  const loop = useAutonomousLoop({ id: 555, interval: [1600, 2500], onStep });
  const reach = 24 + Math.round((km / 15) * 68);

  return (
    <SpecimenCell id={555} label="Sea Fog Advect" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <rect x="6" y="22" width="38" height="6" rx="2" fill="var(--green)" opacity="0.55" />
          <polygon points="44,28 54,18 98,28" fill="var(--track)" stroke="var(--line)" strokeWidth="1" />
          <rect x="6" y="10" width={reach} height="9" rx="4.5" fill="var(--muted)" opacity="0.45" style={{ transition: 'width 0.45s ease' }} />
          <line x1="10" y1="14.5" x2={reach} y2="14.5" stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="4 3" style={{ transition: 'all 0.45s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{km} km</span>
          <span className="spec-sub">marine layer</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 556. Chinook Warm °C */
export const Cell556ChinookWarm: React.FC = () => {
  const [jump, setJump] = useState(16);
  const onStep = useCallback(() => setJump(prev => stepBoundedWalk(prev, 6, 26)), []);
  const loop = useAutonomousLoop({ id: 556, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={556} label="Chinook Warm °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 54 44" width="50" height="40" className="spec-svg" aria-hidden="true">
          <polygon points="4,38 22,12 40,38" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          <path d="M 6 16 Q 16 6 26 12 Q 36 24 48 30" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <polygon points="50,31 43,27 45,33" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: 'var(--accent)' }}>+{jump}°C</span>
          <span className="spec-sub">foehn spike</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 557. Ozone Dobson DU */
export const Cell557OzoneDobson: React.FC = () => {
  const [du, setDu] = useState(298);
  const onStep = useCallback(() => setDu(prev => stepBoundedWalk(prev, 140, 410)), []);
  const loop = useAutonomousLoop({ id: 557, interval: [1650, 2550], onStep });
  const thick = Math.max(4, Math.round((du / 410) * 14));
  const healthy = du >= 220;

  return (
    <SpecimenCell id={557} label="Ozone Dobson DU" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <path d="M 8 28 Q 54 14 100 28" fill="none" stroke="var(--line)" strokeWidth="1.2" />
          <path d="M 10 18 Q 54 2 98 18" fill="none" stroke={healthy ? 'var(--green)' : 'var(--accent)'} strokeWidth={thick} strokeLinecap="round" opacity="0.72" style={{ transition: 'stroke-width 0.4s ease' }} />
          <line x1="54" y1="2" x2="54" y2="26" stroke="var(--accent-2)" strokeWidth="1.3" strokeDasharray="2 2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem', color: healthy ? 'var(--green)' : 'var(--accent)' }}>{du} DU</span>
          <span className="spec-sub">{healthy ? 'shield intact' : 'UV hole'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 558. Cloud Seed AgI */
export const Cell558CloudSeed: React.FC = () => {
  const [nuclei, setNuclei] = useState(4);
  const onStep = useCallback(() => setNuclei(p => (p >= 9 ? 2 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 558, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={558} label="Cloud Seed AgI" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 9 18 Q 14 7 24 9 Q 35 6 40 18 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          {Array.from({ length: nuclei }, (_, i) => {
            const x = 11 + (i % 3) * 12;
            const y = 24 + Math.floor(i / 3) * 7;
            return <polygon key={i} points={`${x},${y - 2.6} ${x + 2.3},${y} ${x},${y + 2.6} ${x - 2.3},${y}`} fill="var(--accent)" />;
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{nuclei}×10⁵</span>
          <span className="spec-sub">AgI nuclei</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 559. Heat Island +°C */
export const Cell559HeatIsland: React.FC = () => {
  const [delta, setDelta] = useState(3.8);
  const onStep = useCallback(() => setDelta(prev => Number((stepBoundedWalk(Math.round(prev * 10), 12, 68) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 559, interval: [1550, 2400], onStep });
  const peakY = Number((26 - delta * 3.1).toFixed(1));

  return (
    <SpecimenCell id={559} label="Heat Island +°C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 34" width="104" height="32" className="spec-svg" aria-hidden="true">
          <path d={`M 6 30 Q 54 ${peakY} 102 30`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="34" y="20" width="7" height="10" fill="var(--ink)" />
          <rect x="44" y="13" width="9" height="17" fill="var(--ink)" />
          <rect x="56" y="16" width="8" height="14" fill="var(--ink)" />
          <rect x="67" y="22" width="6" height="8" fill="var(--ink)" />
          <line x1="6" y1="30" x2="102" y2="30" stroke="var(--line)" strokeWidth="1.2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem', color: 'var(--accent)' }}>+{delta.toFixed(1)}°C</span>
          <span className="spec-sub">urban dome</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 560. Sleet Melt Layer */
export const Cell560SleetMeltLayer: React.FC = () => {
  const [warmM, setWarmM] = useState(320);
  const onStep = useCallback(() => setWarmM(prev => stepBoundedWalk(prev, 120, 680)), []);
  const loop = useAutonomousLoop({ id: 560, interval: [1650, 2550], onStep });
  const noseW = 14 + Math.round((warmM / 680) * 18);

  return (
    <SpecimenCell id={560} label="Sleet Melt Layer" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <line x1="20" y1="4" x2="20" y2="44" stroke="var(--line)" strokeWidth="1.1" strokeDasharray="2 2" />
          <path d={`M 12 6 L 14 16 L ${20 + noseW * 0.7} 24 L 14 34 L 12 42`} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="34" cy="11" r="2.2" fill="var(--muted)" />
          <circle cx="36" cy="24" r="2.3" fill="var(--accent)" />
          <polygon points="36,36 39,40 33,40" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{warmM} m</span>
          <span className="spec-sub">warm nose +2°C</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
