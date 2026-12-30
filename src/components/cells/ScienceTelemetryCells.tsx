import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 126. RADAR SWEEP ==================== */
export const Cell126RadarSweep: React.FC = () => {
  const [blips, setBlips] = useState(3);
  const [rot, setRot] = useState(45);

  const onStep = useCallback(() => {
    setBlips(prev => stepBoundedWalk(prev, 1, 6));
    setRot(prev => prev + 115);
  }, []);

  const loop = useAutonomousLoop({ id: 126, interval: [1800, 2800], onStep });
  const blipCoords = [
    [28, 28],
    [52, 24],
    [55, 50],
    [25, 49],
    [40, 19],
    [34, 58]
  ];

  return (
    <SpecimenCell
      id={126}
      label="Radar Contacts"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="radar-wrap">
        <svg viewBox="0 0 80 80" width="66" height="66" aria-hidden="true">
          <circle cx="40" cy="40" r="32" fill="var(--dark-card)" stroke="var(--line)" strokeWidth="1.5" />
          <circle cx="40" cy="40" r="20" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
          <g style={{ transform: `rotate(${rot}deg)`, transformOrigin: '40px 40px', transition: `transform ${0.65 * loop.speedMul}s linear` }}>
            <line x1="40" y1="40" x2="40" y2="9" stroke="var(--green)" strokeWidth="2" strokeLinecap="round" />
          </g>
          {blipCoords.slice(0, blips).map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.8" fill="var(--accent)" />
          ))}
        </svg>
        <span className="roman-sub">{blips} echoes</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 127. SEISMIC GRAPH ==================== */
