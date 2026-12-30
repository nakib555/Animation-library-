import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop, useRafAnimation } from '../../hooks/useAutonomousLoop';
import {
  computeAbacusPositions,
  easeOutCubic,
  pickOther,
  randInt,
  stepBoundedWalk,
  stepMonotonicLoop
} from '../../utils/numberMotion';

/* ==================== 25. LIKE +1 ==================== */
export const Cell25LikePlusOne: React.FC = () => {
  const [val, setVal] = useState(99);
  const [liked, setLiked] = useState(false);
  const plusRef = useRef<HTMLSpanElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setVal(prev => (prev >= 999 ? 99 : prev + 1));
    setLiked(true);
    const plus = plusRef.current;
    if (plus) {
      plus.classList.remove('fly');
      void plus.offsetWidth;
      plus.classList.add('fly');
    }
    timerRef.current = window.setTimeout(() => {
      setLiked(false);
    }, 620 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 25, interval: [1600, 2700], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={25}
      label="Like +1"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className={`like-wrap${liked ? ' liked' : ''}`}>
        <span className="plus-one-float" ref={plusRef}>
          +1
        </span>
        <svg className="heart-svg" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 20.6C12 20.6 3.5 14.9 3.5 8.9C3.5 6.1 5.7 4 8.3 4C10 4 11.4 4.9 12 6.1C12.6 4.9 14 4 15.7 4C18.3 4 20.5 6.1 20.5 8.9C20.5 14.9 12 20.6 12 20.6Z" />
        </svg>
        <span>{val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 26. BADGE ==================== */
export const Cell26Badge: React.FC = () => {
  const [val, setVal] = useState(3);
  const bellRef = useRef<SVGSVGElement | null>(null);
  const dotRef = useRef<HTMLSpanElement | null>(null);

  const onStep = useCallback(() => {
    setVal(prev => (prev % 9) + 1);
    const bell = bellRef.current;
    const dot = dotRef.current;
    if (bell && dot) {
      bell.classList.remove('ringing');
      dot.classList.remove('pop-scale');
      void bell.getBoundingClientRect();
      bell.classList.add('ringing');
      dot.classList.add('pop-scale');
    }
  }, []);

  const loop = useAutonomousLoop({ id: 26, interval: [2700, 4000], onStep });

  return (
    <SpecimenCell
      id={26}
      label="Badge"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="badge-bell-wrap">
        <svg className="bell-svg" ref={bellRef} viewBox="0 0 24 24" fill="var(--ink)" aria-hidden="true">
          <path d="M12 22a2.2 2.2 0 0 0 2.15-1.7h-4.3A2.2 2.2 0 0 0 12 22Zm6.5-5.5V11a6.5 6.5 0 0 0-5-6.32V4a1.5 1.5 0 0 0-3 0v.68A6.5 6.5 0 0 0 5.5 11v5.5L3.8 18.2a.75.75 0 0 0 .53 1.3h15.34a.75.75 0 0 0 .53-1.3l-1.7-1.7Z" />
        </svg>
        <span className="notif-dot" ref={dotRef}>
          {val}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 27. RATING ==================== */
const STAR_PATH =
  'M12 2.2l2.92 6.06 6.68.93-4.86 4.68 1.18 6.64L12 17.34l-5.92 3.17 1.18-6.64L2.4 9.19l6.68-.93z';

export const Cell27Rating: React.FC = () => {
  const [rating, setRating] = useState(3.7);
  const ratingRef = useRef(3.7);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const animateRating = useCallback(
    (target: number) => {
      const from = ratingRef.current;
      ratingRef.current = target;
      animate(520, speedRef.current, t => {
        setRating(from + (target - from) * easeOutCubic(t));
      });
    },
    [animate]
  );

  const onStep = useCallback(() => {
    const tenths = Math.round(ratingRef.current * 10);
    const nextTenths = stepBoundedWalk(tenths, 28, 50, 4);
    animateRating(Number((nextTenths / 10).toFixed(1)));
  }, [animateRating]);

  const loop = useAutonomousLoop({ id: 27, interval: [2900, 4200], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={27}
      label="Rating"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      hasInteractiveChildren
    >
      <div className="rating-wrap">
        <div className="rating-num" data-testid="rating-value">
          {rating.toFixed(1)}
        </div>
        <div className="stars-row">
          {[1, 2, 3, 4, 5].map(idx => {
            const fillPct = Math.max(0, Math.min(1, rating - (idx - 1))) * 100;
            const gradId = `starGrad-${idx}`;
            return (
              <button
                key={idx}
                type="button"
                className="star-btn"
                onClick={() => {
                  loop.setCooldown(5000);
                  animateRating(idx);
                }}
                aria-label={`Rate ${idx} star${idx > 1 ? 's' : ''}`}
              >
                <svg viewBox="0 0 24 24" className="star-svg no-svg-trans" aria-hidden="true">
                  <defs>
                    <linearGradient id={gradId}>
                      <stop offset={`${fillPct.toFixed(1)}%`} stopColor="var(--accent)" />
                      <stop offset={`${fillPct.toFixed(1)}%`} stopColor="var(--dot-off)" />
                    </linearGradient>
                  </defs>
                  <path d={STAR_PATH} fill={`url(#${gradId})`} />
                </svg>
              </button>
            );
          })}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 28. DICE ==================== */
const DICE_FACES: Record<number, number[]> = {
  1: [0, 0, 0, 0, 1, 0, 0, 0, 0],
  2: [1, 0, 0, 0, 0, 0, 0, 0, 1],
  3: [1, 0, 0, 0, 1, 0, 0, 0, 1],
  4: [1, 0, 1, 0, 0, 0, 1, 0, 1],
  5: [1, 0, 1, 0, 1, 0, 1, 0, 1],
  6: [1, 0, 1, 1, 0, 1, 1, 0, 1]
};

export const Cell28Dice: React.FC = () => {
  const [face, setFace] = useState(6);
  const [rollKey, setRollKey] = useState(0);
  const targetRef = useRef(6);
  const ivRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (ivRef.current !== null) window.clearInterval(ivRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (ivRef.current !== null) window.clearInterval(ivRef.current);
    const nextTarget = pickOther(targetRef.current, 1, 6);
    targetRef.current = nextTarget;
    setRollKey(k => k + 1);
    let step = 0;
    ivRef.current = window.setInterval(() => {
      setFace(randInt(1, 6));
      step++;
      if (step >= 5 && ivRef.current !== null) {
        window.clearInterval(ivRef.current);
        ivRef.current = null;
        setFace(nextTarget);
      }
    }, 62 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 28, interval: [2200, 3400], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={28}
      label="Dice"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div key={rollKey} className={`die-box${rollKey > 0 ? ' rolling' : ''}`}>
        {DICE_FACES[face].map((on, i) => (
          <span key={i} className={`pip${on === 1 ? ' on' : ''}`} />
        ))}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 29. ABACUS ==================== */
export const Cell29Abacus: React.FC = () => {
  const [val, setVal] = useState(36);

  const onStep = useCallback(() => {
    setVal(prev => stepMonotonicLoop(prev, 12, 96, 3));
  }, []);

  const loop = useAutonomousLoop({ id: 29, interval: [2400, 3600], onStep });
  const tensBeads = computeAbacusPositions(Math.floor(val / 10));
  const onesBeads = computeAbacusPositions(val % 10);

  return (
    <SpecimenCell
      id={29}
      label="Abacus"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="abacus-wrap">
        <svg className="abacus-svg" viewBox="0 0 130 52" aria-hidden="true">
          <rect x="4" y="4" width="3" height="44" rx="1.5" fill="var(--muted)" />
          <rect x="123" y="4" width="3" height="44" rx="1.5" fill="var(--muted)" />
          <line x1="7" y1="16" x2="123" y2="16" stroke="var(--cell-border)" strokeWidth="2" />
          <line x1="7" y1="36" x2="123" y2="36" stroke="var(--cell-border)" strokeWidth="2" />
          {tensBeads.map((b, i) => (
            <rect
              key={`t-${i}`}
              y={16 - 5.5}
              width="6.5"
              height="11"
              rx="3"
              className="abacus-bead"
              style={{ transform: `translateX(${b.x}px)` }}
              fill={b.active ? 'var(--ink)' : 'var(--dot-off)'}
            />
          ))}
          {onesBeads.map((b, i) => (
            <rect
              key={`o-${i}`}
              y={36 - 5.5}
              width="6.5"
              height="11"
              rx="3"
              className="abacus-bead"
              style={{ transform: `translateX(${b.x}px)` }}
              fill={b.active ? 'var(--accent)' : 'var(--dot-off)'}
            />
          ))}
        </svg>
        <div className="abacus-num">{val}</div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 30. TALLY ==================== */
export const Cell30Tally: React.FC = () => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [val, setVal] = useState(7);
  const valRef = useRef(7);
  const speedRef = useRef(1);

  const drawTally = useCallback((n: number, animateLastOnly: boolean) => {
    const svg = svgRef.current;
    if (!svg) return;
    const ns = 'http://www.w3.org/2000/svg';
    svg.innerHTML = '';
    const groups = Math.ceil(n / 5);
    let idx = 0;

    const addStroke = (
      line: SVGLineElement,
      len: number,
      shouldAnimate: boolean,
      order: number
    ) => {
      svg.appendChild(line);
      if (!shouldAnimate) return;
      line.style.strokeDasharray = String(len);
      line.style.strokeDashoffset = String(len);
      void line.getBoundingClientRect();
      line.style.transition = `stroke-dashoffset ${(0.24 * speedRef.current).toFixed(2)}s ease ${(order * 40 * speedRef.current).toFixed(0)}ms`;
      line.style.strokeDashoffset = '0';
    };

    for (let g = 0; g < groups; g++) {
      const gx = 4 + g * 31;
      const inGroup = Math.min(5, n - g * 5);
      for (let s = 0; s < Math.min(4, inGroup); s++) {
        const line = document.createElementNS(ns, 'line');
        const x = gx + s * 6;
        line.setAttribute('x1', String(x));
        line.setAttribute('y1', '10');
        line.setAttribute('x2', String(x));
        line.setAttribute('y2', '36');
        line.setAttribute('class', 'tally-stroke');
        const isNew = idx === n - 1;
        addStroke(line, 28, animateLastOnly ? isNew : true, animateLastOnly ? 0 : idx);
        idx++;
      }
      if (inGroup === 5) {
        const slash = document.createElementNS(ns, 'line');
        slash.setAttribute('x1', String(gx - 3));
        slash.setAttribute('y1', '33');
        slash.setAttribute('x2', String(gx + 21));
        slash.setAttribute('y2', '13');
        slash.setAttribute('class', 'tally-stroke slash');
        const isNew = idx === n - 1;
        addStroke(slash, 34, animateLastOnly ? isNew : true, animateLastOnly ? 0 : idx);
        idx++;
      }
    }
  }, []);

  useEffect(() => {
    drawTally(valRef.current, false);
  }, [drawTally]);

  const onStep = useCallback(() => {
    const next = valRef.current >= 15 ? 1 : valRef.current + 1;
    valRef.current = next;
    setVal(next);
    drawTally(next, next !== 1);
  }, [drawTally]);

  const loop = useAutonomousLoop({ id: 30, interval: [1100, 1650], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={30}
      label="Tally"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="tally-wrap">
        <svg className="tally-svg" viewBox="0 0 100 46" ref={svgRef} aria-hidden="true" />
        <div className="tally-num">{val}</div>
      </div>
    </SpecimenCell>
  );
};
