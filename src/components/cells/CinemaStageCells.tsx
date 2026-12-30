import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 741. 24fps Film Gate */
export const Cell741FilmGate24fps: React.FC = () => {
  const [frame, setFrame] = useState(1);
  const onStep = useCallback(() => setFrame(f => (f >= 24 ? 1 : f + 1)), []);
  const loop = useAutonomousLoop({ id: 741, interval: [950, 1400], onStep });

  return (
    <SpecimenCell id={741} label="24fps Film Gate" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.24rem' }}>f/{String(frame).padStart(2, '0')}</span>
        <span className="roman-sub">24 fps gate</span>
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

  return (
    <SpecimenCell id={742} label="Shutter 180° Disc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 38" width="34" height="34" aria-hidden="true">
          <circle cx="19" cy="19" r="15" fill="var(--ink)" />
          <path d="M 19 19 L 19 4 A 15 15 0 0 1 19 34 Z" fill="var(--accent)" transform={`rotate(${angles[idx]} 19 19)`} />
        </svg>
        <span className="gauge-val">{angles[idx]}°</span>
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
  const rHole = Math.max(3, 14 - idx * 1.7);

  return (
    <SpecimenCell id={743} label="Lens f-Stop Blades" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 38" width="34" height="34" aria-hidden="true">
          <circle cx="19" cy="19" r="16" fill="var(--dark-card)" />
          <circle
            cx="19"
            cy="19"
            r="14"
            fill="var(--cell-bg)"
            style={{
              transformBox: 'fill-box',
              transformOrigin: 'center',
              transform: `scale(${(rHole / 14).toFixed(3)})`,
              transition: `transform ${0.3 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          />
        </svg>
        <span className="num-main" style={{ fontSize: '1.12rem' }}>ƒ/{stops[idx]}</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.08rem', fontFamily: 'var(--font-mono)' }}>01:04:12:{String(ff).padStart(2, '0')}</span>
        <span className="roman-sub">non-drop 24</span>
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
      <div className="fib-wrap">
        <div style={{ width: 54, height: 6, background: 'var(--ink)', transformOrigin: 'left center', transform: `rotate(${clap ? 0 : -18}deg)`, transition: 'transform 0.2s ease' }} />
        <span className="roman-sub">SCENE 4 · TAKE {take}</span>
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
  const h = [26, 20, 14][idx];

  return (
    <SpecimenCell id={746} label="Anamorphic 2.39" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 64, height: h, border: '2px solid var(--accent)', borderRadius: 2, transition: 'height 0.35s ease' }} />
        <span className="roman-sub">{ratios[idx]}:1 scope</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem', color: idx <= 1 ? 'var(--accent-2)' : 'var(--ink)' }}>{ks[idx]}K</span>
        <span className="roman-sub">{idx <= 1 ? 'tungsten CTO' : 'daylight CTB'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 748. Dolly Track m */
export const Cell748DollyTrack: React.FC = () => {
  const [m, setM] = useState(4);
  const onStep = useCallback(() => setM(p => (p >= 12 ? 1 : p + 2)), []);
  const loop = useAutonomousLoop({ id: 748, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={748} label="Dolly Track m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 72, height: 4, background: 'var(--track)', position: 'relative' }}>
          <span style={{ position: 'absolute', left: `${(m / 12) * 84}%`, top: -4, width: 10, height: 10, borderRadius: 2, background: 'var(--accent)', transition: 'left 0.4s ease' }} />
        </div>
        <span className="roman-sub">mark {m}m</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{near ? '1.2m' : '8.5m'}</span>
        <span className="roman-sub">{near ? 'FG sharp' : 'BG sharp'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 750. DMX Dimmer Ch */
export const Cell750DMXDimmerCh: React.FC = () => {
  const [dmx, setDmx] = useState(192);
  const onStep = useCallback(() => setDmx(prev => stepBoundedWalk(prev, 16, 255)), []);
  const loop = useAutonomousLoop({ id: 750, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={750} label="DMX Dimmer Ch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{dmx}/255</span>
        <span className="roman-sub">{Math.round((dmx / 255) * 100)}% dimmer</span>
      </div>
    </SpecimenCell>
  );
};

/* 751. Barn Doors Crop */
export const Cell751BarnDoorsCrop: React.FC = () => {
  const [deg, setDeg] = useState(35);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, 15, 75)), []);
  const loop = useAutonomousLoop({ id: 751, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={751} label="Barn Doors Crop" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{deg}° beam</span>
        <span className="roman-sub">4-leaf cut</span>
      </div>
    </SpecimenCell>
  );
};

/* 752. 35mm Sprocket ft */
export const Cell752Sprocket35mm: React.FC = () => {
  const [ft, setFt] = useState(400);
  const onStep = useCallback(() => setFt(f => (f <= 50 ? 1000 : f - 75)), []);
  const loop = useAutonomousLoop({ id: 752, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={752} label="35mm Sprocket ft" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.18rem' }}>{ft} ft</span>
        <span className="roman-sub">{Math.round(ft / 90)} min left</span>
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

  return (
    <SpecimenCell id={753} label="Aspect Matte Frame" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{masks[idx]}</span>
        <span className="roman-sub">ground glass</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem', color: 'var(--accent)' }}>LX {cue}</span>
        <span className="roman-sub">GO standby</span>
      </div>
    </SpecimenCell>
  );
};

/* 755. Follow Spot Iris */
export const Cell755FollowSpotIris: React.FC = () => {
  const [pct, setPct] = useState(65);
  const onStep = useCallback(() => setPct(prev => stepBoundedWalk(prev, 20, 100)), []);
  const loop = useAutonomousLoop({ id: 755, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={755} label="Follow Spot Iris" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 26, height: 26, borderRadius: '50%', background: 'var(--accent-2)', opacity: pct / 100, transform: `scale(${0.4 + (pct / 100) * 0.6})`, transition: 'transform 0.3s ease' }} />
        <span className="gauge-val">{pct}%</span>
      </div>
    </SpecimenCell>
  );
};

/* 756. Cardioid Boom ° */
export const Cell756CardioidBoom: React.FC = () => {
  const [deg, setDeg] = useState(15);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, -45, 45)), []);
  const loop = useAutonomousLoop({ id: 756, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={756} label="Cardioid Boom °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{deg >= 0 ? `+${deg}` : deg}°</span>
        <span className="roman-sub">off-axis reject</span>
      </div>
    </SpecimenCell>
  );
};

/* 757. Fly Loft Batten */
export const Cell757FlyLoftBatten: React.FC = () => {
  const [pipe, setPipe] = useState(14);
  const onStep = useCallback(() => setPipe(prev => stepBoundedWalk(prev, 2, 28)), []);
  const loop = useAutonomousLoop({ id: 757, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={757} label="Fly Loft Batten" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>+{pipe * 0.5}m</span>
        <span className="roman-sub">trim rail #{pipe}</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{deg}°</span>
        <span className="roman-sub">act turntable</span>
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

  return (
    <SpecimenCell id={759} label="Silver Grain ISO" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>ISO {isos[idx]}</span>
        <span className="roman-sub">halide stock</span>
      </div>
    </SpecimenCell>
  );
};

/* 760. Vectorscope Hue */
export const Cell760VectorscopeHue: React.FC = () => {
  const [hue, setHue] = useState(124);
  const onStep = useCallback(() => setHue(h => (h + 40) % 360), []);
  const loop = useAutonomousLoop({ id: 760, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={760} label="Vectorscope Hue" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 38" width="34" height="34" aria-hidden="true">
          <circle cx="19" cy="19" r="15" fill="none" stroke="var(--track)" strokeWidth="1.4" />
          <line x1="19" y1="19" x2={19 + 12 * Math.cos((hue * Math.PI) / 180)} y2={19 + 12 * Math.sin((hue * Math.PI) / 180)} stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="gauge-val">{hue}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 761. Luma IRE Scope */
export const Cell761LumaIREScope: React.FC = () => {
  const [ire, setIre] = useState(72);
  const onStep = useCallback(() => setIre(prev => stepBoundedWalk(prev, 15, 98)), []);
  const loop = useAutonomousLoop({ id: 761, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={761} label="Luma IRE Scope" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.22rem' }}>{ire} IRE</span>
        <span className="roman-sub">Rec.709 peak</span>
      </div>
    </SpecimenCell>
  );
};

/* 762. Foley Impact ms */
export const Cell762FoleyImpact: React.FC = () => {
  const [ms, setMs] = useState(12);
  const onStep = useCallback(() => setMs(prev => stepBoundedWalk(prev, -18, 18)), []);
  const loop = useAutonomousLoop({ id: 762, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={762} label="Foley Impact ms" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{ms >= 0 ? `+${ms}` : ms}ms</span>
        <span className="roman-sub">footstep sync</span>
      </div>
    </SpecimenCell>
  );
};

/* 763. Horizon Gimbal */
export const Cell763HorizonGimbal: React.FC = () => {
  const [err, setErr] = useState(0.4);
  const onStep = useCallback(() => setErr(prev => Number((stepBoundedWalk(Math.round(prev * 10), 1, 22) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 763, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={763} label="Horizon Gimbal" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>±{err.toFixed(1)}°</span>
        <span className="roman-sub">3-axis steady</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{haze}%</span>
        <span className="roman-sub">glycol density</span>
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
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>Gobo #{slot}</span>
        <span className="roman-sub">{slot * 60}° wheel</span>
      </div>
    </SpecimenCell>
  );
};

/* 766. Prompter WPM */
export const Cell766PrompterWPM: React.FC = () => {
  const [wpm, setWpm] = useState(145);
  const onStep = useCallback(() => setWpm(prev => stepBoundedWalk(prev, 110, 190)), []);
  const loop = useAutonomousLoop({ id: 766, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={766} label="Prompter WPM" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{wpm} WPM</span>
        <span className="roman-sub">scroll pace</span>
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
      <div className="fib-wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 14px)', gap: 3 }}>
          {[1, 2, 3, 4, 5, 6].map(n => (
            <span key={n} style={{ height: 10, borderRadius: 2, background: n === shot ? 'var(--accent)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="roman-sub">Panel {shot}/6</span>
      </div>
    </SpecimenCell>
  );
};

/* 768. Optical Audio Strip */
export const Cell768OpticalAudioStrip: React.FC = () => {
  const [db, setDb] = useState(-12);
  const onStep = useCallback(() => setDb(prev => stepBoundedWalk(prev, -28, -2)), []);
  const loop = useAutonomousLoop({ id: 768, interval: [1450, 2250], onStep });

  return (
    <SpecimenCell id={768} label="Optical Audio Strip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>{db} dB</span>
        <span className="roman-sub">cyan var-area</span>
      </div>
    </SpecimenCell>
  );
};

/* 769. Moviola Edit Sync */
export const Cell769MoviolaEditSync: React.FC = () => {
  const [perf, setPerf] = useState(48);
  const onStep = useCallback(() => setPerf(p => (p >= 96 ? 16 : p + 16)), []);
  const loop = useAutonomousLoop({ id: 769, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={769} label="Moviola Edit Sync" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.2rem' }}>+{perf} perf</span>
        <span className="roman-sub">mag-pic lock</span>
      </div>
    </SpecimenCell>
  );
};

/* 770. Proscenium Draw % */
export const Cell770ProsceniumDraw: React.FC = () => {
  const [openPct, setOpenPct] = useState(75);
  const onStep = useCallback(() => setOpenPct(prev => stepBoundedWalk(prev, 10, 100)), []);
  const loop = useAutonomousLoop({ id: 770, interval: [1550, 2400], onStep });
  const sideW = Math.round(((100 - openPct) / 100) * 32);

  return (
    <SpecimenCell id={770} label="Proscenium Draw %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 72, height: 18, border: '1px solid var(--ink)', display: 'flex', justifyContent: 'space-between', overflow: 'hidden' }}>
          <span style={{ width: sideW, background: 'var(--accent)', transition: 'width 0.35s ease' }} />
          <span style={{ width: sideW, background: 'var(--accent)', transition: 'width 0.35s ease' }} />
        </div>
        <span className="roman-sub">{openPct}% open</span>
      </div>
    </SpecimenCell>
  );
};
