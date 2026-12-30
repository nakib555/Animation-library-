import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 561. Tourbillon Cage */
export const Cell561TourbillonCage: React.FC = () => {
  const [deg, setDeg] = useState(0);
  const onStep = useCallback(() => setDeg(d => (d + 60) % 360), []);
  const loop = useAutonomousLoop({ id: 561, interval: [1000, 1550], onStep });

  return (
    <SpecimenCell id={561} label="Tourbillon Cage" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="20" fill="none" stroke="var(--track)" strokeWidth="1.5" strokeDasharray="3 2" />
          <g transform={`rotate(${deg} 24 24)`} style={{ transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)' }}>
            <circle cx="24" cy="24" r="15" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
            <path d="M 24 7 L 24 41 M 7 24 L 41 24" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
            <circle cx="24" cy="9" r="2.2" fill="var(--ink)" />
            <circle cx="24" cy="39" r="2.2" fill="var(--ink)" />
            <circle cx="24" cy="24" r="4.2" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{deg}°</span>
          <span className="spec-sub">1 rev / 60s</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 562. Anchor Pallet */
export const Cell562AnchorPallet: React.FC = () => {
  const [tick, setTick] = useState(true);
  const [count, setCount] = useState(14);
  const onStep = useCallback(() => {
    setTick(t => !t);
    setCount(c => (c >= 60 ? 1 : c + 1));
  }, []);
  const loop = useAutonomousLoop({ id: 562, interval: [1100, 1550], onStep });

  return (
    <SpecimenCell id={562} label="Anchor Pallet" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="35" r="9" fill="none" stroke="var(--track)" strokeWidth="2.4" strokeDasharray="3 3" />
          <circle cx="24" cy="35" r="2.2" fill="var(--ink)" />
          <g transform={`rotate(${tick ? -13 : 13} 24 11)`} style={{ transition: 'transform 0.16s ease' }}>
            <circle cx="24" cy="11" r="2.5" fill="var(--ink)" />
            <path d="M 10 27 L 24 11 L 38 27" fill="none" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="8" y="25" width="4.5" height="5" rx="1" fill="var(--accent)" />
            <rect x="35.5" y="25" width="4.5" height="5" rx="1" fill="var(--accent)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{count}t</span>
          <span className="spec-sub">{tick ? 'entry stone' : 'exit stone'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 563. Mainspring N·m */
export const Cell563Mainspring: React.FC = () => {
  const [turns, setTurns] = useState(4);
  const onStep = useCallback(() => setTurns(p => (p >= 7 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 563, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={563} label="Mainspring N·m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          <polygon points="41,10 46,16 39,19" fill="var(--accent)" />
          {Array.from({ length: turns }, (_, i) => (
            <circle key={i} cx="24" cy="24" r={4 + i * 2.1} fill="none" stroke={i === turns - 1 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.4" />
          ))}
          <circle cx="24" cy="24" r="2.2" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{(turns * 0.4).toFixed(1)}</span>
          <span className="spec-sub">N·m barrel</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 564. Chime Hammer */
export const Cell564ChimeHammer: React.FC = () => {
  const [strikes, setStrikes] = useState(6);
  const onStep = useCallback(() => setStrikes(p => (p >= 12 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 564, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={564} label="Chime Hammer" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="17" fill="none" stroke="var(--ink)" strokeWidth="1.7" />
          <circle cx="24" cy="24" r="12" fill="none" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="10" y1="38" x2="22" y2="26" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <rect x="20" y="21" width="6" height="8" rx="1.5" transform="rotate(-45 23 25)" fill="var(--accent)" />
          <path d="M 33 10 Q 40 16 38 25" fill="none" stroke="var(--accent-2)" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{strikes}×</span>
          <span className="spec-sub">cathedral gong</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 565. Moonphase Disc */
export const Cell565MoonphaseDisc: React.FC = () => {
  const [day, setDay] = useState(14);
  const onStep = useCallback(() => setDay(p => (p >= 29 ? 1 : p + 3)), []);
  const loop = useAutonomousLoop({ id: 565, interval: [1550, 2400], onStep });
  const rot = Math.round((day / 29.5) * 180) - 90;

  return (
    <SpecimenCell id={565} label="Moonphase Disc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 44" width="46" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 6 33 A 19 19 0 0 1 44 33 Q 33 26 25 33 Q 17 26 6 33 Z" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="15" cy="21" r="1" fill="var(--accent-2)" />
          <circle cx="35" cy="20" r="1.1" fill="var(--accent-2)" />
          <g transform={`rotate(${rot} 25 33)`} style={{ transition: 'transform 0.45s ease' }}>
            <circle cx="25" cy="18" r="5.5" fill="var(--accent-2)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{day}d</span>
          <span className="spec-sub">29.5d cycle</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 566. Fusee Chain */
export const Cell566FuseeChain: React.FC = () => {
  const [step, setStep] = useState(3);
  const onStep = useCallback(() => setStep(p => (p >= 6 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 566, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={566} label="Fusee Chain" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <line x1="23" y1="3" x2="23" y2="43" stroke="var(--muted)" strokeWidth="1.3" />
          {Array.from({ length: 6 }, (_, i) => {
            const w = 10 + i * 4.5;
            return (
              <rect key={i} x={23 - w / 2} y={7 + i * 5.2} width={w} height="3.8" rx="1.2" fill={i < step ? 'var(--accent)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="0.7" />
            );
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">T{step}</span>
          <span className="spec-sub">conical torque</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 567. Beat Error ms */
export const Cell567BeatError: React.FC = () => {
  const [errMs, setErrMs] = useState(0.2);
  const onStep = useCallback(() => setErrMs(prev => Number((stepBoundedWalk(Math.round(prev * 10), 0, 12) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 567, interval: [1600, 2500], onStep });
  const spread = Math.round(errMs * 4);
  const ok = errMs <= 0.3;

  return (
    <SpecimenCell id={567} label="Beat Error ms" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <line x1="8" y1="16" x2="100" y2="16" stroke="var(--line)" strokeWidth="1.1" strokeDasharray="3 2" />
          {[18, 42, 66, 90].map((x, idx) => (
            <circle key={x} cx={x} cy={idx % 2 === 0 ? 15 - spread : 17 + spread} r="2.6" fill={ok ? 'var(--green)' : 'var(--accent)'} />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem', color: ok ? 'var(--green)' : 'var(--accent)' }}>{errMs.toFixed(1)} ms</span>
          <span className="spec-sub">52° lift angle</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 568. Power Reserve h */
export const Cell568PowerReserve: React.FC = () => {
  const [hrs, setHrs] = useState(42);
  const onStep = useCallback(() => setHrs(prev => stepBoundedWalk(prev, 6, 72)), []);
  const loop = useAutonomousLoop({ id: 568, interval: [1550, 2400], onStep });
  const ang = -75 + (hrs / 72) * 150;

  return (
    <SpecimenCell id={568} label="Power Reserve h" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 54 40" width="50" height="36" className="spec-svg" aria-hidden="true">
          <path d="M 9 32 A 19 19 0 0 1 45 32" fill="none" stroke="var(--track)" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M 9 32 A 19 19 0 0 1 16 17" fill="none" stroke="var(--accent)" strokeWidth="4.5" strokeLinecap="round" />
          <g transform={`rotate(${ang} 27 32)`} style={{ transition: 'transform 0.4s ease' }}>
            <line x1="27" y1="32" x2="27" y2="14" stroke="var(--ink)" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="27" cy="32" r="2.6" fill="var(--accent)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{hrs}h</span>
          <span className="spec-sub">of 72h barrel</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 569. Deadbeat Second */
export const Cell569DeadbeatSecond: React.FC = () => {
  const [sec, setSec] = useState(15);
  const onStep = useCallback(() => setSec(s => (s + 5) % 60), []);
  const loop = useAutonomousLoop({ id: 569, interval: [1000, 1450], onStep });

  return (
    <SpecimenCell id={569} label="Deadbeat Second" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          {Array.from({ length: 12 }, (_, i) => {
            const a = (i * 30 * Math.PI) / 180;
            return <line key={i} x1={24 + 14.5 * Math.sin(a)} y1={24 - 14.5 * Math.cos(a)} x2={24 + 17 * Math.sin(a)} y2={24 - 17 * Math.cos(a)} stroke="var(--muted)" strokeWidth="1.3" />;
          })}
          <g transform={`rotate(${sec * 6} 24 24)`}>
            <line x1="24" y1="29" x2="24" y2="8" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
            <circle cx="24" cy="24" r="2.5" fill="var(--ink)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">:{String(sec).padStart(2, '0')}</span>
          <span className="spec-sub">seconde morte</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 570. Equation of Time */
export const Cell570EquationOfTime: React.FC = () => {
  const [min, setMin] = useState(-14);
  const onStep = useCallback(() => setMin(prev => stepBoundedWalk(prev, -16, 16)), []);
  const loop = useAutonomousLoop({ id: 570, interval: [1700, 2600], onStep });
  const xDot = 54 + Math.round((min / 16) * 34);

  return (
    <SpecimenCell id={570} label="Equation of Time" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <line x1="12" y1="16" x2="96" y2="16" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 2" />
          <path d="M 18 16 C 32 4 46 28 54 16 C 62 4 78 28 90 16" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx={xDot} cy="16" r="3.4" fill="var(--accent)" style={{ transition: 'cx 0.4s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{min >= 0 ? `+${min}` : min} m</span>
          <span className="spec-sub">solar vs mean</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 571. Perpetual Leap */
export const Cell571PerpetualLeap: React.FC = () => {
  const [yrIdx, setYrIdx] = useState(3);
  const onStep = useCallback(() => setYrIdx(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 571, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={571} label="Perpetual Leap" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <circle cx="23" cy="23" r="17" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          {[0, 1, 2, 3].map(i => {
            const a = ((i * 90 - 90) * Math.PI) / 180;
            const active = yrIdx === i + 1;
            const isLeap = i === 3;
            return (
              <circle key={i} cx={23 + 11 * Math.cos(a)} cy={23 + 11 * Math.sin(a)} r={active ? 4.2 : 2.6} fill={active ? (isLeap ? 'var(--accent)' : 'var(--ink)') : 'var(--muted)'} />
            );
          })}
          <circle cx="23" cy="23" r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: yrIdx === 4 ? 'var(--accent)' : 'var(--ink)' }}>
            {yrIdx === 4 ? 'Feb 29' : `Yr ${yrIdx}/4`}
          </span>
          <span className="spec-sub">48-mo cam</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 572. Flyback Reset */
export const Cell572FlybackReset: React.FC = () => {
  const [val, setVal] = useState(44);
  const onStep = useCallback(() => setVal(p => (p >= 50 ? 0 : p + 12)), []);
  const loop = useAutonomousLoop({ id: 572, interval: [1100, 1750], onStep });

  return (
    <SpecimenCell id={572} label="Flyback Reset" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="var(--track)" strokeWidth="2.4" />
          <path d="M 24 17 C 28 13 33 17 24 29 C 15 17 20 13 24 17 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
          <g transform={`rotate(${val * 6} 24 24)`} style={{ transition: val === 0 ? 'transform 0.14s cubic-bezier(0.2, 1, 0.3, 1)' : 'transform 0.35s ease' }}>
            <line x1="24" y1="26" x2="24" y2="7" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: val === 0 ? 'var(--accent)' : 'var(--ink)' }}>{String(val).padStart(2, '0')}s</span>
          <span className="spec-sub">{val === 0 ? 'heart-cam snap' : 'chrono sweep'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 573. Split Rattrapante */
export const Cell573SplitRattrapante: React.FC = () => {
  const [split, setSplit] = useState(12);
  const [run, setRun] = useState(28);
  const onStep = useCallback(() => {
    setRun(r => (r + 7) % 60);
    setSplit(s => (s === run ? s : (s + 4) % 60));
  }, [run]);
  const loop = useAutonomousLoop({ id: 573, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={573} label="Split Rattrapante" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="var(--track)" strokeWidth="1.6" />
          <line x1="24" y1="24" x2={24 + 14 * Math.sin((split * 6 * Math.PI) / 180)} y2={24 - 14 * Math.cos((split * 6 * Math.PI) / 180)} stroke="var(--accent-2)" strokeWidth="2" strokeLinecap="round" />
          <line x1="24" y1="24" x2={24 + 15 * Math.sin((run * 6 * Math.PI) / 180)} y2={24 - 15 * Math.cos((run * 6 * Math.PI) / 180)} stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="24" cy="24" r="2.6" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{split}/{run}</span>
          <span className="spec-sub">dual hands</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 574. Breguet Overcoil */
export const Cell574BreguetOvercoil: React.FC = () => {
  const [expand, setExpand] = useState(true);
  const [amp, setAmp] = useState(292);
  const onStep = useCallback(() => {
    setExpand(e => !e);
    setAmp(prev => stepBoundedWalk(prev, 265, 312));
  }, []);
  const loop = useAutonomousLoop({ id: 574, interval: [1200, 1900], onStep });

  return (
    <SpecimenCell id={574} label="Breguet Overcoil" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle
            cx="24"
            cy="24"
            r="17"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.7"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transform: `scale(${expand ? 1 : 0.76})`,
              transition: `transform ${0.45 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          />
          <circle
            cx="24"
            cy="24"
            r="10.5"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.6"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transform: `scale(${expand ? 1 : 0.7})`,
              transition: `transform ${0.45 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          />
          <circle cx="24" cy="24" r="2.8" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{amp}°</span>
          <span className="spec-sub">concentric breathe</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 575. Jewel Bearing */
export const Cell575JewelBearing: React.FC = () => {
  const [jewels, setJewels] = useState(21);
  const opts = [17, 21, 25, 29, 33];
  const onStep = useCallback(() => setJewels(j => opts[(opts.indexOf(j) + 1) % opts.length]), []);
  const loop = useAutonomousLoop({ id: 575, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={575} label="Jewel Bearing" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <circle cx="23" cy="23" r="18" fill="var(--track)" stroke="var(--accent-2)" strokeWidth="2.2" />
          <circle cx="23" cy="23" r="12" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="23" cy="23" r="4.2" fill="var(--accent)" />
          <circle cx="19" cy="19" r="1.4" fill="var(--cell-bg)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{jewels}J</span>
          <span className="spec-sub">chaton ruby</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 576. Crown Stem Click */
export const Cell576CrownStemClick: React.FC = () => {
  const [pos, setPos] = useState(0);
  const modes = ['Wind', 'Date', 'Time'];
  const onStep = useCallback(() => setPos(p => (p + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 576, interval: [1450, 2300], onStep });
  const pull = pos * 9;

  return (
    <SpecimenCell id={576} label="Crown Stem Click" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 34" width="100" height="32" className="spec-svg" aria-hidden="true">
          <rect x="8" y="6" width="32" height="22" rx="5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="24" cy="17" r="6" fill="none" stroke="var(--muted)" strokeWidth="1.1" />
          <rect x="40" y="14" width={14 + pull} height="6" rx="1" fill="var(--ink)" style={{ transition: 'width 0.3s ease' }} />
          <rect x={54 + pull} y="9" width="11" height="16" rx="2.5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.1" style={{ transition: 'x 0.3s ease' }} />
          {[0, 1, 2].map(d => (
            <circle key={d} cx={52 + d * 9} cy="31" r="1.7" fill={pos === d ? 'var(--accent)' : 'var(--line)'} />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.94rem' }}>Pos {pos + 1}</span>
          <span className="spec-sub">{modes[pos]} detent</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 577. Tachymeter UPH */
export const Cell577TachymeterUPH: React.FC = () => {
  const [sec, setSec] = useState(30);
  const onStep = useCallback(() => setSec(prev => stepBoundedWalk(prev, 12, 48)), []);
  const loop = useAutonomousLoop({ id: 577, interval: [1550, 2400], onStep });
  const uph = Math.round(3600 / sec);

  return (
    <SpecimenCell id={577} label="Tachymeter UPH" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="19" fill="none" stroke="var(--ink)" strokeWidth="3.5" strokeDasharray="3 2" />
          <circle cx="24" cy="24" r="13" fill="var(--track)" stroke="var(--line)" strokeWidth="1" />
          <g transform={`rotate(${sec * 6} 24 24)`} style={{ transition: 'transform 0.4s ease' }}>
            <line x1="24" y1="24" x2="24" y2="8" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          </g>
          <circle cx="24" cy="24" r="2.3" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{uph}</span>
          <span className="spec-sub">UPH @ {sec}s</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 578. Telemeter km */
export const Cell578TelemeterKm: React.FC = () => {
  const [lagSec, setLagSec] = useState(9);
  const onStep = useCallback(() => setLagSec(prev => stepBoundedWalk(prev, 3, 21)), []);
  const loop = useAutonomousLoop({ id: 578, interval: [1600, 2500], onStep });
  const waveX = 24 + Math.round((lagSec / 21) * 68);

  return (
    <SpecimenCell id={578} label="Telemeter km" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <polygon points="15,6 10,16 16,16 12,26 21,14 15,14" fill="var(--accent)" />
          <line x1="22" y1="16" x2={waveX} y2="16" stroke="var(--muted)" strokeWidth="1.3" strokeDasharray="3 2" />
          <path d={`M ${waveX - 3} 9 A 8 8 0 0 1 ${waveX - 3} 23`} fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" />
          <path d={`M ${waveX + 2} 6 A 12 12 0 0 1 ${waveX + 2} 26`} fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{(lagSec * 0.34).toFixed(1)} km</span>
          <span className="spec-sub">+{lagSec}s thunder</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 579. Pulsometer 30 */
export const Cell579Pulsometer30: React.FC = () => {
  const [sec, setSec] = useState(25);
  const onStep = useCallback(() => setSec(prev => stepBoundedWalk(prev, 18, 34)), []);
  const loop = useAutonomousLoop({ id: 579, interval: [1500, 2350], onStep });
  const bpm = Math.round((30 / sec) * 60);

  return (
    <SpecimenCell id={579} label="Pulsometer 30" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <polyline fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" points="6,18 22,18 27,10 31,26 36,6 41,22 46,18 66,18 71,10 75,26 80,6 85,22 90,18 102,18" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem', color: 'var(--accent)' }}>{bpm} BPM</span>
          <span className="spec-sub">30 beats / {sec}s</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 580. Jumping Hour */
export const Cell580JumpingHour: React.FC = () => {
  const [hr, setHr] = useState(11);
  const onStep = useCallback(() => setHr(h => (h >= 12 ? 1 : h + 1)), []);
  const loop = useAutonomousLoop({ id: 580, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={580} label="Jumping Hour" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 54 44" width="50" height="40" className="spec-svg" aria-hidden="true">
          <rect x="4" y="5" width="46" height="34" rx="7" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="9" y="10" width="36" height="24" rx="4" fill="var(--dark-card)" stroke="var(--accent)" strokeWidth="1.6" />
          <text x="27" y="27" textAnchor="middle" fill="var(--dark-card-ink)" fontFamily="var(--font-mono)" fontWeight="700" fontSize="14">{String(hr).padStart(2, '0')}</text>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{hr}:00</span>
          <span className="spec-sub">guichet snap</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 581. Retrograde Fan */
export const Cell581RetrogradeFan: React.FC = () => {
  const [val, setVal] = useState(20);
  const onStep = useCallback(() => setVal(v => (v >= 31 ? 1 : v + 6)), []);
  const loop = useAutonomousLoop({ id: 581, interval: [1300, 2050], onStep });
  const ang = -55 + (val / 31) * 110;

  return (
    <SpecimenCell id={581} label="Retrograde Fan" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 52 40" width="48" height="36" className="spec-svg" aria-hidden="true">
          <path d="M 8 31 A 20 20 0 0 1 44 31" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.6" />
          {[-45, -22, 0, 22, 45].map(t => (
            <line key={t} x1="26" y1="12" x2="26" y2="15" transform={`rotate(${t} 26 32)`} stroke="var(--muted)" strokeWidth="1.2" />
          ))}
          <g transform={`rotate(${ang} 26 32)`} style={{ transition: 'transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1)' }}>
            <line x1="26" y1="32" x2="26" y2="12" stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" />
            <circle cx="26" cy="32" r="2.6" fill="var(--ink)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{val}</span>
          <span className="spec-sub">day / 31</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 582. Worldtime Ring */
export const Cell582WorldtimeRing: React.FC = () => {
  const cities = ['LON', 'PAR', 'DXB', 'TYO', 'SYD', 'NYC'];
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(i => (i + 1) % cities.length), [cities.length]);
  const loop = useAutonomousLoop({ id: 582, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={582} label="Worldtime Ring" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <path d="M 6 24 A 18 18 0 0 1 42 24" fill="var(--accent-soft)" />
          <g transform={`rotate(${idx * 60} 24 24)`} style={{ transition: 'transform 0.45s ease' }}>
            <circle cx="24" cy="24" r="11" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="3 2" />
            <circle cx="24" cy="8" r="2.8" fill="var(--accent)" />
          </g>
          <circle cx="24" cy="24" r="3" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{cities[idx]}</span>
          <span className="spec-sub">UTC {idx >= 4 ? `-${10 - idx}` : `+${idx}`}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 583. Carillon Gong */
export const Cell583CarillonGong: React.FC = () => {
  const [activeBell, setActiveBell] = useState(0);
  const freqs = [523, 659, 784];
  const onStep = useCallback(() => setActiveBell(b => (b + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 583, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={583} label="Carillon Gong" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 54 46" width="50" height="42" className="spec-svg" aria-hidden="true">
          <rect x="8" y="6" width="38" height="6" rx="2" fill="var(--ink)" />
          {[0, 1, 2].map(i => (
            <g key={i}>
              <rect x={12 + i * 12} y="12" width="7" height={18 + i * 5} rx="2" fill={activeBell === i ? 'var(--accent)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="1" style={{ transition: 'fill 0.25s ease' }} />
              {activeBell === i && <circle cx={15.5 + i * 12} cy={32 + i * 4} r="2.2" fill="var(--accent-2)" />}
            </g>
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{freqs[activeBell]} Hz</span>
          <span className="spec-sub">chime bar #{activeBell + 1}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 584. Balance VPH */
export const Cell584BalanceVPH: React.FC = () => {
  const rates = [18000, 21600, 28800, 36000];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(i => (i + 1) % rates.length), [rates.length]);
  const loop = useAutonomousLoop({ id: 584, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={584} label="Balance VPH" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <g transform={`rotate(${idx % 2 === 0 ? -18 : 18} 24 24)`} style={{ transition: 'transform 0.35s ease' }}>
            <circle cx="24" cy="24" r="16" fill="none" stroke="var(--accent-2)" strokeWidth="2.8" />
            <line x1="8" y1="24" x2="40" y2="24" stroke="var(--ink)" strokeWidth="1.7" />
            <circle cx="24" cy="8" r="2" fill="var(--accent)" />
            <circle cx="24" cy="40" r="2" fill="var(--accent)" />
          </g>
          <circle cx="24" cy="24" r="3" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{rates[idx].toLocaleString()}</span>
          <span className="spec-sub">{(rates[idx] / 7200).toFixed(1)} Hz vph</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 585. Verge Foliot */
export const Cell585VergeFoliot: React.FC = () => {
  const [tilt, setTilt] = useState(-14);
  const onStep = useCallback(() => setTilt(t => -t), []);
  const loop = useAutonomousLoop({ id: 585, interval: [1100, 1750], onStep });

  return (
    <SpecimenCell id={585} label="Verge Foliot" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 96 36" width="92" height="34" className="spec-svg" aria-hidden="true">
          <line x1="48" y1="6" x2="48" y2="33" stroke="var(--muted)" strokeWidth="2" />
          <ellipse cx="48" cy="29" rx="14" ry="4" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <g transform={`rotate(${tilt} 48 12)`} style={{ transition: 'transform 0.35s ease' }}>
            <line x1="12" y1="12" x2="84" y2="12" stroke="var(--ink)" strokeWidth="2.3" strokeLinecap="round" />
            <rect x="18" y="12" width="6" height="10" rx="1" fill="var(--accent)" />
            <rect x="72" y="12" width="6" height="10" rx="1" fill="var(--accent)" />
          </g>
        </svg>
        <span className="spec-sub">foliot bar {tilt > 0 ? '+14°' : '−14°'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 586. Clepsydra Drip */
export const Cell586ClepsydraDrip: React.FC = () => {
  const [pct, setPct] = useState(40);
  const onStep = useCallback(() => setPct(p => (p >= 90 ? 15 : p + 15)), []);
  const loop = useAutonomousLoop({ id: 586, interval: [1450, 2250], onStep });
  const fillH = Math.round((pct / 100) * 28);

  return (
    <SpecimenCell id={586} label="Clepsydra Drip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 46" width="38" height="42" className="spec-svg" aria-hidden="true">
          <circle cx="21" cy="5" r="2.2" fill="var(--green)" />
          <polygon points="8,10 34,10 28,42 14,42" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <rect x="14" y={41 - fillH} width="14" height={fillH} fill="var(--green)" opacity="0.78" style={{ transition: 'y 0.4s ease, height 0.4s ease' }} />
          {[20, 28, 36].map(y => <line key={y} x1="16" y1={y} x2="21" y2={y} stroke="var(--ink)" strokeWidth="1" opacity="0.5" />)}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{pct}%</span>
          <span className="spec-sub">water clock</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 587. Incense Stick */
export const Cell587IncenseStick: React.FC = () => {
  const [knots, setKnots] = useState(5);
  const onStep = useCallback(() => setKnots(k => (k <= 1 ? 6 : k - 1)), []);
  const loop = useAutonomousLoop({ id: 587, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={587} label="Incense Stick" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <line x1="12" y1="22" x2="96" y2="22" stroke="var(--track)" strokeWidth="3.5" strokeLinecap="round" />
          <line x1={96 - knots * 13} y1="22" x2="96" y2="22" stroke="var(--ink)" strokeWidth="3.5" strokeLinecap="round" style={{ transition: 'x1 0.35s ease' }} />
          <circle cx={96 - knots * 13} cy="22" r="3" fill="var(--accent)" />
          <path d={`M ${96 - knots * 13} 18 Q ${92 - knots * 13} 10 ${98 - knots * 13} 4`} fill="none" stroke="var(--muted)" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{knots} ke</span>
          <span className="spec-sub">ash mark left</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 588. Pendulum Bob mm */
export const Cell588PendulumBob: React.FC = () => {
  const [mm, setMm] = useState(250);
  const onStep = useCallback(() => setMm(prev => stepBoundedWalk(prev, 180, 340)), []);
  const loop = useAutonomousLoop({ id: 588, interval: [1650, 2550], onStep });
  const len = 18 + Math.round(((mm - 180) / 160) * 16);

  return (
    <SpecimenCell id={588} label="Pendulum Bob mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 48" width="42" height="44" className="spec-svg" aria-hidden="true">
          <line x1="12" y1="6" x2="34" y2="6" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <line x1="23" y1="6" x2="23" y2={6 + len} stroke="var(--ink)" strokeWidth="1.8" style={{ transition: 'y2 0.4s ease' }} />
          <ellipse cx="23" cy={6 + len} rx="7" ry="5" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.3" style={{ transition: 'cy 0.4s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{mm} mm</span>
          <span className="spec-sub">T={(2 * Math.PI * Math.sqrt(mm / 9810)).toFixed(2)}s</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 589. Geneva Stripe */
export const Cell589GenevaStripe: React.FC = () => {
  const [angle, setAngle] = useState(45);
  const onStep = useCallback(() => setAngle(a => (a + 30) % 180), []);
  const loop = useAutonomousLoop({ id: 589, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={589} label="Geneva Stripe" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 54 44" width="50" height="40" className="spec-svg" aria-hidden="true">
          <rect x="4" y="6" width="46" height="32" rx="6" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          {[-12, -2, 8, 18, 28, 38].map(x => (
            <line key={x} x1={x} y1="36" x2={x + Math.cos((angle * Math.PI) / 180) * 20} y2="8" stroke="var(--muted)" strokeWidth="2.2" opacity="0.55" />
          ))}
          <circle cx="12" cy="14" r="2.2" fill="var(--accent)" />
          <circle cx="42" cy="30" r="2.2" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{angle}°</span>
          <span className="spec-sub">Côtes rib</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 590. Sidereal Hand */
export const Cell590SiderealHand: React.FC = () => {
  const [drift, setDrift] = useState(236);
  const onStep = useCallback(() => setDrift(d => (d >= 240 ? 4 : d + 4)), []);
  const loop = useAutonomousLoop({ id: 590, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={590} label="Sidereal Hand" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="12" fill="none" stroke="var(--accent-2)" strokeWidth="1" strokeDasharray="2 3" />
          <g transform={`rotate(${drift * 1.5} 24 24)`} style={{ transition: 'transform 0.4s ease' }}>
            <line x1="24" y1="24" x2="24" y2="8" stroke="var(--accent)" strokeWidth="1.9" strokeLinecap="round" />
          </g>
          <circle cx="24" cy="14" r="1.4" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">−{drift}s</span>
          <span className="spec-sub">23h 56m 04s</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
