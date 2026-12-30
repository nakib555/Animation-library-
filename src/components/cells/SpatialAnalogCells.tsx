import React, { useCallback, useEffect, useRef, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop, useRafAnimation } from '../../hooks/useAutonomousLoop';
import { useSpecimen } from '../../context/SpecimenContext';
import {
  computeDialHoleCoords,
  computeDialRotationDeg,
  computeRulerTranslateX,
  easeInOutCubic,
  pickOther,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 31. SCOREBOARD ==================== */
export const Cell31Scoreboard: React.FC = () => {
  const [home, setHome] = useState(3);
  const [away, setAway] = useState(1);
  const homeRef = useRef<HTMLButtonElement | null>(null);
  const awayRef = useRef<HTMLButtonElement | null>(null);
  const speedRef = useRef(1);

  const bump = (el: HTMLButtonElement | null) => {
    if (el && typeof el.animate === 'function') {
      el.animate(
        [
          { transform: 'translateY(14px)', opacity: 0.2 },
          { transform: 'translateY(0)', opacity: 1 }
        ],
        { duration: 280 * speedRef.current, easing: 'cubic-bezier(0.2, 1.3, 0.4, 1)' }
      );
    }
  };

  const onStep = useCallback(() => {
    if (Math.random() > 0.45) {
      setHome(h => (h + 1) % 10);
      bump(homeRef.current);
    } else {
      setAway(a => (a + 1) % 10);
      bump(awayRef.current);
    }
  }, []);

  const loop = useAutonomousLoop({ id: 31, interval: [2800, 4200], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={31}
      label="Scoreboard"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      hasInteractiveChildren
    >
      <div className="score-wrap">
        <div className="score-side">
          <span className="score-tag">HOME</span>
          <button
            ref={homeRef}
            type="button"
            className="score-tile"
            data-testid="score-home"
            onClick={() => {
              loop.setCooldown(4000);
              setHome(h => (h + 1) % 10);
              bump(homeRef.current);
            }}
            aria-label={`Increment home score, currently ${home}`}
          >
            {home}
          </button>
        </div>
        <span className="score-colon">:</span>
        <div className="score-side">
          <span className="score-tag">AWAY</span>
          <button
            ref={awayRef}
            type="button"
            className="score-tile"
            data-testid="score-away"
            onClick={() => {
              loop.setCooldown(4000);
              setAway(a => (a + 1) % 10);
              bump(awayRef.current);
            }}
            aria-label={`Increment away score, currently ${away}`}
          >
            {away}
          </button>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 32. CALENDAR ==================== */
const MONTHS = ['DEC', 'JAN', 'FEB', 'MAR'];

export const Cell32Calendar: React.FC = () => {
  const [mIdx, setMIdx] = useState(0);
  const [day, setDay] = useState(22);
  const dayRef = useRef(22);
  const mIdxRef = useRef(0);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    let nextDay = dayRef.current + 1;
    let nextM = mIdxRef.current;
    if (nextDay > 31) {
      nextDay = 1;
      nextM = (nextM + 1) % MONTHS.length;
    }
    dayRef.current = nextDay;
    mIdxRef.current = nextM;

    const card = cardRef.current;
    if (card) {
      card.classList.remove('peel');
      void card.offsetWidth;
      card.classList.add('peel');
    }
    timerRef.current = window.setTimeout(() => {
      setMIdx(nextM);
      setDay(nextDay);
    }, 145 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 32, interval: [2200, 3400], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={32}
      label="Calendar"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="cal-card" ref={cardRef}>
        <div className="cal-month">{MONTHS[mIdx]}</div>
        <div className="cal-day">{day}</div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 33. ELEVATOR ==================== */
export const Cell33Elevator: React.FC = () => {
  const [dir, setDir] = useState<'▲' | '▼'>('▲');
  const boxRef = useRef<HTMLDivElement | null>(null);
  const activeElRef = useRef<HTMLSpanElement | null>(null);
  const currRef = useRef(8);
  const targetRef = useRef(14);
  const timersRef = useRef<number[]>([]);
  const speedRef = useRef(1);
  const setCooldownRef = useRef<(ms: number) => void>(() => {});

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    box.innerHTML = '';
    const init = document.createElement('span');
    init.className = 'elev-floor';
    init.textContent = String(currRef.current);
    box.appendChild(init);
    activeElRef.current = init;

    return () => {
      timersRef.current.forEach(t => window.clearTimeout(t));
    };
  }, []);

  const stepFloor = (nextFloor: number, goingUp: boolean) => {
    const box = boxRef.current;
    if (!box) return;
    const old = activeElRef.current;
    if (old) {
      old.style.transition = `transform ${(0.32 * speedRef.current).toFixed(2)}s ease, opacity ${(0.24 * speedRef.current).toFixed(2)}s ease`;
      old.style.transform = `translateY(${goingUp ? -26 : 26}px)`;
      old.style.opacity = '0';
      timersRef.current.push(window.setTimeout(() => old.remove(), 350 * speedRef.current));
    }
    const nextEl = document.createElement('span');
    nextEl.className = 'elev-floor';
    nextEl.textContent = String(nextFloor);
    nextEl.style.transform = `translateY(${goingUp ? 26 : -26}px)`;
    nextEl.style.opacity = '0';
    box.appendChild(nextEl);
    void nextEl.offsetHeight;
    nextEl.style.transition = `transform ${(0.34 * speedRef.current).toFixed(2)}s cubic-bezier(0.22, 1.25, 0.36, 1), opacity ${(0.22 * speedRef.current).toFixed(2)}s ease`;
    nextEl.style.transform = 'translateY(0)';
    nextEl.style.opacity = '1';
    activeElRef.current = nextEl;
  };

  const onStep = useCallback((manual: boolean) => {
    if (manual || currRef.current === targetRef.current) {
      targetRef.current = pickOther(currRef.current, 1, 20);
    }
    const goingUp = targetRef.current > currRef.current;
    currRef.current += goingUp ? 1 : -1;
    setDir(goingUp ? '▲' : '▼');
    stepFloor(currRef.current, goingUp);
    if (currRef.current === targetRef.current) {
      setCooldownRef.current(1800 * speedRef.current);
    }
  }, []);

  const loop = useAutonomousLoop({ id: 33, interval: [650, 750], onStep });
  speedRef.current = loop.speedMul;
  setCooldownRef.current = loop.setCooldown;

  return (
    <SpecimenCell
      id={33}
      label="Elevator"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="elev-panel">
        <span className="elev-dir">{dir}</span>
        <div className="elev-num-box" ref={boxRef} />
      </div>
    </SpecimenCell>
  );
};

/* ==================== 34. DIAL ==================== */
const DIAL_HOLES = computeDialHoleCoords();
const DIAL_SEQUENCE = [8, 6, 7, 5, 3, 0, 9, 1, 2, 4];

export const Cell34Dial: React.FC = () => {
  const [display, setDisplay] = useState(DIAL_SEQUENCE[0]);
  const seqIdxRef = useRef(0);
  const rotorRef = useRef<SVGGElement | null>(null);
  const timerRef = useRef<number | null>(null);
  const speedRef = useRef(1);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const onStep = useCallback(() => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    seqIdxRef.current = (seqIdxRef.current + 1) % DIAL_SEQUENCE.length;
    const next = DIAL_SEQUENCE[seqIdxRef.current];
    const rotDeg = computeDialRotationDeg(next);
    const rotor = rotorRef.current;
    if (rotor) {
      rotor.style.transition = `transform ${(0.54 * speedRef.current).toFixed(2)}s cubic-bezier(0.45, 0.05, 0.55, 0.95)`;
      rotor.style.transform = `rotate(${rotDeg}deg)`;
    }
    timerRef.current = window.setTimeout(() => {
      setDisplay(next);
      if (rotor) {
        rotor.style.transition = `transform ${(0.62 * speedRef.current).toFixed(2)}s cubic-bezier(0.22, 1.15, 0.36, 1)`;
        rotor.style.transform = 'rotate(0deg)';
      }
    }, 580 * speedRef.current);
  }, []);

  const loop = useAutonomousLoop({ id: 34, interval: [2600, 3900], onStep });
  speedRef.current = loop.speedMul;

  return (
    <SpecimenCell
      id={34}
      label="Dial"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg className="dial-svg" viewBox="0 0 100 100" aria-hidden="true">
        <circle cx="50" cy="50" r="42" fill="var(--dark-card)" stroke="var(--cell-border)" strokeWidth="1.2" />
        <g className="dial-rotor" ref={rotorRef}>
          {DIAL_HOLES.map(h => (
            <React.Fragment key={h.digit}>
              <circle cx={h.cx} cy={h.cy} r={5.3} fill="var(--cell-bg)" />
              <text
                x={h.cx}
                y={h.cy + 2.2}
                textAnchor="middle"
                fontSize="6.2"
                fontWeight="800"
                fill="var(--muted)"
              >
                {h.digit}
              </text>
            </React.Fragment>
          ))}
        </g>
        <path d="M 79 69 L 91 75" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" />
        <circle cx="50" cy="50" r="15" fill="var(--cell-bg)" />
        <text
          x="50"
          y="55"
          textAnchor="middle"
          fontSize="14"
          fontWeight="800"
          fill="var(--ink)"
        >
          {display}
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 35. RULER ==================== */
const RULER_TICKS = Array.from({ length: 121 }, (_, idx) => {
  const cm = 100 + idx;
  return {
    cm,
    x: idx * 8 + 20,
    major: cm % 10 === 0,
    mid: cm % 5 === 0
  };
});

export const Cell35Ruler: React.FC = () => {
  const [val, setVal] = useState(160);
  const valRef = useRef(160);
  const { animate } = useRafAnimation();
  const speedRef = useRef(1);

  const onStep = useCallback(() => {
    const from = valRef.current;
    const to = stepBoundedWalk(from, 125, 195, 14);
    valRef.current = to;
    animate(760, speedRef.current, t => {
      setVal(from + (to - from) * easeInOutCubic(t));
    });
  }, [animate]);

  const loop = useAutonomousLoop({ id: 35, interval: [2300, 3600], onStep });
  speedRef.current = loop.speedMul;

  const translateX = computeRulerTranslateX(val);

  return (
    <SpecimenCell
      id={35}
      label="Ruler"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="ruler-wrap">
        <div className="ruler-readout">
          <span>{Math.round(val)}</span>
          <small>cm</small>
        </div>
        <div className="ruler-viewport">
          <div className="ruler-needle" />
          <svg
            className="ruler-strip no-svg-trans"
            width="1040"
            height="28"
            viewBox="0 0 1040 28"
            style={{ transform: `translateX(${translateX.toFixed(1)}px)` }}
            aria-hidden="true"
          >
            {RULER_TICKS.map(tk => (
              <React.Fragment key={tk.cm}>
                <line
                  x1={tk.x}
                  y1={0}
                  x2={tk.x}
                  y2={tk.major ? 15 : tk.mid ? 10 : 6}
                  stroke={tk.major ? 'var(--ink)' : 'var(--muted)'}
                  strokeOpacity={tk.major ? 1 : 0.65}
                  strokeWidth={tk.major ? '1.6' : '1'}
                />
                {tk.major && (
                  <text
                    x={tk.x}
                    y={25}
                    textAnchor="middle"
                    fontSize="7.5"
                    fontWeight="700"
                    fill="var(--muted)"
                  >
                    {tk.cm}
                  </text>
                )}
              </React.Fragment>
            ))}
          </svg>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 36. PARTICLES ==================== */
const PARTICLE_PRESETS = [120, 48, 256, 84, 360, 99];
const PARTICLE_POOL = 220;

interface Particle {
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  r: number;
  tr: number;
}

export const Cell36Particles: React.FC = () => {
  const { theme } = useSpecimen();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const idxRef = useRef(0);
  const cwRef = useRef(180);
  const chRef = useRef(84);
  const animIdRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>(
    Array.from({ length: PARTICLE_POOL }, () => ({
      x: 50,
      y: 40,
      tx: 50,
      ty: 40,
      vx: 0,
      vy: 0,
      r: 0,
      tr: 0
    }))
  );

  const sampleTextPoints = useCallback((text: number) => {
    const off = document.createElement('canvas');
    const ow = 140;
    const oh = 64;
    off.width = ow;
    off.height = oh;
    const octx = off.getContext('2d');
    if (!octx) return [];
    octx.fillStyle = '#000';
    octx.font = '800 44px "Plus Jakarta Sans", sans-serif';
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText(String(text), ow / 2, oh / 2 + 2);

    const data = octx.getImageData(0, 0, ow, oh).data;
    const pts: Array<{ x: number; y: number }> = [];
    for (let y = 0; y < oh; y += 3) {
      for (let x = 0; x < ow; x += 3) {
        if (data[(y * ow + x) * 4 + 3] > 128) {
          pts.push({ x: (x / ow) * cwRef.current, y: (y / oh) * chRef.current });
        }
      }
    }
    return pts;
  }, []);

  const startLoop = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    cancelAnimationFrame(animIdRef.current);
    const style = getComputedStyle(document.documentElement);
    const accentColor = style.getPropertyValue('--accent').trim() || '#c93312';
    const inkColor = style.getPropertyValue('--ink').trim() || '#141414';
    let frames = 0;
    const frame = () => {
      const cw = cwRef.current;
      const ch = chRef.current;
      ctx.clearRect(0, 0, cw, ch);
      let settled = true;
      const particles = particlesRef.current;

      for (let i = 0; i < PARTICLE_POOL; i++) {
        const p = particles[i];
        const dx = p.tx - p.x;
        const dy = p.ty - p.y;
        p.vx = (p.vx + dx * 0.16) * 0.72;
        p.vy = (p.vy + dy * 0.16) * 0.72;
        p.x += p.vx;
        p.y += p.vy;
        p.r += (p.tr - p.r) * 0.2;

        if (Math.abs(dx) > 0.2 || Math.abs(dy) > 0.2 || Math.abs(p.vx) > 0.1) {
          settled = false;
        }
        if (p.r > 0.2) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = i % 9 === 0 ? accentColor : inkColor;
          ctx.fill();
        }
      }
      frames++;
      if (!settled && frames < 160) {
        animIdRef.current = requestAnimationFrame(frame);
      }
    };
    animIdRef.current = requestAnimationFrame(frame);
  }, []);

  const assignTargets = useCallback(
    (text: number, burst = false) => {
      const pts = sampleTextPoints(text);
      const cw = cwRef.current;
      const ch = chRef.current;
      const particles = particlesRef.current;

      for (let i = 0; i < PARTICLE_POOL; i++) {
        const p = particles[i];
        if (i < pts.length) {
          p.tx = pts[i].x;
          p.ty = pts[i].y;
          p.tr = cw < 140 ? 1.55 : 1.85;
        } else {
          p.tx = cw / 2 + (Math.random() - 0.5) * 36;
          p.ty = ch / 2 + (Math.random() - 0.5) * 18;
          p.tr = 0;
        }
        if (burst) {
          p.vx += (Math.random() - 0.5) * 9;
          p.vy += (Math.random() - 0.5) * 9;
        } else {
          p.x = p.tx;
          p.y = p.ty;
          p.r = p.tr;
        }
      }
      startLoop();
    },
    [sampleTextPoints, startLoop]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cwRef.current = rect.width;
      chRef.current = rect.height;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      assignTargets(PARTICLE_PRESETS[idxRef.current], false);
    };

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => resizeCanvas());
      ro.observe(canvas);
    }
    const rafInit = requestAnimationFrame(resizeCanvas);

    return () => {
      cancelAnimationFrame(rafInit);
      cancelAnimationFrame(animIdRef.current);
      ro?.disconnect();
    };
  }, [assignTargets]);

  useEffect(() => {
    startLoop();
  }, [theme, startLoop]);

  const onStep = useCallback(() => {
    idxRef.current = (idxRef.current + 1) % PARTICLE_PRESETS.length;
    assignTargets(PARTICLE_PRESETS[idxRef.current], true);
  }, [assignTargets]);

  const loop = useAutonomousLoop({ id: 36, interval: [2900, 4200], onStep });

  return (
    <SpecimenCell
      id={36}
      label="Particles"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <canvas
        className="particles-canvas"
        ref={canvasRef}
        data-testid="particles-canvas"
      />
    </SpecimenCell>
  );
};
