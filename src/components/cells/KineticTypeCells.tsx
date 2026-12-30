import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
  FONT_5X7,
  randInt,
  stepMilestoneSequence,
  stepMonotonicLoop
} from '../../utils/numberMotion';

const VELOCITY_CURVE = [18, 34, 56, 78, 94, 62, 38, 22];

/* ==================== 07. MOTION BLUR ==================== */
export const Cell07MotionBlur: React.FC = () => {
  const [curr, setCurr] = useState(VELOCITY_CURVE[0]);
  const [prev, setPrev] = useState<number | null>(null);
  const [stepKey, setStepKey] = useState(0);
  const idxRef = useRef(0);

  const onStep = useCallback(() => {
    idxRef.current = (idxRef.current + 1) % VELOCITY_CURVE.length;
    const next = VELOCITY_CURVE[idxRef.current];
    setCurr(c => {
      setPrev(c);
      return next;
    });
    setStepKey(k => k + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 7, interval: [1900, 3000], onStep });

  return (
    <SpecimenCell
      id={7}
      label="Motion Blur"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className={`mblur-box${stepKey > 0 ? ' is-moving' : ''}`}>
        {prev !== null && stepKey > 0 && (
          <div key={`out-${stepKey}`} className="num-main mblur-num mblur-out" aria-hidden="true">
            {prev}
          </div>
        )}
        <div key={`in-${stepKey}`} className="num-main mblur-num mblur-anim-in">
          {curr}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 08. PUSH UP ==================== */
export const Cell08PushUp: React.FC = () => {
  const [curr, setCurr] = useState(24);
  const [prev, setPrev] = useState<number | null>(null);
  const [stepKey, setStepKey] = useState(0);

  const onStep = useCallback(() => {
    setCurr(c => {
      setPrev(c);
      const next = c + randInt(1, 5);
      return next > 99 ? 10 : next;
    });
    setStepKey(k => k + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 8, interval: [2100, 3200], onStep });

  return (
    <SpecimenCell
      id={8}
      label="Push Up"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="push-box">
        {prev !== null && stepKey > 0 && (
          <div key={`out-${stepKey}`} className="num-main push-item push-anim-out" aria-hidden="true">
            {prev}
          </div>
        )}
        <div key={`in-${stepKey}`} className="num-main push-item push-anim-in">
          {curr}
        </div>
        <div key={`arrow-${stepKey}`} className={`push-arrow${stepKey > 0 ? ' flash' : ''}`} />
      </div>
    </SpecimenCell>
  );
};

/* ==================== 09. POP ==================== */
const POP_MILESTONES = [1, 2, 5, 10, 25, 50, 100];

export const Cell09Pop: React.FC = () => {
  const [val, setVal] = useState(POP_MILESTONES[2]);
  const [popKey, setPopKey] = useState(0);

  const onStep = useCallback(() => {
    setVal(prev => stepMilestoneSequence(prev, POP_MILESTONES));
    setPopKey(k => k + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 9, interval: [1800, 2900], onStep });

  return (
    <SpecimenCell
      id={9}
      label="Pop"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="pop-wrap">
        {popKey > 0 && <span key={`ring-${popKey}`} className="pop-ring" aria-hidden="true" />}
        <div key={popKey} className={`num-main${popKey > 0 ? ' pop-anim' : ''}`}>
          {val}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 10. RETYPE ==================== */
const RETYPE_PRESETS = [2048, 1024, 4096, 512, 8192, 1337];

export const Cell10Retype: React.FC = () => {
  const [text, setText] = useState('2048');
  const textRef = useRef('2048');
  const idxRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    idxRef.current = (idxRef.current + 1) % RETYPE_PRESETS.length;
    const target = String(RETYPE_PRESETS[idxRef.current]);
    let curr = textRef.current;

    const delStep = () => {
      if (curr.length > 0) {
        curr = curr.slice(0, -1);
        textRef.current = curr;
        setText(curr);
        timerRef.current = window.setTimeout(delStep, 42 * speedRef.current);
      } else {
        timerRef.current = window.setTimeout(() => typeStep(0), 100 * speedRef.current);
      }
    };

    const typeStep = (pos: number) => {
      if (pos < target.length) {
        curr += target[pos];
        textRef.current = curr;
        setText(curr);
        timerRef.current = window.setTimeout(() => typeStep(pos + 1), 60 * speedRef.current);
      }
    };

    delStep();
  }, []);

  const loop = useAutonomousLoop({ id: 10, interval: [3100, 4400], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={10}
      label="Retype"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="retype-wrap">
        <span className="retype-prompt" aria-hidden="true">&gt;</span>
        <span className="retype-slots">
          <span>{text}</span>
          <span className="retype-cursor" />
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 11. STAGGER ==================== */
export const Cell11Stagger: React.FC = () => {
  const [val, setVal] = useState(256);
  const [prevVal, setPrevVal] = useState<number | null>(null);
  const [stepKey, setStepKey] = useState(0);

  const onStep = useCallback(() => {
    setVal(curr => {
      setPrevVal(curr);
      return stepMonotonicLoop(curr, 100, 960, 48);
    });
    setStepKey(k => k + 1);
  }, []);

  const loop = useAutonomousLoop({ id: 11, interval: [2400, 3600], onStep });

  return (
    <SpecimenCell
      id={11}
      label="Stagger"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="stagger-stage">
        {prevVal !== null && stepKey > 0 && (
          <div key={`out-${stepKey}`} className="num-main stagger-wrap stagger-layer-out" aria-hidden="true">
            {[...String(prevVal)].map((ch, i) => (
              <span
                key={i}
                className="stagger-digit stagger-digit-out"
                style={{ animationDelay: `${i * 45 * loop.speedMul}ms` }}
              >
                {ch}
              </span>
            ))}
          </div>
        )}
        <div key={`in-${stepKey}`} className="num-main stagger-wrap stagger-layer-in">
          {[...String(val)].map((ch, i) => (
            <span
              key={i}
              className={`stagger-digit${stepKey > 0 ? ' stagger-digit-in' : ''}`}
              style={stepKey > 0 ? { animationDelay: `${(50 + i * 55) * loop.speedMul}ms` } : undefined}
            >
              {ch}
            </span>
          ))}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 12. DOT MATRIX ==================== */
export const Cell12DotMatrix: React.FC = () => {
  const valRef = useRef(19);
  const timersRef = useRef<number[]>([]);
  const speedRef = useRef(1);

  const initialColors = () => {
    const s = String(valRef.current).padStart(2, '0');
    return [0, 1].map(dIdx => {
      const map = FONT_5X7[Number(s[dIdx])];
      return map.map(bit => (bit === 1 ? 'var(--ink)' : 'var(--dot-off)'));
    });
  };

  const [dots, setDots] = useState<string[][]>(initialColors);

  useEffect(() => {
    return () => {
      timersRef.current.forEach(t => window.clearTimeout(t));
    };
  }, []);

  const onStep = useCallback(() => {
    timersRef.current.forEach(t => window.clearTimeout(t));
    timersRef.current = [];
    valRef.current = stepMonotonicLoop(valRef.current, 1, 24, 1);
    const s = String(valRef.current).padStart(2, '0');

    [0, 1].forEach(dIdx => {
      const map = FONT_5X7[Number(s[dIdx])];
      map.forEach((bit, i) => {
        const on = bit === 1;
        const delay = ((i % 5) * 26 + Math.floor(i / 5) * 14) * speedRef.current;
        timersRef.current.push(
          window.setTimeout(() => {
            if (on) {
              setDots(prev => {
                const next = prev.map(row => [...row]);
                next[dIdx][i] = 'var(--accent)';
                return next;
              });
              timersRef.current.push(
                window.setTimeout(() => {
                  setDots(prev => {
                    const next = prev.map(row => [...row]);
                    next[dIdx][i] = 'var(--ink)';
                    return next;
                  });
                }, 160 * speedRef.current)
              );
            } else {
              setDots(prev => {
                const next = prev.map(row => [...row]);
                next[dIdx][i] = 'var(--dot-off)';
                return next;
              });
            }
          }, delay)
        );
      });
    });
  }, []);

  const loop = useAutonomousLoop({ id: 12, interval: [2500, 3800], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={12}
      label="Dot Matrix"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg className="matrix-svg" viewBox="0 0 116 70" aria-hidden="true">
        {[0, 1].map(digitIdx => {
          const xOff = digitIdx * 62;
          return dots[digitIdx].map((fill, i) => {
            const r = Math.floor(i / 5);
            const c = i % 5;
            return (
              <circle
                key={`${digitIdx}-${i}`}
                cx={6 + xOff + c * 10}
                cy={6 + r * 9.5}
                r={3.4}
                fill={fill}
                style={{ transition: 'fill 0.2s ease' }}
              />
            );
          });
        })}
      </svg>
    </SpecimenCell>
  );
};
