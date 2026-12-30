import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop,
  useRafAnimation } from '../../hooks/useAutonomousLoop';
import {
  BRAILLE_DIGITS,
  MORSE_DIGITS,
  SEGMENT_MAP,
  easeOutCubic,
  pickOther,
  randInt,
  toBinaryBits,
  toRomanNumeral,
  stepMonotonicLoop,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 49. NIXIE TUBE ==================== */
export const Cell49NixieTube: React.FC = () => {
  const [val, setVal] = useState(49);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
  }, []);

  const loop = useAutonomousLoop({ id: 49, interval: [1800, 2900], onStep });

  return (
    <SpecimenCell
      id={49}
      label="Nixie Tube"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="nixie-tube">
        <span className="nixie-digit">{String(val).padStart(2, '0')}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 50. 16-SEGMENT ==================== */
const SEG16_STARBURST = [
  'M 10 6 L 34 6 L 30 10 L 14 10 Z',
  'M 36 8 L 36 32 L 32 28 L 32 12 Z',
  'M 36 36 L 36 60 L 32 56 L 32 40 Z',
  'M 10 62 L 34 62 L 30 58 L 14 58 Z',
  'M 8 36 L 8 60 L 12 56 L 12 40 Z',
  'M 8 8 L 8 32 L 12 28 L 12 12 Z',
  'M 11 34 L 15 31.5 L 29 31.5 L 33 34 L 29 36.5 L 15 36.5 Z'
];

export const Cell50SixteenSegment: React.FC = () => {
  const [val, setVal] = useState(50);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
  }, []);

  const loop = useAutonomousLoop({ id: 50, interval: [2000, 3100], onStep });
  const str = String(val).padStart(2, '0');

  return (
    <SpecimenCell
      id={50}
      label="LED Array"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg className="seg-svg" viewBox="0 0 112 68" aria-hidden="true">
        {[8, 60].map((xOff, dIdx) => {
          const bits = SEGMENT_MAP[Number(str[dIdx])];
          return (
            <g key={dIdx} transform={`translate(${xOff}, 0)`}>
              {/* Decorative starburst diagonals subtle in track */}
              <line x1="13" y1="12" x2="31" y2="56" stroke="var(--track)" strokeWidth="2" />
              <line x1="31" y1="12" x2="13" y2="56" stroke="var(--track)" strokeWidth="2" />
              <line x1="22" y1="10" x2="22" y2="58" stroke="var(--track)" strokeWidth="2" />
              {SEG16_STARBURST.map((d, sIdx) => (
                <path
                  key={sIdx}
                  d={d}
                  fill={bits[sIdx] === 1 ? 'var(--accent-2)' : 'var(--track)'}
                  style={{ transition: 'fill 0.16s ease' }}
                />
              ))}
            </g>
          );
        })}
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 51. BRAILLE MATRIX ==================== */
export const Cell51BrailleMatrix: React.FC = () => {
  const [val, setVal] = useState(51);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
  }, []);

  const loop = useAutonomousLoop({ id: 51, interval: [2200, 3400], onStep });
  const str = String(val).padStart(2, '0');

  return (
    <SpecimenCell
      id={51}
      label="Braille Cells"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <div className="braille-wrap">
          {[0, 1].map(idx => {
            const pattern = BRAILLE_DIGITS[Number(str[idx])] ?? BRAILLE_DIGITS[0];
            // Grid is 2 cols x 3 rows, pattern is col-major [tl, ml, bl, tr, mr, br]
            const gridOrder = [pattern[0], pattern[3], pattern[1], pattern[4], pattern[2], pattern[5]];
            return (
              <div key={idx} className="braille-cell" aria-hidden="true">
                {gridOrder.map((bit, bIdx) => (
                  <span key={bIdx} className={`braille-dot${bit === 1 ? ' on' : ''}`} />
                ))}
              </div>
            );
          })}
        </div>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem', color: 'var(--muted)' }}>
          {str}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 52. MORSE CODE ==================== */
export const Cell52MorseCode: React.FC = () => {
  const [digit, setDigit] = useState(5);
  const [activeBit, setActiveBit] = useState(-1);
  const timersRef = useRef<number[]>([]);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(t => window.clearTimeout(t));
    };
  }, []);

  const onStep = useCallback(() => {
    timersRef.current.forEach(t => window.clearTimeout(t));
    timersRef.current = [];
    const next = stepMonotonicLoop(digit, 0, 9, 1);
    setDigit(next);
    for (let i = 0; i < 5; i++) {
      timersRef.current.push(
        window.setTimeout(() => setActiveBit(i), i * 110 * speedRef.current)
      );
    }
    timersRef.current.push(
      window.setTimeout(() => setActiveBit(-1), 620 * speedRef.current)
    );
  }, [digit]);

  const loop = useAutonomousLoop({ id: 52, interval: [2200, 3400], onStep });
  speedRef.current = loop.speedMul;
  const code = MORSE_DIGITS[digit] ?? '-----';

  return (
    <SpecimenCell
      id={52}
      label="Morse Code"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="morse-wrap">
        <div className="num-main">{digit}</div>
        <div className="morse-sym-row" aria-hidden="true">
          {[...code].map((sym, i) => (
            <span
              key={i}
              className={`${sym === '.' ? 'morse-dot' : 'morse-dash'}${i <= activeBit ? ' lit' : ''}`}
            />
          ))}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 53. BINARY LEDS ==================== */
export const Cell53BinaryLEDs: React.FC = () => {
  const [val, setVal] = useState(42);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 1, 63, 1));
  }, []);

  const loop = useAutonomousLoop({ id: 53, interval: [1800, 2900], onStep });
  const bits = toBinaryBits(val, 6);

  return (
    <SpecimenCell
      id={53}
      label="Binary LEDs"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="binary-wrap">
        <div className="binary-leds" aria-hidden="true">
          {bits.map((b, i) => (
            <span key={i} className={`bin-led${b === 1 ? ' on' : ''}`} />
          ))}
        </div>
        <div
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '0.88rem',
            fontWeight: 700,
            color: 'var(--ink)'
          }}
        >
          {val} <span style={{ color: 'var(--muted)', fontSize: '0.68rem' }}>({bits.join('')})</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 54. HEX COUNTER ==================== */
