import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 201. ANAGLYPH 3D ==================== */
export const Cell201Anaglyph: React.FC = () => {
  const [val, setVal] = useState(38);
  const [shift, setShift] = useState(3);
  const onStep = useCallback(() => {
    setVal(p => stepBoundedWalk(p, 12, 96));
    setShift(prev => stepBoundedWalk(prev, 2, 6));
  }, []);
  const loop = useAutonomousLoop({ id: 201, interval: [1700, 2700], onStep });

  return (
    <SpecimenCell id={201} label="Anaglyph 3D" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ position: 'relative', display: 'grid', placeItems: 'center', width: 88, height: 48 }}>
        <span className="num-main" style={{ position: 'absolute', color: '#06b6d4', opacity: 0.72, transform: `translate(${-shift}px, -1px)`, transition: `transform ${0.32 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)` }} aria-hidden="true">{val}</span>
        <span className="num-main" style={{ position: 'absolute', color: '#ef4444', opacity: 0.72, transform: `translate(${shift}px, 1px)`, transition: `transform ${0.32 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)` }} aria-hidden="true">{val}</span>
        <span className="num-main" style={{ position: 'relative' }}>{val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 202. GUILLOCHÉ MINT ==================== */
export const Cell202Guilloche: React.FC = () => {
  const [val, setVal] = useState(50);
  const [rot, setRot] = useState(0);
  const onStep = useCallback(() => {
    setVal(p => stepBoundedWalk(p, 10, 99));
    setRot(r => r + 24);
  }, []);
  const loop = useAutonomousLoop({ id: 202, interval: [2000, 3100], onStep });

  return (
    <SpecimenCell id={202} label="Guilloché Mint" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <svg viewBox="0 0 80 80" width="74" height="74" aria-hidden="true">
        <g style={{ transform: `rotate(${rot}deg)`, transformOrigin: '40px 40px', transition: `transform ${0.55 * loop.speedMul}s ease` }}>
          {Array.from({ length: 12 }, (_, i) => (
            <ellipse key={i} cx="40" cy="40" rx="30" ry="12" fill="none" stroke="var(--accent)" strokeWidth="0.8" opacity="0.55" transform={`rotate(${i * 15} 40 40)`} />
          ))}
        </g>
        <circle cx="40" cy="40" r="15" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.2" />
        <text x="40" y="45" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--ink)">{val}</text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 203. TICKET STUB ==================== */
export const Cell203TicketStub: React.FC = () => {
  const [num, setNum] = useState(407);
  const [torn, setTorn] = useState(false);
  const timerRef = useRef<number | null>(null);
  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);
  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setTorn(true);
    setNum(p => p + randInt(1, 5));
    timerRef.current = window.setTimeout(() => {
      setTorn(false);
      timerRef.current = null;
    }, 320);
  }, []);
  const loop = useAutonomousLoop({ id: 203, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={203} label="Ticket Stub" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: torn ? 8 : 2, transition: 'gap 0.25s ease' }}>
        <div style={{ padding: '6px 10px', background: 'var(--accent)', color: '#fff', borderRadius: '6px 2px 2px 6px', fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 700, borderRight: '2px dashed var(--cell-bg)' }}>
          № {num}
        </div>
        <div style={{ width: 16, height: 30, background: 'var(--dark-card)', color: 'var(--dark-card-ink)', borderRadius: '2px 6px 6px 2px', display: 'grid', placeItems: 'center', fontSize: '0.58rem', fontFamily: 'var(--font-mono)', transform: torn ? 'rotate(12deg) translateY(3px)' : 'none', transition: 'transform 0.25s ease' }}>
          {num % 10}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 204. FLIPBOOK CORNER ==================== */
