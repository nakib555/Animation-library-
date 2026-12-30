import React, { useCallback, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { randInt, stepBoundedWalk } from '../../utils/numberMotion';

/* 831. Cloud Ion Track */
export const Cell831CloudTrack: React.FC = () => {
  const [ev, setEv] = useState(4);
  const onStep = useCallback(() => setEv(p => (p % 8) + 1), []);
  const loop = useAutonomousLoop({ id: 831, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={831} label="Cloud Ion Track" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="2" width="96" height="26" rx="4" fill="var(--dark-card)" />
          {Array.from({ length: Math.min(5, ev) }, (_, i) => (
            <path
              key={i}
              d={`M 10 ${5 + i * 4.5} Q 52 ${9 + (i % 2 ? 10 : -4)} 94 ${4 + i * 5}`}
              fill="none"
              stroke={i === 0 ? 'var(--accent)' : 'var(--dark-card-ink)'}
              strokeWidth={i === 0 ? '1.5' : '1.1'}
              opacity="0.85"
            />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{ev} Tracks</span>
          <span className="spec-sub">vapor trail</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 19 4 A 17 17 0 0 0 19 38 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <path d="M 23 4 A 17 17 0 0 1 23 38 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          {Array.from({ length: rings }, (_, i) => (
            <circle key={i} cx="21" cy="21" r={3 + i * 2.6} fill="none" stroke="var(--accent)" strokeWidth="1.3" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{mev} MeV</span>
          <span className="spec-sub">spiral gap</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="42" height="42" aria-hidden="true">
          <ellipse cx="22" cy="21" rx="18" ry="13" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.2" />
          <ellipse cx="22" cy="21" rx="7" ry="4.5" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.1" />
          <ellipse cx="22" cy="21" rx="13" ry="8.5" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray={`${q * 2} 3`} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">q = {q}.0</span>
          <span className="spec-sub">helical field</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="2" width="96" height="26" rx="4" fill="var(--dark-card)" />
          <polygon points="84,15 16,4 16,26" fill="var(--accent-2)" opacity="0.34" />
          <line x1="84" y1="15" x2="16" y2="4" stroke="var(--accent-2)" strokeWidth="1.2" />
          <line x1="84" y1="15" x2="16" y2="26" stroke="var(--accent-2)" strokeWidth="1.2" />
          <line x1="10" y1="15" x2="84" y2="15" stroke="var(--dark-card-ink)" strokeWidth="1.6" />
          <circle cx="84" cy="15" r="3" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">β 0.{beta}c</span>
          <span className="spec-sub">blue shock</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 835. Quark Color RGB */
export const Cell835QuarkColor: React.FC = () => {
  const [step, setStep] = useState(0);
  const onStep = useCallback(() => setStep(p => (p + 1) % 6), []);
  const loop = useAutonomousLoop({ id: 835, interval: [1250, 1950], onStep });
  const colors = ['var(--accent)', 'var(--green)', 'var(--accent-2)'];
  const perm = [colors[step % 3], colors[(step + 1) % 3], colors[(step + 2) % 3]];

  return (
    <SpecimenCell id={835} label="Quark Color RGB" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <polygon points="21,8 9,32 33,32" fill="none" stroke="var(--muted)" strokeWidth="1.3" strokeDasharray="3 2" />
          <circle cx="21" cy="8" r="4.5" fill={perm[0]} stroke="var(--ink)" strokeWidth="0.9" />
          <circle cx="9" cy="32" r="4.5" fill={perm[1]} stroke="var(--ink)" strokeWidth="0.9" />
          <circle cx="33" cy="32" r="4.5" fill={perm[2]} stroke="var(--ink)" strokeWidth="0.9" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">uud #{step + 1}</span>
          <span className="spec-sub">gluon singlet</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="12" y1="5" x2="36" y2="15" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="12" y1="25" x2="36" y2="15" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M 36 15 Q 42 8 48 15 T 60 15 T 68 15" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <line x1="68" y1="15" x2="92" y2="5" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="68" y1="15" x2="92" y2="25" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="36" cy="15" r="2.2" fill="var(--accent)" />
          <circle cx="68" cy="15" r="2.2" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">α^{order}</span>
          <span className="spec-sub">QED vertex</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 837. Control Rod % */
export const Cell837ControlRod: React.FC = () => {
  const [pct, setPct] = useState(65);
  const onStep = useCallback(() => setPct(p => stepBoundedWalk(p, 15, 95)), []);
  const loop = useAutonomousLoop({ id: 837, interval: [1550, 2400], onStep });
  const rodDrop = Math.round(((100 - pct) / 100) * 24);

  return (
    <SpecimenCell id={837} label="Control Rod %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="6" y="10" width="30" height="28" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {[13, 21, 29].map(x => (
            <line key={x} x1={x} y1="3" x2={x} y2={13 + rodDrop} stroke="var(--accent)" strokeWidth="3.2" strokeLinecap="round" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{pct}%</span>
          <span className="spec-sub">boron bank</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="24" x2="98" y2="24" stroke="var(--line)" strokeWidth="1" />
          <path d="M 10 5 Q 28 33 52 14 Q 76 33 94 5" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx={vev % 2 === 0 ? 30 : 74} cy="21" r="3.6" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{vev} GeV</span>
          <span className="spec-sub">broken VEV</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d={`M 6 15 Q 20 ${15 - prob * 0.12} 34 15 T 62 15 T 90 15`} fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <path d={`M 6 15 Q 20 ${15 + prob * 0.1} 34 15 T 62 15 T 90 15`} fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="3 2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{f} {prob}%</span>
          <span className="spec-sub">PMNS flavor</span>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="15" fill="none" stroke="var(--track)" strokeWidth="3.5" />
          <circle cx="21" cy="21" r="15" fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="4 4" />
          <circle cx={21 + Math.cos(ang) * 15} cy={21 + Math.sin(ang) * 15} r="3.4" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{gev} TeV</span>
          <span className="spec-sub">dipole arc</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="46" y="4" width="12" height="22" rx="1.5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.1" />
          <path d="M 6 15 Q 18 4 30 15 T 46 15 L 58 21 Q 74 17 98 21" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">10⁻{prob}</span>
          <span className="spec-sub">Gamow barrier</span>
        </div>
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
  const dx = Math.cos(rad) * 15;
  const dy = Math.sin(rad) * 15;

  return (
    <SpecimenCell id={842} label="Positron 511keV" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--track)" strokeWidth="2.4" />
          <line x1={21 - dx} y1={21 - dy} x2={21 + dx} y2={21 + dy} stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx="21" cy="21" r="2.8" fill="var(--ink)" />
          <circle cx={21 - dx} cy={21 - dy} r="2" fill="var(--accent-2)" />
          <circle cx={21 + dx} cy={21 + dy} r="2" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">511 keV</span>
          <span className="spec-sub">180° pair γ</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 843. Bragg Peak Dose */
export const Cell843BraggPeak: React.FC = () => {
  const [cm, setCm] = useState(14);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 8, 22)), []);
  const loop = useAutonomousLoop({ id: 843, interval: [1550, 2400], onStep });
  const px = Math.round(20 + ((cm - 8) / 14) * 62);

  return (
    <SpecimenCell id={843} label="Bragg Peak Dose" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="26" x2="98" y2="26" stroke="var(--line)" strokeWidth="1" />
          <path d={`M 8 23 L ${px - 10} 19 L ${px} 4 L ${px + 5} 26 L 96 26`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.9" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{cm} cm</span>
          <span className="spec-sub">proton depth</span>
        </div>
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
  const zx = 12 + Math.round((z / 92) * 80);

  return (
    <SpecimenCell id={844} label="Binding Defect" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="26" x2="98" y2="26" stroke="var(--line)" strokeWidth="1" />
          <path d="M 8 25 Q 24 4 36 5 Q 64 7 96 12" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx={zx} cy={z === 26 ? 5 : 10} r="3" fill="var(--accent)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{mevPerA}</span>
          <span className="spec-sub">MeV/A · Z={z}</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          {Array.from({ length: 12 }, (_, i) => {
            const x = 8 + (i % 6) * 15;
            const y = 4 + Math.floor(i / 6) * 12;
            const lit = i === activeTile;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="12"
                height="9"
                rx="1.5"
                fill={lit ? 'var(--green)' : 'var(--track)'}
                stroke={lit ? 'var(--ink)' : 'var(--line)'}
                strokeWidth="0.9"
              />
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Hit #{hits}</span>
          <span className="spec-sub">NaI(Tl) array</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="4" width="34" height="34" rx="4" fill="var(--dark-card)" />
          <path d={`M 9 34 Q 11 ${34 - r} ${9 + r} 9`} fill="none" stroke="var(--accent)" strokeWidth="1.7" />
          <path d={`M 9 34 Q 24 ${32 - r * 0.5} 35 23`} fill="none" stroke="var(--accent-2)" strokeWidth="1.3" strokeDasharray="2 2" />
          <circle cx="9" cy="34" r="2.2" fill="var(--dark-card-ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{r} mm</span>
          <span className="spec-sub">Lorentz curl</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <polyline points="8,7 28,23 50,8 72,22 96,15" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          <circle cx="28" cy="23" r="3" fill="var(--ink)" />
          <circle cx="50" cy="8" r="3" fill="var(--ink)" />
          <circle cx="72" cy="22" r="3" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{bounces} Collisions</span>
          <span className="spec-sub">thermalize</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 8 8 Q 21 16 34 8" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M 8 34 Q 21 26 34 34" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <ellipse cx="21" cy="21" rx="9" ry="3.5" fill="none" stroke="var(--accent)" strokeWidth="1.5" transform={`rotate(${mhz % 30} 21 21)`} />
          <circle cx="21" cy="21" r="2" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{mhz} MHz</span>
          <span className="spec-sub">ion orbit</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="12" y1="15" x2="92" y2="15" stroke="var(--line)" strokeWidth="1.4" />
          {isotopes.map((_, i) => {
            const x = 12 + i * 16;
            const active = i === step;
            return (
              <circle
                key={i}
                cx={x}
                cy="15"
                r={active ? 4.8 : 2.8}
                fill={i === 5 && active ? 'var(--green)' : active ? 'var(--accent)' : 'var(--track)'}
                stroke={active ? 'var(--ink)' : 'var(--muted)'}
                strokeWidth="1"
              />
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ color: step === 5 ? 'var(--green)' : 'var(--ink)' }}>{isotopes[step]}</span>
          <span className="spec-sub">Step {step + 1}/6</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 850. Target Barn Area */
export const Cell850TargetBarn: React.FC = () => {
  const [barns, setBarns] = useState(12);
  const onStep = useCallback(() => setBarns(p => stepBoundedWalk(p, 2, 24)), []);
  const loop = useAutonomousLoop({ id: 850, interval: [1500, 2350], onStep });
  const r = 4 + (barns / 24) * 11;

  return (
    <SpecimenCell id={850} label="Target Barn Area" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="4" width="34" height="34" rx="2" fill="none" stroke="var(--muted)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="21" cy="21" r={r} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
          <circle cx="21" cy="21" r="2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{barns} b</span>
          <span className="spec-sub">cross section</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="14" fill="none" stroke="var(--track)" strokeWidth="2" />
          {Array.from({ length: 6 }, (_, i) => {
            const a = ((i * 60 - 90) * Math.PI) / 180;
            return (
              <circle key={i} cx={21 + Math.cos(a) * 14} cy={21 + Math.sin(a) * 14} r={i === node ? 4 : 2.4} fill={i === node ? 'var(--accent)' : 'var(--muted)'} />
            );
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{labels[node]}</span>
          <span className="spec-sub">4p→⁴He cycle</span>
        </div>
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
  const rad = (deg * Math.PI) / 180;

  return (
    <SpecimenCell id={852} label="Muon Flux Zenith" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="6" y1="35" x2="36" y2="35" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="21" y1="35" x2="21" y2="7" stroke="var(--line)" strokeDasharray="2 2" strokeWidth="1" />
          <line x1="21" y1="35" x2={21 + Math.sin(rad) * 26} y2={35 - Math.cos(rad) * 26} stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="21" cy="35" r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{cos2}%</span>
          <span className="spec-sub">cos²θ={deg}°</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 853. Larmor Precess */
export const Cell853LarmorPrecess: React.FC = () => {
  const [deg, setDeg] = useState(40);
  const onStep = useCallback(() => setDeg(p => (p + 45) % 360), []);
  const loop = useAutonomousLoop({ id: 853, interval: [1100, 1800], onStep });
  const xTip = 21 + Math.cos((deg * Math.PI) / 180) * 10;

  return (
    <SpecimenCell id={853} label="Larmor Precess" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <ellipse cx="21" cy="11" rx="11" ry="4" fill="var(--accent-soft)" stroke="var(--track)" strokeWidth="1.5" />
          <line x1="21" y1="36" x2={xTip} y2="11" stroke="var(--accent)" strokeWidth="2.3" strokeLinecap="round" />
          <circle cx={xTip} cy="11" r="2.8" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg}°</span>
          <span className="spec-sub">spin cone</span>
        </div>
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
  const rad = (theta * Math.PI) / 180;

  return (
    <SpecimenCell id={854} label="Compton Recoil" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="10" y1="18" x2="46" y2="18" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="46" y1="18" x2="94" y2="18" stroke="var(--line)" strokeDasharray="2 2" strokeWidth="1" />
          <circle cx="46" cy="18" r="3.2" fill="var(--accent)" />
          <line x1="46" y1="18" x2={46 + Math.cos(rad) * 28} y2={18 - Math.sin(rad) * 14} stroke="var(--accent)" strokeWidth="1.7" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Δλ {dLam}pm</span>
          <span className="spec-sub">θ {theta}°</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 855. Z-Pinch Plasma */
export const Cell855ZPinchPlasma: React.FC = () => {
  const [ma, setMa] = useState(14);
  const onStep = useCallback(() => setMa(p => stepBoundedWalk(p, 4, 24)), []);
  const loop = useAutonomousLoop({ id: 855, interval: [1350, 2150], onStep });
  const waist = Math.max(2, 10 - (ma / 24) * 8);

  return (
    <SpecimenCell id={855} label="Z-Pinch Plasma" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d={`M 8 5 Q 52 ${15 - waist} 96 5 L 96 25 Q 52 ${15 + waist} 8 25 Z`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="52" y1="3" x2="52" y2="27" stroke="var(--accent-2)" strokeDasharray="2 2" strokeWidth="1" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{ma} MA</span>
          <span className="spec-sub">Lorentz pinch</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 856. ICF Pellet Implode */
export const Cell856ICFPellet: React.FC = () => {
  const [rho, setRho] = useState(40);
  const onStep = useCallback(() => setRho(p => stepBoundedWalk(p, 10, 95)), []);
  const loop = useAutonomousLoop({ id: 856, interval: [1450, 2300], onStep });
  const r = Math.max(3, 13 - (rho / 95) * 10);

  return (
    <SpecimenCell id={856} label="ICF Pellet Implode" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          {[45, 135, 225, 315].map(a => {
            const rad = (a * Math.PI) / 180;
            return (
              <line key={a} x1={21 + Math.cos(rad) * 18} y1={21 + Math.sin(rad) * 18} x2={21 + Math.cos(rad) * (r + 1.5)} y2={21 + Math.sin(rad) * (r + 1.5)} stroke="var(--accent-2)" strokeWidth="1.6" strokeLinecap="round" />
            );
          })}
          <circle cx="21" cy="21" r={r} fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{rho}×</span>
          <span className="spec-sub">DT fuel core</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 857. Cold Cathode Ion */
export const Cell857ColdCathode: React.FC = () => {
  const [exp, setExp] = useState(-6);
  const onStep = useCallback(() => setExp(p => stepBoundedWalk(p, -9, -3)), []);
  const loop = useAutonomousLoop({ id: 857, interval: [1550, 2400], onStep });
  const lvl = Math.round(((exp + 10) / 7) * 20);

  return (
    <SpecimenCell id={857} label="Cold Cathode Ion" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="7" y="7" width="28" height="28" rx="4" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.1" />
          <line x1="13" y1="14" x2="29" y2="14" stroke="var(--muted)" strokeWidth="1.5" />
          <line x1="13" y1="28" x2="29" y2="28" stroke="var(--muted)" strokeWidth="1.5" />
          <ellipse cx="21" cy="21" rx={3 + lvl * 0.35} ry="4.5" fill="var(--accent)" opacity="0.8" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">10^{exp}</span>
          <span className="spec-sub">Torr vacuum</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--track)" strokeWidth="1.2" />
          <circle cx="21" cy="21" r="10" fill="none" stroke="var(--track)" strokeWidth="1.2" />
          <circle cx="21" cy="21" r="4" fill="var(--ink)" />
          <circle cx={21 + (shell === 1 ? 0 : shell === 2 ? 10 : 16)} cy="21" r="3" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">n={shell}→0</span>
          <span className="spec-sub">Auger X-ray</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="4" width="92" height="22" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.1" />
          {[0.25, 0.5, 0.75, 1].map((f, i) => (
            <rect
              key={i}
              x={10 + i * 21}
              y="7"
              width="18"
              height="16"
              rx="1.5"
              fill="var(--ink)"
              opacity={Math.min(0.95, 0.1 + (msv / 48) * f)}
            />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{msv} mSv</span>
          <span className="spec-sub">badge optical</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="15" x2="98" y2="15" stroke="var(--track)" strokeWidth="1.6" />
          {Array.from({ length: Math.min(8, bunches) }, (_, i) => (
            <ellipse key={i} cx={12 + i * 11} cy="15" rx="3.4" ry="5.5" fill="var(--accent)" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">L = {bunches}×10³⁴</span>
          <span className="spec-sub">beam train</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
