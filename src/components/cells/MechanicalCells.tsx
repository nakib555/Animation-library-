import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop, useRafAnimation } from '../../hooks/useAutonomousLoop';
import {
  easeOutCubic,
  pickOther,
  randInt,
  stepMonotonicLoop
} from '../../utils/numberMotion';

/* ==================== 01. COUNT UP ==================== */
export const Cell01CountUp: React.FC = () => {
  const [display, setDisplay] = useState(16);
  const [widthPct, setWidthPct] = useState(16);
  const valRef = useRef(16);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = from >= 100 ? 12 : Math.min(100, from + randInt(14, 24));
    valRef.current = to;
    animate(720, speedRef.current, t => {
      const cur = from + (to - from) * easeOutCubic(t);
      setDisplay(Math.round(cur));
      setWidthPct(cur);
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 1, interval: [2200, 3400], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={1}
      label="Count Up"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="c01-wrap">
        <div className="num-main">{display}</div>
        <div className="c01-track">
          <div className="c01-fill" style={{ width: `${widthPct.toFixed(1)}%` }} />
        </div>
        <div className="c01-ticks" aria-hidden="true">
          {[0, 1, 2, 3, 4].map(t => (
            <span key={t} className={t % 2 === 0 ? 'is-major' : undefined} />
          ))}
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 02. ODOMETER ==================== */
const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

export const Cell02Odometer: React.FC = () => {
  const [val, setVal] = useState(129);

  const onStep = useCallback(() => {
    setVal(prev => (prev + randInt(1, 4)) % 10000);
  }, []);

  const loop = useAutonomousLoop({ id: 2, interval: [1500, 2300], onStep });
  const str = String(val).padStart(4, '0');

  return (
    <SpecimenCell
      id={2}
      label="Odometer"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="odo-box">
        {str.split('').map((ch, idx) => (
          <div key={idx} className={`odo-col${idx === 3 ? ' odo-red' : ''}`}>
            <div
              className="odo-track"
              style={{ transform: `translateY(${-Number(ch) * 1.55}em)` }}
            >
              {DIGITS.map(d => (
                <span key={d}>{d}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 03. FLIP CARD ==================== */
interface FlipCardDom {
  el: HTMLDivElement;
  baseTop: HTMLSpanElement;
  baseBot: HTMLSpanElement;
  flapTop: HTMLSpanElement;
  flapBot: HTMLSpanElement;
  curr: string;
  timer: number | null;
}

export const Cell03FlipCard: React.FC = () => {
  const groupRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<FlipCardDom[]>([]);
  const valRef = useRef(9);
  const staggerTimerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    const root = groupRef.current;
    if (!root) return;
    root.innerHTML = '';
    const initDigits = ['0', '9'];
    cardsRef.current = initDigits.map(init => {
      const card = document.createElement('div');
      card.className = 'flip-card';
      card.innerHTML = `
        <div class="flip-half flip-top flip-base-top"><span>${init}</span></div>
        <div class="flip-half flip-bottom flip-base-bottom"><span>${init}</span></div>
        <div class="flip-half flip-top flip-flap-top"><span>${init}</span></div>
        <div class="flip-half flip-bottom flip-flap-bottom"><span>${init}</span></div>
        <div class="flip-hinge"></div>
      `;
      root.appendChild(card);
      return {
        el: card,
        baseTop: card.querySelector('.flip-base-top span') as HTMLSpanElement,
        baseBot: card.querySelector('.flip-base-bottom span') as HTMLSpanElement,
        flapTop: card.querySelector('.flip-flap-top span') as HTMLSpanElement,
        flapBot: card.querySelector('.flip-flap-bottom span') as HTMLSpanElement,
        curr: init,
        timer: null
      };
    });

    return () => {
      if (staggerTimerRef.current !== null) window.clearTimeout(staggerTimerRef.current);
      cardsRef.current.forEach(c => {
        if (c.timer !== null) window.clearTimeout(c.timer);
      });
    };
  }, []);

  const flipTo = (card: FlipCardDom, next: string) => {
    if (card.curr === next) return;
    if (card.timer !== null) window.clearTimeout(card.timer);
    const old = card.curr;
    card.curr = next;
    card.el.classList.remove('is-flipping');
    card.baseTop.textContent = next;
    card.baseBot.textContent = old;
    card.flapTop.textContent = old;
    card.flapBot.textContent = next;
    void card.el.offsetWidth;
    card.el.classList.add('is-flipping');
    card.timer = window.setTimeout(() => {
      card.el.classList.remove('is-flipping');
      card.baseTop.textContent = next;
      card.baseBot.textContent = next;
      card.flapTop.textContent = next;
      card.flapBot.textContent = next;
      card.timer = null;
    }, 395 * speedRef.current);
  };

  const onStep = useCallback(() => {
    if (staggerTimerRef.current !== null) window.clearTimeout(staggerTimerRef.current);
    valRef.current = stepMonotonicLoop(valRef.current, 0, 59, 1);
    const s = String(valRef.current).padStart(2, '0');
    const [c0, c1] = cardsRef.current;
    if (c0) flipTo(c0, s[0]);
    staggerTimerRef.current = window.setTimeout(() => {
      if (c1) flipTo(c1, s[1]);
    }, 85 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 3, interval: [2500, 3800], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={3}
      label="Flip Card"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="flip-group" ref={groupRef} />
    </SpecimenCell>
  );
};

/* ==================== 04. SLOT MACHINE ==================== */
interface ReelControl {
  strip: HTMLDivElement;
  curr: number;
  timer: number | null;
  setPos: (idx: number, instant?: boolean, dur?: number) => void;
}

export const Cell04SlotMachine: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const reelsRef = useRef<ReelControl[]>([]);
  const speedRef = useRef(1);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    root.innerHTML = '';
    const initDigits = [8, 9, 5];

    reelsRef.current = initDigits.map(initDigit => {
      const reel = document.createElement('div');
      reel.className = 'slot-reel';
      const strip = document.createElement('div');
      strip.className = 'slot-strip';
      for (let c = 0; c < 3; c++) {
        for (let d = 0; d <= 9; d++) {
          const sp = document.createElement('span');
          sp.textContent = String(d);
          strip.appendChild(sp);
        }
      }
      reel.appendChild(strip);
      root.appendChild(reel);

      const setPos = (idx: number, instant = true, dur = 0.8) => {
        strip.style.transition = instant
          ? 'none'
          : `transform ${dur}s cubic-bezier(0.2, 1.12, 0.32, 1)`;
        strip.style.transform = `translateY(${19 - idx * 22}px)`;
      };

      setPos(10 + initDigit, true);
      return { strip, curr: initDigit, timer: null, setPos };
    });

    return () => {
      reelsRef.current.forEach(r => {
        if (r.timer !== null) window.clearTimeout(r.timer);
      });
    };
  }, []);

  const onStep = useCallback(() => {
    reelsRef.current.forEach((r, i) => {
      if (r.timer !== null) window.clearTimeout(r.timer);
      const next = pickOther(r.curr, 0, 9);
      r.setPos(10 + r.curr, true);
      void r.strip.offsetHeight;
      const dur = (0.72 + i * 0.22) * speedRef.current;
      r.setPos(20 + next, false, dur);
      r.curr = next;
      r.timer = window.setTimeout(() => r.setPos(10 + r.curr, true), dur * 1000 + 30);
    });
  }, []);

  const loop = useAutonomousLoop({ id: 4, interval: [3000, 4500], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={4}
      label="Slot Machine"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="slot-window" ref={rootRef} />
    </SpecimenCell>
  );
};

/* ==================== 05. DIGIT ROLL ==================== */
const DROLL_TOKENS = ['$', 'd', ',', 'd', 'd', 'd'] as const;

export const Cell05DigitRoll: React.FC = () => {
  const [val, setVal] = useState(3150);

  const onStep = useCallback(() => {
    setVal(prev => {
      const next = prev + randInt(125, 340);
      return next > 9650 ? 1200 : next;
    });
  }, []);

  const loop = useAutonomousLoop({ id: 5, interval: [2300, 3500], onStep });
  const str = String(val).padStart(4, '0');
  let digitCursor = 0;

  return (
    <SpecimenCell
      id={5}
      label="Digit Roll"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="droll-wrap">
        {DROLL_TOKENS.map((token, idx) => {
          if (token !== 'd') {
            return <span key={idx}>{token}</span>;
          }
          const dIdx = digitCursor++;
          const digitVal = Number(str[dIdx]);
          return (
            <div key={idx} className="droll-col">
              <div
                className="droll-track"
                style={{
                  transitionDelay: `${(dIdx * 45 * loop.speedMul).toFixed(0)}ms`,
                  transform: `translateY(${-digitVal * 1.25}em)`
                }}
              >
                {DIGITS.map(d => (
                  <span key={d}>{d}</span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </SpecimenCell>
  );
};

/* ==================== 06. SCRAMBLE ==================== */
const SCRAMBLE_PRESETS = [2026, 4096, 1984, 8848, 3600, 2048];
const SCRAMBLE_GLYPHS = '0123456789#$%&';

export const Cell06Scramble: React.FC = () => {
  const [text, setText] = useState('2026');
  const idxRef = useRef(0);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearInterval(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearInterval(timerRef.current);
    idxRef.current = (idxRef.current + 1) % SCRAMBLE_PRESETS.length;
    const target = String(SCRAMBLE_PRESETS[idxRef.current]);
    let frame = 0;
    const total = 15;
    timerRef.current = window.setInterval(() => {
      frame++;
      let out = '';
      for (let i = 0; i < target.length; i++) {
        out +=
          frame >= (i + 1) * 3 + 2
            ? target[i]
            : SCRAMBLE_GLYPHS[randInt(0, SCRAMBLE_GLYPHS.length - 1)];
      }
      setText(out);
      if (frame >= total && timerRef.current !== null) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
        setText(target);
      }
    }, 38 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 6, interval: [2700, 3900], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={6}
      label="Scramble"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="c06-wrap">
        <span className="c06-bracket" aria-hidden="true">[</span>
        <div className="num-main c06-num">
          {[...text].map((ch, i) => (
            <span
              key={i}
              className={`c06-ch${ch < '0' || ch > '9' ? ' is-scrambling' : ''}`}
            >
              {ch}
            </span>
          ))}
        </div>
        <span className="c06-bracket" aria-hidden="true">]</span>
      </div>
    </SpecimenCell>
  );
};