export const Cell204FlipbookCorner: React.FC = () => {
  const [page, setPage] = useState(14);
  const [curl, setCurl] = useState(false);
  const timerRef = useRef<number | null>(null);
  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);
  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setCurl(true);
    setPage(p => (p >= 48 ? 1 : p + 1));
    timerRef.current = window.setTimeout(() => {
      setCurl(false);
      timerRef.current = null;
    }, 260);
  }, []);
  const loop = useAutonomousLoop({ id: 204, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={204} label="Flipbook Corner" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ position: 'relative', width: 76, height: 52, border: '1.5px solid var(--cell-border)', borderRadius: 6, background: 'var(--btn-bg)', display: 'grid', placeItems: 'center', overflow: 'hidden', boxShadow: '2px 2px 0 var(--line)' }}>
        <span className="num-main" style={{ fontSize: '1.35rem' }}>{page}</span>
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            width: curl ? 24 : 14,
            height: curl ? 24 : 14,
            background: 'linear-gradient(315deg, var(--poster-bg) 48%, var(--accent) 52%)',
            transition: 'width 0.22s ease, height 0.22s ease'
          }}
        />
      </div>
    </SpecimenCell>
  );
};

/* ==================== 205. SLIT-SCAN BAND ==================== */
export const Cell205SlitScan: React.FC = () => {
  const [val, setVal] = useState(64);
  const [slitX, setSlitX] = useState(18);
  const clipId = `clip-205-${useId().replace(/:/g, '')}`;
  const onStep = useCallback(() => {
    setVal(p => stepBoundedWalk(p, 10, 99));
    setSlitX(p => (p > 55 ? 14 : p + 16));
  }, []);
  const loop = useAutonomousLoop({ id: 205, interval: [1700, 2600], onStep });

  return (
    <SpecimenCell id={205} label="Slit-Scan Band" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <svg viewBox="0 0 92 52" width="88" height="50" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <rect
              x="0"
              y="4"
              width="24"
              height="44"
              rx="3"
              style={{
                transform: `translateX(${slitX}px)`,
                transition: `transform ${0.38 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
              }}
            />
          </clipPath>
        </defs>
        <text x="46" y="34" textAnchor="middle" fontSize="24" fontWeight="800" fill="var(--line)">{val}</text>
        <rect
          x="0"
          y="4"
          width="24"
          height="44"
          rx="3"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1.2"
          style={{
            transform: `translateX(${slitX}px)`,
            transition: `transform ${0.38 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
          }}
        />
        <text x="46" y="34" textAnchor="middle" fontSize="24" fontWeight="800" fill="var(--accent)" clipPath={`url(#${clipId})`}>{val}</text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 206. HALFTONE RASTER ==================== */
export const Cell206Halftone: React.FC = () => {
  const [density, setDensity] = useState(65);
  const onStep = useCallback(() => setDensity(prev => stepBoundedWalk(prev, 25, 95)), []);
  const loop = useAutonomousLoop({ id: 206, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={206} label="Halftone Raster" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 76 38" width="74" height="36" aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            const r = 1.1 + ((density / 100) * (1 - col * 0.12)) * 3.1;
            return <circle key={i} cx={10 + col * 11} cy={7 + row * 12} r={Math.max(0.8, r)} fill={col < 3 ? 'var(--accent)' : 'var(--ink)'} />;
          })}
        </svg>
        <span className="gauge-val">{density} lpi</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 207. STENCIL SPRAY ==================== */
export const Cell207StencilSpray: React.FC = () => {
  const [num, setNum] = useState(82);
  const onStep = useCallback(() => setNum(p => stepBoundedWalk(p, 11, 98)), []);
  const loop = useAutonomousLoop({ id: 207, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={207} label="Stencil Spray" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ position: 'relative', padding: '7px 14px', borderRadius: 8, background: 'var(--dark-card)', border: '1px solid var(--line)', overflow: 'hidden' }}>
        <span className="num-main" style={{ color: 'var(--accent-2)', letterSpacing: '0.1em' }}>{num}</span>
        <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 2, background: 'var(--dark-card)' }} />
      </div>
    </SpecimenCell>
  );
};

