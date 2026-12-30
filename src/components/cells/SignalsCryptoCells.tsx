import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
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
      <div style={{ display: 'inline-flex', gap: 5 }}>
        {rotors.map((r, i) => (
          <div
            key={i}
            style={{
              width: 24,
              height: 36,
              borderRadius: 4,
              background: '#171717',
              color: '#f59e0b',
              border: '1px solid #333',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'var(--font-mono)',
              fontWeight: 700,
              fontSize: '0.85rem'
            }}
          >
            {String(r).padStart(2, '0')}
          </div>
        ))}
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

  return (
    <SpecimenCell id={473} label="Gray Code Flip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 5 }}>
          {bits.map((b, i) => (
            <span
              key={i}
              style={{
                width: 18,
                height: 22,
                borderRadius: 3,
                background: b ? 'var(--accent)' : 'var(--track)',
                color: b ? '#fff' : 'var(--ink)',
                display: 'grid',
                placeItems: 'center',
                fontFamily: 'var(--font-mono)',
                fontSize: '0.78rem',
                fontWeight: 700
              }}
            >
              {b}
            </span>
          ))}
        </div>
        <span className="roman-sub">dec {val} → 1-bit</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 474. HAMMING VENN ==================== */
export const Cell474HammingVenn: React.FC = () => {
  const [errBit, setErrBit] = useState(0); // 0 none, 1..3 region
  const onStep = useCallback(() => setErrBit(p => (p + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 474, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={474} label="Hamming Venn" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="19" cy="19" r="11" fill="none" stroke={errBit === 1 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.8" />
          <circle cx="29" cy="19" r="11" fill="none" stroke={errBit === 2 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.8" />
          <circle cx="24" cy="29" r="11" fill="none" stroke={errBit === 3 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.8" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{errBit === 0 ? 'OK' : `E${errBit}`}</span>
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

  return (
    <SpecimenCell id={475} label="LFSR Register" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.15rem', fontWeight: 700, letterSpacing: '0.12em' }}>
          [{bits}]
        </span>
        <span className="roman-sub">PRNG={state}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 476. QAM-16 GRID ==================== */
export const Cell476QAM16Grid: React.FC = () => {
  const [sym, setSym] = useState(6);
  const onStep = useCallback(() => setSym(p => stepBoundedWalk(p, 0, 15)), []);
  const loop = useAutonomousLoop({ id: 476, interval: [1300, 2050], onStep });

  return (
    <SpecimenCell id={476} label="QAM-16 Grid" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 46" width="42" height="42" aria-hidden="true">
          <line x1="23" y1="4" x2="23" y2="42" stroke="var(--track)" strokeWidth="1" />
          <line x1="4" y1="23" x2="42" y2="23" stroke="var(--track)" strokeWidth="1" />
          {Array.from({ length: 16 }, (_, i) => {
            const x = 9 + (i % 4) * 9.3;
            const y = 9 + Math.floor(i / 4) * 9.3;
            return <circle key={i} cx={x} cy={y} r={i === sym ? 4 : 2} fill={i === sym ? 'var(--accent)' : 'var(--muted)'} />;
          })}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>0x{sym.toString(16).toUpperCase()}</span>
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
      const x0 = 6 + i * 20;
      const xm = x0 + 10;
      const x1 = x0 + 20;
      const yA = b ? 22 : 8;
      const yB = b ? 8 : 22;
      return `${i === 0 ? 'M' : 'L'} ${x0} ${yA} L ${xm} ${yA} L ${xm} ${yB} L ${x1} ${yB}`;
    })
    .join(' ');

  return (
    <SpecimenCell id={477} label="Manchester Edge" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 30" width="88" height="28" aria-hidden="true">
          <path d={d} fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="roman-sub">{bits.join('')} clock</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 76 42" width="72" height="38" aria-hidden="true">
          <line x1="38" y1="8" x2="20" y2="20" stroke={parent === 0 ? 'var(--accent)' : 'var(--track)'} strokeWidth="2" />
          <line x1="38" y1="8" x2="56" y2="20" stroke={parent === 1 ? 'var(--accent)' : 'var(--track)'} strokeWidth="2" />
          {[0, 1, 2, 3].map(i => {
            const px = i < 2 ? 20 : 56;
            const lx = 10 + i * 18.6;
            return (
              <g key={i}>
                <line x1={px} y1="20" x2={lx} y2="34" stroke={i === leaf ? 'var(--accent)' : 'var(--track)'} strokeWidth="2" />
                <circle cx={lx} cy="34" r="3" fill={i === leaf ? 'var(--accent)' : 'var(--ink)'} />
              </g>
            );
          })}
          <circle cx="38" cy="8" r="4" fill="var(--accent)" />
        </svg>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 479. BLOOM FILTER ==================== */
export const Cell479BloomFilter: React.FC = () => {
  const [mask, setMask] = useState(0b10100101);
  const onStep = useCallback(() => setMask(prev => stepBoundedWalk(prev, 16, 255)), []);
  const loop = useAutonomousLoop({ id: 479, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={479} label="Bloom Filter" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: 8 }, (_, i) => {
            const set = (mask & (1 << i)) !== 0;
            return <span key={i} style={{ width: 9, height: 18, borderRadius: 2, background: set ? 'var(--accent)' : 'var(--track)' }} />;
          })}
        </div>
        <span className="roman-sub">{mask.toString(2).replace(/0/g, '').length}/8 bits set</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#38bdf8' }} />
          <span className="num-main" style={{ fontSize: '1.15rem' }}>K={shared}</span>
          <span style={{ width: 16, height: 16, borderRadius: '50%', background: '#f59e0b' }} />
        </div>
        <span className="roman-sub">a={a} · b={b} mod 17</span>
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

  return (
    <SpecimenCell id={482} label="Shannon Bits" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.25rem' }}>{h.toFixed(2)}</span>
        <span className="roman-sub">H(p={p}%) bits</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', gap: 4, padding: '4px 8px', borderRadius: 4, background: '#f5d08a', border: '1px solid #d4a65a' }}>
          {[4, 3, 2, 1, 0].map(b => (
            <span
              key={b}
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: (val >> b) & 1 ? '#171717' : 'rgba(0,0,0,0.12)'
              }}
            />
          ))}
        </div>
        <span className="roman-sub">ITA2 #{val}</span>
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
  const bg = n % 3 === 0 ? '#ef4444' : n % 3 === 1 ? '#3b82f6' : '#eab308';

  return (
    <SpecimenCell id={485} label="Maritime Pennant" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 64 32" width="60" height="30" aria-hidden="true">
          <polygon points="4,4 60,12 60,20 4,28" fill={bg} stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx="22" cy="16" r="5" fill="#fff" />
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
  const sum = digits[0] + ((digits[1] * 2 > 9 ? digits[1] * 2 - 9 : digits[1] * 2)) + digits[2];
  const check = (10 - (sum % 10)) % 10;

  return (
    <SpecimenCell id={486} label="Luhn Mod-10" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.2rem', fontWeight: 700 }}>
          {digits.join('')}
          <span style={{ color: 'var(--accent)', textDecoration: 'underline', marginLeft: 3 }}>{check}</span>
        </span>
        <span className="roman-sub">check digit</span>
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

  return (
    <SpecimenCell id={487} label="SHA Avalanche" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 10px)', gap: 3 }}>
          {bits.split('').map((b, i) => (
            <span key={i} style={{ width: 10, height: 10, borderRadius: 2, background: b === '1' ? 'var(--ink)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="roman-sub">in={seed}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 44" width="44" height="40" aria-hidden="true">
          <line x1="24" y1="6" x2="12" y2="20" stroke={depth === 1 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="2" />
          <line x1="24" y1="6" x2="36" y2="20" stroke={depth >= 2 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="2" />
          <line x1="36" y1="20" x2="28" y2="36" stroke={depth === 2 ? 'var(--accent)' : 'var(--track)'} strokeWidth="2" />
          <line x1="36" y1="20" x2="44" y2="36" stroke={depth === 3 ? 'var(--accent)' : 'var(--track)'} strokeWidth="2" />
          <circle cx="24" cy="6" r="3" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{depth} bit</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 4 }}>
          {['D0', 'D1', 'D2', 'P0', 'P1'].map((s, i) => (
            <span
              key={s}
              style={{
                padding: '3px 5px',
                borderRadius: 3,
                fontFamily: 'var(--font-mono)',
                fontSize: '0.68rem',
                fontWeight: 700,
                background: i === erased ? '#ef4444' : i >= 3 ? 'var(--accent-2)' : 'var(--track)',
                color: i === erased || i >= 3 ? '#fff' : 'var(--ink)'
              }}
            >
              {i === erased ? '??' : s}
            </span>
          ))}
        </div>
        <span className="roman-sub">RS(5,3) ok</span>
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

  return (
    <SpecimenCell id={490} label="Vernam XOR Pad" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.82rem', fontWeight: 700 }}>
          {msg.toString(2).padStart(4, '0')} ⊕ {key.toString(2).padStart(4, '0')}
        </span>
        <span className="num-main" style={{ fontSize: '1.1rem', color: 'var(--accent)' }}>
          = {cipher.toString(2).padStart(4, '0')}
        </span>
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

  return (
    <SpecimenCell id={491} label="LSB Pixel Mask" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <span style={{ width: 26, height: 26, borderRadius: 4, background: `rgb(${ch}, 110, 140)`, border: '1.5px solid var(--ink)' }} />
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.9rem', fontWeight: 700 }}>
          {ch.toString(2).padStart(8, '0').slice(0, 7)}
          <span style={{ color: 'var(--accent)', textDecoration: 'underline' }}>{lsb}</span>
        </span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 84 34" width="80" height="32" aria-hidden="true">
          {[14, 42, 70].map((x, i) => (
            <g key={i}>
              <circle cx={x} cy="10" r="2.6" fill="var(--track)" />
              <circle cx={x} cy="24" r="2.6" fill="var(--track)" />
            </g>
          ))}
          <polyline points={`14,${ys[0]} 42,${ys[1]} 70,${ys[2]}`} fill="none" stroke="var(--accent)" strokeWidth="2.4" />
        </svg>
        <span className="roman-sub">ML path #{path + 1}</span>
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
  const pts: string[] = ['6,22'];
  [3, 2, 1, 0].forEach((b, i) => {
    if ((word >> b) & 1) level = -level;
    const y = level > 0 ? 22 : 8;
    pts.push(`${6 + i * 20},${y}`, `${26 + i * 20},${y}`);
  });

  return (
    <SpecimenCell id={493} label="NRZI Polarity" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 30" width="88" height="28" aria-hidden="true">
          <polyline points={pts.join(' ')} fill="none" stroke="var(--ink)" strokeWidth="2" />
        </svg>
        <span className="roman-sub">bits {word.toString(2).padStart(4, '0')}</span>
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

  return (
    <SpecimenCell id={496} label="Bell Pair |Φ⁺⟩" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: pair === '11' ? 'var(--accent)' : 'var(--ink)' }} />
          <span className="num-main" style={{ fontSize: '1.3rem' }}>|{pair}⟩</span>
          <span style={{ width: 12, height: 12, borderRadius: '50%', background: pair === '11' ? 'var(--accent)' : 'var(--ink)' }} />
        </div>
        <span className="roman-sub">entangled</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 497. QUBIT SYNDROME ==================== */
export const Cell497QubitSyndrome: React.FC = () => {
  const [syndrome, setSyndrome] = useState(0); // 0..3
  const onStep = useCallback(() => setSyndrome(p => (p + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 497, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={497} label="Qubit Syndrome" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 16px)', gap: 4 }}>
          {[0, 1, 2, 3].map(i => (
            <span
              key={i}
              style={{
                width: 16,
                height: 16,
                borderRadius: 3,
                background: syndrome !== 0 && i === syndrome ? '#ef4444' : 'var(--green)'
              }}
            />
          ))}
        </div>
        <span className="roman-sub">{syndrome === 0 ? 'X-Z clean' : `fix Q${syndrome}`}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 498. FIBER BOUNCE ==================== */
export const Cell498FiberBounce: React.FC = () => {
  const [bounces, setBounces] = useState(4);
  const onStep = useCallback(() => setBounces(p => stepBoundedWalk(p, 2, 6)), []);
  const loop = useAutonomousLoop({ id: 498, interval: [1600, 2500], onStep });
  const step = 80 / bounces;
  const path = Array.from({ length: bounces + 1 }, (_, i) => `${6 + i * step},${i % 2 === 0 ? 6 : 26}`).join(' ');

  return (
    <SpecimenCell id={498} label="Fiber Bounce" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <line x1="4" y1="6" x2="88" y2="6" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="4" y1="26" x2="88" y2="26" stroke="var(--ink)" strokeWidth="1.5" />
          <polyline points={path} fill="none" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="roman-sub">{bounces} TIR hops</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 9px)', gap: 2 }}>
          {grid.map((v, i) => (
            <span key={i} style={{ width: 9, height: 9, borderRadius: 1, background: v ? 'var(--ink)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{oddCount % 2 === 0 ? 'EVEN' : 'ODD'}</span>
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
