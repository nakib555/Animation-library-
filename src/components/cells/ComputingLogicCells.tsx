import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
  randInt,
  toBinaryBits,
  stepWeightedSeries
} from '../../utils/numberMotion';

/* ==================== 164. LIFO STACK ==================== */
export const Cell164StackLIFO: React.FC = () => {
  const [items, setItems] = useState<number[]>([12, 34, 56]);

  const onStep = useCallback(() => {
    setItems(prev => {
      if (prev.length >= 4 || (prev.length > 1 && Math.random() < 0.45)) {
        return prev.slice(0, -1);
      }
      return [...prev, randInt(10, 99)];
    });
  }, []);

  const loop = useAutonomousLoop({ id: 164, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell
      id={164}
      label="Stack LIFO"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="stack-well">
        {items.map((n, idx) => (
          <div
            key={`${idx}-${n}`}
            className={`stack-brick${idx === items.length - 1 ? ' top' : ''}`}
          >
            {n}
          </div>
        ))}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 165. FIFO QUEUE ==================== */
export const Cell165QueueFIFO: React.FC = () => {
  const [queue, setQueue] = useState<number[]>([4, 9, 2]);

  const onStep = useCallback(() => {
    setQueue(prev => [...prev.slice(1), randInt(1, 9)]);
  }, []);

  const loop = useAutonomousLoop({ id: 165, interval: [1500, 2400], onStep });

  return (
    <SpecimenCell
      id={165}
      label="Queue FIFO"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="queue-row">
        {queue.map((n, i) => (
          <span key={i} className={`queue-box${i === 0 ? ' head' : ''}`}>
            {n}
          </span>
        ))}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 166. RING BUFFER WEDGES ==================== */
export const Cell166RingBuffer: React.FC = () => {
  const [head, setHead] = useState(2);

  const onStep = useCallback(() => {
    setHead(prev => (prev + 1) % 8);
  }, []);

  const loop = useAutonomousLoop({ id: 166, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell
      id={166}
      label="Ring Buffer"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg viewBox="0 0 80 80" width="70" height="70" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => {
          const a1 = (i / 8) * Math.PI * 2 - Math.PI / 2;
          const a2 = ((i + 0.72) / 8) * Math.PI * 2 - Math.PI / 2;
          const x1 = 40 + 26 * Math.cos(a1);
          const y1 = 40 + 26 * Math.sin(a1);
          const x2 = 40 + 26 * Math.cos(a2);
          const y2 = 40 + 26 * Math.sin(a2);
          const active = i === head;
          return (
            <path
              key={i}
              d={`M ${x1.toFixed(1)} ${y1.toFixed(1)} A 26 26 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`}
              fill="none"
              stroke={active ? 'var(--accent)' : 'var(--track)'}
              strokeWidth={active ? 8 : 6}
              strokeLinecap="round"
            />
          );
        })}
        <text x="40" y="44" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ink)">
          {head + 1}/8
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 167. BITSHIFT REGISTER TILES ==================== */
export const Cell167BitShift: React.FC = () => {
  const [val, setVal] = useState(4);

  const onStep = useCallback(() => {
    setVal(prev => (prev >= 16 ? 1 : prev * 2));
  }, []);

  const loop = useAutonomousLoop({ id: 167, interval: [1450, 2300], onStep });
  const bits = toBinaryBits(val, 5);

  return (
    <SpecimenCell
      id={167}
      label="Bitshift <<1"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 98 24" width="94" height="22" className="spec-svg" aria-hidden="true">
          {bits.map((b, i) => {
            const x = 4 + i * 18.5;
            return (
              <g key={i}>
                <rect x={x} y="2" width="16" height="20" rx="3" fill={b === 1 ? 'var(--accent)' : 'var(--track)'} stroke="var(--line)" strokeWidth="0.9" />
                <text x={x + 8} y="15.5" textAnchor="middle" fontSize="10" fontWeight="800" fontFamily="var(--font-mono)" fill={b === 1 ? 'var(--accent-ink)' : 'var(--muted)'}>
                  {b}
                </text>
              </g>
            );
          })}
        </svg>
        <span className="spec-readout">dec {val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 168. LOGIC GATE XOR ==================== */
export const Cell168LogicXOR: React.FC = () => {
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);

  const onStep = useCallback(() => {
    setA(randInt(0, 1));
    setB(randInt(0, 1));
  }, []);

  const loop = useAutonomousLoop({ id: 168, interval: [1650, 2600], onStep });
  const out = a ^ b;

  return (
    <SpecimenCell
      id={168}
      label="XOR Gate"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap" style={{ gap: 4 }}>
        <svg viewBox="0 0 94 40" width="90" height="36" aria-hidden="true">
          <line x1="6" y1="13" x2="26" y2="13" stroke={a ? 'var(--accent)' : 'var(--muted)'} strokeWidth="2" strokeLinecap="round" />
          <line x1="6" y1="27" x2="26" y2="27" stroke={b ? 'var(--accent)' : 'var(--muted)'} strokeWidth="2" strokeLinecap="round" />
          <path d="M 22 7 Q 28 20 22 33" fill="none" stroke="var(--ink)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 28 7 Q 34 20 28 33 Q 54 33 66 20 Q 54 7 28 7 Z" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.8" strokeLinejoin="round" />
          <line x1="66" y1="20" x2="88" y2="20" stroke={out ? 'var(--accent)' : 'var(--muted)'} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="84" cy="20" r="3" fill={out ? 'var(--accent)' : 'var(--track)'} />
        </svg>
        <div className="xor-wrap" style={{ fontSize: '0.82rem' }}>
          <span>{a} ⊕ {b} =</span>
          <strong style={{ color: out === 1 ? 'var(--accent)' : 'var(--muted)' }}>{out}</strong>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 169. HEX COLOR MOSAIC ==================== */
export const Cell169HashNibbles: React.FC = () => {
  const [seed, setSeed] = useState(41);

  const onStep = useCallback(() => {
    setSeed(prev => Math.max(12, Math.min(99, prev + randInt(-6, 6))));
  }, []);

  const loop = useAutonomousLoop({ id: 169, interval: [1800, 2850], onStep });
  const h1 = (seed * 43) % 360;
  const h2 = (h1 + 90) % 360;
  const hex = ((seed * 2654435761) >>> 16).toString(16).toUpperCase().padStart(4, '0');

  return (
    <SpecimenCell
      id={169}
      label="Hex Swatch"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-row" style={{ gap: 10 }}>
        <svg viewBox="0 0 38 38" width="36" height="36" className="spec-svg" aria-hidden="true">
          <rect x="2" y="2" width="16" height="16" rx="3" fill={`hsl(${h1}, 72%, 52%)`} />
          <rect x="20" y="2" width="16" height="16" rx="3" fill={`hsl(${h2}, 70%, 58%)`} />
          <rect x="2" y="20" width="16" height="16" rx="3" fill={`hsl(${(h1 + 180) % 360}, 65%, 48%)`} />
          <rect x="20" y="20" width="16" height="16" rx="3" fill={`hsl(${(h2 + 180) % 360}, 68%, 62%)`} />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md" style={{ fontFamily: 'var(--font-mono)' }}>#{hex}</span>
          <span className="spec-sub">16-bit RGB</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 170. ARRAY INDEX ==================== */
const ARR = [4, 7, 2, 9, 5];

export const Cell170ArrayIndex: React.FC = () => {
  const [idx, setIdx] = useState(1);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % ARR.length);
  }, []);

  const loop = useAutonomousLoop({ id: 170, interval: [1450, 2350], onStep });

  return (
    <SpecimenCell
      id={170}
      label="Array Cursor"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 98 28" width="94" height="26" className="spec-svg" aria-hidden="true">
          {ARR.map((n, i) => {
            const x = 4 + i * 18.5;
            const active = i === idx;
            return (
              <g key={i}>
                <rect x={x} y="6" width="16" height="18" rx="3" fill={active ? 'var(--accent)' : 'var(--track)'} stroke={active ? 'var(--ink)' : 'var(--line)'} strokeWidth="0.9" />
                <text x={x + 8} y="18.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fontFamily="var(--font-mono)" fill={active ? 'var(--accent-ink)' : 'var(--ink)'}>
                  {n}
                </text>
              </g>
            );
          })}
          <polygon points={`${12 + idx * 18.5},5 ${9 + idx * 18.5},1 ${15 + idx * 18.5},1`} fill="var(--accent)" />
        </svg>
        <span className="spec-sub">arr[{idx}] = {ARR[idx]}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 171. BINARY TREE ==================== */
export const Cell171BinaryTree: React.FC = () => {
  const [activeNode, setActiveNode] = useState(2);

  const onStep = useCallback(() => {
    setActiveNode(prev => (prev + 1) % 7);
  }, []);

  const loop = useAutonomousLoop({ id: 171, interval: [1500, 2400], onStep });
  const coords = [
    [45, 10],
    [25, 28],
    [65, 28],
    [14, 46],
    [35, 46],
    [55, 46],
    [76, 46]
  ];

  return (
    <SpecimenCell
      id={171}
      label="Tree Traverse"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 90 54" width="84" height="48" aria-hidden="true">
          <g stroke="var(--line)" strokeWidth="1.5">
            <line x1="45" y1="10" x2="25" y2="28" />
            <line x1="45" y1="10" x2="65" y2="28" />
            <line x1="25" y1="28" x2="14" y2="46" />
            <line x1="25" y1="28" x2="35" y2="46" />
            <line x1="65" y1="28" x2="55" y2="46" />
            <line x1="65" y1="28" x2="76" y2="46" />
          </g>
          {coords.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i === activeNode ? 5.2 : 3.8}
              fill={i === activeNode ? 'var(--accent)' : 'var(--ink)'}
            />
          ))}
        </svg>
        <span className="roman-sub">node #{activeNode + 1}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 172. PARALLEL THREAD LANES ==================== */
export const Cell172SegmentSpinner: React.FC = () => {
  const [lanes, setLanes] = useState([62, 34, 88, 51]);

  const onStep = useCallback(() => {
    setLanes(prev => stepWeightedSeries(prev, 20, 95, 14));
  }, []);

  const loop = useAutonomousLoop({ id: 172, interval: [1450, 2350], onStep });
  const activeCount = lanes.filter(v => v >= 50).length;

  return (
    <SpecimenCell
      id={172}
      label="Thread Lanes"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 92 32" width="88" height="28" className="spec-svg" aria-hidden="true">
          {lanes.map((w, i) => {
            const y = 4 + i * 7;
            const x = 8 + (Math.min(78, w) / 100) * 62;
            return (
              <g key={i}>
                <line x1="8" y1={y} x2="84" y2={y} stroke="var(--track)" strokeWidth="2.4" strokeLinecap="round" />
                <rect x={x.toFixed(1)} y={(y - 2.2).toFixed(1)} width="12" height="4.4" rx="2" fill={w >= 50 ? 'var(--accent)' : 'var(--ink)'} />
              </g>
            );
          })}
        </svg>
        <span className="spec-sub">{activeCount}/4 active</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 173. CPU CORES LOAD ==================== */
export const Cell173CPUCores: React.FC = () => {
  const [cores, setCores] = useState([42, 68, 55, 81]);

  const onStep = useCallback(() => {
    setCores(prev => stepWeightedSeries(prev, 18, 94, 14));
  }, []);

  const loop = useAutonomousLoop({ id: 173, interval: [1650, 2600], onStep });
  const avg = Math.round(cores.reduce((a, b) => a + b, 0) / 4);

  return (
    <SpecimenCell
      id={173}
      label="CPU 4-Core"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-row" style={{ gap: 10 }}>
        <svg viewBox="0 0 54 42" width="50" height="38" className="spec-svg" aria-hidden="true">
          {cores.map((c, i) => {
            const x = 6 + i * 11;
            const h = (c / 100) * 32;
            return (
              <g key={i}>
                <rect x={x} y="4" width="8" height="34" rx="2" fill="var(--track)" />
                <rect x={x} y={(38 - h).toFixed(1)} width="8" height={h.toFixed(1)} rx="2" fill={c > 75 ? 'var(--accent)' : 'var(--ink)'} />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{avg}%</span>
          <span className="spec-sub">4 cores</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 174. PACKET STREAM ==================== */
export const Cell174PacketStream: React.FC = () => {
  const [ok, setOk] = useState(99.4);
  const [tick, setTick] = useState(0);

  const onStep = useCallback(() => {
    setOk(prev => Number((Math.max(940, Math.min(999, Math.round(prev * 10) + randInt(-6, 6))) / 10).toFixed(1)));
    setTick(p => (p + 1) % 3);
  }, []);

  const loop = useAutonomousLoop({ id: 174, interval: [1750, 2800], onStep });

  return (
    <SpecimenCell
      id={174}
      label="Packet Stream"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 92 24" width="88" height="22" className="spec-svg" aria-hidden="true">
          <line x1="10" y1="12" x2="82" y2="12" stroke="var(--line)" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="4" y="6" width="8" height="12" rx="2" fill="var(--ink)" />
          <rect x="80" y="6" width="8" height="12" rx="2" fill="var(--green)" />
          {[0, 1, 2].map(i => (
            <circle key={i} cx={24 + ((i + tick) % 3) * 20} cy="12" r={i === 1 ? 3.5 : 2.6} fill={i === 1 ? 'var(--accent)' : 'var(--ink)'} />
          ))}
        </svg>
        <span className="spec-readout">{ok.toFixed(1)}% ok</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 175. CRC CHECKSUM ==================== */
export const Cell175CRCCheck: React.FC = () => {
  const [frame, setFrame] = useState(38);

  const onStep = useCallback(() => {
    setFrame(prev => (prev >= 99 ? 10 : prev + 1));
  }, []);

  const loop = useAutonomousLoop({ id: 175, interval: [1700, 2700], onStep });

  return (
    <SpecimenCell
      id={175}
      label="CRC Frame"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack is-compact">
        <div className="crc-badge">
          <span className="crc-ok">OK</span>
          <span className="num-main" style={{ fontSize: '1.22rem' }}>{frame}</span>
        </div>
        <svg viewBox="0 0 80 12" width="76" height="11" className="spec-svg" aria-hidden="true">
          {toBinaryBits(frame, 8).map((b, i) => (
            <rect
              key={i}
              x={4 + i * 9.2}
              y="2"
              width="7"
              height="7"
              rx="1.5"
              fill={i >= 6 ? 'var(--green)' : b ? 'var(--accent)' : 'var(--track)'}
            />
          ))}
        </svg>
      </div>
    </SpecimenCell>
  );
};