/* ==================== 208. TRILON LOUVER ==================== */
export const Cell208Trilon: React.FC = () => {
  const [face, setFace] = useState(0);
  const faces = [108, 256, 512];
  const onStep = useCallback(() => setFace(p => (p + 1) % faces.length), []);
  const loop = useAutonomousLoop({ id: 208, interval: [1900, 2900], onStep });

  return (
    <SpecimenCell id={208} label="Trilon Louver" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ display: 'inline-flex', gap: 4, perspective: 260 }}>
        {String(faces[face]).split('').map((d, i) => (
          <div
            key={`${i}-${face}`}
            style={{
              width: 22,
              height: 38,
              borderRadius: 4,
              background: 'var(--track)',
              border: '1px solid var(--cell-border)',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 800,
              color: i === 1 ? 'var(--accent)' : 'var(--ink)',
              transform: `rotateX(${face % 2 === 0 ? 0 : 360}deg)`,
              transition: `transform ${0.42 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1) ${i * 55}ms`,
              backfaceVisibility: 'visible'
            }}
          >
            {d}
          </div>
        ))}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 209. FOIL EMBOSS ==================== */
export const Cell209FoilEmboss: React.FC = () => {
  const [val, setVal] = useState(75);
  const [gleam, setGleam] = useState(false);
  const onStep = useCallback(() => {
    setVal(p => stepBoundedWalk(p, 15, 95));
    setGleam(g => !g);
  }, []);
  const loop = useAutonomousLoop({ id: 209, interval: [1950, 3000], onStep });

  return (
    <SpecimenCell id={209} label="Foil Emboss" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ position: 'relative', padding: '8px 16px', borderRadius: 10, border: '1.5px solid var(--accent-2)', background: 'var(--track)', overflow: 'hidden' }}>
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(115deg, transparent 22%, rgba(234,179,8,0.44) 50%, transparent 78%)',
            transform: `translateX(${gleam ? '100%' : '-100%'})`,
            transition: `transform ${0.65 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`,
            pointerEvents: 'none'
          }}
        />
        <span style={{ position: 'relative', fontFamily: 'var(--font-serif)', fontSize: '1.65rem', fontWeight: 700, color: 'var(--ink)', textShadow: '0 1px 0 rgba(255,255,255,0.3)' }}>{val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 210. INK CAPILLARY ==================== */
export const Cell210InkCapillary: React.FC = () => {
  const [drops, setDrops] = useState(4);
  const onStep = useCallback(() => setDrops(p => (p >= 9 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 210, interval: [1650, 2600], onStep });
  const ringScale = Number(((8 + drops * 2.1) / 20).toFixed(3));
  const coreScale = Number(((5 + drops * 1.1) / 14).toFixed(3));

  return (
    <SpecimenCell id={210} label="Ink Capillary" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <svg viewBox="0 0 80 60" width="76" height="56" aria-hidden="true">
        <circle
          cx="40"
          cy="30"
          r="20"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            transform: `scale(${ringScale})`,
            transition: `transform ${0.38 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
          }}
        />
        <circle
          cx="40"
          cy="30"
          r="14"
          fill="var(--ink)"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            transform: `scale(${coreScale})`,
            transition: `transform ${0.38 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
          }}
        />
        <text x="40" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--cell-bg)">{drops}</text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 211. CAST GNOMON ==================== */
export const Cell211CastGnomon: React.FC = () => {
  const [hour, setHour] = useState(14);
  const onStep = useCallback(() => setHour(p => (p >= 18 ? 8 : p + 2)), []);
  const loop = useAutonomousLoop({ id: 211, interval: [1850, 2850], onStep });
  const dx = (hour - 12) * 2.8;

  return (
    <SpecimenCell id={211} label="Cast Gnomon" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ position: 'relative', display: 'grid', placeItems: 'center', height: 50 }}>
        <span className="num-main" style={{ position: 'absolute', color: 'var(--line)', transform: `translate(${dx}px, 5px) skewX(${-dx * 2}deg) scaleY(0.75)`, transition: 'transform 0.4s ease' }} aria-hidden="true">{hour}</span>
        <span className="num-main" style={{ position: 'relative' }}>{hour}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 212. MOIRÉ GRATING ==================== */
export const Cell212MoireGrating: React.FC = () => {
  const [deg, setDeg] = useState(6);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, 3, 18)), []);
  const loop = useAutonomousLoop({ id: 212, interval: [1900, 2950], onStep });

  return (
    <SpecimenCell id={212} label="Moiré Grating" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 42" width="78" height="40" aria-hidden="true">
          {Array.from({ length: 11 }, (_, i) => (
            <line key={`a-${i}`} x1={6 + i * 6.8} y1="4" x2={6 + i * 6.8} y2="38" stroke="var(--ink)" strokeWidth="1.2" opacity="0.45" />
          ))}
          <g style={{ transform: `rotate(${deg}deg)`, transformOrigin: '40px 21px', transition: `transform ${0.4 * loop.speedMul}s ease` }}>
            {Array.from({ length: 11 }, (_, i) => (
              <line key={`b-${i}`} x1={6 + i * 6.8} y1="4" x2={6 + i * 6.8} y2="38" stroke="var(--accent)" strokeWidth="1.2" opacity="0.7" />
            ))}
          </g>
        </svg>
        <span className="gauge-val">{deg}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 213. ISO EXTRUSION ==================== */
export const Cell213IsoExtrusion: React.FC = () => {
  const [depth, setDepth] = useState(6);
  const onStep = useCallback(() => setDepth(p => stepBoundedWalk(p, 2, 10)), []);
  const loop = useAutonomousLoop({ id: 213, interval: [1850, 2950], onStep });
  const shadows = Array.from({ length: depth }, (_, i) => `${i + 1}px ${i + 1}px 0 var(--accent)`).join(', ');

  return (
    <SpecimenCell id={213} label="Iso Extrusion" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ textShadow: shadows, transition: 'text-shadow 0.3s ease' }}>{depth}D</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 214. PLEATED RIBBON ==================== */
export const Cell214PleatedRibbon: React.FC = () => {
  const [num, setNum] = useState(314);
  const onStep = useCallback(() => setNum(p => stepBoundedWalk(p, 100, 999)), []);
  const loop = useAutonomousLoop({ id: 214, interval: [1950, 3050], onStep });

  return (
    <SpecimenCell id={214} label="Pleated Ribbon" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ display: 'inline-flex', alignItems: 'center' }}>
        {String(num).split('').map((ch, i) => (
          <span key={i} style={{ padding: '6px 7px', background: i % 2 === 0 ? 'var(--accent)' : 'var(--dark-card)', color: '#fff', fontWeight: 800, fontSize: '1.15rem', transform: `skewY(${i % 2 === 0 ? -8 : 8}deg)` }}>{ch}</span>
        ))}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 215. PALINDROME PAIR ==================== */
const PALINDROMES = [101, 212, 343, 585, 707, 868, 929];
export const Cell215Palindrome: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(p => (p + 1) % PALINDROMES.length), []);
  const loop = useAutonomousLoop({ id: 215, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={215} label="Palindrome Pair" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
        <span className="num-main" style={{ fontSize: '1.45rem' }}>{PALINDROMES[idx]}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.68rem', color: 'var(--accent)', letterSpacing: '0.12em' }}>↔ SYM</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 216. TYPE SLUG ARM ==================== */
export const Cell216TypeSlugArm: React.FC = () => {
  const [key, setKey] = useState(9);
  const [striking, setStriking] = useState(false);
  const timerRef = useRef<number | null>(null);
  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);
  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setStriking(true);
    setKey(p => (p + 1) % 10);
    timerRef.current = window.setTimeout(() => {
      setStriking(false);
      timerRef.current = null;
    }, 220);
  }, []);
  const loop = useAutonomousLoop({ id: 216, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={216} label="Type Slug Arm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <svg viewBox="0 0 80 56" width="76" height="52" aria-hidden="true">
        <line x1="12" y1="16" x2="68" y2="16" stroke="var(--ink)" strokeWidth="2" />
        <g
          style={{
            transformOrigin: '40px 52px',
            transform: `rotate(${striking ? 0 : -56}deg)`,
            transition: `transform ${0.18 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
          }}
        >
          <line x1="40" y1="52" x2="40" y2="20" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" />
        </g>
        <text x="40" y="13" textAnchor="middle" fontSize="13" fontWeight="800" fill="var(--ink)">{key}</text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 217. MARQUEE BULBS ==================== */
export const Cell217MarqueeBulbs: React.FC = () => {
  const [phase, setPhase] = useState(0);
  const [count, setCount] = useState(24);
  const onStep = useCallback(() => {
    setPhase(p => (p + 1) % 2);
    setCount(p => stepBoundedWalk(p, 10, 99));
  }, []);
  const loop = useAutonomousLoop({ id: 217, interval: [1100, 1800], onStep });

  return (
    <SpecimenCell id={217} label="Marquee Bulbs" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ padding: '7px 14px', borderRadius: 8, background: 'var(--dark-card)', border: '1px solid var(--line)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <div style={{ display: 'flex', gap: 4 }} aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} style={{ width: 5, height: 5, borderRadius: '50%', background: (i + phase) % 2 === 0 ? 'var(--accent-2)' : 'var(--muted)' }} />
          ))}
        </div>
        <span className="num-main" style={{ color: '#fff', fontSize: '1.25rem' }}>{count}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 218. LASER ETCH ==================== */
export const Cell218LaserEtch: React.FC = () => {
  const [val, setVal] = useState(88);
  const [dash, setDash] = useState(0);
  const timerRef = useRef<number | null>(null);
  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);
  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setDash(140);
    setVal(p => stepBoundedWalk(p, 10, 99));
    timerRef.current = window.setTimeout(() => {
      setDash(0);
      timerRef.current = null;
    }, 60);
  }, []);
  const loop = useAutonomousLoop({ id: 218, interval: [2000, 3100], onStep });

  return (
    <SpecimenCell id={218} label="Laser Etch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <svg viewBox="0 0 88 50" width="84" height="46" aria-hidden="true">
        <text x="44" y="34" textAnchor="middle" fontSize="26" fontWeight="800" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="140" strokeDashoffset={dash} style={{ transition: `stroke-dashoffset ${0.55 * loop.speedMul}s ease` }}>
          {val}
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 219. WOODBLOCK CHOP ==================== */
export const Cell219WoodblockChop: React.FC = () => {
  const [num, setNum] = useState(5);
  const onStep = useCallback(() => setNum(p => (p >= 9 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 219, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={219} label="Woodblock Chop" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ width: 46, height: 46, borderRadius: 6, background: 'var(--accent)', color: '#fff', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-serif)', fontSize: '1.5rem', fontWeight: 700, border: '2px solid var(--ink)', boxShadow: 'inset 0 0 0 2px var(--accent)' }}>
        {num}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 220. PRISM DISPERSION ==================== */
export const Cell220PrismDispersion: React.FC = () => {
  const [idx, setIdx] = useState(1.52);
  const onStep = useCallback(() => setIdx(prev => Number((stepBoundedWalk(Math.round(prev * 100), 133, 178) / 100).toFixed(2))), []);
  const loop = useAutonomousLoop({ id: 220, interval: [1900, 3000], onStep });
  const spread = (idx - 1.3) * 28;

  return (
    <SpecimenCell id={220} label="Prism Dispersion" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 42" width="84" height="38" aria-hidden="true">
          <line x1="6" y1="22" x2="36" y2="20" stroke="var(--ink)" strokeWidth="2" />
          <polygon points="32,34 44,8 56,34" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="50" y1="20" x2="82" y2={20 - spread} stroke="#ef4444" strokeWidth="1.6" />
          <line x1="51" y1="22" x2="82" y2="22" stroke="#eab308" strokeWidth="1.6" />
          <line x1="52" y1="24" x2="82" y2={24 + spread} stroke="#3b82f6" strokeWidth="1.6" />
        </svg>
        <span className="gauge-val">n = {idx.toFixed(2)}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 221. METABALL MERGE ==================== */
export const Cell221Metaball: React.FC = () => {
  const [merged, setMerged] = useState(false);
  const [val, setVal] = useState(2);
  const onStep = useCallback(() => {
    setMerged(m => !m);
    setVal(p => (p === 2 ? 1 : 2));
  }, []);
  const loop = useAutonomousLoop({ id: 221, interval: [1700, 2650], onStep });

  return (
    <SpecimenCell id={221} label="Metaball Merge" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <svg viewBox="0 0 84 44" width="80" height="42" aria-hidden="true">
        <circle
          cx="24"
          cy="22"
          r="14"
          fill="var(--accent)"
          opacity="0.85"
          style={{
            transform: `translateX(${merged ? 14 : 0}px)`,
            transition: `transform ${0.42 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
          }}
        />
        <circle
          cx="60"
          cy="22"
          r="14"
          fill="var(--ink)"
          opacity="0.85"
          style={{
            transform: `translateX(${merged ? -14 : 0}px)`,
            transition: `transform ${0.42 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
          }}
        />
        <text x="42" y="26" textAnchor="middle" fontSize="11" fontWeight="800" fill="#fff">{val}</text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 222. TILT SLATS ==================== */
export const Cell222TiltSlats: React.FC = () => {
  const [pct, setPct] = useState(60);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 15, 95)), [pct]);
  const loop = useAutonomousLoop({ id: 222, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={222} label="Tilt Slats" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }} aria-hidden="true">
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} style={{ width: 26, height: 4, borderRadius: 2, background: 'var(--ink)', transform: `rotate(${Math.round((pct / 100) * 65 - 20)}deg)`, transition: 'transform 0.35s ease' }} />
          ))}
        </div>
        <span className="num-main" style={{ fontSize: '1.25rem' }}>{pct}%</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 223. REEDED COIN EDGE ==================== */
export const Cell223CoinEdge: React.FC = () => {
  const [cents, setCents] = useState(25);
  const [reeds, setReeds] = useState(0);
  const onStep = useCallback(() => {
    const coins = [5, 10, 25, 50];
    setCents(c => coins[(coins.indexOf(c) + 1) % coins.length]);
    setReeds(r => r + 8);
  }, []);
  const loop = useAutonomousLoop({ id: 223, interval: [1750, 2800], onStep });

  return (
    <SpecimenCell id={223} label="Reeded Coin Edge" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ width: 52, height: 52, borderRadius: '50%', border: '3px dotted var(--accent-2)', background: 'var(--track)', display: 'grid', placeItems: 'center', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.95rem', boxShadow: `0 ${reeds % 16 === 0 ? 3 : 1}px 0 var(--accent-2)` }}>
        {cents}¢
      </div>
    </SpecimenCell>
  );
};

/* ==================== 224. ASCII BLOCK ==================== */
export const Cell224AsciiBlock: React.FC = () => {
  const [d, setD] = useState(7);
  const glyphs = ['###\n#.#\n###', '.#.\n.#.\n###', '###\n.##\n###', '###\n..#\n..#', '#.#\n###\n..#', '###\n###\n###'];
  const onStep = useCallback(() => setD(p => (p + 1) % glyphs.length), [glyphs.length]);
  const loop = useAutonomousLoop({ id: 224, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={224} label="ASCII Block" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.78rem', lineHeight: 1.05, color: 'var(--accent)', fontWeight: 700 }}>{glyphs[d % glyphs.length]}</pre>
    </SpecimenCell>
  );
};

/* ==================== 225. ORBITAL TEXTPATH ==================== */
export const Cell225OrbitalTextpath: React.FC = () => {
  const [num, setNum] = useState(12);
  const [rot, setRot] = useState(0);
  const pathId = `path-225-${useId().replace(/:/g, '')}`;
  const onStep = useCallback(() => {
    setNum(p => (p >= 99 ? 10 : p + 7));
    setRot(r => r + 40);
  }, []);
  const loop = useAutonomousLoop({ id: 225, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={225} label="Orbital Textpath" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <svg viewBox="0 0 80 80" width="72" height="72" aria-hidden="true">
        <defs>
          <path id={pathId} d="M 40,40 m -26,0 a 26,26 0 1,1 52,0 a 26,26 0 1,1 -52,0" />
        </defs>
        <g style={{ transform: `rotate(${rot}deg)`, transformOrigin: '40px 40px', transition: `transform ${0.55 * loop.speedMul}s ease` }}>
          <text fontSize="8.5" fontWeight="700" fill="var(--muted)" letterSpacing="2">
            <textPath href={`#${pathId}`}>{`${num} · ${num} · ${num} · ${num} ·`}</textPath>
          </text>
        </g>
        <text x="40" y="45" textAnchor="middle" fontSize="15" fontWeight="800" fill="var(--ink)">{num}</text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 226. BOOKMARK SEAL ==================== */
export const Cell226BookmarkSeal: React.FC = () => {
  const [chap, setChap] = useState(4);
  const onStep = useCallback(() => setChap(p => (p >= 12 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 226, interval: [1800, 2800], onStep });

  return (
    <SpecimenCell id={226} label="Bookmark Seal" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ width: 42, height: 56, background: 'var(--accent)', color: '#fff', clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)', display: 'grid', placeItems: 'center', paddingBottom: 8, fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.15rem' }}>
        {chap}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 227. LINE LEAD STACK ==================== */
export const Cell227LineLeadStack: React.FC = () => {
  const [lead, setLead] = useState(4);
  const onStep = useCallback(() => setLead(p => stepBoundedWalk(p, 1, 10)), []);
  const loop = useAutonomousLoop({ id: 227, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={227} label="Line Lead Stack" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: `${lead}px`, transition: 'gap 0.35s ease' }}>
        <span style={{ fontWeight: 800, fontSize: '0.95rem', lineHeight: 1, color: 'var(--ink)' }}>100</span>
        <span style={{ fontWeight: 800, fontSize: '0.95rem', lineHeight: 1, color: 'var(--accent)' }}>+{lead}pt</span>
        <span style={{ fontWeight: 800, fontSize: '0.95rem', lineHeight: 1, color: 'var(--ink)' }}>200</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 228. OPTICAL LOUPE ==================== */
export const Cell228OpticalLoupe: React.FC = () => {
  const [mag, setMag] = useState(4);
  const onStep = useCallback(() => setMag(p => (p >= 8 ? 2 : p + 2)), []);
  const loop = useAutonomousLoop({ id: 228, interval: [1850, 2900], onStep });
  const scale = Number((0.72 + (mag / 8) * 0.42).toFixed(3));

  return (
    <SpecimenCell id={228} label="Optical Loupe" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <div style={{ width: 46, height: 46, borderRadius: '50%', border: '2.5px solid var(--ink)', background: 'var(--accent-soft)', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
          <span
            style={{
              display: 'inline-block',
              fontWeight: 800,
              fontSize: '1.05rem',
              color: 'var(--accent)',
              transform: `scale(${scale})`,
              transition: `transform ${0.32 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          >
            {mag}×
          </span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 229. NEGATIVE CUTOUT ==================== */
export const Cell229NegativeCutout: React.FC = () => {
  const [val, setVal] = useState(45);
  const onStep = useCallback(() => setVal(p => stepBoundedWalk(p, 10, 99)), []);
  const loop = useAutonomousLoop({ id: 229, interval: [1800, 2800], onStep });

  return (
    <SpecimenCell id={229} label="Negative Cutout" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ padding: '7px 16px', borderRadius: 8, background: 'var(--ink)', color: 'var(--cell-bg)' }}>
        <span style={{ fontSize: '1.55rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>{val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 230. VARIABLE AXIS ==================== */
export const Cell230VariableAxis: React.FC = () => {
  const [axis, setAxis] = useState(110);
  const onStep = useCallback(() => setAxis(prev => stepBoundedWalk(prev, 65, 145)), []);
  const loop = useAutonomousLoop({ id: 230, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={230} label="Variable Axis" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ display: 'inline-block', transform: `scaleX(${(axis / 100).toFixed(2)})`, transition: 'transform 0.38s ease' }}>80</span>
        <span className="roman-sub">wdth {axis}%</span>
      </div>
    </SpecimenCell>
  );
};
