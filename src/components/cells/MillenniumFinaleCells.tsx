import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
  CISTERCIAN_DIGIT_SEGMENTS,
  pickOther,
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
    <SpecimenCell id={981} label="Babylonian Sexag" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 64 38" width="60" height="34" aria-hidden="true">
          {Array.from({ length: tens }, (_, i) => (
            <polygon key={`t${i}`} points={`${6 + i * 5},19 ${11 + i * 5},12 ${11 + i * 5},26`} fill="var(--accent-2)" />
          ))}
          {Array.from({ length: Math.min(9, ones) }, (_, i) => (
            <polygon key={`o${i}`} points={`${34 + (i % 3) * 8},${6 + Math.floor(i / 3) * 10} ${40 + (i % 3) * 8},${6 + Math.floor(i / 3) * 10} ${37 + (i % 3) * 8},${14 + Math.floor(i / 3) * 10}`} fill="var(--accent)" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{n}₆₀</span>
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

  const renderQuad = (digit: number, sx: number, sy: number) => {
    const segs = CISTERCIAN_DIGIT_SEGMENTS[digit] ?? [];
    const tx = (x: number) => 22 + sx * x;
    const ty = (y: number) => 22 + sy * y;
    return segs.map((s, i) => {
      if (s === 'hTop') return <line key={i} x1={tx(0)} y1={ty(-14)} x2={tx(10)} y2={ty(-14)} stroke="var(--accent)" strokeWidth="2" />;
      if (s === 'hBot') return <line key={i} x1={tx(0)} y1={ty(-5)} x2={tx(10)} y2={ty(-5)} stroke="var(--accent)" strokeWidth="2" />;
      if (s === 'vEdge') return <line key={i} x1={tx(10)} y1={ty(-14)} x2={tx(10)} y2={ty(-5)} stroke="var(--accent)" strokeWidth="2" />;
      if (s === 'diagDown') return <line key={i} x1={tx(0)} y1={ty(-14)} x2={tx(10)} y2={ty(-5)} stroke="var(--accent)" strokeWidth="2" />;
      return <line key={i} x1={tx(0)} y1={ty(-5)} x2={tx(10)} y2={ty(-14)} stroke="var(--accent)" strokeWidth="2" />;
    });
  };

  return (
    <SpecimenCell id={982} label="Cistercian Glyph" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <line x1="22" y1="6" x2="22" y2="38" stroke="var(--ink)" strokeWidth="2.2" />
          {renderQuad(ones, 1, 1)}
          {renderQuad(tens, -1, 1)}
          {renderQuad(hundreds, 1, -1)}
          {renderQuad(thousands, -1, -1)}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{num}</span>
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
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.4rem', color: 'var(--accent)' }}>
          {glyphs[idx][0]} = {glyphs[idx][1]}
        </div>
        <span className="roman-sub">Abjad Value</span>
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
      <div className="fib-wrap">
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)' }}>
          {r.join(' · ')}
        </div>
        <span className="roman-sub">Σ = 2^{row} = {Math.pow(2, row)}</span>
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
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.15rem', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
          {samples[n - 1]}
        </div>
        <span className="roman-sub">C{n} = {catalan[n - 1]}</span>
      </div>
    </SpecimenCell>
  );
};

/* 986. Collatz Hailstone */
export const Cell986CollatzHailstone: React.FC = () => {
  const [n, setN] = useState(27);
  const onStep = useCallback(() => setN(p => stepCollatz(p)), []);
  const loop = useAutonomousLoop({ id: 986, interval: [900, 1400], onStep });

  return (
    <SpecimenCell id={986} label="Collatz Hailstone" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.4rem', color: n === 1 ? 'var(--green)' : 'var(--accent)' }}>
          {n}
        </div>
        <span className="roman-sub">{n % 2 === 0 ? 'n ÷ 2 ↓' : '3n + 1 ↑'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 987. Kaprekar 6174 */
export const Cell987Kaprekar6174: React.FC = () => {
  const [val, setVal] = useState(3524);
  const onStep = useCallback(() => setVal(p => (p === 6174 ? randInt(1234, 9875) : stepKaprekar(p))), []);
  const loop = useAutonomousLoop({ id: 987, interval: [1150, 1750], onStep });

  return (
    <SpecimenCell id={987} label="Kaprekar 6174" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.35rem', color: val === 6174 ? 'var(--green)' : 'var(--ink)' }}>
          {String(val).padStart(4, '0')}
        </div>
        <span className="roman-sub">{val === 6174 ? 'Fixed Point!' : 'desc − asc'}</span>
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

  return (
    <SpecimenCell id={988} label="Conway Look-Say" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
          {seq[idx]}
        </div>
        <span className="roman-sub">Term #{idx + 1}</span>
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
    'M20,30 L46,12 L72,30',
    'M14,26 L30,10 L46,26 L62,26 L78,10',
    'M12,26 L22,16 L32,26 L42,26 L52,16 L62,6 L72,16 L82,16',
    'M10,22 L18,14 L26,22 L34,22 L42,14 L50,6 L58,14 L66,14 L74,22 L82,14'
  ];

  return (
    <SpecimenCell id={989} label="Dragon Fold 90°" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 36" width="88" height="32" aria-hidden="true">
          <path d={paths[ord - 1]} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <span className="roman-sub">Order {ord} · {Math.pow(2, ord)} Segs</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          {ord === 1 && <path d="M10,32 L10,10 L32,10 L32,32" fill="none" stroke="var(--accent)" strokeWidth="2.4" />}
          {ord === 2 && <path d="M8,34 L16,34 L16,26 L8,26 L8,16 L8,8 L16,8 L16,16 L26,16 L26,8 L34,8 L34,16 L34,26 L26,26 L26,34 L34,34" fill="none" stroke="var(--accent)" strokeWidth="1.8" />}
          {ord === 3 && (
            <rect x="7" y="7" width="28" height="28" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 2" />
          )}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>H{ord} ({Math.pow(4, ord)})</span>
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

  return (
    <SpecimenCell id={991} label="Koch Perimeter" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 28" width="88" height="26" aria-hidden="true">
          <polyline points="6,24 30,24 46,4 62,24 86,24" fill="none" stroke="var(--accent-2)" strokeWidth="1.8" />
        </svg>
        <span className="gauge-val">n={iter} · ×{mult}</span>
      </div>
    </SpecimenCell>
  );
};

/* 992. Mandelbrot |z| */
export const Cell992MandelbrotZ: React.FC = () => {
  const [iter, setIter] = useState(4);
  const onStep = useCallback(() => setIter(p => stepBoundedWalk(p, 1, 16)), []);
  const loop = useAutonomousLoop({ id: 992, interval: [1450, 2300], onStep });
  const r = Math.min(16, 4 + iter * 0.8);

  return (
    <SpecimenCell id={992} label="Mandelbrot |z|" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--track)" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="21" cy="21" r={r} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>|z|≤2 ({iter})</span>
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

  return (
    <SpecimenCell id={993} label="Lorenz Wing Step" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 32" width="84" height="30" aria-hidden="true">
          <ellipse cx="26" cy="16" rx="16" ry="11" fill="none" stroke={wing === 'L' ? 'var(--accent)' : 'var(--muted)'} strokeWidth="1.6" />
          <ellipse cx="62" cy="16" rx="16" ry="11" fill="none" stroke={wing === 'R' ? 'var(--accent)' : 'var(--muted)'} strokeWidth="1.6" />
        </svg>
        <span className="roman-sub">Lobe {wing} · t={count}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 13px)', gap: 1.5, fontFamily: 'var(--font-mono)', fontSize: '0.62rem', fontWeight: 700 }}>
          {g.map((n, i) => (
            <span key={i} style={{ textAlign: 'center', color: n === 5 ? 'var(--accent)' : 'var(--ink)' }}>{n}</span>
          ))}
        </div>
        <span className="roman-sub">Σ = 15</span>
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
    <SpecimenCell id={995} label="Euler V−E+F=2" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.05rem', fontFamily: 'var(--font-mono)' }}>
          {v}−{e}+{f} = <span style={{ color: 'var(--green)' }}>2</span>
        </div>
        <span className="roman-sub">{name}hedron</span>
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
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem' }}>
          ({a}, <span style={{ color: 'var(--accent)' }}>{b}</span>)
        </div>
        <span className="roman-sub">Gap Δ = 2</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 6px)', gap: 2 }}>
          {Array.from({ length: 25 }, (_, i) => {
            const onDiag = Math.floor(i / 5) === i % 5;
            return (
              <span key={i} style={{ width: 6, height: 6, borderRadius: 1, background: onDiag ? (Math.floor(i / 5) === active ? 'var(--accent)' : 'var(--ink)') : 'var(--track)' }} />
            );
          })}
        </div>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>p={primes[active]}</span>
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

  return (
    <SpecimenCell id={998} label="Continued Fract" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem', color: 'var(--accent)' }}>
          {conv[terms - 1]}
        </div>
        <span className="roman-sub">√2 ≈ [1; {Array(terms - 1).fill(2).join(',') || '…'}]</span>
      </div>
    </SpecimenCell>
  );
};

/* 999. Countdown to 1K */
export const Cell999CountdownTo1K: React.FC = () => {
  const [n, setN] = useState(996);
  const onStep = useCallback(() => setN(p => (p >= 999 ? 990 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 999, interval: [950, 1450], onStep });

  return (
    <SpecimenCell id={999} label="Countdown to 1K" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.5rem', color: n === 999 ? 'var(--accent)' : 'var(--ink)' }}>
          {n}
        </div>
        <span className="roman-sub">{1000 - n} step{1000 - n === 1 ? '' : 's'} to 1K</span>
      </div>
    </SpecimenCell>
  );
};

/* 1000. Millennium */
export const Cell1000Millennium: React.FC = () => {
  const [ring, setRing] = useState(0);
  const onStep = useCallback(() => setRing(p => (p + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 1000, interval: [1200, 1850], onStep });
  const subtitles = ['10³ · M · 1,000', '1000 Unique Loops', 'Millennium Edition'];

  return (
    <SpecimenCell id={1000} label="Millennium" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <svg viewBox="0 0 34 34" width="30" height="30" aria-hidden="true">
            <circle cx="17" cy="17" r="14" fill="none" stroke="var(--track)" strokeWidth="2.5" />
            <circle
              cx="17"
              cy="17"
              r="14"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
              strokeDasharray="24 64"
              transform={`rotate(${ring * 120} 17 17)`}
              style={{ transition: 'transform 0.4s ease' }}
            />
            <polygon points="17,8 19.5,14 26,14.5 21,18.5 22.5,25 17,21.5 11.5,25 13,18.5 8,14.5 14.5,14" fill="var(--accent)" />
          </svg>
          <span className="num-main" style={{ fontSize: '1.5rem', color: 'var(--accent)' }}>1000</span>
        </div>
        <span className="roman-sub">{subtitles[ring]}</span>
      </div>
    </SpecimenCell>
  );
};
