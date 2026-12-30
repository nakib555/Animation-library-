import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { computeMalusIntensity,
  computeSnellAngleDeg,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 681. Snell Refract ° */
export const Cell681SnellRefract: React.FC = () => {
  const [inc, setInc] = useState(40);
  const onStep = useCallback(() => setInc(prev => stepBoundedWalk(prev, 15, 75)), []);
  const loop = useAutonomousLoop({ id: 681, interval: [1550, 2400], onStep });
  const refr = computeSnellAngleDeg(inc, 1.0, 1.5);

  return (
    <SpecimenCell id={681} label="Snell Refract °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 42" width="42" height="38" aria-hidden="true">
          <rect x="4" y="21" width="38" height="17" fill="var(--accent-soft)" />
          <line x1="23" y1="4" x2="23" y2="38" stroke="var(--muted)" strokeDasharray="2 2" strokeWidth="1" />
          <line x1={23 - Math.sin((inc * Math.PI) / 180) * 16} y1="6" x2="23" y2="21" stroke="var(--ink)" strokeWidth="1.8" />
          <line x1="23" y1="21" x2={23 + Math.sin((refr * Math.PI) / 180) * 16} y2="36" stroke="var(--accent)" strokeWidth="1.8" />
        </svg>
        <span className="gauge-val">{refr}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 682. Malus Polar cos² */
export const Cell682MalusPolar: React.FC = () => {
  const [ang, setAng] = useState(30);
  const onStep = useCallback(() => setAng(a => (a + 15) % 105), []);
  const loop = useAutonomousLoop({ id: 682, interval: [1400, 2200], onStep });
  const pct = computeMalusIntensity(ang);

  return (
    <SpecimenCell id={682} label="Malus Polar cos²" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', opacity: Math.max(0.25, pct / 100) }}>{pct}%</span>
        <span className="roman-sub">θ={ang}° cos²θ</span>
      </div>
    </SpecimenCell>
  );
};

/* 683. Fabry-Pérot Ring */
export const Cell683FabryPerotRing: React.FC = () => {
  const [order, setOrder] = useState(4);
  const onStep = useCallback(() => setOrder(o => (o >= 6 ? 2 : o + 1)), []);
  const loop = useAutonomousLoop({ id: 683, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={683} label="Fabry-Pérot Ring" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          {Array.from({ length: order }, (_, i) => (
            <circle key={i} cx="21" cy="21" r={3 + i * 2.8} fill="none" stroke="var(--accent)" strokeWidth="1.2" />
          ))}
        </svg>
        <span className="gauge-val">m={order}</span>
      </div>
    </SpecimenCell>
  );
};

/* 684. Bragg Grating nm */
export const Cell684BraggGrating: React.FC = () => {
  const [nm, setNm] = useState(1550);
  const onStep = useCallback(() => setNm(prev => stepBoundedWalk(prev, 1528, 1568)), []);
  const loop = useAutonomousLoop({ id: 684, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={684} label="Bragg Grating nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.16rem' }}>{nm}nm</span>
        <span className="roman-sub">FBG C-band</span>
      </div>
    </SpecimenCell>
  );
};

/* 685. Brewster Angle ° */
export const Cell685BrewsterAngle: React.FC = () => {
  const glasses = [
    { name: 'BK7', deg: 56.6 },
    { name: 'SiO₂', deg: 55.6 },
    { name: 'Diamond', deg: 67.5 }
  ];
  const [idx, setIdx] = useState(0);
  const onStep = useCallback(() => setIdx(i => (i + 1) % glasses.length), [glasses.length]);
  const loop = useAutonomousLoop({ id: 685, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={685} label="Brewster Angle °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{glasses[idx].deg}°</span>
        <span className="roman-sub">{glasses[idx].name} Rp=0</span>
      </div>
    </SpecimenCell>
  );
};

/* 686. Laser Cavity Gain */
export const Cell686LaserCavityGain: React.FC = () => {
  const [passes, setPasses] = useState(4);
  const onStep = useCallback(() => setPasses(p => (p >= 9 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 686, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={686} label="Laser Cavity Gain" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          <span style={{ width: 4, height: 22, background: 'var(--ink)' }} />
          <span style={{ width: 48, height: 2 + passes * 0.8, background: 'var(--accent)', borderRadius: 2 }} />
          <span style={{ width: 4, height: 22, background: 'var(--ink)', opacity: 0.6 }} />
        </div>
        <span className="roman-sub">{passes * 3} dB gain</span>
      </div>
    </SpecimenCell>
  );
};

/* 687. Fresnel Step Ring */
export const Cell687FresnelStepRing: React.FC = () => {
  const [zones, setZones] = useState(5);
  const onStep = useCallback(() => setZones(z => (z >= 8 ? 3 : z + 1)), []);
  const loop = useAutonomousLoop({ id: 687, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={687} label="Fresnel Step Ring" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{zones} zones</span>
        <span className="roman-sub">f = {zones * 12}mm</span>
      </div>
    </SpecimenCell>
  );
};

/* 688. Double-Slit Lobes */
export const Cell688DoubleSlitLobes: React.FC = () => {
  const [fringe, setFringe] = useState(5);
  const onStep = useCallback(() => setFringe(prev => stepBoundedWalk(prev, 3, 9)), []);
  const loop = useAutonomousLoop({ id: 688, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={688} label="Double-Slit Lobes" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3, alignItems: 'center', height: 22 }}>
          {Array.from({ length: fringe }, (_, i) => {
            const centerDist = Math.abs(i - (fringe - 1) / 2);
            const h = Math.max(4, Math.round(20 - centerDist * 3.5));
            return <span key={i} style={{ width: 5, height: h, borderRadius: 2, background: 'var(--accent)' }} />;
          })}
        </div>
        <span className="roman-sub">{fringe} maxima</span>
      </div>
    </SpecimenCell>
  );
};

/* 689. Aperture NA Cone */
export const Cell689ApertureNA: React.FC = () => {
  const [na, setNa] = useState(0.65);
  const onStep = useCallback(() => setNa(prev => Number((stepBoundedWalk(Math.round(prev * 100), 25, 95) / 100).toFixed(2))), []);
  const loop = useAutonomousLoop({ id: 689, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={689} label="Aperture NA Cone" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>NA {na.toFixed(2)}</span>
        <span className="roman-sub">{Math.round(Math.asin(na) * (180 / Math.PI))}° half-cone</span>
      </div>
    </SpecimenCell>
  );
};

/* 690. Q-Switch Pulse ns */
export const Cell690QSwitchPulse: React.FC = () => {
  const [ns, setNs] = useState(14);
  const onStep = useCallback(() => setNs(prev => stepBoundedWalk(prev, 4, 28)), []);
  const loop = useAutonomousLoop({ id: 690, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={690} label="Q-Switch Pulse ns" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: 'var(--accent)' }}>{ns} ns</span>
        <span className="roman-sub">{Math.round(280 / ns)} kW peak</span>
      </div>
    </SpecimenCell>
  );
};

/* 691. Faraday Isolator */
export const Cell691FaradayIsolator: React.FC = () => {
  const [isoDb, setIsoDb] = useState(42);
  const onStep = useCallback(() => setIsoDb(prev => stepBoundedWalk(prev, 28, 56)), []);
  const loop = useAutonomousLoop({ id: 691, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={691} label="Faraday Isolator" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{isoDb} dB</span>
        <span className="roman-sub">45° non-recip</span>
      </div>
    </SpecimenCell>
  );
};

/* 692. Kerr Shutter ps */
export const Cell692KerrShutter: React.FC = () => {
  const [ps, setPs] = useState(18);
  const onStep = useCallback(() => setPs(prev => stepBoundedWalk(prev, 5, 45)), []);
  const loop = useAutonomousLoop({ id: 692, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={692} label="Kerr Shutter ps" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{ps} ps</span>
        <span className="roman-sub">n₂ Kerr gate</span>
      </div>
    </SpecimenCell>
  );
};

/* 693. Beam Waist µm */
export const Cell693BeamWaist: React.FC = () => {
  const [um, setUm] = useState(32);
  const onStep = useCallback(() => setUm(prev => stepBoundedWalk(prev, 12, 68)), []);
  const loop = useAutonomousLoop({ id: 693, interval: [1550, 2400], onStep });
  const pinch = Math.max(2, Math.round((um / 68) * 10));

  return (
    <SpecimenCell id={693} label="Beam Waist µm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 30" width="80" height="28" aria-hidden="true">
          <path d={`M 4 4 Q 42 ${15 - pinch} 80 4 L 80 26 Q 42 ${15 + pinch} 4 26 Z`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
        </svg>
        <span className="roman-sub">w₀ = {um} µm</span>
      </div>
    </SpecimenCell>
  );
};

/* 694. Cube Splitter */
export const Cell694CubeSplitter: React.FC = () => {
  const [pct, setPct] = useState(50);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 20, 80)), []);
  const loop = useAutonomousLoop({ id: 694, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={694} label="Cube Splitter" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.16rem' }}>{pct}:{100 - pct}</span>
        <span className="roman-sub">T / R split</span>
      </div>
    </SpecimenCell>
  );
};

/* 695. Raman Shift cm⁻¹ */
export const Cell695RamanShift: React.FC = () => {
  const [cm, setCm] = useState(1582);
  const onStep = useCallback(() => setCm(prev => stepBoundedWalk(prev, 520, 2950)), []);
  const loop = useAutonomousLoop({ id: 695, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={695} label="Raman Shift cm⁻¹" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>{cm}</span>
        <span className="roman-sub">Stokes cm⁻¹</span>
      </div>
    </SpecimenCell>
  );
};

/* 696. Hologram Phase */
export const Cell696HologramPhase: React.FC = () => {
  const [radPi, setRadPi] = useState(0.5);
  const onStep = useCallback(() => setRadPi(prev => Number((stepBoundedWalk(Math.round(prev * 10), 1, 19) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 696, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={696} label="Hologram Phase" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{radPi.toFixed(1)}π</span>
        <span className="roman-sub">ref Δφ fringe</span>
      </div>
    </SpecimenCell>
  );
};

/* 697. Optical Tweezer */
export const Cell697OpticalTweezer: React.FC = () => {
  const [pn, setPn] = useState(18);
  const onStep = useCallback(() => setPn(prev => stepBoundedWalk(prev, 4, 42)), []);
  const loop = useAutonomousLoop({ id: 697, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={697} label="Optical Tweezer" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{pn} pN</span>
        <span className="roman-sub">gradient trap</span>
      </div>
    </SpecimenCell>
  );
};

/* 698. Dichroic Split */
export const Cell698DichroicSplit: React.FC = () => {
  const [cutoff, setCutoff] = useState(550);
  const onStep = useCallback(() => setCutoff(prev => stepBoundedWalk(Math.round(prev / 10), 45, 68) * 10), []);
  const loop = useAutonomousLoop({ id: 698, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={698} label="Dichroic Split" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>{cutoff}nm</span>
        <span className="roman-sub">longpass edge</span>
      </div>
    </SpecimenCell>
  );
};

/* 699. Rayleigh λ⁻⁴ */
export const Cell699RayleighScatter: React.FC = () => {
  const [nm, setNm] = useState(450);
  const onStep = useCallback(() => setNm(prev => stepBoundedWalk(Math.round(prev / 10), 40, 70) * 10), []);
  const loop = useAutonomousLoop({ id: 699, interval: [1650, 2550], onStep });
  const ratio = Math.pow(550 / nm, 4).toFixed(1);

  return (
    <SpecimenCell id={699} label="Rayleigh λ⁻⁴" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{ratio}×</span>
        <span className="roman-sub">at {nm} nm</span>
      </div>
    </SpecimenCell>
  );
};

/* 700. Speckle Grain µm */
export const Cell700SpeckleGrain: React.FC = () => {
  const [um, setUm] = useState(14);
  const onStep = useCallback(() => setUm(prev => stepBoundedWalk(prev, 5, 32)), []);
  const loop = useAutonomousLoop({ id: 700, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={700} label="Speckle Grain µm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{um} µm</span>
        <span className="roman-sub">laser grain</span>
      </div>
    </SpecimenCell>
  );
};

/* 701. Chromatic Focus */
export const Cell701ChromaticFocus: React.FC = () => {
  const [shift, setShift] = useState(0.8);
  const onStep = useCallback(() => setShift(prev => Number((stepBoundedWalk(Math.round(prev * 10), 1, 18) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 701, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={701} label="Chromatic Focus" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>Δ{shift.toFixed(1)}mm</span>
        <span className="roman-sub">R/B focal lag</span>
      </div>
    </SpecimenCell>
  );
};

/* 702. Photodiode µA */
export const Cell702Photodiode: React.FC = () => {
  const [ua, setUa] = useState(412);
  const onStep = useCallback(() => setUa(prev => stepBoundedWalk(prev, 60, 880)), []);
  const loop = useAutonomousLoop({ id: 702, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={702} label="Photodiode µA" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{ua} µA</span>
        <span className="roman-sub">Si PIN current</span>
      </div>
    </SpecimenCell>
  );
};

/* 703. Acousto-Optic MHz */
export const Cell703AcoustoOptic: React.FC = () => {
  const [mhz, setMhz] = useState(80);
  const onStep = useCallback(() => setMhz(prev => stepBoundedWalk(prev, 40, 200)), []);
  const loop = useAutonomousLoop({ id: 703, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={703} label="Acousto-Optic MHz" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{mhz} MHz</span>
        <span className="roman-sub">AOM Bragg RF</span>
      </div>
    </SpecimenCell>
  );
};

/* 704. Frequency Comb */
export const Cell704FrequencyComb: React.FC = () => {
  const [teeth, setTeeth] = useState(7);
  const onStep = useCallback(() => setTeeth(prev => stepBoundedWalk(prev, 5, 11)), []);
  const loop = useAutonomousLoop({ id: 704, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={704} label="Frequency Comb" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 4, alignItems: 'flex-end', height: 22 }}>
          {Array.from({ length: teeth }, (_, i) => (
            <span key={i} style={{ width: 2.5, height: 18 - Math.abs(i - (teeth - 1) / 2) * 2, background: 'var(--accent)' }} />
          ))}
        </div>
        <span className="roman-sub">{teeth} mode teeth</span>
      </div>
    </SpecimenCell>
  );
};

/* 705. Corner Cube 180° */
export const Cell705CornerCube: React.FC = () => {
  const [offset, setOffset] = useState(12);
  const onStep = useCallback(() => setOffset(prev => stepBoundedWalk(prev, 4, 20)), []);
  const loop = useAutonomousLoop({ id: 705, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={705} label="Corner Cube 180°" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 40" width="38" height="36" aria-hidden="true">
          <polyline points="24,6 36,20 24,34" fill="none" stroke="var(--ink)" strokeWidth="2" />
          <polyline points={`6,${20 - offset * 0.5} 30,${20 - offset * 0.5} 30,${20 + offset * 0.5} 6,${20 + offset * 0.5}`} fill="none" stroke="var(--accent)" strokeWidth="1.6" />
        </svg>
        <span className="gauge-val">±{offset}</span>
      </div>
    </SpecimenCell>
  );
};

/* 706. Evanescent Tail */
export const Cell706EvanescentTail: React.FC = () => {
  const [nm, setNm] = useState(180);
  const onStep = useCallback(() => setNm(prev => stepBoundedWalk(prev, 60, 320)), []);
  const loop = useAutonomousLoop({ id: 706, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={706} label="Evanescent Tail" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>{nm} nm</span>
        <span className="roman-sub">1/e TIR decay</span>
      </div>
    </SpecimenCell>
  );
};

/* 707. Airy Disk Ring */
export const Cell707AiryDiskRing: React.FC = () => {
  const [um, setUm] = useState(2.4);
  const onStep = useCallback(() => setUm(prev => Number((stepBoundedWalk(Math.round(prev * 10), 11, 48) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 707, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={707} label="Airy Disk Ring" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
          <circle cx="20" cy="20" r={4 + um} fill="var(--accent)" />
          <circle cx="20" cy="20" r={10 + um * 1.4} fill="none" stroke="var(--ink)" strokeWidth="1.2" opacity="0.5" />
        </svg>
        <span className="gauge-val">{um.toFixed(1)}µm</span>
      </div>
    </SpecimenCell>
  );
};

/* 708. Stokes Glow nm */
export const Cell708StokesGlow: React.FC = () => {
  const [shift, setShift] = useState(74);
  const onStep = useCallback(() => setShift(prev => stepBoundedWalk(prev, 25, 145)), []);
  const loop = useAutonomousLoop({ id: 708, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={708} label="Stokes Glow nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: 'var(--accent)' }}>+{shift} nm</span>
        <span className="roman-sub">ex→em redshift</span>
      </div>
    </SpecimenCell>
  );
};

/* 709. Waveplate λ/4 */
export const Cell709Waveplate: React.FC = () => {
  const [deg, setDeg] = useState(45);
  const onStep = useCallback(() => setDeg(d => (d + 45) % 180), []);
  const loop = useAutonomousLoop({ id: 709, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={709} label="Waveplate λ/4" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{deg === 45 || deg === 135 ? 'Circular' : 'Linear'}</span>
        <span className="roman-sub">fast axis {deg}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 710. Dynode Cascade */
export const Cell710DynodeCascade: React.FC = () => {
  const [stages, setStages] = useState(6);
  const onStep = useCallback(() => setStages(s => (s >= 10 ? 3 : s + 1)), []);
  const loop = useAutonomousLoop({ id: 710, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={710} label="Dynode Cascade" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>4^{stages} e⁻</span>
        <span className="roman-sub">PMT {stages} stages</span>
      </div>
    </SpecimenCell>
  );
};
