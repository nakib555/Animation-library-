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
      <div className="fib-wrap" style={{ gap: 6 }}>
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
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} aria-hidden="true">
          {WEIGHTS.map((w, i) => (
            <span
              key={w}
              style={{
                width: i === wIdx ? 12 : 6,
                height: 3,
                borderRadius: 2,
                background: i === wIdx ? 'var(--accent)' : 'var(--track)',
                transition: `width ${0.25 * loop.speedMul}s ease, background-color 0.25s ease`
              }}
            />
          ))}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 38. GHOST TRAIL ==================== */
export const Cell38GhostTrail: React.FC = () => {
  const [val, setVal] = useState(58);
  const [echoVal, setEchoVal] = useState(58);
  const [stepKey, setStepKey] = useState(0);

  const onStep = useCallback(() => {
    setVal(prev => {
      setEchoVal(prev);
      return stepMonotonicLoop(prev, 10, 99, 1);
    });
    setStepKey(k => k + 1);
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
        {stepKey > 0 && (
          <>
            <div key={`e2-${stepKey}`} className="num-main ghost-echo-2 echo-anim" aria-hidden="true">
              {echoVal}
            </div>
            <div key={`e1-${stepKey}`} className="num-main ghost-echo echo-anim" aria-hidden="true">
              {echoVal}
            </div>
          </>
        )}
        <div className="num-main" style={{ position: 'relative', zIndex: 1 }}>{val}</div>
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
      <div className="skew-stage">
        <div className="skew-rails">
          <div
            className="num-main skew-vel"
            style={{
              transform: `skewX(${skew}deg) translateX(${(skew * -0.42).toFixed(1)}px)`,
              color: skew !== 0 ? 'var(--accent)' : 'var(--ink)'
            }}
          >
            {val}
          </div>
        </div>
        <span className="spec-sub">shear {skew >= 0 ? `+${skew}°` : `${skew}°`}</span>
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
        <span className="spec-sub">rotY · {rotY}°</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 42. ELASTIC OVERSHOOT ==================== */
export const Cell42ElasticOvershoot: React.FC = () => {
  const [val, setVal] = useState(77);
  const [stepKey, setStepKey] = useState(0);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
    setStepKey(k => k + 1);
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
      <div className="spec-type-stage">
        <div className="spec-type-frame">
          <div className="spec-type-guides" aria-hidden="true">
            <span className="spec-guide-cap" />
            <span className="spec-guide-x" />
            <span className="spec-guide-base" />
          </div>
          <div className="elastic-row">
            <div key={stepKey} className={`num-main elastic-num${stepKey > 0 ? ' elastic-pop' : ''}`}>
              {val}
            </div>
            <svg viewBox="0 0 36 28" width="32" height="24" className="spec-svg" aria-hidden="true">
              <line x1="2" y1="15" x2="34" y2="15" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
              <path
                d="M 2 25 C 7 25, 10 4, 15 6 C 20 8, 22 20, 26 15 C 29 12, 31 15.5, 34 15"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <circle cx="15" cy="6" r="2.2" fill="var(--accent-2)" />
              <circle cx="34" cy="15" r="1.8" fill="var(--ink)" />
            </svg>
          </div>
        </div>
        <span className="spec-sub">cubic-spring</span>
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
      <div className="wipe-stage">
        <div className={`wipe-plate${showOverlay ? ' is-wiping' : ''}`}>
          <div className="num-main wipe-num">
            <span>{baseVal}</span>
            <span className={`wipe-overlay${showOverlay ? ' show' : ''}`}>{topVal}</span>
          </div>
          <span className="wipe-blade" aria-hidden="true" />
        </div>
        <span className="spec-sub">clip-sweep</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 45. LETTERPRESS STAMP ==================== */
export const Cell45LetterpressStamp: React.FC = () => {
  const [val, setVal] = useState(91);
  const [stepKey, setStepKey] = useState(0);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 10, 99, 1));
    setStepKey(k => k + 1);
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
      <div className="spec-stack is-compact">
        <div
          style={{
            position: 'relative',
            padding: '5px 16px',
            borderRadius: 7,
            background: 'var(--control-track)',
            boxShadow: 'var(--recess-shadow)',
            border: '1px solid var(--line)'
          }}
        >
          <span aria-hidden="true" style={{ position: 'absolute', left: 5, top: 4, width: 4, height: 4, borderTop: '1px solid var(--muted)', borderLeft: '1px solid var(--muted)' }} />
          <span aria-hidden="true" style={{ position: 'absolute', right: 5, bottom: 4, width: 4, height: 4, borderBottom: '1px solid var(--muted)', borderRight: '1px solid var(--muted)' }} />
          <div
            key={stepKey}
            className={`num-main${stepKey > 0 ? ' stamp-anim' : ''}`}
            style={{
              fontFamily: 'var(--font-serif)',
              fontSize: '1.58rem',
              textShadow: '0 1px 0 var(--cell-bg)'
            }}
          >
            {val}
          </div>
        </div>
        <span className="spec-sub">platen deboss</span>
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
      <div className="fib-wrap" style={{ gap: 5 }}>
        <div
          className="num-main kern-breathe"
          style={{
            letterSpacing: wide ? '0.24em' : '-0.03em',
            opacity: wide ? 0.55 : 1
          }}
        >
          {val}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, width: wide ? 78 : 48, transition: `width ${0.3 * loop.speedMul}s ease` }} aria-hidden="true">
          <span style={{ width: 1, height: 6, background: 'var(--accent)' }} />
          <span style={{ flex: 1, height: 1, background: 'var(--muted)', opacity: 0.6 }} />
          <span style={{ width: 1, height: 6, background: 'var(--accent)' }} />
        </div>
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
      <div className="outline-stage">
        <div className="outline-row">
          <div className="outline-fill-wrap">
            <span className="outline-base">{val}</span>
            <span
              className="outline-solid"
              style={{ clipPath: `inset(${topClip.toFixed(1)}% 0 0 0)` }}
            >
              {val}
            </span>
          </div>
          <svg className="no-svg-trans" viewBox="0 0 12 34" width="11" height="32" aria-hidden="true">
            <rect x="3" y="2" width="5" height="30" rx="2.5" fill="var(--track)" stroke="var(--line)" strokeWidth="0.8" />
            <rect x="4" y={(2 + (topClip / 100) * 28).toFixed(1)} width="3" height={((fillPct / 100) * 28).toFixed(1)} rx="1.5" fill="var(--accent)" />
          </svg>
        </div>
        <span className="spec-sub">{Math.round(fillPct)}% ink</span>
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

  const numericDisplay = Number(display) || 0;
  return (
    <SpecimenCell
      id={48}
      label="Binary Reveal"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap" style={{ gap: 5 }}>
        <div className="num-main" style={{ fontFamily: 'var(--font-mono)' }}>
          {display}
        </div>
        <div style={{ display: 'flex', gap: 3 }} aria-hidden="true">
          {[5, 4, 3, 2, 1, 0].map(bit => {
            const on = ((numericDisplay >> bit) & 1) === 1;
            return (
              <span
                key={bit}
                style={{
                  width: 7,
                  height: 4,
                  borderRadius: 1,
                  background: on ? 'var(--accent)' : 'var(--track)',
                  transition: 'background-color 0.14s ease'
                }}
              />
            );
          })}
        </div>
      </div>
    </SpecimenCell>
  );
};
