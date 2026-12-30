import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useWindowVirtualizer } from '@tanstack/react-virtual';
import { CELL_REGISTRY } from '../data/cellRegistry';
import { useSpecimen } from '../context/SpecimenContext';
import {
  chunkEntriesIntoRows,
  estimateGridRowHeight,
  findRowIndexForCellId
} from '../utils/numberMotion';

const GRID_OVERSCAN_ROWS = 2;

export const VirtualizedSpecimenGrid: React.FC = () => {
  const { filteredEntries, colsCount, jumpRequest, clearJumpRequest } = useSpecimen();
  const gridRef = useRef<HTMLElement | null>(null);
  const [scrollMargin, setScrollMargin] = useState(0);
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1440
  );

  const rowMetrics = useMemo(
    () => estimateGridRowHeight(viewportWidth),
    [viewportWidth]
  );

  const rows = useMemo(
    () => chunkEntriesIntoRows(filteredEntries, colsCount),
    [filteredEntries, colsCount]
  );

  useLayoutEffect(() => {
    const updateOffset = () => {
      if (gridRef.current) {
        setScrollMargin(gridRef.current.offsetTop);
      }
      setViewportWidth(window.innerWidth);
    };
    updateOffset();
    window.addEventListener('resize', updateOffset, { passive: true });

    let ro: ResizeObserver | null = null;
    const stickyBar = document.querySelector('.sticky-top-bar');
    if (stickyBar && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        if (gridRef.current) {
          setScrollMargin(gridRef.current.offsetTop);
        }
      });
      ro.observe(stickyBar);
    }

    return () => {
      window.removeEventListener('resize', updateOffset);
      ro?.disconnect();
    };
  }, [filteredEntries.length, colsCount]);

  const rowVirtualizer = useWindowVirtualizer({
    count: rows.length,
    estimateSize: () => rowMetrics.rowHeight,
    overscan: GRID_OVERSCAN_ROWS,
    scrollMargin,
    getItemKey: rowIndex => `${colsCount}-${rowIndex}-${rows[rowIndex]?.[0]?.id ?? 'empty'}`
  });

  // Jump cleanly to any offscreen specimen using the virtualizer's scrollToIndex
  useEffect(() => {
    if (!jumpRequest) return;
    const { id } = jumpRequest;
    const rowIdx = findRowIndexForCellId(rows, id);
    if (rowIdx === -1) return;

    let cancelled = false;
    let rafId = 0;
    let attempts = 0;

    const timer = window.setTimeout(() => {
      if (cancelled) return;
      rowVirtualizer.scrollToIndex(rowIdx, { align: 'center', behavior: 'auto' });

      const refineAndHighlight = () => {
        if (cancelled) return;
        const targetEl = document.querySelector(`[data-specimen-id="${id}"]`) as HTMLElement | null;
        if (!targetEl && attempts < 10) {
          attempts += 1;
          rowVirtualizer.scrollToIndex(rowIdx, { align: 'center', behavior: 'auto' });
          rafId = window.requestAnimationFrame(refineAndHighlight);
          return;
        }
        if (targetEl) {
          const stickyBar = document.querySelector('.sticky-top-bar') as HTMLElement | null;
          const stickyH = stickyBar ? stickyBar.getBoundingClientRect().height : 84;
          const rect = targetEl.getBoundingClientRect();
          const availableCenter = stickyH + (window.innerHeight - stickyH) * 0.45;
          const delta = rect.top + rect.height * 0.5 - availableCenter;
          if (Math.abs(delta) > 12) {
            window.scrollBy({ top: delta, behavior: 'auto' });
          }

          const liveCard = targetEl.querySelector('.cell') as HTMLElement | null;
          if (liveCard && typeof liveCard.animate === 'function') {
            liveCard.animate(
              [
                { boxShadow: '0 0 0 3px var(--accent)', transform: 'scale(1.02)' },
                { boxShadow: 'var(--cell-shadow)', transform: 'scale(1)' }
              ],
              { duration: 860, easing: 'ease-out' }
            );
          }
        }
        clearJumpRequest();
      };

      rafId = window.requestAnimationFrame(refineAndHighlight);
    }, 32);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [jumpRequest, rows, rowVirtualizer, clearJumpRequest]);

  const virtualRows = rowVirtualizer.getVirtualItems();

  return (
    <section
      ref={gridRef}
      className="specimen-grid is-virtualized"
      id="grid"
      aria-label="1,000 Number Motion Boxes"
      data-total-items={filteredEntries.length}
      style={{ height: `${rowVirtualizer.getTotalSize()}px` }}
    >
      {virtualRows.map(virtualRow => {
        const row = rows[virtualRow.index];
        if (!row) return null;
        const isLastRow = virtualRow.index >= rows.length - 1;
        return (
          <div
            key={virtualRow.key}
            data-index={virtualRow.index}
            ref={rowVirtualizer.measureElement}
            className="specimen-virtual-row"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              transform: `translateY(${virtualRow.start - scrollMargin}px)`,
              paddingBottom: isLastRow ? 0 : `${rowMetrics.gap}px`
            }}
          >
            <div className="specimen-row-grid">
              {row.map(entry => {
                const CellComponent = CELL_REGISTRY[entry.id];
                if (!CellComponent) return null;
                return (
                  <div
                    key={entry.id}
                    className="cell-slot is-mounted"
                    data-specimen-id={entry.id}
                    data-loaded="true"
                  >
                    <div className="cell-live-mount">
                      <CellComponent />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </section>
  );
};
