import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
  randInt,
  shiftCaesarChar,
  toGrayCodeBits,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 471. CAESAR WHEEL +K ==================== */
export const Cell471CaesarWheel: React.FC = () => {
  const [shift, setShift] = useState(3);
  const onStep = useCallback(() => setShift(p => (p + 3) % 26), []);
  const loop = useAutonomousLoop({ id: 471, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={471} label="Caesar Wheel +K" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 46" width="42" height="42" aria-hidden="true">
          <circle cx="23" cy="23" r="19" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <g transform={`rotate(${(shift / 26) * 360} 23 23)`} style={{ transition: 'transform 0.5s ease' }}>
            <circle cx="23" cy="23" r="12" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="3 2" />
            <line x1="23" y1="11" x2="23" y2="5" stroke="var(--accent)" strokeWidth="2" />
          </g>
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <span className="num-main" style={{ fontSize: '1.1rem' }}>A→{shiftCaesarChar('A', shift)}</span>
          <span className="roman-sub">+{shift} rot</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 472. ENIGMA ROTOR ==================== */
export const Cell472EnigmaRotor: React.FC = () => {
  const [rotors, setRotors] = useState<[number, number, number]>([4, 17, 9]);
  const onStep = useCallback(() => {
    setRotors(([a, b, c]) => {
      const nc = (c + 1) % 26;
      const nb = nc === 0 ? (b + 1) % 26 : b;
      const na = nc === 0 && nb === 0 ? (a + 1) % 26 : a;
      return [na, nb, nc];
    });
  }, []);
  const loop = useAutonomousLoop({ id: 472, interval: [1100, 1750], onStep });

  return (
    <SpecimenCell id={472} label="Enigma Rotor" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 112 52" width="108" height="50" className="spec-svg" aria-hidden="true">
          <rect x="6" y="10" width="100" height="32" rx="6" fill="var(--track)" stroke="var(--line)" strokeWidth="1.1" />
          <line x1="12" y1="26" x2="100" y2="26" stroke="var(--accent)" strokeWidth="0.9" strokeDasharray="2 2" opacity="0.55" />
          {rotors.map((r, i) => {
            const x = 14 + i * 31;
            const prev = (r + 25) % 26;
            const next = (r + 1) % 26;
            return (
              <g key={i}>
                <rect x={x - 3} y="6" width="5" height="40" rx="1.5" fill="var(--muted)" opacity="0.4" />
                {[0, 1, 2, 3, 4].map(n => (
                  <line key={n} x1={x - 3} y1={10 + n * 8} x2={x + 2} y2={10 + n * 8} stroke="var(--ink)" strokeWidth="1" opacity="0.5" />
                ))}
                <rect x={x + 2} y="8" width="22" height="36" rx="4" fill="var(--dark-card)" stroke="var(--dark-card-2)" strokeWidth="1.2" />
                <text x={x + 13} y="16" textAnchor="middle" fill="var(--muted)" fontSize="6.5" fontFamily="var(--font-mono)" opacity="0.55">
                  {String(prev).padStart(2, '0')}
                </text>
                <rect x={x + 3.5} y="19" width="19" height="14" rx="2" fill="var(--dark-card-2)" />
                <text x={x + 13} y="29" textAnchor="middle" fill={i === 2 ? 'var(--accent)' : 'var(--accent-2)'} fontSize="10" fontWeight="700" fontFamily="var(--font-mono)">
                  {String(r).padStart(2, '0')}
                </text>
                <text x={x + 13} y="41" textAnchor="middle" fill="var(--muted)" fontSize="6.5" fontFamily="var(--font-mono)" opacity="0.55">
                  {String(next).padStart(2, '0')}
                </text>
              </g>
            );
          })}
        </svg>
        <span className="spec-sub">UKW-B · {rotors.map(r => shiftCaesarChar('A', r)).join('·')}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 473. GRAY CODE FLIP ==================== */
export const Cell473GrayCodeFlip: React.FC = () => {
  const [val, setVal] = useState(5);
  const onStep = useCallback(() => setVal(p => (p + 1) % 16), []);
  const loop = useAutonomousLoop({ id: 473, interval: [1300, 2100], onStep });
  const bits = toGrayCodeBits(val, 4);
  const prevBits = toGrayCodeBits((val + 15) % 16, 4);
  const changedIdx = bits.findIndex((b, i) => b !== prevBits[i]);

  return (
    <SpecimenCell id={473} label="Gray Code Flip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 110 42" width="106" height="40" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="98" height="34" rx="6" fill="var(--track)" stroke="var(--line)" strokeWidth="1" />
          {bits.map((b, i) => {
            const x = 12 + i * 23;
            const changed = i === changedIdx;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y="9"
                  width="18"
                  height="24"
                  rx="4"
                  fill={b ? 'var(--accent)' : 'var(--cell-bg)'}
                  stroke={changed ? 'var(--accent-2)' : 'var(--line)'}
                  strokeWidth={changed ? '1.8' : '1'}
                />
                <text
                  x={x + 9}
                  y="25"
                  textAnchor="middle"
                  fill={b ? 'var(--accent-ink)' : 'var(--ink)'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                >
                  {b}
                </text>
                {changed && <circle cx={x + 9} cy="6" r="1.8" fill="var(--accent-2)" />}
              </g>
            );
          })}
        </svg>
        <span className="spec-sub">dec {String(val).padStart(2, '0')} · 1-bit Δ</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 474. HAMMING VENN ==================== */
export const Cell474HammingVenn: React.FC = () => {
  const [errBit, setErrBit] = useState(0); // 0 none, 1..3 region
  const onStep = useCallback(() => setErrBit(p => (p + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 474, interval: [1550, 2400], onStep });
  const faultPos: Record<number, [number, number]> = {
    1: [16, 17],
    2: [32, 17],
    3: [24, 33]
  };

  return (
    <SpecimenCell id={474} label="Hamming Venn" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="46" height="46" className="spec-svg" aria-hidden="true">
          <circle cx="19" cy="19" r="12" fill={errBit === 1 ? 'var(--accent-soft)' : 'none'} stroke={errBit === 1 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.6" />
          <circle cx="29" cy="19" r="12" fill={errBit === 2 ? 'var(--accent-soft)' : 'none'} stroke={errBit === 2 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.6" />
          <circle cx="24" cy="29" r="12" fill={errBit === 3 ? 'var(--accent-soft)' : 'none'} stroke={errBit === 3 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.6" />
          <circle cx="24" cy="22" r="2.1" fill={errBit === 0 ? 'var(--green)' : 'var(--muted)'} />
          <circle cx="24" cy="16" r="1.4" fill="var(--muted)" opacity="0.65" />
          <circle cx="19" cy="25" r="1.4" fill="var(--muted)" opacity="0.65" />
          <circle cx="29" cy="25" r="1.4" fill="var(--muted)" opacity="0.65" />
          {errBit > 0 && (
            <>
              <circle cx={faultPos[errBit][0]} cy={faultPos[errBit][1]} r="4.5" fill="var(--accent-soft)" />
              <circle cx={faultPos[errBit][0]} cy={faultPos[errBit][1]} r="2.3" fill="var(--accent)" />
            </>
          )}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md" style={{ color: errBit === 0 ? 'var(--green)' : 'var(--accent)' }}>
            {errBit === 0 ? 'OK' : `FIX E${errBit}`}
          </span>
          <span className="spec-sub">SECDED 7,4</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 475. LFSR REGISTER ==================== */
export const Cell475LFSRRegister: React.FC = () => {
  const [state, setState] = useState(0b1011);
  const onStep = useCallback(() => {
    setState(s => {
      const fb = ((s >> 0) ^ (s >> 1)) & 1;
      const next = (fb << 3) | (s >> 1);
      return next === 0 ? 0b1011 : next;
    });
  }, []);
  const loop = useAutonomousLoop({ id: 475, interval: [1100, 1750], onStep });
  const bits = state.toString(2).padStart(4, '0');
  const tapFb = ((state >> 0) ^ (state >> 1)) & 1;

  return (
    <SpecimenCell id={475} label="LFSR Register" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 112 46" width="108" height="44" className="spec-svg" aria-hidden="true">
          <path d="M 90 29 L 90 39 L 12 39 L 12 18 L 16 18" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="69" y1="29" x2="69" y2="39" stroke="var(--accent-2)" strokeWidth="1.4" />
          <circle cx="69" cy="39" r="4.2" fill="var(--cell-bg)" stroke="var(--accent)" strokeWidth="1.4" />
          <line x1="66.5" y1="39" x2="71.5" y2="39" stroke="var(--accent)" strokeWidth="1.1" />
          <line x1="69" y1="36.5" x2="69" y2="41.5" stroke="var(--accent)" strokeWidth="1.1" />
          {bits.split('').map((b, i) => {
            const x = 16 + i * 21;
            const active = b === '1';
            return (
              <g key={i}>
                <rect x={x} y="8" width="17" height="20" rx="3" fill={active ? 'var(--ink)' : 'var(--track)'} stroke="var(--line)" strokeWidth="1" />
                <text x={x + 8.5} y="22" textAnchor="middle" fill={active ? 'var(--cell-bg)' : 'var(--muted)'} fontSize="10.5" fontWeight="700" fontFamily="var(--font-mono)">
                  {b}
                </text>
              </g>
            );
          })}
          <circle cx="102" cy="18" r="3" fill={tapFb ? 'var(--accent)' : 'var(--muted)'} />
        </svg>
        <span className="spec-sub">[{bits}] · PRNG={state}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 476. QAM-16 GRID ==================== */
export const Cell476QAM16Grid: React.FC = () => {
  const [sym, setSym] = useState(6);
  const onStep = useCallback(() => setSym(p => stepBoundedWalk(p, 0, 15)), []);
  const loop = useAutonomousLoop({ id: 476, interval: [1300, 2050], onStep });
  const sx = 9 + (sym % 4) * 9.3;
  const sy = 9 + Math.floor(sym / 4) * 9.3;

  return (
    <SpecimenCell id={476} label="QAM-16 Grid" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="44" height="44" className="spec-svg" aria-hidden="true">
          <rect x="4" y="4" width="38" height="38" rx="4" fill="none" stroke="var(--line)" strokeWidth="1" />
          <line x1="23" y1="4" x2="23" y2="42" stroke="var(--track)" strokeWidth="1.2" />
          <line x1="4" y1="23" x2="42" y2="23" stroke="var(--track)" strokeWidth="1.2" />
          <line x1="23" y1="23" x2={sx} y2={sy} stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="2 1.5" />
          {Array.from({ length: 16 }, (_, i) => {
            const x = 9 + (i % 4) * 9.3;
            const y = 9 + Math.floor(i / 4) * 9.3;
            return (
              <circle
                key={i}
                cx={x}
                cy={y}
                r={i === sym ? 3.5 : 1.7}
                fill={i === sym ? 'var(--accent)' : 'var(--muted)'}
                opacity={i === sym ? 1 : 0.65}
              />
            );
          })}
          <circle cx={sx} cy={sy} r="5.5" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.5" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">0x{sym.toString(16).toUpperCase()}</span>
          <span className="spec-sub">{sym.toString(2).padStart(4, '0')} IQ</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 477. MANCHESTER EDGE ==================== */
export const Cell477ManchesterEdge: React.FC = () => {
  const [nibble, setNibble] = useState(0b1010);
  const onStep = useCallback(() => setNibble(prev => stepBoundedWalk(prev, 0, 15)), []);
  const loop = useAutonomousLoop({ id: 477, interval: [1650, 2550], onStep });
  const bits = [3, 2, 1, 0].map(b => (nibble >> b) & 1);
  const d = bits
    .map((b, i) => {
      const x0 = 6 + i * 23;
      const xm = x0 + 11.5;
      const x1 = x0 + 23;
      const yA = b ? 26 : 8;
      const yB = b ? 8 : 26;
      return `${i === 0 ? 'M' : 'L'} ${x0} ${yA} L ${xm} ${yA} L ${xm} ${yB} L ${x1} ${yB}`;
    })
    .join(' ');

  return (
    <SpecimenCell id={477} label="Manchester Edge" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 34" width="102" height="34" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="17" x2="98" y2="17" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          {[0, 1, 2, 3, 4].map(i => (
            <line key={i} x1={6 + i * 23} y1="4" x2={6 + i * 23} y2="30" stroke="var(--line)" strokeWidth="0.8" opacity="0.55" />
          ))}
          <path d={d} fill="none" stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          {bits.map((b, i) => (
            <circle key={i} cx={17.5 + i * 23} cy="17" r="2.1" fill={b ? 'var(--green)' : 'var(--accent-2)'} />
          ))}
        </svg>
        <span className="spec-sub">{bits.join('')} · IEEE 802.3</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 478. MERKLE ROOT ==================== */
export const Cell478MerkleRoot: React.FC = () => {
  const [leaf, setLeaf] = useState(2);
  const onStep = useCallback(() => setLeaf(p => (p + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 478, interval: [1450, 2300], onStep });
  const parent = leaf < 2 ? 0 : 1;

  return (
    <SpecimenCell id={478} label="Merkle Root" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 92 46" width="90" height="44" className="spec-svg" aria-hidden="true">
          <line x1="46" y1="8" x2="25" y2="22" stroke={parent === 0 ? 'var(--accent)' : 'var(--track)'} strokeWidth="2" strokeLinecap="round" />
          <line x1="46" y1="8" x2="67" y2="22" stroke={parent === 1 ? 'var(--accent)' : 'var(--track)'} strokeWidth="2" strokeLinecap="round" />
          {[0, 1, 2, 3].map(i => {
            const px = i < 2 ? 25 : 67;
            const lx = 13 + i * 22;
            const active = i === leaf;
            return (
              <g key={i}>
                <line x1={px} y1="22" x2={lx} y2="37" stroke={active ? 'var(--accent)' : 'var(--track)'} strokeWidth="1.9" strokeLinecap="round" />
                <rect x={lx - 4.5} y="33" width="9" height="8" rx="2" fill={active ? 'var(--accent)' : 'var(--ink)'} />
              </g>
            );
          })}
          <circle cx="25" cy="22" r="3.4" fill={parent === 0 ? 'var(--accent-2)' : 'var(--muted)'} />
          <circle cx="67" cy="22" r="3.4" fill={parent === 1 ? 'var(--accent-2)' : 'var(--muted)'} />
          <circle cx="46" cy="8" r="4.5" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1.2" />
        </svg>
        <span className="spec-sub">proof L{leaf} → H₀</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 479. BLOOM FILTER ==================== */
export const Cell479BloomFilter: React.FC = () => {
  const [mask, setMask] = useState(0b10100101);
  const onStep = useCallback(() => setMask(prev => stepBoundedWalk(prev, 16, 255)), []);
  const loop = useAutonomousLoop({ id: 479, interval: [1650, 2600], onStep });
  const setCount = mask.toString(2).replace(/0/g, '').length;

  return (
    <SpecimenCell id={479} label="Bloom Filter" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 112 42" width="108" height="40" className="spec-svg" aria-hidden="true">
          <rect x="44" y="3" width="24" height="11" rx="3" fill="var(--dark-card)" />
          <text x="56" y="11" textAnchor="middle" fill="var(--accent-2)" fontSize="6.5" fontFamily="var(--font-mono)" fontWeight="700">h(x)</text>
          {Array.from({ length: 8 }, (_, i) => {
            const set = (mask & (1 << i)) !== 0;
            const x = 9 + i * 12;
            return (
              <g key={i}>
                {set && <path d={`M 56 14 Q ${(56 + x + 4.5) / 2} 18 ${x + 4.5} 23`} fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.55" />}
                <rect x={x} y="23" width="9" height="16" rx="2" fill={set ? 'var(--accent)' : 'var(--track)'} stroke="var(--line)" strokeWidth="0.8" />
              </g>
            );
          })}
        </svg>
        <span className="spec-sub">{setCount}/8 bits set</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 480. DIFFIE-HELLMAN ==================== */
export const Cell480DiffieHellman: React.FC = () => {
  const [a, setA] = useState(4);
  const [b, setB] = useState(7);
  const onStep = useCallback(() => {
    setA(prev => stepBoundedWalk(prev, 2, 9));
    setB(prev => stepBoundedWalk(prev, 2, 9));
  }, []);
  const loop = useAutonomousLoop({ id: 480, interval: [1750, 2750], onStep });
  const shared = (Math.pow(3, a * b) % 17) || 11;

  return (
    <SpecimenCell id={480} label="Diffie-Hellman" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 112 42" width="108" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 22 21 Q 56 6 90 21" fill="none" stroke="var(--accent-2)" strokeWidth="1.4" strokeDasharray="3 2" />
          <path d="M 22 21 Q 56 36 90 21" fill="none" stroke="var(--green)" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="16" cy="21" r="8" fill="var(--accent-2)" opacity="0.22" stroke="var(--accent-2)" strokeWidth="1.4" />
          <text x="16" y="24" textAnchor="middle" fill="var(--ink)" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)">a{a}</text>
          <circle cx="96" cy="21" r="8" fill="var(--green)" opacity="0.22" stroke="var(--green)" strokeWidth="1.4" />
          <text x="96" y="24" textAnchor="middle" fill="var(--ink)" fontSize="8" fontWeight="700" fontFamily="var(--font-mono)">b{b}</text>
          <rect x="38" y="11" width="36" height="20" rx="5" fill="var(--cell-bg)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="56" y="24.5" textAnchor="middle" fill="var(--accent)" fontSize="10" fontWeight="800" fontFamily="var(--font-mono)">K={shared}</text>
        </svg>
        <span className="spec-sub">g=3 mod 17</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 481. ELLIPTIC CHORD ==================== */
export const Cell481EllipticChord: React.FC = () => {
  const [y, setY] = useState(14);
  const onStep = useCallback(() => setY(prev => stepBoundedWalk(prev, 10, 32)), []);
  const loop = useAutonomousLoop({ id: 481, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={481} label="Elliptic Chord" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 44" width="44" height="40" aria-hidden="true">
          <path d="M 38 8 C 8 12 8 32 38 36" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <line x1="8" y1={y} x2="42" y2={44 - y} stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx="18" cy={y + 2} r="2.6" fill="var(--accent)" />
          <circle cx="32" cy={44 - y} r="2.6" fill="var(--green)" />
        </svg>
        <span className="gauge-val">P+Q</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 482. SHANNON BITS ==================== */
export const Cell482ShannonBits: React.FC = () => {
  const [p, setP] = useState(50);
  const onStep = useCallback(() => setP(prev => stepBoundedWalk(prev, 10, 90)), []);
  const loop = useAutonomousLoop({ id: 482, interval: [1750, 2750], onStep });
  const q = 100 - p;
  const h = -((p / 100) * Math.log2(p / 100) + (q / 100) * Math.log2(q / 100));
  const dotX = 8 + (p / 100) * 92;
  const dotY = 34 - h * 26;

  return (
    <SpecimenCell id={482} label="Shannon Bits" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <div className="spec-readout-row">
          <span className="spec-readout">{h.toFixed(2)}</span>
          <span className="spec-sub">bits · p={p}%</span>
        </div>
        <svg viewBox="0 0 108 38" width="104" height="36" className="spec-svg" aria-hidden="true">
          <line x1="8" y1="34" x2="100" y2="34" stroke="var(--line)" strokeWidth="0.9" />
          <line x1="54" y1="6" x2="54" y2="34" stroke="var(--line)" strokeWidth="0.8" strokeDasharray="2 2" />
          <path d="M 8 34 Q 31 8 54 8 Q 77 8 100 34" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1={dotX} y1={dotY} x2={dotX} y2="34" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="2 1.5" />
          <circle cx={dotX} cy={dotY} r="4.5" fill="var(--accent-soft)" />
          <circle cx={dotX} cy={dotY} r="2.4" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1" />
        </svg>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 483. BAUDOT 5-TAPE ==================== */
export const Cell483Baudot5Tape: React.FC = () => {
  const [val, setVal] = useState(19);
  const onStep = useCallback(() => setVal(prev => stepBoundedWalk(prev, 1, 31)), []);
  const loop = useAutonomousLoop({ id: 483, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={483} label="Baudot 5-Tape" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 34" width="102" height="33" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="92" height="26" rx="4" fill="var(--accent-2)" opacity="0.22" stroke="var(--accent-2)" strokeWidth="1.2" />
          {[4, 3, 2, 1, 0].map((b, idx) => {
            const x = idx < 2 ? 18 + idx * 16 : idx === 2 ? 60 : 60 + (idx - 2) * 16;
            const punched = Boolean((val >> b) & 1);
            return (
              <g key={b}>
                <circle cx={x} cy="17" r="4.4" fill={punched ? 'var(--ink)' : 'var(--cell-bg)'} stroke="var(--accent-2)" strokeWidth="0.9" opacity={punched ? 0.95 : 0.65} />
              </g>
            );
          })}
          <circle cx="46" cy="17" r="1.8" fill="var(--accent)" />
        </svg>
        <span className="spec-sub">ITA2 #{String(val).padStart(2, '0')}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 484. FLAG SEMAPHORE ==================== */
export const Cell484FlagSemaphore: React.FC = () => {
  const [num, setNum] = useState(4);
  const onStep = useCallback(() => setNum(p => stepBoundedWalk(p, 1, 8)), []);
  const loop = useAutonomousLoop({ id: 484, interval: [1550, 2400], onStep });
  const aL = -45 + ((num - 1) % 4) * 45;
  const aR = 45 + Math.floor((num - 1) / 4) * 45;
  const rL = (aL * Math.PI) / 180;
  const rR = (aR * Math.PI) / 180;

  return (
    <SpecimenCell id={484} label="Flag Semaphore" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="18" r="4" fill="var(--ink)" />
          <line x1="24" y1="24" x2="24" y2="38" stroke="var(--ink)" strokeWidth="2.5" />
          <line x1="24" y1="24" x2={24 + Math.sin(rL) * 16} y2={24 - Math.cos(rL) * 16} stroke="var(--accent)" strokeWidth="2.5" />
          <line x1="24" y1="24" x2={24 + Math.sin(rR) * 16} y2={24 - Math.cos(rR) * 16} stroke="var(--accent-2)" strokeWidth="2.5" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.25rem' }}>{num}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 485. MARITIME PENNANT ==================== */
export const Cell485MaritimePennant: React.FC = () => {
  const [n, setN] = useState(5);
  const onStep = useCallback(() => setN(p => (p + 1) % 10), []);
  const loop = useAutonomousLoop({ id: 485, interval: [1450, 2300], onStep });
  const bg = n % 3 === 0 ? 'var(--accent)' : n % 3 === 1 ? 'var(--green)' : 'var(--accent-2)';

  return (
    <SpecimenCell id={485} label="Maritime Pennant" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 68 34" width="64" height="32" aria-hidden="true">
          <line x1="6" y1="3" x2="6" y2="31" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <circle cx="6" cy="3" r="1.8" fill="var(--accent-2)" />
          <polygon points="8,5 62,13 62,21 8,29" fill={bg} stroke="var(--ink)" strokeWidth="1.2" strokeLinejoin="round" />
          <circle cx="24" cy="17" r="5" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="0.8" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.25rem' }}>P{n}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 486. LUHN MOD-10 ==================== */
export const Cell486LuhnMod10: React.FC = () => {
  const [digits, setDigits] = useState([4, 2, 7]);
  const onStep = useCallback(() => setDigits([randInt(1, 9), randInt(0, 9), randInt(0, 9)]), []);
  const loop = useAutonomousLoop({ id: 486, interval: [1650, 2550], onStep });
  const sum = digits[0] + (digits[1] * 2 > 9 ? digits[1] * 2 - 9 : digits[1] * 2) + digits[2];
  const check = (10 - (sum % 10)) % 10;

  return (
    <SpecimenCell id={486} label="Luhn Mod-10" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 42" width="104" height="40" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="96" height="34" rx="6" fill="var(--track)" stroke="var(--line)" strokeWidth="1" />
          {[...digits, check].map((d, i) => {
            const x = 13 + i * 22;
            const isCheck = i === 3;
            const isDoubled = i === 1;
            return (
              <g key={i}>
                <rect
                  x={x}
                  y="9"
                  width="18"
                  height="24"
                  rx="4"
                  fill={isCheck ? 'var(--accent)' : 'var(--cell-bg)'}
                  stroke={isDoubled ? 'var(--accent-2)' : 'var(--line)'}
                  strokeWidth={isDoubled ? '1.4' : '1'}
                />
                <text x={x + 9} y="25" textAnchor="middle" fill={isCheck ? 'var(--accent-ink)' : 'var(--ink)'} fontSize="11" fontWeight="800" fontFamily="var(--font-mono)">
                  {d}
                </text>
              </g>
            );
          })}
        </svg>
        <span className="spec-sub">Σ={sum} → chk {check}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 487. SHA AVALANCHE ==================== */
export const Cell487SHAAvalanche: React.FC = () => {
  const [seed, setSeed] = useState(11);
  const onStep = useCallback(() => setSeed(p => (p + 1) % 64), []);
  const loop = useAutonomousLoop({ id: 487, interval: [1300, 2100], onStep });
  const bits = ((seed * 2654435761) >>> 0).toString(2).padStart(16, '0').slice(0, 16);
  const ones = bits.split('').filter(b => b === '1').length;

  return (
    <SpecimenCell id={487} label="SHA Avalanche" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="44" height="44" className="spec-svg" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="5" fill="var(--track)" stroke="var(--line)" strokeWidth="1" />
          {bits.split('').map((b, i) => {
            const x = 6 + (i % 4) * 9;
            const y = 6 + Math.floor(i / 4) * 9;
            return (
              <rect
                key={i}
                x={x}
                y={y}
                width="7.2"
                height="7.2"
                rx="1.6"
                fill={b === '1' ? (i % 5 === 0 ? 'var(--accent)' : 'var(--ink)') : 'var(--cell-bg)'}
              />
            );
          })}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{ones}/16</span>
          <span className="spec-sub">in={seed}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 488. HUFFMAN TREE ==================== */
export const Cell488HuffmanTree: React.FC = () => {
  const [depth, setDepth] = useState(2);
  const onStep = useCallback(() => setDepth(p => (p % 3) + 1), []);
  const loop = useAutonomousLoop({ id: 488, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={488} label="Huffman Tree" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 46" width="48" height="44" className="spec-svg" aria-hidden="true">
          <line x1="25" y1="8" x2="12" y2="22" stroke={depth === 1 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="2" strokeLinecap="round" />
          <line x1="25" y1="8" x2="36" y2="22" stroke={depth >= 2 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="22" x2="28" y2="38" stroke={depth === 2 ? 'var(--accent)' : 'var(--track)'} strokeWidth="2" strokeLinecap="round" />
          <line x1="36" y1="22" x2="44" y2="38" stroke={depth === 3 ? 'var(--accent)' : 'var(--track)'} strokeWidth="2" strokeLinecap="round" />
          <circle cx="25" cy="8" r="3.4" fill="var(--ink)" />
          <circle cx="12" cy="22" r="3" fill={depth === 1 ? 'var(--accent)' : 'var(--muted)'} />
          <circle cx="36" cy="22" r="3" fill={depth >= 2 ? 'var(--accent-2)' : 'var(--muted)'} />
          <circle cx="28" cy="38" r="3" fill={depth === 2 ? 'var(--accent)' : 'var(--track)'} />
          <circle cx="44" cy="38" r="3" fill={depth === 3 ? 'var(--accent)' : 'var(--track)'} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{depth} bit</span>
          <span className="spec-sub">prefix code</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 489. REED-SOLOMON ==================== */
export const Cell489ReedSolomon: React.FC = () => {
  const [erased, setErased] = useState(1);
  const onStep = useCallback(() => setErased(p => (p + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 489, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={489} label="Reed-Solomon" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 112 40" width="108" height="38" className="spec-svg" aria-hidden="true">
          <path d={`M ${15 + erased * 21} 10 Q 65 1 88 10`} fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="2.5 2" />
          {['D0', 'D1', 'D2', 'P0', 'P1'].map((s, i) => {
            const x = 6 + i * 20.5;
            const isBad = i === erased;
            const isParity = i >= 3;
            return (
              <g key={s}>
                <rect
                  x={x}
                  y="14"
                  width="18"
                  height="22"
                  rx="3.5"
                  fill={isBad ? 'var(--accent)' : isParity ? 'var(--accent-2)' : 'var(--track)'}
                  stroke="var(--line)"
                  strokeWidth="0.9"
                />
                <text x={x + 9} y="28.5" textAnchor="middle" fill={isBad || isParity ? 'var(--accent-ink)' : 'var(--ink)'} fontSize="8" fontWeight="700" fontFamily="var(--font-mono)">
                  {isBad ? '??' : s}
                </text>
              </g>
            );
          })}
        </svg>
        <span className="spec-sub">RS(5,3) · heal D{erased}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 490. VERNAM XOR PAD ==================== */
export const Cell490VernamXORPad: React.FC = () => {
  const [msg, setMsg] = useState(0b1101);
  const [key, setKey] = useState(0b0110);
  const onStep = useCallback(() => {
    setMsg(prev => stepBoundedWalk(prev, 1, 15));
    setKey(prev => stepBoundedWalk(prev, 1, 15));
  }, []);
  const loop = useAutonomousLoop({ id: 490, interval: [1650, 2600], onStep });
  const cipher = msg ^ key;
  const mb = msg.toString(2).padStart(4, '0');
  const kb = key.toString(2).padStart(4, '0');
  const cb = cipher.toString(2).padStart(4, '0');

  return (
    <SpecimenCell id={490} label="Vernam XOR Pad" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 112 44" width="108" height="42" className="spec-svg" aria-hidden="true">
          <rect x="4" y="5" width="34" height="14" rx="3" fill="var(--track)" />
          <text x="21" y="15" textAnchor="middle" fill="var(--ink)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">{mb}</text>
          <rect x="4" y="25" width="34" height="14" rx="3" fill="var(--track)" />
          <text x="21" y="35" textAnchor="middle" fill="var(--muted)" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)">{kb}</text>
          <line x1="38" y1="12" x2="48" y2="18" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="38" y1="32" x2="48" y2="26" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx="55" cy="22" r="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
          <line x1="51" y1="22" x2="59" y2="22" stroke="var(--accent)" strokeWidth="1.3" />
          <line x1="55" y1="18" x2="55" y2="26" stroke="var(--accent)" strokeWidth="1.3" />
          <line x1="63" y1="22" x2="71" y2="22" stroke="var(--accent)" strokeWidth="1.4" />
          <rect x="71" y="12" width="37" height="20" rx="4" fill="var(--accent)" />
          <text x="89.5" y="25.5" textAnchor="middle" fill="var(--accent-ink)" fontSize="9.5" fontWeight="800" fontFamily="var(--font-mono)">{cb}</text>
        </svg>
        <span className="spec-sub">OTP M ⊕ K → C</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 491. LSB PIXEL MASK ==================== */
export const Cell491LSBPixelMask: React.FC = () => {
  const [ch, setCh] = useState(194);
  const onStep = useCallback(() => setCh(p => (p & ~1) | (1 - (p & 1)) ^ randInt(0, 14)), []);
  const loop = useAutonomousLoop({ id: 491, interval: [1550, 2450], onStep });
  const lsb = ch & 1;
  const hi = ch.toString(2).padStart(8, '0').slice(0, 7);

  return (
    <SpecimenCell id={491} label="LSB Pixel Mask" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 36 44" width="34" height="42" className="spec-svg" aria-hidden="true">
          <rect x="4" y="6" width="28" height="28" rx="6" fill={`rgb(${ch}, 110, 140)`} stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="9" y="11" width="10" height="10" rx="2" fill="none" stroke="var(--cell-bg)" strokeWidth="1.2" opacity="0.85" />
          <circle cx="26" cy="34" r="7" fill="var(--cell-bg)" stroke="var(--accent)" strokeWidth="1.4" />
          <text x="26" y="37" textAnchor="middle" fill="var(--accent)" fontSize="8.5" fontWeight="800" fontFamily="var(--font-mono)">{lsb}</text>
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md" style={{ fontSize: '0.86rem', fontFamily: 'var(--font-mono)' }}>
            {hi}<span style={{ color: 'var(--accent)' }}>{lsb}</span>
          </span>
          <span className="spec-sub">ch={ch} · bit0</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 492. VITERBI TRELLIS ==================== */
export const Cell492ViterbiTrellis: React.FC = () => {
  const [path, setPath] = useState(1);
  const onStep = useCallback(() => setPath(p => (p + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 492, interval: [1550, 2400], onStep });
  const ys = path === 0 ? [10, 10, 24] : path === 1 ? [10, 24, 10] : [24, 24, 10];

  return (
    <SpecimenCell id={492} label="Viterbi Trellis" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 92 34" width="90" height="33" className="spec-svg" aria-hidden="true">
          <line x1="14" y1="10" x2="46" y2="24" stroke="var(--line)" strokeWidth="1" opacity="0.5" />
          <line x1="14" y1="24" x2="46" y2="10" stroke="var(--line)" strokeWidth="1" opacity="0.5" />
          <line x1="46" y1="10" x2="78" y2="24" stroke="var(--line)" strokeWidth="1" opacity="0.5" />
          <line x1="46" y1="24" x2="78" y2="10" stroke="var(--line)" strokeWidth="1" opacity="0.5" />
          {[14, 46, 78].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy="10" r="3" fill="var(--track)" stroke="var(--line)" strokeWidth="0.9" />
              <circle cx={x} cy="24" r="3" fill="var(--track)" stroke="var(--line)" strokeWidth="0.9" />
            </g>
          ))}
          <polyline points={`14,${ys[0]} 46,${ys[1]} 78,${ys[2]}`} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          {[14, 46, 78].map((x, i) => (
            <circle key={i} cx={x} cy={ys[i]} r="3.2" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1" />
          ))}
        </svg>
        <span className="spec-sub">ML survivor #{path + 1}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 493. NRZI POLARITY ==================== */
export const Cell493NRZIPolarity: React.FC = () => {
  const [word, setWord] = useState(0b1101);
  const onStep = useCallback(() => setWord(prev => stepBoundedWalk(prev, 1, 15)), []);
  const loop = useAutonomousLoop({ id: 493, interval: [1650, 2550], onStep });
  let level = 1;
  const pts: string[] = ['6,24'];
  const flips: Array<[number, number]> = [];
  [3, 2, 1, 0].forEach((b, i) => {
    const bit = (word >> b) & 1;
    if (bit) {
      level = -level;
      flips.push([6 + i * 22, 16]);
    }
    const y = level > 0 ? 24 : 8;
    pts.push(`${6 + i * 22},${y}`, `${28 + i * 22},${y}`);
  });

  return (
    <SpecimenCell id={493} label="NRZI Polarity" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 100 32" width="98" height="31" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="16" x2="94" y2="16" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <polyline points={pts.join(' ')} fill="none" stroke="var(--ink)" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
          {flips.map(([fx, fy], i) => (
            <circle key={i} cx={fx} cy={fy} r="2.5" fill="var(--accent)" />
          ))}
        </svg>
        <span className="spec-sub">bits {word.toString(2).padStart(4, '0')} · J/K</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 494. RSA MOD RING ==================== */
export const Cell494RSAModRing: React.FC = () => {
  const [m, setM] = useState(4);
  const onStep = useCallback(() => setM(p => (p % 11) + 2), []);
  const loop = useAutonomousLoop({ id: 494, interval: [1550, 2400], onStep });
  const c = (m * m * m) % 15;
  const a1 = ((m / 15) * 360 - 90) * (Math.PI / 180);
  const a2 = ((c / 15) * 360 - 90) * (Math.PI / 180);

  return (
    <SpecimenCell id={494} label="RSA Mod Ring" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 46" width="42" height="42" aria-hidden="true">
          <circle cx="23" cy="23" r="18" fill="none" stroke="var(--track)" strokeWidth="1.5" />
          <line x1={23 + Math.cos(a1) * 18} y1={23 + Math.sin(a1) * 18} x2={23 + Math.cos(a2) * 18} y2={23 + Math.sin(a2) * 18} stroke="var(--accent)" strokeWidth="2" />
          <circle cx={23 + Math.cos(a1) * 18} cy={23 + Math.sin(a1) * 18} r="3" fill="var(--ink)" />
          <circle cx={23 + Math.cos(a2) * 18} cy={23 + Math.sin(a2) * 18} r="3" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{m}→{c}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 495. BLOCH SPHERE θ ==================== */
export const Cell495BlochSphere: React.FC = () => {
  const [theta, setTheta] = useState(45);
  const onStep = useCallback(() => setTheta(p => (p + 45) % 181), []);
  const loop = useAutonomousLoop({ id: 495, interval: [1450, 2300], onStep });
  const rad = ((theta - 90) * Math.PI) / 180;

  return (
    <SpecimenCell id={495} label="Bloch Sphere θ" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <ellipse cx="24" cy="24" rx="18" ry="6" fill="none" stroke="var(--track)" strokeWidth="1.2" />
          <line x1="24" y1="24" x2={24 + Math.cos(rad) * 16} y2={24 + Math.sin(rad) * 16} stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx={24 + Math.cos(rad) * 16} cy={24 + Math.sin(rad) * 16} r="3" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>θ={theta}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 496. BELL PAIR |Φ⁺⟩ ==================== */
export const Cell496BellPair: React.FC = () => {
  const [pair, setPair] = useState<'00' | '11'>('00');
  const onStep = useCallback(() => setPair(p => (p === '00' ? '11' : '00')), []);
  const loop = useAutonomousLoop({ id: 496, interval: [1300, 2100], onStep });
  const up = pair === '00';

  return (
    <SpecimenCell id={496} label="Bell Pair |Φ⁺⟩" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 112 40" width="108" height="38" className="spec-svg" aria-hidden="true">
          <path d="M 24 20 Q 40 8 56 20 T 88 20" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="2.5 1.8" />
          <circle cx="18" cy="20" r="8" fill={up ? 'var(--track)' : 'var(--accent-soft)'} stroke={up ? 'var(--ink)' : 'var(--accent)'} strokeWidth="1.5" />
          <circle cx="94" cy="20" r="8" fill={up ? 'var(--track)' : 'var(--accent-soft)'} stroke={up ? 'var(--ink)' : 'var(--accent)'} strokeWidth="1.5" />
          <line x1="18" y1={up ? 24 : 16} x2="18" y2={up ? 15 : 25} stroke={up ? 'var(--ink)' : 'var(--accent)'} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="94" y1={up ? 24 : 16} x2="94" y2={up ? 15 : 25} stroke={up ? 'var(--ink)' : 'var(--accent)'} strokeWidth="1.8" strokeLinecap="round" />
          <rect x="40" y="9" width="32" height="22" rx="5" fill="var(--cell-bg)" stroke="var(--line)" strokeWidth="1" />
          <text x="56" y="24" textAnchor="middle" fill={up ? 'var(--ink)' : 'var(--accent)'} fontSize="11" fontWeight="800" fontFamily="var(--font-mono)">|{pair}⟩</text>
        </svg>
        <span className="spec-sub">entangled E=1</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 497. QUBIT SYNDROME ==================== */
export const Cell497QubitSyndrome: React.FC = () => {
  const [syndrome, setSyndrome] = useState(0); // 0..3
  const onStep = useCallback(() => setSyndrome(p => (p + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 497, interval: [1550, 2400], onStep });
  const coords: Array<[number, number]> = [
    [13, 13],
    [33, 13],
    [13, 33],
    [33, 33]
  ];

  return (
    <SpecimenCell id={497} label="Qubit Syndrome" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="44" height="44" className="spec-svg" aria-hidden="true">
          <rect x="13" y="13" width="20" height="20" fill="var(--accent-soft)" stroke="var(--line)" strokeWidth="1.1" />
          <polygon points="23,14 32,23 23,32 14,23" fill="var(--cell-bg)" stroke={syndrome === 0 ? 'var(--green)' : 'var(--accent)'} strokeWidth="1.3" />
          {coords.map(([cx, cy], i) => {
            const err = syndrome !== 0 && i === syndrome;
            return (
              <circle key={i} cx={cx} cy={cy} r="5.5" fill={err ? 'var(--accent)' : 'var(--green)'} stroke="var(--cell-bg)" strokeWidth="1.2" />
            );
          })}
          <circle cx="23" cy="23" r="2.2" fill={syndrome === 0 ? 'var(--green)' : 'var(--accent)'} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md" style={{ color: syndrome === 0 ? 'var(--green)' : 'var(--accent)' }}>
            {syndrome === 0 ? 'OK' : `FIX Q${syndrome}`}
          </span>
          <span className="spec-sub">X-Z plaquette</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 498. FIBER BOUNCE ==================== */
export const Cell498FiberBounce: React.FC = () => {
  const [bounces, setBounces] = useState(4);
  const onStep = useCallback(() => setBounces(p => stepBoundedWalk(p, 2, 6)), []);
  const loop = useAutonomousLoop({ id: 498, interval: [1600, 2500], onStep });
  const step = 88 / bounces;
  const pts = Array.from({ length: bounces + 1 }, (_, i) => [6 + i * step, i % 2 === 0 ? 7 : 27] as [number, number]);
  const path = pts.map(([x, y]) => `${x.toFixed(1)},${y}`).join(' ');

  return (
    <SpecimenCell id={498} label="Fiber Bounce" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 100 34" width="98" height="33" className="spec-svg" aria-hidden="true">
          <rect x="4" y="4" width="92" height="26" rx="4" fill="var(--track)" opacity="0.5" />
          <line x1="4" y1="7" x2="96" y2="7" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1="4" y1="27" x2="96" y2="27" stroke="var(--ink)" strokeWidth="1.4" />
          <polyline points={path} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {pts.slice(1, -1).map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="2.1" fill="var(--accent-2)" />
          ))}
        </svg>
        <span className="spec-sub">{bounces} TIR bounces</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 499. PARITY MATRIX ==================== */
export const Cell499ParityMatrix: React.FC = () => {
  const [grid, setGrid] = useState([1, 0, 1, 0, 1, 1, 0, 0, 1]);
  const onStep = useCallback(() => {
    setGrid(Array.from({ length: 9 }, () => randInt(0, 1)));
  }, []);
  const loop = useAutonomousLoop({ id: 499, interval: [1450, 2300], onStep });
  const oddCount = grid.reduce((a, b) => a + b, 0);

  return (
    <SpecimenCell id={499} label="Parity Matrix" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="44" height="44" className="spec-svg" aria-hidden="true">
          {grid.map((v, i) => {
            const c = i % 3;
            const r = Math.floor(i / 3);
            return (
              <rect
                key={i}
                x={4 + c * 10}
                y={4 + r * 10}
                width="8"
                height="8"
                rx="1.8"
                fill={v ? 'var(--ink)' : 'var(--track)'}
              />
            );
          })}
          {[0, 1, 2].map(r => {
            const p = (grid[r * 3] + grid[r * 3 + 1] + grid[r * 3 + 2]) % 2;
            return <circle key={r} cx="39" cy={8 + r * 10} r="2.8" fill={p ? 'var(--accent)' : 'var(--green)'} />;
          })}
          {[0, 1, 2].map(c => {
            const p = (grid[c] + grid[c + 3] + grid[c + 6]) % 2;
            return <circle key={c} cx={8 + c * 10} cy="39" r="2.8" fill={p ? 'var(--accent)' : 'var(--green)'} />;
          })}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{oddCount % 2 === 0 ? 'EVEN' : 'ODD'}</span>
          <span className="spec-sub">Σ={oddCount} bits</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 500. QUINCENTENNIAL ==================== */
export const Cell500Quincentennial: React.FC = () => {
  const [val, setVal] = useState(500);
  const [ringAngle, setRingAngle] = useState(0);
  const onStep = useCallback(() => {
    setVal(p => (p === 500 ? 499 : 500));
    setRingAngle(a => a + 72);
  }, []);
  const loop = useAutonomousLoop({ id: 500, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={500} label="Quincentennial" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <g transform={`rotate(${ringAngle} 24 24)`} style={{ transition: 'transform 0.65s ease' }}>
            <circle cx="24" cy="24" r="20" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="6 4" />
          </g>
          <g transform={`rotate(${-ringAngle * 1.5} 24 24)`} style={{ transition: 'transform 0.65s ease' }}>
            <circle cx="24" cy="24" r="13" fill="none" stroke="var(--accent-2)" strokeWidth="2" strokeDasharray="4 3" />
          </g>
          <circle cx="24" cy="24" r="4" fill="var(--ink)" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <span className="num-main" style={{ fontSize: '1.35rem', color: val === 500 ? 'var(--accent)' : 'var(--ink)' }}>
            {val}
          </span>
          <span className="roman-sub">FINALE D</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
