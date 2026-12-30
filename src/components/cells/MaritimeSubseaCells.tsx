import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 891. Bathymetry m */
export const Cell891Bathymetry: React.FC = () => {
  const [depth, setDepth] = useState(2400);
  const onStep = useCallback(() => setDepth(prev => stepBoundedWalk(prev, 400, 6200)), []);
  const loop = useAutonomousLoop({ id: 891, interval: [1550, 2450], onStep });
  const yFloor = Math.round(12 + (depth / 6200) * 20);

  return (
    <SpecimenCell id={891} label="Bathymetry m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 36" width="88" height="32" aria-hidden="true">
          <line x1="4" y1="6" x2="88" y2="6" stroke="var(--accent-2)" strokeWidth="1.4" />
          <path d={`M4,34 L4,${yFloor} L28,${yFloor - 4} L52,${yFloor + 3} L74,${yFloor - 2} L88,${yFloor} L88,34 Z`} fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
        </svg>
        <span className="roman-sub">-{depth}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 892. Ballast Trim Tank */
export const Cell892BallastTrim: React.FC = () => {
  const [fwd, setFwd] = useState(45);
  const onStep = useCallback(() => setFwd(p => stepBoundedWalk(p, 15, 85)), []);
  const loop = useAutonomousLoop({ id: 892, interval: [1450, 2300], onStep });
  const aft = 100 - fwd;

  return (
    <SpecimenCell id={892} label="Ballast Trim Tank" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 14, alignItems: 'flex-end', height: 26 }}>
          <div style={{ width: 28, height: 24, border: '1px solid var(--ink)', display: 'flex', alignItems: 'flex-end' }}>
            <div style={{ width: '100%', height: `${fwd}%`, background: 'var(--accent-2)', transition: 'height 0.35s ease' }} />
          </div>
          <div style={{ width: 28, height: 24, border: '1px solid var(--ink)', display: 'flex', alignItems: 'flex-end' }}>
            <div style={{ width: '100%', height: `${aft}%`, background: 'var(--accent)', transition: 'height 0.35s ease' }} />
          </div>
        </div>
        <span className="gauge-val">{fwd}/{aft} Trim</span>
      </div>
    </SpecimenCell>
  );
};

/* 893. Sextant Horizon ° */
export const Cell893SextantHorizon: React.FC = () => {
  const [deg, setDeg] = useState(42);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, 12, 78)), []);
  const loop = useAutonomousLoop({ id: 893, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={893} label="Sextant Horizon °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <path d="M12,10 L12,34 A24,24 0 0,0 34,26 Z" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="12" y1="10" x2={12 + Math.sin((deg * Math.PI) / 180) * 24} y2={10 + Math.cos((deg * Math.PI) / 180) * 24} stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{deg}°Alt</span>
      </div>
    </SpecimenCell>
  );
};

