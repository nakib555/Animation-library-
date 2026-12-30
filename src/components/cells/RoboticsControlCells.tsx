import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk,
  stepWeightedSeries
} from '../../utils/numberMotion';

/* 651. PID Setpoint */
export const Cell651PIDSetpoint: React.FC = () => {
  const [step, setStep] = useState(2);
  const vals = [18, 108, 94, 101, 100];
  const onStep = useCallback(() => setStep(s => (s + 1) % vals.length), [vals.length]);
  const loop = useAutonomousLoop({ id: 651, interval: [1100, 1750], onStep });

  return (
    <SpecimenCell id={651} label="PID Setpoint" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 30" width="84" height="28" aria-hidden="true">
          <line x1="4" y1="12" x2="84" y2="12" stroke="var(--muted)" strokeDasharray="3 2" strokeWidth="1" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="1.8" points="4,26 20,6 42,16 64,11 84,12" />
          <circle cx={[4, 20, 42, 64, 84][step]} cy={[26, 6, 16, 11, 12][step]} r="3.2" fill="var(--ink)" />
        </svg>
        <span className="roman-sub">PV={vals[step]} / SP=100</span>
      </div>
    </SpecimenCell>
  );
};

/* 652. Kalman Ellipse */
export const Cell652KalmanEllipse: React.FC = () => {
  const [iter, setIter] = useState(2);
  const onStep = useCallback(() => setIter(i => (i >= 5 ? 1 : i + 1)), []);
  const loop = useAutonomousLoop({ id: 652, interval: [1350, 2150], onStep });
  const r = Math.max(4, 20 - iter * 3.2);

  return (
    <SpecimenCell id={652} label="Kalman Ellipse" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <ellipse cx="21" cy="21" rx={r} ry={r * 0.65} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <circle cx="21" cy="21" r="2.2" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">σ={r.toFixed(0)}cm</span>
      </div>
    </SpecimenCell>
  );
};

