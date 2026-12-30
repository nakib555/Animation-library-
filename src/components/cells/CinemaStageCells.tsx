import React, { useCallback, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { stepBoundedWalk } from '../../utils/numberMotion';

/* 741. 24fps Film Gate */
export const Cell741FilmGate24fps: React.FC = () => {
  const [frame, setFrame] = useState(1);
  const onStep = useCallback(() => setFrame(f => (f >= 24 ? 1 : f + 1)), []);
  const loop = useAutonomousLoop({ id: 741, interval: [950, 1400], onStep });
  const off = (frame % 4) * 3;

  return (
    <SpecimenCell id={741} label="24fps Film Gate" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="6" y="4" width="30" height="34" rx="2" fill="var(--track)" opacity="0.3" stroke="var(--ink)" strokeWidth="1.3" />
          {[0, 1, 2, 3].map(i => (
            <g key={i}>
              <rect x="8.5" y={6 + ((i * 8 + off) % 30)} width="3.5" height="4.5" rx="0.8" fill="var(--ink)" />
              <rect x="30" y={6 + ((i * 8 + off) % 30)} width="3.5" height="4.5" rx="0.8" fill="var(--ink)" />
            </g>
          ))}
          <rect x="14" y="13" width="14" height="16" rx="1" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">f/{String(frame).padStart(2, '0')}</span>
          <span className="spec-sub">24 fps gate</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 742. Shutter 180° Disc */
export const Cell742Shutter180Disc: React.FC = () => {
  const angles = [45, 90, 180, 270];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(i => (i + 1) % angles.length), [angles.length]);
  const loop = useAutonomousLoop({ id: 742, interval: [1450, 2250], onStep });
  const a = angles[idx];
  const rad = ((a - 90) * Math.PI) / 180;
  const x = 21 + 15 * Math.cos(rad);
  const y = 21 + 15 * Math.sin(rad);

  return (
    <SpecimenCell id={742} label="Shutter 180° Disc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="15.5" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.3" />
          <path d={`M 21 21 L 21 5.5 A 15.5 15.5 0 ${a > 180 ? 1 : 0} 1 ${x} ${y} Z`} fill="var(--accent)" />
          <circle cx="21" cy="21" r="3" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{a}°</span>
          <span className="spec-sub">1/{Math.round((360 / a) * 24)}s exp</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 743. Lens f-Stop Blades */
export const Cell743LensFStop: React.FC = () => {
  const stops = ['1.4', '2.0', '2.8', '4.0', '5.6', '8.0', '11'];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(i => (i + 1) % stops.length), [stops.length]);
  const loop = useAutonomousLoop({ id: 743, interval: [1400, 2200], onStep });
  const rHole = Math.max(3, 13.5 - idx * 1.6);

  return (
    <SpecimenCell id={743} label="Lens f-Stop Blades" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16.5" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.4" />
          {[0, 60, 120, 180, 240, 300].map(a => (
            <line key={a} x1="21" y1="21" x2={21 + 16 * Math.cos((a * Math.PI) / 180)} y2={21 + 16 * Math.sin((a * Math.PI) / 180)} stroke="var(--muted)" strokeWidth="0.9" opacity="0.5" />
          ))}
          <circle cx="21" cy="21" r={rHole} fill="var(--cell-bg)" stroke="var(--accent)" strokeWidth="1.4" style={{ transition: 'r 0.3s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">ƒ/{stops[idx]}</span>
          <span className="spec-sub">6-blade iris</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 744. SMPTE Timecode */
export const Cell744SMPTETimecode: React.FC = () => {
  const [ff, setFf] = useState(8);
  const onStep = useCallback(() => setFf(f => (f + 5) % 24), []);
  const loop = useAutonomousLoop({ id: 744, interval: [900, 1450], onStep });

  return (
    <SpecimenCell id={744} label="SMPTE Timecode" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="4" width="96" height="22" rx="4" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx="14" cy="15" r="2.8" fill="var(--accent)" />
          <rect x="22" y="12" width="70" height="6" rx="2" fill="var(--track)" opacity="0.3" />
          <rect x="22" y="12" width={Math.max(4, (ff / 24) * 70)} height="6" rx="2" fill="var(--accent)" style={{ transition: 'width 0.25s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem' }}>01:04:12:{String(ff).padStart(2, '0')}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 745. Clapper Slate */
export const Cell745ClapperSlate: React.FC = () => {
  const [take, setTake] = useState(1);
  const [clap, setClap] = useState(false);
  const onStep = useCallback(() => {
    setTake(t => (t >= 12 ? 1 : t + 1));
    setClap(c => !c);
  }, []);
  const loop = useAutonomousLoop({ id: 745, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={745} label="Clapper Slate" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <rect x="7" y="16" width="32" height="21" rx="2" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.3" />
          <line x1="12" y1="23" x2="34" y2="23" stroke="var(--dark-card-ink)" strokeWidth="1.1" opacity="0.7" />
          <line x1="12" y1="30" x2="28" y2="30" stroke="var(--dark-card-ink)" strokeWidth="1.1" opacity="0.7" />
          <g transform={`rotate(${clap ? 0 : -22} 7 15)`} style={{ transition: 'transform 0.2s ease' }}>
            <rect x="7" y="10" width="32" height="5" rx="1" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">TK {take}</span>
          <span className="spec-sub">SCENE 4 · {clap ? 'MARK' : 'SET'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 746. Anamorphic 2.39 */
export const Cell746Anamorphic239: React.FC = () => {
  const ratios = ['1.33', '1.85', '2.39'];
  const [idx, setIdx] = useState(2);
  const onStep = useCallback(() => setIdx(i => (i + 1) % ratios.length), [ratios.length]);
  const loop = useAutonomousLoop({ id: 746, interval: [1550, 2400], onStep });
  const h = [22, 16, 12][idx];
  const y = 15 - h / 2;

  return (
    <SpecimenCell id={746} label="Anamorphic 2.39" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="14" y="3" width="76" height="24" rx="2" fill="var(--dark-card)" opacity="0.85" />
          <rect x="14" y={y} width="76" height={h} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" style={{ transition: 'all 0.35s ease' }} />
          <line x1="18" y1="15" x2="86" y2="15" stroke="var(--accent)" strokeWidth="0.9" opacity="0.5" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{ratios[idx]}:1</span>
          <span className="spec-sub">scope gate</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 747. Gel Temp Kelvin */
export const Cell747GelTempKelvin: React.FC = () => {
  const ks = [2700, 3200, 4400, 5600, 6500];
  const [idx, setIdx] = useState(1);
  const onStep = useCallback(() => setIdx(i => (i + 1) % ks.length), [ks.length]);
  const loop = useAutonomousLoop({ id: 747, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={747} label="Gel Temp Kelvin" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 44 42" width="44" height="42" aria-hidden="true">
          <rect x="8" y="6" width="28" height="30" rx="4" fill={idx <= 1 ? 'var(--accent-2)' : 'var(--accent)'} opacity={0.22 + idx * 0.12} stroke="var(--ink)" strokeWidth="1.3" />
          <rect x="13" y="11" width="18" height="20" rx="2" fill="none" stroke="var(--ink)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="22" cy="21" r="4" fill={idx <= 1 ? 'var(--accent-2)' : 'var(--accent)'} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: idx <= 1 ? 'var(--accent-2)' : 'var(--ink)' }}>{ks[idx]}K</span>
          <span className="spec-sub">{idx <= 1 ? 'CTO warm' : 'CTB cool'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 748. Dolly Track m */
export const Cell748DollyTrack: React.FC = () => {
  const [m, setM] = useState(4);
  const onStep = useCallback(() => setM(p => (p >= 12 ? 1 : p + 2)), []);
  const loop = useAutonomousLoop({ id: 748, interval: [1450, 2250], onStep });
  const x = 14 + Math.round((m / 12) * 70);

  return (
    <SpecimenCell id={748} label="Dolly Track m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="22" x2="96" y2="22" stroke="var(--ink)" strokeWidth="2" />
          {[14, 28, 42, 56, 70, 84, 92].map(tx => (
            <line key={tx} x1={tx} y1="22" x2={tx} y2="26" stroke="var(--muted)" strokeWidth="1.5" />
          ))}
          <rect x={x - 7} y="9" width="14" height="9" rx="2" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1.1" style={{ transition: 'x 0.35s ease' }} />
          <circle cx={x - 4} cy="20" r="2.2" fill="var(--ink)" />
          <circle cx={x + 4} cy="20" r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{m} m</span>
          <span className="spec-sub">track mark</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 749. Rack Focus Plane */
export const Cell749RackFocusPlane: React.FC = () => {
  const [near, setNear] = useState(true);
  const onStep = useCallback(() => setNear(n => !n), []);
  const loop = useAutonomousLoop({ id: 749, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={749} label="Rack Focus Plane" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <rect x="6" y="13" width="10" height="16" rx="2" fill={near ? 'var(--accent)' : 'var(--track)'} stroke="var(--ink)" strokeWidth={near ? 1.6 : 0.9} opacity={near ? 1 : 0.45} />
          <rect x="28" y="8" width="12" height="26" rx="2" fill={!near ? 'var(--accent)' : 'var(--track)'} stroke="var(--ink)" strokeWidth={!near ? 1.6 : 0.9} opacity={!near ? 1 : 0.45} />
          <line x1={near ? 11 : 34} y1="4" x2={near ? 11 : 34} y2="38" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="2 2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{near ? '1.2m' : '8.5m'}</span>
          <span className="spec-sub">{near ? 'FG sharp' : 'BG sharp'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 750. DMX Dimmer Ch */
export const Cell750DMXDimmerCh: React.FC = () => {
  const [dmx, setDmx] = useState(192);
  const onStep = useCallback(() => setDmx(prev => stepBoundedWalk(prev, 16, 255)), []);
  const loop = useAutonomousLoop({ id: 750, interval: [1450, 2250], onStep });
  const h = Math.round((dmx / 255) * 26);

  return (
    <SpecimenCell id={750} label="DMX Dimmer Ch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="13" y="5" width="16" height="32" rx="3" fill="var(--track)" opacity="0.32" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="15" y={35 - h} width="12" height={h} rx="2" fill="var(--accent)" style={{ transition: 'all 0.3s ease' }} />
          <rect x="10" y={33 - h} width="22" height="5" rx="1.5" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{dmx}</span>
          <span className="spec-sub">{Math.round((dmx / 255) * 100)}% DMX</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 751. Barn Doors Crop */
export const Cell751BarnDoorsCrop: React.FC = () => {
  const [deg, setDeg] = useState(35);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, 15, 75)), []);
  const loop = useAutonomousLoop({ id: 751, interval: [1550, 2400], onStep });
  const spread = 5 + Math.round((deg / 75) * 14);

  return (
    <SpecimenCell id={751} label="Barn Doors Crop" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 46 42" width="46" height="42" aria-hidden="true">
          <polygon points={`15,21 41,${21 - spread} 41,${21 + spread}`} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
          <rect x="5" y="13" width="10" height="16" rx="2" fill="var(--ink)" />
          <line x1="15" y1="13" x2="24" y2={15 - spread * 0.45} stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="15" y1="29" x2="24" y2={27 + spread * 0.45} stroke="var(--ink)" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg}°</span>
          <span className="spec-sub">4-leaf cut</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 752. 35mm Sprocket ft */
export const Cell752Sprocket35mm: React.FC = () => {
  const [ft, setFt] = useState(400);
  const onStep = useCallback(() => setFt(f => (f <= 50 ? 1000 : f - 75)), []);
  const loop = useAutonomousLoop({ id: 752, interval: [1450, 2250], onStep });
  const rFilm = 5 + Math.round((ft / 1000) * 11);

  return (
    <SpecimenCell id={752} label="35mm Sprocket ft" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <circle cx="21" cy="21" r={rFilm} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" style={{ transition: 'r 0.35s ease' }} />
          <circle cx="21" cy="21" r="3.5" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{ft}ft</span>
          <span className="spec-sub">{Math.round(ft / 90)}m left</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 753. Aspect Matte Frame */
export const Cell753AspectMatteFrame: React.FC = () => {
  const masks = ['4:3', '16:9', '1.85', '2.00'];
  const [idx, setIdx] = useState(1);
  const onStep = useCallback(() => setIdx(i => (i + 1) % masks.length), [masks.length]);
  const loop = useAutonomousLoop({ id: 753, interval: [1550, 2400], onStep });
  const w = [54, 70, 74, 80][idx];

  return (
    <SpecimenCell id={753} label="Aspect Matte Frame" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="12" y="4" width="80" height="22" rx="2" fill="var(--track)" opacity="0.28" stroke="var(--line)" strokeWidth="1" />
          <rect x={52 - w / 2} y="6" width={w} height="18" rx="1" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" style={{ transition: 'all 0.3s ease' }} />
          <circle cx="52" cy="15" r="2" fill="var(--ink)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{masks[idx]}</span>
          <span className="spec-sub">ground glass</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 754. Stage Cue LX# */
export const Cell754StageCueLX: React.FC = () => {
  const [cue, setCue] = useState(18);
  const onStep = useCallback(() => setCue(c => (c >= 48 ? 1 : c + 3)), []);
  const loop = useAutonomousLoop({ id: 754, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={754} label="Stage Cue LX#" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="5" y="7" width="32" height="28" rx="5" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.3" />
          <circle cx="21" cy="21" r="8" fill="var(--green)" opacity="0.85" />
          <polygon points="19,17 26,21 19,25" fill="var(--dark-card)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: 'var(--accent)' }}>LX {cue}</span>
          <span className="spec-sub">GO standby</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 755. Follow Spot Iris */
export const Cell755FollowSpotIris: React.FC = () => {
  const [pct, setPct] = useState(65);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 20, 100)), []);
  const loop = useAutonomousLoop({ id: 755, interval: [1500, 2350], onStep });
  const r = 4 + (pct / 100) * 11;

  return (
    <SpecimenCell id={755} label="Follow Spot Iris" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.2" />
          <circle cx="21" cy="21" r={r + 2.5} fill="var(--accent-soft)" opacity="0.5" />
          <circle cx="21" cy="21" r={r} fill="var(--accent-2)" style={{ transition: 'r 0.3s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{pct}%</span>
          <span className="spec-sub">spot beam</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 756. Cardioid Boom ° */
export const Cell756CardioidBoom: React.FC = () => {
  const [deg, setDeg] = useState(15);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, -45, 45)), []);
  const loop = useAutonomousLoop({ id: 756, interval: [1550, 2400], onStep });
  const rad = ((deg - 90) * Math.PI) / 180;

  return (
    <SpecimenCell id={756} label="Cardioid Boom °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <path d="M 21 29 C 9 29 7 15 14 9 C 18 6 24 6 28 9 C 35 15 33 29 21 29 Z" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
          <line x1="21" y1="22" x2={21 + Math.cos(rad) * 14} y2={22 + Math.sin(rad) * 14} stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="21" cy="22" r="2.2" fill="var(--ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg >= 0 ? `+${deg}` : deg}°</span>
          <span className="spec-sub">off-axis reject</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 757. Fly Loft Batten */
export const Cell757FlyLoftBatten: React.FC = () => {
  const [pipe, setPipe] = useState(14);
  const onStep = useCallback(() => setPipe(prev => stepBoundedWalk(prev, 2, 28)), []);
  const loop = useAutonomousLoop({ id: 757, interval: [1600, 2500], onStep });
  const barY = 34 - Math.round(((pipe - 2) / 26) * 22);

  return (
    <SpecimenCell id={757} label="Fly Loft Batten" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="4" y1="6" x2="38" y2="6" stroke="var(--ink)" strokeWidth="2" />
          <circle cx="11" cy="8" r="2" fill="var(--muted)" />
          <circle cx="31" cy="8" r="2" fill="var(--muted)" />
          <line x1="11" y1="10" x2="11" y2={barY} stroke="var(--muted)" strokeWidth="1.1" />
          <line x1="31" y1="10" x2="31" y2={barY} stroke="var(--muted)" strokeWidth="1.1" />
          <rect x="6" y={barY} width="30" height="4" rx="1.5" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">+{(pipe * 0.5).toFixed(1)}m</span>
          <span className="spec-sub">trim rail #{pipe}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 758. Stage Revolve ° */
export const Cell758StageRevolve: React.FC = () => {
  const [deg, setDeg] = useState(90);
  const onStep = useCallback(() => setDeg(d => (d + 90) % 360), []);
  const loop = useAutonomousLoop({ id: 758, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={758} label="Stage Revolve °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <g transform={`rotate(${deg} 21 21)`} style={{ transition: 'transform 0.4s ease' }}>
            <circle cx="21" cy="21" r="11" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
            <line x1="21" y1="6" x2="21" y2="36" stroke="var(--ink)" strokeWidth="1.2" />
            <polygon points="21,6 18,11 24,11" fill="var(--accent)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{deg}°</span>
          <span className="spec-sub">act turntable</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 759. Silver Grain ISO */
export const Cell759SilverGrainISO: React.FC = () => {
  const isos = [50, 100, 250, 500, 800, 3200];
  const [idx, setIdx] = useState(3);
  const onStep = useCallback(() => setIdx(i => (i + 1) % isos.length), [isos.length]);
  const loop = useAutonomousLoop({ id: 759, interval: [1500, 2350], onStep });
  const dots = 4 + idx * 3;

  return (
    <SpecimenCell id={759} label="Silver Grain ISO" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="5" y="6" width="32" height="30" rx="4" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.1" />
          {Array.from({ length: dots }, (_, i) => (
            <circle
              key={i}
              cx={10 + ((i * 7 + idx * 3) % 22)}
              cy={11 + ((i * 11 + idx * 5) % 20)}
              r={0.8 + (idx > 3 ? 0.5 : 0)}
              fill="var(--dark-card-ink)"
              opacity="0.85"
            />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">ISO {isos[idx]}</span>
          <span className="spec-sub">halide stock</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 760. Vectorscope Hue */
export const Cell760VectorscopeHue: React.FC = () => {
  const [hue, setHue] = useState(124);
  const onStep = useCallback(() => setHue(h => (h + 40) % 360), []);
  const loop = useAutonomousLoop({ id: 760, interval: [1450, 2250], onStep });
  const rad = (hue * Math.PI) / 180;

  return (
    <SpecimenCell id={760} label="Vectorscope Hue" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="5" y1="21" x2="37" y2="21" stroke="var(--muted)" strokeWidth="0.7" opacity="0.5" />
          <line x1="21" y1="5" x2="21" y2="37" stroke="var(--muted)" strokeWidth="0.7" opacity="0.5" />
          <circle cx="21" cy="21" r="10" fill="none" stroke="var(--muted)" strokeWidth="0.7" strokeDasharray="2 2" opacity="0.6" />
          <line x1="21" y1="21" x2={21 + 13 * Math.cos(rad)} y2={21 + 13 * Math.sin(rad)} stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
          <circle cx={21 + 13 * Math.cos(rad)} cy={21 + 13 * Math.sin(rad)} r="2.2" fill="var(--green)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{hue}°</span>
          <span className="spec-sub">chroma target</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 761. Luma IRE Scope */
export const Cell761LumaIREScope: React.FC = () => {
  const [ire, setIre] = useState(72);
  const onStep = useCallback(() => setIre(prev => stepBoundedWalk(prev, 15, 98)), []);
  const loop = useAutonomousLoop({ id: 761, interval: [1550, 2400], onStep });
  const peakY = 26 - Math.round((ire / 100) * 20);

  return (
    <SpecimenCell id={761} label="Luma IRE Scope" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="3" width="96" height="24" rx="3" fill="var(--dark-card)" />
          <line x1="6" y1="7" x2="98" y2="7" stroke="var(--muted)" strokeDasharray="2 2" strokeWidth="0.8" opacity="0.6" />
          <path d={`M 8 24 Q 26 ${peakY + 6} 44 ${peakY} T 76 ${peakY + 4} T 96 22`} fill="none" stroke="var(--green)" strokeWidth="1.6" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{ire} IRE</span>
          <span className="spec-sub">Rec.709 peak</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 762. Foley Impact ms */
export const Cell762FoleyImpact: React.FC = () => {
  const [ms, setMs] = useState(12);
  const onStep = useCallback(() => setMs(prev => stepBoundedWalk(prev, -18, 18)), []);
  const loop = useAutonomousLoop({ id: 762, interval: [1500, 2350], onStep });
  const sx = 52 + Math.round((ms / 18) * 28);

  return (
    <SpecimenCell id={762} label="Foley Impact ms" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="52" y1="3" x2="52" y2="27" stroke="var(--muted)" strokeDasharray="2 2" strokeWidth="1" />
          <line x1="6" y1="18" x2="98" y2="18" stroke="var(--line)" strokeWidth="1" />
          <polyline points={`10,18 ${sx - 6},18 ${sx},4 ${sx + 5},26 ${sx + 10},18 94,18`} fill="none" stroke="var(--accent)" strokeWidth="1.7" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{ms >= 0 ? `+${ms}` : ms}ms</span>
          <span className="spec-sub">footstep sync</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 763. Horizon Gimbal */
export const Cell763HorizonGimbal: React.FC = () => {
  const [err, setErr] = useState(0.4);
  const onStep = useCallback(() => setErr(prev => Number((stepBoundedWalk(Math.round(prev * 10), 1, 22) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 763, interval: [1550, 2400], onStep });
  const tilt = (err - 1.1) * 8;

  return (
    <SpecimenCell id={763} label="Horizon Gimbal" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="none" stroke="var(--track)" strokeWidth="2.5" />
          <circle cx="21" cy="21" r="12" fill="none" stroke="var(--muted)" strokeWidth="1" />
          <g transform={`rotate(${tilt.toFixed(1)} 21 21)`}>
            <line x1="8" y1="21" x2="34" y2="21" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" />
            <rect x="16" y="16" width="10" height="10" rx="2" fill="var(--ink)" />
          </g>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">±{err.toFixed(1)}°</span>
          <span className="spec-sub">3-axis steady</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 764. Haze Beam Cone % */
export const Cell764HazeBeamCone: React.FC = () => {
  const [haze, setHaze] = useState(38);
  const onStep = useCallback(() => setHaze(prev => stepBoundedWalk(prev, 12, 85)), []);
  const loop = useAutonomousLoop({ id: 764, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={764} label="Haze Beam Cone %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="3" width="96" height="24" rx="4" fill="var(--dark-card)" />
          <rect x="8" y="11" width="8" height="8" rx="1.5" fill="var(--dark-card-ink)" />
          <polygon points="16,13 96,4 96,26 16,17" fill="var(--accent-2)" opacity={(0.18 + (haze / 100) * 0.65).toFixed(2)} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{haze}%</span>
          <span className="spec-sub">glycol density</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 765. Gobo Shadow Wheel */
export const Cell765GoboShadowWheel: React.FC = () => {
  const [slot, setSlot] = useState(1);
  const onStep = useCallback(() => setSlot(s => (s >= 6 ? 1 : s + 1)), []);
  const loop = useAutonomousLoop({ id: 765, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={765} label="Gobo Shadow Wheel" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.2" />
          {[0, 1, 2, 3, 4, 5].map(i => {
            const a = ((i * 60 - 90) * Math.PI) / 180;
            const active = i + 1 === slot;
            return (
              <circle
                key={i}
                cx={21 + Math.cos(a) * 10}
                cy={21 + Math.sin(a) * 10}
                r={active ? 4 : 3}
                fill={active ? 'var(--accent)' : 'var(--muted)'}
                opacity={active ? 1 : 0.45}
              />
            );
          })}
          <circle cx="21" cy="21" r="2.5" fill="var(--dark-card-ink)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">Gobo #{slot}</span>
          <span className="spec-sub">{slot * 60}° wheel</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 766. Prompter WPM */
export const Cell766PrompterWPM: React.FC = () => {
  const [wpm, setWpm] = useState(145);
  const onStep = useCallback(() => setWpm(prev => stepBoundedWalk(prev, 110, 190)), []);
  const loop = useAutonomousLoop({ id: 766, interval: [1550, 2400], onStep });
  const offset = Math.round(((wpm - 110) / 80) * 8);

  return (
    <SpecimenCell id={766} label="Prompter WPM" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="6" y="6" width="30" height="30" rx="4" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="10" y1={14 - offset * 0.4} x2="28" y2={14 - offset * 0.4} stroke="var(--muted)" strokeWidth="1.6" strokeLinecap="round" />
          <line x1="10" y1="21" x2="32" y2="21" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="10" y1={28 - offset * 0.4} x2="26" y2={28 - offset * 0.4} stroke="var(--dark-card-ink)" strokeWidth="1.6" strokeLinecap="round" />
          <polygon points="5,21 9,18 9,24" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{wpm} WPM</span>
          <span className="spec-sub">scroll pace</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 767. Storyboard Shot */
export const Cell767StoryboardShot: React.FC = () => {
  const [shot, setShot] = useState(1);
  const onStep = useCallback(() => setShot(s => (s >= 6 ? 1 : s + 1)), []);
  const loop = useAutonomousLoop({ id: 767, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={767} label="Storyboard Shot" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          {[0, 1, 2, 3, 4, 5].map(i => {
            const x = 6 + (i % 3) * 32;
            const y = 3 + Math.floor(i / 3) * 13;
            const active = i + 1 === shot;
            return (
              <g key={i}>
                <rect x={x} y={y} width="28" height="10" rx="2" fill={active ? 'var(--accent-soft)' : 'var(--track)'} stroke={active ? 'var(--accent)' : 'var(--line)'} strokeWidth="1.1" />
                {active && <circle cx={x + 14} cy={y + 5} r="2.2" fill="var(--accent)" />}
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Panel {shot}/6</span>
          <span className="spec-sub">frame slate</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 768. Optical Audio Strip */
export const Cell768OpticalAudioStrip: React.FC = () => {
  const [db, setDb] = useState(-12);
  const onStep = useCallback(() => setDb(prev => stepBoundedWalk(prev, -28, -2)), []);
  const loop = useAutonomousLoop({ id: 768, interval: [1450, 2250], onStep });
  const amp = Math.max(2, Math.round(((db + 30) / 28) * 11));

  return (
    <SpecimenCell id={768} label="Optical Audio Strip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="4" width="96" height="22" rx="3" fill="var(--dark-card)" />
          <path
            d={`M 8 15 L 20 ${15 - amp} L 32 ${15 - amp * 0.5} L 46 ${15 - amp * 0.9} L 62 ${15 - amp * 0.4} L 78 ${15 - amp} L 96 15 L 78 ${15 + amp} L 62 ${15 + amp * 0.4} L 46 ${15 + amp * 0.9} L 32 ${15 + amp * 0.5} L 20 ${15 + amp} Z`}
            fill="var(--accent-2)"
            opacity="0.85"
          />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{db} dB</span>
          <span className="spec-sub">cyan var-area</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 769. Moviola Edit Sync */
export const Cell769MoviolaEditSync: React.FC = () => {
  const [perf, setPerf] = useState(48);
  const onStep = useCallback(() => setPerf(p => (p >= 96 ? 16 : p + 16)), []);
  const loop = useAutonomousLoop({ id: 769, interval: [1400, 2200], onStep });
  const shift = (perf / 16) % 3;

  return (
    <SpecimenCell id={769} label="Moviola Edit Sync" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="4" width="96" height="10" rx="2" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <rect x="4" y="16" width="96" height="10" rx="2" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1" />
          {[0, 1, 2, 3, 4, 5].map(i => (
            <g key={i}>
              <rect x={10 + i * 15 + shift * 2} y="7" width="5" height="4" rx="1" fill="var(--ink)" />
              <rect x={10 + i * 15 + shift * 2} y="19" width="5" height="4" rx="1" fill="var(--accent)" />
            </g>
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">+{perf} perf</span>
          <span className="spec-sub">mag-pic lock</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 770. Proscenium Draw % */
export const Cell770ProsceniumDraw: React.FC = () => {
  const [openPct, setOpenPct] = useState(75);
  const onStep = useCallback(() => setOpenPct(prev => stepBoundedWalk(prev, 10, 100)), []);
  const loop = useAutonomousLoop({ id: 770, interval: [1550, 2400], onStep });
  const sideW = Math.round(((100 - openPct) / 100) * 44);

  return (
    <SpecimenCell id={770} label="Proscenium Draw %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="4" y="4" width="96" height="22" rx="3" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="5" y="5" width={sideW} height="20" fill="var(--accent)" />
          <rect x={99 - sideW} y="5" width={sideW} height="20" fill="var(--accent)" />
          <path d="M 4 4 Q 52 10 100 4" fill="none" stroke="var(--accent-2)" strokeWidth="2" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{openPct}% open</span>
          <span className="spec-sub">velvet tab</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
