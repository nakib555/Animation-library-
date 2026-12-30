import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 621. Jacquard Card */
export const Cell621JacquardCard: React.FC = () => {
  const [row, setRow] = useState(11);
  const onStep = useCallback(() => setRow(prev => stepBoundedWalk(prev, 1, 63)), []);
  const loop = useAutonomousLoop({ id: 621, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={621} label="Jacquard Card" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: 6 }, (_, i) => {
            const on = ((row >> (5 - i)) & 1) === 1;
            return <span key={i} style={{ width: 8, height: 14, borderRadius: 2, background: on ? 'var(--accent)' : 'var(--track)' }} />;
          })}
        </div>
        <span className="roman-sub">card #{row}</span>
      </div>
    </SpecimenCell>
  );
};

/* 622. Warp Tension N */
export const Cell622WarpTension: React.FC = () => {
  const [newton, setNewton] = useState(48);
  const onStep = useCallback(() => setNewton(prev => stepBoundedWalk(prev, 22, 84)), []);
  const loop = useAutonomousLoop({ id: 622, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={622} label="Warp Tension N" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{newton} N</span>
        <span className="roman-sub">heddle beam</span>
      </div>
    </SpecimenCell>
  );
};

/* 623. Twill 2/2 Diagonal */
export const Cell623TwillDiagonal: React.FC = () => {
  const [offset, setOffset] = useState(0);
  const onStep = useCallback(() => setOffset(o => (o + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 623, interval: [1200, 1900], onStep });

  return (
    <SpecimenCell id={623} label="Twill 2/2 Diagonal" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 7px)', gap: 2 }}>
          {Array.from({ length: 16 }, (_, idx) => {
            const r = Math.floor(idx / 4);
            const c = idx % 4;
            const warp = ((c + r + offset) % 4) < 2;
            return <span key={idx} style={{ width: 7, height: 7, background: warp ? 'var(--ink)' : 'var(--accent)' }} />;
          })}
        </div>
        <span className="gauge-val">+{offset}</span>
      </div>
    </SpecimenCell>
  );
};

/* 624. Satin Float Skip */
export const Cell624SatinFloat: React.FC = () => {
  const [skip, setSkip] = useState(5);
  const onStep = useCallback(() => setSkip(p => (p >= 8 ? 4 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 624, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={624} label="Satin Float Skip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{skip}-harness</span>
        <span className="roman-sub">step +{skip - 2}</span>
      </div>
    </SpecimenCell>
  );
};

/* 625. Bobbin Yards m */
export const Cell625BobbinYards: React.FC = () => {
  const [m, setM] = useState(85);
  const onStep = useCallback(() => setM(v => (v <= 10 ? 120 : v - 15)), []);
  const loop = useAutonomousLoop({ id: 625, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={625} label="Bobbin Yards m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
          <circle cx="20" cy="20" r="16" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="20" cy="20" r={4 + Math.round((m / 120) * 10)} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="gauge-val">{m}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 626. Gauge Stitches */
export const Cell626GaugeStitches: React.FC = () => {
  const [sts, setSts] = useState(22);
  const onStep = useCallback(() => setSts(prev => stepBoundedWalk(prev, 14, 32)), []);
  const loop = useAutonomousLoop({ id: 626, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={626} label="Gauge Stitches" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{sts} sts</span>
        <span className="roman-sub">per 10cm swatch</span>
      </div>
    </SpecimenCell>
  );
};

/* 627. Indigo Vat Dip */
export const Cell627IndigoVatDip: React.FC = () => {
  const [dips, setDips] = useState(4);
  const onStep = useCallback(() => setDips(d => (d >= 8 ? 1 : d + 1)), []);
  const loop = useAutonomousLoop({ id: 627, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={627} label="Indigo Vat Dip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 64, height: 18, borderRadius: 4, background: 'var(--ink)', opacity: 0.15 + dips * 0.1 }} />
        <span className="roman-sub">{dips} dips deep</span>
      </div>
    </SpecimenCell>
  );
};

/* 628. Spindle Twist TPI */
export const Cell628SpindleTwist: React.FC = () => {
  const [tpi, setTpi] = useState(14);
  const onStep = useCallback(() => setTpi(prev => stepBoundedWalk(prev, 6, 26)), []);
  const loop = useAutonomousLoop({ id: 628, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={628} label="Spindle Twist TPI" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{tpi} TPI</span>
        <span className="roman-sub">{tpi > 16 ? 'high-twist' : 'soft ply'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 629. Needle Eye mm */
export const Cell629NeedleEye: React.FC = () => {
  const [mm, setMm] = useState(0.9);
  const onStep = useCallback(() => setMm(prev => Number((stepBoundedWalk(Math.round(prev * 10), 5, 16) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 629, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={629} label="Needle Eye mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{mm.toFixed(1)}mm</span>
        <span className="roman-sub">eye bore</span>
      </div>
    </SpecimenCell>
  );
};

/* 630. Pleat Pitch mm */
export const Cell630PleatPitch: React.FC = () => {
  const [pitch, setPitch] = useState(12);
  const onStep = useCallback(() => setPitch(prev => stepBoundedWalk(prev, 6, 24)), []);
  const loop = useAutonomousLoop({ id: 630, interval: [1550, 2400], onStep });
  const w = Math.max(4, Math.round(pitch * 0.55));

  return (
    <SpecimenCell id={630} label="Pleat Pitch mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 84 28" width="80" height="26" aria-hidden="true">
          <polyline fill="none" stroke="var(--ink)" strokeWidth="1.7" points={`6,22 ${6 + w},6 ${6 + w * 2},22 ${6 + w * 3},6 ${6 + w * 4},22 ${6 + w * 5},6`} />
        </svg>
        <span className="roman-sub">{pitch}mm fold</span>
      </div>
    </SpecimenCell>
  );
};

/* 631. Bias Cut 45° */
export const Cell631BiasCut: React.FC = () => {
  const [deg, setDeg] = useState(45);
  const onStep = useCallback(() => setDeg(d => (d === 45 ? 30 : d === 30 ? 60 : 45)), []);
  const loop = useAutonomousLoop({ id: 631, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={631} label="Bias Cut 45°" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 40 40" width="36" height="36" aria-hidden="true">
          <rect x="6" y="6" width="28" height="28" fill="none" stroke="var(--track)" strokeWidth="1.4" />
          <line x1="6" y1="34" x2="34" y2={34 - Math.tan((deg * Math.PI) / 180) * 18} stroke="var(--accent)" strokeWidth="2.2" />
        </svg>
        <span className="gauge-val">{deg}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 632. Seam Overlock */
export const Cell632SeamOverlock: React.FC = () => {
  const [mm, setMm] = useState(10);
  const onStep = useCallback(() => setMm(prev => stepBoundedWalk(prev, 5, 16)), []);
  const loop = useAutonomousLoop({ id: 632, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={632} label="Seam Overlock" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{mm}mm</span>
        <span className="roman-sub">4-thread allowance</span>
      </div>
    </SpecimenCell>
  );
};

/* 633. Carding Drum */
export const Cell633CardingDrum: React.FC = () => {
  const [rot, setRot] = useState(0);
  const [teeth, setTeeth] = useState(72);
  const onStep = useCallback(() => {
    setRot(r => (r + 90) % 360);
    setTeeth(prev => stepBoundedWalk(prev, 54, 110));
  }, []);
  const loop = useAutonomousLoop({ id: 633, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={633} label="Carding Drum" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <g transform={`rotate(${rot} 21 21)`} style={{ transition: 'transform 0.4s ease' }}>
            <circle cx="21" cy="21" r="14" fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeDasharray="3 3" />
          </g>
        </svg>
        <span className="gauge-val">{teeth} TPI</span>
      </div>
    </SpecimenCell>
  );
};

/* 634. Felting Shrink % */
export const Cell634FeltingShrink: React.FC = () => {
  const [shrink, setShrink] = useState(24);
  const onStep = useCallback(() => setShrink(prev => stepBoundedWalk(prev, 12, 38)), []);
  const loop = useAutonomousLoop({ id: 634, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={634} label="Felting Shrink %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: 'var(--accent)' }}>−{shrink}%</span>
        <span className="roman-sub">wet fulling</span>
      </div>
    </SpecimenCell>
  );
};

/* 635. Macramé Tiers */
export const Cell635MacrameTiers: React.FC = () => {
  const [tiers, setTiers] = useState(3);
  const onStep = useCallback(() => setTiers(t => (t >= 5 ? 2 : t + 1)), []);
  const loop = useAutonomousLoop({ id: 635, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={635} label="Macramé Tiers" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{tiers * 4} knots</span>
        <span className="roman-sub">{tiers} square tiers</span>
      </div>
    </SpecimenCell>
  );
};

/* 636. Selvedge Tuck */
export const Cell636SelvedgeTuck: React.FC = () => {
  const [picks, setPicks] = useState(14);
  const onStep = useCallback(() => setPicks(p => (p >= 48 ? 8 : p + 8)), []);
  const loop = useAutonomousLoop({ id: 636, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={636} label="Selvedge Tuck" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{picks}t</span>
        <span className="roman-sub">edge lock</span>
      </div>
    </SpecimenCell>
  );
};

/* 637. Reed Dent EPI */
export const Cell637ReedDentEPI: React.FC = () => {
  const [epi, setEpi] = useState(24);
  const onStep = useCallback(() => setEpi(prev => stepBoundedWalk(prev, 12, 36)), []);
  const loop = useAutonomousLoop({ id: 637, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={637} label="Reed Dent EPI" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{epi} EPI</span>
        <span className="roman-sub">{Math.round(epi / 2)} dent/in</span>
      </div>
    </SpecimenCell>
  );
};

/* 638. Zipper Teeth/cm */
export const Cell638ZipperTeeth: React.FC = () => {
  const [openPct, setOpenPct] = useState(60);
  const onStep = useCallback(() => setOpenPct(prev => stepBoundedWalk(prev, 15, 95)), []);
  const loop = useAutonomousLoop({ id: 638, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={638} label="Zipper Teeth/cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 34 42" width="30" height="38" aria-hidden="true">
          <line x1="8" y1="4" x2="17" y2={4 + (openPct / 100) * 32} stroke="var(--ink)" strokeWidth="2" />
          <line x1="26" y1="4" x2="17" y2={4 + (openPct / 100) * 32} stroke="var(--ink)" strokeWidth="2" />
          <line x1="17" y1={4 + (openPct / 100) * 32} x2="17" y2="38" stroke="var(--accent)" strokeWidth="3" />
        </svg>
        <span className="gauge-val">{openPct}%</span>
      </div>
    </SpecimenCell>
  );
};

/* 639. Bartack Stitch */
export const Cell639BartackStitch: React.FC = () => {
  const [bars, setBars] = useState(28);
  const onStep = useCallback(() => setBars(prev => stepBoundedWalk(prev, 18, 42)), []);
  const loop = useAutonomousLoop({ id: 639, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={639} label="Bartack Stitch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{bars}z</span>
        <span className="roman-sub">stress bar tack</span>
      </div>
    </SpecimenCell>
  );
};

/* 640. Lace Bobbin Pair */
export const Cell640LaceBobbinPair: React.FC = () => {
  const [pairs, setPairs] = useState(16);
  const onStep = useCallback(() => setPairs(prev => stepBoundedWalk(prev, 8, 36)), []);
  const loop = useAutonomousLoop({ id: 640, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={640} label="Lace Bobbin Pair" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{pairs} pairs</span>
        <span className="roman-sub">cross-twist</span>
      </div>
    </SpecimenCell>
  );
};

/* 641. Batik Wax Dots */
export const Cell641BatikWaxDots: React.FC = () => {
  const [dots, setDots] = useState(7);
  const onStep = useCallback(() => setDots(prev => stepBoundedWalk(prev, 3, 12)), []);
  const loop = useAutonomousLoop({ id: 641, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={641} label="Batik Wax Dots" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 4 }}>
          {Array.from({ length: Math.min(6, dots) }, (_, i) => (
            <span key={i} style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent-2)' }} />
          ))}
        </div>
        <span className="roman-sub">{dots} resist drops</span>
      </div>
    </SpecimenCell>
  );
};

/* 642. Silk Cocoon m */
export const Cell642SilkCocoon: React.FC = () => {
  const [meters, setMeters] = useState(650);
  const onStep = useCallback(() => setMeters(prev => stepBoundedWalk(prev, 380, 920)), []);
  const loop = useAutonomousLoop({ id: 642, interval: [1650, 2550], onStep });

  return (
    <SpecimenCell id={642} label="Silk Cocoon m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{meters}m</span>
        <span className="roman-sub">single filament</span>
      </div>
    </SpecimenCell>
  );
};

/* 643. Herringbone V */
export const Cell643HerringboneV: React.FC = () => {
  const [cols, setCols] = useState(4);
  const onStep = useCallback(() => setCols(c => (c >= 6 ? 2 : c + 1)), []);
  const loop = useAutonomousLoop({ id: 643, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={643} label="Herringbone V" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>⟨{cols}×V⟩</span>
        <span className="roman-sub">broken twill</span>
      </div>
    </SpecimenCell>
  );
};

/* 644. Crochet Hook mm */
export const Cell644CrochetHook: React.FC = () => {
  const sizes = [2.5, 3.5, 4.5, 5.5, 6.5, 8.0];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(i => (i + 1) % sizes.length), [sizes.length]);
  const loop = useAutonomousLoop({ id: 644, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={644} label="Crochet Hook mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{sizes[idx].toFixed(1)}mm</span>
        <span className="roman-sub">US {['C', 'E', 'G', 'I', 'K', 'L'][idx]}</span>
      </div>
    </SpecimenCell>
  );
};

/* 645. Tartan Sett Count */
export const Cell645TartanSett: React.FC = () => {
  const [sett, setSett] = useState(48);
  const onStep = useCallback(() => setSett(prev => stepBoundedWalk(prev, 24, 96)), []);
  const loop = useAutonomousLoop({ id: 645, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={645} label="Tartan Sett Count" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 64, height: 14, display: 'flex', borderRadius: 3, overflow: 'hidden' }}>
          <span style={{ flex: 2, background: 'var(--accent)' }} />
          <span style={{ flex: 1, background: 'var(--ink)' }} />
          <span style={{ flex: 2, background: 'var(--green)' }} />
        </div>
        <span className="roman-sub">{sett} ends repeat</span>
      </div>
    </SpecimenCell>
  );
};

/* 646. Log Cabin Strips */
export const Cell646LogCabinStrips: React.FC = () => {
  const [rings, setRings] = useState(3);
  const onStep = useCallback(() => setRings(r => (r >= 5 ? 2 : r + 1)), []);
  const loop = useAutonomousLoop({ id: 646, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={646} label="Log Cabin Strips" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 38" width="34" height="34" aria-hidden="true">
          {Array.from({ length: rings }, (_, i) => (
            <rect key={i} x={15 - i * 3} y={15 - i * 3} width={8 + i * 6} height={8 + i * 6} fill="none" stroke={i === 0 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.5" />
          ))}
        </svg>
        <span className="gauge-val">{rings * 4 + 1}pc</span>
      </div>
    </SpecimenCell>
  );
};

/* 647. Smocking Gather */
export const Cell647SmockingGather: React.FC = () => {
  const [ratio, setRatio] = useState(3);
  const onStep = useCallback(() => setRatio(r => (r >= 4 ? 2 : r + 1)), []);
  const loop = useAutonomousLoop({ id: 647, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={647} label="Smocking Gather" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{ratio}:1</span>
        <span className="roman-sub">honeycomb pleats</span>
      </div>
    </SpecimenCell>
  );
};

/* 648. Raglan Slope ° */
export const Cell648RaglanSlope: React.FC = () => {
  const [deg, setDeg] = useState(48);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, 36, 58)), []);
  const loop = useAutonomousLoop({ id: 648, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={648} label="Raglan Slope °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{deg}°</span>
        <span className="roman-sub">shoulder seam</span>
      </div>
    </SpecimenCell>
  );
};

/* 649. Steam Press Bar */
export const Cell649SteamPressBar: React.FC = () => {
  const [bar, setBar] = useState(3.4);
  const onStep = useCallback(() => setBar(prev => Number((stepBoundedWalk(Math.round(prev * 10), 18, 48) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 649, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={649} label="Steam Press Bar" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{bar.toFixed(1)} bar</span>
        <span className="roman-sub">145°C buck</span>
      </div>
    </SpecimenCell>
  );
};

/* 650. Denier Weight g */
export const Cell650DenierWeight: React.FC = () => {
  const opts = [15, 40, 70, 140, 210];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(i => (i + 1) % opts.length), [opts.length]);
  const loop = useAutonomousLoop({ id: 650, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={650} label="Denier Weight g" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{opts[idx]}D</span>
        <span className="roman-sub">{opts[idx]}g / 9km</span>
      </div>
    </SpecimenCell>
  );
};