/* 653. IK 2-Link Reach */
export const Cell653IK2LinkReach: React.FC = () => {
  const [ang, setAng] = useState(40);
  const onStep = useCallback(() => setAng(prev => stepBoundedWalk(prev, 15, 85)), []);
  const loop = useAutonomousLoop({ id: 653, interval: [1500, 2350], onStep });
  const r1 = (ang * Math.PI) / 180;
  const ex = 10 + Math.cos(r1) * 18;
  const ey = 32 - Math.sin(r1) * 18;

  return (
    <SpecimenCell id={653} label="IK 2-Link Reach" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 40" width="42" height="36" aria-hidden="true">
          <line x1="10" y1="32" x2={ex} y2={ey} stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
          <line x1={ex} y1={ey} x2={ex + 14} y2={ey + 6} stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx={ex + 14} cy={ey + 6} r="2.5" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{ang}°</span>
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

  return (
    <SpecimenCell id={654} label="LiDAR 360° Scan" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--track)" strokeWidth="1.2" strokeDasharray="2 3" />
          <line x1="21" y1="21" x2={21 + 15 * Math.cos(rad)} y2={21 + 15 * Math.sin(rad)} stroke="var(--accent)" strokeWidth="2" />
          <circle cx="21" cy="21" r="2.5" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{String(deg).padStart(3, '0')}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 655. Servo PWM µs */
export const Cell655ServoPWM: React.FC = () => {
  const [us, setUs] = useState(1500);
  const onStep = useCallback(() => setUs(prev => stepBoundedWalk(Math.round(prev / 100), 10, 20) * 100), []);
  const loop = useAutonomousLoop({ id: 655, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={655} label="Servo PWM µs" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 72, height: 10, borderRadius: 3, background: 'var(--track)', overflow: 'hidden' }}>
          <div style={{ width: `${((us - 800) / 1400) * 100}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.3s ease' }} />
        </div>
        <span className="roman-sub">{us} µs pulse</span>
      </div>
    </SpecimenCell>
  );
};

/* 656. Quad Tilt Thrust */
export const Cell656QuadTiltThrust: React.FC = () => {
  const [krpm, setKrpm] = useState(9.4);
  const onStep = useCallback(() => setKrpm(prev => Number((stepBoundedWalk(Math.round(prev * 10), 58, 138) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 656, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={656} label="Quad Tilt Thrust" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>{krpm.toFixed(1)}k</span>
        <span className="roman-sub">4× rotor RPM</span>
      </div>
    </SpecimenCell>
  );
};

/* 657. A* Grid Wave */
export const Cell657AStarGridWave: React.FC = () => {
  const [dist, setDist] = useState(4);
  const onStep = useCallback(() => setDist(d => (d >= 7 ? 1 : d + 1)), []);
  const loop = useAutonomousLoop({ id: 657, interval: [1250, 2000], onStep });

  return (
    <SpecimenCell id={657} label="A* Grid Wave" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 7px)', gap: 2 }}>
          {Array.from({ length: 16 }, (_, i) => {
            const manh = Math.floor(i / 4) + (i % 4);
            return <span key={i} style={{ width: 7, height: 7, borderRadius: 1.5, background: manh <= dist ? 'var(--accent)' : 'var(--track)' }} />;
          })}
        </div>
        <span className="gauge-val">f={dist}</span>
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

  return (
    <SpecimenCell id={658} label="Microstep 1/16" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.24rem' }}>1/{modes[idx]}</span>
        <span className="roman-sub">{(1.8 / modes[idx]).toFixed(3)}°/step</span>
      </div>
    </SpecimenCell>
  );
};

/* 659. Gripper Force N */
export const Cell659GripperForce: React.FC = () => {
  const [force, setForce] = useState(28);
  const onStep = useCallback(() => setForce(prev => stepBoundedWalk(prev, 8, 64)), []);
  const loop = useAutonomousLoop({ id: 659, interval: [1550, 2400], onStep });
  const gap = Math.max(4, Math.round(20 - (force / 64) * 14));

  return (
    <SpecimenCell id={659} label="Gripper Force N" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 40 36" width="36" height="32" aria-hidden="true">
          <rect x={16 - gap / 2} y="8" width="4" height="20" rx="1" fill="var(--ink)" />
          <rect x={20 + gap / 2} y="8" width="4" height="20" rx="1" fill="var(--ink)" />
          <circle cx="20" cy="18" r="3" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{force}N</span>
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
      <div className="fib-wrap">
        <div style={{ width: 58, height: 6, borderRadius: 3, background: 'var(--accent)', transform: `rotate(${roll}deg)`, transition: 'transform 0.35s ease' }} />
        <span className="roman-sub">roll {roll >= 0 ? `+${roll}` : roll}°</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 10px)', gap: 4 }}>
          {[0, 1, 2, 3, 4, 5].map(i => {
            const on = (i % 2 === 0) === tripodA;
            return <span key={i} style={{ width: 10, height: 6, borderRadius: 2, background: on ? 'var(--accent)' : 'var(--track)' }} />;
          })}
        </div>
        <span className="gauge-val">#{steps}</span>
      </div>
    </SpecimenCell>
  );
};

/* 662. Wheel Encoder */
export const Cell662WheelEncoder: React.FC = () => {
  const [ticks, setTicks] = useState(1024);
  const onStep = useCallback(() => setTicks(t => (t >= 4096 ? 256 : t + 256)), []);
  const loop = useAutonomousLoop({ id: 662, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={662} label="Wheel Encoder" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>{ticks}</span>
        <span className="roman-sub">quadrature CPR</span>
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

  return (
    <SpecimenCell id={663} label="State FSM Node" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.14rem', color: 'var(--accent)' }}>S{idx}: {states[idx]}</span>
        <span className="roman-sub">4-state graph</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 36" width="38" height="32" aria-hidden="true">
          <path d="M 8 18 A 14 14 0 0 1 18 8" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M 8 18 A 22 22 0 0 1 28 6" fill="none" stroke="var(--accent)" strokeWidth="1.6" opacity={cm < 90 ? 1 : 0.35} />
          <circle cx="8" cy="24" r="3" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{cm}cm</span>
      </div>
    </SpecimenCell>
  );
};

/* 665. SLAM Loop Close */
export const Cell665SLAMLoopClose: React.FC = () => {
  const [err, setErr] = useState(4.2);
  const onStep = useCallback(() => setErr(e => (e <= 0.3 ? 5.6 : Number((e * 0.45).toFixed(1)))), []);
  const loop = useAutonomousLoop({ id: 665, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={665} label="SLAM Loop Close" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem', color: err < 0.6 ? 'var(--green)' : 'var(--ink)' }}>Δ{err.toFixed(1)}m</span>
        <span className="roman-sub">{err < 0.6 ? 'loop snapped' : 'pose drift'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 666. Torque Ripple Nm */
export const Cell666TorqueRipple: React.FC = () => {
  const [pct, setPct] = useState(3.4);
  const onStep = useCallback(() => setPct(prev => Number((stepBoundedWalk(Math.round(prev * 10), 12, 85) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 666, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={666} label="Torque Ripple Nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>±{pct.toFixed(1)}%</span>
        <span className="roman-sub">FOC 3-phase</span>
      </div>
    </SpecimenCell>
  );
};

/* 667. Stick Deadband */
export const Cell667StickDeadband: React.FC = () => {
  const [zone, setZone] = useState(8);
  const onStep = useCallback(() => setZone(prev => stepBoundedWalk(prev, 2, 18)), []);
  const loop = useAutonomousLoop({ id: 667, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={667} label="Stick Deadband" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>±{zone}%</span>
        <span className="roman-sub">center gate</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: fwd ? 'var(--green)' : 'var(--accent)' }}>{fwd ? '+' : '−'}{amp.toFixed(1)}A</span>
        <span className="roman-sub">{fwd ? 'Q1·Q4 FWD' : 'Q2·Q3 REV'}</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 5 }}>
          {[0, 1, 2, 3, 4].map(i => (
            <span key={i} style={{ width: 9, height: 14, borderRadius: 2, background: i === pos ? 'var(--accent)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="roman-sub">err = {(pos - 2) * 10}mm</span>
      </div>
    </SpecimenCell>
  );
};

/* 670. Watchdog Bark */
export const Cell670WatchdogBark: React.FC = () => {
  const [ms, setMs] = useState(250);
  const onStep = useCallback(() => setMs(m => (m <= 50 ? 250 : m - 50)), []);
  const loop = useAutonomousLoop({ id: 670, interval: [1100, 1700], onStep });

  return (
    <SpecimenCell id={670} label="Watchdog Bark" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: ms <= 50 ? 'var(--accent)' : 'var(--ink)' }}>{ms}ms</span>
        <span className="roman-sub">{ms <= 50 ? 'WDT reset!' : 'timer feed'}</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem', fontFamily: 'var(--font-mono)' }}>{ids[idx]}</span>
        <span className="roman-sub">500 kbps bus</span>
      </div>
    </SpecimenCell>
  );
};

/* 672. Cobot Payload kg */
export const Cell672CobotPayload: React.FC = () => {
  const [kg, setKg] = useState(6.5);
  const onStep = useCallback(() => setKg(prev => Number((stepBoundedWalk(Math.round(prev * 10), 15, 120) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 672, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={672} label="Cobot Payload kg" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: kg > 10 ? 'var(--accent)' : 'var(--ink)' }}>{kg.toFixed(1)}kg</span>
        <span className="roman-sub">wrist J6 load</span>
      </div>
    </SpecimenCell>
  );
};

/* 673. Delta Spider Z */
export const Cell673DeltaSpiderZ: React.FC = () => {
  const [z, setZ] = useState(14);
  const onStep = useCallback(() => setZ(prev => stepBoundedWalk(prev, 4, 28)), []);
  const loop = useAutonomousLoop({ id: 673, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={673} label="Delta Spider Z" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 40" width="38" height="36" aria-hidden="true">
          <line x1="6" y1="6" x2="21" y2={8 + z} stroke="var(--ink)" strokeWidth="1.6" />
          <line x1="21" y1="6" x2="21" y2={8 + z} stroke="var(--accent)" strokeWidth="1.6" />
          <line x1="36" y1="6" x2="21" y2={8 + z} stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="21" cy={8 + z} r="3.5" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">-{z}cm</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{ratios[idx]}</span>
        <span className="roman-sub">zero-backlash</span>
      </div>
    </SpecimenCell>
  );
};

/* 675. Optical Flow px */
export const Cell675OpticalFlow: React.FC = () => {
  const [dx, setDx] = useState(6);
  const [dy, setDy] = useState(-3);
  const onStep = useCallback(() => {
    setDx(prev => stepBoundedWalk(prev, -12, 12));
    setDy(prev => stepBoundedWalk(prev, -9, 9));
  }, []);
  const loop = useAutonomousLoop({ id: 675, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={675} label="Optical Flow px" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 38" width="34" height="34" aria-hidden="true">
          <circle cx="19" cy="19" r="15" fill="none" stroke="var(--track)" strokeWidth="1.2" />
          <line x1="19" y1="19" x2={19 + dx} y2={19 + dy} stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <span className="gauge-val">{dx},{dy}</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{n} N</span>
        <span className="roman-sub">drum load</span>
      </div>
    </SpecimenCell>
  );
};

/* 677. MOSFET Derate % */
export const Cell677MOSFETDerate: React.FC = () => {
  const [pct, setPct] = useState(82);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 35, 100)), []);
  const loop = useAutonomousLoop({ id: 677, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={677} label="MOSFET Derate %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: pct < 60 ? 'var(--accent)' : 'var(--green)' }}>{pct}%</span>
        <span className="roman-sub">duty cap</span>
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

  return (
    <SpecimenCell id={678} label="Safety Zone Arc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.14rem', color: z === 2 ? 'var(--accent)' : z === 1 ? 'var(--accent-2)' : 'var(--green)' }}>{zones[z]}</span>
        <span className="roman-sub">{[2.5, 1.2, 0.4][z]}m field</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 22 }}>
          {mv.map((v, i) => (
            <span key={i} style={{ width: 9, height: Math.round(((v - 340) / 80) * 20), borderRadius: 2, background: v < 380 ? 'var(--accent)' : 'var(--green)' }} />
          ))}
        </div>
        <span className="roman-sub">Δ{Math.max(...mv) - Math.min(...mv)}0mV</span>
      </div>
    </SpecimenCell>
  );
};

/* 680. Slew Rate Ramp */
export const Cell680SlewRateRamp: React.FC = () => {
  const [vUs, setVUs] = useState(12);
  const onStep = useCallback(() => setVUs(prev => stepBoundedWalk(prev, 4, 28)), []);
  const loop = useAutonomousLoop({ id: 680, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={680} label="Slew Rate Ramp" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>{vUs} V/µs</span>
        <span className="roman-sub">slope limit</span>
      </div>
    </SpecimenCell>
  );
};
