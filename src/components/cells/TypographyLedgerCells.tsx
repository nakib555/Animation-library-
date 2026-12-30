import React, { useCallback, useState } from 'react';
import { SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import { randInt, stepBoundedWalk } from '../../utils/numberMotion';

/* 921. Baseline Grid pt */
export const Cell921BaselineGrid: React.FC = () => {
  const [pt, setPt] = useState(12);
  const onStep = useCallback(() => setPt(p => stepBoundedWalk(p, 8, 18)), []);
  const loop = useAutonomousLoop({ id: 921, interval: [1550, 2400], onStep });

  return (
    <SpecimenCell id={921} label="Baseline Grid pt" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          {[8, 16, 24, 32].map(y => (
            <line key={y} x1="4" y1={y} x2="38" y2={y} stroke={y === 24 ? 'var(--accent)' : 'var(--accent-2)'} strokeWidth={y === 24 ? '1.3' : '0.8'} strokeDasharray={y === 24 ? undefined : '2 2'} />
          ))}
          <text x="10" y="24" fontSize={pt + 4} fontWeight="700" fontFamily="var(--font-serif)" fill="var(--ink)">Aa</text>
          <circle cx="8" cy="24" r="1.5" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{pt} pt</span>
          <span className="spec-sub">baseline grid</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 922. Van de Graaf 9th */
export const Cell922VanDeGraaf: React.FC = () => {
  const [div, setDiv] = useState(9);
  const onStep = useCallback(() => setDiv(p => stepBoundedWalk(p, 6, 12)), []);
  const loop = useAutonomousLoop({ id: 922, interval: [1600, 2500], onStep });
  const m = Math.round((30 / div) * 2);

  return (
    <SpecimenCell id={922} label="Van de Graaf 9th" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="3" y="7" width="36" height="28" rx="1.5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1.1" />
          <line x1="21" y1="7" x2="21" y2="35" stroke="var(--muted)" strokeWidth="0.9" />
          <rect x={6 + m * 0.35} y={10 + m * 0.25} width={13 - m * 0.35} height={19 - m * 0.4} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="0.7" />
          <rect x="23" y={10 + m * 0.25} width={13 - m * 0.35} height={19 - m * 0.4} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="0.7" />
          <line x1="3" y1="35" x2="39" y2="7" stroke="var(--accent)" strokeWidth="1" />
          <line x1="21" y1="7" x2="39" y2="35" stroke="var(--accent-2)" strokeWidth="0.8" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">1/{div}</span>
          <span className="spec-sub">canon folio</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 923. X-Height Ratio */
export const Cell923XHeightRatio: React.FC = () => {
  const [xh, setXh] = useState(52);
  const onStep = useCallback(() => setXh(p => stepBoundedWalk(p, 42, 64)), []);
  const loop = useAutonomousLoop({ id: 923, interval: [1500, 2350], onStep });
  const xTop = Math.round(32 - (xh / 100) * 24);

  return (
    <SpecimenCell id={923} label="X-Height Ratio" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <line x1="5" y1="8" x2="37" y2="8" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 2" />
          <line x1="5" y1="32" x2="37" y2="32" stroke="var(--ink)" strokeWidth="1.2" />
          <line x1="5" y1={xTop} x2="37" y2={xTop} stroke="var(--accent)" strokeWidth="1.1" strokeDasharray="2 1.5" />
          <rect x="9" y="8" width="9" height="24" rx="1.5" fill="var(--ink)" />
          <rect x="23" y={xTop} width="10" height={32 - xTop} rx="1.5" fill="var(--accent)" style={{ transition: 'all 0.32s ease' }} />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">0.{xh}</span>
          <span className="spec-sub">x / cap height</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 924. Leading Line Gap */
export const Cell924LeadingGap: React.FC = () => {
  const [lead, setLead] = useState(14);
  const onStep = useCallback(() => setLead(p => stepBoundedWalk(p, 11, 20)), []);
  const loop = useAutonomousLoop({ id: 924, interval: [1450, 2300], onStep });
  const dy = Math.round(((lead - 10) / 10) * 5 + 4);

  return (
    <SpecimenCell id={924} label="Leading Line Gap" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="16" y1="6" x2="16" y2="24" stroke="var(--accent)" strokeWidth="1.1" />
          <polygon points="16,4 14,8 18,8" fill="var(--accent)" />
          <polygon points="16,26 14,22 18,22" fill="var(--accent)" />
          <rect x="24" y={15 - dy - 1.5} width="66" height="3" rx="1" fill="var(--ink)" style={{ transition: 'y 0.3s ease' }} />
          <rect x="24" y="13.5" width="54" height="3" rx="1" fill="var(--accent)" />
          <rect x="24" y={15 + dy - 1.5} width="60" height="3" rx="1" fill="var(--ink)" style={{ transition: 'y 0.3s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">10/{lead}</span>
          <span className="spec-sub">pt leading</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="28" y1="3" x2="28" y2="27" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="2.5 2" />
          <text x={26 - hang} y="15" fontSize="16" fontWeight="700" fontFamily="var(--font-serif)" fill="var(--accent)" style={{ transition: 'all 0.3s ease' }}>“</text>
          <rect x="30" y="7" width="60" height="4" rx="1" fill="var(--ink)" />
          <rect x="30" y="14" width="52" height="3" rx="1" fill="var(--muted)" />
          <rect x="30" y="20" width="58" height="3" rx="1" fill="var(--muted)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">-{hang} px</span>
          <span className="spec-sub">hung quote</span>
        </div>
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
  const w = Math.round((ch / 82) * 84);

  return (
    <SpecimenCell id={926} label="Measure Width ch" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="10" y="5" width="84" height="20" rx="2" fill="var(--track)" />
          <rect x="66" y="5" width="18" height="20" fill="var(--green)" opacity="0.2" />
          <rect x="10" y="9" width={w} height="4" rx="1.5" fill={ideal ? 'var(--green)' : 'var(--accent)'} style={{ transition: 'all 0.35s ease' }} />
          <rect x="10" y="16" width={Math.max(12, w - 8)} height="3" rx="1.5" fill="var(--muted)" opacity="0.7" style={{ transition: 'all 0.35s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{ch} ch</span>
          <span className="spec-sub">{ideal ? 'ideal measure' : 'line width'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 927. Folio Gathering */
export const Cell927FolioGathering: React.FC = () => {
  const [sig, setSig] = useState(16);
  const onStep = useCallback(() => setSig(p => (p === 8 ? 16 : p === 16 ? 32 : 8)), []);
  const loop = useAutonomousLoop({ id: 927, interval: [1450, 2300], onStep });
  const leaves = sig === 32 ? 4 : sig === 16 ? 3 : 2;

  return (
    <SpecimenCell id={927} label="Folio Gathering" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          {Array.from({ length: leaves }, (_, i) => (
            <path key={i} d={`M ${8 + i * 3} 33 L ${15 + i * 2} 9 L ${31 + i * 1.5} 9 L ${24 + i * 2} 33 Z`} fill="var(--track)" stroke={i === 0 ? 'var(--accent)' : 'var(--ink)'} strokeWidth="1.2" opacity="0.88" />
          ))}
          <circle cx="15" cy="18" r="1.4" fill="var(--accent)" />
          <circle cx="13" cy="25" r="1.4" fill="var(--accent)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{sig} pp</span>
          <span className="spec-sub">quire fold</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 928. Ink Area Limit % */
export const Cell928InkAreaLimit: React.FC = () => {
  const [tic, setTic] = useState(280);
  const onStep = useCallback(() => setTic(p => stepBoundedWalk(p, 190, 340)), []);
  const loop = useAutonomousLoop({ id: 928, interval: [1550, 2400], onStep });
  const w = Math.min(84, Math.round((tic / 360) * 84));
  const limitX = Math.round(10 + (300 / 360) * 84);

  return (
    <SpecimenCell id={928} label="Ink Area Limit %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="10" y="9" width="84" height="12" rx="3" fill="var(--track)" />
          <rect x="10" y="9" width={w} height="12" rx="3" fill={tic > 300 ? 'var(--accent)' : 'var(--ink)'} style={{ transition: 'all 0.35s ease' }} />
          <line x1={limitX} y1="5" x2={limitX} y2="25" stroke="var(--accent-2)" strokeWidth="1.6" strokeDasharray="2.5 1.5" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num" style={{ color: tic > 300 ? 'var(--accent)' : 'var(--ink)' }}>{tic}%</span>
          <span className="spec-sub">TAC 300% max</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="5" y="7" width={6 + lines * 2} height={4 + lines * 5} rx="2" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
          <text x={8 + lines} y={10 + lines * 4} fontSize={8 + lines * 2.5} fontFamily="var(--font-serif)" fontWeight="700" fill="var(--accent)">N</text>
          {Array.from({ length: lines }, (_, i) => (
            <rect key={i} x={14 + lines * 2} y={8 + i * 5} width={22 - lines * 2} height="2.4" rx="1" fill="var(--ink)" />
          ))}
          <rect x="5" y={13 + lines * 5} width="32" height="2.4" rx="1" fill="var(--muted)" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{lines} Lines</span>
          <span className="spec-sub">drop cap</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d={merged ? 'M 38 25 L 38 11 C 38 6 48 5 54 11' : 'M 34 25 L 34 11 C 34 6 43 5 46 10'} fill="none" stroke={merged ? 'var(--accent)' : 'var(--ink)'} strokeWidth="2.4" strokeLinecap="round" style={{ transition: 'all 0.35s ease' }} />
          <line x1={merged ? 34 : 30} y1="15" x2={merged ? 55 : 44} y2="15" stroke={merged ? 'var(--accent)' : 'var(--ink)'} strokeWidth="2" strokeLinecap="round" />
          <line x1={merged ? 54 : 62} y1="15" x2={merged ? 54 : 62} y2="25" stroke={merged ? 'var(--accent)' : 'var(--ink)'} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx={merged ? 54 : 62} cy="10" r={merged ? 2.6 : 2.1} fill="var(--accent-2)" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">fi · fl</span>
          <span className="spec-sub">{merged ? 'ligature ON' : 'split glyph'}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 931. Ledger DR / CR */
export const Cell931LedgerDRCR: React.FC = () => {
  const [dr, setDr] = useState(420);
  const onStep = useCallback(() => setDr(prev => stepBoundedWalk(prev, 180, 960)), []);
  const loop = useAutonomousLoop({ id: 931, interval: [1550, 2400], onStep });
  const w = Math.round((dr / 960) * 34);

  return (
    <SpecimenCell id={931} label="Ledger DR / CR" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="12" y1="8" x2="92" y2="8" stroke="var(--ink)" strokeWidth="1.5" />
          <line x1="52" y1="8" x2="52" y2="27" stroke="var(--ink)" strokeWidth="1.5" />
          <rect x={48 - w} y="13" width={w} height="8" rx="2" fill="var(--green)" style={{ transition: 'all 0.35s ease' }} />
          <rect x="56" y="13" width={w} height="8" rx="2" fill="var(--accent)" style={{ transition: 'all 0.35s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">±{dr}</span>
          <span className="spec-sub">DR/CR zeroed</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="6" width="88" height="7" rx="1.5" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <rect x="8" y="17" width="88" height="7" rx="1.5" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1" />
          {Array.from({ length: notches }, (_, i) => (
            <g key={i}>
              <line x1={15 + i * 7.8} y1="6" x2={15 + i * 7.8} y2="13" stroke="var(--accent)" strokeWidth="1.8" />
              <line x1={15 + i * 7.8} y1="17" x2={15 + i * 7.8} y2="24" stroke="var(--accent)" strokeWidth="1.8" />
            </g>
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{notches} cuts</span>
          <span className="spec-sub">split tally</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <circle cx="21" cy="21" r="16" fill="var(--accent)" opacity="0.25" />
          <circle cx="21" cy="21" r="13.5" fill="var(--accent)" stroke="var(--ink)" strokeWidth="1" />
          <circle cx="21" cy="21" r="9.5" fill="none" stroke="var(--cell-bg)" strokeWidth="1" strokeDasharray="2 1.5" />
          <text x="21" y="25.5" textAnchor="middle" fontSize="13" fontWeight="700" fontFamily="var(--font-serif)" fill="var(--cell-bg)">{seal}</text>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">Seal #{seal}</span>
          <span className="spec-sub">signet wax</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="4" width="92" height="22" rx="4" fill="var(--dark-card)" stroke="var(--accent-2)" strokeWidth="1.2" />
          <path d="M 10 15 Q 22 6 34 15 T 58 15 T 82 15 T 94 15" fill="none" stroke="var(--accent)" strokeWidth="1" opacity="0.7" />
          <path d="M 10 15 Q 22 24 34 15 T 58 15 T 82 15 T 94 15" fill="none" stroke="var(--accent-2)" strokeWidth="1" opacity="0.7" />
          <rect x="24" y="8" width="56" height="14" rx="2" fill="var(--dark-card)" stroke="var(--line)" strokeWidth="0.7" />
          <text x="52" y="18.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--dark-card-ink)">#{String(ser).padStart(5, '0')}</text>
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">No.{String(ser).padStart(5, '0')}</span>
          <span className="spec-sub">intaglio</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          {Array.from({ length: 6 }, (_, i) => {
            const x = 10 + i * 14.5;
            const intact = i < rem;
            return (
              <g key={i} opacity={intact ? 1 : 0.25}>
                <rect x={x} y="6" width="12" height="18" rx="1.5" fill={intact ? 'var(--accent)' : 'var(--track)'} stroke="var(--ink)" strokeWidth="0.9" strokeDasharray="2 1.5" />
                <line x1={x + 3} y1="11" x2={x + 9} y2="11" stroke="var(--cell-bg)" strokeWidth="1" />
                <line x1={x + 3} y1="15" x2={x + 9} y2="15" stroke="var(--cell-bg)" strokeWidth="1" />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{rem}/6</span>
          <span className="spec-sub">bearer stubs</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 936. Quire 24 Sheets */
export const Cell936Quire24Sheets: React.FC = () => {
  const [sheets, setSheets] = useState(12);
  const onStep = useCallback(() => setSheets(p => (p >= 24 ? 4 : p + 4)), []);
  const loop = useAutonomousLoop({ id: 936, interval: [1350, 2150], onStep });
  const layers = Math.round(sheets / 4);

  return (
    <SpecimenCell id={936} label="Quire 24 Sheets" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="6" y="7" width="30" height="28" rx="3" fill="var(--track)" stroke="var(--line)" strokeWidth="1" />
          {Array.from({ length: 6 }, (_, i) => {
            const active = i < layers;
            const top = i === layers - 1;
            const y = 30 - i * 4;
            return (
              <polygon
                key={i}
                points={`10,${y} 21,${y - 2} 32,${y} 21,${y + 2.2}`}
                fill={top ? 'var(--accent)' : active ? 'var(--accent-2)' : 'var(--cell-bg)'}
                stroke="var(--ink)"
                strokeWidth="0.7"
                opacity={active ? 1 : 0.28}
                style={{ transition: 'opacity 0.25s ease, fill 0.25s ease' }}
              />
            );
          })}
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{sheets}/24</span>
          <span className="spec-sub">folio quire</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="4" width="92" height="22" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <line x1="52" y1="2" x2="52" y2="28" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="2 1.5" />
          <text x="46" y="19.5" textAnchor="end" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ink)">{whole}</text>
          <circle cx="52" cy="18" r="2.2" fill="var(--accent)" />
          <text x="58" y="19.5" textAnchor="start" fontSize="12" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent-2)">{frac}</text>
          <line x1="12" y1="23" x2="92" y2="23" stroke="var(--line)" strokeWidth="0.7" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{val.toFixed(2)}</span>
          <span className="spec-sub">radix lock</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="3" width="92" height="24" rx="3" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.1" />
          <rect x="9" y="6" width="86" height="18" rx="1.5" fill="none" stroke="var(--accent-2)" strokeWidth="0.8" strokeDasharray="2 1.5" />
          <polygon points="15,15 19,11 23,15 19,19" fill="var(--accent)" />
          <polygon points="81,15 85,11 89,15 85,19" fill="var(--accent)" />
          <text x="52" y="18.5" textAnchor="middle" fontSize="9.5" fontWeight="700" fontFamily="var(--font-serif)" fill="var(--ink)">№ {ed} / M</text>
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{ed}/1000</span>
          <span className="spec-sub">signed press</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="5" y="5" width="32" height="32" rx="4" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
          <rect x="8" y="8" width="26" height="26" rx="2" fill="none" stroke="var(--accent-2)" strokeWidth="0.8" strokeDasharray="2 1.5" />
          <circle cx="8" cy="8" r="1.5" fill="var(--accent-2)" />
          <circle cx="34" cy="8" r="1.5" fill="var(--accent-2)" />
          <circle cx="8" cy="34" r="1.5" fill="var(--accent-2)" />
          <circle cx="34" cy="34" r="1.5" fill="var(--accent-2)" />
          <text x="21" y="27.5" textAnchor="middle" fontSize="19" fontWeight="700" fontFamily="var(--font-serif)" fill="var(--accent)">¶</text>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">Cap.{ch}</span>
          <span className="spec-sub">rubricated</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <path d="M 12 9 H 88 A 5 5 0 0 1 88 21 H 16" fill="none" stroke="var(--track)" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="12" y1="9" x2="86" y2="9" stroke={row === 0 ? 'var(--accent)' : 'var(--muted)'} strokeWidth="2" strokeLinecap="round" />
          <polygon points="88,9 82,6 82,12" fill={row === 0 ? 'var(--accent)' : 'var(--muted)'} />
          <line x1="88" y1="21" x2="14" y2="21" stroke={row === 1 ? 'var(--accent-2)' : 'var(--muted)'} strokeWidth="2" strokeLinecap="round" />
          <polygon points="12,21 18,18 18,24" fill={row === 1 ? 'var(--accent-2)' : 'var(--muted)'} />
          {[22, 42, 62, 80].map((x, i) => (
            <circle key={x} cx={x} cy={row === 0 ? 9 : 21} r="1.8" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="0.8" opacity={row === 0 ? 1 - i * 0.1 : 0.7 + i * 0.08} />
          ))}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{row === 0 ? '1→2→3→4' : '8←7←6←5'}</span>
          <span className="spec-sub">{row === 0 ? 'LTR pass' : 'RTL turn'}</span>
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
  const scY = 25 - (17 * pct) / 100;

  return (
    <SpecimenCell id={941} label="Small Caps %" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <line x1="8" y1="8" x2="96" y2="8" stroke="var(--line)" strokeWidth="0.8" strokeDasharray="2 2" />
          <line x1="8" y1={scY} x2="96" y2={scY} stroke="var(--accent)" strokeWidth="1" strokeDasharray="3 1.5" style={{ transition: 'all 0.28s ease' }} />
          <line x1="8" y1="25" x2="96" y2="25" stroke="var(--ink)" strokeWidth="1" />
          <text x="18" y="25" fontSize="20" fontWeight="700" fontFamily="var(--font-serif)" fill="var(--ink)">M</text>
          <text x="38" y="25" fontSize={(20 * pct) / 100} fontWeight="700" fontFamily="var(--font-serif)" fill="var(--accent)" style={{ transition: 'font-size 0.28s ease' }}>ARK</text>
          <line x1="90" y1={scY} x2="90" y2="25" stroke="var(--accent-2)" strokeWidth="1.8" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{pct}%</span>
          <span className="spec-sub">cap height</span>
        </div>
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
  const splitX = 12 + (parts / 16) * 80;

  return (
    <SpecimenCell id={942} label="Spot Ink Parts" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="10" y="6" width="84" height="18" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <rect x="12" y="8" width={splitX - 12} height="14" rx="2.5" fill="var(--accent)" style={{ transition: 'width 0.28s ease' }} />
          <rect x={splitX + 1} y="8" width={Math.max(4, 92 - splitX - 1)} height="14" rx="2.5" fill="var(--accent-2)" style={{ transition: 'x 0.28s ease, width 0.28s ease' }} />
          <line x1={splitX} y1="4" x2={splitX} y2="26" stroke="var(--ink)" strokeWidth="1.5" style={{ transition: 'all 0.28s ease' }} />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{parts}:{base}</span>
          <span className="spec-sub">spot formula</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 943. Spine Caliper mm */
export const Cell943SpineCaliper: React.FC = () => {
  const [mm, setMm] = useState(18);
  const onStep = useCallback(() => setMm(p => stepBoundedWalk(p, 8, 34)), []);
  const loop = useAutonomousLoop({ id: 943, interval: [1550, 2400], onStep });
  const w = Math.max(7, Math.round(mm * 0.68));
  const x0 = 21 - w / 2;

  return (
    <SpecimenCell id={943} label="Spine Caliper mm" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x={x0} y="7" width={w} height="28" rx="2" fill="var(--accent-soft)" stroke="var(--ink)" strokeWidth="1.3" style={{ transition: 'all 0.3s ease' }} />
          <line x1={x0} y1="13" x2={x0 + w} y2="13" stroke="var(--accent)" strokeWidth="1.2" />
          <line x1={x0} y1="29" x2={x0 + w} y2="29" stroke="var(--accent)" strokeWidth="1.2" />
          <line x1="4" y1="21" x2={x0} y2="21" stroke="var(--accent-2)" strokeWidth="1.8" />
          <line x1={x0 + w} y1="21" x2="38" y2="21" stroke="var(--accent-2)" strokeWidth="1.8" />
          <line x1={x0} y1="17" x2={x0} y2="25" stroke="var(--accent-2)" strokeWidth="1.6" />
          <line x1={x0 + w} y1="17" x2={x0 + w} y2="25" stroke="var(--accent-2)" strokeWidth="1.6" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{mm} mm</span>
          <span className="spec-sub">bulk jaw</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="4" width="88" height="22" rx="3" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.2" />
          <rect x="8" y="4" width="18" height="22" rx="2" fill="var(--accent)" />
          <text x="17" y="18.5" textAnchor="middle" fontSize="8.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent-ink)">QA</text>
          <text x="61" y="18.5" textAnchor="middle" fontSize="11" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--ink)">{cls}.9</text>
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">QA {cls}.9</span>
          <span className="spec-sub">shelf class</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="5" y="5" width="32" height="32" rx="4" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          {[11, 16, 21, 26, 31].map(y => (
            <line key={y} x1="7" y1={y} x2="35" y2={y} stroke="var(--line)" strokeWidth="0.7" />
          ))}
          <text x="21" y="28" textAnchor="middle" fontSize="20" fontWeight="700" fontFamily="var(--font-serif)" fill="var(--accent)" opacity={op / 100} style={{ transition: 'opacity 0.35s ease' }}>§</text>
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{op}%</span>
          <span className="spec-sub">laid wire</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="6" y="5" width="92" height="20" rx="3" fill="var(--track)" stroke="var(--ink)" strokeWidth="1" />
          <line x1="10" y1="9" x2="94" y2="9" stroke="var(--line)" strokeWidth="0.7" />
          {Array.from({ length: tpi }, (_, i) => {
            const cx = 12 + (i * 80) / Math.max(1, tpi - 1);
            return (
              <g key={i}>
                <circle cx={cx} cy="16.5" r="2.1" fill="var(--accent)" />
                <line x1={cx} y1="6" x2={cx} y2="10" stroke="var(--ink)" strokeWidth="0.9" />
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{tpi} TPI</span>
          <span className="spec-sub">teeth/2cm</span>
        </div>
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
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          <rect x="8" y="4" width="88" height="22" rx="3" fill="var(--cell-bg)" stroke="var(--line)" strokeWidth="1" />
          <line x1="14" y1="10" x2="48" y2="10" stroke="var(--ink)" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="51" y="6" width="12" height="8" rx="2" fill="var(--accent)" />
          <text x="57" y="12.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--accent-ink)">{note}</text>
          <path d="M 65 10 Q 82 10 82 20 L 66 20" fill="none" stroke="var(--accent-2)" strokeWidth="1.3" strokeDasharray="2 1.5" />
          <polygon points="64,20 69,17.5 69,22.5" fill="var(--accent-2)" />
          <line x1="14" y1="20" x2="60" y2="20" stroke="var(--muted)" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">Ref [{note}]</span>
          <span className="spec-sub">gloss anchor</span>
        </div>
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
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <rect x="7" y="5" width="18" height="32" rx="2" fill="var(--cell-bg)" stroke="var(--ink)" strokeWidth="1.2" />
          {tabs.map((t, i) => {
            const active = i === tab;
            return (
              <rect
                key={t}
                x="25"
                y={6 + i * 5}
                width={active ? 12 : 7}
                height="4"
                rx="1.2"
                fill={active ? 'var(--accent)' : 'var(--track)'}
                stroke="var(--ink)"
                strokeWidth="0.6"
                style={{ transition: 'width 0.25s ease, fill 0.25s ease' }}
              />
            );
          })}
          <line x1="11" y1="12" x2="21" y2="12" stroke="var(--line)" strokeWidth="1.2" />
          <line x1="11" y1="18" x2="21" y2="18" stroke="var(--line)" strokeWidth="1.2" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{tabs[tab]}</span>
          <span className="spec-sub">die-cut tab</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 949. Notary Digest */
export const Cell949NotaryDigest: React.FC = () => {
  const [code, setCode] = useState(0x4a7f);
  const onStep = useCallback(() => setCode(randInt(0x1000, 0xffff)), []);
  const loop = useAutonomousLoop({ id: 949, interval: [1450, 2300], onStep });
  const hex = code.toString(16).toUpperCase().padStart(4, '0');

  return (
    <SpecimenCell id={949} label="Notary Digest" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-row">
        <svg viewBox="0 0 42 42" width="42" height="42" aria-hidden="true">
          <polygon points="21,4 36,12.5 36,29.5 21,38 6,29.5 6,12.5" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.6" />
          <circle cx="21" cy="21" r="10" fill="none" stroke="var(--accent-2)" strokeWidth="1" strokeDasharray="2 1.5" />
          <path d="M 16 21 L 19.5 24.5 L 26.5 17" fill="none" stroke="var(--green)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div className="spec-stack" style={{ alignItems: 'flex-start' }}>
          <span className="spec-num">{hex}</span>
          <span className="spec-sub">folio seal</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* 950. CMYK Proof Target */
export const Cell950CMYKTarget: React.FC = () => {
  const [ink, setInk] = useState(0);
  const onStep = useCallback(() => setInk(p => (p + 1) % 4), []);
  const loop = useAutonomousLoop({ id: 950, interval: [1200, 1950], onStep });
  const plates = [
    { key: 'C', color: 'var(--accent-2)', label: 'C plate' },
    { key: 'M', color: 'var(--accent)', label: 'M plate' },
    { key: 'Y', color: 'var(--green)', label: 'Y plate' },
    { key: 'K', color: 'var(--ink)', label: 'K key' }
  ];

  return (
    <SpecimenCell id={950} label="CMYK Proof Target" paused={loop.cellPaused} flashKey={loop.flashKey} onTogglePause={loop.togglePause} onTrigger={() => loop.trigger(true)}>
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 104 30" width="104" height="30" aria-hidden="true">
          {plates.map((p, i) => {
            const cx = 18 + i * 22.5;
            const active = i === ink;
            return (
              <g key={p.key}>
                <circle cx={cx} cy="15" r={active ? 9 : 7} fill={p.color} opacity={active ? 1 : 0.45} stroke={active ? 'var(--ink)' : 'var(--line)'} strokeWidth={active ? 1.5 : 0.8} style={{ transition: 'all 0.25s ease' }} />
                <line x1={cx - 10} y1="15" x2={cx + 10} y2="15" stroke="var(--cell-bg)" strokeWidth="0.7" opacity="0.7" />
                <line x1={cx} y1="5" x2={cx} y2="25" stroke="var(--cell-bg)" strokeWidth="0.7" opacity="0.7" />
                <text x={cx} y="17.8" textAnchor="middle" fontSize="7.5" fontWeight="700" fontFamily="var(--font-mono)" fill="var(--cell-bg)">{p.key}</text>
              </g>
            );
          })}
        </svg>
        <div className="spec-readout-row">
          <span className="spec-num">{plates[ink].key} 100%</span>
          <span className="spec-sub">{plates[ink].label}</span>
        </div>
      </div>
    </SpecimenCell>
  );
};
