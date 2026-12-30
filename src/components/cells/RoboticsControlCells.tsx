import React, { useCallback, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { stepBoundedWalk, stepWeightedSeries } from '../../utils/numberMotion';

/* 651. PID Setpoint */
export const Cell651PIDSetpoint: React.FC = () => {
  const [step, setStep] = useState(2);
  const vals = [18, 108, 94, 101, 100];
  const pts = [[6, 26], [26, 4], [48, 16], [70, 10], [96, 12]];
  const onStep = useCallback(() => setStep(s => (s + 1) % vals.length), [vals.length]);
  const loop = useAutonomousLoop({ id: 651, interval: [1100, 1750], onStep });
  const [cx, cy] = pts[step];

  return (
    <SpecimenCell id={651} label="PID Setpoint" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="2" y="2" width="100" height="26" rx="4" fill="var(--track)" opacity="0.28" stroke="var(--line)" strokeWidth="0.9" />
          <line x1="6" y1="12" x2="98" y2="12" stroke="var(--muted)" strokeDasharray="3 2" strokeWidth="1" />
          <rect x="6" y="9" width="92" height="6" fill="var(--accent-soft)" opacity="0.45" />
          <path d="M 6 26 C 16 14 20 3 26 4 C 34 6 40 17 48 16 C 58 14 64 10 70 10 C 82 11 90 12 96 12" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={cx} cy={cy} r="4.5" fill="var(--accent-soft)" style={{ transition: 'cx 0.35s ease, cy 0.35s ease' }} />
          <circle cx={cx} cy={cy} r="2.4" fill="var(--ink)" style={{ transition: 'cx 0.35s ease, cy 0.35s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{vals[step]}</span>
          <span className="spec-sub">SP 100 · {vals[step] > 100 ? `+${vals[step] - 100}` : vals[step] - 100}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 652. Kalman Ellipse */
export const Cell652KalmanEllipse: React.FC = () => {
  const [iter, setIter] = useState(2);
  const onStep = useCallback(() => setIter(i => (i >= 5 ? 1 : i + 1)), []);
  const loop = useAutonomousLoop({ id: 652, interval: [1350, 2150], onStep });
  const r = Math.max(4, 19 - iter * 3);

  return (
    <SpecimenCell id={652} label="Kalman Ellipse" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <line x1="23" y1="3" x2="23" y2="39" stroke="var(--track)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="4" y1="21" x2="42" y2="21" stroke="var(--track)" strokeWidth="1" strokeDasharray="2 2" />
          <ellipse cx="23" cy="21" rx={19} ry={13} fill="none" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <ellipse cx="23" cy="21" rx={r} ry={r * 0.65} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" transform="rotate(-14 23 21)" style={{ transition: 'rx 0.35s ease, ry 0.35s ease' }} />
          <circle cx="20" cy="23" r="1.4" fill="var(--muted)" />
          <circle cx="26" cy="19" r="1.4" fill="var(--muted)" />
          <circle cx="23" cy="21" r="2.5" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">σ {r.toFixed(0)}cm</span>
          <span className="spec-sub">k={iter} update</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 653. IK 2-Link Reach */
export const Cell653IK2LinkReach: React.FC = () => {
  const [ang, setAng] = useState(44);
  const onStep = useCallback(() => setAng(prev => stepBoundedWalk(prev, 18, 82)), []);
  const loop = useAutonomousLoop({ id: 653, interval: [1500, 2350], onStep });
  const r1 = (ang * Math.PI) / 180;
  const ex = 10 + Math.cos(r1) * 18;
  const ey = 33 - Math.sin(r1) * 18;
  const tx = ex + 13;
  const ty = ey + 7;

  return (
    <SpecimenCell id={653} label="IK 2-Link Reach" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <path d="M 10 33 A 26 26 0 0 1 36 16" fill="none" stroke="var(--track)" strokeWidth="1" strokeDasharray="2 2" />
          <rect x="4" y="33" width="12" height="5" rx="1.5" fill="var(--ink)" />
          <line x1="10" y1="33" x2={ex} y2={ey} stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <line x1={ex} y1={ey} x2={tx} y2={ty} stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <circle cx="10" cy="33" r="3" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx={ex} cy={ey} r="2.6" fill="var(--cell-bg)" stroke="var(--accent)" strokeWidth="1.5" style={{ transition: 'all 0.35s ease' }} />
          <circle cx={tx} cy={ty} r="2.6" fill="var(--accent)" style={{ transition: 'all 0.35s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ang}°</span>
          <span className="spec-sub">2-DOF elbow</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 654. LiDAR 360° Scan */
export const Cell654LidarScan: React.FC = () => {
  const [deg, setDeg] = useState(45);
  const onStep = useCallback(() => setDeg(d => (d + 45) % 360), []);
  const loop = useAutonomousLoop({ id: 654, interval: [1000, 1550], onStep });
  const rad = (deg * Math.PI) / 180;
  const x2 = 22 + 16 * Math.cos(rad);
  const y2 = 21 + 16 * Math.sin(rad);

  return (
    <SpecimenCell id={654} label="LiDAR 360° Scan" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="22" cy="21" r="17" fill="var(--track)" opacity="0.22" stroke="var(--line)" strokeWidth="1" />
          <circle cx="22" cy="21" r="11" fill="none" stroke="var(--track)" strokeWidth="1" strokeDasharray="2 2" />
          <line x1="22" y1="4" x2="22" y2="38" stroke="var(--line)" strokeWidth="0.7" />
          <line x1="5" y1="21" x2="39" y2="21" stroke="var(--line)" strokeWidth="0.7" />
          <path d={`M 22 21 L ${22 + 16 * Math.cos(rad - 0.5)} ${21 + 16 * Math.sin(rad - 0.5)} A 16 16 0 0 1 ${x2} ${y2} Z`} fill="var(--accent-soft)" style={{ transition: 'all 0.3s ease' }} />
          <line x1="22" y1="21" x2={x2} y2={y2} stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" style={{ transition: 'all 0.3s ease' }} />
          <circle cx="15" cy="11" r="1.5" fill="var(--ink)" />
          <circle cx="33" cy="16" r="1.5" fill="var(--ink)" />
          <circle cx="27" cy="31" r="1.5" fill="var(--ink)" />
          <circle cx="22" cy="21" r="2.4" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{String(deg).padStart(3, '0')}°</span>
          <span className="spec-sub">10Hz sweep</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 655. Servo PWM µs */
export const Cell655ServoPWM: React.FC = () => {
  const [us, setUs] = useState(1500);
  const onStep = useCallback(() => setUs(prev => stepBoundedWalk(Math.round(prev / 100), 10, 20) * 100), []);
  const loop = useAutonomousLoop({ id: 655, interval: [1450, 2250], onStep });
  const hiW = Math.round(((us - 700) / 1500) * 46);

  return (
    <SpecimenCell id={655} label="Servo PWM µs" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="2" y="2" width="100" height="26" rx="4" fill="var(--track)" opacity="0.25" stroke="var(--line)" strokeWidth="0.9" />
          <line x1="6" y1="22" x2="98" y2="22" stroke="var(--line)" strokeWidth="0.8" />
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={`6,22 14,22 14,8 ${14 + hiW},8 ${14 + hiW},22 98,22`}
            style={{ transition: 'all 0.3s ease' }}
          />
          <line x1="14" y1="5" x2={14 + hiW} y2="5" stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 1" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{us} µs</span>
          <span className="spec-sub">50Hz frame</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 656. Quad Tilt Thrust */
export const Cell656QuadTiltThrust: React.FC = () => {
  const [krpm, setKrpm] = useState(9.4);
  const onStep = useCallback(() => setKrpm(prev => Number((stepBoundedWalk(Math.round(prev * 10), 58, 138) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 656, interval: [1450, 2300], onStep });
  const rBlade = 6 + ((krpm - 5.8) / 8) * 3;

  return (
    <SpecimenCell id={656} label="Quad Tilt Thrust" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <line x1="11" y1="10" x2="35" y2="32" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="35" y1="10" x2="11" y2="32" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="19" y="17" width="8" height="8" rx="2" fill="var(--ink)" />
          {[[11, 10], [35, 10], [11, 32], [35, 32]].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r={rBlade} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="3 1.5" />
              <circle cx={cx} cy={cy} r="2" fill="var(--ink)" />
            </g>
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{krpm.toFixed(1)}k</span>
          <span className="spec-sub">4× rotor RPM</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 657. A* Grid Wave */
export const Cell657AStarGridWave: React.FC = () => {
  const [dist, setDist] = useState(4);
  const onStep = useCallback(() => setDist(d => (d >= 6 ? 1 : d + 1)), []);
  const loop = useAutonomousLoop({ id: 657, interval: [1250, 2000], onStep });

  return (
    <SpecimenCell id={657} label="A* Grid Wave" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => {
            const c = i % 4;
            const r = Math.floor(i / 4);
            const manh = c + r;
            const wall = (c === 1 && r === 2) || (c === 2 && r === 1);
            const fill = wall ? 'var(--ink)' : manh <= dist ? 'var(--accent)' : 'var(--track)';
            const op = wall ? 0.85 : manh === dist ? 1 : manh < dist ? 0.55 : 0.45;
            return <rect key={i} x={4 + c * 9} y={4 + r * 9} width="7.5" height="7.5" rx="1.6" fill={fill} opacity={op} />;
          })}
          <circle cx="7.7" cy="7.7" r="2" fill="var(--cell-bg)" />
          <circle cx="34.7" cy="34.7" r="2" fill="var(--green)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">f={dist}</span>
          <span className="spec-sub">A* frontier</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 658. Microstep 1/16 */
export const Cell658Microstep: React.FC = () => {
  const modes = [1, 2, 4, 8, 16, 32];
  const [idx, setIdx] = useState(4);
  const onStep = useCallback(() => setIdx(i => (i + 1) % modes.length), [modes.length]);
  const loop = useAutonomousLoop({ id: 658, interval: [1500, 2350], onStep });
  const m = modes[idx];

  return (
    <SpecimenCell id={658} label="Microstep 1/16" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 6 24 C 24 24 30 6 52 6 C 74 6 80 24 98 24" fill="none" stroke="var(--track)" strokeWidth="1.2" />
          <path d="M 6 24 L 16 24 L 16 18 L 28 18 L 28 10 L 42 10 L 42 6 L 62 6 L 62 10 L 76 10 L 76 18 L 88 18 L 88 24 L 98 24" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinejoin="round" />
          <circle cx={12 + idx * 14} cy={14} r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">1/{m}</span>
          <span className="spec-sub">{(1.8 / m).toFixed(3)}°/st</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 659. Gripper Force N */
export const Cell659GripperForce: React.FC = () => {
  const [force, setForce] = useState(28);
  const onStep = useCallback(() => setForce(prev => stepBoundedWalk(prev, 8, 64)), []);
  const loop = useAutonomousLoop({ id: 659, interval: [1550, 2400], onStep });
  const gap = Math.max(4, Math.round(18 - (force / 64) * 11));

  return (
    <SpecimenCell id={659} label="Gripper Force N" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <rect x="13" y="4" width="20" height="7" rx="2" fill="var(--ink)" />
          <line x1="8" y1="13" x2="38" y2="13" stroke="var(--line)" strokeWidth="1.6" />
          <path d={`M ${20 - gap / 2} 13 L ${20 - gap / 2} 34 L ${23 - gap / 2} 36`} fill="none" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.35s ease' }} />
          <path d={`M ${26 + gap / 2} 13 L ${26 + gap / 2} 34 L ${23 + gap / 2} 36`} fill="none" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'all 0.35s ease' }} />
          <circle cx="23" cy="27" r="4.5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{force}N</span>
          <span className="spec-sub">jaw clamp</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 660. IMU Quaternion */
export const Cell660IMUQuaternion: React.FC = () => {
  const [roll, setRoll] = useState(-12);
  const onStep = useCallback(() => setRoll(prev => stepBoundedWalk(prev, -28, 28)), []);
  const loop = useAutonomousLoop({ id: 660, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={660} label="IMU Quaternion" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="22" cy="21" r="17" fill="var(--track)" opacity="0.25" stroke="var(--ink)" strokeWidth="1.3" />
          <g transform={`rotate(${roll} 22 21)`} style={{ transition: 'transform 0.35s ease' }}>
            <line x1="7" y1="21" x2="37" y2="21" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
            <line x1="14" y1="15" x2="30" y2="15" stroke="var(--muted)" strokeWidth="1" />
            <line x1="14" y1="27" x2="30" y2="27" stroke="var(--muted)" strokeWidth="1" />
          </g>
          <polygon points="22,6 19,10 25,10" fill="var(--ink)" />
          <circle cx="22" cy="21" r="2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{roll >= 0 ? `+${roll}` : roll}°</span>
          <span className="spec-sub">attitude roll</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 661. Hexapod Gait */
export const Cell661HexapodGait: React.FC = () => {
  const [tripodA, setTripodA] = useState(true);
  const [steps, setSteps] = useState(12);
  const onStep = useCallback(() => {
    setTripodA(t => !t);
    setSteps(s => (s >= 99 ? 1 : s + 1));
  }, []);
  const loop = useAutonomousLoop({ id: 661, interval: [950, 1500], onStep });

  return (
    <SpecimenCell id={661} label="Hexapod Gait" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <rect x="18" y="8" width="10" height="26" rx="4" fill="var(--ink)" />
          {[12, 21, 30].map((y, r) => {
            const onL = (r % 2 === 0) === tripodA;
            const onR = (r % 2 !== 0) === tripodA;
            return (
              <g key={r}>
                <line x1="18" y1={y} x2="8" y2={y + (onL ? -2 : 2)} stroke={onL ? 'var(--accent)' : 'var(--muted)'} strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="7" cy={y + (onL ? -2 : 2)} r="2" fill={onL ? 'var(--accent)' : 'var(--track)'} />
                <line x1="28" y1={y} x2="38" y2={y + (onR ? -2 : 2)} stroke={onR ? 'var(--accent)' : 'var(--muted)'} strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="39" cy={y + (onR ? -2 : 2)} r="2" fill={onR ? 'var(--accent)' : 'var(--track)'} />
              </g>
            );
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">#{steps}</span>
          <span className="spec-sub">{tripodA ? 'tripod A' : 'tripod B'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 662. Wheel Encoder */
export const Cell662WheelEncoder: React.FC = () => {
  const [ticks, setTicks] = useState(1024);
  const onStep = useCallback(() => setTicks(t => (t >= 4096 ? 256 : t + 256)), []);
  const loop = useAutonomousLoop({ id: 662, interval: [1300, 2100], onStep });
  const rot = (ticks / 4096) * 360;

  return (
    <SpecimenCell id={662} label="Wheel Encoder" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <g transform={`rotate(${rot} 21 21)`} style={{ transition: 'transform 0.35s ease' }}>
            <circle cx="21" cy="21" r="16" fill="none" stroke="var(--ink)" strokeWidth="2" />
            <circle cx="21" cy="21" r="11" fill="none" stroke="var(--accent)" strokeWidth="4.5" strokeDasharray="3 3" />
            <circle cx="21" cy="21" r="4" fill="var(--ink)" />
          </g>
          <rect x="33" y="18" width="6" height="6" rx="1" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ticks}</span>
          <span className="spec-sub">quad CPR</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 663. State FSM Node */
export const Cell663StateFSM: React.FC = () => {
  const states = ['IDLE', 'SEEK', 'GRAB', 'HOME'];
  const [idx, setIdx] = useState(1);
  const onStep = useCallback(() => setIdx(i => (i + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 663, interval: [1300, 2050], onStep });
  const pos = [[16, 10], [88, 10], [88, 22], [16, 22]];

  return (
    <SpecimenCell id={663} label="State FSM Node" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="16" y="10" width="72" height="12" rx="4" fill="none" stroke="var(--line)" strokeWidth="1.2" />
          {pos.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={i === idx ? 5.5 : 3.8} fill={i === idx ? 'var(--accent)' : 'var(--cell-bg)'} stroke={i === idx ? 'var(--ink)' : 'var(--muted)'} strokeWidth="1.4" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ color: 'var(--accent)' }}>S{idx}:{states[idx]}</span>
          <span className="spec-sub">4-state</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 664. Ultrasonic Cone */
export const Cell664UltrasonicCone: React.FC = () => {
  const [cm, setCm] = useState(42);
  const onStep = useCallback(() => setCm(prev => stepBoundedWalk(prev, 12, 180)), []);
  const loop = useAutonomousLoop({ id: 664, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={664} label="Ultrasonic Cone" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <rect x="4" y="13" width="6" height="16" rx="1.5" fill="var(--ink)" />
          <path d="M 10 15 L 40 5 L 40 37 L 10 27 Z" fill="var(--accent-soft)" opacity="0.55" />
          <path d="M 17 15 A 12 12 0 0 1 17 27" fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M 24 12 A 18 18 0 0 1 24 30" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" opacity={cm < 120 ? 1 : 0.35} />
          <path d="M 32 9 A 24 24 0 0 1 32 33" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" opacity={cm < 70 ? 1 : 0.25} />
          <line x1="39" y1="7" x2="39" y2="35" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{cm}cm</span>
          <span className="spec-sub">40kHz ping</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 665. SLAM Loop Close */
export const Cell665SLAMLoopClose: React.FC = () => {
  const [err, setErr] = useState(4.2);
  const onStep = useCallback(() => setErr(e => (e <= 0.3 ? 5.6 : Number((e * 0.45).toFixed(1)))), []);
  const loop = useAutonomousLoop({ id: 665, interval: [1450, 2250], onStep });
  const gap = err < 0.6 ? 0 : Math.min(8, err * 1.4);

  return (
    <SpecimenCell id={665} label="SLAM Loop Close" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <path d={`M 12 24 C 6 10 26 6 36 14 C 42 20 34 35 18 33 C 14 32 13 ${26 + gap} 13 ${25 + gap}`} fill="none" stroke={err < 0.6 ? 'var(--green)' : 'var(--accent)'} strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="24" r="2.6" fill="var(--ink)" />
          <circle cx="13" cy={24 + gap} r="2.2" fill={err < 0.6 ? 'var(--green)' : 'var(--accent)'} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: err < 0.6 ? 'var(--green)' : 'var(--ink)' }}>Δ{err.toFixed(1)}m</span>
          <span className="spec-sub">{err < 0.6 ? 'snapped' : 'pose drift'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 666. Torque Ripple Nm */
export const Cell666TorqueRipple: React.FC = () => {
  const [pct, setPct] = useState(3.4);
  const onStep = useCallback(() => setPct(prev => Number((stepBoundedWalk(Math.round(prev * 10), 12, 85) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 666, interval: [1600, 2500], onStep });
  const amp = Math.max(1.5, (pct / 8.5) * 6);

  return (
    <SpecimenCell id={666} label="Torque Ripple Nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="14" x2="98" y2="14" stroke="var(--line)" strokeDasharray="3 2" strokeWidth="1" />
          <path
            d={`M 6 ${14 - amp} Q 14 ${14 + amp} 22 ${14 - amp} T 38 ${14 - amp} T 54 ${14 - amp} T 70 ${14 - amp} T 86 ${14 - amp} T 98 ${14 - amp}`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">±{pct.toFixed(1)}%</span>
          <span className="spec-sub">FOC 3-phase</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 667. Stick Deadband */
export const Cell667StickDeadband: React.FC = () => {
  const [zone, setZone] = useState(8);
  const onStep = useCallback(() => setZone(prev => stepBoundedWalk(prev, 2, 18)), []);
  const loop = useAutonomousLoop({ id: 667, interval: [1600, 2500], onStep });
  const rz = 4 + Math.round((zone / 18) * 8);

  return (
    <SpecimenCell id={667} label="Stick Deadband" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="22" cy="21" r="17" fill="var(--track)" opacity="0.22" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="22" y1="5" x2="22" y2="37" stroke="var(--line)" strokeWidth="0.9" />
          <line x1="6" y1="21" x2="38" y2="21" stroke="var(--line)" strokeWidth="0.9" />
          <circle cx="22" cy="21" r={rz} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="2 1.5" style={{ transition: 'r 0.3s ease' }} />
          <circle cx="22" cy="21" r="2.4" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">±{zone}%</span>
          <span className="spec-sub">center gate</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 668. H-Bridge Flip */
export const Cell668HBridgeFlip: React.FC = () => {
  const [fwd, setFwd] = useState(true);
  const [amp, setAmp] = useState(4.2);
  const onStep = useCallback(() => {
    setFwd(f => !f);
    setAmp(prev => Number((stepBoundedWalk(Math.round(prev * 10), 18, 65) / 10).toFixed(1)));
  }, []);
  const loop = useAutonomousLoop({ id: 668, interval: [1300, 2050], onStep });

  return (
    <SpecimenCell id={668} label="H-Bridge Flip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <line x1="12" y1="6" x2="12" y2="36" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="34" y1="6" x2="34" y2="36" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="12" y1="21" x2="34" y2="21" stroke={fwd ? 'var(--green)' : 'var(--accent)'} strokeWidth="2.4" />
          <circle cx="23" cy="21" r="5" fill="var(--cell-bg)" stroke={fwd ? 'var(--green)' : 'var(--accent)'} strokeWidth="1.6" />
          <circle cx="12" cy="11" r="2.8" fill={fwd ? 'var(--green)' : 'var(--track)'} />
          <circle cx="34" cy="31" r="2.8" fill={fwd ? 'var(--green)' : 'var(--track)'} />
          <circle cx="34" cy="11" r="2.8" fill={!fwd ? 'var(--accent)' : 'var(--track)'} />
          <circle cx="12" cy="31" r="2.8" fill={!fwd ? 'var(--accent)' : 'var(--track)'} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: fwd ? 'var(--green)' : 'var(--accent)' }}>{fwd ? '+' : '−'}{amp.toFixed(1)}A</span>
          <span className="spec-sub">{fwd ? 'Q1·Q4 FWD' : 'Q2·Q3 REV'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 669. Line Follow IR */
export const Cell669LineFollowIR: React.FC = () => {
  const [pos, setPos] = useState(2);
  const onStep = useCallback(() => setPos(p => stepBoundedWalk(p, 0, 4)), []);
  const loop = useAutonomousLoop({ id: 669, interval: [1100, 1800], onStep });

  return (
    <SpecimenCell id={669} label="Line Follow IR" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="4" width="92" height="22" rx="3" fill="var(--track)" opacity="0.25" stroke="var(--line)" strokeWidth="0.9" />
          <line x1={18 + pos * 17} y1="4" x2={18 + pos * 17} y2="26" stroke="var(--ink)" strokeWidth="4" opacity="0.35" />
          {[0, 1, 2, 3, 4].map(i => (
            <rect key={i} x={13 + i * 17} y="9" width="10" height="12" rx="2" fill={i === pos ? 'var(--accent)' : 'var(--cell-bg)'} stroke={i === pos ? 'var(--ink)' : 'var(--muted)'} strokeWidth="1.2" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{(pos - 2) * 10}mm</span>
          <span className="spec-sub">5-CH IR array</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 670. Watchdog Bark */
export const Cell670WatchdogBark: React.FC = () => {
  const [ms, setMs] = useState(250);
  const onStep = useCallback(() => setMs(m => (m <= 50 ? 250 : m - 50)), []);
  const loop = useAutonomousLoop({ id: 670, interval: [1100, 1700], onStep });
  const pct = ms / 250;
  const dash = 88;

  return (
    <SpecimenCell id={670} label="Watchdog Bark" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="14" fill="none" stroke="var(--track)" strokeWidth="3.5" />
          <circle cx="21" cy="21" r="14" fill="none" stroke={ms <= 50 ? 'var(--accent)' : 'var(--green)'} strokeWidth="3.5" strokeLinecap="round" strokeDasharray={dash} strokeDashoffset={dash * (1 - pct)} transform="rotate(-90 21 21)" style={{ transition: 'stroke-dashoffset 0.3s ease' }} />
          <circle cx="21" cy="21" r="3" fill={ms <= 50 ? 'var(--accent)' : 'var(--ink)'} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: ms <= 50 ? 'var(--accent)' : 'var(--ink)' }}>{ms}ms</span>
          <span className="spec-sub">{ms <= 50 ? 'WDT reset' : 'timer feed'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 671. CAN Frame ID */
export const Cell671CANFrameID: React.FC = () => {
  const ids = ['0x104', '0x180', '0x2A0', '0x31F', '0x408'];
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(i => (i + 1) % ids.length), [ids.length]);
  const loop = useAutonomousLoop({ id: 671, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={671} label="CAN Frame ID" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <polyline fill="none" stroke="var(--ink)" strokeWidth="1.6" strokeLinejoin="round" points="6,15 16,15 18,7 30,7 32,15 44,15 46,7 56,7 58,15 72,15 74,7 88,7 90,15 98,15" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinejoin="round" points="6,15 16,15 18,23 30,23 32,15 44,15 46,23 56,23 58,15 72,15 74,23 88,23 90,15 98,15" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ fontFamily: 'var(--font-mono)' }}>{ids[idx]}</span>
          <span className="spec-sub">500 kbps CAN</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 672. Cobot Payload kg */
export const Cell672CobotPayload: React.FC = () => {
  const [kg, setKg] = useState(6.5);
  const onStep = useCallback(() => setKg(prev => Number((stepBoundedWalk(Math.round(prev * 10), 15, 120) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 672, interval: [1600, 2500], onStep });
  const pct = kg / 12;

  return (
    <SpecimenCell id={672} label="Cobot Payload kg" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <line x1="8" y1="34" x2="20" y2="12" stroke="var(--ink)" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="20" y1="12" x2="36" y2={14 + pct * 6} stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="20" cy="12" r="2.8" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="30" y={21 + pct * 6} width="11" height="10" rx="1.5" fill={kg > 10 ? 'var(--accent)' : 'var(--accent-soft)'} stroke="var(--ink)" strokeWidth="1.3" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: kg > 10 ? 'var(--accent)' : 'var(--ink)' }}>{kg.toFixed(1)}kg</span>
          <span className="spec-sub">wrist J6 load</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 673. Delta Spider Z */
export const Cell673DeltaSpiderZ: React.FC = () => {
  const [z, setZ] = useState(14);
  const onStep = useCallback(() => setZ(prev => stepBoundedWalk(prev, 6, 26)), []);
  const loop = useAutonomousLoop({ id: 673, interval: [1450, 2250], onStep });
  const py = 10 + z;

  return (
    <SpecimenCell id={673} label="Delta Spider Z" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <rect x="5" y="4" width="36" height="5" rx="2" fill="var(--ink)" />
          <line x1="9" y1="9" x2="19" y2={py} stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" />
          <line x1="23" y1="9" x2="23" y2={py} stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="37" y1="9" x2="27" y2={py} stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" />
          <rect x="16" y={py} width="14" height="4.5" rx="2" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">−{z}cm</span>
          <span className="spec-sub">parallel delta</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 674. Harmonic Drive */
export const Cell674HarmonicDrive: React.FC = () => {
  const ratios = ['50:1', '80:1', '100:1', '120:1'];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(i => (i + 1) % ratios.length), [ratios.length]);
  const loop = useAutonomousLoop({ id: 674, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={674} label="Harmonic Drive" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="22" cy="21" r="17" fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeDasharray="3 2" />
          <ellipse cx="22" cy="21" rx="13" ry="10.5" transform={`rotate(${idx * 45} 22 21)`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" style={{ transition: 'transform 0.35s ease' }} />
          <ellipse cx="22" cy="21" rx="7.5" ry="5.5" transform={`rotate(${idx * 45} 22 21)`} fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.4" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ratios[idx]}</span>
          <span className="spec-sub">flexspline</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 675. Optical Flow px */
export const Cell675OpticalFlow: React.FC = () => {
  const [dx, setDx] = useState(6);
  const [dy, setDy] = useState(-3);
  const onStep = useCallback(() => {
    setDx(prev => stepBoundedWalk(prev, -11, 11));
    setDy(prev => stepBoundedWalk(prev, -8, 8));
  }, []);
  const loop = useAutonomousLoop({ id: 675, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={675} label="Optical Flow px" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="4" width="34" height="34" rx="4" fill="var(--track)" opacity="0.24" stroke="var(--line)" strokeWidth="1" />
          <line x1="21" y1="7" x2="21" y2="35" stroke="var(--line)" strokeWidth="0.8" />
          <line x1="7" y1="21" x2="35" y2="21" stroke="var(--line)" strokeWidth="0.8" />
          <line x1="21" y1="21" x2={21 + dx} y2={21 + dy} stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <circle cx={21 + dx} cy={21 + dy} r="2.6" fill="var(--ink)" style={{ transition: 'all 0.35s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{dx},{dy}</span>
          <span className="spec-sub">Lucas-Kanade</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 676. Winch Tether N */
export const Cell676WinchTether: React.FC = () => {
  const [n, setN] = useState(110);
  const onStep = useCallback(() => setN(prev => stepBoundedWalk(prev, 40, 240)), []);
  const loop = useAutonomousLoop({ id: 676, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={676} label="Winch Tether N" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="17" cy="18" r="11" fill="var(--track)" opacity="0.35" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="17" cy="18" r="6" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 1.5" />
          <circle cx="17" cy="18" r="2.2" fill="var(--ink)" />
          <line x1="28" y1="18" x2="28" y2="33" stroke="var(--accent)" strokeWidth="2" />
          <rect x="23" y="32" width="10" height="7" rx="1.5" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{n} N</span>
          <span className="spec-sub">drum load</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 677. MOSFET Derate % */
export const Cell677MOSFETDerate: React.FC = () => {
  const [pct, setPct] = useState(82);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 35, 100)), []);
  const loop = useAutonomousLoop({ id: 677, interval: [1600, 2500], onStep });
  const xKnee = 36 + Math.round((pct / 100) * 44);

  return (
    <SpecimenCell id={677} label="MOSFET Derate %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="25" x2="96" y2="25" stroke="var(--line)" strokeWidth="1" />
          <path d={`M 8 7 L ${xKnee} 7 L 94 25 L 8 25 Z`} fill="var(--accent-soft)" opacity="0.5" />
          <polyline fill="none" stroke={pct < 60 ? 'var(--accent)' : 'var(--green)'} strokeWidth="2" strokeLinejoin="round" points={`8,7 ${xKnee},7 94,25`} />
          <circle cx={xKnee} cy="7" r="2.4" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ color: pct < 60 ? 'var(--accent)' : 'var(--green)' }}>{pct}%</span>
          <span className="spec-sub">SOA duty cap</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 678. Safety Zone Arc */
export const Cell678SafetyZoneArc: React.FC = () => {
  const zones = ['CLEAR', 'WARN', 'E-STOP'];
  const [z, setZ] = useState(0);
  const onStep = useCallback(() => setZ(i => (i + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 678, interval: [1450, 2300], onStep });
  const col = z === 2 ? 'var(--accent)' : z === 1 ? 'var(--accent-2)' : 'var(--green)';

  return (
    <SpecimenCell id={678} label="Safety Zone Arc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <path d="M 7 34 A 24 24 0 0 1 39 34" fill="none" stroke="var(--green)" strokeWidth="2" opacity={z === 0 ? 1 : 0.35} />
          <path d="M 11 34 A 16 16 0 0 1 35 34" fill="none" stroke="var(--accent-2)" strokeWidth="2" opacity={z === 1 ? 1 : 0.35} />
          <path d="M 16 34 A 8 8 0 0 1 30 34" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" opacity={z === 2 ? 1 : 0.45} />
          <circle cx="23" cy="34" r="3" fill="var(--ink)" />
          <circle cx="23" cy={z === 2 ? 27 : z === 1 ? 19 : 11} r="2.3" fill={col} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: col }}>{zones[z]}</span>
          <span className="spec-sub">{[2.5, 1.2, 0.4][z]}m field</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 679. 4S Pack Balance */
export const Cell679PackBalance4S: React.FC = () => {
  const [mv, setMv] = useState([384, 386, 382, 385]);
  const onStep = useCallback(() => setMv(prev => stepWeightedSeries(prev, 372, 415, 6)), []);
  const loop = useAutonomousLoop({ id: 679, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={679} label="4S Pack Balance" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          {mv.map((v, i) => {
            const w = Math.round(((v - 340) / 80) * 18);
            const x = 10 + i * 22;
            return (
              <g key={i}>
                <rect x={x} y="6" width="18" height="20" rx="2" fill="var(--track)" opacity="0.3" stroke="var(--line)" strokeWidth="0.9" />
                <rect x={x + 2} y={24 - w} width="14" height={w} rx="1.5" fill={v < 380 ? 'var(--accent)' : 'var(--green)'} />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Δ{Math.max(...mv) - Math.min(...mv)}0mV</span>
          <span className="spec-sub">4S LiPo</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 680. Slew Rate Ramp */
export const Cell680SlewRateRamp: React.FC = () => {
  const [vUs, setVUs] = useState(12);
  const onStep = useCallback(() => setVUs(prev => stepBoundedWalk(prev, 4, 28)), []);
  const loop = useAutonomousLoop({ id: 680, interval: [1600, 2500], onStep });
  const rampW = Math.max(8, Math.round(48 - vUs * 1.4));

  return (
    <SpecimenCell id={680} label="Slew Rate Ramp" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="24" x2="98" y2="24" stroke="var(--line)" strokeWidth="1" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" points={`6,24 22,24 ${22 + rampW},6 78,6 ${78 + rampW * 0.45},24 98,24`} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{vUs} V/µs</span>
          <span className="spec-sub">trapezoid</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
