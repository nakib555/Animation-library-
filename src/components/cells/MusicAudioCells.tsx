import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 88 34" width="84" height="32" className="spec-svg" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => {
            const x = 6 + (i % 4) * 19;
            const y = i < 4 ? 4 : 18;
            const active = i === step;
            return (
              <g key={i}>
                <rect x={x} y={y} width="15" height="12" rx="2.5" fill={active ? 'var(--accent)' : i % 3 === 0 ? 'var(--ink)' : 'var(--track)'} />
                {active && <circle cx={x + 7.5} cy={y + 6} r="2" fill="var(--accent-ink)" />}
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{step + 1}/8</span>
          <span className="spec-sub">16th seq</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 92 44" width="88" height="38" aria-hidden="true">
          <line x1="6" y1="36" x2="86" y2="36" stroke="var(--line)" strokeWidth="1.2" />
          <line x1={atk} y1="6" x2={atk} y2="36" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <polygon points={`6,36 ${atk},6 44,20 66,20 84,36`} fill="var(--accent)" fillOpacity="0.16" />
          <polyline points={`6,36 ${atk},6 44,20 66,20 84,36`} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx={atk} cy="6" r="2.8" fill="var(--ink)" />
        </svg>
        <span className="spec-readout">{atk * 10} ms</span>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 88 36" width="84" height="34" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="76" height="28" rx="4" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.3" />
          <rect x="26" y="13" width="36" height="10" rx="2" fill="var(--cell-bg)" opacity="0.22" />
          {[24, 64].map(cx => (
            <g key={cx} transform={`rotate(${spin} ${cx} 18)`} style={{ transition: 'transform 0.4s ease' }}>
              <circle cx={cx} cy="18" r="8" fill="none" stroke="var(--dark-card-ink)" strokeWidth="2" strokeDasharray="3 2.2" />
              <circle cx={cx} cy="18" r="3" fill="var(--accent)" />
            </g>
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{String(counter).padStart(3, '0')}</span>
          <span className="spec-sub">deck cnt</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 236. STROBE DOTS ==================== */
export const Cell236StrobeDots: React.FC = () => {
  const [pitch, setPitch] = useState(2.4);
  const onStep = useCallback(() => setPitch(prev => Number((stepBoundedWalk(Math.round(prev * 10), -60, 60) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 236, interval: [1750, 2750], onStep });
  const lit = Math.abs(Math.round(pitch)) % 6;

  return (
    <SpecimenCell id={236} label="Strobe Dots" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 88 26" width="84" height="24" className="spec-svg" aria-hidden="true">
          <rect x="6" y="5" width="76" height="16" rx="8" fill="var(--track)" />
          {Array.from({ length: 6 }, (_, i) => (
            <circle key={i} cx={16 + i * 11.2} cy="13" r={i === lit ? 3.8 : 2.5} fill={i === lit ? 'var(--accent)' : 'var(--ink)'} />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{pitch >= 0 ? `+${pitch}` : pitch}%</span>
          <span className="spec-sub">quartz</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 88 42" width="84" height="38" aria-hidden="true">
          <line x1="6" y1="36" x2="82" y2="36" stroke="var(--line)" strokeWidth="1.2" />
          <line x1={kneeX} y1="12" x2={kneeX} y2="36" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <path d={`M 6 36 L 6 12 L ${kneeX} 12 Q ${kneeX + 10} 12 80 34 L 80 36 Z`} fill="var(--accent)" fillOpacity="0.16" />
          <path d={`M 6 12 L ${kneeX} 12 Q ${kneeX + 10} 12 80 34`} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx={kneeX} cy="12" r="4.8" fill="var(--accent)" fillOpacity="0.22" />
          <circle cx={kneeX} cy="12" r="2.8" fill="var(--ink)" />
        </svg>
        <span className="spec-readout">{hz} Hz</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 239. STEREO PAN POT ==================== */
export const Cell239StereoPan: React.FC = () => {
  const [pan, setPan] = useState(-25);
  const onStep = useCallback(() => setPan(prev => stepBoundedWalk(prev, -50, 50)), []);
  const loop = useAutonomousLoop({ id: 239, interval: [1750, 2750], onStep });

  const panX = 14 + ((50 + pan) / 100) * 60;

  return (
    <SpecimenCell id={239} label="Stereo Pan Pot" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 88 26" width="84" height="24" className="spec-svg" aria-hidden="true">
          <line x1="14" y1="13" x2="74" y2="13" stroke="var(--track)" strokeWidth="4" strokeLinecap="round" />
          <line x1="44" y1="6" x2="44" y2="20" stroke="var(--muted)" strokeWidth="1.1" />
          <line x1="44" y1="13" x2={panX} y2="13" stroke="var(--accent-2)" strokeWidth="4" strokeLinecap="round" />
          <circle cx={panX} cy="13" r="5" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1.2" style={{ transition: 'cx 0.3s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{pan === 0 ? 'CENTER' : pan < 0 ? `L ${Math.abs(pan)}` : `R ${pan}`}</span>
          <span className="spec-sub">pan</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 88 32" width="84" height="30" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="28" x2="82" y2="28" stroke="var(--line)" strokeWidth="1" />
          {[1, 0.72, 0.48, 0.3, 0.16].map((h, i) => {
            const barH = Math.round(h * 22);
            return (
              <rect key={i} x={10 + i * 14.5} y={28 - barH} width="9" height={barH} rx="2" fill="var(--accent)" opacity={h} />
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{ms} ms</span>
          <span className="spec-sub">5 taps</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 80 34" width="76" height="32" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="30" x2="74" y2="30" stroke="var(--line)" strokeWidth="1" />
          {[0.4, 0.7, 1, 0.85, 0.5].map((m, i) => {
            const h = Math.max(4, Math.round((vel / 127) * 24 * m));
            const x = 14 + i * 13;
            return (
              <g key={i}>
                <line x1={x} y1="30" x2={x} y2={30 - h} stroke={i === 2 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="2.4" strokeLinecap="round" style={{ transition: 'y2 0.28s ease' }} />
                <circle cx={x} cy={30 - h} r="2.6" fill={i === 2 ? 'var(--accent)' : 'var(--accent-2)'} style={{ transition: 'cy 0.28s ease' }} />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">vel {vel}</span>
          <span className="spec-sub">127 max</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 86 38" width="82" height="34" aria-hidden="true">
          <line x1="4" y1="19" x2="82" y2="19" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <polyline points={pts.join(' ')} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {Array.from({ length: n + 1 }, (_, k) => (
            <circle key={k} cx={(4 + (k / n) * 76).toFixed(1)} cy="19" r="2.2" fill="var(--ink)" />
          ))}
        </svg>
        <span className="spec-readout">{n}× f₀</span>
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

  const grW = Math.round((pct / 100) * 80);

  return (
    <SpecimenCell id={245} label="Gain Reduction" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 92 22" width="88" height="20" className="spec-svg" aria-hidden="true">
          <rect x="6" y="6" width="80" height="8" rx="4" fill="var(--track)" />
          <rect x={86 - grW} y="6" width={grW} height="8" rx="4" fill="var(--accent)" style={{ transition: 'all 0.25s ease' }} />
          {[26, 46, 66].map(x => (
            <line key={x} x1={x} y1="15" x2={x} y2="19" stroke="var(--muted)" strokeWidth="0.9" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">{db} dB</span>
          <span className="spec-sub">comp GR</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 246. DJ CROSSFADER ==================== */
export const Cell246DJCrossfader: React.FC = () => {
  const [mix, setMix] = useState(65);
  const onStep = useCallback(() => setMix(prev => stepBoundedWalk(prev, 0, 100)), []);
  const loop = useAutonomousLoop({ id: 246, interval: [1650, 2650], onStep });
  const fx = 10 + (mix / 100) * 72;

  return (
    <SpecimenCell id={246} label="DJ Crossfader" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 92 26" width="88" height="24" className="spec-svg" aria-hidden="true">
          <rect x="8" y="10" width="76" height="6" rx="3" fill="var(--dark-card)" />
          {[20, 34, 46, 58, 72].map(x => (
            <line key={x} x1={x} y1="4" x2={x} y2="22" stroke="var(--line)" strokeWidth={x === 46 ? 1.5 : 0.9} />
          ))}
          <rect x={fx - 5} y="4" width="10" height="18" rx="2.5" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1" style={{ transition: 'x 0.35s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">A{100 - mix} · B{mix}</span>
          <span className="spec-sub">xfade</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 88 30" width="84" height="28" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="15" x2="82" y2="15" stroke="var(--line)" strokeWidth="1" />
          {Array.from({ length: 8 }, (_, i) => {
            const h = 10 + ((i * 7) % 16);
            const active = i + 1 === slice;
            return (
              <g key={i}>
                <rect x={8 + i * 9.5} y={15 - h / 2} width="6.5" height={h} rx="1.8" fill={active ? 'var(--accent)' : 'var(--track)'} />
                {active && <line x1={8 + i * 9.5} y1="2" x2={8 + i * 9.5} y2="28" stroke="var(--accent-2)" strokeWidth="1" strokeDasharray="2 1.5" />}
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">Slice {slice}/8</span>
          <span className="spec-sub">chop</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 80 32" width="76" height="30" className="spec-svg" aria-hidden="true">
          {[0, 1, 2, 3].map(i => {
            const h = 8 + i * 6;
            const active = i === step;
            return (
              <rect key={i} x={10 + i * 16} y={29 - h} width="12" height={h} rx="2" fill={active ? 'var(--accent)' : 'var(--track)'} />
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">Oct +{step + 1}</span>
          <span className="spec-sub">arp up</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 84 36" width="80" height="32" aria-hidden="true">
          <line x1="4" y1="18" x2="80" y2="18" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <path d={`M 4 18 Q 16 ${18 - cents * 0.42} 28 18 T 52 18 T 76 18`} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="16" cy={18 - cents * 0.21} r="2.2" fill="var(--ink)" />
          <circle cx="64" cy={18 - cents * 0.21} r="2.2" fill="var(--ink)" />
        </svg>
        <span className="spec-readout">±{cents} ¢</span>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 72 34" width="68" height="32" className="spec-svg" aria-hidden="true">
          <rect x="8" y="14" width="56" height="14" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {['1', '2', '3'].map((v, i) => {
            const down = active.includes(v);
            const x = 18 + i * 16;
            return (
              <g key={v} style={{ transform: `translateY(${down ? 4 : 0}px)`, transition: 'transform 0.2s ease' }}>
                <rect x={x - 3} y="3" width="6" height="12" rx="1.5" fill={down ? 'var(--accent)' : 'var(--ink)'} />
                <rect x={x - 5} y="2" width="10" height="3" rx="1" fill="var(--accent-2)" />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">V-{active}</span>
          <span className="spec-sub">piston</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 84 32" width="80" height="30" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="28" x2="78" y2="28" stroke="var(--line)" strokeWidth="1" />
          {Array.from({ length: 6 }, (_, i) => {
            const dist = Math.abs(i + 1 - peak);
            const h = dist === 0 ? 22 : dist === 1 ? 15 : 8;
            return (
              <rect key={i} x={10 + i * 11} y={28 - h} width="8.5" height={h} rx="1.8" fill={dist === 0 ? 'var(--accent)' : dist === 1 ? 'var(--accent-2)' : 'var(--track)'} />
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">Band #{peak}</span>
          <span className="spec-sub">FFT</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 76 34" width="72" height="32" className="spec-svg" aria-hidden="true">
          <line x1="10" y1="4" x2="66" y2="4" stroke="var(--muted)" strokeWidth="2" strokeLinecap="round" />
          {[26, 22.5, 19, 15.5, 12].map((h, i) => {
            const x = 16 + i * 11;
            const active = i === hit;
            return (
              <g key={i} transform={active ? `rotate(9 ${x} 4)` : undefined} style={{ transition: 'transform 0.25s ease' }}>
                <rect x={x - 2.5} y="5" width="5" height={h} rx="1.5" fill={active ? 'var(--accent-2)' : 'var(--ink)'} />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">Pipe #{hit + 1}</span>
          <span className="spec-sub">chime</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 257. PITCH WHEEL ==================== */
export const Cell257PitchWheel: React.FC = () => {
  const [semi, setSemi] = useState(4);
  const onStep = useCallback(() => setSemi(prev => stepBoundedWalk(prev, -12, 12)), []);
  const loop = useAutonomousLoop({ id: 257, interval: [1700, 2650], onStep });
  const py = Math.round(21 - (semi / 12) * 14);

  return (
    <SpecimenCell id={257} label="Pitch Wheel" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 26 44" width="24" height="42" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="14" height="36" rx="5" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="6" y1="22" x2="20" y2="22" stroke="var(--muted)" strokeWidth="0.9" strokeDasharray="2 1.5" />
          <rect x="8" y={py - 2.5} width="10" height="5" rx="1.5" fill="var(--accent)" style={{ transition: 'y 0.3s ease' }} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{semi > 0 ? `+${semi}` : semi}</span>
          <span className="spec-sub">semitones</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 84 28" width="80" height="26" className="spec-svg" aria-hidden="true">
          {stacks[inv].map((n, i) => {
            const x = 6 + i * 25;
            const root = n === 'C';
            return (
              <g key={i}>
                <rect x={x} y="3" width="22" height="22" rx="4.5" fill={root ? 'var(--accent)' : 'var(--track)'} />
                <text x={x + 11} y="18" textAnchor="middle" fontSize="11.5" fontWeight="800" fill={root ? 'var(--accent-ink)' : 'var(--ink)'}>{n}</text>
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout is-sm">Inv #{inv}</span>
          <span className="spec-sub">{inv === 0 ? 'root' : inv === 1 ? '1st inv' : '2nd inv'}</span>
        </div>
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
      <div className="spec-stack" style={{ width: '88%' }}>
        <svg className="spec-svg" viewBox="0 0 92 26" width="88" height="24" aria-hidden="true">
          <line x1="8" y1="14" x2="84" y2="14" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" />
          <line x1="46" y1="7" x2="46" y2="21" stroke="var(--line)" strokeWidth="1.2" strokeDasharray="2 2" />
          <circle cx="12" cy="14" r="3.5" fill="var(--ink)" />
          <circle cx={12 + (sw / 100) * 68} cy="14" r="4.2" fill="var(--accent)" />
          <circle cx="80" cy="14" r="3.5" fill="var(--ink)" />
        </svg>
        <span className="spec-readout">{sw}% swing</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 260. STYLUS GROOVE ==================== */
export const Cell260StylusGroove: React.FC = () => {
  const [um, setUm] = useState(25);
  const onStep = useCallback(() => setUm(prev => stepBoundedWalk(prev, 14, 48)), []);
  const loop = useAutonomousLoop({ id: 260, interval: [1850, 2850], onStep });
  const depth = 22 + (um % 8);

  return (
    <SpecimenCell id={260} label="Stylus Groove" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 76 38" width="72" height="34" aria-hidden="true">
          <path d={`M 6 12 L 24 12 L 38 ${depth} L 52 12 L 70 12 L 70 36 L 6 36 Z`} fill="var(--track)" fillOpacity="0.45" />
          <polyline points={`6,12 24,12 38,${depth} 52,12 70,12`} fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points={`34,4 42,4 38,${depth - 2}`} fill="var(--accent)" />
        </svg>
        <span className="spec-readout">{um} μm</span>
      </div>
    </SpecimenCell>
  );
};
