import React, { useCallback, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther, stepBoundedWalk } from '../../utils/numberMotion';

/* 801. Reynolds Regime */
export const Cell801ReynoldsRegime: React.FC = () => {
  const [re, setRe] = useState(1800);
  const onStep = useCallback(() => setRe(prev => stepBoundedWalk(prev, 600, 4800)), []);
  const loop = useAutonomousLoop({ id: 801, interval: [1550, 2450], onStep });
  const turbulent = re > 2300;

  return (
    <SpecimenCell id={801} label="Reynolds Regime" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="4" width="96" height="22" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.1" />
          {!turbulent ? (
            <>
              <line x1="10" y1="10" x2="94" y2="10" stroke="var(--accent)" strokeWidth="1.4" />
              <line x1="10" y1="15" x2="94" y2="15" stroke="var(--green)" strokeWidth="1.7" />
              <line x1="10" y1="20" x2="94" y2="20" stroke="var(--accent)" strokeWidth="1.4" />
            </>
          ) : (
            <>
              <path d="M 10 15 Q 22 6 34 16 T 58 12 T 82 19 T 94 12" fill="none" stroke="var(--accent)" strokeWidth="1.7" />
              <circle cx="48" cy="18" r="2.2" fill="none" stroke="var(--accent-2)" strokeWidth="1.1" />
              <circle cx="72" cy="11" r="2.2" fill="none" stroke="var(--accent-2)" strokeWidth="1.1" />
            </>
          )}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Re {re}</span>
          <span className="spec-sub">{turbulent ? 'turbulent' : 'laminar'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 802. Venturi Throat */
export const Cell802VenturiThroat: React.FC = () => {
  const [vel, setVel] = useState(24);
  const onStep = useCallback(() => setVel(p => stepBoundedWalk(p, 12, 48)), []);
  const loop = useAutonomousLoop({ id: 802, interval: [1450, 2350], onStep });
  const hDrop = Math.round((vel / 48) * 14);

  return (
    <SpecimenCell id={802} label="Venturi Throat" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="44" height="42" aria-hidden="true">
          <path d="M 3 10 L 15 10 L 21 16 L 25 16 L 31 10 L 43 10" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <path d="M 3 30 L 15 30 L 21 24 L 25 24 L 31 30 L 43 30" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="6" y1="20" x2="40" y2="20" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="3 2" />
          <rect x="21.5" y={38 - hDrop} width="3" height={hDrop} rx="1" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{vel} m/s</span>
          <span className="spec-sub">throat jet</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 803. Karman Vortex */
export const Cell803KarmanVortex: React.FC = () => {
  const [st, setSt] = useState(2);
  const onStep = useCallback(() => setSt(p => (p % 6) + 1), []);
  const loop = useAutonomousLoop({ id: 803, interval: [1200, 1950], onStep });
  const shift = (st % 2) * 4;

  return (
    <SpecimenCell id={803} label="Karman Vortex" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <circle cx="14" cy="15" r="5.5" fill="var(--ink)" />
          {[0, 1, 2, 3, 4].map(i => (
            <circle
              key={i}
              cx={30 + i * 16}
              cy={i % 2 === 0 ? 9 + shift : 21 - shift}
              r={3.2 + (i === st % 5 ? 1.6 : 0)}
              fill={i === st % 5 ? 'var(--accent-soft)' : 'none'}
              stroke={i === st % 5 ? 'var(--accent)' : 'var(--muted)'}
              strokeWidth="1.4"
            />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">St 0.{st}1</span>
          <span className="spec-sub">vortex street</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 804. Airfoil Lift AoA */
export const Cell804AirfoilLift: React.FC = () => {
  const [aoa, setAoa] = useState(8);
  const onStep = useCallback(() => setAoa(p => stepBoundedWalk(p, 0, 18)), []);
  const loop = useAutonomousLoop({ id: 804, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={804} label="Airfoil Lift AoA" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="44" height="42" aria-hidden="true">
          <line x1="4" y1="24" x2="42" y2="24" stroke="var(--line)" strokeDasharray="2 2" strokeWidth="1" />
          <g transform={`rotate(${-aoa} 23 24)`}>
            <path d="M 6 24 Q 18 15 40 24 Q 18 27 6 24 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
          </g>
          <line x1="23" y1="22" x2="23" y2={Math.max(5, 22 - aoa * 0.9)} stroke="var(--green)" strokeWidth="2" strokeLinecap="round" />
          <polygon points={`23,${Math.max(3, 20 - aoa * 0.9)} 20,${Math.max(7, 24 - aoa * 0.9)} 26,${Math.max(7, 24 - aoa * 0.9)}`} fill="var(--green)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{aoa}°</span>
          <span className="spec-sub">chord alpha</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 805. Boundary Layer δ */
export const Cell805BoundaryLayer: React.FC = () => {
  const [delta, setDelta] = useState(14);
  const onStep = useCallback(() => setDelta(p => stepBoundedWalk(p, 5, 24)), []);
  const loop = useAutonomousLoop({ id: 805, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={805} label="Boundary Layer δ" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="26" x2="98" y2="26" stroke="var(--ink)" strokeWidth="2" />
          <path d={`M 6 26 Q 40 ${26 - delta * 0.75} 98 ${26 - delta * 0.85}`} fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 2" />
          {[9, 14, 19, 24].map((y, idx) => (
            <line key={idx} x1="54" y1={y} x2={54 + (26 - y) * 1.4} y2={y} stroke="var(--accent-2)" strokeWidth="1.5" strokeLinecap="round" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">δ {delta}mm</span>
          <span className="spec-sub">shear profile</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 806. Cavitation Void */
export const Cell806CavitationVoid: React.FC = () => {
  const [sigma, setSigma] = useState(4);
  const onStep = useCallback(() => setSigma(p => pickOther(p, 1, 9)), []);
  const loop = useAutonomousLoop({ id: 806, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={806} label="Cavitation Void" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 14 4 L 22 15 L 14 26 Z" fill="var(--ink)" />
          {Array.from({ length: 10 - sigma }, (_, i) => (
            <circle key={i} cx={28 + i * 8} cy={15 + (i % 2 === 0 ? -5 : 5)} r={2 + (i % 3)} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.1" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">σ 0.{sigma}</span>
          <span className="spec-sub">vapor bubbles</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 807. Bernoulli Head */
export const Cell807BernoulliHead: React.FC = () => {
  const [stat, setStat] = useState(62);
  const onStep = useCallback(() => setStat(p => stepBoundedWalk(p, 25, 85)), []);
  const loop = useAutonomousLoop({ id: 807, interval: [1550, 2400], onStep });
  const dyn = 100 - stat;
  const splitX = 6 + Math.round((stat / 100) * 92);

  return (
    <SpecimenCell id={807} label="Bernoulli Head" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="6" x2="98" y2="6" stroke="var(--muted)" strokeDasharray="3 2" strokeWidth="1" />
          <rect x="6" y="10" width={splitX - 6} height="13" rx="2" fill="var(--accent)" />
          <rect x={splitX} y="10" width={98 - splitX} height="13" rx="2" fill="var(--green)" />
          <rect x="6" y="10" width="92" height="13" rx="2" fill="none" stroke="var(--ink)" strokeWidth="1.1" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Ps {stat}%</span>
          <span className="spec-sub">q {dyn}% dyn</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 808. Magnus Curve */
export const Cell808MagnusCurve: React.FC = () => {
  const [rpm, setRpm] = useState(24);
  const onStep = useCallback(() => setRpm(p => stepBoundedWalk(p, 8, 42)), []);
  const loop = useAutonomousLoop({ id: 808, interval: [1400, 2250], onStep });
  const bend = (rpm - 8) * 0.45;

  return (
    <SpecimenCell id={808} label="Magnus Curve" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="22" x2="96" y2="22" stroke="var(--line)" strokeDasharray="2 2" strokeWidth="1" />
          <path d={`M 8 22 Q 52 ${22 - bend} 94 ${9 + bend * 0.3}`} fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx="90" cy={9 + bend * 0.3} r="5" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{rpm}00 rpm</span>
          <span className="spec-sub">deflection</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 809. Kelvin Wake 19.5° */
export const Cell809KelvinWake: React.FC = () => {
  const [kt, setKt] = useState(18);
  const onStep = useCallback(() => setKt(p => stepBoundedWalk(p, 6, 32)), []);
  const loop = useAutonomousLoop({ id: 809, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={809} label="Kelvin Wake 19.5°" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <polygon points="18,15 92,3 92,27" fill="var(--accent-soft)" />
          <line x1="18" y1="15" x2="92" y2="3" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="18" y1="15" x2="92" y2="27" stroke="var(--accent)" strokeWidth="1.5" />
          <path d="M 38 11 Q 44 15 38 19 M 56 8 Q 64 15 56 22 M 74 5 Q 84 15 74 25" fill="none" stroke="var(--accent-2)" strokeWidth="1.1" />
          <polygon points="12,15 22,12 22,18" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">19.5°</span>
          <span className="spec-sub">{kt} kt wake</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 810. Hydraulic Jump */
export const Cell810HydraulicJump: React.FC = () => {
  const [fr, setFr] = useState(3.2);
  const onStep = useCallback(() => setFr(prev => Number((stepBoundedWalk(Math.round(prev * 10), 14, 55) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 810, interval: [1550, 2400], onStep });
  const h2 = Math.min(22, 7 + fr * 3);

  return (
    <SpecimenCell id={810} label="Hydraulic Jump" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d={`M 4 27 L 4 22 L 42 22 Q 50 ${27 - h2} 58 ${27 - h2} L 100 ${27 - h2} L 100 27 Z`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <circle cx="50" cy={26 - h2 * 0.6} r="2.2" fill="none" stroke="var(--ink)" strokeWidth="1" />
          <line x1="4" y1="27" x2="100" y2="27" stroke="var(--ink)" strokeWidth="1.5" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Fr {fr.toFixed(1)}</span>
          <span className="spec-sub">roller surge</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 811. Choked Nozzle M */
export const Cell811ChokedNozzle: React.FC = () => {
  const [mach, setMach] = useState(1.4);
  const onStep = useCallback(() => setMach(prev => Number((stepBoundedWalk(Math.round(prev * 10), 6, 28) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 811, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={811} label="Choked Nozzle M" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 6 6 L 38 12 L 96 4" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M 6 24 L 38 18 L 96 26" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <line x1="38" y1="12" x2="38" y2="18" stroke="var(--muted)" strokeDasharray="2 1" strokeWidth="1" />
          {mach >= 1 && (
            <polyline points="42,12 56,15 42,18 68,11 80,15 68,19 92,12" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
          )}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">M {mach.toFixed(1)}</span>
          <span className="spec-sub">{mach >= 1 ? 'choked' : 'subsonic'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 812. Poiseuille Pipe */
export const Cell812PoiseuillePipe: React.FC = () => {
  const [rad, setRad] = useState(3);
  const onStep = useCallback(() => setRad(p => stepBoundedWalk(p, 1, 5)), []);
  const loop = useAutonomousLoop({ id: 812, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={812} label="Poiseuille Pipe" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="44" height="42" aria-hidden="true">
          <line x1="6" y1="8" x2="40" y2="8" stroke="var(--ink)" strokeWidth="1.6" />
          <line x1="6" y1="34" x2="40" y2="34" stroke="var(--ink)" strokeWidth="1.6" />
          <path d={`M 10 8 Q ${14 + rad * 5.2} 21 10 34 Z`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="10" y1="21" x2={12 + rad * 4.5} y2="21" stroke="var(--accent)" strokeWidth="1.6" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">Q×{rad * rad}</span>
          <span className="spec-sub">parabolic r⁴</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 813. Weir Spillway */
export const Cell813WeirSpillway: React.FC = () => {
  const [flow, setFlow] = useState(42);
  const onStep = useCallback(() => setFlow(p => stepBoundedWalk(p, 10, 90)), []);
  const loop = useAutonomousLoop({ id: 813, interval: [1550, 2400], onStep });
  const crest = Math.round((flow / 90) * 9);

  return (
    <SpecimenCell id={813} label="Weir Spillway" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="44" y="14" width="9" height="14" fill="var(--ink)" rx="1" />
          <path d={`M 4 ${14 - crest} L 44 ${14 - crest} Q 68 ${14 - crest * 0.4} 80 28 L 100 28`} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="4" y1="28" x2="100" y2="28" stroke="var(--ink)" strokeWidth="1.2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{flow} m³/s</span>
          <span className="spec-sub">nappe crest</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 814. Wingtip Curl */
export const Cell814WingtipCurl: React.FC = () => {
  const [turns, setTurns] = useState(3);
  const onStep = useCallback(() => setTurns(p => (p % 5) + 1), []);
  const loop = useAutonomousLoop({ id: 814, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={814} label="Wingtip Curl" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 4 21 L 22 18 L 22 24 Z" fill="var(--ink)" />
          {[1, 2, 3, 4, 5].slice(0, turns).map(r => (
            <circle key={r} cx="28" cy="21" r={r * 2.5} fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="5 2.5" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">Γ {turns}</span>
          <span className="spec-sub">tip vortex</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 815. Water Hammer bar */
export const Cell815WaterHammer: React.FC = () => {
  const [bar, setBar] = useState(14);
  const onStep = useCallback(() => setBar(p => stepBoundedWalk(p, 4, 28)), []);
  const loop = useAutonomousLoop({ id: 815, interval: [1450, 2350], onStep });

  return (
    <SpecimenCell id={815} label="Water Hammer bar" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="23" x2="98" y2="23" stroke="var(--line)" strokeWidth="1" />
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.7"
            points={`6,23 26,23 32,${23 - bar * 0.65} 40,23 48,${23 - bar * 0.42} 56,23 64,${23 - bar * 0.22} 96,23`}
          />
          <line x1="32" y1="4" x2="32" y2="26" stroke="var(--ink)" strokeWidth="1.4" strokeDasharray="2 2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">+{bar} bar</span>
          <span className="spec-sub">valve surge</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 816. Coanda Wall Jet */
export const Cell816CoandaWall: React.FC = () => {
  const [deg, setDeg] = useState(45);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, 15, 75)), []);
  const loop = useAutonomousLoop({ id: 816, interval: [1500, 2350], onStep });
  const ex = 28 + Math.cos((deg * Math.PI) / 180) * 14;
  const ey = 26 - Math.sin((deg * Math.PI) / 180) * 14;

  return (
    <SpecimenCell id={816} label="Coanda Wall Jet" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="44" height="42" aria-hidden="true">
          <circle cx="20" cy="25" r="9.5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <path d={`M 4 13 Q 22 10 ${ex.toFixed(1)} ${ey.toFixed(1)}`} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
          <circle cx={ex} cy={ey} r="2.2" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg}°</span>
          <span className="spec-sub">wall cling</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 817. Siphon Head Δh */
export const Cell817SiphonHead: React.FC = () => {
  const [dh, setDh] = useState(18);
  const onStep = useCallback(() => setDh(p => stepBoundedWalk(p, 6, 36)), []);
  const loop = useAutonomousLoop({ id: 817, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={817} label="Siphon Head Δh" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="44" height="42" aria-hidden="true">
          <rect x="4" y="16" width="14" height="20" rx="1.5" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.1" />
          <rect x="28" y={20 + dh * 0.25} width="14" height={16 - dh * 0.25} rx="1.5" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.1" />
          <path d="M 11 26 L 11 8 Q 23 3 35 8 L 35 32" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{dh} cm</span>
          <span className="spec-sub">siphon lift</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 818. Stokes Settling */
export const Cell818StokesSettling: React.FC = () => {
  const [mm, setMm] = useState(3);
  const onStep = useCallback(() => setMm(p => (p % 6) + 1), []);
  const loop = useAutonomousLoop({ id: 818, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={818} label="Stokes Settling" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="9" y="4" width="24" height="34" rx="3" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="21" y1="7" x2="21" y2={8 + mm * 3.8} stroke="var(--muted)" strokeDasharray="2 2" strokeWidth="1" />
          <circle cx="21" cy={9 + mm * 3.8} r={2 + mm * 0.45} fill="var(--accent)" stroke="var(--ink)" strokeWidth="0.9" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{mm * mm} mm/s</span>
          <span className="spec-sub">drag terminal</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 819. Torricelli Spout */
export const Cell819TorricelliSpout: React.FC = () => {
  const [head, setHead] = useState(68);
  const onStep = useCallback(() => setHead(p => stepBoundedWalk(p, 20, 95)), []);
  const loop = useAutonomousLoop({ id: 819, interval: [1550, 2400], onStep });
  const reach = 34 + Math.round((head / 95) * 60);

  return (
    <SpecimenCell id={819} label="Torricelli Spout" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="3" width="20" height="24" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="7" y={26 - (head / 100) * 21} width="18" height={(head / 100) * 21} fill="var(--accent)" opacity="0.65" />
          <path d={`M 26 18 Q ${26 + (reach - 26) * 0.55} 18 ${reach} 28`} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <line x1="26" y1="28" x2="100" y2="28" stroke="var(--line)" strokeWidth="1" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">h {head}%</span>
          <span className="spec-sub">√2gh jet</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 820. Froude Hull Wave */
export const Cell820FroudeHull: React.FC = () => {
  const [fn, setFn] = useState(35);
  const onStep = useCallback(() => setFn(p => stepBoundedWalk(p, 15, 65)), []);
  const loop = useAutonomousLoop({ id: 820, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={820} label="Froude Hull Wave" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 18 11 L 78 11 L 70 19 L 22 19 Z" fill="var(--ink)" />
          <rect x="34" y="6" width="16" height="5" rx="1" fill="var(--muted)" />
          <path d={`M 4 21 Q ${24 + fn * 0.25} 11 ${48 + fn * 0.35} 23 T 100 19`} fill="none" stroke="var(--accent)" strokeWidth="1.8" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Fn 0.{fn}</span>
          <span className="spec-sub">bow wave</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 821. Pelton Bucket */
export const Cell821PeltonBucket: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(p => (p + 1) % 8), []);
  const loop = useAutonomousLoop({ id: 821, interval: [1000, 1650], onStep });
  const rot = idx * 45;

  return (
    <SpecimenCell id={821} label="Pelton Bucket" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="2" y1="34" x2="18" y2="34" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
          <g transform={`rotate(${rot} 23 20)`} style={{ transition: 'transform 0.35s ease' }}>
            <circle cx="23" cy="20" r="9.5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
            {[0, 90, 180, 270].map(a => {
              const rad = (a * Math.PI) / 180;
              return (
                <line key={a} x1="23" y1="20" x2={23 + Math.cos(rad) * 15} y2={20 + Math.sin(rad) * 15} stroke="var(--accent-2)" strokeWidth="2" strokeLinecap="round" />
              );
            })}
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{(idx + 1) * 45}°</span>
          <span className="spec-sub">impulse jet</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 822. Ground Cushion */
export const Cell822GroundCushion: React.FC = () => {
  const [alt, setAlt] = useState(12);
  const onStep = useCallback(() => setAlt(p => stepBoundedWalk(p, 4, 24)), []);
  const loop = useAutonomousLoop({ id: 822, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={822} label="Ground Cushion" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="6" y1="27" x2="98" y2="27" stroke="var(--ink)" strokeWidth="1.4" />
          <path d={`M 26 ${20 - alt * 0.55} Q 52 ${13 - alt * 0.55} 78 ${20 - alt * 0.55} Z`} fill="var(--ink)" />
          <ellipse cx="52" cy="24" rx={22 + (24 - alt) * 0.6} ry="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">h/c 0.{String(alt).padStart(2, '0')}</span>
          <span className="spec-sub">ram lift</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 823. Archimedes Screw */
export const Cell823ArchimedesScrew: React.FC = () => {
  const [rev, setRev] = useState(1);
  const onStep = useCallback(() => setRev(p => (p % 6) + 1), []);
  const loop = useAutonomousLoop({ id: 823, interval: [1100, 1800], onStep });
  const phase = (rev % 3) * 8;

  return (
    <SpecimenCell id={823} label="Archimedes Screw" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <g transform="rotate(-14 52 16)">
            <rect x="14" y="10" width="76" height="12" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
            {[0, 1, 2, 3].map(i => (
              <circle key={i} cx={22 + i * 16 + phase * 0.45} cy="16" r="3.2" fill="var(--accent)" />
            ))}
          </g>
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{rev} rev</span>
          <span className="spec-sub">+{rev * 4}L lift</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 824. Dashpot Orifice */
export const Cell824DashpotOrifice: React.FC = () => {
  const [zeta, setZeta] = useState(70);
  const onStep = useCallback(() => setZeta(p => stepBoundedWalk(p, 20, 95)), []);
  const loop = useAutonomousLoop({ id: 824, interval: [1550, 2400], onStep });
  const py = 13 + (zeta / 100) * 14;

  return (
    <SpecimenCell id={824} label="Dashpot Orifice" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="10" y="12" width="22" height="24" rx="2" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <line x1="21" y1="4" x2="21" y2={py} stroke="var(--accent)" strokeWidth="2.4" />
          <line x1="12" y1={py} x2="30" y2={py} stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">ζ {(zeta / 100).toFixed(2)}</span>
          <span className="spec-sub">viscous damper</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 825. Capillary Rise mm */
export const Cell825CapillaryRise: React.FC = () => {
  const [mm, setMm] = useState(18);
  const onStep = useCallback(() => setMm(p => stepBoundedWalk(p, 6, 32)), []);
  const loop = useAutonomousLoop({ id: 825, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={825} label="Capillary Rise mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="28" width="34" height="10" rx="2" fill="var(--accent-soft)" />
          <rect x="17" y="4" width="8" height="32" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="18" y={32 - mm * 0.8} width="6" height={mm * 0.8 + 3} fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{mm} mm</span>
          <span className="spec-sub">meniscus rise</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 826. Taylor-Couette */
export const Cell826TaylorCouette: React.FC = () => {
  const [cells, setCells] = useState(4);
  const onStep = useCallback(() => setCells(p => stepBoundedWalk(p, 2, 7)), []);
  const loop = useAutonomousLoop({ id: 826, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={826} label="Taylor-Couette" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="6" y="4" width="30" height="34" rx="2" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
          <rect x="15" y="4" width="12" height="34" fill="var(--track)" />
          {Array.from({ length: cells }, (_, i) => {
            const y = 7 + (i * 28) / cells;
            return (
              <g key={i}>
                <circle cx="10.5" cy={y + 2} r="2.5" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
                <circle cx="31.5" cy={y + 2} r="2.5" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
              </g>
            );
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{cells * 2}v</span>
          <span className="spec-sub">annulus rolls</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 827. Pitot Column ΔP */
export const Cell827PitotColumn: React.FC = () => {
  const [kpa, setKpa] = useState(48);
  const onStep = useCallback(() => setKpa(p => stepBoundedWalk(p, 15, 92)), []);
  const loop = useAutonomousLoop({ id: 827, interval: [1550, 2400], onStep });
  const shift = (kpa / 92) * 14;

  return (
    <SpecimenCell id={827} label="Pitot Column ΔP" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <path d="M 12 6 L 12 32 Q 21 38 30 32 L 30 6" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <line x1="12" y1={21 + shift * 0.45} x2="12" y2="32" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
          <line x1="30" y1={21 - shift * 0.45} x2="30" y2="32" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{kpa} Pa</span>
          <span className="spec-sub">U-manometer</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 828. Surge Tank Damp */
export const Cell828SurgeTank: React.FC = () => {
  const [lvl, setLvl] = useState(64);
  const onStep = useCallback(() => setLvl(p => stepBoundedWalk(p, 22, 92)), []);
  const loop = useAutonomousLoop({ id: 828, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={828} label="Surge Tank Damp" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="21" width="92" height="6" rx="2" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <rect x="38" y="3" width="28" height="22" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="39" y={24 - (lvl / 100) * 19} width="26" height={(lvl / 100) * 19} fill="var(--accent)" opacity="0.8" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{lvl}%</span>
          <span className="spec-sub">head buffer</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 829. Impeller Slip % */
export const Cell829ImpellerSlip: React.FC = () => {
  const [slip, setSlip] = useState(11);
  const onStep = useCallback(() => setSlip(p => stepBoundedWalk(p, 4, 24)), []);
  const loop = useAutonomousLoop({ id: 829, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={829} label="Impeller Slip %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="15" fill="none" stroke="var(--track)" strokeWidth="3" />
          <path d="M 21 21 L 21 8 M 21 21 L 33 27 M 21 21 L 9 27" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" transform={`rotate(${slip * 6} 21 21)`} />
          <circle cx="21" cy="21" r="3" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">-{slip}%</span>
          <span className="spec-sub">vane slip</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 830. Bow Shock Cone ° */
export const Cell830BowShock: React.FC = () => {
  const [deg, setDeg] = useState(28);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, 16, 52)), []);
  const loop = useAutonomousLoop({ id: 830, interval: [1550, 2400], onStep });
  const spread = Math.round((deg / 52) * 12 + 3);

  return (
    <SpecimenCell id={830} label="Bow Shock Cone °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d={`M 88 ${15 - spread} Q 14 15 88 ${15 + spread}`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.8" />
          <polygon points="36,15 62,10 62,20" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">μ {deg}°</span>
          <span className="spec-sub">Mach cone</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
