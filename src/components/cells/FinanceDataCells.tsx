import React, { useCallback, useState } from 'react';
import {
  SpecimenCell } from '../SpecimenCell';
import { useAutonomousLoop } from '../../hooks/useAutonomousLoop';
import {
  randInt,
  stepBoundedWalk
} from '../../utils/numberMotion';

/* ==================== 151. CANDLESTICK ==================== */
export const Cell151Candlestick: React.FC = () => {
  const [price, setPrice] = useState(142);
  const [up, setUp] = useState(true);
  const [bodyH, setBodyH] = useState(22);

  const onStep = useCallback(() => {
    const delta = randInt(-9, 11) || 4;
    setUp(delta >= 0);
    setPrice(prev => Math.max(85, Math.min(240, prev + delta)));
    setBodyH(prev => stepBoundedWalk(prev, 12, 30));
  }, []);

  const loop = useAutonomousLoop({ id: 151, interval: [1750, 2750], onStep });
  const color = up ? 'var(--green)' : 'var(--accent)';

  return (
    <SpecimenCell
      id={151}
      label="Candlestick"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="candle-stage">
        <div className="candle-wick">
          <span
            className="candle-body"
            style={{
              height: `${bodyH}px`,
              background: color,
              transition: `height ${0.32 * loop.speedMul}s ease, background-color 0.2s ease`
            }}
          />
        </div>
        <span className="num-main" style={{ fontSize: '1.2rem', color }}>${price}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 152. ORDER BOOK ==================== */
export const Cell152OrderBook: React.FC = () => {
  const [bid, setBid] = useState(64);
  const [ask, setAsk] = useState(38);

  const onStep = useCallback(() => {
    setBid(prev => stepBoundedWalk(prev, 25, 88));
    setAsk(prev => stepBoundedWalk(prev, 20, 82));
  }, []);

  const loop = useAutonomousLoop({ id: 152, interval: [1650, 2600], onStep });
  const spread = ((bid - ask) * 0.1).toFixed(1);

  return (
    <SpecimenCell
      id={152}
      label="Order Book"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="math-bar-wrap">
        <div className="ob-row">
          <span className="ob-bar bid" style={{ width: `${bid}%` }} />
          <span className="ob-bar ask" style={{ width: `${ask}%` }} />
        </div>
        <span className="roman-sub">Δ {spread}%</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 153. CURRENCY SWAP ==================== */
const FX_RATES = [
  { label: 'EUR', val: '0.92' },
  { label: 'GBP', val: '0.79' },
  { label: 'JPY', val: '154' },
  { label: 'CHF', val: '0.88' }
];

export const Cell153CurrencySwap: React.FC = () => {
  const [idx, setIdx] = useState(0);

  const onStep = useCallback(() => {
    setIdx(prev => (prev + 1) % FX_RATES.length);
  }, []);

  const loop = useAutonomousLoop({ id: 153, interval: [1950, 3050], onStep });
  const fx = FX_RATES[idx];

  return (
    <SpecimenCell
      id={153}
      label="FX Swap"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fx-card">
        <span className="fx-pair">USD → {fx.label}</span>
        <span className="num-main" style={{ fontSize: '1.3rem', color: 'var(--accent)' }}>{fx.val}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 154. YIELD CURVE ==================== */
export const Cell154YieldCurve: React.FC = () => {
  const [yieldPct, setYieldPct] = useState(4.35);

  const onStep = useCallback(() => {
    setYieldPct(prev => Number((stepBoundedWalk(Math.round(prev * 100), 290, 540) / 100).toFixed(2)));
  }, []);

  const loop = useAutonomousLoop({ id: 154, interval: [2000, 3150], onStep });
  const yEnd = Math.round(44 - ((yieldPct - 2.5) / 3) * 30);

  return (
    <SpecimenCell
      id={154}
      label="Yield Curve"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 92 48" width="88" height="42" aria-hidden="true">
          <line x1="6" y1="42" x2="86" y2="42" stroke="var(--line)" strokeWidth="1.2" />
          <line x1="6" y1="8" x2="6" y2="42" stroke="var(--line)" strokeWidth="1.2" />
          <line x1="6" y1="24" x2="86" y2="24" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="2 3" />
          <path
            d={`M 6 38 Q 40 ${Math.max(10, yEnd + 8)} 84 ${yEnd} L 84 42 L 6 42 Z`}
            fill="var(--accent)"
            fillOpacity="0.14"
          />
          <path
            d={`M 6 38 Q 40 ${Math.max(10, yEnd + 8)} 84 ${yEnd}`}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="84" cy={yEnd} r="5.5" fill="var(--accent)" fillOpacity="0.22" />
          <circle cx="84" cy={yEnd} r="3.2" fill="var(--accent)" />
        </svg>
        <span className="spec-readout">{yieldPct.toFixed(2)}%</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 155. WAFFLE 5x5 SHARE ==================== */
export const Cell155PortfolioDonut: React.FC = () => {
  const [filled, setFilled] = useState(14);

  const onStep = useCallback(() => {
    setFilled(prev => stepBoundedWalk(prev, 5, 24));
  }, []);

  const loop = useAutonomousLoop({ id: 155, interval: [1900, 2950], onStep });
  const pct = Math.round((filled / 25) * 100);

  return (
    <SpecimenCell
      id={155}
      label="Waffle Share"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-row" style={{ gap: 10 }}>
        <svg viewBox="0 0 46 46" width="42" height="42" className="spec-svg" aria-hidden="true">
          <rect x="2" y="2" width="42" height="42" rx="4" fill="var(--cell-bg)" stroke="var(--line)" strokeWidth="1" />
          {Array.from({ length: 25 }, (_, i) => {
            const x = 5 + (i % 5) * 7.4;
            const y = 33.4 - Math.floor(i / 5) * 7.4;
            const on = i < filled;
            return (
              <rect
                key={i}
                x={x.toFixed(1)}
                y={y.toFixed(1)}
                width="5.8"
                height="5.8"
                rx="1.2"
                fill={on ? 'var(--accent)' : 'var(--track)'}
              />
            );
          })}
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{pct}%</span>
          <span className="spec-sub">{filled}/25 sq</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 156. VERTICAL BULLET TOWER ==================== */
export const Cell156KPIBullet: React.FC = () => {
  const [actual, setActual] = useState(78);

  const onStep = useCallback(() => {
    setActual(prev => stepBoundedWalk(prev, 24, 96));
  }, []);

  const loop = useAutonomousLoop({ id: 156, interval: [1850, 2850], onStep });
  const barH = (actual / 100) * 36;

  return (
    <SpecimenCell
      id={156}
      label="KPI Tower"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-row" style={{ gap: 10 }}>
        <svg viewBox="0 0 34 46" width="32" height="44" className="spec-svg" aria-hidden="true">
          {[10, 19, 28, 37].map(y => (
            <line key={y} x1="4" y1={y} x2="9" y2={y} stroke="var(--muted)" strokeWidth="1" />
          ))}
          <rect x="12" y="4" width="14" height="38" rx="3" fill="var(--track)" stroke="var(--line)" strokeWidth="1" />
          <rect x="14.5" y={(41 - barH).toFixed(1)} width="9" height={barH.toFixed(1)} rx="2" fill={actual >= 80 ? 'var(--green)' : 'var(--accent)'} />
          <line x1="9" y1="12.2" x2="29" y2="12.2" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <div className="spec-readout-col is-left">
          <span className="spec-readout is-md">{actual}</span>
          <span className="spec-sub">tgt 80</span>
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 157. FUNNEL CONVERSION ==================== */
export const Cell157FunnelDrop: React.FC = () => {
  const [conv, setConv] = useState(24);

  const onStep = useCallback(() => {
    setConv(prev => stepBoundedWalk(prev, 14, 48));
  }, []);

  const loop = useAutonomousLoop({ id: 157, interval: [2000, 3150], onStep });
  const neckW = Math.max(12, Math.round(conv * 0.65));

  return (
    <SpecimenCell
      id={157}
      label="Funnel Conv"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack is-compact">
        <svg viewBox="0 0 92 38" width="88" height="34" className="spec-svg" aria-hidden="true">
          <polygon points="10,4 82,4 68,14 24,14" fill="var(--track)" stroke="var(--line)" strokeWidth="1" />
          <polygon points="24,15 68,15 58,25 34,25" fill="var(--accent-soft)" stroke="var(--accent-2)" strokeWidth="1" />
          <polygon points={`34,26 58,26 ${46 + neckW / 2},35 ${46 - neckW / 2},35`} fill="var(--accent)" />
        </svg>
        <span className="spec-readout">{conv}% conv</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 158. SCATTER CLUSTER ==================== */
export const Cell158ScatterCluster: React.FC = () => {
  const [count, setCount] = useState(8);
  const [cx, setCx] = useState(46);

  const onStep = useCallback(() => {
    setCount(prev => stepBoundedWalk(prev, 4, 12));
    setCx(prev => stepBoundedWalk(prev, 28, 66));
  }, []);

  const loop = useAutonomousLoop({ id: 158, interval: [1900, 3000], onStep });
  const offsets = [
    [-12, -8], [8, -10], [-4, 10], [14, 6], [-16, 4], [2, -14],
    [10, 12], [-8, -2], [18, -4], [-10, 12], [4, 2], [0, -6]
  ];

  return (
    <SpecimenCell
      id={158}
      label="Scatter Dots"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap">
        <svg viewBox="0 0 92 48" width="86" height="44" aria-hidden="true">
          <line x1="6" y1="42" x2="86" y2="42" stroke="var(--line)" strokeWidth="1.5" />
          <line x1="6" y1="6" x2="6" y2="42" stroke="var(--line)" strokeWidth="1.5" />
          {offsets.slice(0, count).map(([dx, dy], i) => (
            <circle
              key={i}
              cx={Math.max(12, Math.min(82, cx + dx))}
              cy={Math.max(10, Math.min(36, 24 + dy))}
              r="2.8"
              fill={i === 0 ? 'var(--accent)' : 'var(--ink)'}
              style={{ transition: `cx ${0.35 * loop.speedMul}s ease` }}
            />
          ))}
        </svg>
        <span className="roman-sub">n = {count}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 159. BOX PLOT MEDIAN ==================== */
export const Cell159BoxPlot: React.FC = () => {
  const [med, setMed] = useState(52);

  const onStep = useCallback(() => {
    setMed(prev => stepBoundedWalk(prev, 28, 74));
  }, []);

  const loop = useAutonomousLoop({ id: 159, interval: [1950, 3050], onStep });

  return (
    <SpecimenCell
      id={159}
      label="Box Median"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack" style={{ width: '90%' }}>
        <svg className="spec-svg" viewBox="0 0 100 34" width="96" height="32" aria-hidden="true">
          <line x1="12" y1="16" x2="88" y2="16" stroke="var(--muted)" strokeWidth="1.8" />
          <line x1="12" y1="10" x2="12" y2="22" stroke="var(--muted)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="88" y1="10" x2="88" y2="22" stroke="var(--muted)" strokeWidth="1.8" strokeLinecap="round" />
          <rect
            x={Math.max(18, med - 16)}
            y="6"
            width="32"
            height="20"
            rx="3"
            fill="var(--accent-soft)"
            stroke="var(--ink)"
            strokeWidth="1.6"
          />
          <line x1={med} y1="6" x2={med} y2="26" stroke="var(--accent)" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
        <span className="spec-readout">med {med}</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 160. TREEMAP TILES ==================== */
export const Cell160Treemap: React.FC = () => {
  const [topPct, setTopPct] = useState(46);

  const onStep = useCallback(() => {
    setTopPct(prev => stepBoundedWalk(prev, 28, 68));
  }, []);

  const loop = useAutonomousLoop({ id: 160, interval: [2000, 3100], onStep });

  return (
    <SpecimenCell
      id={160}
      label="Treemap Share"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="treemap-box">
        <div
          className="tree-main"
          style={{ width: `${topPct}%`, transition: `width ${0.38 * loop.speedMul}s ease` }}
        >
          {topPct}%
        </div>
        <div className="tree-side">
          <span className="tree-sub" />
          <span className="tree-sub muted" />
        </div>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 161. SANKEY FLOW ==================== */
export const Cell161SankeyFlow: React.FC = () => {
  const [flow, setFlow] = useState(720);

  const onStep = useCallback(() => {
    setFlow(prev => stepBoundedWalk(Math.round(prev / 10), 24, 96) * 10);
  }, []);

  const loop = useAutonomousLoop({ id: 161, interval: [1850, 2950], onStep });
  const sw = Math.max(4, Math.round((flow / 1000) * 14));

  return (
    <SpecimenCell
      id={161}
      label="Flow Rate"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="spec-stack">
        <svg className="spec-svg" viewBox="0 0 96 42" width="90" height="38" aria-hidden="true">
          <rect x="4" y="6" width="4" height="24" rx="1.5" fill="var(--ink)" />
          <rect x="88" y="16" width="4" height="22" rx="1.5" fill="var(--accent)" />
          <path
            d="M 8 24 C 42 24, 54 34, 88 34"
            fill="none"
            stroke="var(--track)"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M 8 12 C 42 12, 54 24, 88 24"
            fill="none"
            stroke="var(--accent)"
            strokeWidth={sw}
            strokeLinecap="round"
            style={{ transition: `stroke-width ${0.35 * loop.speedMul}s ease` }}
          />
        </svg>
        <span className="spec-readout">{flow}/s</span>
      </div>
    </SpecimenCell>
  );
};

/* ==================== 162. BUBBLE PACK ==================== */
export const Cell162BubbleScale: React.FC = () => {
  const [val, setVal] = useState(48);

  const onStep = useCallback(() => {
    setVal(prev => stepBoundedWalk(prev, 18, 92));
  }, []);

  const loop = useAutonomousLoop({ id: 162, interval: [1850, 2900], onStep });
  const rad = 11 + (val / 100) * 13;

  return (
    <SpecimenCell
      id={162}
      label="Bubble Radius"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <svg viewBox="0 0 80 64" width="74" height="58" aria-hidden="true">
        <circle cx="22" cy="40" r="9" fill="var(--track)" />
        <circle cx="60" cy="42" r="7" fill="var(--track)" />
        <circle
          cx="42"
          cy="30"
          r={rad.toFixed(1)}
          fill="var(--accent)"
          style={{ transition: `r ${0.35 * loop.speedMul}s ease` }}
        />
        <text x="42" y="34" textAnchor="middle" fontSize="11" fontWeight="800" fill="var(--accent-ink)">
          {val}
        </text>
      </svg>
    </SpecimenCell>
  );
};

/* ==================== 163. WATERFALL BRIDGE ==================== */
export const Cell163WaterfallNet: React.FC = () => {
  const [net, setNet] = useState(28);

  const onStep = useCallback(() => {
    setNet(prev => stepBoundedWalk(prev, 12, 46));
  }, []);

  const loop = useAutonomousLoop({ id: 163, interval: [1950, 3050], onStep });
  const dip = Math.max(6, Math.round(net * 0.4));

  return (
    <SpecimenCell
      id={163}
      label="Waterfall Bridge"
      paused={loop.cellPaused}
      flashKey={loop.flashKey}
      onTogglePause={loop.togglePause}
      onTrigger={() => loop.trigger(true)}
    >
      <div className="fib-wrap" style={{ flexDirection: 'row', gap: '8px' }}>
        <svg viewBox="0 0 60 44" width="54" height="40" aria-hidden="true">
          <rect x="4" y="20" width="12" height="20" rx="2" fill="var(--green)" />
          <rect x="20" y="14" width="12" height={dip} rx="2" fill="var(--accent)" />
          <rect x="36" y="8" width="12" height="32" rx="2" fill="var(--ink)" />
        </svg>
        <span className="num-main" style={{ fontSize: '1.25rem', color: 'var(--green)' }}>
          +{net}
        </span>
      </div>
    </SpecimenCell>
  );
};
