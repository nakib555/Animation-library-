import React, { useCallback, useRef, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop,
  useRafAnimation } from '../../hooks/useAutonomousLoop';
import { easeOutCubic,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 61. VU METER ==================== */
export const Cell61VUMeter: React.FC = () => {
  const [db, setDb] = useState(74);
  const valRef = useRef(74);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 18, 98);
    valRef.current = to;
    animate(420, speedRef.current, t => {
      setDb(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 61, interval: [1100, 1900], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={61}
      label="VU Meter"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div className="vu-bars" aria-hidden="true">
          {[22, 40, 58, 76, 90].map((threshold, i) => {
            const level = Math.max(0, Math.min(100, ((db - (threshold - 22)) / 22) * 100));
            const color = i >= 4 ? 'var(--accent)' : i === 3 ? 'var(--accent-2)' : 'var(--green)';
            return (
              <div key={i} className="vu-seg">
                <div className="vu-seg-fill" style={{ height: `${level}%`, background: color }} />
              </div>
            );
          })}
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--ink)' }}>
          {Math.round(db)} dB
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 62. THERMOMETER ==================== */
export const Cell62Thermometer: React.FC = () => {
  const [temp, setTemp] = useState(24);
  const valRef = useRef(24);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 5, 42);
    valRef.current = to;
    animate(680, speedRef.current, t => {
      setTemp(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 62, interval: [2200, 3400], onStep });
  speedRef.current = loop.speedMul;

  const pct = Math.max(0.1, Math.min(1, temp / 45));
  const fillH = 38 * pct;

  return (
    <SpecimenCell
      id={62}
      label="Thermometer"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        <svg className="no-svg-trans" viewBox="0 0 34 66" style={{ width: 32, height: 62 }} aria-hidden="true">
          <rect x="12" y="5" width="8" height="44" rx="4" fill="var(--track)" stroke="var(--cell-border)" strokeWidth="1.2" />
          {[12, 20, 28, 36, 42].map((y, i) => (
            <line
              key={i}
              x1="4"
              y1={y}
              x2={i % 2 === 0 ? 10 : 8}
              y2={y}
              stroke="var(--muted)"
              strokeWidth={i % 2 === 0 ? '1.3' : '1'}
              strokeOpacity="0.7"
            />
          ))}
          <rect x="14" y={46 - fillH} width="4" height={fillH + 4} rx="2" fill="var(--accent)" />
          <circle cx="16" cy="52" r="8" fill="var(--accent)" stroke="var(--cell-border)" strokeWidth="1.2" />
          <circle cx="14.5" cy="50.5" r="2.2" fill="var(--cell-bg)" fillOpacity="0.45" />
        </svg>
        <div className="num-main" style={{ fontSize: '1.35rem' }}>
          {Math.round(temp)}°
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 63. COMPASS BEARING ==================== */
export const Cell63CompassBearing: React.FC = () => {
  const [deg, setDeg] = useState(45);
  const valRef = useRef(45);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 0, 355);
    valRef.current = to;
    animate(740, speedRef.current, t => {
      setDeg(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 63, interval: [2200, 3400], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={63}
      label="Compass"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg className="no-svg-trans" viewBox="0 0 60 60" style={{ width: 52, height: 52 }} aria-hidden="true">
          <circle cx="30" cy="30" r="26" fill="none" stroke="var(--cell-border)" strokeWidth="2" />
          <circle cx="30" cy="30" r="21" fill="none" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 3" />
          <g stroke="var(--muted)" strokeOpacity="0.65" strokeWidth="1.1">
            {Array.from({ length: 8 }, (_, i) => {
              const a = (i * Math.PI) / 4;
              return (
                <line
                  key={i}
                  x1={(30 + 23 * Math.cos(a)).toFixed(1)}
                  y1={(30 + 23 * Math.sin(a)).toFixed(1)}
                  x2={(30 + 25.5 * Math.cos(a)).toFixed(1)}
                  y2={(30 + 25.5 * Math.sin(a)).toFixed(1)}
                />
              );
            })}
          </g>
          <text x="30" y="12" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="var(--accent)">N</text>
          <text x="48" y="32.2" textAnchor="middle" fontSize="5.5" fontWeight="700" fill="var(--muted)">E</text>
          <text x="30" y="51" textAnchor="middle" fontSize="5.5" fontWeight="700" fill="var(--muted)">S</text>
          <text x="12" y="32.2" textAnchor="middle" fontSize="5.5" fontWeight="700" fill="var(--muted)">W</text>
          <g transform={`rotate(${deg.toFixed(1)} 30 30)`}>
            <polygon points="30,13 33.8,30 26.2,30" fill="var(--accent)" />
            <polygon points="30,47 33.8,30 26.2,30" fill="var(--muted)" opacity="0.5" />
          </g>
          <circle cx="30" cy="30" r="2.8" fill="var(--ink)" />
        </svg>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.92rem', fontWeight: 700, color: 'var(--ink)' }}>
          {String(Math.round(deg)).padStart(3, '0')}°
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 64. BATTERY CHARGE ==================== */
export const Cell64BatteryCharge: React.FC = () => {
  const [pct, setPct] = useState(82);
  const valRef = useRef(82);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = from >= 90 ? 18 : Math.min(100, from + 24);
    valRef.current = to;
    animate(620, speedRef.current, t => {
      setPct(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 64, interval: [1800, 2900], onStep });
  speedRef.current = loop.speedMul;

  const fillColor = pct < 25 ? 'var(--accent)' : 'var(--green)';

  return (
    <SpecimenCell
      id={64}
      label="Battery"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <svg className="no-svg-trans" viewBox="0 0 74 34" style={{ width: 68, height: 32 }} aria-hidden="true">
          <rect x="4" y="4" width="60" height="26" rx="5" fill="none" stroke="var(--ink)" strokeWidth="2.2" />
          <rect x="66" y="11" width="4" height="12" rx="1.5" fill="var(--ink)" />
          <rect
            x="8"
            y="8"
            width={Math.max(4, (52 * pct) / 100)}
            height="18"
            rx="2.5"
            fill={fillColor}
          />
        </svg>
        <span style={{ fontSize: '0.86rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums', color: 'var(--ink)' }}>
          {Math.round(pct)}%
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 65. SIGNAL BARS ==================== */
export const Cell65SignalBars: React.FC = () => {
  const [bars, setBars] = useState(4);

  const onStep = useCallback(() => {
    setBars(prev => stepBoundedWalk(prev, 1, 5));
  }, []);

  const loop = useAutonomousLoop({ id: 65, interval: [1700, 2800], onStep });

  return (
    <SpecimenCell
      id={65}
      label="Signal Bars"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 10 }}>
        <div className="signal-bars" aria-hidden="true">
          {[10, 16, 22, 29, 36].map((h, i) => (
            <span
              key={i}
              className={`sig-bar${i < bars ? ' lit' : ''}`}
              style={{ height: `${h}px` }}
            />
          ))}
        </div>
        <span className="num-main" style={{ fontSize: '1.3rem', lineHeight: 1 }}>
          {bars}/5
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 66. DUAL BALANCE ==================== */
export const Cell66DualBalance: React.FC = () => {
  const [offset, setOffset] = useState(28);
  const valRef = useRef(28);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, -48, 48);
    valRef.current = to;
    animate(540, speedRef.current, t => {
      setOffset(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 66, interval: [2000, 3100], onStep });
  speedRef.current = loop.speedMul;

  const leftPct = offset >= 0 ? 50 : 50 + offset;
  const widthPct = Math.abs(offset);

  return (
    <SpecimenCell
      id={66}
      label="Dual Balance"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: '100%' }}>
        <span className="num-main" style={{ fontSize: '1.25rem' }}>
          {offset > 0 ? `+${Math.round(offset)}` : Math.round(offset)}
        </span>
        <div className="dual-track">
          <div className="dual-mid" />
          <div
            className="dual-fill"
            style={{ left: `${leftPct.toFixed(1)}%`, width: `${widthPct.toFixed(1)}%` }}
          />
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 67. SEGMENTED ARC ==================== */
export const Cell67SegmentedArc: React.FC = () => {
  const [segs, setSegs] = useState(7);

  const onStep = useCallback(() => {
    setSegs(prev => stepBoundedWalk(prev, 1, 10));
  }, []);

  const loop = useAutonomousLoop({ id: 67, interval: [1800, 2900], onStep });

  return (
    <SpecimenCell
      id={67}
      label="Radial Arc"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg viewBox="0 0 100 66" style={{ width: 96, height: 62 }} aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => {
          const angle = Math.PI - (i / 9) * Math.PI;
          const x1 = 50 + 28 * Math.cos(angle);
          const y1 = 54 - 28 * Math.sin(angle);
          const x2 = 50 + 38 * Math.cos(angle);
          const y2 = 54 - 38 * Math.sin(angle);
          const lit = i < segs;
          return (
            <line
              key={i}
              x1={x1.toFixed(1)}
              y1={y1.toFixed(1)}
              x2={x2.toFixed(1)}
              y2={y2.toFixed(1)}
              stroke={lit ? 'var(--accent)' : 'var(--track)'}
              strokeWidth="4.2"
              strokeLinecap="round"
              style={{ transition: 'stroke 0.2s ease' }}
            />
          );
        })}
        <text x="50" y="53" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--ink)">
          {segs * 10}
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 68. SPEEDOMETER ==================== */
export const Cell68Speedometer: React.FC = () => {
  const [mph, setMph] = useState(68);
  const valRef = useRef(68);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 15, 138);
    valRef.current = to;
    animate(720, speedRef.current, t => {
      setMph(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 68, interval: [1900, 3100], onStep });
  speedRef.current = loop.speedMul;

  const angle = -120 + (mph / 140) * 240;

  return (
    <SpecimenCell
      id={68}
      label="Speedometer"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg className="no-svg-trans" viewBox="0 0 84 72" style={{ width: 78, height: 68 }} aria-hidden="true">
        <path
          d="M 14 54 A 32 32 0 1 1 70 54"
          fill="none"
          stroke="var(--track)"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 14 54 A 32 32 0 1 1 70 54"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="134"
          strokeDashoffset={(134 * (1 - Math.min(1, mph / 140))).toFixed(1)}
          strokeOpacity="0.85"
        />
        <g stroke="var(--muted)" strokeOpacity="0.65" strokeWidth="1.2">
          {Array.from({ length: 9 }, (_, i) => {
            const rad = ((-210 + (i / 8) * 240) * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={(42 + 23 * Math.cos(rad)).toFixed(1)}
                y1={(40 + 23 * Math.sin(rad)).toFixed(1)}
                x2={(42 + 27 * Math.cos(rad)).toFixed(1)}
                y2={(40 + 27 * Math.sin(rad)).toFixed(1)}
              />
            );
          })}
        </g>
        <g transform={`rotate(${angle.toFixed(1)} 42 40)`}>
          <line x1="42" y1="40" x2="42" y2="15" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <circle cx="42" cy="40" r="3.6" fill="var(--accent)" />
        <text x="42" y="64" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="var(--ink)" fontFamily="var(--font-mono)">
          {Math.round(mph)} km/h
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 69. DEPTH SONAR ==================== */
export const Cell69DepthSonar: React.FC = () => {
  const [depth, setDepth] = useState(420);
  const [sweep, setSweep] = useState(0);
  const valRef = useRef(420);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 80, 980);
    valRef.current = to;
    animate(760, speedRef.current, t => {
      setDepth(from + (to - from) * easeOutCubic(t));
      setSweep(t * 360);
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 69, interval: [2100, 3200], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={69}
      label="Depth Sonar"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg className="no-svg-trans" viewBox="0 0 60 60" style={{ width: 52, height: 52 }} aria-hidden="true">
          <circle cx="30" cy="30" r="26" fill="var(--dark-card)" stroke="var(--cell-border)" strokeWidth="1.5" />
          <circle cx="30" cy="30" r="17" fill="none" stroke="var(--green)" strokeOpacity="0.35" strokeWidth="1" />
          <circle cx="30" cy="30" r="9" fill="none" stroke="var(--green)" strokeOpacity="0.35" strokeWidth="1" />
          <g transform={`rotate(${sweep.toFixed(1)} 30 30)`}>
            <line x1="30" y1="30" x2="30" y2="5" stroke="var(--green)" strokeWidth="2" />
          </g>
          <circle cx="40" cy="20" r="2.2" fill="var(--accent)" />
        </svg>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 700, color: 'var(--ink)' }}>
          {Math.round(depth)}m
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 70. PRESSURE DIAL ==================== */
export const Cell70PressureDial: React.FC = () => {
  const [psi, setPsi] = useState(32);
  const valRef = useRef(32);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 12, 60);
    valRef.current = to;
    animate(620, speedRef.current, t => {
      setPsi(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 70, interval: [2000, 3200], onStep });
  speedRef.current = loop.speedMul;

  const angle = -110 + ((psi - 10) / 50) * 220;

  return (
    <SpecimenCell
      id={70}
      label="Pressure PSI"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg className="no-svg-trans" viewBox="0 0 74 70" style={{ width: 68, height: 64 }} aria-hidden="true">
        <circle cx="37" cy="35" r="26" fill="var(--track)" stroke="var(--ink)" strokeWidth="2.2" />
        <g stroke="var(--muted)" strokeOpacity="0.65" strokeWidth="1.2">
          {Array.from({ length: 9 }, (_, i) => {
            const rad = ((-200 + (i / 8) * 220) * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={(37 + 19 * Math.cos(rad)).toFixed(1)}
                y1={(35 + 19 * Math.sin(rad)).toFixed(1)}
                x2={(37 + 23.5 * Math.cos(rad)).toFixed(1)}
                y2={(35 + 23.5 * Math.sin(rad)).toFixed(1)}
                stroke={i >= 7 ? 'var(--accent)' : undefined}
              />
            );
          })}
        </g>
        <g transform={`rotate(${angle.toFixed(1)} 37 35)`}>
          <line x1="37" y1="35" x2="37" y2="14" stroke="var(--accent)" strokeWidth="2.3" strokeLinecap="round" />
        </g>
        <circle cx="37" cy="35" r="3.2" fill="var(--ink)" />
        <text x="37" y="54" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--ink)" fontFamily="var(--font-mono)">
          {Math.round(psi)} PSI
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 71. CLOCK HANDS ==================== */
export const Cell71ClockHands: React.FC = () => {
  const [mins, setMins] = useState(550); // 09:10
  const valRef = useRef(550);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = (from + 35) % 720;
    const diff = to > from ? to - from : 35;
    valRef.current = from + diff;
    animate(680, speedRef.current, t => {
      setMins((from + diff * easeOutCubic(t)) % 720);
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 71, interval: [2100, 3300], onStep });
  speedRef.current = loop.speedMul;

  const h = Math.floor(mins / 60) || 12;
  const m = Math.floor(mins % 60);
  const hourDeg = (mins / 720) * 360;
  const minDeg = ((mins % 60) / 60) * 360;

  return (
    <SpecimenCell
      id={71}
      label="Clock Time"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg className="no-svg-trans" viewBox="0 0 60 60" style={{ width: 50, height: 50 }} aria-hidden="true">
          <circle cx="30" cy="30" r="25" fill="none" stroke="var(--ink)" strokeWidth="2.2" />
          <g stroke="var(--muted)" strokeOpacity="0.65" strokeWidth="1.2">
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
              const major = i % 3 === 0;
              return (
                <line
                  key={i}
                  x1={(30 + (major ? 19 : 21) * Math.cos(a)).toFixed(1)}
                  y1={(30 + (major ? 19 : 21) * Math.sin(a)).toFixed(1)}
                  x2={(30 + 23.5 * Math.cos(a)).toFixed(1)}
                  y2={(30 + 23.5 * Math.sin(a)).toFixed(1)}
                  strokeWidth={major ? '1.6' : '1'}
                />
              );
            })}
          </g>
          <g transform={`rotate(${hourDeg.toFixed(1)} 30 30)`}>
            <line x1="30" y1="30" x2="30" y2="16" stroke="var(--ink)" strokeWidth="2.8" strokeLinecap="round" />
          </g>
          <g transform={`rotate(${minDeg.toFixed(1)} 30 30)`}>
            <line x1="30" y1="30" x2="30" y2="11" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
          </g>
          <circle cx="30" cy="30" r="2.4" fill="var(--ink)" />
        </svg>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.86rem', fontWeight: 700, color: 'var(--ink)' }}>
          {String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 72. VERNIER CALIPER ==================== */
export const Cell72VernierCaliper: React.FC = () => {
  const [mm, setMm] = useState(18.4);
  const valRef = useRef(18.4);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = Number((10 + Math.random() * 28).toFixed(1));
    valRef.current = to;
    animate(680, speedRef.current, t => {
      setMm(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 72, interval: [2200, 3400], onStep });
  speedRef.current = loop.speedMul;

  const jawX = 16 + ((mm - 10) / 30) * 58;

  return (
    <SpecimenCell
      id={72}
      label="Caliper mm"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, width: '100%' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.96rem', fontWeight: 700, color: 'var(--ink)' }}>
          {mm.toFixed(1)} <small style={{ color: 'var(--muted)', fontSize: '0.68rem' }}>mm</small>
        </span>
        <svg className="no-svg-trans" viewBox="0 0 100 32" style={{ width: 96, height: 30 }} aria-hidden="true">
          <rect x="6" y="8" width="88" height="7" rx="1.5" fill="var(--track)" stroke="var(--cell-border)" strokeWidth="1" />
          <g stroke="var(--muted)" strokeOpacity="0.65" strokeWidth="0.9">
            {Array.from({ length: 14 }, (_, i) => {
              const x = 14 + i * 5.8;
              return <line key={i} x1={x.toFixed(1)} y1="8" x2={x.toFixed(1)} y2={i % 5 === 0 ? '13.5' : '11.5'} />;
            })}
          </g>
          <path d="M 6 4 L 12 4 L 12 28 L 6 20 Z" fill="var(--ink)" />
          <g transform={`translate(${jawX.toFixed(1)}, 0)`}>
            <rect x="-4" y="6" width="18" height="11" rx="1.5" fill="var(--accent)" />
            <path d="M 0 17 L 6 17 L 0 28 Z" fill="var(--accent)" />
          </g>
        </svg>
      </div>
    </SpecimenCell>
  );
};
