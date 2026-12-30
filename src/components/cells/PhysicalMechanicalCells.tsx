import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop,
  useRafAnimation } from '../../hooks/useAutonomousLoop';
import { easeOutCubic,
  pickOther,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 73. PENDULUM BEAT ==================== */
export const Cell73PendulumBeat: React.FC = () => {
  const [beat, setBeat] = useState(1);
  const [swing, setSwing] = useState(-24);

  const onStep = useCallback(() => {
    setBeat(b => (b >= 16 ? 1 : b + 1));
    setSwing(s => (s < 0 ? 24 : -24));
  }, []);

  const loop = useAutonomousLoop({ id: 73, interval: [1100, 1450], onStep });

  return (
    <SpecimenCell
      id={73}
      label="Pendulum"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        <svg viewBox="0 0 56 64" style={{ width: 52, height: 58, overflow: 'visible' }} aria-hidden="true">
          <circle cx="28" cy="6" r="2.5" fill="var(--ink)" />
          <g
            transform={`rotate(${swing} 28 6)`}
            style={{ transition: 'transform calc(0.55s * var(--speed)) cubic-bezier(0.45, 0.05, 0.55, 0.95)' }}
          >
            <line x1="28" y1="6" x2="28" y2="48" stroke="var(--muted)" strokeWidth="2" />
            <circle cx="28" cy="51" r="7" fill="var(--accent)" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.35rem' }}>
          {beat}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 74. BALANCE SCALE ==================== */
export const Cell74BalanceScale: React.FC = () => {
  const [leftW, setLeftW] = useState(14);
  const [rightW, setRightW] = useState(9);

  const onStep = useCallback(() => {
    setLeftW(prev => stepBoundedWalk(prev, 4, 24));
    setRightW(prev => stepBoundedWalk(prev, 4, 24));
  }, []);

  const loop = useAutonomousLoop({ id: 74, interval: [2100, 3200], onStep });
  const tilt = Math.max(-18, Math.min(18, (rightW - leftW) * 1.4));

  return (
    <SpecimenCell
      id={74}
      label="Balance Scale"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg viewBox="0 0 110 66" style={{ width: 102, height: 60 }} aria-hidden="true">
        <path d="M 39 16 A 20 20 0 0 1 71 16" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="55" y1="8" x2="55" y2="15" stroke="var(--accent)" strokeWidth="1.4" />
        <polygon points="55,22 49,58 61,58" fill="var(--muted)" opacity="0.6" />
        <rect x="44" y="57" width="22" height="3" rx="1.5" fill="var(--ink)" opacity="0.45" />
        <g
          transform={`rotate(${tilt.toFixed(1)} 55 24)`}
          style={{ transition: 'transform calc(0.5s * var(--speed)) cubic-bezier(0.22, 1.25, 0.36, 1)' }}
        >
          <line x1="18" y1="24" x2="92" y2="24" stroke="var(--ink)" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="55" cy="24" r="2.6" fill="var(--accent)" />
          <rect x="10" y="28" width="22" height="16" rx="4" fill="var(--dark-card)" />
          <text x="21" y="39.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--dark-card-ink)">
            {leftW}
          </text>
          <rect x="78" y="28" width="22" height="16" rx="4" fill="var(--accent)" />
          <text x="89" y="39.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="var(--accent-ink)">
            {rightW}
          </text>
        </g>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 75. GEAR RATIO ==================== */
export const Cell75GearRatio: React.FC = () => {
  const [rpm, setRpm] = useState(120);
  const [rot, setRot] = useState(0);

  const onStep = useCallback(() => {
    setRpm(prev => stepBoundedWalk(prev, 60, 240));
    setRot(r => r + 90);
  }, []);

  const loop = useAutonomousLoop({ id: 75, interval: [1500, 2500], onStep });

  return (
    <SpecimenCell
      id={75}
      label="Gear Ratio"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg viewBox="0 0 64 50" style={{ width: 58, height: 46 }} aria-hidden="true">
          <g
            transform={`rotate(${rot} 22 25)`}
            style={{ transition: 'transform calc(0.6s * var(--speed)) cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            <circle cx="22" cy="25" r="12" fill="none" stroke="var(--ink)" strokeWidth="4" strokeDasharray="5 3" />
            <circle cx="22" cy="25" r="4" fill="var(--ink)" />
          </g>
          <g
            transform={`rotate(${-rot * 1.6} 44 25)`}
            style={{ transition: 'transform calc(0.6s * var(--speed)) cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            <circle cx="44" cy="25" r="8" fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeDasharray="4 2.5" />
            <circle cx="44" cy="25" r="2.8" fill="var(--accent)" />
          </g>
        </svg>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.84rem', fontWeight: 700, color: 'var(--ink)' }}>
          {rpm}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 76. SPRING COIL ==================== */
export const Cell76SpringCoil: React.FC = () => {
  const [val, setVal] = useState(45);
  const [comp, setComp] = useState(0);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setComp(1);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => stepBoundedWalk(prev, 10, 99));
      setComp(-0.5);
      timerRef.current = window.setTimeout(() => setComp(0), 210 * speedRef.current);
    }, 180 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 76, interval: [2100, 3200], onStep });
  speedRef.current = loop.speedMul;

  const scaleY = comp === 1 ? 0.58 : comp < 0 ? 1.18 : 1;

  return (
    <SpecimenCell
      id={76}
      label="Spring Coil"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <div
          className="num-main"
          style={{
            fontSize: '1.45rem',
            transform: `translateY(${comp === 1 ? 8 : comp < 0 ? -5 : 0}px)`,
            transition: 'transform calc(0.24s * var(--speed)) cubic-bezier(0.34, 1.56, 0.64, 1)'
          }}
        >
          {val}
        </div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <svg viewBox="0 0 10 28" style={{ width: 10, height: 24 }} aria-hidden="true">
            <line x1="7" y1="3" x2="7" y2="25" stroke="var(--line)" strokeWidth="1" />
            {[4, 10, 16, 22].map(y => (
              <line key={y} x1="2" y1={y} x2="7" y2={y} stroke="var(--muted)" strokeWidth="1" strokeOpacity="0.6" />
            ))}
          </svg>
          <svg
            viewBox="0 0 46 28"
            style={{
              width: 44,
              height: 24,
              transformOrigin: 'bottom center',
              transform: `scaleY(${scaleY})`,
              transition: 'transform calc(0.24s * var(--speed)) cubic-bezier(0.34, 1.56, 0.64, 1)'
            }}
            aria-hidden="true"
          >
            <polyline
              points="6,2 40,7 6,12 40,17 6,22 40,26"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 77. DOMINO SUM ==================== */
const PIP_MAP: Record<number, number[]> = {
  1: [0,0,0, 0,1,0, 0,0,0],
  2: [1,0,0, 0,0,0, 0,0,1],
  3: [1,0,0, 0,1,0, 0,0,1],
  4: [1,0,1, 0,0,0, 1,0,1],
  5: [1,0,1, 0,1,0, 1,0,1],
  6: [1,0,1, 1,0,1, 1,0,1]
};

export const Cell77DominoSum: React.FC = () => {
  const [a, setA] = useState(4);
  const [b, setB] = useState(5);

  const onStep = useCallback(() => {
    setA(prev => pickOther(prev, 1, 6));
    setB(prev => pickOther(prev, 1, 6));
  }, []);

  const loop = useAutonomousLoop({ id: 77, interval: [2100, 3200], onStep });

  return (
    <SpecimenCell
      id={77}
      label="Domino Sum"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div className="domino-tile">
          <div className="domino-half">
            {PIP_MAP[a].map((on, i) => (
              <span key={i} className={`domino-pip${on ? ' on' : ''}`} />
            ))}
          </div>
          <div className="domino-divider" />
          <div className="domino-half">
            {PIP_MAP[b].map((on, i) => (
              <span key={i} className={`domino-pip${on ? ' on' : ''}`} />
            ))}
          </div>
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', fontWeight: 700, color: 'var(--muted)' }}>
          {a} + {b} = <strong style={{ color: 'var(--ink)' }}>{a + b}</strong>
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 78. PLAYING CARD ==================== */
const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
const SUITS = [
  { sym: '♠', red: false },
  { sym: '♥', red: true },
  { sym: '♦', red: true },
  { sym: '♣', red: false }
];

export const Cell78PlayingCard: React.FC = () => {
  const [rankIdx, setRankIdx] = useState(6);
  const [suitIdx, setSuitIdx] = useState(1);
  const [tilt, setTilt] = useState(0);

  const onStep = useCallback(() => {
    setRankIdx(prev => (prev + 1) % RANKS.length);
    setSuitIdx(prev => (prev + 1) % SUITS.length);
    setTilt(t => (t === 6 ? -6 : 6));
  }, []);

  const loop = useAutonomousLoop({ id: 78, interval: [2100, 3200], onStep });
  const suit = SUITS[suitIdx];

  return (
    <SpecimenCell
      id={78}
      label="Playing Card"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div
        className={`play-card${suit.red ? ' red' : ''}`}
        style={{ transform: `rotate(${tilt}deg)` }}
      >
        <span style={{ fontSize: '0.72rem', fontWeight: 800, lineHeight: 1 }}>{RANKS[rankIdx]}</span>
        <span style={{ fontSize: '1.35rem', lineHeight: 1, textAlign: 'center' }}>{suit.sym}</span>
        <span style={{ fontSize: '0.72rem', fontWeight: 800, lineHeight: 1, alignSelf: 'flex-end', transform: 'rotate(180deg)' }}>
          {RANKS[rankIdx]}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 79. CHIP STACK ==================== */
export const Cell79ChipStack: React.FC = () => {
  const [chips, setChips] = useState(5);

  const onStep = useCallback(() => {
    setChips(prev => (prev >= 8 ? 1 : prev + 1));
  }, []);

  const loop = useAutonomousLoop({ id: 79, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell
      id={79}
      label="Chip Stack"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        <svg viewBox="0 0 44 64" style={{ width: 42, height: 60 }} aria-hidden="true">
          {Array.from({ length: chips }, (_, i) => {
            const y = 52 - i * 6;
            return (
              <g key={i}>
                <rect
                  x="6"
                  y={y}
                  width="32"
                  height="6"
                  rx="2.5"
                  fill={i % 2 === 0 ? 'var(--accent)' : 'var(--dark-card)'}
                  stroke="var(--cell-bg)"
                  strokeWidth="0.9"
                />
              </g>
            );
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.35rem' }}>
          ${chips * 25}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 80. LIQUID BEAKER ==================== */
export const Cell80LiquidBeaker: React.FC = () => {
  const [ml, setMl] = useState(65);
  const valRef = useRef(65);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 15, 95);
    valRef.current = to;
    animate(680, speedRef.current, t => {
      setMl(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 80, interval: [2100, 3300], onStep });
  speedRef.current = loop.speedMul;

  const h = (ml / 100) * 44;

  return (
    <SpecimenCell
      id={80}
      label="Beaker mL"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
        <svg className="no-svg-trans" viewBox="0 0 44 60" style={{ width: 40, height: 56 }} aria-hidden="true">
          <rect
            x="6"
            y={52 - h}
            width="32"
            height={h}
            rx="2"
            fill="var(--accent)"
            opacity="0.82"
          />
          <path
            d="M 6 8 L 6 52 Q 6 54 8 54 L 36 54 Q 38 54 38 52 L 38 8"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <line x1="28" y1="22" x2="36" y2="22" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="28" y1="36" x2="36" y2="36" stroke="var(--muted)" strokeWidth="1.2" />
        </svg>
        <span style={{ fontSize: '0.92rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums', color: 'var(--ink)' }}>
          {Math.round(ml)}mL
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 81. HOURGLASS ==================== */
export const Cell81Hourglass: React.FC = () => {
  const [sec, setSec] = useState(10);
  const [flipDeg, setFlipDeg] = useState(0);

  const onStep = useCallback(() => {
    setSec(prev => {
      if (prev <= 1) {
        setFlipDeg(d => d + 180);
        return 10;
      }
      return prev - 1;
    });
  }, []);

  const loop = useAutonomousLoop({ id: 81, interval: [950, 1200], onStep });
  const topFrac = sec / 10;

  return (
    <SpecimenCell
      id={81}
      label="Hourglass"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        <svg
          viewBox="0 0 40 54"
          style={{
            width: 38,
            height: 50,
            transformOrigin: 'center',
            transform: `rotate(${flipDeg}deg)`,
            transition: 'transform calc(0.45s * var(--speed)) cubic-bezier(0.22, 1, 0.36, 1)'
          }}
          aria-hidden="true"
        >
          <path d="M 8 6 L 32 6 L 20 27 L 32 48 L 8 48 L 20 27 Z" fill="none" stroke="var(--ink)" strokeWidth="2.2" strokeLinejoin="round" />
          <polygon
            points={`12,${27 - topFrac * 17} 28,${27 - topFrac * 17} 20,27`}
            fill="var(--accent-2)"
          />
          <polygon
            points={`11,47 29,47 20,${47 - (1 - topFrac) * 16}`}
            fill="var(--accent)"
          />
        </svg>
        <span className="num-main" style={{ fontSize: '1.35rem' }}>
          {sec}s
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 82. LOCK TUMBLER ==================== */
export const Cell82LockTumbler: React.FC = () => {
  const [digits, setDigits] = useState([3, 7, 2]);

  const onStep = useCallback(() => {
    setDigits(prev => prev.map(d => (d + 1 + Math.floor(Math.random() * 3)) % 10));
  }, []);

  const loop = useAutonomousLoop({ id: 82, interval: [1800, 2900], onStep });

  return (
    <SpecimenCell
      id={82}
      label="Lock Tumbler"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', gap: 5, background: 'var(--dark-card)', padding: '6px 8px', borderRadius: 8 }}>
        {digits.map((d, i) => (
          <div
            key={i}
            style={{
              width: 24,
              height: 36,
              borderRadius: 4,
              background: 'var(--dark-card-2)',
              color: i === 2 ? 'var(--accent)' : 'var(--dark-card-ink)',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              fontSize: '1.15rem',
              borderTop: '2px solid var(--line)',
              borderBottom: '2px solid var(--cell-border)'
            }}
          >
            {d}
          </div>
        ))}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 83. DEPARTURE BOARD ==================== */
const GATES = ['A14', 'B08', 'C22', 'D05', 'E19', 'G07'];

export const Cell83DepartureBoard: React.FC = () => {
  const [idx, setIdx] = useState(0);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % GATES.length);
  }, []);

  const loop = useAutonomousLoop({ id: 83, interval: [2200, 3400], onStep });
  const chars = GATES[idx].split('');

  return (
    <SpecimenCell
      id={83}
      label="Gate Board"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', gap: 4 }}>
        {chars.map((ch, i) => (
          <span
            key={i}
            style={{
              width: 25,
              height: 36,
              borderRadius: 4,
              background: 'var(--dark-card)',
              color: i === 0 ? 'var(--accent-2)' : 'var(--dark-card-ink)',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              fontSize: '1.08rem',
              position: 'relative'
            }}
          >
            {ch}
          </span>
        ))}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 84. VOLUME KNOB ==================== */
export const Cell84VolumeKnob: React.FC = () => {
  const [vol, setVol] = useState(64);
  const valRef = useRef(64);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 8, 98);
    valRef.current = to;
    animate(580, speedRef.current, t => {
      setVol(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 84, interval: [1900, 3100], onStep });
  speedRef.current = loop.speedMul;

  const angle = -135 + (vol / 100) * 270;

  return (
    <SpecimenCell
      id={84}
      label="Volume Knob"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <svg className="no-svg-trans" viewBox="0 0 64 64" style={{ width: 56, height: 56 }} aria-hidden="true">
          {Array.from({ length: 11 }, (_, i) => {
            const rad = ((-225 + (i / 10) * 270) * Math.PI) / 180;
            const lit = (i / 10) * 100 <= vol;
            return (
              <circle
                key={i}
                cx={(32 + 27 * Math.cos(rad)).toFixed(1)}
                cy={(32 + 27 * Math.sin(rad)).toFixed(1)}
                r="1.8"
                fill={lit ? 'var(--accent)' : 'var(--dot-off)'}
              />
            );
          })}
          <circle cx="32" cy="32" r="21" fill="var(--dark-card)" stroke="var(--cell-border)" strokeWidth="1.8" />
          <circle cx="32" cy="32" r="15" fill="none" stroke="var(--line)" strokeOpacity="0.35" strokeWidth="1" />
          <g transform={`rotate(${angle.toFixed(1)} 32 32)`}>
            <line x1="32" y1="32" x2="32" y2="14" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.2rem' }}>
          {Math.round(vol)}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 85. SLIDER FADER ==================== */
export const Cell85SliderFader: React.FC = () => {
  const [val, setVal] = useState(72);

  const onStep = useCallback(() => {
    setVal(prev => stepBoundedWalk(prev, 10, 95));
  }, []);

  const loop = useAutonomousLoop({ id: 85, interval: [1800, 2900], onStep });
  const topPct = 100 - val;

  return (
    <SpecimenCell
      id={85}
      label="Slider Fader"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: 42 }} aria-hidden="true">
            {[0, 1, 2, 3, 4].map(t => (
              <span key={t} style={{ width: t % 2 === 0 ? 7 : 4, height: 1.2, background: 'var(--muted)', opacity: 0.55 }} />
            ))}
          </div>
          <div className="fader-track">
            <div className="fader-cap" style={{ top: `${topPct}%` }} />
          </div>
        </div>
        <span className="num-main" style={{ fontSize: '1.3rem' }}>
          {val}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 86. TYPE STRIKE ==================== */
export const Cell86TypeStrike: React.FC = () => {
  const [val, setVal] = useState(86);
  const [striking, setStriking] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setStriking(true);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => stepBoundedWalk(prev, 10, 99));
      setStriking(false);
    }, 160 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 86, interval: [2000, 3200], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={86}
      label="Type Strike"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ position: 'relative', display: 'grid', placeItems: 'center', width: 84, height: 54 }}>
        <div
          className="num-main"
          style={{
            fontFamily: 'var(--font-mono)',
            transform: striking ? 'scale(0.92)' : 'scale(1)',
            transition: 'transform 0.14s ease'
          }}
        >
          {val}
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 8,
            width: 56,
            height: 1.5,
            background: 'var(--line)',
            opacity: 0.7
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            width: 8,
            height: striking ? 24 : 10,
            borderRadius: 3,
            background: 'var(--accent)',
            transition: 'height 0.12s ease'
          }}
        />
      </div>
    </SpecimenCell>
  );
};
