import React, { useEffect, useRef, useState } from 'react';
import { SpecimenCatalogEntry } from '../data/specimenCatalog';
import { useSpecimen } from '../context/SpecimenContext';
import { computeSkeletonWaveDelayMs } from '../utils/numberMotion';

interface SpecimenViewportSlotProps {
  entry: SpecimenCatalogEntry;
  index: number;
  eagerMount: boolean;
  Component: React.ComponentType;
}

const UNLOAD_GRACE_MS = 180;
const MOUNT_REVEAL_MS = 220;

const SKELETON_VARIANTS = ['counter', 'ring', 'bars', 'dial'] as const;

export const SpecimenViewportSlot: React.FC<SpecimenViewportSlotProps> = React.memo(
  ({ entry, index, eagerMount, Component }) => {
    const {
      colsCount,
      pinnedCellId,
      observeSlotElement,
      subscribeSlotVisibility
    } = useSpecimen();

    const isPinned = pinnedCellId === entry.id;
    const [mounted, setMounted] = useState<boolean>(eagerMount || isPinned);
    const slotRef = useRef<HTMLDivElement | null>(null);
    const mountTimerRef = useRef<number | null>(null);
    const unloadTimerRef = useRef<number | null>(null);
    const isPinnedRef = useRef(isPinned);
    isPinnedRef.current = isPinned;

    const clearTimers = () => {
      if (mountTimerRef.current !== null) {
        window.clearTimeout(mountTimerRef.current);
        mountTimerRef.current = null;
      }
      if (unloadTimerRef.current !== null) {
        window.clearTimeout(unloadTimerRef.current);
        unloadTimerRef.current = null;
      }
    };

    const safeCols = Math.max(1, colsCount);
    const mountDelayMs = MOUNT_REVEAL_MS + (index % safeCols) * 24;

    useEffect(() => {
      return observeSlotElement(entry.id, slotRef.current);
    }, [entry.id, observeSlotElement]);

    useEffect(() => {
      if (isPinned) {
        clearTimers();
        setMounted(true);
      }
    }, [isPinned]);

    useEffect(() => {
      return subscribeSlotVisibility(entry.id, visible => {
        if (visible) {
          if (unloadTimerRef.current !== null) {
            window.clearTimeout(unloadTimerRef.current);
            unloadTimerRef.current = null;
          }
          if (isPinnedRef.current) {
            if (mountTimerRef.current !== null) {
              window.clearTimeout(mountTimerRef.current);
              mountTimerRef.current = null;
            }
            setMounted(true);
            return;
          }
          setMounted(alreadyMounted => {
            if (alreadyMounted) return true;
            if (mountTimerRef.current === null) {
              mountTimerRef.current = window.setTimeout(() => {
                mountTimerRef.current = null;
                setMounted(true);
              }, mountDelayMs);
            }
            return false;
          });
        } else if (!isPinnedRef.current) {
          if (mountTimerRef.current !== null) {
            window.clearTimeout(mountTimerRef.current);
            mountTimerRef.current = null;
          }
          if (unloadTimerRef.current !== null) {
            window.clearTimeout(unloadTimerRef.current);
          }
          unloadTimerRef.current = window.setTimeout(() => {
            unloadTimerRef.current = null;
            if (!isPinnedRef.current) {
              setMounted(false);
            }
          }, UNLOAD_GRACE_MS);
        }
      });
    }, [entry.id, mountDelayMs, subscribeSlotVisibility]);

    useEffect(() => clearTimers, []);

    const paddedId = String(entry.id).padStart(entry.id >= 100 ? 3 : 2, '0');
    const shimmerDelayMs = computeSkeletonWaveDelayMs(index, safeCols, 68);
    const variant = SKELETON_VARIANTS[entry.id % SKELETON_VARIANTS.length];

    return (
      <div
        ref={slotRef}
        className={`cell-slot${mounted ? ' is-mounted' : ' is-skeleton'}`}
        data-specimen-id={entry.id}
        data-loaded={mounted ? 'true' : 'false'}
      >
        {mounted ? (
          <div className="cell-live-mount">
            <Component />
          </div>
        ) : (
          <div
            className="cell cell-skeleton"
            data-testid={`cell-${String(entry.id).padStart(2, '0')}`}
            aria-label={`${paddedId} ${entry.label}`}
            aria-busy="true"
            style={{ '--shimmer-delay': `${shimmerDelayMs}ms` } as React.CSSProperties}
          >
            <div className="cell-top">
              <span className="cell-id skel-id">{paddedId}</span>
              <span className="skel-dot skel-shimmer" aria-hidden="true" />
            </div>

            <div className={`cell-stage skel-stage skel-v-${variant}`} aria-hidden="true">
              {variant === 'counter' && (
                <div className="skel-counter">
                  <span className="skel-block skel-num skel-shimmer" />
                  <span className="skel-block skel-bar skel-shimmer" />
                </div>
              )}
              {variant === 'ring' && (
                <div className="skel-ring skel-shimmer">
                  <span className="skel-ring-inner" />
                </div>
              )}
              {variant === 'bars' && (
                <div className="skel-bars">
                  <span className="skel-block skel-col skel-col-1 skel-shimmer" />
                  <span className="skel-block skel-col skel-col-2 skel-shimmer" />
                  <span className="skel-block skel-col skel-col-3 skel-shimmer" />
                  <span className="skel-block skel-col skel-col-4 skel-shimmer" />
                </div>
              )}
              {variant === 'dial' && (
                <div className="skel-dial">
                  <span className="skel-block skel-arc skel-shimmer" />
                  <span className="skel-block skel-cap skel-shimmer" />
                </div>
              )}
            </div>

            <div className="cell-label skel-label-text">{entry.label}</div>
          </div>
        )}
      </div>
    );
  }
);

SpecimenViewportSlot.displayName = 'SpecimenViewportSlot';
