import React, { useCallback, useId, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
  CISTERCIAN_DIGIT_SEGMENTS,
  randInt,
  stepCollatz,
  stepKaprekar,
  toBabylonianBase60,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 981. Babylonian Sexag */
export const Cell981BabylonianSexag: React.FC = () => {
  const [n, setN] = useState(34);
  const onStep = useCallback(() => setN(p => stepBoundedWalk(p, 11, 59)), []);
  const loop = useAutonomousLoop({ id: 981, interval: [1500, 2350], onStep });
  const { tens, ones } = toBabylonianBase60(n);

  return (
    <SpecimenCell id={981} label="Babylonian Base-60" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="4" width="92" height="22" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="0.9" />
          {Array.from({ length: tens }, (_, i) => (
            <polygon key={`t${i}`} points={`${12 + i * 7},15 ${18 + i * 7},9 ${18 + i * 7},21`} fill="var(--accent-2)" />
          ))}
          <line x1="50" y1="7" x2="50" y2="23" stroke="var(--line)" strokeWidth="0.8" />
          {Array.from({ length: Math.min(9, ones) }, (_, i) => (
            <polygon key={`o${i}`} points={`${56 + (i % 5) * 8},${7 + Math.floor(i / 5) * 9} ${61 + (i % 5) * 8},${7 + Math.floor(i / 5) * 9} ${58.5 + (i % 5) * 8},${14 + Math.floor(i / 5) * 9}`} fill="var(--accent)" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{n}₆₀</span>
          <span className="spec-sub">{tens}·10 + {ones}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 982. Cistercian Glyph */
export const Cell982CistercianGlyph: React.FC = () => {
  const [num, setNum] = useState(1942);
  const onStep = useCallback(() => setNum(prev => stepBoundedWalk(prev, 1111, 9999)), []);
  const loop = useAutonomousLoop({ id: 982, interval: [1450, 2300], onStep });
  const ones = num % 10;
  const tens = Math.floor(num / 10) % 10;
  const hundreds = Math.floor(num / 100) % 10;
  const thousands = Math.floor(num / 1000) % 10;

  const renderQuad = (digit: number, sx: number, sy: number, col: string) => {
    const segs = CISTERCIAN_DIGIT_SEGMENTS[digit] ?? [];
    const tx = (x: number) => 21 + sx * x;
    const ty = (y: number) => 21 + sy * y;
    return segs.map((s, i) => {
      if (s === 'hTop') return <line key={i} x1={tx(0)} y1={ty(-14)} x2={tx(10)} y2={ty(-14)} stroke={col} strokeWidth="2" strokeLinecap="round" />;
      if (s === 'hBot') return <line key={i} x1={tx(0)} y1={ty(-5)} x2={tx(10)} y2={ty(-5)} stroke={col} strokeWidth="2" strokeLinecap="round" />;
      if (s === 'vEdge') return <line key={i} x1={tx(10)} y1={ty(-14)} x2={tx(10)} y2={ty(-5)} stroke={col} strokeWidth="2" strokeLinecap="round" />;
      if (s === 'diagDown') return <line key={i} x1={tx(0)} y1={ty(-14)} x2={tx(10)} y2={ty(-5)} stroke={col} strokeWidth="2" strokeLinecap="round" />;
      return <line key={i} x1={tx(0)} y1={ty(-5)} x2={tx(10)} y2={ty(-14)} stroke={col} strokeWidth="2" strokeLinecap="round" />;
    });
  };

  return (
    <SpecimenCell id={982} label="Cistercian Glyph" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="4" width="34" height="34" rx="4" fill="var(--track)" stroke="var(--line)" strokeWidth="0.9" />
          <line x1="21" y1="6" x2="21" y2="36" stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          {renderQuad(ones, 1, 1, 'var(--accent)')}
          {renderQuad(tens, -1, 1, 'var(--accent)')}
          {renderQuad(hundreds, 1, -1, 'var(--accent-2)')}
          {renderQuad(thousands, -1, -1, 'var(--accent-2)')}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{num}</span>
          <span className="spec-sub">monastic stem</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 983. Abjad Gematria */
export const Cell983AbjadGematria: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(p => (p + 1) % 6), []);
  const loop = useAutonomousLoop({ id: 983, interval: [1350, 2150], onStep });
  const glyphs = [
    ['ا', 1],
    ['ب', 2],
    ['ي', 10],
    ['ك', 20],
    ['ق', 100],
    ['غ', 1000]
  ] as const;

  return (
    <SpecimenCell id={983} label="Abjad Gematria" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <polygon points="21,4 37,13 37,29 21,38 5,29 5,13" fill="var(--accent-soft)" stroke="var(--accent-2)" strokeWidth="1.4" />
          <polygon points="21,8 33,15 33,27 21,34 9,27 9,15" fill="none" stroke="var(--accent)" strokeWidth="0.8" strokeDasharray="2 1.5" />
          <text x="21" y="26.5" textAnchor="middle" fontSize="18" fontWeight="700" fill="var(--accent)">{glyphs[idx][0]}</text>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{glyphs[idx][1]}</span>
          <span className="spec-sub">abjad #{idx + 1}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 984. Pascal Row Sum */
export const Cell984PascalRowSum: React.FC = () => {
  const [row, setRow] = useState(4);
  const onStep = useCallback(() => setRow(p => (p % 6) + 1), []);
  const loop = useAutonomousLoop({ id: 984, interval: [1350, 2150], onStep });
  const rows = [
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1],
    [1, 4, 6, 4, 1],
    [1, 5, 10, 10, 5, 1],
    [1, 6, 15, 20, 15, 6, 1]
  ];
  const r = rows[row - 1];

  return (
    <SpecimenCell id={984} label="Pascal Row Sum" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          {rows.map((vals, ri) => {
            const active = ri === row - 1;
            const y = 4.5 + ri * 4.2;
            const count = vals.length;
            return vals.map((_, ci) => {
              const x = 52 - ((count - 1) * 9) / 2 + ci * 9;
              return (
                <circle
                  key={`${ri}-${ci}`}
                  cx={x}
                  cy={y}
                  r={active ? 1.8 : 1.2}
                  fill={active ? 'var(--accent)' : 'var(--line)'}
                  opacity={active ? 1 : 0.6}
                />
              );
            });
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">2^{row}={Math.pow(2, row)}</span>
          <span className="spec-sub">{r.slice(0, 4).join('·')}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 985. Catalan Pairs */
export const Cell985CatalanPairs: React.FC = () => {
  const [n, setN] = useState(3);
  const onStep = useCallback(() => setN(p => (p % 5) + 1), []);
  const loop = useAutonomousLoop({ id: 985, interval: [1400, 2200], onStep });
  const catalan = [1, 2, 5, 14, 42];
  const samples = ['()', '(())', '((()))', '(()(()))', '(((())))'];

  return (
    <SpecimenCell id={985} label="Catalan Pairs" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="10" y1="24" x2="94" y2="24" stroke="var(--line)" strokeWidth="1" />
          {Array.from({ length: n }, (_, i) => {
            const inset = i * 7;
            return (
              <path
                key={i}
                d={`M ${14 + inset} 24 A ${38 - inset} ${21 - i * 3} 0 0 1 ${90 - inset} 24`}
                fill="none"
                stroke={i === n - 1 ? 'var(--accent)' : 'var(--accent-2)'}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">C{n}={catalan[n - 1]}</span>
          <span className="spec-sub">{samples[n - 1]}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 986. Collatz Hailstone */
export const Cell986CollatzHailstone: React.FC = () => {
  const [n, setN] = useState(27);
  const [hist, setHist] = useState<number[]>([27, 82, 41, 124, 62, 31]);
  const onStep = useCallback(() => {
    setN(p => {
      const next = stepCollatz(p);
      setHist(h => [...h.slice(-6), next]);
      return next;
    });
  }, []);
  const loop = useAutonomousLoop({ id: 986, interval: [900, 1400], onStep });
  const maxV = Math.max(...hist, 4);
  const pts = hist
    .map((v, i) => `${10 + (i * 84) / Math.max(1, hist.length - 1)},${26 - (v / maxV) * 20}`)
    .join(' ');

  return (
    <SpecimenCell id={986} label="Collatz Hailstone" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="26" x2="96" y2="26" stroke="var(--line)" strokeWidth="0.8" />
          <polyline points={pts} fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          {hist.map((v, i) => (
            <circle
              key={i}
              cx={10 + (i * 84) / Math.max(1, hist.length - 1)}
              cy={26 - (v / maxV) * 20}
              r={i === hist.length - 1 ? 2.5 : 1.5}
              fill={i === hist.length - 1 ? (n === 1 ? 'var(--green)' : 'var(--accent-2)') : 'var(--ink)'}
            />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{n}</span>
          <span className="spec-sub">{n % 2 === 0 ? 'n÷2 ↓' : '3n+1 ↑'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 987. Kaprekar 6174 */
export const Cell987Kaprekar6174: React.FC = () => {
  const [val, setVal] = useState(3524);
  const onStep = useCallback(() => setVal(p => (p === 6174 ? randInt(1234, 9875) : stepKaprekar(p))), []);
  const loop = useAutonomousLoop({ id: 987, interval: [1150, 1750], onStep });
  const locked = val === 6174;
  const deg = (val / 9999) * 360;

  return (
    <SpecimenCell id={987} label="Kaprekar 6174" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="15" fill="none" stroke="var(--track)" strokeWidth="2.5" />
          <circle cx="21" cy="21" r="15" fill="none" stroke={locked ? 'var(--green)' : 'var(--accent)'} strokeWidth="2.5" strokeDasharray={`${(val / 9999) * 94.2} 94.2`} transform="rotate(-90 21 21)" style={{ transition: 'stroke-dasharray 0.35s ease' }} />
          <line x1="21" y1="21" x2="21" y2="9" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" transform={`rotate(${deg} 21 21)`} style={{ transition: 'transform 0.35s ease' }} />
          <circle cx="21" cy="21" r="3" fill={locked ? 'var(--green)' : 'var(--accent-2)'} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{String(val).padStart(4, '0')}</span>
          <span className="spec-sub">{locked ? '6174 lock' : 'desc−asc'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 988. Conway Look-Say */
export const Cell988ConwayLookSay: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(p => (p + 1) % 5), []);
  const loop = useAutonomousLoop({ id: 988, interval: [1300, 2000], onStep });
  const seq = ['1', '11', '21', '1211', '111221'];
  const term = seq[idx];

  return (
    <SpecimenCell id={988} label="Conway Look-Say" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          {term.split('').map((ch, i) => {
            const x = 52 - (term.length * 13) / 2 + i * 13;
            const h = Number(ch) * 8 + 4;
            return (
              <g key={i}>
                <rect x={x + 1} y={24 - h} width="10" height={h} rx="2" fill={ch === '2' ? 'var(--accent-2)' : 'var(--accent)'} />
                <text x={x + 6} y="29" textAnchor="middle" fontSize="6.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ink)">{ch}</text>
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{term}</span>
          <span className="spec-sub">term #{idx + 1}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 989. Dragon Fold 90° */
export const Cell989DragonFold: React.FC = () => {
  const [ord, setOrd] = useState(2);
  const onStep = useCallback(() => setOrd(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 989, interval: [1350, 2100], onStep });
  const paths = [
    'M 20 24 L 52 7 L 84 24',
    'M 16 22 L 34 8 L 52 22 L 70 22 L 88 8',
    'M 12 24 L 24 14 L 36 24 L 48 24 L 60 14 L 72 4 L 84 14 L 94 14',
    'M 10 21 L 20 13 L 30 21 L 40 21 L 50 13 L 60 5 L 70 13 L 80 13 L 90 21 L 98 13'
  ];

  return (
    <SpecimenCell id={989} label="Dragon Fold 90°" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="25" x2="96" y2="25" stroke="var(--line)" strokeWidth="0.7" strokeDasharray="2 2" />
          <path d={paths[ord - 1]} fill="none" stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="52" cy="14" r="2" fill="var(--accent-2)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Ord {ord}</span>
          <span className="spec-sub">{Math.pow(2, ord)} segs</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 990. Hilbert Order */
export const Cell990HilbertOrder: React.FC = () => {
  const [ord, setOrd] = useState(1);
  const onStep = useCallback(() => setOrd(p => (p % 3) + 1), []);
  const loop = useAutonomousLoop({ id: 990, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={990} label="Hilbert Order" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="4" width="34" height="34" rx="4" fill="var(--track)" stroke="var(--line)" strokeWidth="0.9" />
          {ord === 1 && <path d="M10,32 L10,10 L32,10 L32,32" fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
          {ord === 2 && <path d="M8,34 L16,34 L16,26 L8,26 L8,16 L8,8 L16,8 L16,16 L26,16 L26,8 L34,8 L34,16 L34,26 L26,26 L26,34 L34,34" fill="none" stroke="var(--accent)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />}
          {ord === 3 && (
            <path d="M7,35 L11,35 L11,31 L7,31 L7,25 L11,25 L11,21 L15,21 L15,27 L19,27 L19,35 L23,35 L23,27 L27,27 L27,21 L31,21 L31,25 L35,25 L35,31 L31,31 L31,35 L35,35 M7,19 L7,7 L19,7 L19,17 L23,17 L23,7 L35,7 L35,19" fill="none" stroke="var(--accent-2)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          )}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">H{ord}</span>
          <span className="spec-sub">{Math.pow(4, ord)} cells</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 991. Koch Perimeter */
export const Cell991KochPerimeter: React.FC = () => {
  const [iter, setIter] = useState(1);
  const onStep = useCallback(() => setIter(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 991, interval: [1400, 2200], onStep });
  const mult = Math.pow(4 / 3, iter).toFixed(2);

  const kochPts = [
    '8,23 96,23',
    '8,23 37,23 52,5 67,23 96,23',
    '8,23 18,23 23,16 28,23 37,23 44,13 44,8 52,5 60,8 60,13 67,23 76,23 81,16 86,23 96,23',
    '8,23 14,23 17,19 20,23 25,23 28,17 31,23 37,23 40,14 44,11 44,7 48,6 52,3.5 56,6 60,7 60,11 64,14 67,23 73,23 76,17 79,23 84,23 87,19 90,23 96,23'
  ];

  return (
    <SpecimenCell id={991} label="Koch Perimeter" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="23" x2="96" y2="23" stroke="var(--line)" strokeWidth="0.7" strokeDasharray="2 2" />
          <polyline
            points={kochPts[iter - 1]}
            fill="none"
            stroke="var(--accent-2)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="52" cy="5" r="1.6" fill="var(--accent)" opacity={iter >= 2 ? 1 : 0.3} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">×{mult}</span>
          <span className="spec-sub">Koch n={iter}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 992. Mandelbrot |z| */
export const Cell992MandelbrotZ: React.FC = () => {
  const [iter, setIter] = useState(4);
  const onStep = useCallback(() => setIter(p => stepBoundedWalk(p, 1, 16)), []);
  const loop = useAutonomousLoop({ id: 992, interval: [1450, 2300], onStep });
  const r = Math.min(15, 4 + iter * 0.72);
  const ang = iter * 0.65;
  const zx = 21 + Math.cos(ang) * (r * 0.75);
  const zy = 21 + Math.sin(ang) * (r * 0.75);

  return (
    <SpecimenCell id={992} label="Mandelbrot |z|" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="4" y1="21" x2="38" y2="21" stroke="var(--line)" strokeWidth="0.7" />
          <line x1="21" y1="4" x2="21" y2="38" stroke="var(--line)" strokeWidth="0.7" />
          <circle cx="21" cy="21" r="15.5" fill="none" stroke="var(--ink)" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx="21" cy="21" r={r} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" style={{ transition: 'r 0.3s ease' }} />
          <line x1="21" y1="21" x2={zx} y2={zy} stroke="var(--accent-2)" strokeWidth="1.4" />
          <circle cx={zx} cy={zy} r="2.2" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">|z|≤2</span>
          <span className="spec-sub">iter {iter}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 993. Lorenz Wing Step */
export const Cell993LorenzWingStep: React.FC = () => {
  const [wing, setWing] = useState<'L' | 'R'>('L');
  const [count, setCount] = useState(24);
  const onStep = useCallback(() => {
    setWing(p => (p === 'L' ? 'R' : 'L'));
    setCount(c => c + 1);
  }, []);
  const loop = useAutonomousLoop({ id: 993, interval: [1150, 1850], onStep });
  const px = wing === 'L' ? 28 : 76;

  return (
    <SpecimenCell id={993} label="Lorenz Wing Step" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 52 15 C 38 4 14 5 14 15 C 14 25 38 26 52 15 C 66 4 90 5 90 15 C 90 25 66 26 52 15 Z" fill="none" stroke="var(--track)" strokeWidth="2.5" />
          <ellipse cx="32" cy="15" rx="18" ry="10" fill="none" stroke={wing === 'L' ? 'var(--accent)' : 'var(--muted)'} strokeWidth={wing === 'L' ? 1.8 : 1} />
          <ellipse cx="72" cy="15" rx="18" ry="10" fill="none" stroke={wing === 'R' ? 'var(--accent-2)' : 'var(--muted)'} strokeWidth={wing === 'R' ? 1.8 : 1} />
          <circle cx={px} cy="15" r="3" fill={wing === 'L' ? 'var(--accent)' : 'var(--accent-2)'} style={{ transition: 'cx 0.35s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Lobe {wing}</span>
          <span className="spec-sub">t={count}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 994. Lo Shu Magic 15 */
export const Cell994LoShuMagic15: React.FC = () => {
  const [rot, setRot] = useState(0);
  const onStep = useCallback(() => setRot(p => (p + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 994, interval: [1450, 2300], onStep });
  const grids = [
    [4, 9, 2, 3, 5, 7, 8, 1, 6],
    [8, 3, 4, 1, 5, 9, 6, 7, 2],
    [6, 1, 8, 7, 5, 3, 2, 9, 4],
    [2, 7, 6, 9, 5, 1, 4, 3, 8]
  ];
  const g = grids[rot];

  return (
    <SpecimenCell id={994} label="Lo Shu Magic 15" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="4" width="34" height="34" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <line x1="15.3" y1="4" x2="15.3" y2="38" stroke="var(--line)" strokeWidth="0.8" />
          <line x1="26.7" y1="4" x2="26.7" y2="38" stroke="var(--line)" strokeWidth="0.8" />
          <line x1="4" y1="15.3" x2="38" y2="15.3" stroke="var(--line)" strokeWidth="0.8" />
          <line x1="4" y1="26.7" x2="38" y2="26.7" stroke="var(--line)" strokeWidth="0.8" />
          {g.map((n, i) => {
            const x = 9.7 + (i % 3) * 11.3;
            const y = 12.2 + Math.floor(i / 3) * 11.3;
            return (
              <text key={i} x={x} y={y} textAnchor="middle" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)" fill={n === 5 ? 'var(--accent)' : 'var(--ink)'}>{n}</text>
            );
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">Σ = 15</span>
          <span className="spec-sub">rot {rot * 90}°</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 995. Euler V−E+F=2 */
export const Cell995EulerPoly: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(p => (p + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 995, interval: [1450, 2300], onStep });
  const solids = [
    ['Tetra', 4, 6, 4],
    ['Cube', 8, 12, 6],
    ['Octa', 6, 12, 8],
    ['Icosa', 12, 30, 20]
  ] as const;
  const [name, v, e, f] = solids[idx];

  return (
    <SpecimenCell id={995} label="Euler Formula" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          {idx === 0 && (
            <g fill="none" stroke="var(--accent)" strokeWidth="1.5" strokeLinejoin="round">
              <polygon points="21,6 7,33 35,33" />
              <line x1="21" y1="6" x2="21" y2="25" stroke="var(--accent-2)" />
              <line x1="7" y1="33" x2="21" y2="25" stroke="var(--accent-2)" />
              <line x1="35" y1="33" x2="21" y2="25" stroke="var(--accent-2)" />
            </g>
          )}
          {idx === 1 && (
            <g fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinejoin="round">
              <rect x="9" y="13" width="18" height="18" />
              <rect x="15" y="7" width="18" height="18" stroke="var(--accent-2)" />
              <line x1="9" y1="13" x2="15" y2="7" />
              <line x1="27" y1="13" x2="33" y2="7" />
              <line x1="27" y1="31" x2="33" y2="25" />
              <line x1="9" y1="31" x2="15" y2="25" />
            </g>
          )}
          {idx === 2 && (
            <g fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinejoin="round">
              <polygon points="21,5 35,21 21,37 7,21" />
              <polygon points="21,5 26,21 21,37 16,21" stroke="var(--accent-2)" />
              <line x1="7" y1="21" x2="35" y2="21" />
            </g>
          )}
          {idx === 3 && (
            <g fill="none" stroke="var(--accent)" strokeWidth="1.3" strokeLinejoin="round">
              <polygon points="21,5 35,14 31,31 11,31 7,14" />
              <polygon points="21,12 29,26 13,26" stroke="var(--accent-2)" />
              <line x1="21" y1="5" x2="21" y2="12" />
              <line x1="7" y1="14" x2="13" y2="26" />
              <line x1="35" y1="14" x2="29" y2="26" />
            </g>
          )}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{v}−{e}+{f}=2</span>
          <span className="spec-sub">{name}hedron</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 996. Twin Prime Jump */
export const Cell996TwinPrimeJump: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(p => (p + 1) % 6), []);
  const loop = useAutonomousLoop({ id: 996, interval: [1400, 2200], onStep });
  const twins: [number, number][] = [
    [3, 5],
    [5, 7],
    [11, 13],
    [17, 19],
    [29, 31],
    [41, 43]
  ];
  const [a, b] = twins[idx];

  return (
    <SpecimenCell id={996} label="Twin Prime Jump" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="10" y1="22" x2="94" y2="22" stroke="var(--ink)" strokeWidth="1.1" />
          {[22, 37, 52, 67, 82].map((x, i) => (
            <line key={x} x1={x} y1="19" x2={x} y2="25" stroke={i === 1 || i === 3 ? 'var(--accent)' : 'var(--line)'} strokeWidth="1.2" />
          ))}
          <path d="M 37 20 A 15 13 0 0 1 67 20" fill="none" stroke="var(--accent-2)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="37" cy="22" r="3" fill="var(--accent)" />
          <circle cx="67" cy="22" r="3" fill="var(--accent)" />
          <text x="52" y="13" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent-2)">Δ=2</text>
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">({a}, {b})</span>
          <span className="spec-sub">twin primes</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 997. Ulam Diagonal */
export const Cell997UlamDiagonal: React.FC = () => {
  const [active, setActive] = useState(3);
  const onStep = useCallback(() => setActive(p => (p + 1) % 5), []);
  const loop = useAutonomousLoop({ id: 997, interval: [1300, 2100], onStep });
  const primes = [17, 19, 23, 29, 37];

  return (
    <SpecimenCell id={997} label="Ulam Diagonal" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="4" width="34" height="34" rx="3" fill="var(--track)" stroke="var(--line)" strokeWidth="0.8" />
          {Array.from({ length: 25 }, (_, i) => {
            const row = Math.floor(i / 5);
            const col = i % 5;
            const onDiag = row === col;
            const isCurr = onDiag && row === active;
            return (
              <rect
                key={i}
                x={6.5 + col * 6}
                y={6.5 + row * 6}
                width="4.8"
                height="4.8"
                rx="1"
                fill={isCurr ? 'var(--accent)' : onDiag ? 'var(--accent-2)' : 'var(--cell-bg)'}
                stroke={isCurr ? 'var(--ink)' : 'none'}
                strokeWidth="0.6"
                opacity={onDiag ? 1 : 0.4}
              />
            );
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">p = {primes[active]}</span>
          <span className="spec-sub">Euler diag</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 998. Continued Fract */
export const Cell998ContinuedFract: React.FC = () => {
  const [terms, setTerms] = useState(3);
  const onStep = useCallback(() => setTerms(p => (p % 6) + 1), []);
  const loop = useAutonomousLoop({ id: 998, interval: [1350, 2100], onStep });
  const conv = ['1', '3/2', '7/5', '17/12', '41/29', '99/70'];
  const vals = [1, 1.5, 1.4, 1.4167, 1.4138, 1.4143];
  const targetY = 14;

  return (
    <SpecimenCell id={998} label="Continued Fraction" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1={targetY} x2="96" y2={targetY} stroke="var(--green)" strokeWidth="1" strokeDasharray="3 2" />
          {vals.map((v, i) => {
            const x = 14 + i * 15;
            const y = Math.max(4, Math.min(26, targetY + (1.4142 - v) * 32));
            const cur = i === terms - 1;
            return (
              <g key={i}>
                <line x1={x} y1={targetY} x2={x} y2={y} stroke={cur ? 'var(--accent)' : 'var(--line)'} strokeWidth="1.2" />
                <circle cx={x} cy={y} r={cur ? 2.6 : 1.7} fill={cur ? 'var(--accent)' : 'var(--accent-2)'} opacity={i < terms ? 1 : 0.25} />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{conv[terms - 1]}</span>
          <span className="spec-sub">√2 conv #{terms}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 999. Countdown to 1K */
export const Cell999CountdownTo1K: React.FC = () => {
  const [n, setN] = useState(996);
  const onStep = useCallback(() => setN(p => (p >= 999 ? 990 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 999, interval: [950, 1450], onStep });
  const prog = ((n - 989) / 10) * 94.2;
  const rem = 1000 - n;

  return (
    <SpecimenCell id={999} label="Countdown to 1K" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="15" fill="none" stroke="var(--track)" strokeWidth="3.2" />
          <circle
            cx="21"
            cy="21"
            r="15"
            fill="none"
            stroke={n === 999 ? 'var(--accent-2)' : 'var(--accent)'}
            strokeWidth="3.2"
            strokeDasharray={`${prog} 94.2`}
            strokeLinecap="round"
            transform="rotate(-90 21 21)"
            style={{ transition: 'stroke-dasharray 0.3s ease' }}
          />
          <text x="21" y="24" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ink)">{n}</text>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">−{rem}</span>
          <span className="spec-sub">step{rem === 1 ? '' : 's'} to 1K</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 1000. Millennium */
export const Cell1000Millennium: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const [ring, setRing] = useState(0);
  const onStep = useCallback(() => setRing(p => (p + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 1000, interval: [1200, 1850], onStep });
  const subtitles = ['10³ · M', '1000 loops', 'millennium'];
  const glowId = `millGlow-${uid}`;

  return (
    <SpecimenCell id={1000} label="Millennium" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <defs>
            <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="var(--accent-2)" stopOpacity="0.45" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="21" cy="21" r="19" fill={`url(#${glowId})`} />
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--track)" strokeWidth="2.2" />
          <circle
            cx="21"
            cy="21"
            r="16"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeDasharray="28 72"
            strokeLinecap="round"
            transform={`rotate(${ring * 120} 21 21)`}
            style={{ transition: 'transform 0.4s ease' }}
          />
          <circle
            cx="21"
            cy="21"
            r="11.5"
            fill="none"
            stroke="var(--accent-2)"
            strokeWidth="1.4"
            strokeDasharray="18 54"
            strokeLinecap="round"
            transform={`rotate(${-ring * 90} 21 21)`}
            style={{ transition: 'transform 0.4s ease' }}
          />
          <polygon points="21,11.5 23.4,17.2 29.6,17.7 24.8,21.8 26.3,28 21,24.6 15.7,28 17.2,21.8 12.4,17.7 18.6,17.2" fill="var(--accent)" stroke="var(--accent-2)" strokeWidth="0.7" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: 'var(--accent)' }}>1000</span>
          <span className="spec-sub">{subtitles[ring]}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
