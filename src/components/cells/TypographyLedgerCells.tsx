import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { pickOther,
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* 921. Baseline Grid pt */
export const Cell921BaselineGrid: React.FC = () => {
  const [pt, setPt] = useState(12);
  const onStep = useCallback(() => setPt(p => stepBoundedWalk(p, 8, 18)), []);
  const loop = useAutonomousLoop({ id: 921, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={921} label="Baseline Grid pt" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 46 38" width="42" height="34" aria-hidden="true">
          {[8, 16, 24, 32].map(y => (
            <line key={y} x1="4" y1={y} x2="42" y2={y} stroke="var(--accent-2)" strokeWidth="0.9" strokeDasharray="2 2" />
          ))}
          <text x="12" y="24" fontSize={pt + 4} fontWeight="700" fill="var(--ink)">Aa</text>
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{pt}pt</span>
      </div>
    </SpecimenCell>
  );
};

/* 922. Van de Graaf 9th */
export const Cell922VanDeGraaf: React.FC = () => {
  const [div, setDiv] = useState(9);
  const onStep = useCallback(() => setDiv(p => stepBoundedWalk(p, 6, 12)), []);
  const loop = useAutonomousLoop({ id: 922, interval: [1600, 2500], onStep });

  return (
    <SpecimenCell id={922} label="Van de Graaf 9th" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 54 38" width="50" height="34" aria-hidden="true">
          <rect x="4" y="4" width="46" height="30" fill="none" stroke="var(--ink)" strokeWidth="1.1" />
          <line x1="27" y1="4" x2="27" y2="34" stroke="var(--muted)" strokeWidth="0.8" />
          <line x1="4" y1="34" x2="50" y2="4" stroke="var(--accent)" strokeWidth="1" />
          <rect x="10" y="9" width="14" height="17" fill="var(--accent-soft)" />
          <rect x="30" y="9" width="14" height="17" fill="var(--accent-soft)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>1/{div}</span>
      </div>
    </SpecimenCell>
  );
};

/* 923. X-Height Ratio */
export const Cell923XHeightRatio: React.FC = () => {
  const [xh, setXh] = useState(52);
  const onStep = useCallback(() => setXh(p => stepBoundedWalk(p, 42, 64)), []);
  const loop = useAutonomousLoop({ id: 923, interval: [1500, 2350], onStep });
  const xScale = Number((0.68 + ((xh - 42) / 22) * 0.42).toFixed(3));

  return (
    <SpecimenCell id={923} label="X-Height Ratio" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 3, fontWeight: 700, fontFamily: 'var(--font-serif)' }}>
          <span style={{ fontSize: '1.5rem' }}>H</span>
          <span
            style={{
              display: 'inline-block',
              fontSize: '1.42rem',
              color: 'var(--accent)',
              transformOrigin: 'bottom center',
              transform: `scale(${xScale})`,
              transition: `transform ${0.32 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
            }}
          >
            x
          </span>
        </div>
        <span className="roman-sub">0.{xh} Ratio</span>
      </div>
    </SpecimenCell>
  );
};

/* 924. Leading Line Gap */
export const Cell924LeadingGap: React.FC = () => {
  const [lead, setLead] = useState(14);
  const onStep = useCallback(() => setLead(p => stepBoundedWalk(p, 11, 20)), []);
  const loop = useAutonomousLoop({ id: 924, interval: [1450, 2300], onStep });
  const gap = Math.round(((lead - 10) / 10) * 6 + 2);

  return (
    <SpecimenCell id={924} label="Leading Line Gap" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
          {[0, 1, 2].map(i => (
            <span
              key={i}
              style={{
                width: 40,
                height: 3,
                borderRadius: 1,
                background: i === 1 ? 'var(--accent)' : 'var(--ink)',
                transform: `translateY(${(i - 1) * gap}px)`,
                transition: `transform ${0.32 * loop.speedMul}s cubic-bezier(0.22, 1, 0.36, 1)`
              }}
            />
          ))}
        </div>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>10/{lead}</span>
      </div>
    </SpecimenCell>
  );
};

/* 925. Optical Margin */
export const Cell925OpticalMargin: React.FC = () => {
  const [hang, setHang] = useState(6);
  const onStep = useCallback(() => setHang(p => stepBoundedWalk(p, 2, 10)), []);
  const loop = useAutonomousLoop({ id: 925, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={925} label="Optical Margin" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ borderLeft: '1.5px dashed var(--accent)', paddingLeft: 6, position: 'relative', fontSize: '0.9rem', fontWeight: 700 }}>
          <span style={{ position: 'absolute', left: -hang, color: 'var(--accent)' }}>“</span>
          Type
        </div>
        <span className="roman-sub">-{hang}px Hang</span>
      </div>
    </SpecimenCell>
  );
};

/* 926. Measure Width ch */
export const Cell926MeasureWidth: React.FC = () => {
  const [ch, setCh] = useState(66);
  const onStep = useCallback(() => setCh(p => stepBoundedWalk(p, 42, 82)), []);
  const loop = useAutonomousLoop({ id: 926, interval: [1500, 2350], onStep });
  const ideal = ch >= 55 && ch <= 72;

  return (
    <SpecimenCell id={926} label="Measure Width ch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ width: Math.round((ch / 82) * 86), height: 8, borderRadius: 2, background: ideal ? 'var(--green)' : 'var(--accent)', transition: 'width 0.35s ease' }} />
        <span className="gauge-val">{ch} ch {ideal ? 'Ideal' : ''}</span>
      </div>
    </SpecimenCell>
  );
};

/* 927. Folio Gathering */
export const Cell927FolioGathering: React.FC = () => {
  const [sig, setSig] = useState(16);
  const onStep = useCallback(() => setSig(p => (p === 8 ? 16 : p === 16 ? 32 : 8)), []);
  const loop = useAutonomousLoop({ id: 927, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={927} label="Folio Gathering" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <svg viewBox="0 0 42 40" width="38" height="36" aria-hidden="true">
          {[0, 1, 2].map(i => (
            <path key={i} d={`M${8 + i * 3},32 L${18 + i * 2},10 L${32 + i * 2},10`} fill="none" stroke={i === 0 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.4" />
          ))}
        </svg>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>{sig}pp</span>
      </div>
    </SpecimenCell>
  );
};

/* 928. Ink Area Limit % */
export const Cell928InkAreaLimit: React.FC = () => {
  const [tic, setTic] = useState(280);
  const onStep = useCallback(() => setTic(p => stepBoundedWalk(p, 190, 340)), []);
  const loop = useAutonomousLoop({ id: 928, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={928} label="Ink Area Limit %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.25rem', color: tic > 300 ? 'var(--accent)' : 'var(--ink)' }}>
          {tic}%
        </div>
        <span className="roman-sub">TAC Limit 300%</span>
      </div>
    </SpecimenCell>
  );
};

/* 929. Drop Cap Span */
export const Cell929DropCapSpan: React.FC = () => {
  const [lines, setLines] = useState(3);
  const onStep = useCallback(() => setLines(p => (p % 4) + 1), []);
  const loop = useAutonomousLoop({ id: 929, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={929} label="Drop Cap Span" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 6 }}>
        <span style={{ fontSize: `${0.95 + lines * 0.25}rem`, fontFamily: 'var(--font-serif)', fontWeight: 700, color: 'var(--accent)', lineHeight: 0.9 }}>N</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          {Array.from({ length: lines }, (_, i) => (
            <span key={i} style={{ width: 26, height: 2.5, background: 'var(--ink)', borderRadius: 1 }} />
          ))}
        </div>
        <span className="roman-sub" style={{ marginLeft: 4 }}>{lines}L</span>
      </div>
    </SpecimenCell>
  );
};

/* 930. Ligature Merge */
export const Cell930LigatureMerge: React.FC = () => {
  const [merged, setMerged] = useState(true);
  const onStep = useCallback(() => setMerged(p => !p), []);
  const loop = useAutonomousLoop({ id: 930, interval: [1350, 2100], onStep });

  return (
    <SpecimenCell id={930} label="Ligature Merge" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-serif)', fontWeight: 700, letterSpacing: merged ? '-0.09em' : '0.12em', color: merged ? 'var(--accent)' : 'var(--ink)', transition: 'all 0.35s ease' }}>
          fi · fl
        </div>
        <span className="roman-sub">{merged ? 'Ligature ON' : 'Split'}</span>
      </div>
    </SpecimenCell>
  );
};

/* 931. Ledger DR / CR */
export const Cell931LedgerDRCR: React.FC = () => {
  const [dr, setDr] = useState(420);
  const onStep = useCallback(() => setDr(prev => stepBoundedWalk(prev, 180, 960)), []);
  const loop = useAutonomousLoop({ id: 931, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={931} label="Ledger DR / CR" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 12, fontSize: '0.88rem', fontWeight: 700 }}>
          <span style={{ color: 'var(--green)' }}>DR {dr}</span>
          <span style={{ color: 'var(--accent)' }}>CR {dr}</span>
        </div>
        <span className="roman-sub">Δ 0.00 Balanced</span>
      </div>
    </SpecimenCell>
  );
};

/* 932. Split Tally Wood */
export const Cell932SplitTallyWood: React.FC = () => {
  const [notches, setNotches] = useState(6);
  const onStep = useCallback(() => setNotches(p => stepBoundedWalk(p, 2, 10)), []);
  const loop = useAutonomousLoop({ id: 932, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={932} label="Split Tally Wood" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 28" width="88" height="26" aria-hidden="true">
          <rect x="6" y="6" width="80" height="7" rx="1" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <rect x="6" y="15" width="80" height="7" rx="1" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1" />
          {Array.from({ length: notches }, (_, i) => (
            <line key={i} x1={12 + i * 7} y1="6" x2={12 + i * 7} y2="22" stroke="var(--accent)" strokeWidth="1.6" />
          ))}
        </svg>
        <span className="gauge-val">{notches} Notches</span>
      </div>
    </SpecimenCell>
  );
};

/* 933. Signet Wax Stamp */
export const Cell933SignetWaxStamp: React.FC = () => {
  const [seal, setSeal] = useState(7);
  const onStep = useCallback(() => setSeal(p => stepBoundedWalk(p, 1, 9)), []);
  const loop = useAutonomousLoop({ id: 933, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={933} label="Signet Wax Stamp" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--accent)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontFamily: 'var(--font-serif)', boxShadow: '0 2px 6px var(--accent-soft)' }}>
          {seal}
        </div>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>Seal #{seal}</span>
      </div>
    </SpecimenCell>
  );
};

/* 934. Serial Guilloche */
export const Cell934SerialGuilloche: React.FC = () => {
  const [ser, setSer] = useState(409);
  const onStep = useCallback(() => setSer(p => p + randInt(7, 43)), []);
  const loop = useAutonomousLoop({ id: 934, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={934} label="Serial Guilloche" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ border: '1px solid var(--accent)', borderRadius: 4, padding: '2px 8px', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.95rem', letterSpacing: '0.08em' }}>
          No.{String(ser).padStart(5, '0')}
        </div>
        <span className="roman-sub">Treasury Plate</span>
      </div>
    </SpecimenCell>
  );
};

/* 935. Coupon Stub Tear */
export const Cell935CouponStubTear: React.FC = () => {
  const [rem, setRem] = useState(5);
  const onStep = useCallback(() => setRem(p => (p <= 1 ? 6 : p - 1)), []);
  const loop = useAutonomousLoop({ id: 935, interval: [1300, 2100], onStep });

  return (
    <SpecimenCell id={935} label="Coupon Stub Tear" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 3 }}>
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} style={{ width: 11, height: 18, borderRadius: 2, border: '1px dashed var(--ink)', background: i < rem ? 'var(--accent)' : 'transparent', opacity: i < rem ? 0.85 : 0.3 }} />
          ))}
        </div>
        <span className="roman-sub">{rem} / 6 Stubs</span>
      </div>
    </SpecimenCell>
  );
};

/* 936. Quire 24 Sheets */
export const Cell936Quire24Sheets: React.FC = () => {
  const [sheets, setSheets] = useState(12);
  const onStep = useCallback(() => setSheets(p => (p >= 24 ? 4 : p + 4)), []);
  const loop = useAutonomousLoop({ id: 936, interval: [1350, 2150], onStep });

  return (
    <SpecimenCell id={936} label="Quire 24 Sheets" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: 26, height: 30, display: 'flex', flexDirection: 'column-reverse', gap: 1.5 }}>
          {Array.from({ length: Math.round(sheets / 4) }, (_, i) => (
            <span key={i} style={{ width: '100%', height: 3, background: i === Math.round(sheets / 4) - 1 ? 'var(--accent)' : 'var(--ink)' }} />
          ))}
        </div>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{sheets}/24</span>
      </div>
    </SpecimenCell>
  );
};

/* 937. Decimal Dot Lock */
export const Cell937DecimalDotLock: React.FC = () => {
  const [val, setVal] = useState(12.45);
  const onStep = useCallback(() => setVal(prev => Number((stepBoundedWalk(Math.round(prev * 100), 100, 9999) / 100).toFixed(2))), []);
  const loop = useAutonomousLoop({ id: 937, interval: [1450, 2300], onStep });
  const [whole, frac] = val.toFixed(2).split('.');

  return (
    <SpecimenCell id={937} label="Decimal Dot Lock" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', fontFamily: 'var(--font-mono)', fontSize: '1.35rem', fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>
          <span style={{ width: 32, textAlign: 'right' }}>{whole}</span>
          <span style={{ color: 'var(--accent)' }}>.</span>
          <span style={{ width: 26, textAlign: 'left' }}>{frac}</span>
        </div>
        <span className="roman-sub">Aligned Radix</span>
      </div>
    </SpecimenCell>
  );
};

/* 938. Colophon #/1000 */
export const Cell938ColophonEdition: React.FC = () => {
  const [ed, setEd] = useState(144);
  const onStep = useCallback(() => setEd(p => (p >= 999 ? 1 : p + 17)), []);
  const loop = useAutonomousLoop({ id: 938, interval: [1400, 2200], onStep });

  return (
    <SpecimenCell id={938} label="Colophon #/1000" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.15rem', fontFamily: 'var(--font-serif)' }}>
          № {ed} / 1000
        </div>
        <span className="roman-sub">Signed Press</span>
      </div>
    </SpecimenCell>
  );
};

/* 939. Rubric Initial */
export const Cell939RubricInitial: React.FC = () => {
  const [ch, setCh] = useState(1);
  const onStep = useCallback(() => setCh(p => (p % 9) + 1), []);
  const loop = useAutonomousLoop({ id: 939, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={939} label="Rubric Initial" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <span style={{ width: 28, height: 28, borderRadius: 4, border: '1.5px solid var(--accent)', color: 'var(--accent)', fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          ¶
        </span>
        <span className="num-main" style={{ fontSize: '1.1rem' }}>Cap.{ch}</span>
      </div>
    </SpecimenCell>
  );
};

/* 940. Boustrophedon */
export const Cell940Boustrophedon: React.FC = () => {
  const [row, setRow] = useState(0);
  const onStep = useCallback(() => setRow(p => (p + 1) % 2), []);
  const loop = useAutonomousLoop({ id: 940, interval: [1200, 1950], onStep });

  return (
    <SpecimenCell id={940} label="Boustrophedon" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 700, color: row === 0 ? 'var(--accent)' : 'var(--ink)' }}>
          1 → 2 → 3 → 4
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.88rem', fontWeight: 700, color: row === 1 ? 'var(--accent)' : 'var(--ink)' }}>
          8 ← 7 ← 6 ← 5
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 941. Small Caps % */
export const Cell941SmallCapsPct: React.FC = () => {
  const [pct, setPct] = useState(75);
  const onStep = useCallback(() => setPct(p => stepBoundedWalk(p, 58, 86)), []);
  const loop = useAutonomousLoop({ id: 941, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={941} label="Small Caps %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ fontFamily: 'var(--font-serif)', fontWeight: 700, fontSize: '1.15rem' }}>
          M<span style={{ fontSize: `${pct}%`, color: 'var(--accent)' }}>ARK</span>
        </div>
        <span className="roman-sub">{pct}% Cap Height</span>
      </div>
    </SpecimenCell>
  );
};

/* 942. Spot Ink Parts */
export const Cell942SpotInkParts: React.FC = () => {
  const [parts, setParts] = useState(6);
  const onStep = useCallback(() => setParts(p => stepBoundedWalk(p, 2, 12)), []);
  const loop = useAutonomousLoop({ id: 942, interval: [1500, 2350], onStep });
  const base = 16 - parts;

  return (
    <SpecimenCell id={942} label="Spot Ink Parts" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', width: 88, height: 12, borderRadius: 4, overflow: 'hidden' }}>
          <div style={{ width: `${(parts / 16) * 100}%`, background: 'var(--accent)' }} />
          <div style={{ width: `${(base / 16) * 100}%`, background: 'var(--accent-2)' }} />
        </div>
        <span className="gauge-val">{parts}pt A · {base}pt B</span>
      </div>
    </SpecimenCell>
  );
};

/* 943. Spine Caliper mm */
export const Cell943SpineCaliper: React.FC = () => {
  const [mm, setMm] = useState(18);
  const onStep = useCallback(() => setMm(p => stepBoundedWalk(p, 8, 34)), []);
  const loop = useAutonomousLoop({ id: 943, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={943} label="Spine Caliper mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ width: Math.max(8, mm * 0.75), height: 32, borderRadius: 2, border: '1.5px solid var(--ink)', background: 'var(--accent-soft)', transition: 'width 0.3s ease' }} />
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{mm}mm</span>
      </div>
    </SpecimenCell>
  );
};

/* 944. Ex Libris Call # */
export const Cell944ExLibrisCall: React.FC = () => {
  const [cls, setCls] = useState(512);
  const onStep = useCallback(() => setCls(prev => stepBoundedWalk(prev, 100, 999)), []);
  const loop = useAutonomousLoop({ id: 944, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={944} label="Ex Libris Call #" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ border: '1px solid var(--ink)', borderRadius: 3, padding: '2px 8px', fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: '0.95rem' }}>
          QA {cls}.9
        </div>
        <span className="roman-sub">Dewey / LC Shelf</span>
      </div>
    </SpecimenCell>
  );
};

/* 945. Dandy Watermark */
export const Cell945DandyWatermark: React.FC = () => {
  const [op, setOp] = useState(35);
  const onStep = useCallback(() => setOp(p => stepBoundedWalk(p, 15, 80)), []);
  const loop = useAutonomousLoop({ id: 945, interval: [1500, 2350], onStep });

  return (
    <SpecimenCell id={945} label="Dandy Watermark" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.45rem', opacity: op / 100, fontFamily: 'var(--font-serif)', transition: 'opacity 0.35s ease' }}>
          § {op}
        </div>
        <span className="roman-sub">{op}% Laid Wire</span>
      </div>
    </SpecimenCell>
  );
};

/* 946. Perf Gauge TPI */
export const Cell946PerfGaugeTPI: React.FC = () => {
  const [tpi, setTpi] = useState(11);
  const onStep = useCallback(() => setTpi(p => stepBoundedWalk(p, 7, 15)), []);
  const loop = useAutonomousLoop({ id: 946, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={946} label="Perf Gauge TPI" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <svg viewBox="0 0 92 24" width="88" height="22" aria-hidden="true">
          <rect x="6" y="4" width="80" height="16" rx="2" fill="var(--track)" />
          {Array.from({ length: tpi }, (_, i) => (
            <circle key={i} cx={10 + (i * 72) / Math.max(1, tpi - 1)} cy="12" r="2" fill="var(--accent)" />
          ))}
        </svg>
        <span className="gauge-val">{tpi} Teeth/2cm</span>
      </div>
    </SpecimenCell>
  );
};

/* 947. Footnote Jump */
export const Cell947FootnoteJump: React.FC = () => {
  const [note, setNote] = useState(1);
  const onStep = useCallback(() => setNote(p => (p % 8) + 1), []);
  const loop = useAutonomousLoop({ id: 947, interval: [1250, 2000], onStep });

  return (
    <SpecimenCell id={947} label="Footnote Jump" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.15rem', fontFamily: 'var(--font-serif)' }}>
          Text<sup style={{ color: 'var(--accent)', fontSize: '0.85rem' }}>[{note}]</sup>
        </div>
        <span className="roman-sub">↳ Gloss {note}</span>
      </div>
    </SpecimenCell>
  );
};

/* 948. Thumb Index Tab */
export const Cell948ThumbIndexTab: React.FC = () => {
  const [tab, setTab] = useState(2);
  const onStep = useCallback(() => setTab(p => (p + 1) % 6), []);
  const loop = useAutonomousLoop({ id: 948, interval: [1200, 1950], onStep });
  const tabs = ['A–D', 'E–H', 'I–L', 'M–P', 'Q–T', 'U–Z'];

  return (
    <SpecimenCell id={948} label="Thumb Index Tab" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          {tabs.map((t, i) => (
            <span key={t} style={{ width: i === tab ? 26 : 16, height: 4.5, borderRadius: 1.5, background: i === tab ? 'var(--accent)' : 'var(--track)', transition: 'all 0.25s ease' }} />
          ))}
        </div>
        <span className="num-main" style={{ fontSize: '1.05rem' }}>{tabs[tab]}</span>
      </div>
    </SpecimenCell>
  );
};

/* 949. Notary Digest */
export const Cell949NotaryDigest: React.FC = () => {
  const [code, setCode] = useState(0x4a7f);
  const onStep = useCallback(() => setCode(randInt(0x1000, 0xffff)), []);
  const loop = useAutonomousLoop({ id: 949, interval: [1450, 2300], onStep });

  return (
    <SpecimenCell id={949} label="Notary Digest" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div className="num-main" style={{ fontSize: '1.15rem', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
          {code.toString(16).toUpperCase()}-OK
        </div>
        <span className="roman-sub">Folio Seal</span>
      </div>
    </SpecimenCell>
  );
};

/* 950. CMYK Proof Target */
export const Cell950CMYKTarget: React.FC = () => {
  const [ink, setInk] = useState(0);
  const onStep = useCallback(() => setInk(p => (p + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 950, interval: [1200, 1950], onStep });
  const swatches = ['#06b6d4', '#ec4899', '#eab308', '#1e293b'];
  const labels = ['C 100%', 'M 100%', 'Y 100%', 'K 100%'];

  return (
    <SpecimenCell id={950} label="CMYK Proof Target" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="fib-wrap">
        <div style={{ display: 'flex', gap: 5 }}>
          {swatches.map((bg, i) => (
            <span key={bg} style={{ width: 16, height: 16, borderRadius: 3, background: bg, transform: i === ink ? 'scale(1.18)' : 'scale(0.92)', outline: i === ink ? '2px solid var(--ink)' : 'none', transition: 'transform 0.25s ease' }} />
          ))}
        </div>
        <span className="roman-sub">{labels[ink]}</span>
      </div>
    </SpecimenCell>
  );
};
