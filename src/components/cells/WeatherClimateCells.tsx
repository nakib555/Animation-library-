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
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 2, alignItems: 'flex-end', height: 22 }}>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} style={{ width: 4, height: 6 + i * 1.3, borderRadius: 1, background: i < bft ? (bft >= 9 ? 'var(--accent)' : 'var(--ink)') : 'var(--track)' }} />
          ))}
        </div>
        <span className="roman-sub">Force {bft} Bft</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 8 }}>
        <svg viewBox="0 0 46 42" width="42" height="38" aria-hidden="true">
          <line x1="6" y1="36" x2="40" y2="36" stroke="var(--muted)" strokeWidth="1.5" />
          <line x1="23" y1="36" x2="23" y2={yCloud + 4} stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="2 2" />
          <rect x="11" y={yCloud - 4} width="24" height="8" rx="4" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{ft}ft</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r={r} fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="21" cy="21" r={Math.max(2, r * 0.5)} fill="none" stroke="var(--accent)" strokeWidth="1.2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{mm}mm</span>
      </div>
    </SpecimenCell>
  );
};

/* 535. UV Index 1–11 */
export const Cell535UVIndex: React.FC = () => {
  const [uv, setUv] = useState(7);
  const onStep = useCallback(() => setUv(p => stepBoundedWalk(p, 1, 11)), []);
  const loop = useAutonomousLoop({ id: 535, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={535} label="UV Index 1–11" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.4rem', color: uv >= 8 ? 'var(--accent)' : uv >= 5 ? 'var(--accent-2)' : 'var(--green)' }}>UV {uv}</span>
        <span className="roman-sub">{uv >= 8 ? 'very high' : uv >= 5 ? 'moderate' : 'low risk'}</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <path d={`M 4 16 Q 26 ${4 - amp * 0.3} 46 16 T 88 16`} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <span className="gauge-val">{kt} kt</span>
      </div>
    </SpecimenCell>
  );
};

/* 537. Frost Line cm */
export const Cell537FrostLine: React.FC = () => {
  const [cm, setCm] = useState(34);
  const onStep = useCallback(() => setCm(prev => stepBoundedWalk(prev, 10, 90)), []);
  const loop = useAutonomousLoop({ id: 537, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={537} label="Frost Line cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 22, height: 38, borderRadius: 4, border: '1.4px solid var(--ink)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: `${cm}%`, background: 'var(--accent-soft)', borderBottom: '2px solid var(--accent)' }} />
        </div>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>-{cm}cm</span>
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

  return (
    <SpecimenCell id={538} label="Monsoon Surge" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.15rem', color: wet ? 'var(--green)' : 'var(--accent-2)' }}>{wet ? 'SW ↗' : 'NE ↙'}</span>
        <span className="roman-sub">{mm} mm/d</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 32 42" width="28" height="38" aria-hidden="true">
          <polygon points="18,2 6,22 15,22 11,40 26,17 17,17" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{ka}kA</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r="17" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <g transform={`rotate(${ang} 21 21)`} style={{ transition: 'transform 0.4s ease' }}>
            <line x1="21" y1="21" x2="21" y2="7" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
        <span className="gauge-val">{rh}%</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 40" width="44" height="36" aria-hidden="true">
          <rect x="4" y="30" width="40" height="6" rx="2" fill={alb > 55 ? 'var(--track)' : 'var(--ink)'} />
          <line x1="10" y1="6" x2="24" y2="30" stroke="var(--accent-2)" strokeWidth="1.8" />
          <line x1="24" y1="30" x2="38" y2="6" stroke="var(--accent)" strokeWidth={1 + alb / 45} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{alb}%</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 88 34" width="84" height="32" aria-hidden="true">
          <rect x="6" y={y} width="76" height={34 - y} fill="var(--track)" opacity="0.8" />
          <line x1="4" y1={y} x2="84" y2={y} stroke="var(--accent)" strokeWidth="2.2" />
        </svg>
        <span className="roman-sub">cap {lid}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 543. Fog Vis m */
export const Cell543FogVis: React.FC = () => {
  const [vis, setVis] = useState(250);
  const onStep = useCallback(() => setVis(prev => stepBoundedWalk(Math.round(prev / 10), 5, 90) * 10), []);
  const loop = useAutonomousLoop({ id: 543, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={543} label="Fog Vis m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', opacity: Math.max(0.35, vis / 900) }}>{vis}m</span>
        <span className="roman-sub">RVR {vis < 200 ? 'CAT III' : 'clear'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 544. El Niño SST °C */
export const Cell544ElNinoSST: React.FC = () => {
  const [anom, setAnom] = useState(1.4);
  const onStep = useCallback(() => setAnom(prev => Number((stepBoundedWalk(Math.round(prev * 10), -18, 24) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 544, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={544} label="El Niño SST °C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: anom >= 0 ? 'var(--accent)' : 'var(--green)' }}>
          {anom >= 0 ? `+${anom.toFixed(1)}` : anom.toFixed(1)}°
        </span>
        <span className="roman-sub">{anom >= 0.5 ? 'El Niño' : anom <= -0.5 ? 'La Niña' : 'Neutral'}</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, width: 64, justifyContent: 'center' }}>
          {Array.from({ length: pellets }, (_, i) => (
            <span key={i} style={{ width: 6, height: 6, borderRadius: '50%', background: i % 2 === 0 ? 'var(--ink)' : 'var(--accent)' }} />
          ))}
        </div>
        <span className="roman-sub">{pellets * 2} mm/h</span>
      </div>
    </SpecimenCell>
  );
};

/* 546. Tornado EF Scale */
export const Cell546TornadoEF: React.FC = () => {
  const [ef, setEf] = useState(2);
  const onStep = useCallback(() => setEf(p => (p >= 5 ? 0 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 546, interval: [1500, 2350], onStep });
  const topW = 8 + ef * 4;

  return (
    <SpecimenCell id={546} label="Tornado EF Scale" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <polygon points={`${21 - topW},6 ${21 + topW},6 23,36 19,36`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.18rem' }}>EF{ef}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <circle cx="22" cy="22" r="16" fill="none" stroke="var(--accent-2)" strokeWidth="2.2" strokeDasharray="4 2" opacity={clarity / 100} />
          <circle cx="22" cy="22" r="5" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{clarity}%</span>
      </div>
    </SpecimenCell>
  );
};

/* 548. Squall Gust kt */
export const Cell548SquallGust: React.FC = () => {
  const [gust, setGust] = useState(44);
  const onStep = useCallback(() => setGust(prev => stepBoundedWalk(prev, 18, 74)), []);
  const loop = useAutonomousLoop({ id: 548, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={548} label="Squall Gust kt" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.25rem' }}>{gust} kt</span>
        <span className="roman-sub">+{Math.round(gust * 0.3)} peak</span>
      </div>
    </SpecimenCell>
  );
};

/* 549. Snowpack SWE */
export const Cell549SnowpackSWE: React.FC = () => {
  const [swe, setSwe] = useState(28);
  const onStep = useCallback(() => setSwe(prev => stepBoundedWalk(prev, 12, 68)), []);
  const loop = useAutonomousLoop({ id: 549, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={549} label="Snowpack SWE" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 42" width="34" height="38" aria-hidden="true">
          <rect x="6" y="6" width="12" height="32" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <rect x="20" y={38 - swe * 0.45} width="12" height={swe * 0.45} fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{swe}cm</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--track)" strokeWidth="1.4" />
          <g transform={`rotate(${deg} 21 21)`} style={{ transition: 'transform 0.45s ease' }}>
            <line x1="21" y1="31" x2="21" y2="10" stroke="var(--ink)" strokeWidth="2" />
            <polygon points="21,7 17,14 25,14" fill="var(--accent)" />
          </g>
        </svg>
        <span className="gauge-val">{deg}°</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <g transform={`rotate(${spin} 21 21)`} style={{ transition: 'transform 0.4s ease' }}>
            <path d="M 21 21 C 28 21 30 12 21 10 C 10 10 8 28 21 32" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
        <span className="gauge-val">{rpm}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 42" width="40" height="38" aria-hidden="true">
          <rect x="8" y="4" width="28" height="8" rx="4" fill="var(--ink)" />
          {[14, 22, 30].map(x => (
            <line key={x} x1={x} y1="12" x2={x - 3} y2={12 + len} stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="3 2" />
          ))}
        </svg>
        <span className="gauge-val">{drop}%</span>
      </div>
    </SpecimenCell>
  );
};

/* 553. Ice Core ppm */
export const Cell553IceCore: React.FC = () => {
  const [ppm, setPpm] = useState(280);
  const onStep = useCallback(() => setPpm(prev => stepBoundedWalk(prev, 185, 422)), []);
  const loop = useAutonomousLoop({ id: 553, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={553} label="Ice Core ppm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{ppm}</span>
        <span className="roman-sub">ppm CO₂ bubble</span>
      </div>
    </SpecimenCell>
  );
};

/* 554. CAPE Updraft J */
export const Cell554CapeUpdraft: React.FC = () => {
  const [cape, setCape] = useState(1850);
  const onStep = useCallback(() => setCape(prev => stepBoundedWalk(Math.round(prev / 100), 4, 38) * 100), []);
  const loop = useAutonomousLoop({ id: 554, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={554} label="CAPE Updraft J" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.16rem', color: cape >= 2500 ? 'var(--accent)' : 'var(--ink)' }}>{cape}</span>
        <span className="roman-sub">J/kg lift</span>
      </div>
    </SpecimenCell>
  );
};

/* 555. Sea Fog Advect */
export const Cell555SeaFogAdvect: React.FC = () => {
  const [km, setKm] = useState(6);
  const onStep = useCallback(() => setKm(p => (p >= 15 ? 2 : p + 3)), []);
  const loop = useAutonomousLoop({ id: 555, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={555} label="Sea Fog Advect" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 76, height: 10, borderRadius: 5, background: 'var(--track)', overflow: 'hidden' }}>
          <div style={{ width: `${(km / 15) * 100}%`, height: '100%', background: 'var(--muted)', transition: 'width 0.45s ease' }} />
        </div>
        <span className="roman-sub">{km} km inland</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.25rem', color: 'var(--accent)' }}>+{jump}°C</span>
        <span className="roman-sub">downslope spike</span>
      </div>
    </SpecimenCell>
  );
};

/* 557. Ozone Dobson DU */
export const Cell557OzoneDobson: React.FC = () => {
  const [du, setDu] = useState(298);
  const onStep = useCallback(() => setDu(prev => stepBoundedWalk(prev, 140, 410)), []);
  const loop = useAutonomousLoop({ id: 557, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={557} label="Ozone Dobson DU" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 68, height: Math.max(4, Math.round((du / 410) * 14)), borderRadius: 4, background: du < 220 ? 'var(--accent)' : 'var(--green)', transition: 'height 0.4s ease' }} />
        <span className="gauge-val">{du} DU</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{nuclei}×10⁵</span>
        <span className="roman-sub">AgI crystals</span>
      </div>
    </SpecimenCell>
  );
};

/* 559. Heat Island +°C */
export const Cell559HeatIsland: React.FC = () => {
  const [delta, setDelta] = useState(3.8);
  const onStep = useCallback(() => setDelta(prev => Number((stepBoundedWalk(Math.round(prev * 10), 12, 68) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 559, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={559} label="Heat Island +°C" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 32" width="80" height="30" aria-hidden="true">
          <path d={`M 6 28 Q 42 ${24 - delta * 3} 78 28`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
          <rect x="34" y="16" width="6" height="12" fill="var(--ink)" />
          <rect x="43" y="12" width="7" height="16" fill="var(--ink)" />
        </svg>
        <span className="roman-sub">+{delta.toFixed(1)}°C dome</span>
      </div>
    </SpecimenCell>
  );
};

/* 560. Sleet Melt Layer */
export const Cell560SleetMeltLayer: React.FC = () => {
  const [warmM, setWarmM] = useState(320);
  const onStep = useCallback(() => setWarmM(prev => stepBoundedWalk(prev, 120, 680)), []);
  const loop = useAutonomousLoop({ id: 560, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={560} label="Sleet Melt Layer" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{warmM}m</span>
        <span className="roman-sub">warm nose +2°C</span>
      </div>
    </SpecimenCell>
  );
};
