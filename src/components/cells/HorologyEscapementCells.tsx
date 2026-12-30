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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 46" width="42" height="42" aria-hidden="true">
          <g transform={`rotate(${deg} 23 23)`} style={{ transition: 'transform 0.5s ease' }}>
            <circle cx="23" cy="23" r="16" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
            <line x1="23" y1="7" x2="23" y2="39" stroke="var(--accent)" strokeWidth="1.8" />
            <line x1="7" y1="23" x2="39" y2="23" stroke="var(--ink)" strokeWidth="1.2" />
            <circle cx="23" cy="23" r="4" fill="var(--accent-2)" />
          </g>
        </svg>
        <span className="gauge-val">{deg}°</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 42" width="40" height="38" aria-hidden="true">
          <g transform={`rotate(${tick ? -14 : 14} 22 10)`} style={{ transition: 'transform 0.16s ease' }}>
            <path d="M 10 26 L 22 10 L 34 26" fill="none" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="10" cy="26" r="2.8" fill="var(--accent)" />
            <circle cx="34" cy="26" r="2.8" fill="var(--accent)" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{count}t</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          {Array.from({ length: turns }, (_, i) => (
            <circle key={i} cx="22" cy="22" r={3 + i * 2.2} fill="none" stroke={i === turns - 1 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.4" />
          ))}
        </svg>
        <span className="gauge-val">{(turns * 0.4).toFixed(1)}</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.35rem' }}>{strikes}×</span>
        <span className="roman-sub">cathedral gong</span>
      </div>
    </SpecimenCell>
  );
};

/* 565. Moonphase Disc */
export const Cell565MoonphaseDisc: React.FC = () => {
  const [day, setDay] = useState(14);
  const onStep = useCallback(() => setDay(p => (p >= 29 ? 1 : p + 3)), []);
  const loop = useAutonomousLoop({ id: 565, interval: [1550, 2400], onStep });
  const rot = Math.round((day / 29.5) * 180);

  return (
    <SpecimenCell id={565} label="Moonphase Disc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <path d="M 6 30 A 16 16 0 0 1 38 30 Z" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.3" />
          <g transform={`rotate(${rot} 22 30)`} style={{ transition: 'transform 0.45s ease' }}>
            <circle cx="22" cy="18" r="5" fill="var(--accent-2)" />
          </g>
        </svg>
        <span className="gauge-val">{day}d</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 40 42" width="36" height="38" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <rect key={i} x={17 - i * 2} y={6 + i * 5} width={6 + i * 4} height="3.8" rx="1" fill={i < step ? 'var(--accent)' : 'var(--track)'} />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>T{step}</span>
      </div>
    </SpecimenCell>
  );
};

/* 567. Beat Error ms */
export const Cell567BeatError: React.FC = () => {
  const [errMs, setErrMs] = useState(0.2);
  const onStep = useCallback(() => setErrMs(prev => Number((stepBoundedWalk(Math.round(prev * 10), 0, 12) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 567, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={567} label="Beat Error ms" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: errMs <= 0.3 ? 'var(--green)' : 'var(--accent)' }}>{errMs.toFixed(1)}ms</span>
        <span className="roman-sub">lift 52° symmetry</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 8 }}>
        <svg viewBox="0 0 48 36" width="44" height="32" aria-hidden="true">
          <path d="M 8 28 A 18 18 0 0 1 40 28" fill="none" stroke="var(--track)" strokeWidth="4" strokeLinecap="round" />
          <g transform={`rotate(${ang} 24 28)`} style={{ transition: 'transform 0.4s ease' }}>
            <line x1="24" y1="28" x2="24" y2="12" stroke="var(--accent)" strokeWidth="2" />
          </g>
        </svg>
        <span className="gauge-val">{hrs}h</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <g transform={`rotate(${sec * 6} 21 21)`}>
            <line x1="21" y1="24" x2="21" y2="7" stroke="var(--accent)" strokeWidth="1.8" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.15rem' }}>:{String(sec).padStart(2, '0')}</span>
      </div>
    </SpecimenCell>
  );
};

