import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 231. POLYRHYTHM RING ==================== */
export const Cell231PolyrhythmRing: React.FC = () => {
  const [ratio, setRatio] = useState<[number, number]>([3, 4]);
  const [ang, setAng] = useState(0);
  const ratios: Array<[number, number]> = [[3, 4], [2, 3], [4, 5], [5, 7]];
  const onStep = useCallback(() => {
    setRatio(r => ratios[(ratios.findIndex(x => x[0] === r[0]) + 1) % ratios.length]);
    setAng(a => a + 90);
  }, []);
  const loop = useAutonomousLoop({ id: 231, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={231} label="Polyrhythm Ring" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <svg viewBox="0 0 76 76" width="68" height="68" aria-hidden="true">
        <circle cx="38" cy="38" r="28" fill="none" stroke="var(--track)" strokeWidth="1.8" />
        <circle cx="38" cy="38" r="18" fill="none" stroke="var(--track)" strokeWidth="1.8" />
        <circle cx={38 + 28 * Math.cos((ang * Math.PI) / 180)} cy={38 + 28 * Math.sin((ang * Math.PI) / 180)} r="3.5" fill="var(--accent)" />
        <circle cx={38 + 18 * Math.cos((-ang * Math.PI) / 180)} cy={38 + 18 * Math.sin((-ang * Math.PI) / 180)} r="3.5" fill="var(--ink)" />
        <text x="38" y="42" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ink)">{ratio[0]}:{ratio[1]}</text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 232. STEP SEQUENCER ==================== */
export const Cell232StepSequencer: React.FC = () => {
  const [step, setStep] = useState(0);
  const onStep = useCallback(() => setStep(p => (p + 1) % 8), []);
  const loop = useAutonomousLoop({ id: 232, interval: [950, 1350], onStep });

  return (
    <SpecimenCell id={232} label="Step Sequencer" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 14px)', gap: 4 }} aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} style={{ width: 14, height: 14, borderRadius: 3, background: i === step ? 'var(--accent)' : i % 3 === 0 ? 'var(--ink)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="roman-sub">Step {step + 1}/8</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 233. ADSR ENVELOPE ==================== */
export const Cell233ADSREnvelope: React.FC = () => {
  const [atk, setAtk] = useState(18);
  const onStep = useCallback(() => setAtk(prev => stepBoundedWalk(prev, 8, 34)), []);
  const loop = useAutonomousLoop({ id: 233, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={233} label="ADSR Envelope" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 42" width="84" height="38" aria-hidden="true">
          <polyline points={`6,36 ${atk},6 42,20 64,20 82,36`} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinejoin="round" />
        </svg>
        <span className="gauge-val">{atk * 10} ms</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 234. GUITAR FRETBOARD ==================== */
export const Cell234Fretboard: React.FC = () => {
  const [fret, setFret] = useState(5);
  const onStep = useCallback(() => setFret(p => stepBoundedWalk(p, 1, 12)), []);
  const loop = useAutonomousLoop({ id: 234, interval: [1750, 2750], onStep });
  const dotCol = fret % 4;

  return (
    <SpecimenCell id={234} label="Guitar Fretboard" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 76 42" width="74" height="38" aria-hidden="true">
          {[10, 26, 42, 58, 72].map(x => <line key={x} x1={x} y1="6" x2={x} y2="36" stroke="var(--line)" strokeWidth="1.4" />)}
          {[10, 18, 26, 34].map(y => <line key={y} x1="6" y1={y} x2="72" y2={y} stroke="var(--ink)" strokeWidth="1.1" />)}
          <circle cx={18 + dotCol * 16} cy={10 + (fret % 4) * 8} r="4" fill="var(--accent)" />
        </svg>
        <span className="roman-sub">Fret {fret}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 235. CASSETTE SPOOLS ==================== */
export const Cell235CassetteSpools: React.FC = () => {
  const [counter, setCounter] = useState(142);
  const [spin, setSpin] = useState(0);
  const onStep = useCallback(() => {
    setCounter(p => (p >= 980 ? 100 : p + randInt(12, 34)));
    setSpin(s => s + 60);
  }, []);
  const loop = useAutonomousLoop({ id: 235, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={235} label="Cassette Spools" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14, padding: '6px 12px', borderRadius: 7, background: 'var(--dark-card)', border: '1px solid var(--line)' }}>
          {[0, 1].map(idx => (
            <span key={idx} style={{ width: 16, height: 16, borderRadius: '50%', border: '2px dashed #fff', transform: `rotate(${spin}deg)`, transition: 'transform 0.4s ease' }} />
          ))}
        </div>
        <span className="roman-sub">{String(counter).padStart(3, '0')}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 236. STROBE DOTS ==================== */
export const Cell236StrobeDots: React.FC = () => {
  const [pitch, setPitch] = useState(2.4);
  const onStep = useCallback(() => setPitch(prev => Number((stepBoundedWalk(Math.round(prev * 10), -60, 60) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 236, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={236} label="Strobe Dots" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 4 }} aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} style={{ width: 7, height: 7, borderRadius: '50%', background: i === Math.abs(Math.round(pitch)) % 6 ? 'var(--accent)' : 'var(--ink)' }} />
          ))}
        </div>
        <span className="gauge-val">{pitch >= 0 ? `+${pitch}` : pitch}%</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 237. CIRCLE OF FIFTHS ==================== */
const KEYS_12 = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'Db', 'Ab', 'Eb', 'Bb', 'F'];
export const Cell237CircleFifths: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(p => (p + 1) % KEYS_12.length), []);
  const loop = useAutonomousLoop({ id: 237, interval: [1650, 2550], onStep });
  const ang = (idx * 30 - 90) * (Math.PI / 180);

  return (
    <SpecimenCell id={237} label="Circle of Fifths" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <svg viewBox="0 0 72 72" width="66" height="66" aria-hidden="true">
        <circle cx="36" cy="36" r="26" fill="none" stroke="var(--track)" strokeWidth="5" />
        <circle cx={36 + 26 * Math.cos(ang)} cy={36 + 26 * Math.sin(ang)} r="4.5" fill="var(--accent)" />
        <text x="36" y="40" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--ink)">{KEYS_12[idx]}</text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 238. LOWPASS CUTOFF ==================== */
export const Cell238LowpassCutoff: React.FC = () => {
  const [hz, setHz] = useState(1200);
  const onStep = useCallback(() => setHz(prev => stepBoundedWalk(Math.round(prev / 100), 3, 24) * 100), []);
  const loop = useAutonomousLoop({ id: 238, interval: [1850, 2900], onStep });
  const kneeX = Math.round(22 + (hz / 2400) * 44);

  return (
    <SpecimenCell id={238} label="Lowpass Cutoff" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 40" width="80" height="36" aria-hidden="true">
          <path d={`M 6 12 L ${kneeX} 12 Q ${kneeX + 10} 12 80 34`} fill="none" stroke="var(--accent)" strokeWidth="2.2" />
          <circle cx={kneeX} cy="12" r="3" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{hz} Hz</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 239. STEREO PAN POT ==================== */
export const Cell239StereoPan: React.FC = () => {
  const [pan, setPan] = useState(-25);
  const onStep = useCallback(() => setPan(prev => stepBoundedWalk(prev, -50, 50)), []);
  const loop = useAutonomousLoop({ id: 239, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={239} label="Stereo Pan Pot" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, width: 84 }}>
          <span className="roman-sub" style={{ marginTop: 0 }}>L</span>
          <div style={{ flex: 1, height: 6, background: 'var(--track)', borderRadius: 99, position: 'relative' }}>
            <span style={{ position: 'absolute', left: `${50 + pan}%`, top: '50%', width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)', transform: 'translate(-50%, -50%)', transition: 'left 0.3s ease' }} />
          </div>
          <span className="roman-sub" style={{ marginTop: 0 }}>R</span>
        </div>
        <span className="gauge-val">{pan === 0 ? 'C' : pan < 0 ? `L${Math.abs(pan)}` : `R${pan}`}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 240. TAPE ECHO TAPS ==================== */
export const Cell240TapeEcho: React.FC = () => {
  const [ms, setMs] = useState(240);
  const onStep = useCallback(() => setMs(prev => stepBoundedWalk(Math.round(prev / 10), 12, 48) * 10), []);
  const loop = useAutonomousLoop({ id: 240, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={240} label="Tape Echo Taps" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 5, height: 32 }} aria-hidden="true">
          {[1, 0.72, 0.48, 0.3, 0.16].map((h, i) => (
            <span key={i} style={{ width: 6, height: `${Math.round(h * 30)}px`, borderRadius: 2, background: 'var(--accent)', opacity: h }} />
          ))}
        </div>
        <span className="gauge-val">{ms} ms</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 241. TUNING FORK HZ ==================== */
const FORK_HZ = [256, 432, 440, 528, 660];
export const Cell241TuningFork: React.FC = () => {
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(p => (p + 1) % FORK_HZ.length), []);
  const loop = useAutonomousLoop({ id: 241, interval: [1750, 2800], onStep });

  return (
    <SpecimenCell id={241} label="Tuning Fork Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 60 44" width="54" height="40" aria-hidden="true">
          <path d="M 22 4 L 22 22 A 8 8 0 0 0 38 22 L 38 4" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="30" y1="30" x2="30" y2="42" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 15 8 Q 11 14 15 20" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
          <path d="M 45 8 Q 49 14 45 20" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
        </svg>
        <span className="gauge-val">{FORK_HZ[idx]} Hz</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 242. MIDI VELOCITY ==================== */
export const Cell242MidiVelocity: React.FC = () => {
  const [vel, setVel] = useState(112);
  const onStep = useCallback(() => setVel(prev => stepBoundedWalk(prev, 24, 127)), []);
  const loop = useAutonomousLoop({ id: 242, interval: [1450, 2350], onStep });

  return (
    <SpecimenCell id={242} label="MIDI Velocity" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 4, height: 34 }} aria-hidden="true">
          {[0.4, 0.7, 1, 0.85, 0.5].map((m, i) => (
            <span key={i} style={{ width: 6, height: `${Math.max(5, Math.round((vel / 127) * 32 * m))}px`, background: i === 2 ? 'var(--accent)' : 'var(--ink)', borderRadius: 2, transition: 'height 0.28s ease' }} />
          ))}
        </div>
        <span className="gauge-val">vel {vel}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 243. OVERTONE NODES ==================== */
export const Cell243OvertoneNodes: React.FC = () => {
  const [n, setN] = useState(3);
  const onStep = useCallback(() => setN(p => (p >= 5 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 243, interval: [1750, 2750], onStep });
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const x = 4 + (i / 40) * 76;
    const y = 18 - 11 * Math.sin((i / 40) * n * Math.PI);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  return (
    <SpecimenCell id={243} label="Overtone Nodes" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 36" width="80" height="34" aria-hidden="true">
          <line x1="4" y1="18" x2="80" y2="18" stroke="var(--line)" strokeWidth="1" />
          <polyline points={pts.join(' ')} fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="roman-sub">{n}× f₀</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 244. STAFF PITCH CLEF ==================== */
export const Cell244StaffPitch: React.FC = () => {
  const [slot, setSlot] = useState(3);
  const notes = ['E4', 'F4', 'G4', 'A4', 'B4', 'C5', 'D5'];
  const onStep = useCallback(() => setSlot(p => stepBoundedWalk(p, 0, 6)), []);
  const loop = useAutonomousLoop({ id: 244, interval: [1550, 2450], onStep });
  const cy = 32 - slot * 4;

  return (
    <SpecimenCell id={244} label="Staff Pitch Clef" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 40" width="80" height="36" aria-hidden="true">
          {[8, 14, 20, 26, 32].map(y => <line key={y} x1="6" y1={y} x2="78" y2={y} stroke="var(--line)" strokeWidth="1" />)}
          <ellipse cx="44" cy={cy} rx="6" ry="4" fill="var(--accent)" />
          <line x1="49" y1={cy} x2="49" y2={cy - 14} stroke="var(--ink)" strokeWidth="1.6" />
        </svg>
        <span className="roman-sub">{notes[slot]}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 245. GAIN REDUCTION ==================== */
export const Cell245GainReduction: React.FC = () => {
  const [db, setDb] = useState(-6);
  const onStep = useCallback(() => setDb(-randInt(1, 14)), []);
  const loop = useAutonomousLoop({ id: 245, interval: [1200, 2000], onStep });
  const pct = Math.min(100, Math.round((Math.abs(db) / 14) * 100));

  return (
    <SpecimenCell id={245} label="Gain Reduction" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ width: '82%' }}>
        <div style={{ width: '100%', height: 9, borderRadius: 99, background: 'var(--track)', overflow: 'hidden', display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: `${pct}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.25s ease' }} />
        </div>
        <span className="gauge-val">{db} dB GR</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 246. DJ CROSSFADER ==================== */
export const Cell246DJCrossfader: React.FC = () => {
  const [mix, setMix] = useState(65);
  const onStep = useCallback(() => setMix(prev => stepBoundedWalk(prev, 0, 100)), []);
  const loop = useAutonomousLoop({ id: 246, interval: [1650, 2650], onStep });

  return (
    <SpecimenCell id={246} label="DJ Crossfader" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ width: '86%' }}>
        <div style={{ width: '100%', height: 10, background: 'var(--dark-card)', borderRadius: 4, position: 'relative' }}>
          <span style={{ position: 'absolute', left: `${mix}%`, top: '50%', width: 12, height: 22, borderRadius: 3, background: 'var(--accent)', transform: 'translate(-50%, -50%)', transition: 'left 0.35s ease' }} />
        </div>
        <span className="roman-sub">A {100 - mix} / B {mix}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 247. HARP PLUCK ==================== */
export const Cell247HarpPluck: React.FC = () => {
  const [str, setStr] = useState(2);
  const onStep = useCallback(() => setStr(p => (p + 1) % 5), []);
  const loop = useAutonomousLoop({ id: 247, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={247} label="Harp Pluck" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 76 42" width="72" height="38" aria-hidden="true">
          {[14, 26, 38, 50, 62].map((x, i) => (
            <path key={x} d={i === str ? `M ${x} 4 Q ${x + 5} 21 ${x} 38` : `M ${x} 4 L ${x} 38`} fill="none" stroke={i === str ? 'var(--accent)' : 'var(--ink)'} strokeWidth={i === str ? 2 : 1.2} />
          ))}
        </svg>
        <span className="roman-sub">String #{str + 1}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 248. TRANSIENT SLICE ==================== */
export const Cell248TransientSlice: React.FC = () => {
  const [slice, setSlice] = useState(3);
  const onStep = useCallback(() => setSlice(p => (p >= 8 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 248, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={248} label="Transient Slice" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 2, height: 28 }}>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i} style={{ width: 6, height: `${10 + ((i * 7) % 18)}px`, borderRadius: 2, background: i + 1 === slice ? 'var(--accent)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="gauge-val">Slice {slice}/8</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 249. ARPEGGIATOR ==================== */
export const Cell249Arpeggiator: React.FC = () => {
  const [step, setStep] = useState(2);
  const onStep = useCallback(() => setStep(p => (p + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 249, interval: [1100, 1550], onStep });

  return (
    <SpecimenCell id={249} label="Arpeggiator" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 5, height: 32 }} aria-hidden="true">
          {[0, 1, 2, 3].map(i => (
            <span key={i} style={{ width: 10, height: `${8 + i * 7}px`, borderRadius: 2, background: i === step ? 'var(--accent)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="roman-sub">Oct +{step + 1}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 250. MODULAR PATCH ==================== */
export const Cell250ModularPatch: React.FC = () => {
  const [dest, setDest] = useState(2);
  const onStep = useCallback(() => setDest(p => (p + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 250, interval: [1750, 2750], onStep });
  const tx = 18 + dest * 22;

  return (
    <SpecimenCell id={250} label="Modular Patch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 42" width="76" height="38" aria-hidden="true">
          {[18, 40, 62].map(x => (
            <g key={x}>
              <circle cx={x} cy="10" r="4" fill="var(--ink)" />
              <circle cx={x} cy="32" r="4" fill="var(--ink)" />
            </g>
          ))}
          <path d={`M 18 10 Q 40 24 ${tx} 32`} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
        <span className="roman-sub">CV → IN {dest + 1}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 251. VIBRATO LFO ==================== */
export const Cell251VibratoLFO: React.FC = () => {
  const [cents, setCents] = useState(14);
  const onStep = useCallback(() => setCents(prev => stepBoundedWalk(prev, 4, 32)), []);
  const loop = useAutonomousLoop({ id: 251, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={251} label="Vibrato LFO" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 32" width="80" height="30" aria-hidden="true">
          <path d={`M 4 16 Q 16 ${16 - cents * 0.4} 28 16 T 52 16 T 76 16`} fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="gauge-val">±{cents} ¢</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 252. BRASS VALVES ==================== */
export const Cell252BrassValves: React.FC = () => {
  const combos = ['0', '1', '2', '1-2', '2-3', '1-3', '1-2-3'];
  const [idx, setIdx] = useState(3);
  const onStep = useCallback(() => setIdx(p => (p + 1) % combos.length), []);
  const loop = useAutonomousLoop({ id: 252, interval: [1550, 2450], onStep });
  const active = combos[idx];

  return (
    <SpecimenCell id={252} label="Brass Valves" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', gap: 6, height: 30, alignItems: 'flex-start' }} aria-hidden="true">
          {['1', '2', '3'].map(v => {
            const down = active.includes(v);
            return <span key={v} style={{ width: 10, height: 22, borderRadius: 3, background: down ? 'var(--accent)' : 'var(--ink)', transform: down ? 'translateY(6px)' : 'translateY(0)', transition: 'transform 0.2s ease' }} />;
          })}
        </div>
        <span className="roman-sub">Valve {active}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 253. SPECTRAL BINS ==================== */
export const Cell253SpectralBins: React.FC = () => {
  const [peak, setPeak] = useState(3);
  const onStep = useCallback(() => setPeak(prev => stepBoundedWalk(prev, 1, 6)), []);
  const loop = useAutonomousLoop({ id: 253, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={253} label="Spectral Bins" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', gap: 3 }}>
          {Array.from({ length: 6 }, (_, i) => {
            const dist = Math.abs(i + 1 - peak);
            return <span key={i} style={{ width: 9, height: 28, borderRadius: 2, background: dist === 0 ? 'var(--accent)' : dist === 1 ? 'var(--accent-2)' : 'var(--track)' }} />;
          })}
        </div>
        <span className="roman-sub">Band #{peak}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 254. CONE EXCURSION ==================== */
export const Cell254ConeExcursion: React.FC = () => {
  const [mm, setMm] = useState(12);
  const onStep = useCallback(() => setMm(prev => stepBoundedWalk(prev, 4, 22)), []);
  const loop = useAutonomousLoop({ id: 254, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={254} label="Cone Excursion" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 60 44" width="56" height="40" aria-hidden="true">
          <circle
            cx="30"
            cy="22"
            r="19"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transform: `scale(${((10 + mm * 0.4) / 19).toFixed(3)})`,
              transition: `transform ${0.22 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          />
          <circle cx="30" cy="22" r="7" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{mm} mm</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 255. TONEARM TRACK ==================== */
export const Cell255TonearmTrack: React.FC = () => {
  const [trk, setTrk] = useState(4);
  const onStep = useCallback(() => setTrk(p => (p >= 9 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 255, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={255} label="Tonearm Track" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 72 46" width="68" height="42" aria-hidden="true">
          <circle cx="28" cy="24" r="18" fill="var(--dark-card)" stroke="var(--line)" strokeWidth="1.5" />
          <circle cx="28" cy="24" r="5" fill="var(--accent)" />
          <g
            style={{
              transformOrigin: '62px 8px',
              transform: `rotate(${(trk - 1) * 3.2}deg)`,
              transition: `transform ${0.32 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          >
            <line x1="62" y1="8" x2="44" y2="30" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </svg>
        <span className="roman-sub">Track 0{trk}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 256. CHIME PIPES ==================== */
export const Cell256ChimePipes: React.FC = () => {
  const [hit, setHit] = useState(2);
  const onStep = useCallback(() => setHit(p => (p + 1) % 5), []);
  const loop = useAutonomousLoop({ id: 256, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={256} label="Chime Pipes" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'flex-start', gap: 5, height: 34 }} aria-hidden="true">
          {[30, 26, 22, 18, 14].map((h, i) => (
            <span key={i} style={{ width: 6, height: h, borderRadius: 2, background: i === hit ? 'var(--accent-2)' : 'var(--ink)', transform: i === hit ? 'rotate(9deg)' : 'none', transformOrigin: 'top center', transition: 'transform 0.25s ease' }} />
          ))}
        </div>
        <span className="roman-sub">Pipe #{hit + 1}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 257. PITCH WHEEL ==================== */
export const Cell257PitchWheel: React.FC = () => {
  const [semi, setSemi] = useState(4);
  const onStep = useCallback(() => setSemi(prev => stepBoundedWalk(prev, -12, 12)), []);
  const loop = useAutonomousLoop({ id: 257, interval: [1700, 2650], onStep });
  const py = Math.round(20 - (semi / 12) * 12);

  return (
    <SpecimenCell id={257} label="Pitch Wheel" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 16, height: 42, borderRadius: 5, background: 'var(--dark-card)', position: 'relative', overflow: 'hidden' }} aria-hidden="true">
          <span style={{ position: 'absolute', left: 2, right: 2, top: py, height: 5, borderRadius: 2, background: 'var(--accent)', transition: 'top 0.3s ease' }} />
        </div>
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{semi > 0 ? `+${semi}` : semi}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 258. TRIAD INVERSION ==================== */
export const Cell258TriadInversion: React.FC = () => {
  const [inv, setInv] = useState(0);
  const stacks = [['C', 'E', 'G'], ['E', 'G', 'C'], ['G', 'C', 'E']];
  const onStep = useCallback(() => setInv(p => (p + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 258, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={258} label="Triad Inversion" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', gap: 4 }}>
          {stacks[inv].map((n, i) => (
            <span key={i} style={{ padding: '4px 7px', borderRadius: 5, background: n === 'C' ? 'var(--accent)' : 'var(--track)', color: n === 'C' ? '#fff' : 'var(--ink)', fontWeight: 800, fontSize: '0.82rem' }}>{n}</span>
          ))}
        </div>
        <span className="roman-sub">Inv #{inv}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 259. SWING PERCENT ==================== */
export const Cell259SwingPercent: React.FC = () => {
  const [sw, setSw] = useState(58);
  const onStep = useCallback(() => setSw(prev => stepBoundedWalk(prev, 50, 72)), []);
  const loop = useAutonomousLoop({ id: 259, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={259} label="Swing Percent" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.4rem' }}>{sw}%</span>
        <span className="roman-sub">♩ ♪ groove</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 260. STYLUS GROOVE ==================== */
export const Cell260StylusGroove: React.FC = () => {
  const [um, setUm] = useState(25);
  const onStep = useCallback(() => setUm(prev => stepBoundedWalk(prev, 14, 48)), []);
  const loop = useAutonomousLoop({ id: 260, interval: [1850, 2850], onStep });

  return (
    <SpecimenCell id={260} label="Stylus Groove" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 74 36" width="70" height="34" aria-hidden="true">
          <polyline points={`6,12 24,12 37,${22 + (um % 8)} 50,12 68,12`} fill="none" stroke="var(--ink)" strokeWidth="2" />
          <polygon points="33,4 41,4 37,22" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{um} μm</span>
      </div>
    </SpecimenCell>
  );
};
