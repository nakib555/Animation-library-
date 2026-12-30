import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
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
        <span className="num-main" style={{ position: 'absolute', color: 'var(--accent-2)', opacity: 0.72, transform: `translate(${-shift}px, -1px)`, transition: `transform ${0.32 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)` }} aria-hidden="true">{val}</span>
        <span className="num-main" style={{ position: 'absolute', color: 'var(--accent)', opacity: 0.72, transform: `translate(${shift}px, 1px)`, transition: `transform ${0.32 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)` }} aria-hidden="true">{val}</span>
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
      <div className="spec-stack">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: torn ? 8 : 2, transition: 'gap 0.25s ease' }}>
          <div
            style={{
              position: 'relative',
              padding: '6px 10px',
              background: 'var(--accent)',
              color: 'var(--accent-ink)',
              borderRadius: '6px 2px 2px 6px',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.88rem',
              fontWeight: 700,
              borderRight: '2px dashed var(--cell-bg)',
              boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.16)'
            }}
          >
            № {num}
          </div>
          <div
            style={{
              width: 18,
              height: 30,
              background: 'var(--dark-card)',
              color: 'var(--dark-card-ink)',
              borderRadius: '2px 6px 6px 2px',
              display: 'grid',
              placeItems: 'center',
              fontSize: '0.6rem',
              fontWeight: 800,
              fontFamily: 'var(--font-mono)',
              transform: torn ? 'rotate(14deg) translateY(3px)' : 'none',
              transition: 'transform 0.25s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
          >
            {num % 10}
          </div>
        </div>
        <span className="spec-sub">{torn ? 'perforated' : 'admit one'}</span>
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
      <div className="spec-stack">
        <div
          style={{
            position: 'relative',
            width: 78,
            height: 48,
            border: '1.5px solid var(--cell-border)',
            borderRadius: 6,
            background: 'var(--btn-bg)',
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
            boxShadow: '2px 2px 0 var(--line), 4px 4px 0 var(--track)'
          }}
        >
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: 8,
              top: 7,
              width: 18,
              height: 2,
              borderRadius: 1,
              background: 'var(--line)'
            }}
          />
          <span className="num-main" style={{ fontSize: '1.35rem' }}>{page}</span>
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              right: 0,
              bottom: 0,
              width: curl ? 24 : 13,
              height: curl ? 24 : 13,
              background: 'linear-gradient(315deg, var(--poster-bg) 48%, var(--accent) 52%)',
              boxShadow: '-1px -1px 3px rgba(0,0,0,0.14)',
              transition: 'width 0.22s ease, height 0.22s ease'
            }}
          />
        </div>
        <span className="spec-sub">folio {page}/48</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 80 40" width="78" height="36" aria-hidden="true">
          <rect x="2" y="2" width="76" height="36" rx="4" fill="var(--track)" fillOpacity="0.45" stroke="var(--line)" strokeWidth="1" />
          {Array.from({ length: 18 }, (_, i) => {
            const col = i % 6;
            const row = Math.floor(i / 6);
            const r = 1.1 + ((density / 100) * (1 - col * 0.12)) * 3.1;
            return (
              <circle
                key={i}
                cx={12 + col * 11.2}
                cy={8 + row * 12}
                r={Math.max(0.8, r)}
                fill={col < 3 ? 'var(--accent)' : 'var(--ink)'}
                style={{ transition: 'r 0.28s ease' }}
              />
            );
          })}
        </svg>
        <span className="spec-readout">{density} lpi</span>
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
      <div className="spec-stack">
        <div
          style={{
            position: 'relative',
            padding: '7px 16px',
            borderRadius: 8,
            background: 'var(--dark-card)',
            border: '1.5px dashed var(--accent-2)',
            overflow: 'hidden'
          }}
        >
          <span className="num-main" style={{ color: 'var(--accent-2)', fontSize: '1.55rem', letterSpacing: '0.12em' }}>{num}</span>
          <div aria-hidden="true" style={{ position: 'absolute', left: 0, right: 0, top: '50%', height: 2.5, background: 'var(--dark-card)' }} />
          <div aria-hidden="true" style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: 2, background: 'var(--dark-card)' }} />
        </div>
        <span className="spec-sub">cut bridge · 2px</span>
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
            background: 'linear-gradient(115deg, transparent 22%, var(--accent-soft) 50%, transparent 78%)',
            transform: `translateX(${gleam ? '100%' : '-100%'})`,
            transition: `transform ${0.65 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`,
            pointerEvents: 'none'
          }}
        />
        <span style={{ position: 'relative', fontFamily: 'var(--font-serif)', fontSize: '1.65rem', fontWeight: 700, color: 'var(--ink)' }}>{val}</span>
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
  const sunX = 44 - (hour - 12) * 5.2;

  return (
    <SpecimenCell id={211} label="Cast Gnomon" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <div style={{ position: 'relative', display: 'grid', placeItems: 'center', width: 92, height: 42 }}>
          <svg viewBox="0 0 92 42" width="90" height="40" className="spec-svg" style={{ position: 'absolute', inset: 0 }} aria-hidden="true">
            <line x1="8" y1="35" x2="84" y2="35" stroke="var(--line)" strokeWidth="1" />
            <circle cx={sunX.toFixed(1)} cy="8" r="3" fill="var(--accent-2)" />
            <line x1={sunX.toFixed(1)} y1="11" x2="46" y2="24" stroke="var(--accent-2)" strokeWidth="0.9" strokeDasharray="2 2" opacity="0.6" />
          </svg>
          <span className="num-main" style={{ position: 'absolute', fontSize: '1.42rem', color: 'var(--line)', transform: `translate(${dx}px, 5px) skewX(${-dx * 2}deg) scaleY(0.72)`, transition: 'transform 0.4s ease' }} aria-hidden="true">{hour}</span>
          <span className="num-main" style={{ position: 'relative', fontSize: '1.42rem' }}>{hour}</span>
        </div>
        <span className="spec-sub">{String(hour).padStart(2, '0')}:00 sun</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 84 44" width="80" height="40" aria-hidden="true">
          <circle cx="42" cy="22" r="19" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          {Array.from({ length: 11 }, (_, i) => (
            <line key={`a-${i}`} x1={8 + i * 6.8} y1="4" x2={8 + i * 6.8} y2="40" stroke="var(--ink)" strokeWidth="1.2" opacity="0.4" />
          ))}
          <g style={{ transform: `rotate(${deg}deg)`, transformOrigin: '42px 22px', transition: `transform ${0.4 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)` }}>
            {Array.from({ length: 11 }, (_, i) => (
              <line key={`b-${i}`} x1={8 + i * 6.8} y1="4" x2={8 + i * 6.8} y2="40" stroke="var(--accent)" strokeWidth="1.2" opacity="0.78" />
            ))}
          </g>
        </svg>
        <span className="spec-readout">{deg}°</span>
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
      <div className="spec-stack">
        <div className="spec-plate" style={{ padding: '4px 14px' }}>
          <span className="num-main" style={{ fontSize: '1.5rem', textShadow: shadows, transition: 'text-shadow 0.3s ease' }}>{depth}D</span>
        </div>
        <span className="spec-sub">z-depth · {depth}px</span>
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
      <div className="spec-stack">
        <div style={{ display: 'inline-flex', alignItems: 'center', filter: 'drop-shadow(0 3px 4px rgba(0,0,0,0.14))' }}>
          {String(num).split('').map((ch, i) => (
            <span
              key={i}
              style={{
                padding: '6px 8px',
                background: i % 2 === 0 ? 'var(--accent)' : 'var(--dark-card)',
                color: i % 2 === 0 ? 'var(--accent-ink)' : 'var(--dark-card-ink)',
                fontWeight: 800,
                fontSize: '1.18rem',
                fontVariantNumeric: 'tabular-nums',
                borderTop: '1px solid rgba(255,255,255,0.14)',
                borderBottom: '1px solid rgba(0,0,0,0.22)',
                transform: `skewY(${i % 2 === 0 ? -9 : 9}deg)`,
                transition: 'transform 0.28s ease'
              }}
            >
              {ch}
            </span>
          ))}
        </div>
        <span className="spec-sub">fold 3-ply</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 88 22" width="84" height="20" aria-hidden="true">
          <line x1="44" y1="2" x2="44" y2="20" stroke="var(--accent)" strokeWidth="1.3" strokeDasharray="2 2" />
          <path d="M 14 16 C 24 4, 64 4, 74 16" fill="none" stroke="var(--line)" strokeWidth="1.4" />
          <circle cx="14" cy="16" r="2.8" fill="var(--ink)" />
          <circle cx="74" cy="16" r="2.8" fill="var(--ink)" />
          <circle cx="44" cy="7" r="2.4" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.35rem', letterSpacing: '0.08em' }}>{PALINDROMES[idx]}</span>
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
      <div style={{ padding: '7px 14px', borderRadius: 8, background: 'var(--dark-card)', border: '1.5px solid var(--accent-2)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.08)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
        <div style={{ display: 'flex', gap: 5 }} aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => {
            const lit = (i + phase) % 2 === 0;
            return (
              <span
                key={i}
                style={{
                  width: 5.5,
                  height: 5.5,
                  borderRadius: '50%',
                  background: lit ? 'var(--accent-2)' : 'var(--muted)',
                  opacity: lit ? 1 : 0.38,
                  boxShadow: lit ? '0 0 6px var(--accent-2)' : 'none',
                  transition: 'opacity 0.2s ease'
                }}
              />
            );
          })}
        </div>
        <span className="num-main" style={{ color: 'var(--dark-card-ink)', fontSize: '1.25rem' }}>{count}</span>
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
  const [stepKey, setStepKey] = useState(0);
  const onStep = useCallback(() => {
    setNum(p => (p >= 9 ? 1 : p + 1));
    setStepKey(k => k + 1);
  }, []);
  const loop = useAutonomousLoop({ id: 219, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={219} label="Woodblock Chop" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg
          key={stepKey}
          viewBox="0 0 48 48"
          width="44"
          height="44"
          className={`spec-svg${stepKey > 0 ? ' woodblock-chop' : ''}`}
          aria-hidden="true"
        >
          <rect x="4" y="4" width="40" height="40" rx="5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.6" />
          <rect x="8.5" y="8.5" width="31" height="31" rx="2.5" fill="none" stroke="var(--accent-ink)" strokeOpacity="0.65" strokeWidth="1.2" strokeDasharray="12 2 14 2" />
          <line x1="12" y1="8.5" x2="12" y2="12" stroke="var(--accent)" strokeWidth="2.5" />
          <line x1="36" y1="36" x2="36" y2="39.5" stroke="var(--accent)" strokeWidth="2.5" />
          <text x="24" y="30" textAnchor="middle" fontSize="21" fontWeight="800" fontFamily="var(--font-serif)" fill="var(--accent-ink)">
            {num}
          </text>
        </svg>
        <span className="spec-sub">hanko № {num}</span>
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
          <line x1="50" y1="20" x2="82" y2={20 - spread} stroke="var(--accent)" strokeWidth="1.6" />
          <line x1="51" y1="22" x2="82" y2="22" stroke="var(--accent-2)" strokeWidth="1.6" />
          <line x1="52" y1="24" x2="82" y2={24 + spread} stroke="var(--green)" strokeWidth="1.6" />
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
        <text x="42" y="26" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--accent-ink)">{val}</text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 222. TILT SLATS ==================== */
export const Cell222TiltSlats: React.FC = () => {
  const [pct, setPct] = useState(60);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 15, 95)), [pct]);
  const loop = useAutonomousLoop({ id: 222, interval: [1850, 2900], onStep });
  const ang = Math.round((pct / 100) * 65 - 20);

  return (
    <SpecimenCell id={222} label="Tilt Slats" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 38 42" width="36" height="40" className="spec-svg" aria-hidden="true">
          <rect x="4" y="4" width="30" height="34" rx="2.5" fill="none" stroke="var(--line)" strokeWidth="1.2" />
          {[10, 17, 24, 31].map(cy => (
            <rect key={cy} x="8" y={cy - 1.5} width="22" height="3" rx="1.2" fill="var(--ink)" transform={`rotate(${ang} 19 ${cy})`} style={{ transition: 'transform 0.35s ease' }} />
          ))}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{pct}%</span>
          <span className="spec-sub">louver</span>
        </div>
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
      <svg viewBox="0 0 64 64" width="60" height="60" className="spec-svg" aria-hidden="true">
        <g style={{ transform: `rotate(${reeds}deg)`, transformOrigin: '32px 32px', transition: `transform ${0.42 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)` }}>
          <circle cx="32" cy="32" r="26" fill="var(--track)" stroke="var(--accent-2)" strokeWidth="4" strokeDasharray="2 2.4" />
          <circle cx="32" cy="32" r="21" fill="none" stroke="var(--line)" strokeWidth="1" />
        </g>
        <text x="32" y="36.5" textAnchor="middle" fontSize="13.5" fontWeight="800" fill="var(--ink)" fontFamily="var(--font-mono)">
          {cents}¢
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 224. ASCII BLOCK ==================== */
export const Cell224AsciiBlock: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const glyphs = [
    { label: '0', lines: ['###', '#.#', '###'] },
    { label: '1', lines: ['.#.', '.#.', '###'] },
    { label: '3', lines: ['###', '.##', '###'] },
    { label: '7', lines: ['###', '..#', '..#'] },
    { label: '4', lines: ['#.#', '###', '..#'] },
    { label: '8', lines: ['###', '###', '###'] }
  ];
  const onStep = useCallback(() => setIdx(p => (p + 1) % glyphs.length), [glyphs.length]);
  const loop = useAutonomousLoop({ id: 224, interval: [1650, 2550], onStep });
  const item = glyphs[idx % glyphs.length];

  return (
    <SpecimenCell id={224} label="ASCII Block" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <div
          style={{
            padding: '5px 12px',
            borderRadius: 6,
            background: 'var(--dark-card)',
            border: '1px solid var(--line)',
            boxShadow: 'var(--recess-shadow)'
          }}
        >
          <pre style={{ margin: 0, fontFamily: 'var(--font-mono)', fontSize: '0.78rem', lineHeight: 1.05, color: 'var(--accent)', fontWeight: 700 }}>{item.lines.join('\n')}</pre>
        </div>
        <span className="spec-sub">glyph {item.label} · 3×3</span>
      </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 54" width="38" height="48" className="spec-svg" aria-hidden="true">
          <path d="M 6 3 L 36 3 L 36 50 L 21 39 L 6 50 Z" fill="var(--accent)" />
          <path d="M 10 6 L 32 6 L 32 43 L 21 35 L 10 43 Z" fill="none" stroke="var(--accent-ink)" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="21" cy="10" r="2.2" fill="var(--cell-bg)" />
          <text x="21" y="29" textAnchor="middle" fontSize="14" fontWeight="800" fill="var(--accent-ink)" fontFamily="var(--font-serif)">
            {chap}
          </text>
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">Ch. {chap}</span>
          <span className="spec-sub">ribbon</span>
        </div>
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
      <div className="spec-row" style={{ gap: 8 }}>
        <svg viewBox="0 0 18 44" width="16" height="42" className="spec-svg" aria-hidden="true">
          <line x1="9" y1={16 - lead} x2="9" y2={28 + lead} stroke="var(--accent)" strokeWidth="1.3" />
          <line x1="5" y1={16 - lead} x2="13" y2={16 - lead} stroke="var(--accent)" strokeWidth="1.4" />
          <line x1="5" y1={28 + lead} x2="13" y2={28 + lead} stroke="var(--accent)" strokeWidth="1.4" />
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: `${lead}px`, transition: 'gap 0.35s ease' }}>
          <span style={{ fontWeight: 800, fontSize: '0.92rem', lineHeight: 1, color: 'var(--ink)' }}>100</span>
          <span style={{ fontWeight: 800, fontSize: '0.72rem', lineHeight: 1, color: 'var(--accent)', fontFamily: 'var(--font-mono)' }}>+{lead}pt</span>
          <span style={{ fontWeight: 800, fontSize: '0.92rem', lineHeight: 1, color: 'var(--ink)' }}>200</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 60 54" width="56" height="48" className="spec-svg" aria-hidden="true">
          <line x1="41" y1="39" x2="54" y2="50" stroke="var(--ink)" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="41" y1="39" x2="54" y2="50" stroke="var(--accent-2)" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="27" cy="25" r="20" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="2.4" />
          <circle cx="27" cy="25" r="16.5" fill="none" stroke="var(--line)" strokeWidth="0.8" strokeDasharray="2 2" />
          <g style={{ transformBox: 'fill-box', transformOrigin: 'center', transform: `scale(${scale})`, transition: `transform ${0.32 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)` }}>
            <text x="27" y="29.5" textAnchor="middle" fontSize="13.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--accent)">
              {mag}×
            </text>
          </g>
        </svg>
        <span className="spec-sub">diopter +{mag}</span>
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
      <div className="spec-stack">
        <div
          style={{
            position: 'relative',
            padding: '7px 18px',
            borderRadius: 7,
            background: 'var(--ink)',
            color: 'var(--cell-bg)',
            boxShadow: 'inset 0 0 0 1.5px var(--cell-bg), 0 0 0 1px var(--ink)'
          }}
        >
          <span aria-hidden="true" style={{ position: 'absolute', left: 5, top: 5, width: 4, height: 4, borderRadius: '50%', border: '1px solid var(--accent-2)' }} />
          <span aria-hidden="true" style={{ position: 'absolute', right: 5, bottom: 5, width: 4, height: 4, borderRadius: '50%', border: '1px solid var(--accent-2)' }} />
          <span style={{ fontSize: '1.48rem', fontWeight: 800, fontVariantNumeric: 'tabular-nums' }}>{val}</span>
        </div>
        <span className="spec-sub">knockout · plate</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 230. VARIABLE AXIS ==================== */