export const Cell54HexCounter: React.FC = () => {
  const [val, setVal] = useState(255);

  const onStep = useCallback(() => {
    setVal(prev => (prev + randInt(9, 43)) % 256);
  }, []);

  const loop = useAutonomousLoop({ id: 54, interval: [1600, 2600], onStep });
  const hex = val.toString(16).toUpperCase().padStart(2, '0');

  return (
    <SpecimenCell
      id={54}
      label="Hexadecimal"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
        <div className="num-main" style={{ fontFamily: 'var(--font-mono)' }}>
          <span style={{ color: 'var(--accent)', fontSize: '0.72em' }}>0x</span>
          {hex}
        </div>
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} aria-hidden="true">
          {toBinaryBits(val, 8).map((b, i) => (
            <span
              key={i}
              style={{
                width: 5,
                height: 5,
                borderRadius: 1,
                marginRight: i === 3 ? 3 : 0,
                background: b ? (i < 4 ? 'var(--accent)' : 'var(--ink)') : 'var(--track)',
                transition: 'background-color 0.18s ease'
              }}
            />
          ))}
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.66rem', color: 'var(--muted)' }}>
          dec {val}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 55. ROMAN NUMERAL ==================== */
export const Cell55RomanNumeral: React.FC = () => {
  const [val, setVal] = useState(24);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 4, 89, 1));
  }, []);

  const loop = useAutonomousLoop({ id: 55, interval: [2100, 3200], onStep });

  return (
    <SpecimenCell
      id={55}
      label="Roman Numeral"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <span style={{ width: 64, height: 1.5, background: 'var(--line)' }} aria-hidden="true" />
        <div className="roman-num">{toRomanNumeral(val)}</div>
        <span style={{ width: 64, height: 1.5, background: 'var(--line)' }} aria-hidden="true" />
        <div className="roman-sub">№ {val}</div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 56. PUNCH CARD ==================== */
export const Cell56PunchCard: React.FC = () => {
  const [val, setVal] = useState(56);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
  }, []);

  const loop = useAutonomousLoop({ id: 56, interval: [2100, 3400], onStep });
  const tens = Math.floor(val / 10);
  const ones = val % 10;

  return (
    <SpecimenCell
      id={56}
      label="Punch Card"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg viewBox="0 0 116 62" style={{ width: 110, maxWidth: '94%', height: 'auto' }} aria-hidden="true">
        <rect
          x="4"
          y="4"
          width="108"
          height="54"
          rx="4"
          fill="var(--track)"
          stroke="var(--cell-border)"
          strokeWidth="1.2"
        />
        {[0, 1, 2, 3, 4].map(row => (
          <React.Fragment key={row}>
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(col => {
              const punched = (row === 1 && col === tens) || (row === 3 && col === ones);
              return (
                <rect
                  key={col}
                  x={11 + col * 9.5}
                  y={12 + row * 8.5}
                  width="5"
                  height="5"
                  rx="1"
                  fill={punched ? 'var(--accent)' : 'var(--cell-bg)'}
                  opacity={punched ? 1 : 0.6}
                  style={{ transition: 'fill 0.2s ease' }}
                />
              );
            })}
          </React.Fragment>
        ))}
        <text x="104" y="54" textAnchor="end" fontSize="8" fontWeight="700" fill="var(--muted)" fontFamily="var(--font-mono)">
          #{val}
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 57. CRT SCANLINE ==================== */
export const Cell57CRTScanline: React.FC = () => {
  const [val, setVal] = useState(57);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
  }, []);

  const loop = useAutonomousLoop({ id: 57, interval: [1700, 2800], onStep });

  return (
    <SpecimenCell
      id={57}
      label="CRT Phosphor"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="crt-screen">
        <span className="crt-val">{String(val).padStart(2, '0')}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 58. BARCODE WIDTH ==================== */
export const Cell58BarcodeWidth: React.FC = () => {
  const [val, setVal] = useState(5804);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 1020, 9899, 1));
  }, []);

  const loop = useAutonomousLoop({ id: 58, interval: [2100, 3300], onStep });
  const digits = String(val).padStart(4, '0').split('').map(Number);

  return (
    <SpecimenCell
      id={58}
      label="Barcode"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg viewBox="0 0 112 62" style={{ width: 106, maxWidth: '94%', height: 'auto' }} aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => {
          const d = digits[i % 4];
          const width = 1.4 + ((d + i) % 4) * 0.9;
          const x = 10 + i * 5.8;
          return (
            <rect
              key={i}
              x={x}
              y={8}
              width={width}
              height={i === 0 || i === 15 ? 42 : 34}
              fill={i % 7 === 0 ? 'var(--accent)' : 'var(--ink)'}
              style={{ transition: 'width 0.28s ease' }}
            />
          );
        })}
        <text
          x="56"
          y="56"
          textAnchor="middle"
          fontSize="10.5"
          fontWeight="700"
          fill="var(--ink)"
          fontFamily="var(--font-mono)"
          letterSpacing="3"
        >
          {val}
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 59. QR MICRO GRID ==================== */
export const Cell59QRMicroGrid: React.FC = () => {
  const [val, setVal] = useState(59);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
  }, []);

  const loop = useAutonomousLoop({ id: 59, interval: [2200, 3500], onStep });

  return (
    <SpecimenCell
      id={59}
      label="Micro Matrix"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
        <svg viewBox="0 0 49 49" style={{ width: 52, height: 52 }} aria-hidden="true">
          {Array.from({ length: 49 }, (_, i) => {
            const r = Math.floor(i / 7);
            const c = i % 7;
            const isCorner =
              (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
            const lit = isCorner || ((val * (i + 3) + r * 7 + c * 5) % 11) < 5;
            return (
              <rect
                key={i}
                x={c * 7 + 0.5}
                y={r * 7 + 0.5}
                width="6"
                height="6"
                rx="1"
                fill={isCorner ? 'var(--accent)' : lit ? 'var(--ink)' : 'var(--dot-off)'}
                style={{ transition: 'fill 0.24s ease' }}
              />
            );
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.25rem' }}>
          {val}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 60. WAVEFORM SCOPE ==================== */
export const Cell60WaveformScope: React.FC = () => {
  const [freq, setFreq] = useState(60);
  const [phase, setPhase] = useState(0);
  const freqRef = useRef(60);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const fromFreq = freqRef.current;
    const toFreq = stepBoundedWalk(fromFreq, 20, 95);
    freqRef.current = toFreq;
    animate(680, speedRef.current, t => {
      const k = easeOutCubic(t);
      setFreq(fromFreq + (toFreq - fromFreq) * k);
      setPhase(p => p + 0.35);
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 60, interval: [1700, 2700], onStep });
  speedRef.current = loop.speedMul;

  const cycles = 1.5 + (freq / 100) * 3.5;
  const pts = Array.from({ length: 32 }, (_, i) => {
    const x = 4 + (i / 31) * 96;
    const y = 24 + Math.sin(phase + (i / 31) * cycles * Math.PI * 2) * (10 + (freq / 100) * 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <SpecimenCell
      id={60}
      label="Oscilloscope"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, width: '100%' }}>
        <svg className="no-svg-trans" viewBox="0 0 104 48" style={{ width: 106, maxWidth: '94%', height: 46 }} aria-hidden="true">
          <rect x="2" y="2" width="100" height="44" rx="5" fill="var(--control-track)" stroke="var(--line)" strokeWidth="0.9" />
          <line x1="52" y1="3" x2="52" y2="45" stroke="var(--line)" strokeWidth="0.7" strokeDasharray="2 2" />
          <line x1="4" y1="24" x2="100" y2="24" stroke="var(--line)" strokeWidth="0.8" />
          <polyline
            fill="none"
            stroke="var(--accent-soft)"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pts}
          />
          <polyline
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={pts}
          />
        </svg>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', fontWeight: 700, color: 'var(--ink)' }}>
          {Math.round(freq)} Hz
        </span>
      </div>
    </SpecimenCell>
  );
};
