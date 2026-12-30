import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepMonotonicLoop
} from '../../utils/numberMotion';

/* ==================== 101. ZOOM TUNNEL ==================== */
export const Cell101ZoomTunnel: React.FC = () => {
  const [val, setVal] = useState(14);
  const [pulseId, setPulseId] = useState(0);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
    setPulseId(k => k + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 101, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell
      id={101}
      label="Zoom Tunnel"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="tunnel-stage">
        <span key={`r1-${pulseId}`} className="tunnel-ring r1">{val}</span>
        <span key={`r2-${pulseId}`} className="tunnel-ring r2">{val}</span>
        <span className="num-main tunnel-core">{val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 102. PERSPECTIVE TILT ==================== */
export const Cell102PerspectiveTilt: React.FC = () => {
  const [val, setVal] = useState(32);
  const [pitch, setPitch] = useState(0);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPitch(72);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
      setPitch(0);
    }, 240 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 102, interval: [2000, 3100], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={102}
      label="Perspective Tilt"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="tilt-perspective">
        <div
          className="tilt-card"
          style={{ transform: `rotateX(${pitch}deg)` }}
        >
          <span className="num-main" style={{ color: 'var(--dark-card-ink)' }}>{val}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 103. ORIGAMI FOLD ==================== */
export const Cell103OrigamiFold: React.FC = () => {
  const [val, setVal] = useState(27);
  const [folded, setFolded] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setFolded(true);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
      setFolded(false);
    }, 260 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 103, interval: [2200, 3400], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={103}
      label="Origami Fold"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className={`origami-sheet${folded ? ' is-folded' : ''}`}>
        <span className="num-main">{val}</span>
        <span className="origami-dogear" aria-hidden="true" />
      </div>
    </SpecimenCell>
  );
};

/* ==================== 104. CHROMATIC SPLIT ==================== */
export const Cell104ChromaticSplit: React.FC = () => {
  const [val, setVal] = useState(88);
  const [split, setSplit] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setSplit(true);
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
    timerRef.current = window.setTimeout(() => {
      setSplit(false);
    }, 340 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 104, interval: [1850, 2900], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={104}
      label="Chromatic Split"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className={`chroma-wrap${split ? ' is-split' : ''}`}>
        <span className="num-main chroma-layer chroma-a" aria-hidden="true">{val}</span>
        <span className="num-main chroma-layer chroma-b" aria-hidden="true">{val}</span>
        <span className="num-main chroma-core">{val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 105. IRIS SHUTTER ==================== */
export const Cell105IrisShutter: React.FC = () => {
  const [val, setVal] = useState(56);
  const [shut, setShut] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setShut(true);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
      setShut(false);
    }, 280 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 105, interval: [2150, 3300], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={105}
      label="Iris Shutter"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="iris-stage">
        <span className="num-main">{val}</span>
        <svg viewBox="0 0 80 80" className={`iris-svg${shut ? ' shut' : ''}`} aria-hidden="true">
          <circle
            cx="40"
            cy="40"
            r="34"
            fill="none"
            stroke="var(--accent)"
            strokeWidth={shut ? '26' : '2.5'}
            style={{ transition: `stroke-width ${0.26 * loop.speedMul}s ease` }}
          />
        </svg>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 106. VENETIAN BLINDS ==================== */
export const Cell106VenetianBlinds: React.FC = () => {
  const [val, setVal] = useState(41);
  const [closed, setClosed] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setClosed(true);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
      setClosed(false);
    }, 290 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 106, interval: [2100, 3200], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={106}
      label="Venetian Blinds"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className={`blinds-box${closed ? ' closed' : ''}`}>
        <span className="num-main">{val}</span>
        <div className="blinds-slats" aria-hidden="true">
          {[0, 1, 2, 3, 4].map(i => (
            <span key={i} className="blind-slat" style={{ transitionDelay: `${i * 22}ms` }} />
          ))}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 107. GLITCH SLICE ==================== */
export const Cell107GlitchSlice: React.FC = () => {
  const [val, setVal] = useState(73);
  const [dx, setDx] = useState(0);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    const shift = randInt(5, 9) * (Math.random() > 0.5 ? 1 : -1);
    setDx(shift);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => pickOther(prev, 10, 99));
      setDx(-Math.sign(shift) * 4);
      timerRef.current = window.setTimeout(() => setDx(0), 110 * speedRef.current);
    }, 120 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 107, interval: [1900, 3000], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={107}
      label="Glitch Slice"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="glitch-slice-wrap">
        <span
          className="num-main glitch-top"
          style={{ transform: `translateX(${dx}px)` }}
        >
          {val}
        </span>
        <span
          className="num-main glitch-bot"
          style={{ transform: `translateX(${-dx}px)` }}
          aria-hidden="true"
        >
          {val}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 108. BLUR DISSOLVE ==================== */
export const Cell108BlurDissolve: React.FC = () => {
  const [val, setVal] = useState(69);
  const [blurring, setBlurring] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setBlurring(true);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
      setBlurring(false);
    }, 230 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 108, interval: [2000, 3200], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={108}
      label="Blur Dissolve"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack">
        <div
          style={{
            position: 'relative',
            width: 78,
            height: 48,
            borderRadius: 24,
            border: `1.5px solid ${blurring ? 'var(--accent)' : 'var(--cell-border)'}`,
            background: 'var(--control-track)',
            display: 'grid',
            placeItems: 'center',
            transition: `border-color ${0.22 * loop.speedMul}s ease`
          }}
        >
          <span
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 3,
              borderRadius: 20,
              border: '1px dashed var(--line)',
              opacity: blurring ? 0.85 : 0.45,
              transform: `scale(${blurring ? 0.92 : 1})`,
              transition: `transform ${0.22 * loop.speedMul}s ease, opacity 0.2s ease`
            }}
          />
          <div
            className="num-main"
            style={{
              fontSize: '1.5rem',
              filter: blurring ? 'blur(5px)' : 'blur(0px)',
              opacity: blurring ? 0.25 : 1,
              transform: `scale(${blurring ? 1.12 : 1})`,
              transition: `filter ${0.22 * loop.speedMul}s ease, opacity ${0.22 * loop.speedMul}s ease, transform ${0.22 * loop.speedMul}s ease`
            }}
          >
            {val}
          </div>
        </div>
        <span className="spec-sub">{blurring ? 'defocus' : 'locked f/1.8'}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 109. TARGET LOCK RETICLE ==================== */
export const Cell109InkRipple: React.FC = () => {
  const [val, setVal] = useState(25);
  const [locked, setLocked] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setLocked(true);
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
    timerRef.current = window.setTimeout(() => setLocked(false), 360 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 109, interval: [1850, 2950], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={109}
      label="Target Lock"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className={`reticle-box${locked ? ' locked' : ''}`}>
        <span className="reticle-corner tl" aria-hidden="true" />
        <span className="reticle-corner tr" aria-hidden="true" />
        <span className="reticle-corner bl" aria-hidden="true" />
        <span className="reticle-corner br" aria-hidden="true" />
        <span className="num-main">{val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 110. SPOTLIGHT SWEEP ==================== */
export const Cell110DropCurtain: React.FC = () => {
  const [val, setVal] = useState(93);
  const [beamAngle, setBeamAngle] = useState(-16);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
    setBeamAngle(prev => -prev);
  }, []);

  const loop = useAutonomousLoop({ id: 110, interval: [2000, 3150], onStep });

  return (
    <SpecimenCell
      id={110}
      label="Spotlight Sweep"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spot-stage">
        <div
          className="spot-cone"
          style={{
            transform: `translateX(-50%) rotate(${beamAngle}deg)`,
            transition: `transform ${0.46 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
          }}
          aria-hidden="true"
        />
        <span className="num-main" style={{ position: 'relative', zIndex: 2, color: 'var(--dark-card-ink)' }}>
          {val}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 111. REVOLVING CUBE ==================== */
const CUBE_VALS = [12, 28, 45, 79];

export const Cell111RevolvingCube: React.FC = () => {
  const [step, setStep] = useState(0);

  const onStep = useCallback(() => {
    setStep(prev => prev + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 111, interval: [1950, 3000], onStep });
  const rot = step * -90;

  return (
    <SpecimenCell
      id={111}
      label="Revolving Cube"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="cube-scene">
        <div
          className="cube-prism"
          style={{
            transform: `rotateX(${rot}deg)`,
            transition: `transform ${0.48 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
          }}
        >
          {CUBE_VALS.map((n, idx) => (
            <div key={n} className={`cube-face f${idx}`}>
              {n}
            </div>
          ))}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 112. TUBE IGNITION ==================== */
export const Cell112NeonFlicker: React.FC = () => {
  const [val, setVal] = useState(60);
  const [flicker, setFlicker] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
    setFlicker(true);
    timerRef.current = window.setTimeout(() => setFlicker(false), 380 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 112, interval: [2000, 3100], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={112}
      label="Tube Ignition"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className={`tube-sign${flicker ? ' is-igniting' : ''}`}>
        <span>{val}</span>
      </div>
    </SpecimenCell>
  );
};
