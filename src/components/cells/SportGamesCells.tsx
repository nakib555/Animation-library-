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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="14" y="3" width="76" height="24" rx="4" fill="var(--dark-card)" stroke={sec <= 5 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.6" />
          <circle cx="24" cy="15" r="2.5" fill={sec <= 5 ? 'var(--accent)' : 'var(--accent-2)'} />
          <circle cx="80" cy="15" r="2.5" fill={sec <= 5 ? 'var(--accent)' : 'var(--accent-2)'} />
          <text x="52" y="20" textAnchor="middle" fontSize="14.5" fontWeight="800" fontFamily="var(--font-mono)" fill={sec <= 5 ? 'var(--accent)' : 'var(--accent-2)'}>
            :{String(sec).padStart(2, '0')}
          </text>
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{sec}s</span>
          <span className="spec-sub">{sec <= 5 ? 'buzzer!' : 'shot clock'}</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="17" fill="none" stroke="var(--accent-2)" strokeWidth="4" opacity="0.85" />
          <circle cx="21" cy="21" r="8" fill="none" stroke="var(--accent)" strokeWidth="3.8" />
          <line x1="4" y1="21" x2="38" y2="21" stroke="var(--line)" strokeWidth="0.7" />
          <line x1="21" y1="4" x2="21" y2="38" stroke="var(--line)" strokeWidth="0.7" />
          <circle cx={21 + Math.round(cm * 0.18)} cy="21" r="3.6" fill="var(--ink)" stroke="var(--cell-bg)" strokeWidth="1" style={{ transition: 'cx 0.35s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{cm} cm</span>
          <span className="spec-sub">to button</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 96 28" width="92" height="26" className="spec-svg" aria-hidden="true">
          <rect x="6" y="7" width="16" height="12" rx="2.5" fill={side === 'L' ? 'var(--accent)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="1" />
          <rect x="74" y="7" width="16" height="12" rx="2.5" fill={side === 'R' ? 'var(--green)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="1" />
          <line x1="25" y1="15" x2={side === 'L' ? '66' : '44'} y2="11" stroke="var(--ink)" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="71" y1="15" x2={side === 'R' ? '30' : '52'} y2="11" stroke="var(--muted)" strokeWidth="1.5" strokeLinecap="round" />
          <text x="48" y="17" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ink)">{left}–{right}</text>
        </svg>
        <span className="spec-sub">15 pt bout</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 356. SPRINT BLOCK MS ==================== */
export const Cell356SprintBlock: React.FC = () => {
  const [ms, setMs] = useState(134);
  const onStep = useCallback(() => setMs(prev => stepBoundedWalk(prev, 108, 176)), []);
  const loop = useAutonomousLoop({ id: 356, interval: [1750, 2750], onStep });
  const ratioPct = Math.max(8, Math.min(100, Math.round(((200 - ms) / 100) * 100)));

  return (
    <SpecimenCell id={356} label="Sprint Block ms" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact" style={{ width: '88%' }}>
        <svg viewBox="0 0 88 20" width="84" height="18" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="16" x2="82" y2="16" stroke="var(--line)" strokeWidth="1.2" />
          <polygon points="10,16 18,7 22,16" fill="var(--ink)" />
          <path d={`M 24 14 Q ${(24 + ratioPct * 0.25).toFixed(1)} 4 ${(24 + ratioPct * 0.52).toFixed(1)} 14`} fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx={(24 + ratioPct * 0.52).toFixed(1)} cy="14" r="2.6" fill="var(--accent)" />
        </svg>
        <div className="spec-meter-wrap" aria-hidden="true">
          <div className="spec-meter-track">
            <div className="spec-meter-fill" style={{ width: `${ratioPct}%`, backgroundColor: ms <= 125 ? 'var(--green)' : 'var(--accent)' }} />
            <span className="spec-meter-target" style={{ left: '72%' }} />
          </div>
        </div>
        <span className="spec-readout is-md">0.{ms}s react</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 72 40" width="68" height="36" aria-hidden="true">
          <ellipse cx="26" cy="34" rx="16" ry="4" fill="var(--green)" opacity="0.35" />
          <line x1="26" y1="6" x2="26" y2="34" stroke="var(--ink)" strokeWidth="1.8" />
          <polygon points="26,6 44,11 26,16" fill="var(--accent)" />
          <line x1="46" y1="34" x2="66" y2="34" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="64" cy="34" r="2.2" fill="var(--ink)" />
        </svg>
        <span className="spec-readout">{yds} yds</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 358. SERVE RADAR MPH ==================== */
export const Cell358ServeRadar: React.FC = () => {
  const [mph, setMph] = useState(118);
  const onStep = useCallback(() => setMph(prev => stepBoundedWalk(prev, 94, 138)), []);
  const loop = useAutonomousLoop({ id: 358, interval: [1650, 2650], onStep });
  const arcLen = Math.PI * 24;

  return (
    <SpecimenCell id={358} label="Serve Radar mph" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 76 34" width="72" height="30" aria-hidden="true">
          <path d="M 14 30 A 24 24 0 0 1 62 30" fill="none" stroke="var(--track)" strokeWidth="4" strokeLinecap="round" />
          <path d="M 14 30 A 24 24 0 0 1 62 30" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeDasharray={arcLen} strokeDashoffset={(arcLen * (1 - (mph - 80) / 65)).toFixed(1)} />
          <circle cx="38" cy="30" r="2.5" fill="var(--ink)" />
        </svg>
        <span className="spec-readout" style={{ color: mph >= 125 ? 'var(--accent)' : 'var(--ink)' }}>{mph} mph</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 359. POOL LAP FLIP ==================== */
export const Cell359PoolLapFlip: React.FC = () => {
  const [lap, setLap] = useState(6);
  const onStep = useCallback(() => setLap(p => (p >= 20 ? 1 : p + 1)), []);
  const loop = useAutonomousLoop({ id: 359, interval: [1650, 2600], onStep });
  const cx = lap % 2 === 0 ? 84 : 20;

  return (
    <SpecimenCell id={359} label="Pool Lap Flip" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="6" width="88" height="18" rx="4" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1" />
          <line x1="12" y1="15" x2="92" y2="15" stroke="var(--accent-2)" strokeWidth="1.2" strokeDasharray="3 2" />
          <line x1="12" y1="10" x2="12" y2="20" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="92" y1="10" x2="92" y2="20" stroke="var(--ink)" strokeWidth="1.5" />
          <circle cx={cx} cy="15" r="4.5" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1" style={{ transition: 'cx 0.45s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Lap {lap}</span>
          <span className="spec-sub">{lap * 50} m</span>
        </div>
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
      <div className="spec-row" style={{ gap: 10 }}>
        <svg viewBox="0 0 40 40" width="38" height="38" className="spec-svg" aria-hidden="true">
          <rect x="2" y="2" width="36" height="36" rx="4" fill="var(--dark-card)" stroke="var(--ink)" strokeWidth="1.2" />
          {Array.from({ length: 9 }, (_, i) => (
            <rect
              key={i}
              x={5 + (i % 3) * 10.5}
              y={5 + Math.floor(i / 3) * 10.5}
              width="9"
              height="9"
              rx="1.8"
              fill={palette[(i + moves) % palette.length]}
            />
          ))}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{moves}T</span>
          <span className="spec-sub">HTM</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 64 26" width="60" height="24" className="spec-svg" aria-hidden="true">
          <rect x="4" y="2" width="56" height="22" rx="3" fill="var(--cell-bg)" stroke="var(--line)" strokeWidth="1.1" />
          {[1, 1, 0, 1, 1, 1, 1, 1].map((on, i) => (
            <rect
              key={i}
              x={8 + (i % 4) * 12.5}
              y={5 + Math.floor(i / 4) * 9}
              width="10.5"
              height="7"
              rx="1.4"
              fill={i >= 4 ? 'var(--accent)' : on ? 'var(--ink)' : 'var(--track)'}
            />
          ))}
        </svg>
        <span className="spec-readout">{lines} lines</span>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="17" fill="var(--accent-soft)" stroke="var(--accent-2)" strokeWidth="1.4" strokeDasharray="3 2" />
          <circle cx="21" cy="21" r="12" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1.8" />
          <text x="21" y="25" textAnchor="middle" fontSize="11.5" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--accent-ink)">{mult}×</text>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{mult * 100}</span>
          <span className="spec-sub">bonus pts</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="17" fill="var(--dark-card)" stroke="var(--accent-2)" strokeWidth="2" />
          <circle cx="21" cy="21" r="11" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="3 2" />
          <g transform={`rotate(${spin} 21 21)`} style={{ transition: 'transform 0.55s ease' }}>
            <line x1="21" y1="11" x2="21" y2="31" stroke="var(--accent-2)" strokeWidth="1.2" />
            <line x1="11" y1="21" x2="31" y2="21" stroke="var(--accent-2)" strokeWidth="1.2" />
            <circle cx="21" cy="8" r="2.8" fill="var(--dark-card-ink)" />
          </g>
          <circle cx="21" cy="21" r="3" fill="var(--accent-2)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num" style={{ color: pocket === 0 ? 'var(--green)' : pocket % 2 === 0 ? 'var(--ink)' : 'var(--accent)' }}>{pocket}</span>
          <span className="spec-sub">{pocket === 0 ? 'zero' : pocket % 2 === 0 ? 'even' : 'odd'}</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="24" y="3" width="24" height="24" rx="3" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.2" />
          <text x="36" y="19.5" textAnchor="middle" fontSize="12" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--ink)">{a}</text>
          <rect x="56" y="3" width="24" height="24" rx="3" fill="var(--cell-bg)" stroke="var(--accent)" strokeWidth="1.2" />
          <text x="68" y="19.5" textAnchor="middle" fontSize="12" fontWeight="800" fontFamily="var(--font-mono)" fill="var(--accent)">{b}</text>
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{sum}</span>
          <span className="spec-sub">{sum === 21 ? 'blackjack!' : 'hand total'}</span>
        </div>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 72 36" width="68" height="32" aria-hidden="true">
          <path d="M 32 30 A 20 20 0 0 0 28 19" fill="none" stroke="var(--muted)" strokeWidth="1.2" />
          <line x1="12" y1="30" x2="60" y2="30" stroke="var(--line)" strokeWidth="1.5" />
          <line x1="12" y1="30" x2="54" y2={30 - Math.round((deg / 50) * 22)} stroke="var(--accent)" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="54" cy={30 - Math.round((deg / 50) * 22)} r="2.2" fill="var(--ink)" />
        </svg>
        <span className="spec-readout">{deg}° bank</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 76 26" width="72" height="22" aria-hidden="true">
          <line x1="8" y1="13" x2="68" y2="13" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          {[0, 1, 2, 3].map(i => (
            <line key={i} x1={18 + i * 13} y1="5" x2={22 + i * 13} y2="21" stroke={i === spm % 4 ? 'var(--accent)' : 'var(--muted)'} strokeWidth="2" strokeLinecap="round" />
          ))}
        </svg>
        <span className="spec-readout">{spm} spm</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 72 36" width="68" height="32" aria-hidden="true">
          <line x1="16" y1="6" x2="16" y2="34" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <line x1="56" y1="6" x2="56" y2="34" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
          <path d={`M 14 ${barY + 2} Q 36 ${barY - 4} 58 ${barY + 2}`} fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="10" y="32" width="52" height="3" rx="1.5" fill="var(--track)" />
        </svg>
        <span className="spec-readout">{m.toFixed(2)} m</span>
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
  const ratioPct = Math.max(8, Math.min(100, Math.round(((330 - sec) / 160) * 100)));
  const rad = ((ratioPct / 100) * Math.PI * 2) - Math.PI / 2;
  const rx = 44 + 26 * Math.cos(rad);
  const ry = 13 + 7 * Math.sin(rad);

  return (
    <SpecimenCell id={368} label="Marathon Pace" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact" style={{ width: '88%' }}>
        <svg viewBox="0 0 88 26" width="84" height="24" className="spec-svg" aria-hidden="true">
          <rect x="14" y="4" width="60" height="18" rx="9" fill="none" stroke="var(--track)" strokeWidth="4" />
          <rect x="14" y="4" width="60" height="18" rx="9" fill="none" stroke="var(--line)" strokeWidth="1" strokeDasharray="3 2" />
          <circle cx={rx.toFixed(1)} cy={ry.toFixed(1)} r="3.4" fill="var(--accent)" stroke="var(--cell-bg)" strokeWidth="1" />
        </svg>
        <div className="spec-meter-wrap" aria-hidden="true">
          <div className="spec-meter-track">
            <div className="spec-meter-fill" style={{ width: `${ratioPct}%`, backgroundColor: 'var(--green)' }} />
            <span className="spec-meter-target" style={{ left: '62%' }} />
          </div>
        </div>
        <span className="spec-readout is-md">{mins}:{rem} /km</span>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="4" y="4" width="34" height="34" rx="3" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.2" />
          {[11, 21, 31].map(x => <line key={`v-${x}`} x1={x} y1="7" x2={x} y2="35" stroke="var(--line)" strokeWidth="0.9" />)}
          {[11, 21, 31].map(y => <line key={`h-${y}`} x1="7" y1={y} x2="35" y2={y} stroke="var(--line)" strokeWidth="0.9" />)}
          {Array.from({ length: stones }, (_, i) => (
            <circle key={i} cx={11 + (i % 3) * 10} cy={11 + Math.floor(i / 3) * 10} r="3.5" fill={i % 2 === 0 ? 'var(--ink)' : 'var(--cell-bg)'} stroke="var(--ink)" strokeWidth="0.9" />
          ))}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{stones}/9</span>
          <span className="spec-sub">goban ply</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 88 34" width="84" height="32" className="spec-svg" aria-hidden="true">
          <line x1="6" y1="30" x2="82" y2="30" stroke="var(--line)" strokeWidth="1.2" />
          {Array.from({ length: 6 }, (_, i) => {
            const x = 14 + i * 11.5;
            const rot = i < fallen ? 54 : 0;
            return (
              <g key={i} style={{ transform: `rotate(${rot}deg)`, transformOrigin: `${x}px 30px`, transition: 'transform 0.25s ease' }}>
                <rect x={x - 2.4} y="8" width="4.8" height="22" rx="1.6" fill={i < fallen ? 'var(--accent)' : 'var(--ink)'} />
              </g>
            );
          })}
        </svg>
        <span className="spec-sub">{fallen}/6 toppled</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 80 38" width="76" height="34" aria-hidden="true">
          <line x1="8" y1="32" x2="74" y2="32" stroke="var(--line)" strokeWidth="1.2" />
          <path d="M 10 32 Q 36 4 68 32" fill="none" stroke="var(--ink)" strokeWidth="1.9" strokeDasharray="3 2" />
          <circle cx="68" cy="32" r="5.5" fill="var(--accent)" fillOpacity="0.22" />
          <circle cx="68" cy="32" r="3.4" fill="var(--accent)" />
        </svg>
        <span className="spec-readout">{m.toFixed(1)} m</span>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 88 20" width="84" height="18" className="spec-svg" aria-hidden="true">
          {[0, 1, 2].map(i => (
            <rect
              key={i}
              x={6 + i * 26.5}
              y="6"
              width="22.5"
              height="8"
              rx="4"
              fill={i < leg ? 'var(--green)' : i === leg ? 'var(--accent)' : 'var(--track)'}
              stroke="var(--line)"
              strokeWidth="0.8"
            />
          ))}
        </svg>
        <span className="spec-readout">{TRI_LEGS[leg]}</span>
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
      <div className="spec-stack">
        <div style={{ width: 66, border: '1.5px solid var(--ink)', borderRadius: 6, overflow: 'hidden', textAlign: 'center', fontFamily: 'var(--font-mono)', background: 'var(--btn-bg)', boxShadow: '0 2px 5px rgba(0,0,0,0.08)' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', borderBottom: '1px solid var(--line)', fontSize: '0.72rem', fontWeight: 700, background: 'var(--control-track)' }}>
            <span>{b1}</span>
            <span style={{ borderLeft: '1px solid var(--line)', background: b2 === '/' ? 'var(--accent-soft)' : 'transparent', color: b2 === '/' || b1 === 'X' ? 'var(--accent)' : 'var(--ink)' }}>{b2}</span>
          </div>
          <div style={{ padding: '4px 0', fontWeight: 800, fontSize: '1.05rem', color: 'var(--ink)' }}>{tot}</div>
        </div>
        <span className="spec-sub">{b1 === 'X' ? 'strike' : b2 === '/' ? 'spare' : 'open frame'}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 377. SNOOKER BREAK ==================== */
export const Cell377SnookerBreak: React.FC = () => {
  const [pts, setPts] = useState(74);
  const onStep = useCallback(() => setPts(p => (p >= 147 ? 8 : Math.min(147, p + randInt(5, 8)))), []);
  const loop = useAutonomousLoop({ id: 377, interval: [1450, 2350], onStep });
  const ratioPct = Math.max(6, Math.min(100, Math.round((pts / 147) * 100)));

  return (
    <SpecimenCell id={377} label="Snooker Break" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact" style={{ width: '88%' }}>
        <svg viewBox="0 0 88 22" width="84" height="20" className="spec-svg" aria-hidden="true">
          <rect x="6" y="3" width="76" height="16" rx="4" fill="var(--green)" fillOpacity="0.22" stroke="var(--line)" strokeWidth="1" />
          {[
            { cx: 20, fill: 'var(--accent)', thr: 1 },
            { cx: 31, fill: 'var(--accent-2)', thr: 25 },
            { cx: 42, fill: 'var(--green)', thr: 50 },
            { cx: 53, fill: '#8b5a2b', thr: 75 },
            { cx: 64, fill: '#3b82f6', thr: 100 },
            { cx: 74, fill: 'var(--ink)', thr: 125 }
          ].map((ball, i) => (
            <circle key={i} cx={ball.cx} cy="11" r="3.6" fill={ball.fill} opacity={pts >= ball.thr ? 1 : 0.25} />
          ))}
        </svg>
        <div className="spec-meter-wrap" aria-hidden="true">
          <div className="spec-meter-track">
            <div className="spec-meter-fill" style={{ width: `${ratioPct}%`, backgroundColor: pts >= 100 ? 'var(--accent-2)' : 'var(--accent)' }} />
            <span className="spec-meter-target" style={{ left: '68%' }} />
          </div>
        </div>
        <span className="spec-readout is-md">{pts} / 147</span>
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
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 56 42" width="52" height="38" aria-hidden="true">
          <line x1="28" y1="3" x2="28" y2="34" stroke="var(--line)" strokeWidth="1" strokeDasharray="2 2" />
          <path d="M 10 34 Q 28 38 46 34" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <g style={{ transform: `rotate(${ang}deg)`, transformOrigin: '28px 28px', transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)' }}>
            <polygon points="28,6 37,26 19,26" fill="var(--accent)" />
          </g>
        </svg>
        <span className="spec-readout">{kts.toFixed(1)} kt</span>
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
      <div className="spec-row" style={{ gap: 10 }}>
        <svg className="spec-svg" viewBox="0 0 28 48" width="24" height="44" aria-hidden="true">
          <line x1="14" y1="4" x2="14" y2="44" stroke="var(--line)" strokeWidth="2" />
          {[10, 20, 30, 40].map(y => (
            <line key={y} x1="8" y1={y} x2="14" y2={y} stroke="var(--muted)" strokeWidth="1" />
          ))}
          <circle cx="14" cy={Math.round(40 - (m / 45) * 32)} r="4.2" fill="var(--accent)" />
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
      <div className="spec-stack">
        <span
          className={`delta-pill${delta < 0 ? ' down' : ''}`}
          style={{ fontSize: '0.64rem', padding: '1.5px 6px' }}
        >
          {delta >= 0 ? `▲ +${delta}` : `▼ ${delta}`} ELO
        </span>
        <div className="num-main" style={{ fontSize: '1.35rem' }}>{elo}</div>
        <div style={{ width: 68, height: 3.5, borderRadius: 2, background: 'var(--track)', overflow: 'hidden' }} aria-hidden="true">
          <div
            style={{
              width: `${Math.max(15, Math.min(100, ((elo - 1900) / 500) * 100)).toFixed(0)}%`,
              height: '100%',
              background: delta >= 0 ? 'var(--green)' : 'var(--accent)',
              transition: 'width 0.35s ease'
            }}
          />
        </div>
      </div>
    </SpecimenCell>
  );
};
