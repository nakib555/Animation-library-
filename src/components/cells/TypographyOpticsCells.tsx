import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop,
  useRafAnimation } from '../../hooks/useAutonomousLoop';
import { easeOutCubic,
  pickOther,
  randInt,
  stepMonotonicLoop,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 37. WEIGHT MORPH ==================== */
const WEIGHTS = [200, 400, 600, 800, 900];

export const Cell37WeightMorph: React.FC = () => {
  const [val, setVal] = useState(42);
  const [wIdx, setWIdx] = useState(3);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
    setWIdx(prev => (prev + 1) % WEIGHTS.length);
  }, []);

  const loop = useAutonomousLoop({ id: 37, interval: [1800, 2800], onStep });

  return (
    <SpecimenCell
      id={37}
      label="Weight Morph"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div
        className="num-main weight-morph"
        style={{
          fontWeight: WEIGHTS[wIdx],
          transform: `scale(${wIdx >= 3 ? 1.08 : 0.96})`,
          color: wIdx === 4 ? 'var(--accent)' : 'var(--ink)'
        }}
      >
        {val}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 38. GHOST TRAIL ==================== */
export const Cell38GhostTrail: React.FC = () => {
  const [val, setVal] = useState(58);
  const [echoVal, setEchoVal] = useState(58);
  const echoRef = useRef<HTMLDivElement | null>(null);

  const onStep = useCallback(() => {
    setVal(prev => {
      setEchoVal(prev);
      return stepMonotonicLoop(prev, 10, 99, 1);
    });
    const echo = echoRef.current;
    if (echo) {
      echo.classList.remove('echo-anim');
      void echo.offsetWidth;
      echo.classList.add('echo-anim');
    }
  }, []);

  const loop = useAutonomousLoop({ id: 38, interval: [1900, 3000], onStep });

  return (
    <SpecimenCell
      id={38}
      label="Ghost Trail"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="ghost-stage">
        <div className="num-main ghost-echo" ref={echoRef}>
          {echoVal}
        </div>
        <div className="num-main">{val}</div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 39. SPLIT REVEAL ==================== */
export const Cell39SplitReveal: React.FC = () => {
  const [val, setVal] = useState(64);
  const [closed, setClosed] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setClosed(true);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
      setClosed(false);
    }, 320 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 39, interval: [2200, 3400], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={39}
      label="Split Reveal"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className={`split-reveal-box${closed ? ' closed' : ''}`}>
        <div className="num-main">{val}</div>
        <div className="split-curtain-top" />
        <div className="split-curtain-bot" />
      </div>
    </SpecimenCell>
  );
};

/* ==================== 40. SKEW VELOCITY ==================== */
export const Cell40SkewVelocity: React.FC = () => {
  const [val, setVal] = useState(83);
  const [skew, setSkew] = useState(0);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    const dir = Math.random() > 0.5 ? 1 : -1;
    setSkew(dir * 26);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => stepMonotonicLoop(prev, 12, 99, 1));
      setSkew(-dir * 12);
      timerRef.current = window.setTimeout(() => {
        setSkew(0);
      }, 170 * speedRef.current);
    }, 150 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 40, interval: [2000, 3100], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={40}
      label="Skew Velocity"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div
        className="num-main skew-vel"
        style={{
          transform: `skewX(${skew}deg) translateX(${(skew * -0.45).toFixed(1)}px)`,
          color: skew !== 0 ? 'var(--accent)' : 'var(--ink)'
        }}
      >
        {val}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 41. MIRROR FLIP Y ==================== */
export const Cell41MirrorFlipY: React.FC = () => {
  const [val, setVal] = useState(17);
  const [rotY, setRotY] = useState(0);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setRotY(prev => prev + 360);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
    }, 220 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 41, interval: [2300, 3500], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={41}
      label="Mirror Flip Y"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="mirror-wrap">
        <div className="mirror-coin" style={{ transform: `rotateY(${rotY}deg)` }}>
          {val}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 42. ELASTIC OVERSHOOT ==================== */