export const Cell127SeismicGraph: React.FC = () => {
  const [mag, setMag] = useState(3.4);

  const onStep = useCallback(() => {
    setMag(prev => Number((stepBoundedWalk(Math.round(prev * 10), 18, 74) / 10).toFixed(1)));
  }, []);

  const loop = useAutonomousLoop({ id: 127, interval: [1750, 2800], onStep });
  const amp = Math.min(20, mag * 2.7);
  const path = `M 4 24 L 22 24 L 28 ${24 - amp * 0.6} L 34 ${24 + amp * 0.8} L 42 ${24 - amp} L 50 ${24 + amp * 0.9} L 58 ${24 - amp * 0.5} L 66 24 L 96 24`;

  return (
    <SpecimenCell
      id={127}
      label="Seismic Mag"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap" style={{ width: '92%' }}>
        <svg viewBox="0 0 100 48" width="96" height="44" aria-hidden="true">
          <path d={path} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <span className="gauge-val">{mag.toFixed(1)} M</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 128. HEARTBEAT BPM ==================== */
export const Cell128HeartbeatBPM: React.FC = () => {
  const [bpm, setBpm] = useState(72);

  const onStep = useCallback(() => {
    setBpm(prev => stepBoundedWalk(prev, 58, 124));
  }, []);

  const loop = useAutonomousLoop({ id: 128, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell
      id={128}
      label="Heart Rate"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 100 36" width="94" height="32" aria-hidden="true">
          <polyline
            points="4,22 24,22 32,16 38,26 46,6 54,30 61,20 96,20"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="gauge-val">{bpm} BPM</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 129. GEIGER CPM ==================== */
export const Cell129GeigerCPM: React.FC = () => {
  const [cpm, setCpm] = useState(34);

  const onStep = useCallback(() => {
    setCpm(prev => stepBoundedWalk(prev, 14, 96));
  }, []);

  const loop = useAutonomousLoop({ id: 129, interval: [1300, 2200], onStep });
  const deg = -55 + (cpm / 100) * 110;

  return (
    <SpecimenCell
      id={129}
      label="Geiger CPM"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 80 48" width="76" height="44" aria-hidden="true">
          <path d="M 10 42 A 30 30 0 0 1 70 42" fill="none" stroke="var(--track)" strokeWidth="5" strokeLinecap="round" />
          <g style={{ transform: `rotate(${deg}deg)`, transformOrigin: '40px 42px', transition: 'transform 0.25s ease' }}>
            <line x1="40" y1="42" x2="40" y2="15" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <circle cx="40" cy="42" r="3.5" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{cpm} CPM</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 130. PH SCALE ==================== */
export const Cell130PhScale: React.FC = () => {
  const [ph, setPh] = useState(7.0);

  const onStep = useCallback(() => {
    setPh(prev => Number((stepBoundedWalk(Math.round(prev * 10), 15, 130) / 10).toFixed(1)));
  }, []);

  const loop = useAutonomousLoop({ id: 130, interval: [1950, 3050], onStep });
  const pct = ((ph - 1) / 13) * 100;

  return (
    <SpecimenCell
      id={130}
      label="pH Scale"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="math-bar-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem' }}>pH {ph.toFixed(1)}</div>
        <div className="ph-track">
          <div className="ph-marker" style={{ left: `${pct}%` }} />
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 131. LUX METER ==================== */
export const Cell131LuxMeter: React.FC = () => {
  const [lux, setLux] = useState(420);

  const onStep = useCallback(() => {
    setLux(prev => stepBoundedWalk(prev, 80, 980));
  }, []);

  const loop = useAutonomousLoop({ id: 131, interval: [1900, 3000], onStep });
  const rayLen = 8 + (lux / 1000) * 12;

  return (
    <SpecimenCell
      id={131}
      label="Lux Meter"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 64 52" width="54" height="44" aria-hidden="true">
          <circle cx="32" cy="26" r="8" fill="var(--accent-2)" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map(deg => {
            const rad = (deg * Math.PI) / 180;
            const x1 = 32 + 12 * Math.cos(rad);
            const y1 = 26 + 12 * Math.sin(rad);
            const x2 = 32 + (12 + rayLen) * Math.cos(rad);
            const y2 = 26 + (12 + rayLen) * Math.sin(rad);
            return (
              <line
                key={deg}
                x1={x1.toFixed(1)}
                y1={y1.toFixed(1)}
                x2={x2.toFixed(1)}
                y2={y2.toFixed(1)}
                stroke="var(--ink)"
                strokeWidth="2"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        <span className="gauge-val">{lux} lx</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 132. ACOUSTIC SPEAKER SPL ==================== */
export const Cell132DecibelArc: React.FC = () => {
  const [db, setDb] = useState(68);

  const onStep = useCallback(() => {
    setDb(prev => stepBoundedWalk(prev, 32, 108));
  }, []);

  const loop = useAutonomousLoop({ id: 132, interval: [1450, 2350], onStep });
  const coneR = 9 + Math.round(((db - 30) / 80) * 10);

  return (
    <SpecimenCell
      id={132}
      label="Acoustic dB"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: '8px' }}>
        <svg viewBox="0 0 54 54" width="48" height="48" aria-hidden="true">
          <circle cx="27" cy="27" r="22" fill="var(--dark-card)" stroke="var(--cell-border)" strokeWidth="2" />
          <circle
            cx="27"
            cy="27"
            r="19"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.5"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transform: `scale(${(coneR / 19).toFixed(3)})`,
              transition: `transform ${0.25 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          />
          <circle cx="27" cy="27" r="5" fill="var(--accent-2)" />
        </svg>
        <span className="gauge-val" style={{ marginTop: 0 }}>{db} dB</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 133. WIND ANEMOMETER ==================== */
export const Cell133WindKnots: React.FC = () => {
  const [knots, setKnots] = useState(18);
  const [spin, setSpin] = useState(0);

  const onStep = useCallback(() => {
    const next = stepBoundedWalk(knots, 6, 48);
    setKnots(next);
    setSpin(prev => prev + next * 12);
  }, [knots]);

  const loop = useAutonomousLoop({ id: 133, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell
      id={133}
      label="Wind Speed"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 64 56" width="54" height="46" aria-hidden="true">
          <g style={{ transform: `rotate(${spin}deg)`, transformOrigin: '32px 28px', transition: `transform ${0.75 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)` }}>
            {[0, 120, 240].map(deg => {
              const rad = (deg * Math.PI) / 180;
              const x = 32 + 17 * Math.cos(rad);
              const y = 28 + 17 * Math.sin(rad);
              return (
                <g key={deg}>
                  <line x1="32" y1="28" x2={x.toFixed(1)} y2={y.toFixed(1)} stroke="var(--ink)" strokeWidth="2" />
                  <circle cx={x.toFixed(1)} cy={y.toFixed(1)} r="4" fill="var(--accent)" />
                </g>
              );
            })}
          </g>
          <circle cx="32" cy="28" r="3" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{knots} kt</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 134. PITCH HORIZON ==================== */
export const Cell134Altimeter: React.FC = () => {
  const [pitch, setPitch] = useState(12);

  const onStep = useCallback(() => {
    setPitch(prev => stepBoundedWalk(prev, -28, 28));
  }, []);

  const loop = useAutonomousLoop({ id: 134, interval: [1950, 3050], onStep });

  return (
    <SpecimenCell
      id={134}
      label="Pitch Bank"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <div className="horizon-ball" aria-hidden="true">
          <div
            className="horizon-sky"
            style={{
              transform: `rotate(${pitch}deg)`,
              transition: `transform ${0.45 * loop.speedMul}s ease`
            }}
          />
          <span className="horizon-wing" />
        </div>
        <span className="gauge-val">{pitch > 0 ? `+${pitch}°` : `${pitch}°`}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 135. MACH CONE ==================== */
export const Cell135MachCone: React.FC = () => {
  const [mach, setMach] = useState(1.4);

  const onStep = useCallback(() => {
    setMach(prev => Number((stepBoundedWalk(Math.round(prev * 10), 11, 32) / 10).toFixed(1)));
  }, []);

  const loop = useAutonomousLoop({ id: 135, interval: [1900, 2950], onStep });
  const spread = Math.max(8, Math.round(36 / mach));

  return (
    <SpecimenCell
      id={135}
      label="Mach Cone"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 90 50" width="84" height="44" aria-hidden="true">
          <polygon points={`76,25 14,${25 - spread} 14,${25 + spread}`} fill="var(--accent-soft)" />
          <polyline
            points={`14,${25 - spread} 76,25 14,${25 + spread}`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="76" cy="25" r="3" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">M {mach.toFixed(1)}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 136. KELVIN COLOR TEMP ==================== */
export const Cell136KelvinTemp: React.FC = () => {
  const [kelvin, setKelvin] = useState(3200);

  const onStep = useCallback(() => {
    setKelvin(prev => stepBoundedWalk(Math.round(prev / 100), 20, 68) * 100);
  }, []);

  const loop = useAutonomousLoop({ id: 136, interval: [1950, 3050], onStep });
  const ratio = Math.max(0, Math.min(1, (kelvin - 2000) / 4800));
  const hue = Math.round(28 + ratio * 175);
  const swatch = `hsl(${hue}, 82%, ${Math.round(58 + ratio * 22)}%)`;

  return (
    <SpecimenCell
      id={136}
      label="Kelvin Temp"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <span className="kelvin-orb" style={{ background: swatch }} aria-hidden="true" />
        <span className="gauge-val">{kelvin}K</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 137. DOPPLER SHIFT ==================== */
export const Cell137DopplerShift: React.FC = () => {
  const [hz, setHz] = useState(440);

  const onStep = useCallback(() => {
    setHz(prev => stepBoundedWalk(prev, 310, 690));
  }, []);

  const loop = useAutonomousLoop({ id: 137, interval: [1850, 2900], onStep });
  const shift = ((hz - 500) / 200) * 6;

  return (
    <SpecimenCell
      id={137}
      label="Doppler Hz"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 90 48" width="84" height="44" aria-hidden="true">
          <circle cx="45" cy="24" r="18" fill="none" stroke="var(--track)" strokeWidth="1.8" />
          <circle cx={(45 + shift * 0.6).toFixed(1)} cy="24" r="12" fill="none" stroke="var(--muted)" strokeWidth="1.8" />
          <circle cx={(45 + shift).toFixed(1)} cy="24" r="6" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{hz} Hz</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 138. ISOTOPE CLUSTER HALF-LIFE ==================== */
export const Cell138HalfLife: React.FC = () => {
  const [activeCount, setActiveCount] = useState(16);

  const onStep = useCallback(() => {
    setActiveCount(prev => (prev <= 1 ? 16 : Math.floor(prev / 2)));
  }, []);

  const loop = useAutonomousLoop({ id: 138, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell
      id={138}
      label="Isotope Decay"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 76 48" width="72" height="44" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => {
            const ang = (i / 16) * Math.PI * 2;
            const rad = i < activeCount ? 6 + (i % 3) * 4.5 : 22;
            const x = 38 + rad * Math.cos(ang);
            const y = 24 + rad * Math.sin(ang) * 0.85;
            return (
              <circle
                key={i}
                cx={x.toFixed(1)}
                cy={y.toFixed(1)}
                r={i < activeCount ? 3 : 1.7}
                fill={i < activeCount ? 'var(--accent)' : 'var(--track)'}
                style={{ transition: 'all 0.35s ease' }}
              />
            );
          })}
        </svg>
        <span className="roman-sub">{activeCount} nuclei</span>
      </div>
    </SpecimenCell>
  );
};
