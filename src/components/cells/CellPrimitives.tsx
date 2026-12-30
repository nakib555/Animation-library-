import React, { useId } from 'react';

interface MiniCurvePlotProps {
  points: Array<[number, number]>;
  value: React.ReactNode;
  sub?: React.ReactNode;
  accentPoint?: [number, number];
  baselineY?: number;
  secondaryPoints?: Array<[number, number]>;
  width?: number;
  height?: number;
  smooth?: boolean;
  area?: boolean;
  compact?: boolean;
}

function buildSmoothPath(pts: Array<[number, number]>, smooth: boolean): string {
  if (pts.length === 0) return '';
  if (!smooth || pts.length < 3) {
    return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`).join(' ');
  }
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    const mx = ((x0 + x1) / 2).toFixed(1);
    d += ` C ${mx} ${y0.toFixed(1)}, ${mx} ${y1.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`;
  }
  return d;
}

export const MiniCurvePlot: React.FC<MiniCurvePlotProps> = ({
  points,
  value,
  sub,
  accentPoint,
  baselineY = 30,
  secondaryPoints,
  width = 112,
  height = 38,
  smooth = true,
  area = true,
  compact = false
}) => {
  const uid = useId().replace(/:/g, '');
  const d = buildSmoothPath(points, smooth);
  const d2 = secondaryPoints ? buildSmoothPath(secondaryPoints, smooth) : '';
  const firstX = points[0]?.[0] ?? 4;
  const lastX = points[points.length - 1]?.[0] ?? width - 4;
  const areaD = d ? `${d} L ${lastX.toFixed(1)} ${height - 3} L ${firstX.toFixed(1)} ${height - 3} Z` : '';
  const dot = accentPoint ?? points[points.length - 1];

  return (
    <div className={`spec-stack${compact ? ' is-compact' : ''}`}>
      <div className="spec-readout-row">
        <span className="spec-readout">{value}</span>
        {sub && <span className="spec-sub">{sub}</span>}
      </div>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width={width}
        height={height}
        className="spec-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`area-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.28" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.01" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map(frac => (
          <line
            key={frac}
            x1="4"
            y1={Number((height * frac).toFixed(1))}
            x2={width - 4}
            y2={Number((height * frac).toFixed(1))}
            stroke="var(--line)"
            strokeWidth="0.6"
            strokeDasharray="2 2.5"
            opacity="0.55"
          />
        ))}
        <line
          x1="4"
          y1={baselineY}
          x2={width - 4}
          y2={baselineY}
          stroke="var(--muted)"
          strokeWidth="0.7"
          opacity="0.45"
        />
        {area && areaD && <path d={areaD} fill={`url(#area-${uid})`} />}
        {d2 && (
          <path
            d={d2}
            fill="none"
            stroke="var(--accent-2)"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="3 2"
            opacity="0.85"
          />
        )}
        {d && (
          <path
            d={d}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )}
        {dot && (
          <>
            <circle cx={dot[0]} cy={dot[1]} r="4.6" fill="var(--accent-soft)" />
            <circle
              cx={dot[0]}
              cy={dot[1]}
              r="2.4"
              fill="var(--accent)"
              stroke="var(--cell-bg)"
              strokeWidth="1"
            />
          </>
        )}
      </svg>
    </div>
  );
};

interface MiniGaugeArcProps {
  ratio: number; // 0..1
  value: React.ReactNode;
  sub?: React.ReactNode;
  tone?: 'accent' | 'accent2' | 'green';
  ticks?: number;
}