/* 570. Equation of Time */
export const Cell570EquationOfTime: React.FC = () => {
  const [min, setMin] = useState(-14);
  const onStep = useCallback(() => setMin(prev => stepBoundedWalk(prev, -16, 16)), []);
  const loop = useAutonomousLoop({ id: 570, interval: [1700, 2600], onStep });

  return (
    <SpecimenCell id={570} label="Equation of Time" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{min >= 0 ? `+${min}` : min}m</span>
        <span className="roman-sub">solar vs mean</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 5 }}>
          {[1, 2, 3, 4].map(n => (
            <span key={n} style={{ width: 16, height: 16, borderRadius: '50%', background: yrIdx === n ? (n === 4 ? 'var(--accent)' : 'var(--ink)') : 'var(--track)', color: yrIdx === n ? 'var(--btn-bg)' : 'var(--muted)', display: 'grid', placeItems: 'center', fontSize: '0.62rem', fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
              {n === 4 ? 'L' : n}
            </span>
          ))}
        </div>
        <span className="roman-sub">{yrIdx === 4 ? 'Feb 29 Leap' : `Year ${yrIdx}/4`}</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.3rem', color: val === 0 ? 'var(--accent)' : 'var(--ink)' }}>{String(val).padStart(2, '0')}s</span>
        <span className="roman-sub">{val === 0 ? 'heart-cam snap!' : 'chrono sweep'}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--track)" strokeWidth="1.5" />
          <line x1="21" y1="21" x2={21 + 13 * Math.sin((split * 6 * Math.PI) / 180)} y2={21 - 13 * Math.cos((split * 6 * Math.PI) / 180)} stroke="var(--accent-2)" strokeWidth="1.8" />
          <line x1="21" y1="21" x2={21 + 14 * Math.sin((run * 6 * Math.PI) / 180)} y2={21 - 14 * Math.cos((run * 6 * Math.PI) / 180)} stroke="var(--accent)" strokeWidth="1.8" />
        </svg>
        <span className="gauge-val">{split}/{run}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle
            cx="21"
            cy="21"
            r="15"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.5"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transform: `scale(${expand ? 1 : 0.73})`,
              transition: `transform ${0.45 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          />
          <circle
            cx="21"
            cy="21"
            r="9"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="1.5"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transform: `scale(${expand ? 1 : 0.67})`,
              transition: `transform ${0.45 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          />
        </svg>
        <span className="gauge-val">{amp}°</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 36 36" width="32" height="32" aria-hidden="true">
          <circle cx="18" cy="18" r="13" fill="var(--accent)" opacity="0.22" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="18" cy="18" r="4" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.12rem' }}>{jewels}J</span>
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

  return (
    <SpecimenCell id={576} label="Crown Stem Click" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 22, height: 18, borderRadius: 4, border: '1.5px solid var(--ink)' }} />
          <span style={{ width: 6 + pos * 7, height: 4, background: 'var(--ink)', transition: 'width 0.25s ease' }} />
          <span style={{ width: 7, height: 12, borderRadius: 2, background: 'var(--accent)' }} />
        </div>
        <span className="roman-sub">Pos {pos + 1}: {modes[pos]}</span>
      </div>
    </SpecimenCell>
  );
};

/* 577. Tachymeter UPH */
export const Cell577TachymeterUPH: React.FC = () => {
  const [sec, setSec] = useState(30);
  const onStep = useCallback(() => setSec(prev => stepBoundedWalk(prev, 12, 48)), [sec]);
  const loop = useAutonomousLoop({ id: 577, interval: [1550, 2400], onStep });
  const uph = Math.round(3600 / sec);

  return (
    <SpecimenCell id={577} label="Tachymeter UPH" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{uph}</span>
        <span className="roman-sub">UPH @ {sec}s</span>
      </div>
    </SpecimenCell>
  );
};

