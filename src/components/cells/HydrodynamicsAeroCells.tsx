import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 801. Reynolds Regime */
export const Cell801ReynoldsRegime: React.FC = () => {
  const [re, setRe] = useState(1800);
  const onStep = useCallback(() => setRe(prev => stepBoundedWalk(prev, 600, 4800)), []);
  const loop = useAutonomousLoop({ id: 801, interval: [1550, 2450], onStep });
  const turbulent = re > 2300;

  return (
    <SpecimenCell id={801} label="Reynolds Regime" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 28" width="88" height="26" aria-hidden="true">
          <rect x="4" y="4" width="84" height="20" rx="4" fill="var(--track)" opacity="0.55" />
          {!turbulent ? (
            <>
              <line x1="8" y1="10" x2="84" y2="10" stroke="var(--accent)" strokeWidth="1.5" />
              <line x1="8" y1="14" x2="84" y2="14" stroke="var(--green)" strokeWidth="1.6" />
              <line x1="8" y1="18" x2="84" y2="18" stroke="var(--accent)" strokeWidth="1.5" />
            </>
          ) : (
            <path d="M8,14 Q18,6 28,16 T48,12 T68,18 T84,11" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          )}
        </svg>
        <span className="roman-sub">Re {re} · {turbulent ? 'Turb' : 'Lam'}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 60 40" width="56" height="36" aria-hidden="true">
          <path d="M4,8 L20,8 L27,15 L33,15 L40,8 L56,8" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M4,32 L20,32 L27,25 L33,25 L40,32 L56,32" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <line x1="30" y1="20" x2="30" y2={35 - hDrop} stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{vel}m/s</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <circle cx="14" cy="16" r="6" fill="var(--ink)" />
          {[0, 1, 2, 3].map(i => (
            <circle
              key={i}
              cx={30 + i * 15}
              cy={i % 2 === 0 ? 10 + shift : 22 - shift}
              r={3.5 + (i === st % 4 ? 1.5 : 0)}
              fill="none"
              stroke={i === st % 4 ? 'var(--accent)' : 'var(--muted)'}
              strokeWidth="1.5"
            />
          ))}
        </svg>
        <span className="gauge-val">St 0.{st}1</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 58 40" width="54" height="36" aria-hidden="true">
          <g transform={`rotate(${-aoa} 29 22)`}>
            <path d="M8,22 Q24,14 50,22 Q24,25 8,22 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          </g>
          <line x1="29" y1="20" x2="29" y2={Math.max(4, 20 - aoa)} stroke="var(--green)" strokeWidth="2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>{aoa}°</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <line x1="6" y1="27" x2="86" y2="27" stroke="var(--ink)" strokeWidth="2" />
          <path d={`M6,27 Q36,${27 - delta * 0.8} 86,${27 - delta}`} fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="3 2" />
          {[10, 16, 22, 26].map((y, idx) => (
            <line key={idx} x1="48" y1={y} x2={48 + (27 - y) * 1.4} y2={y} stroke="var(--accent-2)" strokeWidth="1.4" />
          ))}
        </svg>
        <span className="roman-sub">δ {delta}mm</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 92 28" width="88" height="26" aria-hidden="true">
          <line x1="16" y1="4" x2="16" y2="24" stroke="var(--ink)" strokeWidth="2.5" />
          {Array.from({ length: 10 - sigma }, (_, i) => (
            <circle key={i} cx={24 + i * 7} cy={14 + (i % 2 === 0 ? -4 : 4)} r={2 + (i % 3)} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.1" />
          ))}
        </svg>
        <span className="gauge-val">σ 0.{sigma}</span>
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

  return (
    <SpecimenCell id={807} label="Bernoulli Head" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 92, height: 14, borderRadius: 4, overflow: 'hidden', display: 'flex', border: '1px solid var(--cell-border)' }}>
          <div style={{ width: `${stat}%`, background: 'var(--accent)', transition: 'width 0.35s ease' }} />
          <div style={{ width: `${dyn}%`, background: 'var(--green)', transition: 'width 0.35s ease' }} />
        </div>
        <span className="roman-sub">Ps {stat}% · q {dyn}%</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <path d={`M8,22 Q46,${22 - bend} 84,${10 + bend * 0.3}`} fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="3 2" />
          <circle cx="80" cy={10 + bend * 0.3} r="5" fill="var(--accent-2)" />
        </svg>
        <span className="gauge-val">{rpm}00 rpm</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 88 34" width="84" height="32" aria-hidden="true">
          <polygon points="16,17 78,4 78,30" fill="var(--accent-soft)" />
          <line x1="16" y1="17" x2="78" y2="4" stroke="var(--accent)" strokeWidth="1.4" />
          <line x1="16" y1="17" x2="78" y2="30" stroke="var(--accent)" strokeWidth="1.4" />
          <circle cx="16" cy="17" r="3" fill="var(--ink)" />
        </svg>
        <span className="roman-sub">19.5° · {kt} kt</span>
      </div>
    </SpecimenCell>
  );
};

