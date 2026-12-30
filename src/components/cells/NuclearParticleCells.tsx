import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 831. Cloud Ion Track */
export const Cell831CloudTrack: React.FC = () => {
  const [ev, setEv] = useState(4);
  const onStep = useCallback(() => setEv(p => (p % 8) + 1), []);
  const loop = useAutonomousLoop({ id: 831, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={831} label="Cloud Ion Track" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <rect x="4" y="2" width="84" height="30" rx="5" fill="var(--dark-card)" />
          {Array.from({ length: Math.min(5, ev) }, (_, i) => (
            <path key={i} d={`M10,${6 + i * 5} Q45,${10 + (i % 2 ? 12 : -4)} 82,${4 + i * 6}`} fill="none" stroke={i === 0 ? 'var(--accent)' : '#e2e8f0'} strokeWidth="1.2" opacity="0.85" />
          ))}
        </svg>
        <span className="roman-sub">{ev} Tracks</span>
      </div>
    </SpecimenCell>
  );
};

/* 832. Cyclotron Dee */
export const Cell832CyclotronDee: React.FC = () => {
  const [mev, setMev] = useState(18);
  const onStep = useCallback(() => setMev(p => (p >= 42 ? 6 : p + 6)), []);
  const loop = useAutonomousLoop({ id: 832, interval: [1200, 1950], onStep });
  const rings = Math.max(1, Math.round(mev / 8));

  return (
    <SpecimenCell id={832} label="Cyclotron Dee" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <path d="M20,4 A18,18 0 0,0 20,40 Z" fill="var(--track)" />
          <path d="M24,4 A18,18 0 0,1 24,40 Z" fill="var(--track)" />
          {Array.from({ length: rings }, (_, i) => (
            <circle key={i} cx="22" cy="22" r={3 + i * 3} fill="none" stroke="var(--accent)" strokeWidth="1.3" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{mev}MeV</span>
      </div>
    </SpecimenCell>
  );
};

/* 833. Tokamak Twist q */
export const Cell833TokamakTwist: React.FC = () => {
  const [q, setQ] = useState(3);
  const onStep = useCallback(() => setQ(p => stepBoundedWalk(p, 2, 6)), []);
  const loop = useAutonomousLoop({ id: 833, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={833} label="Tokamak Twist q" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 42" width="42" height="38" aria-hidden="true">
          <ellipse cx="23" cy="21" rx="18" ry="13" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
          <ellipse cx="23" cy="21" rx="7" ry="4" fill="none" stroke="var(--ink)" strokeWidth="1.1" />
          <ellipse cx="23" cy="21" rx="13" ry="8.5" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray={`${q * 2} 3`} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>q={q}.0</span>
      </div>
    </SpecimenCell>
  );
};

/* 834. Cherenkov Cone */
export const Cell834CherenkovCone: React.FC = () => {
  const [beta, setBeta] = useState(84);
  const onStep = useCallback(() => setBeta(p => stepBoundedWalk(p, 76, 99)), []);
  const loop = useAutonomousLoop({ id: 834, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={834} label="Cherenkov Cone" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <rect x="4" y="2" width="84" height="30" rx="4" fill="var(--dark-card)" />
          <polygon points="74,17 16,5 16,29" fill="#38bdf8" opacity="0.28" />
          <line x1="8" y1="17" x2="74" y2="17" stroke="#bae6fd" strokeWidth="1.8" />
          <circle cx="74" cy="17" r="3" fill="#38bdf8" />
        </svg>
        <span className="roman-sub">β 0.{beta}c</span>
      </div>
    </SpecimenCell>
  );
};

/* 835. Quark Color RGB */
export const Cell835QuarkColor: React.FC = () => {
  const [step, setStep] = useState(0);
  const onStep = useCallback(() => setStep(p => (p + 1) % 6), []);
  const loop = useAutonomousLoop({ id: 835, interval: [1250, 1950], onStep });
  const colors = ['#ef4444', '#22c55e', '#3b82f6'];
  const perm = [colors[step % 3], colors[(step + 1) % 3], colors[(step + 2) % 3]];

  return (
    <SpecimenCell id={835} label="Quark Color RGB" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <polygon points="21,8 9,33 33,33" fill="none" stroke="var(--muted)" strokeWidth="1.3" />
          <circle cx="21" cy="8" r="4.5" fill={perm[0]} />
          <circle cx="9" cy="33" r="4.5" fill={perm[1]} />
          <circle cx="33" cy="33" r="4.5" fill={perm[2]} />
        </svg>
        <span className="num-main" style={{ fontSize: '1rem' }}>uud #{step + 1}</span>
      </div>
    </SpecimenCell>
  );
};

/* 836. Feynman Vertex */
export const Cell836FeynmanVertex: React.FC = () => {
  const [order, setOrder] = useState(2);
  const onStep = useCallback(() => setOrder(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 836, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={836} label="Feynman Vertex" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <line x1="10" y1="6" x2="32" y2="16" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="10" y1="26" x2="32" y2="16" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M32,16 Q38,10 44,16 T56,16 T62,16" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <line x1="62" y1="16" x2="82" y2="6" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="62" y1="16" x2="82" y2="26" stroke="var(--ink)" strokeWidth="1.5" />
        </svg>
        <span className="gauge-val">α^{order} Order</span>
      </div>
    </SpecimenCell>
  );
};

/* 837. Control Rod % */
export const Cell837ControlRod: React.FC = () => {
  const [pct, setPct] = useState(65);
  const onStep = useCallback(() => setPct(p => stepBoundedWalk(p, 15, 95)), []);
  const loop = useAutonomousLoop({ id: 837, interval: [1550, 2400], onStep });
  const rodDrop = Math.round(((100 - pct) / 100) * 26);

  return (
    <SpecimenCell id={837} label="Control Rod %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <rect x="6" y="10" width="30" height="28" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {[13, 21, 29].map(x => (
            <line key={x} x1={x} y1="3" x2={x} y2={12 + rodDrop} stroke="var(--accent)" strokeWidth="3.2" strokeLinecap="round" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{pct}%</span>
      </div>
    </SpecimenCell>
  );
};

/* 838. Higgs Potential */
export const Cell838HiggsPotential: React.FC = () => {
  const [vev, setVev] = useState(246);
  const onStep = useCallback(() => setVev(p => stepBoundedWalk(p, 210, 278)), []);
  const loop = useAutonomousLoop({ id: 838, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={838} label="Higgs Potential" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <path d="M8,6 Q22,36 46,16 Q70,36 84,6" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx={vev % 2 === 0 ? 25 : 67} cy="24" r="4" fill="var(--accent)" />
        </svg>
        <span className="roman-sub">v = {vev} GeV</span>
      </div>
    </SpecimenCell>
  );
};

/* 839. Neutrino Mix P */
export const Cell839NeutrinoMix: React.FC = () => {
  const [prob, setProb] = useState(58);
  const onStep = useCallback(() => setProb(p => stepBoundedWalk(p, 12, 94)), []);
  const loop = useAutonomousLoop({ id: 839, interval: [1450, 2300], onStep });
  const flavors = ['νe', 'νμ', 'ντ'];
  const f = flavors[prob % 3];

  return (
    <SpecimenCell id={839} label="Neutrino Mix P" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem' }}>
          {f} <span style={{ color: 'var(--accent)' }}>{prob}%</span>
        </div>
        <div style={{ width: 88, height: 5, borderRadius: 3, background: 'var(--track)', overflow: 'hidden' }}>
          <div style={{ width: `${prob}%`, height: '100%', background: 'var(--accent)', transition: 'width 0.35s ease' }} />
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 840. Synchrotron Ring */
export const Cell840SynchrotronRing: React.FC = () => {
  const [gev, setGev] = useState(7);
  const onStep = useCallback(() => setGev(p => (p % 14) + 1), []);
  const loop = useAutonomousLoop({ id: 840, interval: [1200, 1950], onStep });
  const ang = (gev / 14) * Math.PI * 2;

  return (
    <SpecimenCell id={840} label="Synchrotron Ring" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <circle cx="22" cy="22" r="16" fill="none" stroke="var(--track)" strokeWidth="3.5" />
          <circle cx="22" cy="22" r="16" fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx={22 + Math.cos(ang) * 16} cy={22 + Math.sin(ang) * 16} r="3.5" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{gev}TeV</span>
      </div>
    </SpecimenCell>
  );
};

/* 841. Alpha Tunneling */
export const Cell841AlphaTunneling: React.FC = () => {
  const [prob, setProb] = useState(14);
  const onStep = useCallback(() => setProb(p => stepBoundedWalk(p, 4, 38)), []);
  const loop = useAutonomousLoop({ id: 841, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={841} label="Alpha Tunneling" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <rect x="42" y="4" width="10" height="24" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.1" />
          <path d="M6,16 Q18,6 30,16 T42,16 L52,22 Q68,18 86,22" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
        </svg>
        <span className="roman-sub">T ≈ 10⁻{prob}</span>
      </div>
    </SpecimenCell>
  );
};

/* 842. Positron 511keV */
export const Cell842Positron511: React.FC = () => {
  const [deg, setDeg] = useState(25);
  const onStep = useCallback(() => setDeg(p => (p + 37) % 180), []);
  const loop = useAutonomousLoop({ id: 842, interval: [1350, 2150], onStep });
  const rad = (deg * Math.PI) / 180;
  const dx = Math.cos(rad) * 16;
  const dy = Math.sin(rad) * 16;

  return (
    <SpecimenCell id={842} label="Positron 511keV" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <circle cx="22" cy="22" r="17" fill="none" stroke="var(--track)" strokeWidth="2.5" />
          <line x1={22 - dx} y1={22 - dy} x2={22 + dx} y2={22 + dy} stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx="22" cy="22" r="3" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '0.98rem' }}>511keV</span>
      </div>
    </SpecimenCell>
  );
};

/* 843. Bragg Peak Dose */
export const Cell843BraggPeak: React.FC = () => {
  const [cm, setCm] = useState(14);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 8, 22)), []);
  const loop = useAutonomousLoop({ id: 843, interval: [1550, 2400], onStep });
  const px = Math.round(16 + ((cm - 8) / 14) * 56);

  return (
    <SpecimenCell id={843} label="Bragg Peak Dose" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <path d={`M6,26 L${px - 10},22 L${px},5 L${px + 5},30 L88,30`} fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="gauge-val">{cm} cm Depth</span>
      </div>
    </SpecimenCell>
  );
};

/* 844. Binding Defect */
export const Cell844BindingDefect: React.FC = () => {
  const [z, setZ] = useState(26);
  const onStep = useCallback(() => setZ(p => stepBoundedWalk(p, 2, 92)), []);
  const loop = useAutonomousLoop({ id: 844, interval: [1600, 2500], onStep });
  const mevPerA = z === 26 ? '8.79' : (6.8 + Math.sin(z * 0.08) * 1.9).toFixed(2);

  return (
    <SpecimenCell id={844} label="Binding Defect" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.2rem' }}>{mevPerA}</div>
        <span className="roman-sub">MeV/A · Z={z}</span>
      </div>
    </SpecimenCell>
  );
};

/* 845. Scintillator Hit */
export const Cell845ScintillatorHit: React.FC = () => {
  const [hits, setHits] = useState(19);
  const onStep = useCallback(() => setHits(p => p + randInt(1, 5)), []);
  const loop = useAutonomousLoop({ id: 845, interval: [950, 1650], onStep });
  const activeTile = hits % 12;

  return (
    <SpecimenCell id={845} label="Scintillator Hit" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 12px)', gap: 2 }}>
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} style={{ width: 12, height: 10, borderRadius: 2, background: i === activeTile ? 'var(--green)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="roman-sub">Hit #{hits}</span>
      </div>
    </SpecimenCell>
  );
};

/* 846. Bubble Curl Arc */
export const Cell846BubbleCurl: React.FC = () => {
  const [r, setR] = useState(18);
  const onStep = useCallback(() => setR(p => stepBoundedWalk(p, 8, 28)), []);
  const loop = useAutonomousLoop({ id: 846, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={846} label="Bubble Curl Arc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 42" width="42" height="38" aria-hidden="true">
          <path d={`M10,36 Q12,${36 - r} ${10 + r},10`} fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <path d={`M10,36 Q26,${34 - r * 0.5} 38,24`} fill="none" stroke="var(--accent-2)" strokeWidth="1.3" strokeDasharray="2 2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{r}mm</span>
      </div>
    </SpecimenCell>
  );
};

/* 847. D2O Moderator */
export const Cell847D2OModerator: React.FC = () => {
  const [bounces, setBounces] = useState(8);
  const onStep = useCallback(() => setBounces(p => stepBoundedWalk(p, 3, 18)), []);
  const loop = useAutonomousLoop({ id: 847, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={847} label="D2O Moderator" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <polyline points="8,8 26,24 44,10 64,22 84,16" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
          <circle cx="26" cy="24" r="3" fill="var(--ink)" />
          <circle cx="44" cy="10" r="3" fill="var(--ink)" />
          <circle cx="64" cy="22" r="3" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{bounces} Collisions</span>
      </div>
    </SpecimenCell>
  );
};

/* 848. Penning Trap Hz */
export const Cell848PenningTrap: React.FC = () => {
  const [mhz, setMhz] = useState(142);
  const onStep = useCallback(() => setMhz(p => stepBoundedWalk(p, 110, 195)), []);
  const loop = useAutonomousLoop({ id: 848, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={848} label="Penning Trap Hz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <path d="M8,8 Q21,16 34,8" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M8,34 Q21,26 34,34" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <ellipse cx="21" cy="21" rx="9" ry="3.5" fill="none" stroke="var(--accent)" strokeWidth="1.4" transform={`rotate(${mhz % 30} 21 21)`} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{mhz}MHz</span>
      </div>
    </SpecimenCell>
  );
};

/* 849. Decay Chain U→Pb */
export const Cell849DecayChain: React.FC = () => {
  const [step, setStep] = useState(0);
  const onStep = useCallback(() => setStep(p => (p + 1) % 6), []);
  const loop = useAutonomousLoop({ id: 849, interval: [1300, 2100], onStep });
  const isotopes = ['²³⁸U', '²³⁴Th', '²²⁶Ra', '²²²Rn', '²¹⁰Po', '²⁰⁶Pb'];

  return (
    <SpecimenCell id={849} label="Decay Chain U→Pb" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.35rem', color: step === 5 ? 'var(--green)' : 'var(--ink)' }}>
          {isotopes[step]}
        </div>
        <span className="roman-sub">Step {step + 1}/6</span>
      </div>
    </SpecimenCell>
  );
};

/* 850. Target Barn Area */
export const Cell850TargetBarn: React.FC = () => {
  const [barns, setBarns] = useState(12);
  const onStep = useCallback(() => setBarns(p => stepBoundedWalk(p, 2, 24)), []);
  const loop = useAutonomousLoop({ id: 850, interval: [1500, 2350], onStep });
  const r = 4 + (barns / 24) * 12;

  return (
    <SpecimenCell id={850} label="Target Barn Area" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <rect x="4" y="4" width="34" height="34" fill="none" stroke="var(--muted)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="21" cy="21" r={r} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{barns} b</span>
      </div>
    </SpecimenCell>
  );
};

/* 851. CNO Fusion Loop */
export const Cell851CNOFusion: React.FC = () => {
  const [node, setNode] = useState(0);
  const onStep = useCallback(() => setNode(p => (p + 1) % 6), []);
  const loop = useAutonomousLoop({ id: 851, interval: [1200, 1950], onStep });
  const labels = ['¹²C', '¹³N', '¹³C', '¹⁴N', '¹⁵O', '¹⁵N'];

  return (
    <SpecimenCell id={851} label="CNO Fusion Loop" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <circle cx="22" cy="22" r="15" fill="none" stroke="var(--track)" strokeWidth="2" />
          {Array.from({ length: 6 }, (_, i) => {
            const a = ((i * 60 - 90) * Math.PI) / 180;
            return (
              <circle key={i} cx={22 + Math.cos(a) * 15} cy={22 + Math.sin(a) * 15} r={i === node ? 4 : 2.5} fill={i === node ? 'var(--accent)' : 'var(--muted)'} />
            );
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{labels[node]}</span>
      </div>
    </SpecimenCell>
  );
};

/* 852. Muon Flux Zenith */
export const Cell852MuonFlux: React.FC = () => {
  const [deg, setDeg] = useState(30);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, 0, 75)), []);
  const loop = useAutonomousLoop({ id: 852, interval: [1550, 2400], onStep });
  const cos2 = Math.round(Math.pow(Math.cos((deg * Math.PI) / 180), 2) * 100);

  return (
    <SpecimenCell id={852} label="Muon Flux Zenith" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <line x1="6" y1="36" x2="36" y2="36" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="21" y1="36" x2={21 + Math.sin((deg * Math.PI) / 180) * 26} y2={36 - Math.cos((deg * Math.PI) / 180) * 26} stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{cos2}%</span>
      </div>
    </SpecimenCell>
  );
};

/* 853. Larmor Precess */
export const Cell853LarmorPrecess: React.FC = () => {
  const [deg, setDeg] = useState(40);
  const onStep = useCallback(() => setDeg(p => (p + 45) % 360), []);
  const loop = useAutonomousLoop({ id: 853, interval: [1100, 1800], onStep });
  const xTip = 22 + Math.cos((deg * Math.PI) / 180) * 10;

  return (
    <SpecimenCell id={853} label="Larmor Precess" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <ellipse cx="22" cy="11" rx="11" ry="4" fill="none" stroke="var(--track)" strokeWidth="1.5" />
          <line x1="22" y1="36" x2={xTip} y2="11" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx={xTip} cy="11" r="2.8" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{deg}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 854. Compton Recoil */
export const Cell854ComptonRecoil: React.FC = () => {
  const [theta, setTheta] = useState(60);
  const onStep = useCallback(() => setTheta(p => stepBoundedWalk(p, 20, 140)), []);
  const loop = useAutonomousLoop({ id: 854, interval: [1500, 2350], onStep });
  const dLam = (2.43 * (1 - Math.cos((theta * Math.PI) / 180))).toFixed(2);

  return (
    <SpecimenCell id={854} label="Compton Recoil" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <line x1="8" y1="18" x2="42" y2="18" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="42" cy="18" r="3" fill="var(--accent)" />
          <line x1="42" y1="18" x2={42 + Math.cos((theta * Math.PI) / 180) * 26} y2={18 - Math.sin((theta * Math.PI) / 180) * 14} stroke="var(--accent)" strokeWidth="1.6" />
        </svg>
        <span className="roman-sub">Δλ {dLam}pm · {theta}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 855. Z-Pinch Plasma */
export const Cell855ZPinchPlasma: React.FC = () => {
  const [ma, setMa] = useState(14);
  const onStep = useCallback(() => setMa(p => stepBoundedWalk(p, 4, 24)), []);
  const loop = useAutonomousLoop({ id: 855, interval: [1350, 2150], onStep });
  const waist = Math.max(2, 11 - (ma / 24) * 9);

  return (
    <SpecimenCell id={855} label="Z-Pinch Plasma" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <path d={`M8,6 Q46,${16 - waist} 84,6 L84,26 Q46,${16 + waist} 8,26 Z`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        </svg>
        <span className="gauge-val">{ma} MA Pinch</span>
      </div>
    </SpecimenCell>
  );
};

/* 856. ICF Pellet Implode */
export const Cell856ICFPellet: React.FC = () => {
  const [rho, setRho] = useState(40);
  const onStep = useCallback(() => setRho(p => stepBoundedWalk(p, 10, 95)), []);
  const loop = useAutonomousLoop({ id: 856, interval: [1450, 2300], onStep });
  const r = Math.max(3, 14 - (rho / 95) * 11);

  return (
    <SpecimenCell id={856} label="ICF Pellet Implode" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          {[45, 135, 225, 315].map(a => {
            const rad = (a * Math.PI) / 180;
            return (
              <line key={a} x1={21 + Math.cos(rad) * 18} y1={21 + Math.sin(rad) * 18} x2={21 + Math.cos(rad) * (r + 1)} y2={21 + Math.sin(rad) * (r + 1)} stroke="var(--accent-2)" strokeWidth="1.6" />
            );
          })}
          <circle cx="21" cy="21" r={r} fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{rho}×</span>
      </div>
    </SpecimenCell>
  );
};

/* 857. Cold Cathode Ion */
export const Cell857ColdCathode: React.FC = () => {
  const [exp, setExp] = useState(-6);
  const onStep = useCallback(() => setExp(p => stepBoundedWalk(p, -9, -3)), []);
  const loop = useAutonomousLoop({ id: 857, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={857} label="Cold Cathode Ion" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem' }}>
          10<sup style={{ color: 'var(--accent)', fontSize: '0.85rem' }}>{exp}</sup>
        </div>
        <span className="roman-sub">Torr Gauge</span>
      </div>
    </SpecimenCell>
  );
};

/* 858. K-Capture Jump */
export const Cell858KCapture: React.FC = () => {
  const [shell, setShell] = useState(1);
  const onStep = useCallback(() => setShell(p => (p % 3) + 1), []);
  const loop = useAutonomousLoop({ id: 858, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={858} label="K-Capture Jump" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r="17" fill="none" stroke="var(--track)" strokeWidth="1.2" />
          <circle cx="21" cy="21" r="10" fill="none" stroke="var(--track)" strokeWidth="1.2" />
          <circle cx="21" cy="21" r="4" fill="var(--ink)" />
          <circle cx={21 + (shell === 1 ? 0 : shell === 2 ? 10 : 17)} cy="21" r="3" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>n={shell}→0</span>
      </div>
    </SpecimenCell>
  );
};

/* 859. Film Dosimeter */
export const Cell859FilmDosimeter: React.FC = () => {
  const [msv, setMsv] = useState(12);
  const onStep = useCallback(() => setMsv(p => stepBoundedWalk(p, 2, 48)), []);
  const loop = useAutonomousLoop({ id: 859, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={859} label="Film Dosimeter" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3, padding: 3, borderRadius: 4, border: '1px solid var(--cell-border)', background: 'var(--track)' }}>
          {[0.25, 0.5, 0.75, 1].map((f, i) => (
            <span key={i} style={{ width: 16, height: 14, borderRadius: 2, background: 'var(--ink)', opacity: Math.min(0.95, (msv / 48) * f) }} />
          ))}
        </div>
        <span className="roman-sub">{msv} mSv Dose</span>
      </div>
    </SpecimenCell>
  );
};

/* 860. Luminosity Bunch */
export const Cell860LuminosityBunch: React.FC = () => {
  const [bunches, setBunches] = useState(6);
  const onStep = useCallback(() => setBunches(p => stepBoundedWalk(p, 2, 12)), []);
  const loop = useAutonomousLoop({ id: 860, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={860} label="Luminosity Bunch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 24" width="88" height="22" aria-hidden="true">
          <line x1="4" y1="12" x2="88" y2="12" stroke="var(--track)" strokeWidth="1.5" />
          {Array.from({ length: Math.min(8, bunches) }, (_, i) => (
            <ellipse key={i} cx={10 + i * 10} cy="12" rx="3" ry="5" fill="var(--accent)" />
          ))}
        </svg>
        <span className="gauge-val">L = {bunches}×10³⁴</span>
      </div>
    </SpecimenCell>
  );
};