/* 578. Telemeter km */
export const Cell578TelemeterKm: React.FC = () => {
  const [lagSec, setLagSec] = useState(9);
  const onStep = useCallback(() => setLagSec(prev => stepBoundedWalk(prev, 3, 21)), []);
  const loop = useAutonomousLoop({ id: 578, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={578} label="Telemeter km" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{(lagSec * 0.34).toFixed(1)}km</span>
        <span className="roman-sub">flash +{lagSec}s</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.25rem', color: 'var(--accent)' }}>{bpm}</span>
        <span className="roman-sub">BPM / 30 beats</span>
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
      <div style={{ width: 42, height: 34, borderRadius: 6, background: 'var(--dark-card)', color: 'var(--dark-card-ink)', border: '2px solid var(--accent)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '1.15rem' }}>
        {String(hr).padStart(2, '0')}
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 36" width="42" height="32" aria-hidden="true">
          <path d="M 8 28 A 18 18 0 0 1 38 28" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <g transform={`rotate(${ang} 23 30)`} style={{ transition: 'transform 0.28s cubic-bezier(0.2, 0.9, 0.3, 1)' }}>
            <line x1="23" y1="30" x2="23" y2="11" stroke="var(--accent)" strokeWidth="2" />
          </g>
        </svg>
        <span className="gauge-val">{val}</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>{cities[idx]}</span>
        <span className="roman-sub">UTC {idx >= 4 ? `-${10 - idx}` : `+${idx}`}</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end' }}>
          {[14, 18, 22].map((h, i) => (
            <span key={i} style={{ width: 9, height: h, borderRadius: '4px 4px 1px 1px', background: activeBell === i ? 'var(--accent)' : 'var(--track)', transition: 'background-color 0.25s ease' }} />
          ))}
        </div>
        <span className="roman-sub">{freqs[activeBell]} Hz strike</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.14rem' }}>{rates[idx].toLocaleString()}</span>
        <span className="roman-sub">{(rates[idx] / 7200).toFixed(1)} Hz vph</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 70 34" width="66" height="32" aria-hidden="true">
          <line x1="35" y1="6" x2="35" y2="30" stroke="var(--muted)" strokeWidth="1.8" />
          <g transform={`rotate(${tilt} 35 12)`} style={{ transition: 'transform 0.35s ease' }}>
            <line x1="10" y1="12" x2="60" y2="12" stroke="var(--ink)" strokeWidth="2.2" />
            <rect x="14" y="12" width="5" height="9" fill="var(--accent)" />
            <rect x="51" y="12" width="5" height="9" fill="var(--accent)" />
          </g>
        </svg>
        <span className="roman-sub">foliot {tilt > 0 ? '+14°' : '-14°'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 586. Clepsydra Drip */
export const Cell586ClepsydraDrip: React.FC = () => {
  const [pct, setPct] = useState(40);
  const onStep = useCallback(() => setPct(p => (p >= 90 ? 15 : p + 15)), []);
  const loop = useAutonomousLoop({ id: 586, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={586} label="Clepsydra Drip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 36 42" width="32" height="38" aria-hidden="true">
          <polygon points="6,8 30,8 24,38 12,38" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x="12" y={38 - (pct / 100) * 26} width="12" height={(pct / 100) * 26} fill="var(--accent)" opacity="0.7" />
        </svg>
        <span className="gauge-val">{pct}%</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} />
          <span style={{ width: knots * 10, height: 4, borderRadius: 2, background: 'var(--ink)', transition: 'width 0.35s ease' }} />
        </div>
        <span className="roman-sub">{knots} ke left</span>
      </div>
    </SpecimenCell>
  );
};

/* 588. Pendulum Bob mm */
export const Cell588PendulumBob: React.FC = () => {
  const [mm, setMm] = useState(250);
  const onStep = useCallback(() => setMm(prev => stepBoundedWalk(prev, 180, 340)), []);
  const loop = useAutonomousLoop({ id: 588, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={588} label="Pendulum Bob mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.16rem' }}>{mm}mm</span>
        <span className="roman-sub">T={(2 * Math.PI * Math.sqrt(mm / 9810)).toFixed(2)}s</span>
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
      <div className="fib-wrap">
        <div style={{ width: 64, height: 22, borderRadius: 4, border: '1px solid var(--cell-border)', background: `repeating-linear-gradient(${angle}deg, var(--track), var(--track) 4px, var(--cell-bg) 4px, var(--cell-bg) 8px)` }} />
        <span className="roman-sub">sheen {angle}°</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.16rem' }}>-{drift}s</span>
        <span className="roman-sub">23h 56m 04s</span>
      </div>
    </SpecimenCell>
  );
};