/* 810. Hydraulic Jump */
export const Cell810HydraulicJump: React.FC = () => {
  const [fr, setFr] = useState(3.2);
  const onStep = useCallback(() => setFr(prev => Number((stepBoundedWalk(Math.round(prev * 10), 14, 55) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 810, interval: [1550, 2400], onStep });
  const h2 = Math.min(26, 8 + fr * 3.5);

  return (
    <SpecimenCell id={810} label="Hydraulic Jump" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <path d={`M4,30 L4,24 L36,24 Q44,${30 - h2} 52,${30 - h2} L88,${30 - h2} L88,30 Z`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <line x1="4" y1="30" x2="88" y2="30" stroke="var(--ink)" strokeWidth="1.5" />
        </svg>
        <span className="gauge-val">Fr {fr.toFixed(1)}</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <path d="M6,8 L34,13 L86,5" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M6,24 L34,19 L86,27" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          {mach >= 1 && (
            <polyline points="42,13 54,16 42,19 66,12 76,16 66,20" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
          )}
        </svg>
        <span className="roman-sub">M {mach.toFixed(1)} {mach >= 1 ? 'Choked' : 'Sub'}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 54 36" width="50" height="34" aria-hidden="true">
          <line x1="6" y1="6" x2="48" y2="6" stroke="var(--ink)" strokeWidth="1.6" />
          <line x1="6" y1="30" x2="48" y2="30" stroke="var(--ink)" strokeWidth="1.6" />
          <path d={`M12,6 Q${16 + rad * 6},18 12,30`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>Q×{rad * rad}</span>
      </div>
    </SpecimenCell>
  );
};

/* 813. Weir Spillway */
export const Cell813WeirSpillway: React.FC = () => {
  const [flow, setFlow] = useState(42);
  const onStep = useCallback(() => setFlow(p => stepBoundedWalk(p, 10, 90)), []);
  const loop = useAutonomousLoop({ id: 813, interval: [1550, 2400], onStep });
  const crest = Math.round((flow / 90) * 10);

  return (
    <SpecimenCell id={813} label="Weir Spillway" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <rect x="40" y="16" width="8" height="16" fill="var(--ink)" />
          <path d={`M4,${16 - crest} L40,${16 - crest} Q60,${16 - crest * 0.5} 72,32 L88,32`} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
        </svg>
        <span className="gauge-val">{flow} m³/s</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 42" width="42" height="38" aria-hidden="true">
          <line x1="4" y1="21" x2="22" y2="21" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
          {[1, 2, 3, 4].slice(0, turns).map(r => (
            <circle key={r} cx="30" cy="21" r={r * 3.5} fill="none" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="6 3" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>Γ {turns}</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 92 30" width="88" height="28" aria-hidden="true">
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.6"
            points={`4,22 22,22 28,${22 - bar * 0.6} 36,22 44,${22 - bar * 0.4} 52,22 60,${22 - bar * 0.2} 88,22`}
          />
          <line x1="28" y1="4" x2="28" y2="26" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="2 2" />
        </svg>
        <span className="roman-sub">+{bar} bar ΔP</span>
      </div>
    </SpecimenCell>
  );
};

/* 816. Coanda Wall Jet */
export const Cell816CoandaWall: React.FC = () => {
  const [deg, setDeg] = useState(45);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, 15, 75)), []);
  const loop = useAutonomousLoop({ id: 816, interval: [1500, 2350], onStep });
  const ex = 44 + Math.cos((deg * Math.PI) / 180) * 28;
  const ey = 26 - Math.sin((deg * Math.PI) / 180) * 18;

  return (
    <SpecimenCell id={816} label="Coanda Wall Jet" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 58 40" width="54" height="36" aria-hidden="true">
          <circle cx="24" cy="24" r="10" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <path d={`M6,14 Q26,11 ${ex.toFixed(1)},${ey.toFixed(1)}`} fill="none" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{deg}°</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 58 42" width="54" height="38" aria-hidden="true">
          <rect x="6" y="14" width="16" height="22" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.1" />
          <rect x="36" y={18 + dh * 0.3} width="16" height={18 - dh * 0.3} fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.1" />
          <path d="M14,26 L14,8 Q29,4 44,8 L44,32" fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{dh}cm</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 36 44" width="32" height="40" aria-hidden="true">
          <rect x="6" y="4" width="24" height="36" rx="3" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx="18" cy={10 + mm * 4} r={2 + mm * 0.5} fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{mm * mm}mm/s</span>
      </div>
    </SpecimenCell>
  );
};

/* 819. Torricelli Spout */
export const Cell819TorricelliSpout: React.FC = () => {
  const [head, setHead] = useState(68);
  const onStep = useCallback(() => setHead(p => stepBoundedWalk(p, 20, 95)), []);
  const loop = useAutonomousLoop({ id: 819, interval: [1550, 2400], onStep });
  const reach = 28 + Math.round((head / 95) * 44);

  return (
    <SpecimenCell id={819} label="Torricelli Spout" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 38" width="84" height="34" aria-hidden="true">
          <rect x="6" y="4" width="18" height="30" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="7" y={33 - (head / 100) * 26} width="16" height={(head / 100) * 26} fill="var(--accent)" opacity="0.65" />
          <path d={`M24,22 Q${24 + (reach - 24) * 0.6},22 ${reach},34`} fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="roman-sub">h {head}% · √2gh</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <path d="M16,14 L72,14 L64,22 L20,22 Z" fill="var(--ink)" />
          <path d={`M4,22 Q${24 + fn * 0.3},12 ${44 + fn * 0.4},24 T88,20`} fill="none" stroke="var(--accent)" strokeWidth="1.7" />
        </svg>
        <span className="gauge-val">Fn 0.{fn}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <line x1="2" y1="36" x2="20" y2="36" stroke="var(--accent)" strokeWidth="2.5" />
          <g transform={`rotate(${rot} 24 22)`} style={{ transition: 'transform 0.35s ease' }}>
            <circle cx="24" cy="22" r="10" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
            {[0, 90, 180, 270].map(a => (
              <line key={a} x1="24" y1="22" x2={24 + Math.cos((a * Math.PI) / 180) * 16} y2={22 + Math.sin((a * Math.PI) / 180) * 16} stroke="var(--accent-2)" strokeWidth="2" />
            ))}
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{(idx + 1) * 45}°</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 88 34" width="84" height="32" aria-hidden="true">
          <rect x="22" y={24 - alt * 0.6} width="44" height="6" rx="3" fill="var(--ink)" />
          <ellipse cx="44" cy="28" rx={22 + (24 - alt) * 0.5} ry="3" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
        </svg>
        <span className="roman-sub">h/c 0.{String(alt).padStart(2, '0')}</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <g transform="rotate(-18 46 18)">
            <rect x="12" y="12" width="68" height="12" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
            {[0, 1, 2, 3].map(i => (
              <circle key={i} cx={20 + i * 16 + phase * 0.4} cy="18" r="3.2" fill="var(--accent)" />
            ))}
          </g>
        </svg>
        <span className="gauge-val">{rev} rev · +{rev * 4}L</span>
      </div>
    </SpecimenCell>
  );
};

/* 824. Dashpot Orifice */
export const Cell824DashpotOrifice: React.FC = () => {
  const [zeta, setZeta] = useState(70);
  const onStep = useCallback(() => setZeta(p => stepBoundedWalk(p, 20, 95)), []);
  const loop = useAutonomousLoop({ id: 824, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={824} label="Dashpot Orifice" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <rect x="10" y="12" width="22" height="24" rx="2" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.3" />
          <line x1="21" y1="4" x2="21" y2={14 + (zeta / 100) * 14} stroke="var(--accent)" strokeWidth="2.5" />
          <line x1="12" y1={14 + (zeta / 100) * 14} x2="30" y2={14 + (zeta / 100) * 14} stroke="var(--accent)" strokeWidth="3" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>ζ {(zeta / 100).toFixed(2)}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <rect x="4" y="28" width="36" height="12" fill="var(--accent-soft)" />
          <rect x="18" y="4" width="8" height="34" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="19" y={34 - mm * 0.85} width="6" height={mm * 0.85 + 4} fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{mm}mm</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <rect x="6" y="4" width="30" height="34" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
          <rect x="15" y="4" width="12" height="34" fill="var(--track)" />
          {Array.from({ length: cells }, (_, i) => {
            const y = 7 + (i * 28) / cells;
            return (
              <g key={i}>
                <circle cx="10.5" cy={y + 2} r="2.6" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
                <circle cx="31.5" cy={y + 2} r="2.6" fill="none" stroke="var(--accent)" strokeWidth="1.2" />
              </g>
            );
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{cells * 2}v</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 44" width="38" height="40" aria-hidden="true">
          <path d="M12,6 L12,34 Q21,40 30,34 L30,6" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <line x1="12" y1={22 + shift * 0.5} x2="12" y2="34" stroke="var(--accent)" strokeWidth="4" />
          <line x1="30" y1={22 - shift * 0.5} x2="30" y2="34" stroke="var(--accent)" strokeWidth="4" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{kpa}Pa</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 84 34" width="80" height="32" aria-hidden="true">
          <rect x="4" y="24" width="76" height="6" fill="var(--track)" />
          <rect x="30" y="4" width="24" height="24" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="31" y={27 - (lvl / 100) * 21} width="22" height={(lvl / 100) * 21} fill="var(--accent)" opacity="0.8" />
        </svg>
        <span className="roman-sub">{lvl}% Buffer</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--track)" strokeWidth="3" />
          <path d="M21,21 L21,7 M21,21 L34,27 M21,21 L8,27" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" transform={`rotate(${slip * 6} 21 21)`} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>-{slip}%</span>
      </div>
    </SpecimenCell>
  );
};

/* 830. Bow Shock Cone ° */
export const Cell830BowShock: React.FC = () => {
  const [deg, setDeg] = useState(28);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, 16, 52)), []);
  const loop = useAutonomousLoop({ id: 830, interval: [1550, 2400], onStep });
  const spread = Math.round((deg / 52) * 16 + 4);

  return (
    <SpecimenCell id={830} label="Bow Shock Cone °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 36" width="88" height="34" aria-hidden="true">
          <path d={`M76,${18 - spread} Q10,18 76,${18 + spread}`} fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <polygon points="34,18 54,13 54,23" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">μ {deg}° Cone</span>
      </div>
    </SpecimenCell>
  );
};
