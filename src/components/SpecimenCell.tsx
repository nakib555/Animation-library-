import React, { useEffect, useRef } from 'react';
import { Pause, Play } from 'lucide-react';
import { useSpecimen } from '../context/SpecimenContext';
import { computeViewportCircleDelayMs } from '../utils/numberMotion';

interface SpecimenCellProps {
  id: number;
  label: string;
  paused: boolean;
  flashKey: number;
  onTogglePause: () => void;
  onTrigger?: () => void;
  hasInteractiveChildren?: boolean;
  children: React.ReactNode;
}

export const SpecimenCell: React.FC<SpecimenCellProps> = ({
  id,
  label,
  paused,
  flashKey,
  onTogglePause,
  onTrigger,
  hasInteractiveChildren = false,
  children
}) => {
  const { waveOrigin, observeCellElement } = useSpecimen();
  const paddedId = String(id).padStart(id >= 100 ? 3 : 2, '0');
  const articleRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = articleRef.current;
    if (!el) return () => {};
    const fib = el.querySelector('.fib-wrap') as HTMLElement | null;
    const stage = el.querySelector('.cell-stage-btn') as HTMLElement | null;
    const richMediaSelector = [
      'svg',
      'canvas',
      'button',
      'input',
      '.progress-bar',
      '.bars-wrap',
      '[class*="-track"]',
      '[class*="-bar"]',
      '[class*="-lane"]',
      '[class*="-grid"]',
      '[class*="-ring"]',
      '[class*="-meter"]',
      '[class*="-dot"]',
      '[class*="-pip"]',
      '[class*="-gauge"]',
      '[class*="-wave"]',
      '[class*="-dial"]',
      '.odo-box',
      '.odo-col',
      '.flip-group',
      '.flip-card',
      '.slot-window',
      '.slot-reel',
      '.droll-wrap',
      '.c01-wrap',
      '.c06-wrap',
      '.mblur-box',
      '.push-box',
      '.pop-wrap',
      '.pop-anim',
      '.pop-scale',
      '.retype-wrap',
      '.stagger-stage',
      '.bigcount-wrap',
      '.delta-wrap',
      '.price-wrap',
      '.ghost-stage',
      '.split-reveal-box',
      '.mirror-wrap',
      '.wipe-num',
      '.outline-fill-wrap',
      '.nixie-tube',
      '.crt-screen',
      '.vfd-bezel',
      '.glitch-slice-wrap',
      '.reticle-box',
      '.spot-stage',
      '.cube-scene',
      '.tube-sign',
      '.tunnel-stage',
      '.tilt-perspective',
      '.origami-sheet',
      '.chroma-wrap',
      '.blinds-box',
      '.spec-svg',
      '.spec-eq',
      '.spec-type-stage',
      '.skew-stage',
      '.wipe-stage',
      '.outline-stage',
      '.woodblock-chop'
    ].join(', ');
    const isPlainFib = Boolean(fib) && !fib?.querySelector(richMediaSelector);
    const hasInlineMotion = (node: HTMLElement | null) => {
      if (!node) return false;
      const styled = node.querySelectorAll<HTMLElement>('[style]');
      for (let i = 0; i < styled.length; i++) {
        const s = styled[i].style;
        if (s.transition || s.animation || s.transform || s.filter) return true;
      }
      return false;
    };
    const isPlainStage =
      Boolean(stage) &&
      !fib &&
      !stage?.querySelector(richMediaSelector) &&
      !hasInlineMotion(stage);
    if (isPlainFib || isPlainStage) {
      el.dataset.readout = 'true';
    } else {
      delete el.dataset.readout;
    }
    return observeCellElement(id, el);
  }, [id, observeCellElement]);

  useEffect(() => {
    if (flashKey === 0 || !articleRef.current) return;
    const el = articleRef.current;
    if (typeof el.animate === 'function') {
      el.animate(
        [
          {
            borderColor: 'var(--accent)',
            boxShadow: '0 0 0 2px var(--accent-soft), 0 8px 20px -10px var(--accent-soft)'
          },
          { borderColor: 'var(--cell-border)', boxShadow: 'var(--cell-shadow)' }
        ],
        { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
    }
  }, [flashKey]);

  useEffect(() => {
    if (waveOrigin.key === 0 || !articleRef.current) return;
    const el = articleRef.current;
    const rect = el.getBoundingClientRect();
    // Skip cells completely far offscreen to keep 200-cell wave ultra lightweight
    if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

    const cx = rect.left + rect.width * 0.5;
    const cy = rect.top + rect.height * 0.5;
    const delay = computeViewportCircleDelayMs(
      cx,
      cy,
      waveOrigin.x,
      waveOrigin.y,
      waveOrigin.maxRadius,
      540
    );

    if (typeof el.animate === 'function') {
      el.animate(
        [
          { transform: 'scale(0.95)' },
          { transform: 'scale(1.025)' },
          { transform: 'scale(1)' }
        ],
        {
          duration: 460,
          delay,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)'
        }
      );
    }
  }, [waveOrigin]);

  return (
    <article
      ref={articleRef}
      className={`cell${paused ? ' is-paused' : ''}`}
      data-testid={`cell-${String(id).padStart(2, '0')}`}
      aria-label={`${paddedId} ${label}`}
    >
      <div className="cell-top">
        <span className="cell-id">{paddedId}</span>
        <button
          className="cell-pause"
          type="button"
          onClick={e => {
            e.stopPropagation();
            onTogglePause();
          }}
          aria-label={`${paused ? 'Resume' : 'Pause'} cell ${paddedId} ${label}`}
          aria-pressed={paused}
          title={paused ? `Resume ${label}` : `Pause ${label}`}
        >
          {paused ? (
            <Play size={10} strokeWidth={2.4} fill="currentColor" aria-hidden="true" />
          ) : (
            <Pause size={10} strokeWidth={2.4} aria-hidden="true" />
          )}
        </button>
      </div>

      {hasInteractiveChildren ? (
        <div className="cell-stage">{children}</div>
      ) : (
        <button
          type="button"
          className="cell-stage-btn"
          onClick={onTrigger}
          aria-label={`Trigger ${paddedId} ${label}`}
        >
          {children}
        </button>
      )}

      <div className="cell-label">{label}</div>
    </article>
  );
};