/* 894. Hydrophone Ping */
export const Cell894HydrophonePing: React.FC = () => {
  const [rng, setRng] = useState(14);
  const onStep = useCallback(() => setRng(p => (p % 5) + 1), []);
  const loop = useAutonomousLoop({ id: 894, interval: [1150, 1850], onStep });

  return (
    <SpecimenCell id={894} label="Hydrophone Ping" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          {[1, 2, 3, 4, 5].slice(0, rng).map(r => (
            <circle key={r} cx="22" cy="22" r={r * 3.6} fill="none" stroke={r === rng ? 'var(--accent)' : 'var(--accent-2)'} strokeWidth="1.2" opacity="0.8" />
          ))}
          <circle cx="22" cy="22" r="2.2" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{rng * 240}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 895. Capstan Turns */
export const Cell895CapstanTurns: React.FC = () => {
  const [turns, setTurns] = useState(3);
  const onStep = useCallback(() => setTurns(p => stepBoundedWalk(p, 1, 6)), []);
  const loop = useAutonomousLoop({ id: 895, interval: [1400, 2250], onStep });

  return (
    <SpecimenCell id={895} label="Capstan Turns" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 42" width="34" height="38" aria-hidden="true">
          <rect x="11" y="6" width="16" height="30" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.2" />
          {Array.from({ length: turns }, (_, i) => (
            <line key={i} x1="10" y1={11 + i * 4.2} x2="28" y2={13 + i * 4.2} stroke="var(--accent)" strokeWidth="2.4" strokeLinecap="round" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>×{Math.pow(3, turns)}</span>
      </div>
    </SpecimenCell>
  );
};

/* 896. Rudder Helm ° */
export const Cell896RudderHelm: React.FC = () => {
  const [deg, setDeg] = useState(-15);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, -35, 35)), []);
  const loop = useAutonomousLoop({ id: 896, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={896} label="Rudder Helm °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <path d="M8,28 A15,15 0 0,1 34,28" fill="none" stroke="var(--track)" strokeWidth="3" />
          <line x1="21" y1="28" x2={21 + Math.sin((deg * Math.PI) / 180) * 16} y2={28 - Math.cos((deg * Math.PI) / 180) * 16} stroke={deg < 0 ? 'var(--accent)' : 'var(--green)'} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{deg > 0 ? `+${deg}` : deg}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 897. Bilge Float Pump */
export const Cell897BilgeFloat: React.FC = () => {
  const [cm, setCm] = useState(14);
  const onStep = useCallback(() => setCm(p => stepBoundedWalk(p, 4, 24)), []);
  const loop = useAutonomousLoop({ id: 897, interval: [1450, 2300], onStep });
  const pumpOn = cm >= 15;

  return (
    <SpecimenCell id={897} label="Bilge Float Pump" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 10, height: 10, borderRadius: '50%', background: pumpOn ? 'var(--accent)' : 'var(--green)' }} />
          <span className="num-main" style={{ fontSize: '1.2rem' }}>{cm}cm</span>
        </div>
        <span className="roman-sub">{pumpOn ? 'Pump ON' : 'Dry Watch'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 898. Periscope Azimuth */
export const Cell898PeriscopeAzimuth: React.FC = () => {
  const [az, setAz] = useState(215);
  const onStep = useCallback(() => setAz(p => (p + randInt(25, 95)) % 360), []);
  const loop = useAutonomousLoop({ id: 898, interval: [1400, 2250], onStep });

  return (
    <SpecimenCell id={898} label="Periscope Azimuth" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 28" width="84" height="26" aria-hidden="true">
          <rect x="4" y="4" width="80" height="20" rx="10" fill="var(--dark-card)" />
          <line x1="12" y1="14" x2="76" y2="14" stroke="#64748b" strokeWidth="1" />
          <line x1="44" y1="6" x2="44" y2="22" stroke="var(--accent)" strokeWidth="1.4" />
        </svg>
        <span className="gauge-val">{String(az).padStart(3, '0')}° BRG</span>
      </div>
    </SpecimenCell>
  );
};

/* 899. Halyard Load kN */
export const Cell899HalyardLoad: React.FC = () => {
  const [kn, setKn] = useState(14);
  const onStep = useCallback(() => setKn(p => stepBoundedWalk(p, 4, 28)), []);
  const loop = useAutonomousLoop({ id: 899, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={899} label="Halyard Load kN" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem' }}>{kn}.0 kN</div>
        <div style={{ width: 88, height: 6, borderRadius: 3, background: 'var(--track)', overflow: 'hidden' }}>
          <div style={{ width: `${(kn / 28) * 100}%`, height: '100%', background: kn > 22 ? 'var(--accent)' : 'var(--accent-2)', transition: 'width 0.35s ease' }} />
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 900. Horizon View nm */
export const Cell900HorizonView: React.FC = () => {
  const [eyeM, setEyeM] = useState(12);
  const onStep = useCallback(() => setEyeM(p => stepBoundedWalk(p, 2, 36)), []);
  const loop = useAutonomousLoop({ id: 900, interval: [1550, 2400], onStep });
  const nm = (2.07 * Math.sqrt(eyeM)).toFixed(1);

  return (
    <SpecimenCell id={900} label="Horizon View nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem' }}>{nm} nm</div>
        <span className="roman-sub">Eye {eyeM}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 901. Dead Reckon nm */
export const Cell901DeadReckon: React.FC = () => {
  const [leg, setLeg] = useState(1);
  const onStep = useCallback(() => setLeg(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 901, interval: [1300, 2100], onStep });
  const pts = ['12,30', '34,12', '62,24', '82,10'];

  return (
    <SpecimenCell id={901} label="Dead Reckon nm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 34" width="88" height="32" aria-hidden="true">
          <polyline points={pts.slice(0, leg).join(' ')} fill="none" stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
          {pts.slice(0, leg).map((pt, i) => {
            const [cx, cy] = pt.split(',');
            return <circle key={i} cx={cx} cy={cy} r="2.8" fill="var(--ink)" />;
          })}
        </svg>
        <span className="gauge-val">Leg {leg} · +{leg * 8}nm</span>
      </div>
    </SpecimenCell>
  );
};

/* 902. Hull Crush MPa */
export const Cell902HullCrush: React.FC = () => {
  const [mpa, setMpa] = useState(32);
  const onStep = useCallback(() => setMpa(p => stepBoundedWalk(p, 8, 65)), []);
  const loop = useAutonomousLoop({ id: 902, interval: [1550, 2400], onStep });
  const squeeze = (mpa / 65) * 4;

  return (
    <SpecimenCell id={902} label="Hull Crush MPa" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r={15 - squeeze} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{mpa}MPa</span>
      </div>
    </SpecimenCell>
  );
};

/* 903. Astrolabe Sight ° */
export const Cell903AstrolabeSight: React.FC = () => {
  const [deg, setDeg] = useState(54);
  const onStep = useCallback(() => setDeg(p => stepBoundedWalk(p, 18, 82)), []);
  const loop = useAutonomousLoop({ id: 903, interval: [1500, 2350], onStep });
  const rad = ((deg - 90) * Math.PI) / 180;

  return (
    <SpecimenCell id={903} label="Astrolabe Sight °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <circle cx="22" cy="22" r="16" fill="none" stroke="var(--ink)" strokeWidth="1.4" />
          <line x1={22 - Math.cos(rad) * 18} y1={22 - Math.sin(rad) * 18} x2={22 + Math.cos(rad) * 18} y2={22 + Math.sin(rad) * 18} stroke="var(--accent)" strokeWidth="2" />
          <circle cx="22" cy="22" r="2.5" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{deg}°N</span>
      </div>
    </SpecimenCell>
  );
};

/* 904. Cleat Figure-8 */
export const Cell904CleatFigure8: React.FC = () => {
  const [wraps, setWraps] = useState(2);
  const onStep = useCallback(() => setWraps(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 904, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={904} label="Cleat Figure-8" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <path d="M16,18 L76,18 M34,18 L34,26 M58,18 L58,26" stroke="var(--ink)" strokeWidth="3" strokeLinecap="round" />
          <path d="M26,18 C26,6 46,6 46,18 C46,28 66,28 66,18 C66,6 46,6 46,18" fill="none" stroke="var(--accent)" strokeWidth={1 + wraps * 0.6} />
        </svg>
        <span className="roman-sub">{wraps} Figure-8s</span>
      </div>
    </SpecimenCell>
  );
};

/* 905. Slack Tide Window */
export const Cell905SlackTide: React.FC = () => {
  const [min, setMin] = useState(18);
  const onStep = useCallback(() => setMin(p => stepBoundedWalk(p, 5, 45)), []);
  const loop = useAutonomousLoop({ id: 905, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={905} label="Slack Tide Window" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 28" width="88" height="26" aria-hidden="true">
          <path d="M4,24 Q24,4 46,14 T88,6" fill="none" stroke="var(--accent-2)" strokeWidth="1.6" />
          <rect x="36" y="6" width={Math.max(8, min * 0.6)} height="16" fill="var(--accent)" opacity="0.25" />
        </svg>
        <span className="gauge-val">{min}m Slack</span>
      </div>
    </SpecimenCell>
  );
};

/* 906. Keel GM Heel ° */
export const Cell906KeelGMHeel: React.FC = () => {
  const [heel, setHeel] = useState(14);
  const onStep = useCallback(() => setHeel(p => stepBoundedWalk(p, -24, 24)), []);
  const loop = useAutonomousLoop({ id: 906, interval: [1400, 2250], onStep });

  return (
    <SpecimenCell id={906} label="Keel GM Heel °" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <line x1="4" y1="26" x2="38" y2="26" stroke="var(--accent-2)" strokeWidth="1.2" />
          <g transform={`rotate(${heel} 21 26)`}>
            <polygon points="11,22 31,22 25,30 17,30" fill="var(--ink)" />
            <line x1="21" y1="6" x2="21" y2="38" stroke="var(--accent)" strokeWidth="2" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{Math.abs(heel)}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 907. Diaphone Blast */
export const Cell907DiaphoneBlast: React.FC = () => {
  const [sec, setSec] = useState(4);
  const onStep = useCallback(() => setSec(p => stepBoundedWalk(p, 2, 8)), []);
  const loop = useAutonomousLoop({ id: 907, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={907} label="Diaphone Blast" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3, alignItems: 'center' }}>
          <span style={{ width: sec * 7, height: 10, borderRadius: 2, background: 'var(--accent)', transition: 'width 0.3s ease' }} />
          <span style={{ width: 12, height: 10, borderRadius: 2, background: 'var(--track)' }} />
          <span style={{ width: 12, height: 10, borderRadius: 2, background: 'var(--accent)' }} />
        </div>
        <span className="roman-sub">{sec}s Blast / 30s</span>
      </div>
    </SpecimenCell>
  );
};

/* 908. Prop Pitch Blade */
export const Cell908PropPitch: React.FC = () => {
  const [inPitch, setInPitch] = useState(19);
  const onStep = useCallback(() => setInPitch(p => stepBoundedWalk(p, 11, 27)), []);
  const loop = useAutonomousLoop({ id: 908, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={908} label="Prop Pitch Blade" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <circle cx="21" cy="21" r="4" fill="var(--ink)" />
          <ellipse cx="21" cy="11" rx="4" ry="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" transform={`rotate(${inPitch} 21 11)`} />
          <ellipse cx="21" cy="31" rx="4" ry="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" transform={`rotate(${inPitch} 21 31)`} />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{inPitch}″</span>
      </div>
    </SpecimenCell>
  );
};

/* 909. Lead Line Fathom */
export const Cell909LeadLineFathom: React.FC = () => {
  const [fath, setFath] = useState(7);
  const onStep = useCallback(() => setFath(p => stepBoundedWalk(p, 2, 12)), []);
  const loop = useAutonomousLoop({ id: 909, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={909} label="Lead Line Fathom" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 24 44" width="22" height="40" aria-hidden="true">
          <line x1="12" y1="4" x2="12" y2={10 + fath * 2.4} stroke="var(--ink)" strokeWidth="1.5" />
          <polygon points={`8,${10 + fath * 2.4} 16,${10 + fath * 2.4} 12,${16 + fath * 2.4}`} fill="var(--accent)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{fath} fth</span>
      </div>
    </SpecimenCell>
  );
};

/* 910. Gyro Rudder Trim */
export const Cell910GyroRudder: React.FC = () => {
  const [hdg, setHdg] = useState(275);
  const onStep = useCallback(() => setHdg(p => (p + randInt(-12, 12) + 360) % 360), []);
  const loop = useAutonomousLoop({ id: 910, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={910} label="Gyro Rudder Trim" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem' }}>{String(hdg).padStart(3, '0')}°</div>
        <span className="roman-sub">Auto Pilot PID</span>
      </div>
    </SpecimenCell>
  );
};

/* 911. Diving Bell Air */
export const Cell911DivingBellAir: React.FC = () => {
  const [ata, setAta] = useState(4);
  const onStep = useCallback(() => setAta(p => stepBoundedWalk(p, 1, 9)), []);
  const loop = useAutonomousLoop({ id: 911, interval: [1500, 2350], onStep });
  const airH = Math.max(5, Math.round(22 / ata));

  return (
    <SpecimenCell id={911} label="Diving Bell Air" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 42" width="34" height="38" aria-hidden="true">
          <path d="M8,36 L8,18 A11,11 0 0,1 30,18 L30,36 Z" fill="var(--accent-2)" opacity="0.35" stroke="var(--ink)" strokeWidth="1.3" />
          <path d={`M9,${8 + airH} L9,18 A10,10 0 0,1 29,18 L29,${8 + airH} Z`} fill="var(--cell-bg)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{ata} ATA</span>
      </div>
    </SpecimenCell>
  );
};

/* 912. Chip Log Knots */
export const Cell912ChipLogKnots: React.FC = () => {
  const [kt, setKt] = useState(9);
  const onStep = useCallback(() => setKt(p => stepBoundedWalk(p, 3, 16)), []);
  const loop = useAutonomousLoop({ id: 912, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={912} label="Chip Log Knots" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 22" width="88" height="20" aria-hidden="true">
          <line x1="6" y1="11" x2="86" y2="11" stroke="var(--ink)" strokeWidth="1.4" />
          {Array.from({ length: Math.min(8, Math.ceil(kt / 2)) }, (_, i) => (
            <circle key={i} cx={12 + i * 10} cy="11" r="2.6" fill="var(--accent)" />
          ))}
        </svg>
        <span className="gauge-val">{kt} Knots</span>
      </div>
    </SpecimenCell>
  );
};

/* 913. Bow Thruster kW */
export const Cell913BowThruster: React.FC = () => {
  const [kw, setKw] = useState(180);
  const onStep = useCallback(() => setKw(p => stepBoundedWalk(p, -250, 250)), []);
  const loop = useAutonomousLoop({ id: 913, interval: [1450, 2300], onStep });
  const w = Math.round((Math.abs(kw) / 250) * 38);

  return (
    <SpecimenCell id={913} label="Bow Thruster kW" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: 88, height: 10, borderRadius: 4, background: 'var(--track)', position: 'relative' }}>
          <div style={{ position: 'absolute', left: kw >= 0 ? '50%' : `${50 - (w / 88) * 100}%`, width: `${(w / 88) * 100}%`, height: '100%', background: kw >= 0 ? 'var(--green)' : 'var(--accent)', borderRadius: 3 }} />
        </div>
        <span className="roman-sub">{kw >= 0 ? `STBD +${kw}` : `PORT ${kw}`} kW</span>
      </div>
    </SpecimenCell>
  );
};

/* 914. Azimuth Pod 360° */
export const Cell914AzimuthPod: React.FC = () => {
  const [deg, setDeg] = useState(30);
  const onStep = useCallback(() => setDeg(p => (p + 45) % 360), []);
  const loop = useAutonomousLoop({ id: 914, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={914} label="Azimuth Pod 360°" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 44 44" width="40" height="40" aria-hidden="true">
          <circle cx="22" cy="22" r="16" fill="none" stroke="var(--track)" strokeWidth="2.5" />
          <g transform={`rotate(${deg} 22 22)`} style={{ transition: 'transform 0.35s ease' }}>
            <rect x="19" y="10" width="6" height="20" rx="3" fill="var(--ink)" />
            <polygon points="22,4 26,10 18,10" fill="var(--accent)" />
          </g>
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{deg}°</span>
      </div>
    </SpecimenCell>
  );
};

/* 915. Thermocline m */
export const Cell915Thermocline: React.FC = () => {
  const [m, setM] = useState(45);
  const onStep = useCallback(() => setM(p => stepBoundedWalk(p, 18, 85)), []);
  const loop = useAutonomousLoop({ id: 915, interval: [1550, 2400], onStep });
  const yLayer = Math.round(6 + (m / 85) * 20);

  return (
    <SpecimenCell id={915} label="Thermocline m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 38 40" width="34" height="36" aria-hidden="true">
          <rect x="4" y="4" width="30" height={yLayer} fill="var(--accent-soft)" />
          <rect x="4" y={4 + yLayer} width="30" height={32 - yLayer} fill="var(--accent-2)" opacity="0.45" />
          <line x1="4" y1={4 + yLayer} x2="34" y2={4 + yLayer} stroke="var(--accent)" strokeWidth="1.8" strokeDasharray="3 2" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>-{m}m</span>
      </div>
    </SpecimenCell>
  );
};

/* 916. Drogue Anchor */
export const Cell916DrogueAnchor: React.FC = () => {
  const [drag, setDrag] = useState(42);
  const onStep = useCallback(() => setDrag(p => stepBoundedWalk(p, 18, 88)), []);
  const loop = useAutonomousLoop({ id: 916, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={916} label="Drogue Anchor" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 88 30" width="84" height="28" aria-hidden="true">
          <line x1="6" y1="15" x2="48" y2="15" stroke="var(--ink)" strokeWidth="1.4" />
          <path d="M68,5 A12,12 0 0,0 68,25 L76,20 L76,10 Z" fill="var(--accent)" opacity="0.85" />
        </svg>
        <span className="gauge-val">{drag}% Drag Hold</span>
      </div>
    </SpecimenCell>
  );
};

/* 917. Celestial 3-Fix */
export const Cell917CelestialFix: React.FC = () => {
  const [err, setErr] = useState(4);
  const onStep = useCallback(() => setErr(p => stepBoundedWalk(p, 1, 9)), []);
  const loop = useAutonomousLoop({ id: 917, interval: [1450, 2300], onStep });
  const gap = err * 0.7;

  return (
    <SpecimenCell id={917} label="Celestial 3-Fix" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 42" width="38" height="38" aria-hidden="true">
          <line x1="6" y1={21 - gap} x2="36" y2={21 - gap} stroke="var(--accent)" strokeWidth="1.3" />
          <line x1={12 - gap} y1="6" x2="30" y2="36" stroke="var(--accent-2)" strokeWidth="1.3" />
          <line x1="30" y1="6" x2={12 + gap} y2="36" stroke="var(--green)" strokeWidth="1.3" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>±{err}nm</span>
      </div>
    </SpecimenCell>
  );
};

/* 918. Deco Stop Hold */
export const Cell918DecoStopHold: React.FC = () => {
  const [min, setMin] = useState(9);
  const onStep = useCallback(() => setMin(p => (p <= 1 ? 12 : p - 1)), []);
  const loop = useAutonomousLoop({ id: 918, interval: [1000, 1450], onStep });

  return (
    <SpecimenCell id={918} label="Deco Stop Hold" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.3rem', color: 'var(--accent)' }}>-6m · {min}m</div>
        <span className="roman-sub">Safety Stop</span>
      </div>
    </SpecimenCell>
  );
};

/* 919. Icebreaker Ram */
export const Cell919IcebreakerRam: React.FC = () => {
  const [mn, setMn] = useState(28);
  const onStep = useCallback(() => setMn(p => stepBoundedWalk(p, 12, 54)), []);
  const loop = useAutonomousLoop({ id: 919, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={919} label="Icebreaker Ram" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <rect x="48" y="18" width="38" height="8" fill="var(--accent-soft)" stroke="var(--accent-2)" strokeWidth="1.2" />
          <polygon points="8,14 54,14 42,26 12,26" fill="var(--ink)" />
        </svg>
        <span className="gauge-val">{mn} MN Thrust</span>
      </div>
    </SpecimenCell>
  );
};

/* 920. Caisson Sill m */
export const Cell920CaissonSill: React.FC = () => {
  const [sill, setSill] = useState(14);
  const onStep = useCallback(() => setSill(p => stepBoundedWalk(p, 6, 22)), []);
  const loop = useAutonomousLoop({ id: 920, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={920} label="Caisson Sill m" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 32" width="88" height="30" aria-hidden="true">
          <rect x="6" y="6" width="80" height="22" fill="var(--accent-2)" opacity="0.25" />
          <rect x="34" y={30 - sill} width="24" height={sill} fill="var(--ink)" />
        </svg>
        <span className="roman-sub">{sill}m Sill Clear</span>
      </div>
    </SpecimenCell>
  );
};
