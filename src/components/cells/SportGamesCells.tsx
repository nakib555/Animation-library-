import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 351. ARCHERY TARGET ==================== */
export const Cell351ArcheryTarget: React.FC = () => {
  const [ring, setRing] = useState(9);
  const onStep = useCallback(() => setRing(prev => stepBoundedWalk(prev, 6, 10)), []);
  const loop = useAutonomousLoop({ id: 351, interval: [1650, 2600], onStep });
  const offset = (10 - ring) * 3.5;

  return (
    <SpecimenCell id={351} label="Archery Target" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="20" fill="none" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="13" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
          <circle cx="24" cy="24" r="6" fill="var(--accent-2)" />
          <circle cx={24 + offset} cy={24 - offset * 0.5} r="2.6" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.35rem' }}>{ring}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 352. BILLIARDS RACK ==================== */
export const Cell352BilliardsRack: React.FC = () => {
  const [balls, setBalls] = useState(11);
  const onStep = useCallback(() => setBalls(p => (p <= 3 ? 15 : p - randInt(1, 3))), []);
  const loop = useAutonomousLoop({ id: 352, interval: [1650, 2650], onStep });

  return (
    <SpecimenCell id={352} label="Billiards Rack" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 64 42" width="60" height="38" aria-hidden="true">
          {Array.from({ length: 15 }, (_, i) => {
            const row = Math.floor((Math.sqrt(1 + 8 * i) - 1) / 2);
            const col = i - (row * (row + 1)) / 2;
            const cx = 32 - row * 4.5 + col * 9;
            const cy = 8 + row * 7.5;
            return <circle key={i} cx={cx} cy={cy} r="3.4" fill={i < balls ? (i === 4 ? 'var(--ink)' : 'var(--accent)') : 'var(--track)'} />;
          })}
        </svg>
        <span className="roman-sub">{balls}/15 rack</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 353. SHOT CLOCK 24S ==================== */
export const Cell353ShotClock: React.FC = () => {
  const [sec, setSec] = useState(18);
  const onStep = useCallback(() => setSec(p => (p <= 1 ? 24 : p - 1)), []);
  const loop = useAutonomousLoop({ id: 353, interval: [1000, 1400], onStep });

  return (
    <SpecimenCell id={353} label="Shot Clock 24s" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ padding: '6px 14px', borderRadius: 7, background: '#121212', border: `2px solid ${sec <= 5 ? 'var(--accent)' : '#333'}` }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '1.45rem', fontWeight: 700, color: sec <= 5 ? '#ef4444' : '#f59e0b' }}>
          {String(sec).padStart(2, '0')}
        </span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 354. CURLING HOUSE ==================== */
export const Cell354CurlingHouse: React.FC = () => {
  const [cm, setCm] = useState(24);
  const onStep = useCallback(() => setCm(prev => stepBoundedWalk(prev, 4, 62)), []);
  const loop = useAutonomousLoop({ id: 354, interval: [1800, 2850], onStep });

  return (
    <SpecimenCell id={354} label="Curling House" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
          <circle cx="24" cy="24" r="18" fill="none" stroke="#3b82f6" strokeWidth="4" />
          <circle cx="24" cy="24" r="8" fill="none" stroke="#ef4444" strokeWidth="4" />
          <circle cx={24 + Math.round(cm * 0.2)} cy="24" r="4" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{cm} cm</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 355. FENCING TOUCH ==================== */
export const Cell355FencingTouch: React.FC = () => {
  const [left, setLeft] = useState(7);
  const [right, setRight] = useState(5);
  const [side, setSide] = useState<'L' | 'R'>('L');
  const onStep = useCallback(() => {
    if (Math.random() > 0.5) {
      setSide('L');
      setLeft(p => (p >= 15 ? 0 : p + 1));
    } else {
      setSide('R');
      setRight(p => (p >= 15 ? 0 : p + 1));
    }
  }, []);
  const loop = useAutonomousLoop({ id: 355, interval: [1450, 2350], onStep });

  return (
    <SpecimenCell id={355} label="Fencing Touch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 14, height: 10, borderRadius: 2, background: side === 'L' ? 'var(--accent)' : 'var(--track)' }} aria-hidden="true" />
          <span className="num-main" style={{ fontSize: '1.2rem' }}>{left}–{right}</span>
          <span style={{ width: 14, height: 10, borderRadius: 2, background: side === 'R' ? 'var(--green)' : 'var(--track)' }} aria-hidden="true" />
        </div>
        <span className="roman-sub">15 pt bout</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 356. SPRINT BLOCK MS ==================== */
export const Cell356SprintBlock: React.FC = () => {
  const [ms, setMs] = useState(134);
  const onStep = useCallback(() => setMs(prev => stepBoundedWalk(prev, 108, 176)), []);
  const loop = useAutonomousLoop({ id: 356, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={356} label="Sprint Block ms" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.35rem' }}>0.{ms}s</span>
        <span className="roman-sub">reaction</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 357. GOLF PIN YARDAGE ==================== */
export const Cell357GolfPin: React.FC = () => {
  const [yds, setYds] = useState(142);
  const onStep = useCallback(() => setYds(prev => stepBoundedWalk(prev, 85, 215)), []);
  const loop = useAutonomousLoop({ id: 357, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={357} label="Golf Pin Yardage" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 68 40" width="64" height="36" aria-hidden="true">
          <ellipse cx="26" cy="34" rx="16" ry="4" fill="var(--green)" opacity="0.35" />
          <line x1="26" y1="6" x2="26" y2="34" stroke="var(--ink)" strokeWidth="1.8" />
          <polygon points="26,6 44,11 26,16" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{yds} yds</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 358. SERVE RADAR MPH ==================== */
export const Cell358ServeRadar: React.FC = () => {
  const [mph, setMph] = useState(118);
  const onStep = useCallback(() => setMph(prev => stepBoundedWalk(prev, 94, 138)), []);
  const loop = useAutonomousLoop({ id: 358, interval: [1650, 2650], onStep });

  return (
    <SpecimenCell id={358} label="Serve Radar mph" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.4rem', color: mph >= 125 ? 'var(--accent)' : 'var(--ink)' }}>{mph}</span>
        <span className="roman-sub">mph serve</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 359. POOL LAP FLIP ==================== */
export const Cell359PoolLapFlip: React.FC = () => {
  const [lap, setLap] = useState(6);
  const onStep = useCallback(() => setLap(p => (p >= 20 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 359, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={359} label="Pool Lap Flip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 76, height: 14, borderRadius: 4, background: 'rgba(56,189,248,0.22)', position: 'relative' }} aria-hidden="true">
          <span style={{ position: 'absolute', left: lap % 2 === 0 ? '82%' : '8%', top: 2, width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)', transition: 'left 0.45s ease' }} />
        </div>
        <span className="gauge-val">Lap {lap}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 360. CUBE FACELETS ==================== */
export const Cell360CubeFacelets: React.FC = () => {
  const [moves, setMoves] = useState(14);
  const palette = ['var(--accent)', 'var(--accent-2)', 'var(--green)', 'var(--ink)'];
  const onStep = useCallback(() => setMoves(p => (p >= 30 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 360, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={360} label="Cube Facelets" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 10px)', gap: 2 }} aria-hidden="true">
          {Array.from({ length: 9 }, (_, i) => (
            <span key={i} style={{ width: 10, height: 10, borderRadius: 2, background: palette[(i + moves) % palette.length] }} />
          ))}
        </div>
        <span className="gauge-val">{moves}T</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 361. BLOCK STACK ROW ==================== */
export const Cell361BlockStackRow: React.FC = () => {
  const [lines, setLines] = useState(12);
  const onStep = useCallback(() => setLines(p => p + randInt(1, 4)), []);
  const loop = useAutonomousLoop({ id: 361, interval: [1650, 2650], onStep });

  return (
    <SpecimenCell id={361} label="Block Stack Row" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 11px)', gap: 2 }} aria-hidden="true">
          {[1, 1, 0, 1, 1, 1, 1, 1].map((on, i) => (
            <span key={i} style={{ width: 11, height: 8, borderRadius: 1, background: i >= 4 ? 'var(--accent)' : on ? 'var(--ink)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="gauge-val">{lines} lines</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 362. PINBALL BUMPER ==================== */
export const Cell362PinballBumper: React.FC = () => {
  const [mult, setMult] = useState(3);
  const onStep = useCallback(() => setMult(p => (p >= 8 ? 2 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 362, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={362} label="Pinball Bumper" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--accent)', border: '4px double #fff', color: '#fff', display: 'grid', placeItems: 'center', fontWeight: 800, fontSize: '1.1rem', boxShadow: '0 0 12px var(--accent-soft)' }}>
        {mult}×
      </div>
    </SpecimenCell>
  );
};

/* ==================== 363. ROULETTE POCKET ==================== */
export const Cell363RoulettePocket: React.FC = () => {
  const [pocket, setPocket] = useState(17);
  const [spin, setSpin] = useState(0);
  const onStep = useCallback(() => {
    setPocket(prev => stepBoundedWalk(prev, 0, 36));
    setSpin(s => s + 135);
  }, []);
  const loop = useAutonomousLoop({ id: 363, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={363} label="Roulette Pocket" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 38, height: 38, borderRadius: '50%', border: '3px dashed var(--accent-2)', background: '#161616', display: 'grid', placeItems: 'center', transform: `rotate(${spin}deg)`, transition: 'transform 0.55s ease' }} aria-hidden="true">
          <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#fff', transform: 'translate(10px, -4px)' }} />
        </div>
        <span className="num-main" style={{ fontSize: '1.25rem', color: pocket === 0 ? 'var(--green)' : pocket % 2 === 0 ? 'var(--ink)' : 'var(--accent)' }}>{pocket}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 364. BLACKJACK 21 ==================== */
export const Cell364Blackjack21: React.FC = () => {
  const hands: Array<[string, string, number]> = [['K', '9', 19], ['A', 'Q', 21], ['8', '9', 17], ['J', 'T', 20]];
  const [idx, setIdx] = useState(1);
  const onStep = useCallback(() => setIdx(p => (p + 1) % hands.length), []);
  const loop = useAutonomousLoop({ id: 364, interval: [1800, 2850], onStep });
  const [a, b, sum] = hands[idx];

  return (
    <SpecimenCell id={364} label="Blackjack 21" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', gap: 4 }}>
          <span style={{ padding: '4px 7px', borderRadius: 4, border: '1px solid var(--cell-border)', background: '#fff', color: '#141414', fontWeight: 800, fontSize: '0.8rem' }}>{a}</span>
          <span style={{ padding: '4px 7px', borderRadius: 4, border: '1px solid var(--cell-border)', background: '#fff', color: '#d92b3a', fontWeight: 800, fontSize: '0.8rem' }}>{b}</span>
        </div>
        <span className="gauge-val">={sum}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 365. VELODROME BANK ==================== */
export const Cell365VelodromeBank: React.FC = () => {
  const [deg, setDeg] = useState(42);
  const onStep = useCallback(() => setDeg(prev => stepBoundedWalk(prev, 28, 48)), []);
  const loop = useAutonomousLoop({ id: 365, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={365} label="Velodrome Bank" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 72 36" width="68" height="32" aria-hidden="true">
          <line x1="12" y1="30" x2="60" y2="30" stroke="var(--line)" strokeWidth="1.5" />
          <line x1="12" y1="30" x2="54" y2={30 - Math.round((deg / 50) * 22)} stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
        <span className="gauge-val">{deg}° bank</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 366. OAR STROKE SPM ==================== */
export const Cell366OarStroke: React.FC = () => {
  const [spm, setSpm] = useState(32);
  const onStep = useCallback(() => setSpm(prev => stepBoundedWalk(prev, 22, 39)), []);
  const loop = useAutonomousLoop({ id: 366, interval: [1550, 2450], onStep });

  return (
    <SpecimenCell id={366} label="Oar Stroke SPM" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.45rem' }}>{spm}</span>
        <span className="roman-sub">strokes/min</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 367. POLE VAULT BAR ==================== */
export const Cell367PoleVault: React.FC = () => {
  const [m, setM] = useState(5.85);
  const onStep = useCallback(() => setM(prev => Number((stepBoundedWalk(Math.round(prev * 100), 510, 625) / 100).toFixed(2))), []);
  const loop = useAutonomousLoop({ id: 367, interval: [1850, 2900], onStep });
  const barY = Math.round(32 - ((m - 5) / 1.3) * 22);

  return (
    <SpecimenCell id={367} label="Pole Vault Bar" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 72 36" width="68" height="32" aria-hidden="true">
          <line x1="16" y1="6" x2="16" y2="34" stroke="var(--ink)" strokeWidth="2" />
          <line x1="56" y1="6" x2="56" y2="34" stroke="var(--ink)" strokeWidth="2" />
          <line x1="14" y1={barY} x2="58" y2={barY} stroke="var(--accent)" strokeWidth="2.4" />
        </svg>
        <span className="gauge-val">{m.toFixed(2)} m</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 368. MARATHON PACE ==================== */
export const Cell368MarathonPace: React.FC = () => {
  const [sec, setSec] = useState(258);
  const onStep = useCallback(() => setSec(prev => stepBoundedWalk(prev, 185, 315)), []);
  const loop = useAutonomousLoop({ id: 368, interval: [1750, 2750], onStep });
  const mins = Math.floor(sec / 60);
  const rem = String(sec % 60).padStart(2, '0');

  return (
    <SpecimenCell id={368} label="Marathon Pace" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.4rem' }}>{mins}:{rem}</span>
        <span className="roman-sub">min / km</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 369. GO GOBAN STONES ==================== */
export const Cell369GoGoban: React.FC = () => {
  const [stones, setStones] = useState(6);
  const onStep = useCallback(() => setStones(p => (p >= 9 ? 2 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 369, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={369} label="Go Goban Stones" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <rect x="2" y="2" width="38" height="38" rx="3" fill="#e6c896" stroke="var(--ink)" strokeWidth="1.2" />
          {[11, 21, 31].map(x => <line key={`v-${x}`} x1={x} y1="6" x2={x} y2="36" stroke="#444" strokeWidth="0.9" />)}
          {[11, 21, 31].map(y => <line key={`h-${y}`} x1="6" y1={y} x2="36" y2={y} stroke="#444" strokeWidth="0.9" />)}
          {Array.from({ length: stones }, (_, i) => (
            <circle key={i} cx={11 + (i % 3) * 10} cy={11 + Math.floor(i / 3) * 10} r="3.6" fill={i % 2 === 0 ? '#111' : '#fff'} stroke="#111" strokeWidth="0.8" />
          ))}
        </svg>
        <span className="gauge-val">{stones}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 370. DOMINO CASCADE ==================== */
export const Cell370DominoCascade: React.FC = () => {
  const [fallen, setFallen] = useState(3);
  const onStep = useCallback(() => setFallen(p => (p >= 6 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 370, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={370} label="Domino Cascade" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', alignItems: 'flex-end', gap: 5, height: 32 }} aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} style={{ width: 5, height: 24, borderRadius: 2, background: i < fallen ? 'var(--accent)' : 'var(--ink)', transform: i < fallen ? 'rotate(54deg)' : 'none', transformOrigin: 'bottom center', transition: 'transform 0.25s ease' }} />
          ))}
        </div>
        <span className="roman-sub">{fallen}/6 toppled</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 371. SLOT-CAR TRACK ==================== */
export const Cell371SlotCarTrack: React.FC = () => {
  const [lap, setLap] = useState(4);
  const [step, setStep] = useState(0);
  const onStep = useCallback(() => {
    setStep(s => {
      if (s === 3) setLap(l => l + 1);
      return (s + 1) % 4;
    });
  }, []);
  const loop = useAutonomousLoop({ id: 371, interval: [1250, 2050], onStep });
  const dots: Array<[number, number]> = [[20, 14], [60, 14], [60, 28], [20, 28]];
  const [cx, cy] = dots[step];

  return (
    <SpecimenCell id={371} label="Slot-Car Track" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 42" width="76" height="38" aria-hidden="true">
          <rect x="14" y="10" width="52" height="22" rx="11" fill="none" stroke="var(--ink)" strokeWidth="2.5" />
          <circle cx={cx} cy={cy} r="4.2" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">Lap {lap}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 372. HURDLES ARC ==================== */
export const Cell372HurdlesArc: React.FC = () => {
  const [flight, setFlight] = useState(5);
  const onStep = useCallback(() => setFlight(p => (p >= 10 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 372, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={372} label="Hurdles Arc" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 76 38" width="72" height="34" aria-hidden="true">
          <path d="M 10 32 Q 38 4 66 32" fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="3 2" />
          <line x1="38" y1="20" x2="38" y2="34" stroke="var(--ink)" strokeWidth="2.4" />
          <line x1="32" y1="20" x2="44" y2="20" stroke="var(--ink)" strokeWidth="2.4" />
        </svg>
        <span className="gauge-val">{flight}/10 cleared</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 373. BACKGAMMON PIPS ==================== */
export const Cell373BackgammonPips: React.FC = () => {
  const [pips, setPips] = useState(42);
  const onStep = useCallback(() => setPips(p => (p <= 6 ? 64 : p - randInt(3, 11))), []);
  const loop = useAutonomousLoop({ id: 373, interval: [1750, 2750], onStep });

  return (
    <SpecimenCell id={373} label="Backgammon Pips" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 70 32" width="66" height="28" aria-hidden="true">
          {[14, 30, 46, 62].map((x, i) => (
            <polygon key={x} points={`${x - 6},28 ${x + 6},28 ${x},4`} fill={i % 2 === 0 ? 'var(--accent)' : 'var(--ink)'} />
          ))}
        </svg>
        <span className="gauge-val">{pips} pips</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 374. SHOT-PUT ARC M ==================== */
export const Cell374ShotPutArc: React.FC = () => {
  const [m, setM] = useState(21.4);
  const onStep = useCallback(() => setM(prev => Number((stepBoundedWalk(Math.round(prev * 10), 172, 234) / 10).toFixed(1))), []);
  const loop = useAutonomousLoop({ id: 374, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={374} label="Shot-Put Arc m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 80 38" width="76" height="34" aria-hidden="true">
          <path d="M 10 32 Q 36 4 68 32" fill="none" stroke="var(--ink)" strokeWidth="1.8" />
          <circle cx="68" cy="32" r="3.5" fill="var(--accent)" />
        </svg>
        <span className="gauge-val">{m.toFixed(1)} m</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 375. TRIATHLON LEGS ==================== */
const TRI_LEGS = ['1/3 Swim', '2/3 Bike', '3/3 Run'];
export const Cell375TriathlonLegs: React.FC = () => {
  const [leg, setLeg] = useState(1);
  const onStep = useCallback(() => setLeg(p => (p + 1) % 3), []);
  const loop = useAutonomousLoop({ id: 375, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={375} label="Triathlon Legs" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'inline-flex', gap: 4 }}>
          {[0, 1, 2].map(i => (
            <span key={i} style={{ width: 20, height: 8, borderRadius: 4, background: i <= leg ? 'var(--accent)' : 'var(--track)' }} />
          ))}
        </div>
        <span className="gauge-val">{TRI_LEGS[leg]}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 376. FRAME SPARE BOX ==================== */
export const Cell376FrameSpareBox: React.FC = () => {
  const frames: Array<[string, string, number]> = [['X', ' ', 30], ['7', '/', 17], ['9', '-', 9], ['8', '/', 20]];
  const [idx, setIdx] = useState(1);
  const onStep = useCallback(() => setIdx(p => (p + 1) % frames.length), []);
  const loop = useAutonomousLoop({ id: 376, interval: [1750, 2750], onStep });
  const [b1, b2, tot] = frames[idx];

  return (
    <SpecimenCell id={376} label="Frame Spare Box" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div style={{ width: 58, border: '1.5px solid var(--ink)', borderRadius: 6, overflow: 'hidden', textAlign: 'center', fontFamily: 'var(--font-mono)' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid var(--line)', fontSize: '0.72rem', fontWeight: 700 }}>
          <span>{b1}</span>
          <span style={{ borderLeft: '1px solid var(--line)', background: 'var(--accent-soft)', color: 'var(--accent)' }}>{b2}</span>
        </div>
        <div style={{ padding: '4px 0', fontWeight: 800, fontSize: '1.05rem' }}>{tot}</div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 377. SNOOKER BREAK ==================== */
export const Cell377SnookerBreak: React.FC = () => {
  const [pts, setPts] = useState(74);
  const onStep = useCallback(() => setPts(p => (p >= 147 ? 8 : Math.min(147, p + randInt(5, 8)))), []);
  const loop = useAutonomousLoop({ id: 377, interval: [1450, 2350], onStep });

  return (
    <SpecimenCell id={377} label="Snooker Break" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.45rem' }}>{pts}</span>
        <span className="roman-sub">max 147</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 378. SAILBOAT TACK ==================== */
export const Cell378SailboatTack: React.FC = () => {
  const [kts, setKts] = useState(7.4);
  const [ang, setAng] = useState(38);
  const onStep = useCallback(() => {
    setKts(prev => Number((stepBoundedWalk(Math.round(prev * 10), 42, 118) / 10).toFixed(1)));
    setAng(p => -p);
  }, []);
  const loop = useAutonomousLoop({ id: 378, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={378} label="Sailboat Tack" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 48 42" width="44" height="38" aria-hidden="true">
          <g style={{ transform: `rotate(${ang}deg)`, transformOrigin: '24px 28px', transition: 'transform 0.4s ease' }}>
            <polygon points="24,6 34,26 14,26" fill="var(--accent)" />
          </g>
        </svg>
        <span className="gauge-val">{kts.toFixed(1)} kt</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 379. CLIMB PITCH M ==================== */
export const Cell379ClimbPitch: React.FC = () => {
  const [m, setM] = useState(18);
  const onStep = useCallback(() => setM(p => (p >= 45 ? 5 : p + 5)), []);
  const loop = useAutonomousLoop({ id: 379, interval: [1650, 2600], onStep });

  return (
    <SpecimenCell id={379} label="Climb Pitch m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 26 48" width="22" height="44" aria-hidden="true">
          <line x1="13" y1="4" x2="13" y2="44" stroke="var(--line)" strokeWidth="2" />
          <circle cx="13" cy={Math.round(40 - (m / 45) * 32)} r="4" fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.25rem' }}>{m} m</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 380. CHESS ELO DELTA ==================== */
export const Cell380ChessELODelta: React.FC = () => {
  const [elo, setElo] = useState(2140);
  const [delta, setDelta] = useState(12);
  const onStep = useCallback(() => {
    const d = pickOther(delta, -14, 16) || 6;
    setDelta(d);
    setElo(e => e + d);
  }, [delta]);
  const loop = useAutonomousLoop({ id: 380, interval: [1850, 2900], onStep });

  return (
    <SpecimenCell id={380} label="Chess ELO Delta" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <span className="num-main" style={{ fontSize: '1.3rem' }}>{elo}</span>
        <span className="roman-sub" style={{ color: delta >= 0 ? 'var(--green)' : 'var(--accent)', fontWeight: 700 }}>
          {delta >= 0 ? `+${delta}` : delta} ELO
        </span>
      </div>
    </SpecimenCell>
  );
};
