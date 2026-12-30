import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 771. Formant F1/F2 */
export const Cell771FormantF1F2: React.FC = () => {
  const vowels = [
    { v: '/i/', f1: 280, f2: 2250 },
    { v: '/a/', f1: 710, f2: 1100 },
    { v: '/u/', f1: 310, f2: 870 }
  ];
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(i => (i + 1) % vowels.length), [vowels.length]);
  const loop = useAutonomousLoop({ id: 771, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={771} label="Formant F1/F2" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>{vowels[idx].v} {vowels[idx].f1}Hz</span>
        <span className="roman-sub">F2 = {vowels[idx].f2} Hz</span>
      </div>
    </SpecimenCell>
  );
};

/* 772. Reverb RT60 ms */
export const Cell772ReverbRT60: React.FC = () => {
  const [ms, setMs] = useState(1450);
  const onStep = useCallback(() => setMs(prev => stepBoundedWalk(prev, 350, 3200)), []);
  const loop = useAutonomousLoop({ id: 772, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={772} label="Reverb RT60 ms" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 28" width="80" height="26" aria-hidden="true">
          <path d={`M 4 4 Q ${20 + (ms / 3200) * 35} 22 80 26`} fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="roman-sub">-60dB @ {(ms / 1000).toFixed(2)}s</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{hz} Hz</span>
        <span className="roman-sub">neck resonance</span>
      </div>
    </SpecimenCell>
  );
};

/* 774. Standing Node λ */
export const Cell774StandingNode: React.FC = () => {
  const [n, setN] = useState(3);
  const onStep = useCallback(() => setN(p => (p >= 5 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 774, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={774} label="Standing Node λ" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{n} λ/2</span>
        <span className="roman-sub">{n + 1} nodes</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.26rem' }}>{ranks[idx]}′</span>
        <span className="roman-sub">principal rank</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 38" width="34" height="34" aria-hidden="true">
          <rect x="4" y="4" width="30" height="30" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="4" y1={19 - m * 2} x2="34" y2={19 + m * 2} stroke="var(--accent)" strokeWidth="1.4" />
          <line x1={19 - n * 2} y1="4" x2={19 + n * 2} y2="34" stroke="var(--accent)" strokeWidth="1.4" />
        </svg>
        <span className="gauge-val">({m},{n})</span>
      </div>
    </SpecimenCell>
  );
};

/* 777. Phon Loudness */
export const Cell777PhonLoudness: React.FC = () => {
  const [phon, setPhon] = useState(60);
  const onStep = useCallback(() => setPhon(prev => stepBoundedWalk(Math.round(prev / 10), 2, 9) * 10), []);
  const loop = useAutonomousLoop({ id: 777, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={777} label="Phon Loudness" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{phon} phon</span>
        <span className="roman-sub">{Math.pow(2, (phon - 40) / 10).toFixed(1)} sone</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>−{Math.round(800 / hz)} dB</span>
        <span className="roman-sub">@ {hz} Hz mode</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3, alignItems: 'flex-end', height: 22 }}>
          {wells.map((_, i) => {
            const h = 4 + wells[(i + seed) % wells.length] * 4;
            return <span key={i} style={{ width: 6, height: h, background: i === 3 ? 'var(--accent)' : 'var(--ink)', borderRadius: 1 }} />;
          })}
        </div>
        <span className="roman-sub">n² mod 7</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>÷{div}</span>
        <span className="roman-sub">{Math.round(440 / div)} Hz sub</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: 'var(--accent)' }}>Δ{beat} Hz</span>
        <span className="roman-sub">200L · {200 + beat}R</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>F1 → F2</span>
        <span className="roman-sub">{hops} dome bounces</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{db} dBA</span>
        <span className="roman-sub">99.8% absorb</span>
      </div>
    </SpecimenCell>
  );
};

