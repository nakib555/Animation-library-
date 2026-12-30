import React, { useCallback, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { stepBoundedWalk } from '../../utils/numberMotion';

/* 771. Formant F1/F2 */
export const Cell771FormantF1F2: React.FC = () => {
  const vowels = [
    { v: '/i/', f1: 280, f2: 2250, x1: 24, x2: 84 },
    { v: '/a/', f1: 710, f2: 1100, x1: 42, x2: 58 },
    { v: '/u/', f1: 310, f2: 870, x1: 26, x2: 46 }
  ];
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(i => (i + 1) % vowels.length), [vowels.length]);
  const loop = useAutonomousLoop({ id: 771, interval: [1550, 2400], onStep });
  const cur = vowels[idx];

  return (
    <SpecimenCell id={771} label="Formant F1/F2" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="25" x2="98" y2="25" stroke="var(--line)" strokeWidth="1" />
          <path
            d={`M 6 25 Q ${cur.x1 - 8} 25 ${cur.x1} 5 Q ${cur.x1 + 8} 20 ${(cur.x1 + cur.x2) / 2} 21 Q ${cur.x2 - 8} 21 ${cur.x2} 9 Q ${cur.x2 + 8} 25 98 25`}
            fill="var(--accent-soft)"
            stroke="var(--accent)"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <circle cx={cur.x1} cy="6" r="2" fill="var(--ink)" />
          <circle cx={cur.x2} cy="10" r="2" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{cur.v} {cur.f1}Hz</span>
          <span className="spec-sub">F2 {cur.f2}Hz</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 772. Reverb RT60 ms */
export const Cell772ReverbRT60: React.FC = () => {
  const [ms, setMs] = useState(1450);
  const onStep = useCallback(() => setMs(prev => stepBoundedWalk(prev, 350, 3200)), []);
  const loop = useAutonomousLoop({ id: 772, interval: [1550, 2450], onStep });
  const xEnd = 36 + Math.round((ms / 3200) * 58);

  return (
    <SpecimenCell id={772} label="Reverb RT60 ms" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="24" x2="98" y2="24" stroke="var(--line)" strokeDasharray="3 2" strokeWidth="1" />
          <path d={`M 10 5 Q ${(10 + xEnd) * 0.45} 21 ${xEnd} 24 L 98 24`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.9" strokeLinecap="round" />
          <circle cx={xEnd} cy="24" r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{(ms / 1000).toFixed(2)}s</span>
          <span className="spec-sub">−60 dB decay</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 773. Helmholtz Cavity */
export const Cell773HelmholtzCavity: React.FC = () => {
  const [hz, setHz] = useState(185);
  const onStep = useCallback(() => setHz(prev => stepBoundedWalk(prev, 75, 420)), []);
  const loop = useAutonomousLoop({ id: 773, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={773} label="Helmholtz Cavity" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="22" cy="25" r="12" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="18" y="6" width="8" height="9" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="22" y1="5" x2="22" y2="15" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="22" cy="25" r={3 + (hz / 420) * 5} fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="2 1.5" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{hz} Hz</span>
          <span className="spec-sub">neck spring</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 774. Standing Node λ */
export const Cell774StandingNode: React.FC = () => {
  const [n, setN] = useState(3);
  const onStep = useCallback(() => setN(p => (p >= 5 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 774, interval: [1400, 2200], onStep });
  const seg = 84 / n;
  const topD = Array.from({ length: n }, (_, i) => `Q ${10 + i * seg + seg / 2} ${i % 2 === 0 ? 4 : 26} ${10 + (i + 1) * seg} 15`).join(' ');
  const botD = Array.from({ length: n }, (_, i) => `Q ${10 + i * seg + seg / 2} ${i % 2 === 0 ? 26 : 4} ${10 + (i + 1) * seg} 15`).join(' ');

  return (
    <SpecimenCell id={774} label="Standing Node λ" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="10" y1="15" x2="94" y2="15" stroke="var(--line)" strokeWidth="0.9" />
          <path d={`M 10 15 ${topD}`} fill="none" stroke="var(--accent)" strokeWidth="1.7" />
          <path d={`M 10 15 ${botD}`} fill="none" stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="2 2" />
          {Array.from({ length: n + 1 }, (_, i) => (
            <circle key={i} cx={10 + i * seg} cy="15" r="2.2" fill="var(--ink)" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{n} λ/2</span>
          <span className="spec-sub">{n + 1} nodes</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 775. Organ Pipe Rank */
export const Cell775OrganPipeRank: React.FC = () => {
  const ranks = [32, 16, 8, 4, 2];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(i => (i + 1) % ranks.length), [ranks.length]);
  const loop = useAutonomousLoop({ id: 775, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={775} label="Organ Pipe Rank" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          {ranks.map((r, i) => {
            const h = 30 - i * 4.5;
            const on = i === idx;
            return (
              <g key={r}>
                <rect x={6 + i * 7} y={35 - h} width="5" height={h} rx="1" fill={on ? 'var(--accent)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="0.9" />
                <polygon points={`${6 + i * 7},35 ${11 + i * 7},35 ${8.5 + i * 7},39`} fill="var(--ink)" />
              </g>
            );
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ranks[idx]}′</span>
          <span className="spec-sub">principal</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 776. Chladni Sand Mode */
export const Cell776ChladniSandMode: React.FC = () => {
  const [m, setM] = useState(2);
  const [n, setN] = useState(3);
  const onStep = useCallback(() => {
    setM(prev => stepBoundedWalk(prev, 1, 5));
    setN(prev => stepBoundedWalk(prev, 2, 6));
  }, []);
  const loop = useAutonomousLoop({ id: 776, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={776} label="Chladni Sand Mode" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="5" y="5" width="32" height="32" rx="2" fill="var(--track)" opacity="0.24" stroke="var(--ink)" strokeWidth="1.4" />
          <path d={`M 5 ${21 - m * 2} Q 21 ${21 + n * 2} 37 ${21 - m * 2}`} fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <path d={`M 5 ${21 + m * 2} Q 21 ${21 - n * 2} 37 ${21 + m * 2}`} fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <circle cx="21" cy="21" r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">({m},{n})</span>
          <span className="spec-sub">nodal sand</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 777. Phon Loudness */
export const Cell777PhonLoudness: React.FC = () => {
  const [phon, setPhon] = useState(60);
  const onStep = useCallback(() => setPhon(prev => stepBoundedWalk(Math.round(prev / 10), 2, 9) * 10), []);
  const loop = useAutonomousLoop({ id: 777, interval: [1550, 2400], onStep });
  const cy = Math.round(24 - (phon / 90) * 15);

  return (
    <SpecimenCell id={777} label="Phon Loudness" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 8 10 Q 34 26 62 20 Q 82 14 96 18" fill="none" stroke="var(--track)" strokeWidth="1.3" />
          <path d={`M 8 ${cy - 4} Q 34 ${cy + 10} 62 ${cy + 4} Q 82 ${cy - 2} 96 ${cy + 2}`} fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx="52" cy={cy + 4} r="2.3" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{phon} phon</span>
          <span className="spec-sub">{Math.pow(2, (phon - 40) / 10).toFixed(1)} sone</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 778. Corner Bass Trap */
export const Cell778CornerBassTrap: React.FC = () => {
  const [hz, setHz] = useState(68);
  const onStep = useCallback(() => setHz(prev => stepBoundedWalk(prev, 42, 125)), []);
  const loop = useAutonomousLoop({ id: 778, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={778} label="Corner Bass Trap" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <polyline points="6,36 6,6 36,6" fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <polygon points="8,8 26,8 8,26" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M 19 25 Q 25 19 32 22" fill="none" stroke="var(--ink)" strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">−{Math.round(800 / hz)}dB</span>
          <span className="spec-sub">@ {hz}Hz mode</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 779. QRD Diffuser Well */
export const Cell779QRDDiffuserWell: React.FC = () => {
  const [seed, setSeed] = useState(2);
  const wells = [1, 4, 2, 2, 4, 1, 0];
  const onStep = useCallback(() => setSeed(s => (s + 1) % 7), []);
  const loop = useAutonomousLoop({ id: 779, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={779} label="QRD Diffuser Well" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="10" y1="26" x2="94" y2="26" stroke="var(--ink)" strokeWidth="1.2" />
          {wells.map((_, i) => {
            const h = 5 + wells[(i + seed) % wells.length] * 4.5;
            return <rect key={i} x={14 + i * 11} y={26 - h} width="8" height={h} rx="1" fill={i === 3 ? 'var(--accent)' : 'var(--ink)'} opacity={i === 3 ? 1 : 0.72} />;
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">QRD-7</span>
          <span className="spec-sub">n² mod 7</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 780. Sub Octave Flip */
export const Cell780SubOctaveFlip: React.FC = () => {
  const [div, setDiv] = useState(2);
  const onStep = useCallback(() => setDiv(d => (d >= 8 ? 2 : d * 2)), []);
  const loop = useAutonomousLoop({ id: 780, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={780} label="Sub Octave Flip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <polyline fill="none" stroke="var(--muted)" strokeWidth="1.1" points="6,11 14,11 14,5 22,5 22,11 30,11 30,5 38,5 38,11 46,11 46,5 54,5 54,11 62,11 62,5 70,5 70,11 98,11" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="1.9" points={`6,24 ${div * 8},24 ${div * 8},16 ${div * 14},16 ${div * 14},24 98,24`} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">÷{div}</span>
          <span className="spec-sub">{Math.round(440 / div)} Hz sub</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 781. Binaural Beat Hz */
export const Cell781BinauralBeat: React.FC = () => {
  const [beat, setBeat] = useState(10);
  const onStep = useCallback(() => setBeat(prev => stepBoundedWalk(prev, 4, 24)), []);
  const loop = useAutonomousLoop({ id: 781, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={781} label="Binaural Beat Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 6 15 Q 20 5 34 15 T 62 15 T 90 15" fill="none" stroke="var(--ink)" strokeWidth="1.3" opacity="0.6" />
          <path d={`M 6 15 Q ${16 + beat * 0.2} 6 ${28 + beat * 0.3} 15 T ${54 + beat * 0.5} 15 T 98 15`} fill="none" stroke="var(--accent)" strokeWidth="1.8" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ color: 'var(--accent)' }}>Δ{beat} Hz</span>
          <span className="spec-sub">200L · {200 + beat}R</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 782. Whisper Ellipse */
export const Cell782WhisperEllipse: React.FC = () => {
  const [hops, setHops] = useState(2);
  const onStep = useCallback(() => setHops(h => (h >= 5 ? 1 : h + 1)), []);
  const loop = useAutonomousLoop({ id: 782, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={782} label="Whisper Ellipse" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <ellipse cx="52" cy="15" rx="44" ry="11.5" fill="var(--track)" opacity="0.2" stroke="var(--ink)" strokeWidth="1.3" />
          <polyline points="26,15 44,4 78,15" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
          <polyline points="26,15 62,26 78,15" fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="2 2" />
          <circle cx="26" cy="15" r="2.5" fill="var(--ink)" />
          <circle cx="78" cy="15" r="2.5" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">F1→F2</span>
          <span className="spec-sub">{hops} bounces</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 783. Anechoic Wedge */
export const Cell783AnechoicWedge: React.FC = () => {
  const [db, setDb] = useState(-14);
  const onStep = useCallback(() => setDb(prev => stepBoundedWalk(prev, -24, -4)), []);
  const loop = useAutonomousLoop({ id: 783, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={783} label="Anechoic Wedge" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          {[6, 15, 24, 33].map(y => (
            <polygon key={y} points={`6,${y} 30,${y + 3.5} 6,${y + 7}`} fill="var(--track)" opacity="0.7" stroke="var(--ink)" strokeWidth="1.1" strokeLinejoin="round" />
          ))}
          <polyline points="38,14 23,18 32,22 20,25" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{db} dBA</span>
          <span className="spec-sub">99.8% abs</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 784. Glottal Pulse Hz */
export const Cell784GlottalPulse: React.FC = () => {
  const [f0, setF0] = useState(125);
  const onStep = useCallback(() => setF0(prev => stepBoundedWalk(prev, 85, 255)), []);
  const loop = useAutonomousLoop({ id: 784, interval: [1500, 2350], onStep });
  const gap = Math.max(14, Math.round(32 - ((f0 - 85) / 170) * 16));

  return (
    <SpecimenCell id={784} label="Glottal Pulse Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="24" x2="98" y2="24" stroke="var(--line)" strokeWidth="1" />
          <path
            d={`M 6 24 Q ${6 + gap * 0.4} 5 ${6 + gap * 0.7} 24 L ${6 + gap} 24 Q ${6 + gap * 1.4} 5 ${6 + gap * 1.7} 24 L ${6 + gap * 2} 24 Q ${6 + gap * 2.4} 5 ${6 + gap * 2.7} 24 L 98 24`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.8"
          />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{f0} Hz</span>
          <span className="spec-sub">F₀ vocal fold</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 785. Sibilance Notch */
export const Cell785SibilanceNotch: React.FC = () => {
  const [khz, setKhz] = useState(6.2);
  const onStep = useCallback(() => setKhz(prev => Number((stepBoundedWalk(Math.round(prev * 10), 45, 92) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 785, interval: [1550, 2400], onStep });
  const nx = 18 + Math.round(((khz - 4.5) / 4.7) * 68);

  return (
    <SpecimenCell id={785} label="Sibilance Notch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="10" x2="98" y2="10" stroke="var(--line)" strokeDasharray="3 2" strokeWidth="1" />
          <path d={`M 6 10 L ${nx - 10} 10 Q ${nx} 27 ${nx + 10} 10 L 98 10`} fill="none" stroke="var(--accent)" strokeWidth="2" />
          <circle cx={nx} cy="19" r="2" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{khz.toFixed(1)}kHz</span>
          <span className="spec-sub">de-ess −6dB</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 786. Bell Partial Modes */
export const Cell786BellPartialModes: React.FC = () => {
  const modes = ['Hum 0.5×', 'Prime 1×', 'Tierce 1.2×', 'Quint 1.5×', 'Nominal 2×'];
  const [idx, setIdx] = useState(1);
  const onStep = useCallback(() => setIdx(i => (i + 1) % modes.length), [modes.length]);
  const loop = useAutonomousLoop({ id: 786, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={786} label="Bell Partial Modes" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 14 9 C 14 6 28 6 28 9 L 33 30 L 36 33 L 6 33 L 9 30 Z" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="21" cy="34" r="2.2" fill="var(--accent)" />
          <path d={`M 5 ${20 - idx * 2} Q 2 24 5 28 M 37 ${20 - idx * 2} Q 40 24 37 28`} fill="none" stroke="var(--accent)" strokeWidth="1.3" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{modes[idx]}</span>
          <span className="spec-sub">bronze modal</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 787. Marimba Arch Cut */
export const Cell787MarimbaArchCut: React.FC = () => {
  const [cent, setCent] = useState(4);
  const onStep = useCallback(() => setCent(prev => stepBoundedWalk(prev, -12, 12)), []);
  const loop = useAutonomousLoop({ id: 787, interval: [1600, 2500], onStep });
  const arch = 14 + Math.round((cent + 12) / 3);

  return (
    <SpecimenCell id={787} label="Marimba Arch Cut" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d={`M 8 6 L 96 6 L 96 22 Q 52 ${arch} 8 22 Z`} fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="26" cy="14" r="1.8" fill="var(--accent)" />
          <circle cx="78" cy="14" r="1.8" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{cent >= 0 ? `+${cent}` : cent} ¢</span>
          <span className="spec-sub">rosewood 4:1</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 788. Horn Cutoff Hz */
export const Cell788HornCutoff: React.FC = () => {
  const [fc, setFc] = useState(380);
  const onStep = useCallback(() => setFc(prev => stepBoundedWalk(prev, 180, 750)), []);
  const loop = useAutonomousLoop({ id: 788, interval: [1600, 2500], onStep });
  const flare = 6 + Math.round(((fc - 180) / 570) * 6);

  return (
    <SpecimenCell id={788} label="Horn Cutoff Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d={`M 10 13 Q 58 12 94 ${15 - flare} L 94 ${15 + flare} Q 58 18 10 17 Z`} fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.3" />
          <path d="M 97 8 Q 102 15 97 22" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">fc {fc}Hz</span>
          <span className="spec-sub">exp flare</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 789. Anti-Noise Null */
export const Cell789AntiNoiseNull: React.FC = () => {
  const [cancelDb, setCancelDb] = useState(28);
  const onStep = useCallback(() => setCancelDb(prev => stepBoundedWalk(prev, 14, 38)), []);
  const loop = useAutonomousLoop({ id: 789, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={789} label="Anti-Noise Null" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="15" x2="98" y2="15" stroke="var(--green)" strokeWidth="1.4" />
          <path d="M 6 15 Q 18 3 30 15 T 54 15 T 78 15 T 98 15" fill="none" stroke="var(--accent)" strokeWidth="1.3" />
          <path d="M 6 15 Q 18 27 30 15 T 54 15 T 78 15 T 98 15" fill="none" stroke="var(--accent-2)" strokeWidth="1.3" strokeDasharray="3 2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ color: 'var(--green)' }}>−{cancelDb} dB</span>
          <span className="spec-sub">180° inverted</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 790. Chirp Spectrogram */
export const Cell790ChirpSpectrogram: React.FC = () => {
  const [sweep, setSweep] = useState(22);
  const onStep = useCallback(() => setSweep(s => (s >= 88 ? 20 : s + 17)), []);
  const loop = useAutonomousLoop({ id: 790, interval: [1300, 2100], onStep });
  const endY = 8 + Math.round((sweep / 88) * 16);

  return (
    <SpecimenCell id={790} label="Chirp Spectrogram" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="3" width="96" height="24" rx="3" fill="var(--dark-card)" />
          <path d={`M 10 6 Q 48 10 94 ${endY}`} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
          <path d={`M 10 11 Q 48 15 94 ${Math.min(26, endY + 4)}`} fill="none" stroke="var(--accent-2)" strokeWidth="1" opacity="0.6" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{sweep} kHz</span>
          <span className="spec-sub">FM down-sweep</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 791. Comb Notch Bins */
export const Cell791CombNotchBins: React.FC = () => {
  const [notches, setNotches] = useState(4);
  const onStep = useCallback(() => setNotches(prev => stepBoundedWalk(prev, 2, 8)), []);
  const loop = useAutonomousLoop({ id: 791, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={791} label="Comb Notch Bins" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="8" x2="98" y2="8" stroke="var(--line)" strokeWidth="1" />
          {Array.from({ length: notches }, (_, i) => {
            const x = 14 + (i * 76) / Math.max(1, notches - 1);
            return <path key={i} d={`M ${x - 6} 8 Q ${x} 26 ${x + 6} 8`} fill="none" stroke="var(--accent)" strokeWidth="1.6" />;
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{notches} dips</span>
          <span className="spec-sub">{Math.round(1000 / notches)} Hz comb</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 792. Haas Delay ms */
export const Cell792HaasDelay: React.FC = () => {
  const [ms, setMs] = useState(14);
  const onStep = useCallback(() => setMs(prev => stepBoundedWalk(prev, 2, 32)), []);
  const loop = useAutonomousLoop({ id: 792, interval: [1550, 2400], onStep });
  const x2 = 24 + Math.round((ms / 32) * 64);

  return (
    <SpecimenCell id={792} label="Haas Delay ms" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="25" x2="98" y2="25" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="18" y1="25" x2="18" y2="5" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
          <line x1={x2} y1="25" x2={x2} y2="10" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="18" y1="15" x2={x2} y2="15" stroke="var(--muted)" strokeDasharray="2 2" strokeWidth="1" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">+{ms} ms</span>
          <span className="spec-sub">precedence ear</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 793. Plate Spring Mode */
export const Cell793PlateSpringMode: React.FC = () => {
  const [decay, setDecay] = useState(2.4);
  const onStep = useCallback(() => setDecay(prev => Number((stepBoundedWalk(Math.round(prev * 10), 8, 46) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 793, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={793} label="Plate Spring Mode" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="6" y="7" width="30" height="28" rx="2" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <path d={`M 10 21 Q 15 ${10 - decay * 1.2} 21 21 T 32 21`} fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <circle cx="10" cy="11" r="1.5" fill="var(--ink)" />
          <circle cx="32" cy="11" r="1.5" fill="var(--ink)" />
          <circle cx="10" cy="31" r="1.5" fill="var(--ink)" />
          <circle cx="32" cy="31" r="1.5" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{decay.toFixed(1)}s</span>
          <span className="spec-sub">EMT 140 steel</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 794. Acoustic Slats */
export const Cell794AcousticSlats: React.FC = () => {
  const [ratio, setRatio] = useState(32);
  const onStep = useCallback(() => setRatio(prev => stepBoundedWalk(prev, 15, 55)), []);
  const loop = useAutonomousLoop({ id: 794, interval: [1550, 2400], onStep });
  const slatW = Math.max(4, Math.round((1 - ratio / 100) * 11));

  return (
    <SpecimenCell id={794} label="Acoustic Slats" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="4" width="96" height="22" rx="3" fill="var(--dark-card)" />
          {[0, 1, 2, 3, 4, 5].map(i => (
            <rect key={i} x={10 + i * 15} y="6" width={slatW} height="18" rx="1" fill="var(--accent)" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{ratio}% open</span>
          <span className="spec-sub">Helmholtz</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 795. Infrasound 12Hz */
export const Cell795Infrasound12Hz: React.FC = () => {
  const [hz, setHz] = useState(12);
  const onStep = useCallback(() => setHz(prev => stepBoundedWalk(prev, 4, 19)), []);
  const loop = useAutonomousLoop({ id: 795, interval: [1550, 2400], onStep });
  const half = Math.round(48 - hz * 1.4);

  return (
    <SpecimenCell id={795} label="Infrasound 12Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="15" x2="98" y2="15" stroke="var(--line)" strokeWidth="1" />
          <path d={`M 6 15 Q ${6 + half * 0.5} 3 ${6 + half} 15 T ${6 + half * 2} 15`} fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{hz} Hz</span>
          <span className="spec-sub">λ={Math.round(343 / hz)}m wave</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 796. Sonic N-Wave */
export const Cell796SonicNWave: React.FC = () => {
  const [psf, setPsf] = useState(1.8);
  const onStep = useCallback(() => setPsf(prev => Number((stepBoundedWalk(Math.round(prev * 10), 8, 36) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 796, interval: [1550, 2400], onStep });
  const amp = Math.round((psf / 3.6) * 11);

  return (
    <SpecimenCell id={796} label="Sonic N-Wave" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="15" x2="98" y2="15" stroke="var(--line)" strokeDasharray="2 2" strokeWidth="1" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2" points={`8,15 26,${15 - amp} 78,${15 + amp} 96,15`} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{psf.toFixed(1)} psf</span>
          <span className="spec-sub">sonic boom</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 797. Syllable Meter */
export const Cell797SyllableMeter: React.FC = () => {
  const [beats, setBeats] = useState(5);
  const onStep = useCallback(() => setBeats(b => (b === 5 ? 7 : b === 7 ? 10 : 5)), []);
  const loop = useAutonomousLoop({ id: 797, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={797} label="Syllable Meter" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="24" x2="98" y2="24" stroke="var(--line)" strokeWidth="1" />
          {Array.from({ length: beats }, (_, i) => {
            const x = 10 + i * (84 / beats);
            const stressed = i % 2 === 1;
            return <rect key={i} x={x} y={stressed ? 6 : 14} width={Math.max(4, 62 / beats)} height={stressed ? 18 : 10} rx="1.5" fill={stressed ? 'var(--accent)' : 'var(--accent-2)'} />;
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{beats} syl</span>
          <span className="spec-sub">metrical line</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 798. Resonance Peak Q */
export const Cell798ResonancePeakQ: React.FC = () => {
  const [q, setQ] = useState(4.5);
  const onStep = useCallback(() => setQ(prev => Number((stepBoundedWalk(Math.round(prev * 10), 10, 120) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 798, interval: [1550, 2400], onStep });
  const span = Math.max(6, Math.round(32 - q * 2));

  return (
    <SpecimenCell id={798} label="Resonance Peak Q" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="25" x2="98" y2="25" stroke="var(--line)" strokeWidth="1" />
          <path d={`M 8 25 L ${52 - span} 25 Q 52 -6 ${52 + span} 25 L 96 25`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Q={q.toFixed(1)}</span>
          <span className="spec-sub">bandpass factor</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 799. Cochlea Tonotopic */
export const Cell799CochleaTonotopic: React.FC = () => {
  const [khz, setKhz] = useState(4.2);
  const onStep = useCallback(() => setKhz(prev => Number((stepBoundedWalk(Math.round(prev * 10), 4, 160) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 799, interval: [1550, 2400], onStep });
  const ang = ((khz / 16) * 2.2) * Math.PI;
  const r = 13 - (khz / 16) * 8;

  return (
    <SpecimenCell id={799} label="Cochlea Tonotopic" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 8 34 A 15 15 0 1 1 35 20 A 10 10 0 1 1 16 20 A 5 5 0 1 1 25 20" fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx={21 + Math.cos(ang) * r} cy={21 + Math.sin(ang) * r} r="3" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{khz.toFixed(1)} kHz</span>
          <span className="spec-sub">basilar spot</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 800. SPL Threshold dB */
export const Cell800SPLThreshold: React.FC = () => {
  const [spl, setSpl] = useState(74);
  const onStep = useCallback(() => setSpl(prev => stepBoundedWalk(prev, 25, 118)), []);
  const loop = useAutonomousLoop({ id: 800, interval: [1500, 2350], onStep });
  const activeBars = Math.round(((spl - 20) / 100) * 10);

  return (
    <SpecimenCell id={800} label="SPL Threshold dB" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="72" y1="3" x2="72" y2="27" stroke="var(--accent)" strokeDasharray="2 2" strokeWidth="1" />
          {Array.from({ length: 10 }, (_, i) => (
            <rect
              key={i}
              x={8 + i * 9}
              y={22 - i * 1.4}
              width="6"
              height={6 + i * 1.4}
              rx="1"
              fill={i < activeBars ? (i > 7 ? 'var(--accent)' : 'var(--green)') : 'var(--track)'}
            />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ color: spl > 95 ? 'var(--accent)' : 'var(--ink)' }}>{spl} dB</span>
          <span className="spec-sub">{spl > 95 ? 'hearing limit' : 'ambient SPL'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
