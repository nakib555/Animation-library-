import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { randInt,
  stepBoundedWalk,
  stepWeightedSeries
} from '../../utils/numberMotion';

/* 711. Mercator Stretch */
export const Cell711MercatorStretch: React.FC = () => {
  const [lat, setLat] = useState(45);
  const onStep = useCallback(() => setLat(prev => stepBoundedWalk(prev, 0, 72)), []);
  const loop = useAutonomousLoop({ id: 711, interval: [1550, 2400], onStep });
  const sec = (1 / Math.cos((lat * Math.PI) / 180)).toFixed(2);

  return (
    <SpecimenCell id={711} label="Mercator Stretch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{sec}×</span>
        <span className="roman-sub">{lat}°N scale sec φ</span>
      </div>
    </SpecimenCell>
  );
};

/* 712. Tissot Ellipse */
export const Cell712TissotEllipse: React.FC = () => {
  const [lat, setLat] = useState(30);
  const onStep = useCallback(() => setLat(prev => stepBoundedWalk(prev, 0, 70)), []);
  const loop = useAutonomousLoop({ id: 712, interval: [1600, 2500], onStep });
  const rx = 8 + Math.round((lat / 70) * 8);

  return (
    <SpecimenCell id={712} label="Tissot Ellipse" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <ellipse cx="21" cy="21" rx={rx} ry="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
        </svg>
        <span className="gauge-val">{lat}°</span>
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

  return (
    <SpecimenCell id={713} label="UTM Grid Square" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{zone}{bands[zone % bands.length]}</span>
        <span className="roman-sub">6° UTM zone</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
          <line x1="20" y1="6" x2="20" y2="34" stroke="var(--muted)" strokeDasharray="2 2" strokeWidth="1.2" />
          <g transform={`rotate(${decl} 20 20)`} style={{ transition: 'transform 0.4s ease' }}>
            <polygon points="20,6 16,20 24,20" fill="var(--accent)" />
            <polygon points="20,34 16,20 24,20" fill="var(--ink)" />
          </g>
        </svg>
        <span className="gauge-val">{decl >= 0 ? `${decl}°E` : `${Math.abs(decl)}°W`}</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <circle cx="16" cy="18" r={r} fill="none" stroke="var(--ink)" strokeWidth="1.1" />
          <circle cx="28" cy="18" r={r} fill="none" stroke="var(--ink)" strokeWidth="1.1" />
          <circle cx="22" cy="28" r={r} fill="none" stroke="var(--ink)" strokeWidth="1.1" />
          <circle cx="22" cy="21" r="2.8" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">±{19 - r}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 716. Geoid Undulation */
export const Cell716GeoidUndulation: React.FC = () => {
  const [m, setM] = useState(-46);
  const onStep = useCallback(() => setM(prev => stepBoundedWalk(prev, -106, 85)), []);
  const loop = useAutonomousLoop({ id: 716, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={716} label="Geoid Undulation" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{m >= 0 ? `+${m}` : m}m</span>
        <span className="roman-sub">EGM96 anomaly</span>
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
      <div className="fib-wrap">
        <svg viewBox="0 0 84 30" width="80" height="28" aria-hidden="true">
          <path d="M 8 24 Q 42 2 76 24" fill="none" stroke="var(--accent)" strokeWidth="2" />
          <line x1="8" y1="24" x2="76" y2="24" stroke="var(--track)" strokeDasharray="3 2" strokeWidth="1.2" />
        </svg>
        <span className="roman-sub">{km.toLocaleString()} km</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.26rem' }}>{String(az).padStart(3, '0')}°</span>
        <span className="roman-sub">true bearing</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', width: 72, height: 7, border: '1px solid var(--ink)' }}>
          {[0, 1, 2, 3].map(i => (
            <span key={i} style={{ flex: 1, background: i % 2 === 0 ? 'var(--ink)' : 'transparent' }} />
          ))}
        </div>
        <span className="roman-sub">{scales[idx]}</span>
      </div>
    </SpecimenCell>
  );
};

/* 720. Hypsometric Tint */
export const Cell720HypsometricTint: React.FC = () => {
  const [elev, setElev] = useState(1420);
  const onStep = useCallback(() => setElev(prev => stepBoundedWalk(Math.round(prev / 100), 1, 48) * 100), []);
  const loop = useAutonomousLoop({ id: 720, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={720} label="Hypsometric Tint" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{elev}m</span>
        <span className="roman-sub">{elev > 3000 ? 'alpine zone' : elev > 1200 ? 'montane' : 'lowland'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 721. Watershed Divide */
export const Cell721WatershedDivide: React.FC = () => {
  const [pctL, setPctL] = useState(62);
  const onStep = useCallback(() => setPctL(prev => stepBoundedWalk(prev, 25, 78)), []);
  const loop = useAutonomousLoop({ id: 721, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={721} label="Watershed Divide" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.16rem' }}>{pctL} / {100 - pctL}</span>
        <span className="roman-sub">basin split %</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>0{hdg}° const</span>
        <span className="roman-sub">spiral poleward</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
          {Array.from({ length: rings }, (_, i) => (
            <circle key={i} cx="20" cy="20" r={3 + i * 2.5} fill="none" stroke="var(--ink)" strokeWidth="1.2" />
          ))}
        </svg>
        <span className="gauge-val">{rings * 30}°</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.16rem' }}>BM {ft}</span>
        <span className="roman-sub">NAVD88 brass</span>
      </div>
    </SpecimenCell>
  );
};

/* 725. Hillshade Light ° */
export const Cell725HillshadeLight: React.FC = () => {
  const [sunDeg, setSunDeg] = useState(315);
  const onStep = useCallback(() => setSunDeg(d => (d + 45) % 360), []);
  const loop = useAutonomousLoop({ id: 725, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={725} label="Hillshade Light °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 28, height: 28, borderRadius: '50%', background: `linear-gradient(${sunDeg}deg, var(--cell-bg) 20%, var(--ink) 85%)`, border: '1px solid var(--cell-border)' }} />
        <span className="gauge-val">{sunDeg}°</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3 }}>
          {[1, 2, 3, 4, 5].map(n => (
            <span key={n} style={{ width: 12, height: 14, borderRadius: 2, background: 'var(--accent)', opacity: n === bin ? 1 : 0.18 + n * 0.12, outline: n === bin ? '2px solid var(--ink)' : 'none' }} />
          ))}
        </div>
        <span className="roman-sub">Q{bin} quintile</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{seeds} cells</span>
        <span className="roman-sub">{seeds * 3 - 6} edges max</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: 'var(--accent)' }}>{mins} min</span>
        <span className="roman-sub">{(mins * 0.7).toFixed(1)} km reach</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.14rem' }}>47°12′{sec}″</span>
        <span className="roman-sub">horizontal transit</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{step}° × {step}°</span>
        <span className="roman-sub">{360 / step} meridians</span>
      </div>
    </SpecimenCell>
  );
};

/* 731. Hachure Slope */
export const Cell731HachureSlope: React.FC = () => {
  const [grade, setGrade] = useState(22);
  const onStep = useCallback(() => setGrade(prev => stepBoundedWalk(prev, 8, 45)), []);
  const loop = useAutonomousLoop({ id: 731, interval: [1550, 2400], onStep });
  const bars = Math.max(3, Math.round(grade / 6));

  return (
    <SpecimenCell id={731} label="Hachure Slope" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: bars }, (_, i) => (
            <span key={i} style={{ width: 2.5, height: 16, background: 'var(--ink)' }} />
          ))}
        </div>
        <span className="roman-sub">{grade}° ridge slope</span>
      </div>
    </SpecimenCell>
  );
};

/* 732. Chart Sounding */
export const Cell732ChartSounding: React.FC = () => {
  const [m, setM] = useState(14.2);
  const onStep = useCallback(() => setM(prev => Number((stepBoundedWalk(Math.round(prev * 10), 25, 285) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 732, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={732} label="Chart Sounding" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: m < 6 ? 'var(--accent)' : 'var(--ink)' }}>{Math.floor(m)}<sub style={{ fontSize: '0.75rem' }}>{Math.round((m % 1) * 10)}</sub></span>
        <span className="roman-sub">meters MLLW</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{(min / 4).toFixed(1)}°W</span>
        <span className="roman-sub">GMT +{min}m</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 38" width="34" height="34" aria-hidden="true">
          <polygon points="19,3 33,11 33,27 19,35 5,27 5,11" fill="var(--accent)" opacity={0.2 + (pts / 100) * 0.75} stroke="var(--ink)" strokeWidth="1.4" />
        </svg>
        <span className="gauge-val">{pts}pt</span>
      </div>
    </SpecimenCell>
  );
};

/* 735. Antipode Mirror */
export const Cell735AntipodeMirror: React.FC = () => {
  const [lat, setLat] = useState(38);
  const onStep = useCallback(() => setLat(prev => stepBoundedWalk(prev, 10, 62)), []);
  const loop = useAutonomousLoop({ id: 735, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={735} label="Antipode Mirror" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.14rem' }}>{lat}°N ↔ {lat}°S</span>
        <span className="roman-sub">180° opposite</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>1:{misclose}k</span>
        <span className="roman-sub">Bowditch precision</span>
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
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 10px)', gap: 2 }}>
          {cells.map((v, i) => (
            <span key={i} style={{ width: 10, height: 10, borderRadius: 2, background: 'var(--accent)', opacity: (v - 5) / 32 }} />
          ))}
        </div>
        <span className="gauge-val">{Math.max(...cells)}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 738. Amphidromic M2 */
export const Cell738AmphidromicM2: React.FC = () => {
  const [hr, setHr] = useState(3);
  const onStep = useCallback(() => setHr(h => (h >= 12 ? 1 : h + 2)), []);
  const loop = useAutonomousLoop({ id: 738, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={738} label="Amphidromic M2" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>+{hr}h M2</span>
        <span className="roman-sub">{hr * 30}° cotidal</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>{tilt >= 0 ? `+${tilt}` : tilt}°</span>
        <span className="roman-sub">solar declin</span>
      </div>
    </SpecimenCell>
  );
};

/* 740. Map Z-Fold Panels */
export const Cell740MapZFoldPanels: React.FC = () => {
  const [panels, setPanels] = useState(6);
  const onStep = useCallback(() => setPanels(p => (p >= 10 ? 4 : p + 2)), []);
  const loop = useAutonomousLoop({ id: 740, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={740} label="Map Z-Fold Panels" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{panels} panels</span>
        <span className="roman-sub">accordion pocket</span>
      </div>
    </SpecimenCell>
  );
};