export const Cell42ElasticOvershoot: React.FC = () => {
  const [val, setVal] = useState(77);
  const elRef = useRef<HTMLDivElement | null>(null);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
    const el = elRef.current;
    if (el) {
      el.classList.remove('elastic-pop');
      void el.offsetWidth;
      el.classList.add('elastic-pop');
    }
  }, []);

  const loop = useAutonomousLoop({ id: 42, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell
      id={42}
      label="Elastic Spring"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="num-main" ref={elRef}>
        {val}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 43. TICKER MARQUEE ==================== */
const TICKER_VALS = [12, 24, 36, 48, 60, 72, 84, 96];

export const Cell43TickerMarquee: React.FC = () => {
  const [idx, setIdx] = useState(2);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % TICKER_VALS.length);
  }, []);

  const loop = useAutonomousLoop({ id: 43, interval: [1500, 2300], onStep });

  const prevVal = TICKER_VALS[(idx - 1 + TICKER_VALS.length) % TICKER_VALS.length];
  const currVal = TICKER_VALS[idx];
  const nextVal = TICKER_VALS[(idx + 1) % TICKER_VALS.length];

  return (
    <SpecimenCell
      id={43}
      label="Ticker Tape"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="ticker-window">
        <div className="ticker-track">
          <span className="ticker-item">{prevVal}</span>
          <span className="ticker-item active">{currVal}</span>
          <span className="ticker-item">{nextVal}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 44. MASKED WIPE ==================== */
export const Cell44MaskedWipe: React.FC = () => {
  const [baseVal, setBaseVal] = useState(29);
  const [topVal, setTopVal] = useState(29);
  const [showOverlay, setShowOverlay] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    const next = stepMonotonicLoop(baseVal, 10, 99, 1);
    setTopVal(next);
    setShowOverlay(true);
    timerRef.current = window.setTimeout(() => {
      setBaseVal(next);
      setShowOverlay(false);
    }, 480 * speedRef.current);
  }, [baseVal]);

  const loop = useAutonomousLoop({ id: 44, interval: [2100, 3200], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={44}
      label="Masked Wipe"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="num-main wipe-num">
        <span>{baseVal}</span>
        <span className={`wipe-overlay${showOverlay ? ' show' : ''}`}>{topVal}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 45. LETTERPRESS STAMP ==================== */
export const Cell45LetterpressStamp: React.FC = () => {
  const [val, setVal] = useState(91);
  const elRef = useRef<HTMLDivElement | null>(null);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
    const el = elRef.current;
    if (el) {
      el.classList.remove('stamp-anim');
      void el.offsetWidth;
      el.classList.add('stamp-anim');
    }
  }, []);

  const loop = useAutonomousLoop({ id: 45, interval: [2200, 3300], onStep });

  return (
    <SpecimenCell
      id={45}
      label="Letterpress"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div
        className="num-main"
        ref={elRef}
        style={{ fontFamily: 'var(--font-serif)' }}
      >
        {val}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 46. KERNING BREATHE ==================== */
export const Cell46KerningBreathe: React.FC = () => {
  const [val, setVal] = useState(304);
  const [wide, setWide] = useState(false);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setWide(true);
    timerRef.current = window.setTimeout(() => {
      setVal(prev => stepMonotonicLoop(prev, 100, 999, 1));
      setWide(false);
    }, 320 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 46, interval: [2200, 3400], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={46}
      label="Kerning Breathe"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div
        className="num-main kern-breathe"
        style={{
          letterSpacing: wide ? '0.24em' : '-0.03em',
          opacity: wide ? 0.55 : 1
        }}
      >
        {val}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 47. OUTLINE FILL ==================== */
export const Cell47OutlineFill: React.FC = () => {
  const [val, setVal] = useState(65);
  const [fillPct, setFillPct] = useState(65);
  const valRef = useRef(65);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 15, 98, 16);
    valRef.current = to;
    setVal(to);
    animate(620, speedRef.current, t => {
      setFillPct(from + (to - from) * easeOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 47, interval: [2100, 3200], onStep });
  speedRef.current = loop.speedMul;

  const topClip = Math.max(0, 100 - fillPct);

  return (
    <SpecimenCell
      id={47}
      label="Outline Fill"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="outline-fill-wrap">
        <span className="outline-base">{val}</span>
        <span
          className="outline-solid"
          style={{ clipPath: `inset(${topClip.toFixed(1)}% 0 0 0)` }}
        >
          {val}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 48. BINARY REVEAL ==================== */
export const Cell48BinaryReveal: React.FC = () => {
  const [display, setDisplay] = useState('52');
  const valRef = useRef(52);
  const ivRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (ivRef.current !== null) window.clearInterval(ivRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (ivRef.current !== null) window.clearInterval(ivRef.current);
    const next = pickOther(valRef.current, 10, 99);
    valRef.current = next;
    let tick = 0;
    ivRef.current = window.setInterval(() => {
      tick++;
      if (tick >= 7) {
        if (ivRef.current !== null) window.clearInterval(ivRef.current);
        ivRef.current = null;
        setDisplay(String(next));
      } else {
        setDisplay(`${randInt(0, 1)}${randInt(0, 1)}`);
      }
    }, 55 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 48, interval: [2100, 3400], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={48}
      label="Binary Reveal"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="num-main" style={{ fontFamily: 'var(--font-mono)' }}>
        {display}
      </div>
    </SpecimenCell>
  );
};