export const MiniGaugeArc: React.FC<MiniGaugeArcProps> = ({
  ratio,
  value,
  sub,
  tone = 'accent',
  ticks = 9
}) => {
  const clamped = Math.max(0, Math.min(1, ratio));
  const strokeColor =
    tone === 'green' ? 'var(--green)' : tone === 'accent2' ? 'var(--accent-2)' : 'var(--accent)';
  const cx = 48;
  const cy = 42;
  const r = 30;
  const arcLen = Math.PI * r;
  const dashOffset = arcLen * (1 - clamped);
  const needleAng = (-90 + clamped * 180) * (Math.PI / 180);
  const nx = cx + 22 * Math.sin(needleAng);
  const ny = cy - 22 * Math.cos(needleAng);

  return (
    <div className="spec-stack is-tight">
      <svg viewBox="0 0 96 48" width="94" height="47" className="spec-svg" aria-hidden="true">
        {Array.from({ length: ticks }, (_, i) => {
          const t = i / (ticks - 1);
          const a = (-90 + t * 180) * (Math.PI / 180);
          const inner = i % 2 === 0 ? 33.5 : 35.5;
          return (
            <line
              key={i}
              x1={(cx + inner * Math.sin(a)).toFixed(1)}
              y1={(cy - inner * Math.cos(a)).toFixed(1)}
              x2={(cx + 38 * Math.sin(a)).toFixed(1)}
              y2={(cy - 38 * Math.cos(a)).toFixed(1)}
              stroke={t <= clamped ? strokeColor : 'var(--muted)'}
              strokeWidth={i % 2 === 0 ? '1.3' : '0.9'}
              strokeLinecap="round"
              opacity={t <= clamped ? 0.95 : 0.45}
            />
          );
        })}
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="var(--track)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke={strokeColor}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray={arcLen.toFixed(1)}
          strokeDashoffset={dashOffset.toFixed(1)}
        />
        <line
          x1={cx}
          y1={cy}
          x2={nx.toFixed(1)}
          y2={ny.toFixed(1)}
          stroke="var(--ink)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r="3.4" fill="var(--ink)" />
        <circle cx={cx} cy={cy} r="1.4" fill="var(--cell-bg)" />
      </svg>
      <div className="spec-readout-col">
        <span className="spec-readout is-md">{value}</span>
        {sub && <span className="spec-sub">{sub}</span>}
      </div>
    </div>
  );
};

interface MiniLinearMeterProps {
  ratio: number; // 0..1
  value: React.ReactNode;
  sub?: React.ReactNode;
  targetRatio?: number;
  tone?: 'accent' | 'accent2' | 'green';
  segments?: number;
}

export const MiniLinearMeter: React.FC<MiniLinearMeterProps> = ({
  ratio,
  value,
  sub,
  targetRatio,
  tone = 'accent',
  segments = 8
}) => {
  const clamped = Math.max(0, Math.min(1, ratio));
  const fillColor =
    tone === 'green' ? 'var(--green)' : tone === 'accent2' ? 'var(--accent-2)' : 'var(--accent)';

  return (
    <div className="spec-stack">
      <span className="spec-readout is-lg">{value}</span>
      <div className="spec-meter-wrap" aria-hidden="true">
        <div className="spec-meter-track">
          <div
            className="spec-meter-fill"
            style={{
              width: `${Math.round(clamped * 100)}%`,
              backgroundColor: fillColor
            }}
          />
          {targetRatio !== undefined && (
            <span
              className="spec-meter-target"
              style={{ left: `${Math.round(Math.max(0, Math.min(1, targetRatio)) * 100)}%` }}
            />
          )}
        </div>
        <div className="spec-meter-ticks">
          {Array.from({ length: segments + 1 }, (_, i) => (
            <span key={i} className={i % 2 === 0 ? 'is-major' : ''} />
          ))}
        </div>
      </div>
      {sub && <span className="spec-sub">{sub}</span>}
    </div>
  );
};

interface MiniSpectrumBarsProps {
  bars: number[]; // normalized 0..1
  value: React.ReactNode;
  sub?: React.ReactNode;
  highlightIndex?: number;
  peakCaps?: boolean;
}

