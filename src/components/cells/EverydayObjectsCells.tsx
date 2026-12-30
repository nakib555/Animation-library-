import React, { useCallback, useEffect, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 139. PARKING BAYS ==================== */
export const Cell139ParkingBays: React.FC = () => {
  const [open, setOpen] = useState(14);

  const onStep = useCallback(() => {
    setOpen(prev => Math.max(0, Math.min(24, prev + randInt(-3, 3))));
  }, []);

  const loop = useAutonomousLoop({ id: 139, interval: [1900, 3000], onStep });

  return (
    <SpecimenCell
      id={139}
      label="Parking Open"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="park-sign">
        <span className="park-num">{String(open).padStart(2, '0')}</span>
        <span className="park-tag" style={{ color: open === 0 ? 'var(--accent)' : 'var(--green)' }}>
          {open === 0 ? 'FULL' : 'OPEN'}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 140. CASH REGISTER FLAGS ==================== */
const PRICES = ['$1.50', '$2.75', '$4.20', '$6.90', '$9.45'];

export const Cell140CashRegister: React.FC = () => {
  const [idx, setIdx] = useState(2);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % PRICES.length);
  }, []);

  const loop = useAutonomousLoop({ id: 140, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell
      id={140}
      label="Cash Register"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="register-box">
        <div key={idx} className="register-flag">
          {PRICES[idx]}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 141. TAPE MEASURE ==================== */
export const Cell141TapeMeasure: React.FC = () => {
  const [cm, setCm] = useState(28);

  const onStep = useCallback(() => {
    setCm(prev => stepBoundedWalk(prev, 12, 85));
  }, []);

  const loop = useAutonomousLoop({ id: 141, interval: [1950, 3050], onStep });
  const widthPct = Math.round((cm / 90) * 100);

  return (
    <SpecimenCell
      id={141}
      label="Tape Measure"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="tape-wrap">
        <div className="tape-blade" style={{ width: `${widthPct}%`, transition: `width ${0.42 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)` }}>
          <span>{cm} cm</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 142. FUEL PUMP ROLLER ==================== */
export const Cell142GasPump: React.FC = () => {
  const [liters, setLiters] = useState(12.4);

  const onStep = useCallback(() => {
    setLiters(prev => (prev >= 45 ? 2.5 : Number((prev + 2.8).toFixed(1))));
  }, []);

  const loop = useAutonomousLoop({ id: 142, interval: [1200, 1850], onStep });
  const dollars = (liters * 1.45).toFixed(2);

  return (
    <SpecimenCell
      id={142}
      label="Fuel Dispenser"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="pump-display">
        <span className="pump-val">{liters.toFixed(1)} L</span>
        <span className="pump-unit">${dollars} SALE</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 143. OVEN VFD TIMER ==================== */
export const Cell143MicrowaveTimer: React.FC = () => {
  const [secs, setSecs] = useState(75);
  const [fanAngle, setFanAngle] = useState(0);

  const onStep = useCallback(() => {
    setSecs(prev => (prev <= 5 ? 90 : prev - 5));
    setFanAngle(prev => prev + 90);
  }, []);

  const loop = useAutonomousLoop({ id: 143, interval: [1200, 1750], onStep });
  const m = String(Math.floor(secs / 60)).padStart(2, '0');
  const s = String(secs % 60).padStart(2, '0');

  return (
    <SpecimenCell
      id={143}
      label="Oven VFD"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="vfd-bezel">
        <span className="vfd-fan" style={{ transform: `rotate(${fanAngle}deg)` }} aria-hidden="true">✦</span>
        <span className="vfd-digits">
          {m}:{s}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 144. SAFE VAULT DIAL ==================== */
export const Cell144SafeDial: React.FC = () => {
  const [code, setCode] = useState(24);
  const [rot, setRot] = useState(0);

  const onStep = useCallback(() => {
    setCode(prev => {
      const next = stepBoundedWalk(prev, 5, 95, 14);
      setRot(r => r + (next > prev ? 210 : -240));
      return next;
    });
  }, []);

  const loop = useAutonomousLoop({ id: 144, interval: [2100, 3200], onStep });

  return (
    <SpecimenCell
      id={144}
      label="Vault Dial"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="vault-ring">
        <div
          className="vault-ticks"
          style={{
            transform: `rotate(${rot}deg)`,
            transition: `transform ${0.62 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
          }}
        />
        <span className="vault-code">{String(code).padStart(2, '0')}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 145. CHESS CLOCK ==================== */
export const Cell145ChessClock: React.FC = () => {
  const [side, setSide] = useState<'L' | 'R'>('L');
  const [leftSec, setLeftSec] = useState(180);
  const [rightSec, setRightSec] = useState(176);

  const onStep = useCallback((manual: boolean) => {
    if (manual) {
      setSide(prev => (prev === 'L' ? 'R' : 'L'));
      return;
    }
    if (Math.random() < 0.25) {
      setSide(prev => (prev === 'L' ? 'R' : 'L'));
    }
  }, []);

  const loop = useAutonomousLoop({ id: 145, interval: [1800, 2900], onStep });

  useEffect(() => {
    if (loop.isEffectivelyPaused) return;
    const iv = window.setInterval(() => {
      if (side === 'L') {
        setLeftSec(s => (s <= 10 ? 180 : s - 1));
      } else {
        setRightSec(s => (s <= 10 ? 180 : s - 1));
      }
    }, Math.round(1000 * loop.speedMul));
    return () => window.clearInterval(iv);
  }, [loop.isEffectivelyPaused, loop.speedMul, side]);

  const fmt = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

  return (
    <SpecimenCell
      id={145}
      label="Chess Clock"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="chess-clock-wrap">
        <span className={`cc-pane${side === 'L' ? ' active' : ''}`}>{fmt(leftSec)}</span>
        <span className={`cc-pane${side === 'R' ? ' active' : ''}`}>{fmt(rightSec)}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 146. METRONOME ==================== */
export const Cell146Metronome: React.FC = () => {
  const [bpm, setBpm] = useState(96);
  const [swing, setSwing] = useState(-24);

  const onStep = useCallback((manual: boolean) => {
    setSwing(prev => -prev);
    if (manual || Math.random() < 0.3) {
      setBpm(prev => stepBoundedWalk(prev, 60, 144));
    }
  }, []);

  const loop = useAutonomousLoop({ id: 146, interval: [1100, 1500], onStep });

  return (
    <SpecimenCell
      id={146}
      label="Metronome"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 64 52" width="60" height="44" aria-hidden="true">
          <polygon points="18,48 46,48 36,8 28,8" fill="var(--track)" fillOpacity="0.35" stroke="var(--cell-border)" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="25" y1="20" x2="39" y2="20" stroke="var(--line)" strokeWidth="1" />
          <line x1="23" y1="30" x2="41" y2="30" stroke="var(--line)" strokeWidth="1" />
          <g style={{ transform: `rotate(${swing}deg)`, transformOrigin: '32px 44px', transition: `transform ${0.32 * loop.speedMul}s ease-in-out` }}>
            <line x1="32" y1="44" x2="32" y2="10" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="28" y="18" width="8" height="6" rx="1.5" fill="var(--ink)" />
          </g>
          <circle cx="32" cy="44" r="2.5" fill="var(--ink)" />
        </svg>
        <span className="spec-readout">{bpm} BPM</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 147. SPRING PAN SCALE ==================== */
export const Cell147KitchenScale: React.FC = () => {
  const [grams, setGrams] = useState(240);

  const onStep = useCallback(() => {
    setGrams(prev => stepBoundedWalk(Math.round(prev / 10), 5, 95) * 10);
  }, []);

  const loop = useAutonomousLoop({ id: 147, interval: [1950, 3000], onStep });
  const drop = Math.round((grams / 950) * 12);

  return (
    <SpecimenCell
      id={147}
      label="Spring Pan"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 68 44" width="64" height="40" aria-hidden="true">
          <line x1="6" y1="10" x2="6" y2="38" stroke="var(--line)" strokeWidth="1" />
          {[12, 20, 28, 36].map(y => (
            <line key={y} x1="6" y1={y} x2="10" y2={y} stroke="var(--muted)" strokeWidth="1" strokeOpacity="0.6" />
          ))}
          <line x1="16" y1={10 + drop} x2="54" y2={10 + drop} stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
          <polyline
            points={`35,${10 + drop} 29,${16 + drop * 0.7} 41,${23 + drop * 0.4} 29,${30 + drop * 0.2} 35,38`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="20" y1="40" x2="50" y2="40" stroke="var(--muted)" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <span className="spec-readout">{grams} g</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 148. POSTAGE STAMP ==================== */
const STAMPS = ['45¢', '68¢', '73¢', '92¢', '$1.15'];

export const Cell148PostageStamp: React.FC = () => {
  const [idx, setIdx] = useState(1);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % STAMPS.length);
  }, []);

  const loop = useAutonomousLoop({ id: 148, interval: [2100, 3200], onStep });

  return (
    <SpecimenCell
      id={148}
      label="Postage Rate"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="stamp-frame">
        <span className="stamp-airmail">POST</span>
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{STAMPS[idx]}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 149. BAGGAGE COUNT ==================== */
export const Cell149BaggageTag: React.FC = () => {
  const [pcs, setPcs] = useState(2);

  const onStep = useCallback(() => {
    setPcs(prev => (prev % 6) + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 149, interval: [1900, 2950], onStep });

  return (
    <SpecimenCell
      id={149}
      label="Baggage Tag"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="bag-tag">
        <span className="bag-hole" aria-hidden="true" />
        <span className="bag-code">PC 0{pcs}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 150. VENDING HELICAL COIL ==================== */
const VENDING_SLOTS = [
  { code: 'A2', price: '$1.50' },
  { code: 'B4', price: '$1.75' },
  { code: 'C1', price: '$2.25' },
  { code: 'D6', price: '$1.25' }
];

export const Cell150VendingCode: React.FC = () => {
  const [idx, setIdx] = useState(1);
  const [twist, setTwist] = useState(0);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % VENDING_SLOTS.length);
    setTwist(prev => prev + 360);
  }, []);

  const loop = useAutonomousLoop({ id: 150, interval: [1850, 2950], onStep });
  const slot = VENDING_SLOTS[idx];

  return (
    <SpecimenCell
      id={150}
      label="Vending Coil"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="vending-screen">
        <span
          className="vend-coil"
          style={{
            transform: `rotate(${twist}deg)`,
            transition: `transform ${0.45 * loop.speedMul}s ease`
          }}
          aria-hidden="true"
        >
          ◎
        </span>
        <strong style={{ color: 'var(--accent-2)' }}>{slot.code}</strong>
        <span>{slot.price}</span>
      </div>
    </SpecimenCell>
  );
};