export const Cell230VariableAxis: React.FC = () => {
  const [axis, setAxis] = useState(110);
  const onStep = useCallback(() => setAxis(prev => stepBoundedWalk(prev, 65, 145)), []);
  const loop = useAutonomousLoop({ id: 230, interval: [1750, 2750], onStep });
  const ratioPct = Math.max(4, Math.min(100, Math.round(((axis - 60) / 90) * 100)));

  return (
    <SpecimenCell id={230} label="Variable Axis" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact" style={{ width: '88%' }}>
        <div style={{ border: '1px dashed var(--line)', borderRadius: 6, width: 82, height: 32, display: 'grid', placeItems: 'center', background: 'var(--control-track)' }}>
          <span className="num-main" style={{ fontSize: '1.38rem', display: 'inline-block', transform: `scaleX(${(axis / 100).toFixed(2)})`, transition: 'transform 0.38s cubic-bezier(0.22, 1, 0.36, 1)' }}>80</span>
        </div>
        <div className="spec-meter-wrap" aria-hidden="true">
          <div className="spec-meter-track">
            <div className="spec-meter-fill" style={{ width: `${ratioPct}%`, backgroundColor: 'var(--accent)' }} />
            <span className="spec-meter-target" style={{ left: '44%' }} />
          </div>
        </div>
        <span className="spec-sub">wdth {axis}%</span>
      </div>
    </SpecimenCell>
  );
};