export const MiniSpectrumBars: React.FC<MiniSpectrumBarsProps> = ({
  bars,
  value,
  sub,
  highlightIndex,
  peakCaps = true
}) => {
  return (
    <div className="spec-stack">
      <div className="spec-readout-row">
        <span className="spec-readout">{value}</span>
        {sub && <span className="spec-sub">{sub}</span>}
      </div>
      <div className="spec-eq" aria-hidden="true">
        {bars.map((v, i) => {
          const pct = Math.max(12, Math.min(100, Math.round(v * 100)));
          const isAccent = highlightIndex === i || (highlightIndex === undefined && v >= 0.78);
          return (
            <div key={i} className="spec-eq-col">
              {peakCaps && (
                <span
                  className="spec-eq-cap"
                  style={{
                    bottom: `calc(${pct}% + 2px)`,
                    transitionDelay: `${i * 22}ms`
                  }}
                />
              )}
              <span
                className="spec-eq-bar"
                style={{
                  height: `${pct}%`,
                  backgroundColor: isAccent ? 'var(--accent)' : 'var(--ink)',
                  opacity: isAccent ? 1 : 0.72,
                  transitionDelay: `${i * 18}ms`
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface MiniDialReticleProps {
  angleDeg: number;
  value: React.ReactNode;
  sub?: React.ReactNode;
  secondaryAngleDeg?: number;
  ringRatio?: number;
}

export const MiniDialReticle: React.FC<MiniDialReticleProps> = ({
  angleDeg,
  value,
  sub,
  secondaryAngleDeg,
  ringRatio = 0.7
}) => {
  const r = 16;
  const circ = 2 * Math.PI * r;
  const dash = circ * (1 - Math.max(0, Math.min(1, ringRatio)));

  return (
    <div className="spec-row">
      <svg viewBox="0 0 48 48" width="46" height="46" className="spec-svg" aria-hidden="true">
        <circle cx="24" cy="24" r="20" fill="none" stroke="var(--line)" strokeWidth="0.9" strokeDasharray="1.5 2.5" />
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke="var(--track)"
          strokeWidth="2.4"
        />
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke="var(--accent-soft)"
          strokeWidth="2.4"
          strokeDasharray={circ.toFixed(1)}
          strokeDashoffset={dash.toFixed(1)}
          transform="rotate(-90 24 24)"
        />
        <line x1="24" y1="6" x2="24" y2="10" stroke="var(--muted)" strokeWidth="1" />
        <line x1="24" y1="38" x2="24" y2="42" stroke="var(--muted)" strokeWidth="1" />
        <line x1="6" y1="24" x2="10" y2="24" stroke="var(--muted)" strokeWidth="1" />
        <line x1="38" y1="24" x2="42" y2="24" stroke="var(--muted)" strokeWidth="1" />
        {secondaryAngleDeg !== undefined && (
          <g transform={`rotate(${secondaryAngleDeg} 24 24)`}>
            <line x1="24" y1="24" x2="24" y2="11" stroke="var(--accent-2)" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        )}
        <g transform={`rotate(${angleDeg} 24 24)`}>
          <line x1="24" y1="24" x2="24" y2="7.5" stroke="var(--accent)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="24" cy="8.5" r="2.2" fill="var(--accent)" />
        </g>
        <circle cx="24" cy="24" r="2.4" fill="var(--ink)" />
      </svg>
      <div className="spec-readout-col is-left">
        <span className="spec-readout is-md">{value}</span>
        {sub && <span className="spec-sub">{sub}</span>}
      </div>
    </div>
  );
};

interface MiniKineticStageProps {
  value: React.ReactNode;
  sub?: React.ReactNode;
  accentGlyph?: React.ReactNode;
  stepKey?: number | string;
  variant?: 'shear' | 'baseline' | 'track' | 'echo' | 'split';
}

export const MiniKineticStage: React.FC<MiniKineticStageProps> = ({
  value,
  sub,
  accentGlyph,
  stepKey = 0,
  variant = 'baseline'
}) => {
  return (
    <div className={`spec-type-stage is-${variant}`}>
      <div className="spec-type-frame">
        <div className="spec-type-guides" aria-hidden="true">
          <span className="spec-guide-cap" />
          <span className="spec-guide-x" />
          <span className="spec-guide-base" />
        </div>
        <div key={stepKey} className="spec-type-core">
          {accentGlyph && <span className="spec-type-tag">{accentGlyph}</span>}
          <span className="num-main spec-type-num">{value}</span>
        </div>
      </div>
      {sub && <span className="spec-sub">{sub}</span>}
    </div>
  );
};
