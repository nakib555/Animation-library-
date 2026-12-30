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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <rect x="6" y="4" width="96" height="24" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx="13" cy="16" r="2.2" fill="var(--cell-bg)" stroke="var(--muted)" strokeWidth="0.8" />
          <circle cx="95" cy="16" r="2.2" fill="var(--cell-bg)" stroke="var(--muted)" strokeWidth="0.8" />
          {Array.from({ length: 6 }, (_, i) => {
            const on = ((row >> (5 - i)) & 1) === 1;
            return <circle key={i} cx={24 + i * 12} cy="16" r="3.8" fill={on ? 'var(--accent)' : 'var(--cell-bg)'} stroke="var(--ink)" strokeWidth="1" />;
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.94rem' }}>#{row}</span>
          <span className="spec-sub">punched loom</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 622. Warp Tension N */
export const Cell622WarpTension: React.FC = () => {
  const [newton, setNewton] = useState(48);
  const onStep = useCallback(() => setNewton(prev => stepBoundedWalk(prev, 22, 84)), []);
  const loop = useAutonomousLoop({ id: 622, interval: [1550, 2400], onStep });
  const sag = Number((8 - (newton / 84) * 6).toFixed(1));

  return (
    <SpecimenCell id={622} label="Warp Tension N" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <circle cx="12" cy="16" r="6" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="96" cy="16" r="6" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          {[11, 16, 21].map((y, idx) => (
            <path key={y} d={`M 18 ${y} Q 54 ${y + sag} 90 ${y}`} fill="none" stroke={idx === 1 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.5" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{newton} N</span>
          <span className="spec-sub">heddle beam</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 44 44" width="40" height="40" className="spec-svg" aria-hidden="true">
          {Array.from({ length: 16 }, (_, idx) => {
            const r = Math.floor(idx / 4);
            const c = idx % 4;
            const warp = ((c + r + offset) % 4) < 2;
            return <rect key={idx} x={4 + c * 9.5} y={4 + r * 9.5} width="8" height="8" rx="1.2" fill={warp ? 'var(--ink)' : 'var(--accent)'} />;
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">2/2 +{offset}</span>
          <span className="spec-sub">45° twill rib</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          {Array.from({ length: skip }, (_, i) => (
            <line key={i} x1={12 + (i * 84) / skip} y1="6" x2={12 + (i * 84) / skip} y2="26" stroke="var(--track)" strokeWidth="3" strokeLinecap="round" />
          ))}
          <path d="M 8 16 Q 54 11 100 16" fill="none" stroke="var(--accent)" strokeWidth="3.2" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.94rem' }}>{skip}-harness</span>
          <span className="spec-sub">step +{skip - 2}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 625. Bobbin Yards m */
export const Cell625BobbinYards: React.FC = () => {
  const [m, setM] = useState(85);
  const onStep = useCallback(() => setM(v => (v <= 10 ? 120 : v - 15)), []);
  const loop = useAutonomousLoop({ id: 625, interval: [1450, 2250], onStep });
  const rWrap = 5 + Math.round((m / 120) * 11);

  return (
    <SpecimenCell id={625} label="Bobbin Yards m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="var(--ink)" strokeWidth="1.6" />
          <circle cx="24" cy="24" r={rWrap} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
          <circle cx="24" cy="24" r="4" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.4" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{m} m</span>
          <span className="spec-sub">shuttle spool</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 626. Gauge Stitches */
export const Cell626GaugeStitches: React.FC = () => {
  const [sts, setSts] = useState(22);
  const onStep = useCallback(() => setSts(prev => stepBoundedWalk(prev, 14, 32)), []);
  const loop = useAutonomousLoop({ id: 626, interval: [1550, 2400], onStep });
  const cols = Math.max(3, Math.round(sts / 5));

  return (
    <SpecimenCell id={626} label="Gauge Stitches" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <rect x="6" y="6" width="36" height="32" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {Array.from({ length: cols }, (_, c) => (
            <path key={c} d={`M ${11 + c * 6.5} 14 L ${13.5 + c * 6.5} 22 L ${16 + c * 6.5} 14 M ${11 + c * 6.5} 24 L ${13.5 + c * 6.5} 32 L ${16 + c * 6.5} 24`} fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{sts} sts</span>
          <span className="spec-sub">/ 10cm swatch</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          {Array.from({ length: 8 }, (_, i) => (
            <rect key={i} x={8 + i * 11.5} y="6" width="9.5" height="20" rx="2" fill="var(--ink)" opacity={i < dips ? 0.18 + i * 0.1 : 0.08} stroke={i === dips - 1 ? 'var(--accent)' : 'none'} strokeWidth="1.2" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{dips} dips</span>
          <span className="spec-sub">indigo oxidation</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 628. Spindle Twist TPI */
export const Cell628SpindleTwist: React.FC = () => {
  const [tpi, setTpi] = useState(14);
  const onStep = useCallback(() => setTpi(prev => stepBoundedWalk(prev, 6, 26)), []);
  const loop = useAutonomousLoop({ id: 628, interval: [1550, 2400], onStep });
  const twists = Math.max(2, Math.round(tpi / 5));

  return (
    <SpecimenCell id={628} label="Spindle Twist TPI" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          {Array.from({ length: twists }, (_, i) => {
            const x = 12 + i * (84 / twists);
            return (
              <g key={i}>
                <path d={`M ${x} 8 Q ${x + 8} 24 ${x + 16} 8`} fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
                <path d={`M ${x} 24 Q ${x + 8} 8 ${x + 16} 24`} fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{tpi} TPI</span>
          <span className="spec-sub">{tpi > 16 ? 'high-twist' : 'soft ply'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 629. Needle Eye mm */
export const Cell629NeedleEye: React.FC = () => {
  const [mm, setMm] = useState(0.9);
  const onStep = useCallback(() => setMm(prev => Number((stepBoundedWalk(Math.round(prev * 10), 5, 16) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 629, interval: [1600, 2500], onStep });
  const bore = Number((1.5 + mm * 1.4).toFixed(1));

  return (
    <SpecimenCell id={629} label="Needle Eye mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <path d="M 8 16 L 86 11 C 94 11 98 14 98 16 C 98 18 94 21 86 21 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          <ellipse cx="76" cy="16" rx="10" ry={bore} fill="var(--cell-bg)" stroke="var(--accent)" strokeWidth="1.3" />
          <path d="M 60 8 Q 76 16 96 22" fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{mm.toFixed(1)} mm</span>
          <span className="spec-sub">eye bore</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 630. Pleat Pitch mm */
export const Cell630PleatPitch: React.FC = () => {
  const [pitch, setPitch] = useState(12);
  const onStep = useCallback(() => setPitch(prev => stepBoundedWalk(prev, 6, 24)), []);
  const loop = useAutonomousLoop({ id: 630, interval: [1550, 2400], onStep });
  const w = Math.max(5, Math.round(pitch * 0.62));

  return (
    <SpecimenCell id={630} label="Pleat Pitch mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <polyline fill="none" stroke="var(--ink)" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" points={`8,25 ${8 + w},7 ${8 + w * 2},25 ${8 + w * 3},7 ${8 + w * 4},25 ${8 + w * 5},7 ${8 + w * 6},25`} />
          <line x1={8 + w} y1="28" x2={8 + w * 3} y2="28" stroke="var(--accent)" strokeWidth="1.4" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{pitch} mm</span>
          <span className="spec-sub">knife fold</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <rect x="6" y="6" width="34" height="34" rx="2" fill="var(--track)" stroke="var(--line)" strokeWidth="1.4" />
          {[14, 22, 30].map(p => (
            <g key={p}>
              <line x1={p} y1="6" x2={p} y2="40" stroke="var(--line)" strokeWidth="0.7" />
              <line x1="6" y1={p} x2="40" y2={p} stroke="var(--line)" strokeWidth="0.7" />
            </g>
          ))}
          <line x1="7" y1="39" x2="39" y2={39 - Math.tan((deg * Math.PI) / 180) * 19} stroke="var(--accent)" strokeWidth="2.3" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{deg}°</span>
          <span className="spec-sub">true bias grain</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <rect x="8" y="8" width="92" height="16" rx="2" fill="var(--track)" />
          <line x1="10" y1="12" x2="98" y2="12" stroke="var(--ink)" strokeWidth="1.3" strokeDasharray="4 2" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="1.5" points="10,23 18,12 26,23 34,12 42,23 50,12 58,23 66,12 74,23 82,12 90,23 98,12" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{mm} mm</span>
          <span className="spec-sub">4-thread serge</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 48 48" width="44" height="44" className="spec-svg" aria-hidden="true">
          <g transform={`rotate(${rot} 24 24)`} style={{ transition: 'transform 0.4s ease' }}>
            <circle cx="24" cy="24" r="16" fill="var(--track)" stroke="var(--ink)" strokeWidth="2.8" strokeDasharray="3 3" />
            <circle cx="24" cy="24" r="7" fill="none" stroke="var(--accent)" strokeWidth="1.6" />
          </g>
          <circle cx="24" cy="24" r="2.4" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{teeth}</span>
          <span className="spec-sub">wire teeth/in²</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 634. Felting Shrink % */
export const Cell634FeltingShrink: React.FC = () => {
  const [shrink, setShrink] = useState(24);
  const onStep = useCallback(() => setShrink(prev => stepBoundedWalk(prev, 12, 38)), []);
  const loop = useAutonomousLoop({ id: 634, interval: [1600, 2500], onStep });
  const size = Math.round(30 - (shrink / 40) * 11);
  const off = (44 - size) / 2;

  return (
    <SpecimenCell id={634} label="Felting Shrink %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 44" width="40" height="40" className="spec-svg" aria-hidden="true">
          <rect x="6" y="6" width="32" height="32" rx="3" fill="none" stroke="var(--muted)" strokeWidth="1.3" strokeDasharray="3 2" />
          <rect x={off} y={off} width={size} height={size} rx="2.5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" style={{ transition: 'all 0.4s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout" style={{ color: 'var(--accent)' }}>−{shrink}%</span>
          <span className="spec-sub">wet fulling</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 48 46" width="44" height="42" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="6" x2="42" y2="6" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" />
          {[14, 24, 34].map(x => <line key={x} x1={x} y1="6" x2={x} y2="41" stroke="var(--muted)" strokeWidth="1.2" />)}
          {Array.from({ length: tiers }, (_, i) => (
            <rect key={i} x={10 + (i % 2) * 8} y={10 + i * 6.5} width="16" height="4.2" rx="2" fill={i % 2 === 0 ? 'var(--accent)' : 'var(--ink)'} />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{tiers * 4} knots</span>
          <span className="spec-sub">{tiers} square tiers</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <rect x="8" y="6" width="92" height="20" rx="2" fill="var(--track)" />
          <line x1="12" y1="10" x2="96" y2="10" stroke="var(--accent)" strokeWidth="2.4" strokeDasharray="5 2" />
          {[22, 42, 62, 82].map(x => (
            <path key={x} d={`M ${x} 10 Q ${x + 6} 21 ${x + 12} 10`} fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{picks}t</span>
          <span className="spec-sub">selvedge tuck</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 637. Reed Dent EPI */
export const Cell637ReedDentEPI: React.FC = () => {
  const [epi, setEpi] = useState(24);
  const onStep = useCallback(() => setEpi(prev => stepBoundedWalk(prev, 12, 36)), []);
  const loop = useAutonomousLoop({ id: 637, interval: [1600, 2500], onStep });
  const dents = Math.max(5, Math.min(11, Math.round(epi / 3.5)));

  return (
    <SpecimenCell id={637} label="Reed Dent EPI" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <line x1="8" y1="6" x2="100" y2="6" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="8" y1="26" x2="100" y2="26" stroke="var(--ink)" strokeWidth="2.4" strokeLinecap="round" />
          {Array.from({ length: dents }, (_, i) => (
            <line key={i} x1={14 + (i * 80) / (dents - 1)} y1="7" x2={14 + (i * 80) / (dents - 1)} y2="25" stroke={i % 2 === 0 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.8" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{epi} EPI</span>
          <span className="spec-sub">{Math.round(epi / 2)} dent/in</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 638. Zipper Teeth/cm */
export const Cell638ZipperTeeth: React.FC = () => {
  const [openPct, setOpenPct] = useState(60);
  const onStep = useCallback(() => setOpenPct(prev => stepBoundedWalk(prev, 15, 95)), []);
  const loop = useAutonomousLoop({ id: 638, interval: [1450, 2250], onStep });
  const pullY = Math.round(6 + (openPct / 100) * 30);

  return (
    <SpecimenCell id={638} label="Zipper Teeth/cm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 40 46" width="36" height="42" className="spec-svg" aria-hidden="true">
          <line x1="8" y1="4" x2="20" y2={pullY} stroke="var(--ink)" strokeWidth="2.2" strokeDasharray="2.5 2" />
          <line x1="32" y1="4" x2="20" y2={pullY} stroke="var(--ink)" strokeWidth="2.2" strokeDasharray="2.5 2" />
          <line x1="20" y1={pullY} x2="20" y2="42" stroke="var(--accent)" strokeWidth="3.5" strokeDasharray="3 1.5" />
          <rect x="15" y={pullY - 3} width="10" height="7" rx="2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{openPct}%</span>
          <span className="spec-sub">interlock slider</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <rect x="8" y="8" width="92" height="16" rx="3" fill="var(--track)" />
          <polyline fill="none" stroke="var(--accent)" strokeWidth="1.9" strokeLinejoin="round" points="16,10 22,22 28,10 34,22 40,10 46,22 52,10 58,22 64,10 70,22 76,10 82,22 88,10 92,22" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{bars}z</span>
          <span className="spec-sub">stress bar tack</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <path d="M 10 8 L 23 21 L 36 8 M 10 38 L 23 25 L 36 38" fill="none" stroke="var(--ink)" strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="23" cy="23" r="3" fill="var(--accent)" />
          <rect x="7" y="4" width="6" height="9" rx="2" fill="var(--accent-2)" />
          <rect x="33" y="4" width="6" height="9" rx="2" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{pairs} prs</span>
          <span className="spec-sub">cross-twist</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <rect x="8" y="4" width="92" height="24" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.1" />
          {Array.from({ length: Math.min(8, dots) }, (_, i) => (
            <circle key={i} cx={19 + (i % 4) * 23} cy={11 + Math.floor(i / 4) * 10} r="3.4" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="0.9" />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{dots} drops</span>
          <span className="spec-sub">canting resist</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <ellipse cx="20" cy="22" rx="13" ry="17" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.5" />
          <ellipse cx="20" cy="22" rx="8" ry="11" fill="none" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="3 2" />
          <path d="M 33 22 Q 40 16 44 10" fill="none" stroke="var(--accent)" strokeWidth="1.7" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{meters}m</span>
          <span className="spec-sub">single filament</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          {[12, 21, 30, 39].map((y, idx) => (
            <polyline key={y} fill="none" stroke={idx % 2 === 0 ? 'var(--ink)' : 'var(--accent)'} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={`8,${y} 24,${y - 6} 40,${y}`} />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{cols}×V</span>
          <span className="spec-sub">broken twill</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 32" width="104" height="30" className="spec-svg" aria-hidden="true">
          <rect x="8" y="13" width="38" height="7" rx="3.5" fill="var(--accent-2)" stroke="var(--ink)" strokeWidth="1.2" />
          <path d="M 46 16.5 L 88 16.5 C 94 16.5 96 9 88 10 C 83 10 83 14 87 14" fill="none" stroke="var(--ink)" strokeWidth={1.6 + idx * 0.35} strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{sizes[idx].toFixed(1)} mm</span>
          <span className="spec-sub">US {['C', 'E', 'G', 'I', 'K', 'L'][idx]}</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <rect x="6" y="6" width="34" height="34" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" />
          <rect x="6" y="16" width="34" height="7" fill="var(--accent)" opacity="0.65" />
          <rect x="16" y="6" width="7" height="34" fill="var(--green)" opacity="0.65" />
          <line x1="27" y1="6" x2="27" y2="40" stroke="var(--ink)" strokeWidth="2" />
          <line x1="6" y1="27" x2="40" y2="27" stroke="var(--ink)" strokeWidth="2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{sett} ends</span>
          <span className="spec-sub">warp × weft sett</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <rect x="19" y="19" width="8" height="8" fill="var(--accent)" />
          {Array.from({ length: rings }, (_, i) => (
            <rect key={i} x={15 - i * 3} y={15 - i * 3} width={16 + i * 6} height={16 + i * 6} fill="none" stroke={i % 2 === 0 ? 'var(--ink)' : 'var(--accent-2)'} strokeWidth="1.8" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{rings * 4 + 1} pc</span>
          <span className="spec-sub">hearth block</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          {[14, 24, 34].map(x => (
            <path key={x} d={`M ${x} 8 Q ${x - 3} 22 ${x} 36`} fill="none" stroke="var(--ink)" strokeWidth="1.7" />
          ))}
          <polyline fill="none" stroke="var(--accent)" strokeWidth="1.6" strokeLinecap="round" points="14,15 24,22 34,15 24,29 14,22" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{ratio}:1</span>
          <span className="spec-sub">honeycomb gather</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 648. Raglan Slope ° */
export const Cell648RaglanSlope: React.FC = () => {
  const [deg, setDeg] = useState(48);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, 36, 58)), []);
  const loop = useAutonomousLoop({ id: 648, interval: [1600, 2500], onStep });
  const endY = Math.round(12 + ((deg - 30) / 30) * 18);

  return (
    <SpecimenCell id={648} label="Raglan Slope °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 48 44" width="44" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 16 10 L 32 10 L 42 22 L 36 38 L 12 38 L 6 22 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.4" strokeLinejoin="round" />
          <line x1="17" y1="10" x2="12" y2={endY} stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 2" />
          <line x1="31" y1="10" x2="36" y2={endY} stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{deg}°</span>
          <span className="spec-sub">yoke seam</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 649. Steam Press Bar */
export const Cell649SteamPressBar: React.FC = () => {
  const [bar, setBar] = useState(3.4);
  const onStep = useCallback(() => setBar(prev => Number((stepBoundedWalk(Math.round(prev * 10), 18, 48) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 649, interval: [1550, 2400], onStep });
  const jets = Math.max(2, Math.round(bar));

  return (
    <SpecimenCell id={649} label="Steam Press Bar" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 50 44" width="46" height="40" className="spec-svg" aria-hidden="true">
          <path d="M 10 18 L 38 18 L 43 24 L 7 24 Z" fill="var(--ink)" />
          <path d="M 18 18 L 20 11 L 32 11" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          {Array.from({ length: jets }, (_, i) => (
            <line key={i} x1={12 + i * 7} y1="26" x2={10 + i * 7} y2="36" stroke="var(--accent)" strokeWidth="1.5" strokeDasharray="2 2" strokeLinecap="round" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-readout">{bar.toFixed(1)} bar</span>
          <span className="spec-sub">145°C buck</span>
        </div>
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
  const w = Number((1.2 + idx * 1.1).toFixed(1));

  return (
    <SpecimenCell id={650} label="Denier Weight g" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 108 30" width="104" height="28" className="spec-svg" aria-hidden="true">
          <line x1="10" y1="15" x2="98" y2="15" stroke="var(--track)" strokeWidth="9" strokeLinecap="round" />
          <line x1="10" y1="15" x2="98" y2="15" stroke="var(--accent)" strokeWidth={w} strokeLinecap="round" style={{ transition: 'stroke-width 0.35s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-readout" style={{ fontSize: '0.96rem' }}>{opts[idx]}D</span>
          <span className="spec-sub">{opts[idx]}g / 9km</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
