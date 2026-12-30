import React, { useId } from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

/**
 * Editorial split-flap "10" specimen emblem.
 * Uses pure geometric SVG paths so numerals render identically across OS/browser fonts
 * and adapt cleanly to Light, Dark, and Christmas themes via CSS variables.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({ size = 36, className = '' }) => {
  const uid = useId().replace(/:/g, '');
  const clipTile = `bm-tile-${uid}`;
  const clipTop = `bm-top-${uid}`;
  const clipBot = `bm-bot-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`brand-mark${className ? ` ${className}` : ''}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clipTile}>
          <rect width="64" height="64" rx="15" />
        </clipPath>
        <clipPath id={clipTop}>
          <rect x="0" y="0" width="64" height="31.2" />
        </clipPath>
        <clipPath id={clipBot}>
          <rect x="0" y="32.8" width="64" height="31.2" />
        </clipPath>
      </defs>

      <g clipPath={`url(#${clipTile})`}>
        {/* Top & bottom split-flap halves */}
        <rect className="bm-half-top" x="0" y="0" width="64" height="32" />
        <rect className="bm-half-bot" x="0" y="32" width="64" height="32" />

        {/* Subtle inner archival frame */}
        <rect
          className="bm-frame"
          x="4.5"
          y="4.5"
          width="55"
          height="55"
          rx="11"
          fill="none"
          strokeWidth="1.3"
        />

        {/* Upper flap glyphs */}
        <g clipPath={`url(#${clipTop})`} className="bm-flap-top">
          <path
            className="bm-glyph-one"
            d="M13.5 23.2 L20.2 16.5 L25 16.5 L25 44.5 L28.2 44.5 L28.2 47.5 L15.8 47.5 L15.8 44.5 L19.2 44.5 L19.2 22.8 L15.8 25.8 Z"
          />
          <rect
            className="bm-glyph-zero"
            x="33.2"
            y="18.6"
            width="15.2"
            height="26.8"
            rx="7.6"
            fill="none"
            strokeWidth="5.2"
          />
        </g>

        {/* Lower flap glyphs */}
        <g clipPath={`url(#${clipBot})`} className="bm-flap-bot">
          <path
            className="bm-glyph-one-bot"
            d="M13.5 23.2 L20.2 16.5 L25 16.5 L25 44.5 L28.2 44.5 L28.2 47.5 L15.8 47.5 L15.8 44.5 L19.2 44.5 L19.2 22.8 L15.8 25.8 Z"
          />
          <rect
            className="bm-glyph-zero-bot"
            x="33.2"
            y="18.6"
            width="15.2"
            height="26.8"
            rx="7.6"
            fill="none"
            strokeWidth="5.2"
          />
        </g>

        {/* Mechanical hinge crease */}
        <rect className="bm-hinge" x="0" y="31.2" width="64" height="1.6" />
        <rect x="0" y="32.8" width="64" height="0.7" fill="#ffffff" fillOpacity="0.1" />

        {/* Left & right hinge pins */}
        <rect className="bm-pin" x="2.2" y="29.4" width="3.2" height="5.2" rx="1.2" />
        <rect className="bm-pin" x="58.6" y="29.4" width="3.2" height="5.2" rx="1.2" />
      </g>
    </svg>
  );
};