/* 784. Glottal Pulse Hz */
export const Cell784GlottalPulse: React.FC = () => {
  const [f0, setF0] = useState(125);
  const onStep = useCallback(() => setF0(prev => stepBoundedWalk(prev, 85, 255)), []);
  const loop = useAutonomousLoop({ id: 784, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={784} label="Glottal Pulse Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{f0} Hz</span>
        <span className="roman-sub">F₀ vocal fold</span>
      </div>
    </SpecimenCell>
  );
};

/* 785. Sibilance Notch */
export const Cell785SibilanceNotch: React.FC = () => {
  const [khz, setKhz] = useState(6.2);
  const onStep = useCallback(() => setKhz(prev => Number((stepBoundedWalk(Math.round(prev * 10), 45, 92) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 785, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={785} label="Sibilance Notch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{khz.toFixed(1)} kHz</span>
        <span className="roman-sub">de-ess −6dB</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.14rem' }}>{modes[idx]}</span>
        <span className="roman-sub">bronze modal</span>
      </div>
    </SpecimenCell>
  );
};

/* 787. Marimba Arch Cut */
export const Cell787MarimbaArchCut: React.FC = () => {
  const [cent, setCent] = useState(4);
  const onStep = useCallback(() => setCent(prev => stepBoundedWalk(prev, -12, 12)), []);
  const loop = useAutonomousLoop({ id: 787, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={787} label="Marimba Arch Cut" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{cent >= 0 ? `+${cent}` : cent} ¢</span>
        <span className="roman-sub">rosewood 4:1</span>
      </div>
    </SpecimenCell>
  );
};

/* 788. Horn Cutoff Hz */
export const Cell788HornCutoff: React.FC = () => {
  const [fc, setFc] = useState(380);
  const onStep = useCallback(() => setFc(prev => stepBoundedWalk(prev, 180, 750)), []);
  const loop = useAutonomousLoop({ id: 788, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={788} label="Horn Cutoff Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>fc {fc}Hz</span>
        <span className="roman-sub">exp flare</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: 'var(--green)' }}>−{cancelDb} dB</span>
        <span className="roman-sub">180° inverted</span>
      </div>
    </SpecimenCell>
  );
};

/* 790. Chirp Spectrogram */
export const Cell790ChirpSpectrogram: React.FC = () => {
  const [sweep, setSweep] = useState(22);
  const onStep = useCallback(() => setSweep(s => (s >= 88 ? 20 : s + 17)), []);
  const loop = useAutonomousLoop({ id: 790, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={790} label="Chirp Spectrogram" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>{sweep} kHz</span>
        <span className="roman-sub">FM down-sweep</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{notches} dips</span>
        <span className="roman-sub">{Math.round(1000 / notches)} Hz comb</span>
      </div>
    </SpecimenCell>
  );
};

/* 792. Haas Delay ms */
export const Cell792HaasDelay: React.FC = () => {
  const [ms, setMs] = useState(14);
  const onStep = useCallback(() => setMs(prev => stepBoundedWalk(prev, 2, 32)), []);
  const loop = useAutonomousLoop({ id: 792, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={792} label="Haas Delay ms" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>+{ms} ms</span>
        <span className="roman-sub">precedence ear</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{decay.toFixed(1)}s</span>
        <span className="roman-sub">EMT 140 steel</span>
      </div>
    </SpecimenCell>
  );
};

/* 794. Acoustic Slats */
export const Cell794AcousticSlats: React.FC = () => {
  const [ratio, setRatio] = useState(32);
  const onStep = useCallback(() => setRatio(prev => stepBoundedWalk(prev, 15, 55)), []);
  const loop = useAutonomousLoop({ id: 794, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={794} label="Acoustic Slats" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{ratio}% open</span>
        <span className="roman-sub">slat Helmholtz</span>
      </div>
    </SpecimenCell>
  );
};

/* 795. Infrasound 12Hz */
export const Cell795Infrasound12Hz: React.FC = () => {
  const [hz, setHz] = useState(12);
  const onStep = useCallback(() => setHz(prev => stepBoundedWalk(prev, 4, 19)), []);
  const loop = useAutonomousLoop({ id: 795, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={795} label="Infrasound 12Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{hz} Hz</span>
        <span className="roman-sub">λ={Math.round(343 / hz)}m wave</span>
      </div>
    </SpecimenCell>
  );
};

/* 796. Sonic N-Wave */
export const Cell796SonicNWave: React.FC = () => {
  const [psf, setPsf] = useState(1.8);
  const onStep = useCallback(() => setPsf(prev => Number((stepBoundedWalk(Math.round(prev * 10), 8, 36) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 796, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={796} label="Sonic N-Wave" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 28" width="76" height="26" aria-hidden="true">
          <polyline fill="none" stroke="var(--accent)" strokeWidth="2" points="6,14 22,4 58,24 74,14" />
        </svg>
        <span className="roman-sub">{psf.toFixed(1)} psf boom</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{beats} syl</span>
        <span className="roman-sub">metrical line</span>
      </div>
    </SpecimenCell>
  );
};

/* 798. Resonance Peak Q */
export const Cell798ResonancePeakQ: React.FC = () => {
  const [q, setQ] = useState(4.5);
  const onStep = useCallback(() => setQ(prev => Number((stepBoundedWalk(Math.round(prev * 10), 10, 120) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 798, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={798} label="Resonance Peak Q" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>Q={q.toFixed(1)}</span>
        <span className="roman-sub">bandpass factor</span>
      </div>
    </SpecimenCell>
  );
};

/* 799. Cochlea Tonotopic */
export const Cell799CochleaTonotopic: React.FC = () => {
  const [khz, setKhz] = useState(4.2);
  const onStep = useCallback(() => setKhz(prev => Number((stepBoundedWalk(Math.round(prev * 10), 4, 160) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 799, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={799} label="Cochlea Tonotopic" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{khz.toFixed(1)} kHz</span>
        <span className="roman-sub">basilar spot</span>
      </div>
    </SpecimenCell>
  );
};

/* 800. SPL Threshold dB */
export const Cell800SPLThreshold: React.FC = () => {
  const [spl, setSpl] = useState(74);
  const onStep = useCallback(() => setSpl(prev => stepBoundedWalk(prev, 25, 118)), []);
  const loop = useAutonomousLoop({ id: 800, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={800} label="SPL Threshold dB" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: spl > 95 ? 'var(--accent)' : 'var(--ink)' }}>{spl} dB</span>
        <span className="roman-sub">{spl > 95 ? 'hearing limit' : 'ambient SPL'}</span>
      </div>
    </SpecimenCell>
  );
};
