import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 261. GOLDEN SPIRAL ==================== */
export const Cell261GoldenSpiral: React.FC = () => {
  const fibs = [1, 2, 3, 5, 8, 13, 21];
  const [idx, setIdx] = useState(4);
  const onStep = useCallback(() => setIdx(p => (p + 1) % fibs.length), []);
  const loop = useAutonomousLoop({ id: 261, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={261} label="Golden Spiral" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 50" width="76" height="46" aria-hidden="true">
          <rect x="6" y="4" width="68" height="42" fill="none" stroke="var(--line)" strokeWidth="1.2" />
          <line x1="48" y1="4" x2="48" y2="46" stroke="var(--line)" strokeWidth="1" />
          <path d="M 6 46 A 42 42 0 0 1 48 4 A 26 26 0 0 1 74 30 A 16 16 0 0 1 58 46" fill="none" stroke="var(--accent)" strokeWidth="2.2" />
        </svg>
        <span className="gauge-val">F = {fibs[idx]}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 262. TRUSS GIRDER ==================== */
export const Cell262TrussGirder: React.FC = () => {
  const [kn, setKn] = useState(48);
  const onStep = useCallback(() => setKn(prev => stepBoundedWalk(prev, 18, 95)), []);
  const loop = useAutonomousLoop({ id: 262, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={262} label="Truss Girder" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <polyline points="6,28 22,6 38,28 54,6 70,28 86,6" fill="none" stroke="var(--accent)" strokeWidth="1.8" />
          <line x1="6" y1="28" x2="86" y2="28" stroke="var(--ink)" strokeWidth="2" />
          <line x1="22" y1="6" x2="86" y2="6" stroke="var(--ink)" strokeWidth="2" />
        </svg>
        <span className="gauge-val">{kn} kN</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 263. CATENARY ARCH ==================== */
export const Cell263CatenaryArch: React.FC = () => {
  const [span, setSpan] = useState(32);
  const onStep = useCallback(() => setSpan(prev => stepBoundedWalk(prev, 16, 48)), []);
  const loop = useAutonomousLoop({ id: 263, interval: [1850, 2950], onStep });
  const sag = Math.round(42 - (span / 50) * 28);

  return (
    <SpecimenCell id={263} label="Catenary Arch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 42" width="80" height="38" aria-hidden="true">
          <path d={`M 8 36 Q 42 ${sag} 76 36`} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="4" y1="36" x2="80" y2="36" stroke="var(--line)" strokeWidth="1.4" />
        </svg>
        <span className="gauge-val">{span} m</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 264. GEODESIC STRUTS ==================== */
export const Cell264GeodesicStruts: React.FC = () => {
  const freqs = [2, 3, 4, 5];
  const [idx, setIdx] = useState(1);
  const onStep = useCallback(() => setIdx(p => (p + 1) % freqs.length), []);
  const loop = useAutonomousLoop({ id: 264, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={264} label="Geodesic Struts" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 42" width="76" height="38" aria-hidden="true">
          <path d="M 10 36 A 30 28 0 0 1 70 36 Z" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.6" />
          <polyline points="10,36 28,14 40,36 52,14 70,36" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
        </svg>
        <span className="gauge-val">{freqs[idx]}V dome</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 265. CAD DIMENSION ==================== */
export const Cell265CadDimension: React.FC = () => {
  const [mm, setMm] = useState(180);
  const onStep = useCallback(() => setMm(prev => stepBoundedWalk(prev, 60, 320)), []);
  const loop = useAutonomousLoop({ id: 265, interval: [1750, 2750], onStep });
  const w = Math.round(32 + (mm / 320) * 44);

  return (
    <SpecimenCell id={265} label="CAD Dimension" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 32" width="84" height="30" aria-hidden="true">
          <line x1={44 - w / 2} y1="6" x2={44 - w / 2} y2="26" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1={44 + w / 2} y1="6" x2={44 + w / 2} y2="26" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1={44 - w / 2} y1="16" x2={44 + w / 2} y2="16" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="gauge-val">{mm} mm</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 266. TOPO CONTOURS ==================== */
export const Cell266TopoContours: React.FC = () => {
  const [elev, setElev] = useState(420);
  const onStep = useCallback(() => setElev(prev => stepBoundedWalk(Math.round(prev / 10), 15, 88) * 10), []);
  const loop = useAutonomousLoop({ id: 266, interval: [1900, 3000], onStep });

  return (
    <SpecimenCell id={266} label="Topo Contours" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 46" width="76" height="42" aria-hidden="true">
          <ellipse cx="40" cy="23" rx="32" ry="18" fill="none" stroke="var(--line)" strokeWidth="1.3" />
          <ellipse cx="42" cy="23" rx="22" ry="12" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
          <ellipse cx="44" cy="22" rx="11" ry="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
        </svg>
        <span className="gauge-val">{elev} m</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 267. PHYLLOTAXIS SEED ==================== */
export const Cell267Phyllotaxis: React.FC = () => {
  const [seeds, setSeeds] = useState(21);
  const onStep = useCallback(() => setSeeds(p => (p >= 34 ? 8 : p + 5)), []);
  const loop = useAutonomousLoop({ id: 267, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={267} label="Phyllotaxis Seed" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 64 52" width="60" height="48" aria-hidden="true">
          {Array.from({ length: seeds }, (_, i) => {
            const ang = i * 2.39996;
            const r = 3.6 * Math.sqrt(i + 1);
            return <circle key={i} cx={(32 + r * Math.cos(ang)).toFixed(1)} cy={(26 + r * Math.sin(ang)).toFixed(1)} r="1.8" fill={i % 3 === 0 ? 'var(--accent)' : 'var(--ink)'} />;
          })}
        </svg>
        <span className="roman-sub">{seeds} florets</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 268. CANTILEVER BEND ==================== */
export const Cell268CantileverBend: React.FC = () => {
  const [mm, setMm] = useState(14);
  const onStep = useCallback(() => setMm(prev => stepBoundedWalk(prev, 4, 24)), []);
  const loop = useAutonomousLoop({ id: 268, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={268} label="Cantilever Bend" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 42" width="80" height="38" aria-hidden="true">
          <rect x="6" y="6" width="8" height="30" fill="var(--ink)" rx="2" />
          <path d={`M 14 14 Q 46 14 76 ${14 + mm * 0.8}`} fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span className="gauge-val">δ {mm} mm</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 269. SPIRAL TREADS ==================== */
export const Cell269SpiralTreads: React.FC = () => {
  const [treads, setTreads] = useState(8);
  const onStep = useCallback(() => setTreads(p => (p >= 12 ? 4 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 269, interval: [1650, 2650], onStep });

  return (
    <SpecimenCell id={269} label="Spiral Treads" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 56 56" width="50" height="50" aria-hidden="true">
          {Array.from({ length: treads }, (_, i) => {
            const ang = (i * 30 * Math.PI) / 180;
            return <line key={i} x1="28" y1="28" x2={28 + 22 * Math.cos(ang)} y2={28 + 22 * Math.sin(ang)} stroke={i === treads - 1 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="2.2" />;
          })}
          <circle cx="28" cy="28" r="5" fill="var(--accent)" />
        </svg>
        <span className="roman-sub">{treads} steps</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 270. BRICK COURSES ==================== */
export const Cell270BrickCourses: React.FC = () => {
  const [rows, setRows] = useState(3);
  const onStep = useCallback(() => setRows(p => (p >= 5 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 270, interval: [1650, 2650], onStep });

  return (
    <SpecimenCell id={270} label="Brick Courses" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 2, height: 40 }} aria-hidden="true">
          {Array.from({ length: rows }, (_, r) => (
            <div key={r} style={{ display: 'flex', gap: 2, marginLeft: r % 2 === 1 ? 6 : 0 }}>
              <span style={{ width: 16, height: 6, borderRadius: 1, background: r === rows - 1 ? 'var(--accent)' : 'var(--ink)' }} />
              <span style={{ width: 16, height: 6, borderRadius: 1, background: r === rows - 1 ? 'var(--accent)' : 'var(--ink)' }} />
              <span style={{ width: 16, height: 6, borderRadius: 1, background: r === rows - 1 ? 'var(--accent)' : 'var(--ink)' }} />
            </div>
          ))}
        </div>
        <span className="roman-sub">{rows} courses</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 271. MÖBIUS TWIST ==================== */
export const Cell271MobiusTwist: React.FC = () => {
  const [twists, setTwists] = useState(1);
  const onStep = useCallback(() => setTwists(p => (p >= 5 ? 1 : p + 2)), []);
  const loop = useAutonomousLoop({ id: 271, interval: [1900, 2950], onStep });

  return (
    <SpecimenCell id={271} label="Möbius Twist" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 42" width="80" height="38" aria-hidden="true">
          <path d="M 12 21 C 12 6, 38 6, 42 21 C 46 36, 72 36, 72 21 C 72 6, 46 6, 42 21 C 38 36, 12 36, 12 21 Z" fill="none" stroke="var(--accent)" strokeWidth="3.2" />
        </svg>
        <span className="gauge-val">{twists}π twist</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 272. VORONOI FACETS ==================== */
export const Cell272VoronoiFacets: React.FC = () => {
  const [sites, setSites] = useState(5);
  const onStep = useCallback(() => setSites(p => stepBoundedWalk(p, 3, 9)), []);
  const loop = useAutonomousLoop({ id: 272, interval: [1900, 3000], onStep });

  return (
    <SpecimenCell id={272} label="Voronoi Facets" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 76 44" width="74" height="40" aria-hidden="true">
          <rect x="4" y="4" width="68" height="36" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <polyline points="4,20 34,22 48,4" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
          <polyline points="34,22 42,40" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
          <polyline points="34,22 72,26" fill="none" stroke="var(--ink)" strokeWidth="1.3" />
          {Array.from({ length: Math.min(5, sites) }, (_, i) => (
            <circle key={i} cx={16 + i * 12} cy={14 + ((i * 11) % 18)} r="2.4" fill="var(--accent)" />
          ))}
        </svg>
        <span className="roman-sub">{sites} cells</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 273. SIERPINSKI DEPTH ==================== */
export const Cell273SierpinskiDepth: React.FC = () => {
  const [depth, setDepth] = useState(2);
  const onStep = useCallback(() => setDepth(p => (p >= 4 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 273, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={273} label="Sierpinski Depth" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 64 48" width="60" height="44" aria-hidden="true">
          <polygon points="32,4 58,44 6,44" fill="var(--accent)" />
          {depth >= 2 && <polygon points="32,44 19,24 45,24" fill="var(--cell-bg)" />}
          {depth >= 3 && (
            <>
              <polygon points="19,44 12.5,34 25.5,34" fill="var(--cell-bg)" />
              <polygon points="45,44 38.5,34 51.5,34" fill="var(--cell-bg)" />
              <polygon points="32,24 25.5,14 38.5,14" fill="var(--cell-bg)" />
            </>
          )}
        </svg>
        <span className="roman-sub">Depth {depth} ({Math.pow(3, depth)})</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 274. SUN BRISE-SOLEIL ==================== */
export const Cell274BriseSoleil: React.FC = () => {
  const [angle, setAngle] = useState(35);
  const onStep = useCallback(() => setAngle(prev => stepBoundedWalk(prev, 0, 75)), []);
  const loop = useAutonomousLoop({ id: 274, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={274} label="Sun Brise-Soleil" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'inline-flex', gap: 5 }} aria-hidden="true">
          {[0, 1, 2, 3].map(i => (
            <span key={i} style={{ width: 4, height: 32, borderRadius: 2, background: 'var(--accent)', transform: `rotate(${angle}deg)`, transition: 'transform 0.35s ease' }} />
          ))}
        </div>
        <span className="gauge-val">{angle}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 275. VIADUCT ARCHES ==================== */
export const Cell275ViaductArches: React.FC = () => {
  const [bays, setBays] = useState(4);
  const onStep = useCallback(() => setBays(p => (p >= 6 ? 2 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 275, interval: [1800, 2800], onStep });

  return (
    <SpecimenCell id={275} label="Viaduct Arches" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 90 36" width="86" height="32" aria-hidden="true">
          <line x1="4" y1="8" x2="86" y2="8" stroke="var(--ink)" strokeWidth="3" />
          {Array.from({ length: bays }, (_, i) => {
            const x = 8 + i * (74 / bays);
            const w = 68 / bays;
            return <path key={i} d={`M ${x} 32 L ${x} 20 A ${w / 2} 10 0 0 1 ${x + w} 20 L ${x + w} 32`} fill="none" stroke="var(--accent)" strokeWidth="1.8" />;
          })}
        </svg>
        <span className="roman-sub">{bays} spans</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 276. MIURA PLEAT ==================== */
export const Cell276MiuraPleat: React.FC = () => {
  const [comp, setComp] = useState(70);
  const onStep = useCallback(() => setComp(prev => stepBoundedWalk(prev, 35, 95)), []);
  const loop = useAutonomousLoop({ id: 276, interval: [1850, 2900], onStep });
  const stepX = 10 + (comp / 100) * 12;

  return (
    <SpecimenCell id={276} label="Miura Pleat" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 38" width="84" height="34" aria-hidden="true">
          <polyline points={`8,10 ${8 + stepX},28 ${8 + stepX * 2},10 ${8 + stepX * 3},28`} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinejoin="round" />
        </svg>
        <span className="gauge-val">{comp}% span</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 277. TANGRAM SEVEN ==================== */
export const Cell277TangramSeven: React.FC = () => {
  const [placed, setPlaced] = useState(5);
  const onStep = useCallback(() => setPlaced(p => (p >= 7 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 277, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={277} label="Tangram Seven" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
          <rect x="4" y="4" width="40" height="40" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          <polygon points="4,4 44,4 24,24" fill={placed >= 1 ? 'var(--accent)' : 'none'} opacity="0.85" />
          <polygon points="4,4 24,24 4,44" fill={placed >= 2 ? 'var(--ink)' : 'none'} opacity="0.8" />
          <polygon points="44,4 44,24 34,14" fill={placed >= 4 ? 'var(--accent-2)' : 'none'} />
          <polygon points="4,44 24,24 34,34 14,44" fill={placed >= 6 ? 'var(--green)' : 'none'} />
        </svg>
        <span className="roman-sub">{placed}/7 tiles</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 278. PLATONIC SOLIDS ==================== */
const PLATONICS = [
  { name: 'Tetra', v: 4 },
  { name: 'Cube', v: 6 },
  { name: 'Octa', v: 8 },
  { name: 'Dodeca', v: 12 },
  { name: 'Icosa', v: 20 }
];
export const Cell278PlatonicSolids: React.FC = () => {
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(p => (p + 1) % PLATONICS.length), []);
  const loop = useAutonomousLoop({ id: 278, interval: [1850, 2900], onStep });
  const item = PLATONICS[idx];

  return (
    <SpecimenCell id={278} label="Platonic Solids" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main">{item.v}F</span>
        <span className="roman-sub">{item.name}hedron</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 279. JIB COUNTERWEIGHT ==================== */
export const Cell279JibCounterweight: React.FC = () => {
  const [dist, setDist] = useState(28);
  const onStep = useCallback(() => setDist(prev => stepBoundedWalk(prev, 12, 48)), []);
  const loop = useAutonomousLoop({ id: 279, interval: [1850, 2900], onStep });
  const tx = 30 + Math.round((dist / 50) * 44);

  return (
    <SpecimenCell id={279} label="Jib Counterweight" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 42" width="84" height="38" aria-hidden="true">
          <line x1="28" y1="6" x2="28" y2="38" stroke="var(--ink)" strokeWidth="2.4" />
          <line x1="8" y1="12" x2="80" y2="12" stroke="var(--ink)" strokeWidth="2" />
          <rect x="10" y="13" width="10" height="8" fill="var(--ink)" />
          <rect x={tx} y="13" width="7" height="12" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{dist} m</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 280. HYPERBOLIC MESH ==================== */
export const Cell280HyperbolicMesh: React.FC = () => {
  const [twist, setTwist] = useState(24);
  const onStep = useCallback(() => setTwist(prev => stepBoundedWalk(prev, 10, 38)), []);
  const loop = useAutonomousLoop({ id: 280, interval: [1950, 3050], onStep });

  return (
    <SpecimenCell id={280} label="Hyperbolic Mesh" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 76 42" width="72" height="38" aria-hidden="true">
          {[0, 1, 2, 3, 4].map(i => (
            <line key={i} x1={12 + i * 13} y1="6" x2={64 - i * 13} y2={twist} stroke={i === 2 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.2" />
          ))}
        </svg>
        <span className="roman-sub">κ = -{twist}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 281. COLUMN ENTASIS ==================== */
export const Cell281ColumnEntasis: React.FC = () => {
  const [ratio, setRatio] = useState(9);
  const onStep = useCallback(() => setRatio(prev => stepBoundedWalk(prev, 6, 12)), [ratio]);
  const loop = useAutonomousLoop({ id: 281, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={281} label="Column Entasis" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 28 52" width="24" height="46" aria-hidden="true">
          <rect x="4" y="4" width="20" height="5" fill="var(--ink)" />
          <path d="M 8 9 Q 6 28 7 44 L 21 44 Q 22 28 20 9 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="4" y="44" width="20" height="5" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{ratio}:1</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 282. SET SQUARE 60° ==================== */
export const Cell282SetSquare: React.FC = () => {
  const [deg, setDeg] = useState(60);
  const angles = [30, 45, 60, 90];
  const onStep = useCallback(() => setDeg(d => angles[(angles.indexOf(d) + 1) % angles.length]), []);
  const loop = useAutonomousLoop({ id: 282, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={282} label="Set Square 60°" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <svg viewBox="0 0 68 50" width="64" height="46" aria-hidden="true">
        <polygon points="10,44 58,44 10,8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
        <text x="27" y="38" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--ink)">{deg}°</text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 283. FLYING BUTTRESS ==================== */
export const Cell283FlyingButtress: React.FC = () => {
  const [kn, setKn] = useState(64);
  const onStep = useCallback(() => setKn(prev => stepBoundedWalk(prev, 28, 92)), []);
  const loop = useAutonomousLoop({ id: 283, interval: [1900, 3000], onStep });

  return (
    <SpecimenCell id={283} label="Flying Buttress" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 76 42" width="72" height="38" aria-hidden="true">
          <rect x="48" y="6" width="12" height="32" fill="var(--ink)" />
          <rect x="12" y="18" width="8" height="20" fill="var(--ink)" />
          <path d="M 20 24 Q 34 12 48 12" fill="none" stroke="var(--accent)" strokeWidth="3" />
        </svg>
        <span className="gauge-val">{kn} kN</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 284. VOXEL TOWER ==================== */
export const Cell284VoxelTower: React.FC = () => {
  const [blocks, setBlocks] = useState(5);
  const onStep = useCallback(() => setBlocks(p => (p >= 8 ? 2 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 284, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={284} label="Voxel Tower" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 3, height: 34 }} aria-hidden="true">
          {Array.from({ length: 4 }, (_, i) => (
            <span key={i} style={{ width: 10, height: `${Math.min(32, 6 + ((blocks + i) % 5) * 6)}px`, background: i === 2 ? 'var(--accent)' : 'var(--ink)', borderRadius: 2 }} />
          ))}
        </div>
        <span className="roman-sub">{blocks} voxels</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 285. PANTOGRAPH ARM ==================== */
export const Cell285PantographArm: React.FC = () => {
  const [scale, setScale] = useState(2);
  const onStep = useCallback(() => setScale(p => (p >= 4 ? 2 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 285, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={285} label="Pantograph Arm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 42" width="76" height="38" aria-hidden="true">
          <polygon points={`14,22 ${26 + scale * 4},8 ${44 + scale * 6},22 ${26 + scale * 4},36`} fill="none" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="14" cy="22" r="3" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{scale}× scale</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 286. LANCET TRACERY ==================== */
export const Cell286LancetTracery: React.FC = () => {
  const [foils, setFoils] = useState(3);
  const onStep = useCallback(() => setFoils(p => (p >= 6 ? 3 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 286, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={286} label="Lancet Tracery" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 56 48" width="52" height="44" aria-hidden="true">
          <path d="M 10 44 L 10 24 Q 10 6 28 4 Q 46 6 46 24 L 46 44 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="28" cy="18" r="6" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
        </svg>
        <span className="roman-sub">{foils}-foil</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 287. DOVETAIL SLOPE ==================== */
export const Cell287DovetailSlope: React.FC = () => {
  const slopes = ['1:6', '1:7', '1:8', '1:10'];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(p => (p + 1) % slopes.length), []);
  const loop = useAutonomousLoop({ id: 287, interval: [1800, 2850], onStep });

  return (
    <SpecimenCell id={287} label="Dovetail Slope" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 68 38" width="64" height="34" aria-hidden="true">
          <polygon points="10,32 24,6 44,6 58,32" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{slopes[idx]}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 288. SHAFT LIFT PLAN ==================== */
export const Cell288ShaftLiftPlan: React.FC = () => {
  const [floor, setFloor] = useState(7);
  const onStep = useCallback(() => setFloor(p => stepBoundedWalk(p, 1, 12)), []);
  const loop = useAutonomousLoop({ id: 288, interval: [1650, 2650], onStep });
  const topPx = Math.round(32 - ((floor - 1) / 11) * 28);

  return (
    <SpecimenCell id={288} label="Shaft Lift Plan" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 16, height: 46, border: '1.5px solid var(--ink)', borderRadius: 4, position: 'relative' }} aria-hidden="true">
          <span style={{ position: 'absolute', left: 2, right: 2, top: topPx, height: 10, borderRadius: 2, background: 'var(--accent)', transition: 'top 0.35s ease' }} />
        </div>
        <span className="num-main" style={{ fontSize: '1.25rem' }}>F{floor}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 289. BESSEL MEMBRANE ==================== */
export const Cell289BesselMembrane: React.FC = () => {
  const [mode, setMode] = useState(2);
  const onStep = useCallback(() => setMode(p => (p >= 4 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 289, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={289} label="Bessel Membrane" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 60 48" width="56" height="44" aria-hidden="true">
          {Array.from({ length: mode }, (_, i) => (
            <circle key={i} cx="30" cy="24" r={6 + i * 5} fill="none" stroke={i === 0 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.5" />
          ))}
        </svg>
        <span className="roman-sub">Mode J₀({mode})</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 290. ROTOR PITCH ==================== */
export const Cell290RotorPitch: React.FC = () => {
  const [deg, setDeg] = useState(14);
  const [spin, setSpin] = useState(0);
  const onStep = useCallback(() => {
    setDeg(prev => stepBoundedWalk(prev, 4, 28));
    setSpin(s => s + 60);
  }, []);
  const loop = useAutonomousLoop({ id: 290, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={290} label="Rotor Pitch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 56 46" width="52" height="42" aria-hidden="true">
          <g style={{ transform: `rotate(${spin}deg)`, transformOrigin: '28px 23px', transition: 'transform 0.5s ease' }}>
            <line x1="28" y1="23" x2="28" y2="5" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="28" y1="23" x2="43" y2="33" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="28" y1="23" x2="13" y2="33" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <circle cx="28" cy="23" r="4" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{deg}° pitch</span>
      </div>
    </SpecimenCell>
  );
};
