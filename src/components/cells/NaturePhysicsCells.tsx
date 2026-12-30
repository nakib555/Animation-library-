import React, { useCallback, useId, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { computePolygonPoints,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 176. MOON PHASE ==================== */
export const Cell176MoonPhase: React.FC = () => {
  const [day, setDay] = useState(14);

  const onStep = useCallback(() => {
    setDay(prev => ((prev + 3) % 28) + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 176, interval: [1850, 2900], onStep });
  const maskId = `moon-mask-${useId().replace(/:/g, '')}`;
  const offset = ((day - 14) / 14) * 20;

  return (
    <SpecimenCell
      id={176}
      label="Lunar Day"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 60 60" width="48" height="48" aria-hidden="true">
          <defs>
            <mask id={maskId}>
              <circle cx="30" cy="30" r="18" fill="white" />
              <circle
                cx="30"
                cy="30"
                r="17"
                fill="black"
                style={{
                  transform: `translateX(${offset}px)`,
                  transition: `transform ${0.48 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
                }}
              />
            </mask>
          </defs>
          <circle cx="30" cy="30" r="18" fill="var(--track)" />
          <circle cx="30" cy="30" r="18" fill="var(--accent-2)" mask={`url(#${maskId})`} />
        </svg>
        <span className="gauge-val">Day {day}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 177. TIDE GAUGE ==================== */
export const Cell177TideGauge: React.FC = () => {
  const [meters, setMeters] = useState(3.8);

  const onStep = useCallback(() => {
    setMeters(prev => Number((stepBoundedWalk(Math.round(prev * 10), 12, 64) / 10).toFixed(1)));
  }, []);

  const loop = useAutonomousLoop({ id: 177, interval: [1950, 3050], onStep });
  const y = Math.round(44 - (meters / 7) * 32);

  return (
    <SpecimenCell
      id={177}
      label="Tide Height"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 88 48" width="84" height="42" aria-hidden="true">
          <line x1="6" y1="8" x2="6" y2="44" stroke="var(--muted)" strokeWidth="1.2" />
          {[12, 22, 32, 42].map(ty => (
            <line key={ty} x1="4" y1={ty} x2="9" y2={ty} stroke="var(--muted)" strokeWidth="1" />
          ))}
          <line x1="10" y1="26" x2="84" y2="26" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <path
            d={`M 10 ${y} Q 29 ${y - 6} 47 ${y} T 84 ${y} L 84 48 L 10 48 Z`}
            fill="var(--accent-soft)"
          />
          <path
            d={`M 10 ${y} Q 29 ${y - 6} 47 ${y} T 84 ${y}`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="10" cy={y} r="2.2" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{meters.toFixed(1)} m</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 178. TREE GROWTH RINGS ==================== */
export const Cell178TreeRings: React.FC = () => {
  const [years, setYears] = useState(6);

  const onStep = useCallback(() => {
    setYears(prev => (prev >= 9 ? 2 : prev + 1));
  }, []);

  const loop = useAutonomousLoop({ id: 178, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell
      id={178}
      label="Tree Rings"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 60 60" width="52" height="52" aria-hidden="true">
          {Array.from({ length: years }, (_, i) => (
            <circle
              key={i}
              cx="30"
              cy="30"
              r={4 + i * 2.7}
              fill="none"
              stroke={i === years - 1 ? 'var(--accent)' : 'var(--ink)'}
              strokeWidth="1.4"
              opacity={0.45 + (i / years) * 0.55}
            />
          ))}
        </svg>
        <span className="roman-sub">{years} yrs</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 179. SOLAR ECLIPSE TOTALITY ==================== */
export const Cell179OrbitalAU: React.FC = () => {
  const [totality, setTotality] = useState(72);

  const onStep = useCallback(() => {
    setTotality(prev => stepBoundedWalk(prev, 20, 100));
  }, []);

  const loop = useAutonomousLoop({ id: 179, interval: [1950, 3050], onStep });
  const offset = ((100 - totality) / 100) * 26;

  return (
    <SpecimenCell
      id={179}
      label="Eclipse %"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 80 48" width="76" height="44" aria-hidden="true">
          <circle cx="40" cy="24" r="15" fill="var(--accent-2)" />
          <circle
            cx={(40 + offset).toFixed(1)}
            cy="24"
            r="14.2"
            fill="var(--dark-card)"
            style={{ transition: `cx ${0.42 * loop.speedMul}s ease` }}
          />
        </svg>
        <span className="gauge-val">{totality}%</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 180. PRISM SPECTRUM ==================== */
export const Cell180PrismNm: React.FC = () => {
  const [nm, setNm] = useState(580);

  const onStep = useCallback(() => {
    setNm(prev => stepBoundedWalk(Math.round(prev / 10), 41, 69) * 10);
  }, []);

  const loop = useAutonomousLoop({ id: 180, interval: [1850, 2900], onStep });
  const hue = Math.round(((690 - nm) / 280) * 260);

  return (
    <SpecimenCell
      id={180}
      label="Spectrum nm"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 92 40" width="88" height="36" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="24" x2="32" y2="20" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <polygon points="44,6 28,34 60,34" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="52" y1="20" x2="86" y2="12" stroke="var(--muted)" strokeWidth="1.1" opacity="0.45" />
          <line x1="54" y1="22" x2="86" y2="22" stroke={`hsl(${hue}, 82%, 52%)`} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="56" y1="25" x2="86" y2="32" stroke="var(--muted)" strokeWidth="1.1" opacity="0.45" />
        </svg>
        <span className="spec-readout" style={{ color: `hsl(${hue}, 76%, 44%)` }}>{nm} nm</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 181. MAGNETIC FLUX ==================== */
export const Cell181MagnetTesla: React.FC = () => {
  const [tesla, setTesla] = useState(4.2);

  const onStep = useCallback(() => {
    setTesla(prev => Number((stepBoundedWalk(Math.round(prev * 10), 12, 88) / 10).toFixed(1)));
  }, []);

  const loop = useAutonomousLoop({ id: 181, interval: [1950, 3050], onStep });
  const curve = Math.round(6 + tesla * 2);

  return (
    <SpecimenCell
      id={181}
      label="Flux Tesla"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 84 44" width="78" height="40" aria-hidden="true">
          <path d={`M 20 22 Q 42 ${22 - curve} 64 22`} fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <path d={`M 20 22 Q 42 ${22 + curve} 64 22`} fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <rect x="10" y="16" width="10" height="12" rx="2" fill="var(--accent)" />
          <rect x="64" y="16" width="10" height="12" rx="2" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{tesla.toFixed(1)} T</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 182. NEWTON CRADLE ==================== */
export const Cell182NewtonCradle: React.FC = () => {
  const [clicks, setClicks] = useState(4);
  const [swingLeft, setSwingLeft] = useState(true);

  const onStep = useCallback(() => {
    setClicks(prev => (prev >= 24 ? 1 : prev + 1));
    setSwingLeft(prev => !prev);
  }, []);

  const loop = useAutonomousLoop({ id: 182, interval: [1050, 1650], onStep });

  return (
    <SpecimenCell
      id={182}
      label="Cradle Beats"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 88 38" width="84" height="34" className="spec-svg" aria-hidden="true">
          <line x1="16" y1="5" x2="72" y2="5" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <g style={{ transform: `rotate(${swingLeft ? 26 : 0}deg)`, transformOrigin: '28px 5px', transition: `transform ${0.28 * loop.speedMul}s ease-out` }}>
            <line x1="28" y1="5" x2="28" y2="27" stroke="var(--muted)" strokeWidth="1" />
            <circle cx="28" cy="30" r="4.5" fill={swingLeft ? 'var(--accent)' : 'var(--ink)'} />
          </g>
          <line x1="39" y1="5" x2="39" y2="27" stroke="var(--muted)" strokeWidth="1" />
          <circle cx="39" cy="30" r="4.5" fill="var(--ink)" />
          <line x1="49" y1="5" x2="49" y2="27" stroke="var(--muted)" strokeWidth="1" />
          <circle cx="49" cy="30" r="4.5" fill="var(--ink)" />
          <g style={{ transform: `rotate(${!swingLeft ? -26 : 0}deg)`, transformOrigin: '60px 5px', transition: `transform ${0.28 * loop.speedMul}s ease-out` }}>
            <line x1="60" y1="5" x2="60" y2="27" stroke="var(--muted)" strokeWidth="1" />
            <circle cx="60" cy="30" r="4.5" fill={!swingLeft ? 'var(--accent)' : 'var(--ink)'} />
          </g>
        </svg>
        <span className="spec-readout">{clicks} hits</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 183. BUOYANCY FLOAT ==================== */
export const Cell183Buoyancy: React.FC = () => {
  const [subPct, setSubPct] = useState(62);

  const onStep = useCallback(() => {
    setSubPct(prev => stepBoundedWalk(prev, 25, 90));
  }, []);

  const loop = useAutonomousLoop({ id: 183, interval: [1950, 3050], onStep });
  const sink = Math.round(((subPct - 20) / 70) * 18);

  return (
    <SpecimenCell
      id={183}
      label="Buoyancy"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="buoy-tank">
        <div
          className="buoy-cube"
          style={{
            transform: `translateY(${sink}px)`,
            transition: `transform ${0.45 * loop.speedMul}s cubic-bezier(0.22, 1.25, 0.36, 1)`
          }}
        >
          {subPct}%
        </div>
        <div className="buoy-water" />
      </div>
    </SpecimenCell>
  );
};

/* ==================== 184. THERMAL GLOW ==================== */
export const Cell184ThermalGlow: React.FC = () => {
  const [degC, setDegC] = useState(480);

  const onStep = useCallback(() => {
    setDegC(prev => stepBoundedWalk(Math.round(prev / 10), 14, 96) * 10);
  }, []);

  const loop = useAutonomousLoop({ id: 184, interval: [1850, 2950], onStep });
  const ratio = Math.min(1, degC / 1000);
  const billetFill = `hsl(${Math.round(8 + ratio * 34)}, ${Math.round(42 + ratio * 48)}%, ${Math.round(26 + ratio * 30)}%)`;

  return (
    <SpecimenCell
      id={184}
      label="Thermal °C"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 88 38" width="84" height="36" className="spec-svg" aria-hidden="true">
          <rect x="8" y="6" width="72" height="26" rx="6" fill={billetFill} stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="13" y="10" width="62" height="4" rx="2" fill="var(--cell-bg)" fillOpacity={0.18 + ratio * 0.28} />
          <text x="44" y="26.5" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--dark-card-ink)">
            {degC}°C
          </text>
        </svg>
        <span className="spec-sub">{degC >= 700 ? 'incandescent' : degC >= 400 ? 'cherry red' : 'tempering'}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 185. CRYSTAL FACETS ==================== */
export const Cell185CrystalNodes: React.FC = () => {
  const [facets, setFacets] = useState(6);

  const onStep = useCallback(() => {
    setFacets(prev => stepBoundedWalk(prev, 4, 9));
  }, []);

  const loop = useAutonomousLoop({ id: 185, interval: [1900, 3000], onStep });
  const outer = computePolygonPoints(facets, 30, 26, 20);
  const inner = computePolygonPoints(facets, 30, 26, 10);

  return (
    <SpecimenCell
      id={185}
      label="Crystal Facets"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 60 52" width="54" height="44" aria-hidden="true">
          <polygon points={outer} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
          <polygon points={inner} fill="none" stroke="var(--ink)" strokeWidth="1.2" opacity="0.6" />
        </svg>
        <span className="gauge-val">{facets} facets</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 186. RAIN GAUGE ==================== */
export const Cell186RainGauge: React.FC = () => {
  const [mm, setMm] = useState(24);

  const onStep = useCallback(() => {
    setMm(prev => (prev >= 56 ? 8 : prev + randInt(6, 12)));
  }, []);

  const loop = useAutonomousLoop({ id: 186, interval: [1750, 2750], onStep });
  const fillPct = Math.round((mm / 60) * 100);

  return (
    <SpecimenCell
      id={186}
      label="Rain mm"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="rain-row">
        <div className="rain-tube" aria-hidden="true">
          <div className="rain-fill" style={{ height: `${fillPct}%` }} />
        </div>
        <span className="num-main" style={{ fontSize: '1.25rem' }}>{mm}mm</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 187. SOLAR ELEVATION ==================== */
export const Cell187SolarAngle: React.FC = () => {
  const [deg, setDeg] = useState(48);

  const onStep = useCallback(() => {
    setDeg(prev => stepBoundedWalk(prev, 15, 85));
  }, []);

  const loop = useAutonomousLoop({ id: 187, interval: [1950, 3100], onStep });
  const rad = (deg * Math.PI) / 180;
  const sx = 44 - 28 * Math.cos(rad);
  const sy = 40 - 28 * Math.sin(rad);

  return (
    <SpecimenCell
      id={187}
      label="Solar Angle"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 88 46" width="84" height="42" aria-hidden="true">
          <line x1="8" y1="40" x2="80" y2="40" stroke="var(--line)" strokeWidth="1.8" />
          <line x1="44" y1="40" x2={sx.toFixed(1)} y2={sy.toFixed(1)} stroke="var(--accent-2)" strokeWidth="1" strokeDasharray="2 2" opacity="0.7" />
          <path d="M 16 40 A 28 28 0 0 1 72 40" fill="none" stroke="var(--track)" strokeDasharray="3 3" strokeWidth="1.5" />
          <circle cx={sx.toFixed(1)} cy={sy.toFixed(1)} r="8.5" fill="var(--accent-soft)" />
          <circle cx={sx.toFixed(1)} cy={sy.toFixed(1)} r="4.8" fill="var(--accent-2)" />
        </svg>
        <span className="gauge-val">{deg}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 188. ECHO RANGE ==================== */
export const Cell188SoundEcho: React.FC = () => {
  const [meters, setMeters] = useState(340);

  const onStep = useCallback(() => {
    setMeters(prev => stepBoundedWalk(Math.round(prev / 10), 12, 68) * 10);
  }, []);

  const loop = useAutonomousLoop({ id: 188, interval: [1850, 2900], onStep });
  const span = 12 + ((meters - 120) / 560) * 28;

  return (
    <SpecimenCell
      id={188}
      label="Echo Range"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 80 42" width="76" height="38" aria-hidden="true">
          <line x1="18" y1="21" x2={Math.round(28 + span)} y2="21" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="18" cy="21" r="4.2" fill="var(--ink)" />
          <path d="M 28 13 A 12 12 0 0 1 28 29" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <path d="M 38 8 A 20 20 0 0 1 38 34" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" opacity="0.65" />
          <path d="M 48 4 A 28 28 0 0 1 48 38" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
          <line x1={Math.round(28 + span)} y1="10" x2={Math.round(28 + span)} y2="32" stroke="var(--accent-2)" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span className="gauge-val">{meters} m</span>
      </div>
    </SpecimenCell>
  );
};
