import React, { useCallback, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { stepBoundedWalk, stepWeightedSeries } from '../../utils/numberMotion';

/* 711. Mercator Stretch */
export const Cell711MercatorStretch: React.FC = () => {
  const [lat, setLat] = useState(45);
  const onStep = useCallback(() => setLat(prev => stepBoundedWalk(prev, 0, 72)), []);
  const loop = useAutonomousLoop({ id: 711, interval: [1550, 2400], onStep });
  const sec = (1 / Math.cos((lat * Math.PI) / 180)).toFixed(2);
  const yBand = Math.round((lat / 72) * 14);

  return (
    <SpecimenCell id={711} label="Mercator Stretch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="6" y="5" width="30" height="32" rx="2" fill="var(--track)" opacity="0.24" stroke="var(--ink)" strokeWidth="1.2" />
          {[10, 17, 24, 31, 35].map((y, i) => (
            <line key={i} x1="6" y1={y} x2="36" y2={y} stroke="var(--line)" strokeWidth="0.8" />
          ))}
          <line x1="16" y1="5" x2="16" y2="37" stroke="var(--line)" strokeWidth="0.8" />
          <line x1="26" y1="5" x2="26" y2="37" stroke="var(--line)" strokeWidth="0.8" />
          <rect x="6" y={21 - yBand} width="30" height={4 + (lat / 72) * 4} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.1" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{sec}×</span>
          <span className="spec-sub">{lat}°N sec φ</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 712. Tissot Ellipse */
export const Cell712TissotEllipse: React.FC = () => {
  const [lat, setLat] = useState(30);
  const onStep = useCallback(() => setLat(prev => stepBoundedWalk(prev, 0, 70)), []);
  const loop = useAutonomousLoop({ id: 712, interval: [1600, 2500], onStep });
  const rx = 7 + Math.round((lat / 70) * 8);

  return (
    <SpecimenCell id={712} label="Tissot Ellipse" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <line x1="22" y1="4" x2="22" y2="38" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <line x1="4" y1="21" x2="40" y2="21" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <circle cx="22" cy="21" r="7" fill="none" stroke="var(--muted)" strokeWidth="1" strokeDasharray="2 2" />
          <ellipse cx="22" cy="21" rx={rx} ry="7.5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.7" style={{ transition: 'rx 0.35s ease' }} />
          <circle cx="22" cy="21" r="1.8" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{lat}°</span>
          <span className="spec-sub">indicatrix</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 713. UTM Grid Square */
export const Cell713UTMGridSquare: React.FC = () => {
  const [zone, setZone] = useState(32);
  const bands = ['N', 'P', 'Q', 'R', 'S', 'T', 'U'];
  const onStep = useCallback(() => setZone(prev => stepBoundedWalk(prev, 1, 60)), []);
  const loop = useAutonomousLoop({ id: 713, interval: [1450, 2250], onStep });
  const active = zone % 9;

  return (
    <SpecimenCell id={713} label="UTM Grid Square" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => {
            const x = 6 + (i % 3) * 10;
            const y = 6 + Math.floor(i / 3) * 10;
            const on = i === active;
            return <rect key={i} x={x} y={y} width="9" height="9" fill={on ? 'var(--accent)' : 'var(--track)'} opacity={on ? 0.9 : 0.35} stroke="var(--ink)" strokeWidth="0.7" />;
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{zone}{bands[zone % bands.length]}</span>
          <span className="spec-sub">6° UTM zone</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 714. Mag Declination ° */
export const Cell714MagDeclination: React.FC = () => {
  const [decl, setDecl] = useState(-8);
  const onStep = useCallback(() => setDecl(prev => stepBoundedWalk(prev, -22, 22)), []);
  const loop = useAutonomousLoop({ id: 714, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={714} label="Mag Declination °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="22" cy="21" r="17" fill="var(--track)" opacity="0.22" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="22" y1="5" x2="22" y2="37" stroke="var(--muted)" strokeDasharray="2 2" strokeWidth="1" />
          <g transform={`rotate(${decl} 22 21)`} style={{ transition: 'transform 0.4s ease' }}>
            <polygon points="22,6 18.5,21 25.5,21" fill="var(--accent)" />
            <polygon points="22,36 18.5,21 25.5,21" fill="var(--ink)" />
          </g>
          <circle cx="22" cy="21" r="2" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{decl >= 0 ? `${decl}°E` : `${Math.abs(decl)}°W`}</span>
          <span className="spec-sub">true vs mag</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 715. Tri-Lat Beacon */
export const Cell715TriLatBeacon: React.FC = () => {
  const [r, setR] = useState(14);
  const onStep = useCallback(() => setR(prev => stepBoundedWalk(prev, 10, 18)), []);
  const loop = useAutonomousLoop({ id: 715, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={715} label="Tri-Lat Beacon" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <circle cx="16" cy="17" r={r} fill="none" stroke="var(--ink)" strokeWidth="1.1" opacity="0.65" />
          <circle cx="30" cy="17" r={r} fill="none" stroke="var(--ink)" strokeWidth="1.1" opacity="0.65" />
          <circle cx="23" cy="28" r={r} fill="none" stroke="var(--accent)" strokeWidth="1.2" />
          <circle cx="16" cy="17" r="1.7" fill="var(--ink)" />
          <circle cx="30" cy="17" r="1.7" fill="var(--ink)" />
          <circle cx="23" cy="28" r="1.7" fill="var(--ink)" />
          <circle cx="23" cy="21" r="2.8" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">±{19 - r}m</span>
          <span className="spec-sub">3-station fix</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 716. Geoid Undulation */
export const Cell716GeoidUndulation: React.FC = () => {
  const [m, setM] = useState(-46);
  const onStep = useCallback(() => setM(prev => stepBoundedWalk(prev, -106, 85)), []);
  const loop = useAutonomousLoop({ id: 716, interval: [1650, 2550], onStep });
  const dy = Math.round((-m / 106) * 7);

  return (
    <SpecimenCell id={716} label="Geoid Undulation" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 6 16 Q 52 12 98 16" fill="none" stroke="var(--muted)" strokeDasharray="3 2" strokeWidth="1.2" />
          <path d={`M 6 16 C 24 ${10 - dy} 36 ${24 + dy} 54 ${14 + dy} C 72 ${6 - dy} 84 ${22 - dy} 98 16`} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <line x1="54" y1="14" x2="54" y2={14 + dy} stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="54" cy={14 + dy} r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{m >= 0 ? `+${m}` : m}m</span>
          <span className="spec-sub">EGM96 geoid</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 717. Great Circle km */
export const Cell717GreatCircle: React.FC = () => {
  const [km, setKm] = useState(5560);
  const onStep = useCallback(() => setKm(prev => stepBoundedWalk(Math.round(prev / 100), 12, 185) * 100), []);
  const loop = useAutonomousLoop({ id: 717, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={717} label="Great Circle km" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 14 26 A 40 24 0 0 1 90 26" fill="var(--track)" opacity="0.22" stroke="var(--line)" strokeWidth="1" />
          <line x1="20" y1="22" x2="84" y2="22" stroke="var(--muted)" strokeDasharray="3 2" strokeWidth="1" />
          <path d="M 20 22 Q 52 1 84 22" fill="none" stroke="var(--accent)" strokeWidth="2.1" strokeLinecap="round" />
          <circle cx="20" cy="22" r="2.3" fill="var(--ink)" />
          <circle cx="84" cy="22" r="2.3" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{km.toLocaleString()}</span>
          <span className="spec-sub">km geodesic</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 718. Azimuth Rose ° */
export const Cell718AzimuthRose: React.FC = () => {
  const [az, setAz] = useState(118);
  const onStep = useCallback(() => setAz(a => (a + 37) % 360), []);
  const loop = useAutonomousLoop({ id: 718, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={718} label="Azimuth Rose °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="22" cy="21" r="17" fill="var(--track)" opacity="0.22" stroke="var(--ink)" strokeWidth="1.2" />
          <polygon points="22,6 24,19 37,21 24,23 22,36 20,23 7,21 20,19" fill="none" stroke="var(--line)" strokeWidth="0.9" />
          <g transform={`rotate(${az} 22 21)`} style={{ transition: 'transform 0.35s ease' }}>
            <line x1="22" y1="21" x2="22" y2="6" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="22" cy="7" r="2" fill="var(--accent)" />
          </g>
          <circle cx="22" cy="21" r="2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{String(az).padStart(3, '0')}°</span>
          <span className="spec-sub">true bearing</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 719. Scale Bar 1:50k */
export const Cell719ScaleBar: React.FC = () => {
  const scales = ['1:10k', '1:25k', '1:50k', '1:100k', '1:250k'];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(i => (i + 1) % scales.length), [scales.length]);
  const loop = useAutonomousLoop({ id: 719, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={719} label="Scale Bar 1:50k" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="12" width="88" height="8" fill="none" stroke="var(--ink)" strokeWidth="1.2" />
          {[0, 1, 2, 3].map(i => (
            <rect key={i} x={8 + i * 22} y="12" width="22" height="8" fill={i % 2 === 0 ? 'var(--ink)' : 'var(--accent-soft)'} />
          ))}
          {[8, 30, 52, 74, 96].map(x => (
            <line key={x} x1={x} y1="8" x2={x} y2="12" stroke="var(--ink)" strokeWidth="1.2" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{scales[idx]}</span>
          <span className="spec-sub">metric bar</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 720. Hypsometric Tint */
export const Cell720HypsometricTint: React.FC = () => {
  const [elev, setElev] = useState(1420);
  const onStep = useCallback(() => setElev(prev => stepBoundedWalk(Math.round(prev / 100), 1, 48) * 100), []);
  const loop = useAutonomousLoop({ id: 720, interval: [1600, 2500], onStep });
  const band = elev > 3200 ? 0 : elev > 2000 ? 1 : elev > 1000 ? 2 : 3;

  return (
    <SpecimenCell id={720} label="Hypsometric Tint" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <polygon points="4,35 19,8 30,19 36,13 42,35" fill="var(--green)" opacity="0.35" stroke="var(--ink)" strokeWidth="1.2" strokeLinejoin="round" />
          <polygon points="10,26 19,8 28,22 36,13 39,26" fill="var(--accent-soft)" />
          <polygon points="15,17 19,8 23,17" fill="var(--cell-bg)" />
          <line x1="4" y1={11 + band * 6} x2="42" y2={11 + band * 6} stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="2 1.5" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{elev}m</span>
          <span className="spec-sub">{elev > 3000 ? 'alpine' : elev > 1200 ? 'montane' : 'lowland'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 721. Watershed Divide */
export const Cell721WatershedDivide: React.FC = () => {
  const [pctL, setPctL] = useState(62);
  const onStep = useCallback(() => setPctL(prev => stepBoundedWalk(prev, 25, 78)), []);
  const loop = useAutonomousLoop({ id: 721, interval: [1550, 2400], onStep });
  const crestX = 20 + Math.round((pctL / 100) * 64);

  return (
    <SpecimenCell id={721} label="Watershed Divide" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d={`M 6 26 L ${crestX} 6 L 98 26 Z`} fill="var(--track)" opacity="0.28" stroke="var(--ink)" strokeWidth="1.3" strokeLinejoin="round" />
          <line x1={crestX} y1="3" x2={crestX} y2="27" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="2 2" />
          <path d={`M ${crestX - 8} 12 L 16 23`} fill="none" stroke="var(--accent)" strokeWidth="1.4" />
          <path d={`M ${crestX + 8} 12 L 88 23`} fill="none" stroke="var(--green)" strokeWidth="1.4" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{pctL}/{100 - pctL}</span>
          <span className="spec-sub">basin split %</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 722. Rhumb Loxodrome */
export const Cell722RhumbLoxodrome: React.FC = () => {
  const [hdg, setHdg] = useState(62);
  const onStep = useCallback(() => setHdg(prev => stepBoundedWalk(prev, 20, 85)), []);
  const loop = useAutonomousLoop({ id: 722, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={722} label="Rhumb Loxodrome" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="22" cy="21" r="17" fill="var(--track)" opacity="0.22" stroke="var(--ink)" strokeWidth="1.2" />
          <path d="M 10 31 C 22 30 33 24 31 15 C 29 9 20 8 18 13 C 17 16 22 17 22 11" fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="22" cy="9" r="2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">0{hdg}°</span>
          <span className="spec-sub">const spiral</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 723. Zenithal Dome */
export const Cell723ZenithalDome: React.FC = () => {
  const [rings, setRings] = useState(4);
  const onStep = useCallback(() => setRings(r => (r >= 6 ? 2 : r + 1)), []);
  const loop = useAutonomousLoop({ id: 723, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={723} label="Zenithal Dome" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <line x1="22" y1="4" x2="22" y2="38" stroke="var(--line)" strokeWidth="0.8" />
          <line x1="5" y1="21" x2="39" y2="21" stroke="var(--line)" strokeWidth="0.8" />
          {Array.from({ length: rings }, (_, i) => (
            <circle key={i} cx="22" cy="21" r={3.5 + i * 2.5} fill="none" stroke={i === rings - 1 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.25" />
          ))}
          <circle cx="22" cy="21" r="1.8" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{rings * 30}°</span>
          <span className="spec-sub">{rings} azimuth rings</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 724. Survey Datum ft */
export const Cell724SurveyDatum: React.FC = () => {
  const [ft, setFt] = useState(428.6);
  const onStep = useCallback(() => setFt(prev => Number((stepBoundedWalk(Math.round(prev * 10), 1100, 8450) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 724, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={724} label="Survey Datum ft" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="22" cy="21" r="16" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="22" cy="21" r="12.5" fill="none" stroke="var(--accent)" strokeWidth="0.9" strokeDasharray="2 2" />
          <polygon points="22,12 14,27 30,27" fill="none" stroke="var(--ink)" strokeWidth="1.5" strokeLinejoin="round" />
          <circle cx="22" cy="22" r="2" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ft}</span>
          <span className="spec-sub">NAVD88 BM</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 725. Hillshade Light ° */
export const Cell725HillshadeLight: React.FC = () => {
  const [sunDeg, setSunDeg] = useState(315);
  const onStep = useCallback(() => setSunDeg(d => (d + 45) % 360), []);
  const loop = useAutonomousLoop({ id: 725, interval: [1450, 2250], onStep });
  const rad = ((sunDeg - 90) * Math.PI) / 180;
  const sx = 22 + 16 * Math.cos(rad);
  const sy = 21 + 16 * Math.sin(rad);

  return (
    <SpecimenCell id={725} label="Hillshade Light °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <circle cx="22" cy="21" r="13" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <path d={`M 22 8 A 13 13 0 0 1 35 21 A 13 13 0 0 1 22 34 Z`} transform={`rotate(${sunDeg - 90} 22 21)`} fill="var(--ink)" opacity="0.5" style={{ transition: 'transform 0.35s ease' }} />
          <circle cx={sx} cy={sy} r="3" fill="var(--accent)" style={{ transition: 'all 0.35s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{sunDeg}°</span>
          <span className="spec-sub">DEM solar</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 726. Choropleth Bin */
export const Cell726ChoroplethBin: React.FC = () => {
  const [bin, setBin] = useState(3);
  const onStep = useCallback(() => setBin(b => (b >= 5 ? 1 : b + 1)), []);
  const loop = useAutonomousLoop({ id: 726, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={726} label="Choropleth Bin" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          {[1, 2, 3, 4, 5].map(n => {
            const x = 10 + (n - 1) * 17;
            return (
              <rect
                key={n}
                x={x}
                y={n === bin ? 5 : 7}
                width="14"
                height={n === bin ? 20 : 16}
                rx="2"
                fill="var(--accent)"
                opacity={n === bin ? 1 : 0.16 + n * 0.12}
                stroke={n === bin ? 'var(--ink)' : 'none'}
                strokeWidth="1.5"
              />
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Q{bin}</span>
          <span className="spec-sub">quintile ramp</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 727. Voronoi Parcel */
export const Cell727VoronoiParcel: React.FC = () => {
  const [seeds, setSeeds] = useState(6);
  const onStep = useCallback(() => setSeeds(prev => stepBoundedWalk(prev, 4, 14)), []);
  const loop = useAutonomousLoop({ id: 727, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={727} label="Voronoi Parcel" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <polygon points="5,6 22,5 19,20 7,22" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.2" />
          <polygon points="22,5 39,8 37,24 19,20" fill="var(--track)" opacity="0.35" stroke="var(--ink)" strokeWidth="1.2" />
          <polygon points="7,22 19,20 26,36 6,36" fill="var(--track)" opacity="0.25" stroke="var(--ink)" strokeWidth="1.2" />
          <polygon points="19,20 37,24 38,37 26,36" fill="var(--accent)" opacity="0.35" stroke="var(--ink)" strokeWidth="1.2" />
          {[[13, 13], [29, 14], [15, 29], [29, 30]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2" fill="var(--accent)" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{seeds}</span>
          <span className="spec-sub">cells · {seeds * 3 - 6} edg</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 728. Isochrone Rings */
export const Cell728IsochroneRings: React.FC = () => {
  const [mins, setMins] = useState(15);
  const onStep = useCallback(() => setMins(m => (m >= 45 ? 10 : m + 10)), []);
  const loop = useAutonomousLoop({ id: 728, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={728} label="Isochrone Rings" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <path d="M 8 19 Q 18 5 34 11 Q 41 24 27 36 Q 11 38 8 19 Z" fill="var(--accent-soft)" opacity="0.45" stroke="var(--accent)" strokeWidth="1.2" />
          <path d="M 14 20 Q 20 11 30 15 Q 34 23 25 30 Q 15 31 14 20 Z" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.1" />
          <circle cx="22" cy="21" r={2.2 + mins * 0.08} fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: 'var(--accent)' }}>{mins}m</span>
          <span className="spec-sub">{(mins * 0.7).toFixed(1)} km reach</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 729. Theodolite Arc */
export const Cell729TheodoliteArc: React.FC = () => {
  const [sec, setSec] = useState(24);
  const onStep = useCallback(() => setSec(prev => stepBoundedWalk(prev, 10, 58)), []);
  const loop = useAutonomousLoop({ id: 729, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={729} label="Theodolite Arc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <path d="M 7 31 A 16 16 0 0 1 37 31" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <line x1="22" y1="31" x2={22 + Math.cos(((180 - sec * 2.5) * Math.PI) / 180) * 14} y2={31 - Math.sin(((180 - sec * 2.5) * Math.PI) / 180) * 14} stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <rect x="18" y="31" width="8" height="5" rx="1" fill="var(--ink)" />
          <circle cx="22" cy="31" r="2.2" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">47°12′{sec}″</span>
          <span className="spec-sub">transit arc</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 730. Graticule Mesh ° */
export const Cell730GraticuleMesh: React.FC = () => {
  const [step, setStep] = useState(15);
  const opts = [5, 10, 15, 30];
  const onStep = useCallback(() => setStep(s => opts[(opts.indexOf(s) + 1) % opts.length]), []);
  const loop = useAutonomousLoop({ id: 730, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={730} label="Graticule Mesh °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="var(--track)" opacity="0.2" stroke="var(--ink)" strokeWidth="1.4" />
          <ellipse cx="21" cy="21" rx={step === 5 ? 11 : step === 10 ? 9 : 6} ry="16" fill="none" stroke="var(--accent)" strokeWidth="1.1" />
          <line x1="21" y1="5" x2="21" y2="37" stroke="var(--ink)" strokeWidth="1" />
          <line x1="5" y1="21" x2="37" y2="21" stroke="var(--accent)" strokeWidth="1.1" />
          <path d="M 7 13 Q 21 15 35 13" fill="none" stroke="var(--ink)" strokeWidth="0.9" />
          <path d="M 7 29 Q 21 27 35 29" fill="none" stroke="var(--ink)" strokeWidth="0.9" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{step}°×{step}°</span>
          <span className="spec-sub">{360 / step} merid</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 731. Hachure Slope */
export const Cell731HachureSlope: React.FC = () => {
  const [grade, setGrade] = useState(22);
  const onStep = useCallback(() => setGrade(prev => stepBoundedWalk(prev, 8, 45)), []);
  const loop = useAutonomousLoop({ id: 731, interval: [1550, 2400], onStep });
  const bars = Math.max(4, Math.round(grade / 5));

  return (
    <SpecimenCell id={731} label="Hachure Slope" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 8 10 Q 52 5 96 10" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          {Array.from({ length: bars }, (_, i) => {
            const x = 14 + i * (76 / Math.max(1, bars - 1));
            return <line key={i} x1={x} y1="9" x2={x + 2} y2="25" stroke="var(--accent)" strokeWidth={1 + grade / 26} strokeLinecap="round" />;
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{grade}°</span>
          <span className="spec-sub">ridge hachure</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 732. Chart Sounding */
export const Cell732ChartSounding: React.FC = () => {
  const [m, setM] = useState(14.2);
  const onStep = useCallback(() => setM(prev => Number((stepBoundedWalk(Math.round(prev * 10), 25, 285) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 732, interval: [1600, 2500], onStep });
  const bedY = Math.min(37, 12 + (m / 28.5) * 24);

  return (
    <SpecimenCell id={732} label="Chart Sounding" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <path d="M 4 10 Q 14 7 22 10 T 40 10" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
          <line x1="22" y1="10" x2="22" y2={bedY} stroke="var(--ink)" strokeWidth="1.3" strokeDasharray="2 2" />
          <path d={`M 4 ${bedY} Q 22 ${bedY + 4} 40 ${bedY - 2} L 40 39 L 4 39 Z`} fill="var(--track)" opacity="0.4" stroke="var(--ink)" strokeWidth="1.1" />
          <circle cx="22" cy={bedY} r="2.2" fill={m < 6 ? 'var(--accent)' : 'var(--ink)'} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: m < 6 ? 'var(--accent)' : 'var(--ink)' }}>{Math.floor(m)}<sub style={{ fontSize: '0.72em' }}>{Math.round((m % 1) * 10)}</sub>m</span>
          <span className="spec-sub">MLLW lead</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 733. Noon Longitude */
export const Cell733NoonLongitude: React.FC = () => {
  const [min, setMin] = useState(48);
  const onStep = useCallback(() => setMin(prev => stepBoundedWalk(prev, 12, 180)), []);
  const loop = useAutonomousLoop({ id: 733, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={733} label="Noon Longitude" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <path d="M 10 32 L 22 9 L 34 32 A 22 22 0 0 1 10 32 Z" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="22" y1="9" x2="22" y2="34" stroke="var(--accent)" strokeWidth="1.8" />
          <circle cx="22" cy="8" r="2.8" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{(min / 4).toFixed(1)}°W</span>
          <span className="spec-sub">GMT +{min}m</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 734. Hexbin Density */
export const Cell734HexbinDensity: React.FC = () => {
  const [pts, setPts] = useState(34);
  const onStep = useCallback(() => setPts(prev => stepBoundedWalk(prev, 8, 92)), []);
  const loop = useAutonomousLoop({ id: 734, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={734} label="Hexbin Density" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <polygon points="21,4 35,12 35,28 21,36 7,28 7,12" fill="var(--accent)" opacity={0.18 + (pts / 100) * 0.72} stroke="var(--ink)" strokeWidth="1.4" />
          <polygon points="21,11 29,15.5 29,24.5 21,29 13,24.5 13,15.5" fill="none" stroke="var(--ink)" strokeWidth="0.9" strokeDasharray="2 1.5" />
          <circle cx="21" cy="20" r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{pts}pt</span>
          <span className="spec-sub">bin density</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 735. Antipode Mirror */
export const Cell735AntipodeMirror: React.FC = () => {
  const [lat, setLat] = useState(38);
  const onStep = useCallback(() => setLat(prev => stepBoundedWalk(prev, 10, 62)), []);
  const loop = useAutonomousLoop({ id: 735, interval: [1650, 2550], onStep });
  const rad = (lat * Math.PI) / 180;
  const dx = Math.cos(rad) * 14;
  const dy = Math.sin(rad) * 14;

  return (
    <SpecimenCell id={735} label="Antipode Mirror" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="15" fill="var(--track)" opacity="0.24" stroke="var(--ink)" strokeWidth="1.3" />
          <line x1={21 - dx} y1={21 - dy} x2={21 + dx} y2={21 + dy} stroke="var(--accent)" strokeWidth="1.6" strokeDasharray="2 2" />
          <circle cx={21 - dx} cy={21 - dy} r="2.6" fill="var(--ink)" />
          <circle cx={21 + dx} cy={21 + dy} r="2.6" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{lat}°N↔S</span>
          <span className="spec-sub">180° chord</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 736. Closed Traverse */
export const Cell736ClosedTraverse: React.FC = () => {
  const [misclose, setMisclose] = useState(14);
  const onStep = useCallback(() => setMisclose(prev => stepBoundedWalk(prev, 3, 32)), []);
  const loop = useAutonomousLoop({ id: 736, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={736} label="Closed Traverse" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <polygon points="9,12 29,7 37,25 20,35 7,27" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          {[[9, 12], [29, 7], [37, 25], [20, 35], [7, 27]].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2.2" fill={i === 0 ? 'var(--accent)' : 'var(--ink)'} />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">1:{misclose}k</span>
          <span className="spec-sub">Bowditch</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 737. LiDAR DEM Grid */
export const Cell737LiDARDEMGrid: React.FC = () => {
  const [cells, setCells] = useState([12, 18, 26, 15, 22, 31, 14, 19, 24]);
  const onStep = useCallback(() => setCells(prev => stepWeightedSeries(prev, 10, 35, 4)), []);
  const loop = useAutonomousLoop({ id: 737, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={737} label="LiDAR DEM Grid" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          {cells.map((v, i) => (
            <rect key={i} x={5 + (i % 3) * 11} y={5 + Math.floor(i / 3) * 11} width="9.5" height="9.5" rx="2" fill="var(--accent)" opacity={Math.max(0.18, (v - 5) / 32)} stroke="var(--ink)" strokeWidth="0.6" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{Math.max(...cells)}m</span>
          <span className="spec-sub">3×3 DEM peak</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 738. Amphidromic M2 */
export const Cell738AmphidromicM2: React.FC = () => {
  const [hr, setHr] = useState(3);
  const onStep = useCallback(() => setHr(h => (h >= 12 ? 1 : h + 2)), []);
  const loop = useAutonomousLoop({ id: 738, interval: [1400, 2200], onStep });
  const rot = hr * 30;

  return (
    <SpecimenCell id={738} label="Amphidromic M2" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="var(--track)" opacity="0.22" stroke="var(--ink)" strokeWidth="1.2" />
          {[0, 60, 120, 180, 240, 300].map(a => {
            const r = (a * Math.PI) / 180;
            return <line key={a} x1="21" y1="21" x2={21 + 15 * Math.cos(r)} y2={21 + 15 * Math.sin(r)} stroke="var(--line)" strokeWidth="0.9" />;
          })}
          <line x1="21" y1="21" x2="21" y2="5" transform={`rotate(${rot} 21 21)`} stroke="var(--accent)" strokeWidth="2.3" strokeLinecap="round" style={{ transition: 'transform 0.35s ease' }} />
          <circle cx="21" cy="21" r="2.6" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">+{hr}h</span>
          <span className="spec-sub">{rot}° cotidal</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 739. Day Terminator */
export const Cell739DayTerminator: React.FC = () => {
  const [tilt, setTilt] = useState(23.4);
  const onStep = useCallback(() => setTilt(prev => Number((stepBoundedWalk(Math.round(prev * 10), -234, 234) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 739, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={739} label="Day Terminator" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="15" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.4" />
          <path d={`M 21 6 A 15 15 0 0 1 21 36 C ${21 + tilt * 0.35} 30 ${21 - tilt * 0.35} 12 21 6 Z`} fill="var(--ink)" opacity="0.72" />
          <circle cx="21" cy="21" r="15" fill="none" stroke="var(--accent)" strokeWidth="0.9" strokeDasharray="3 2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{tilt >= 0 ? `+${tilt}` : tilt}°</span>
          <span className="spec-sub">solar declin</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 740. Map Z-Fold Panels */
export const Cell740MapZFoldPanels: React.FC = () => {
  const [panels, setPanels] = useState(6);
  const onStep = useCallback(() => setPanels(p => (p >= 10 ? 4 : p + 2)), []);
  const loop = useAutonomousLoop({ id: 740, interval: [1450, 2250], onStep });
  const count = Math.min(6, Math.max(4, Math.round(panels * 0.7)));

  return (
    <SpecimenCell id={740} label="Map Z-Fold Panels" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => {
            const x = 14 + i * 13;
            const y = i % 2 === 0 ? 5 : 9;
            return <polygon key={i} points={`${x},${y} ${x + 13},${i % 2 === 0 ? 9 : 5} ${x + 13},${i % 2 === 0 ? 25 : 21} ${x},${i % 2 === 0 ? 21 : 25}`} fill={i % 2 === 0 ? 'var(--accent-soft)' : 'var(--cell-bg)'} stroke="var(--ink)" strokeWidth="1.2" strokeLinejoin="round" />;
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{panels}</span>
          <span className="spec-sub">Z-fold panels</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
