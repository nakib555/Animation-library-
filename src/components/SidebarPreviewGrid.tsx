import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { ArrowUpRight } from 'lucide-react';
import { SpecimenCatalogEntry } from '../data/specimenCatalog';
import { CELL_REGISTRY } from '../data/cellRegistry';
import { SpecimenPreviewScope } from '../context/SpecimenContext';
import { chunkEntriesIntoRows } from '../utils/numberMotion';

const PREVIEW_ROW_ESTIMATE_PX = 168;
const PREVIEW_ROW_GAP_PX = 8;
const PREVIEW_OVERSCAN_ROWS = 2;

interface SidebarPreviewGridProps {
  entries: SpecimenCatalogEntry[];
  searchQuery: string;
  categoryNameMap: Readonly<Record<string, string>>;
  highlightIdx: number;
  activeJumpId: number | null;
  isActiveTab: boolean;
  onHighlight: (idx: number) => void;
  onJump: (id: number) => void;
  onClearSearch: () => void;
  onPickExample: (query: string) => void;
}

const EXAMPLE_QUERIES = ['#42', '100–120', 'orbit', 'wave'] as const;

function highlightMatch(text: string, rawQuery: string): React.ReactNode {
  const cleaned = rawQuery.trim().replace(/^#/, '').trim();
  if (!cleaned) return text;
  const escaped = cleaned.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const tokens = escaped.split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return text;
  const regex = new RegExp(`(${tokens.join('|')})`, 'gi');
  const parts = text.split(regex);
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="search-hl">
        {part}
      </mark>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

interface PreviewTileProps {
  entry: SpecimenCatalogEntry;
  index: number;
  isSingle: boolean;
  isActive: boolean;
  isCurrent: boolean;
  searchQuery: string;
  categoryName: string;
  onHighlight: (idx: number) => void;
  onJump: (id: number) => void;
}

const PreviewTile: React.FC<PreviewTileProps> = React.memo(
  ({
    entry,
    index,
    isSingle,
    isActive,
    isCurrent,
    searchQuery,
    categoryName,
    onHighlight,
    onJump
  }) => {
    const setInertRef = useCallback((el: HTMLDivElement | null) => {
      if (el) {
        el.setAttribute('inert', '');
      }
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onJump(entry.id);
      }
    };

    const Component = CELL_REGISTRY[entry.id];

    return (
      <div
        role="option"
        tabIndex={0}
        aria-selected={isActive}
        aria-label={`#${entry.paddedId} ${entry.label}, ${categoryName}`}
        className={`preview-tile${isSingle ? ' is-single' : ''}${isActive ? ' is-highlighted' : ''}${isCurrent ? ' is-current' : ''}`}
        data-preview-id={entry.id}
        data-current={isCurrent ? 'true' : undefined}
        data-preview-loaded="true"
        onMouseEnter={() => onHighlight(index)}
        onFocus={() => onHighlight(index)}
        onClick={() => onJump(entry.id)}
        onKeyDown={handleKeyDown}
      >
        <div ref={setInertRef} className="preview-tile-stage is-live" aria-hidden="true">
          {Component && (
            <div className="preview-tile-scale">
              <Component />
            </div>
          )}
        </div>

        <div className="preview-tile-meta">
          <div className="preview-tile-top">
            <span className="preview-tile-id">#{entry.paddedId}</span>
            <ArrowUpRight size={11} className="preview-tile-arrow" aria-hidden="true" />
          </div>
          <span className="preview-tile-label">{highlightMatch(entry.label, searchQuery)}</span>
          <span className="preview-tile-cat">{categoryName}</span>
        </div>
      </div>
    );
  }
);

PreviewTile.displayName = 'PreviewTile';

export const SidebarPreviewGrid: React.FC<SidebarPreviewGridProps> = ({
  entries,
  searchQuery,
  categoryNameMap,
  highlightIdx,
  activeJumpId,
  isActiveTab,
  onHighlight,
  onJump,
  onClearSearch,
  onPickExample
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const isSingle = entries.length === 1;
  const cols = isSingle ? 1 : 2;

  const rows = useMemo(() => chunkEntriesIntoRows(entries, cols), [entries, cols]);

  const rowVirtualizer = useVirtualizer({
    count: isActiveTab ? rows.length : 0,
    getScrollElement: () => scrollRef.current,
    estimateSize: () => PREVIEW_ROW_ESTIMATE_PX,
    overscan: PREVIEW_OVERSCAN_ROWS,
    getItemKey: rowIndex => `${cols}-${rowIndex}-${rows[rowIndex]?.[0]?.id ?? 'empty'}`
  });

  // Reset scroll position when search query changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [searchQuery]);

  // Keep keyboard-highlighted search result scrolled into view
  useEffect(() => {
    if (!isActiveTab || highlightIdx < 0 || highlightIdx >= entries.length) return;
    const rowIdx = Math.floor(highlightIdx / cols);
    rowVirtualizer.scrollToIndex(rowIdx, { align: 'auto' });
  }, [highlightIdx, cols, entries.length, isActiveTab, rowVirtualizer]);

  if (entries.length === 0) {
    return (
      <div className="search-empty-state" role="status">
        <p className="search-empty-title">No specimen found for “{searchQuery.trim()}”.</p>
        <p className="search-empty-sub">Try a number, range, animation name, or chapter.</p>
        <button
          type="button"
          className="sidebar-reset-link search-empty-reset"
          onClick={onClearSearch}
        >
          Clear search
        </button>
        <div className="search-examples" aria-label="Example searches">
          {EXAMPLE_QUERIES.map(example => (
            <button
              key={example}
              type="button"
              className="search-example-btn"
              onClick={() => onPickExample(example)}
            >
              {example}
            </button>
          ))}
        </div>
      </div>
    );
  }

  const virtualRows = isActiveTab ? rowVirtualizer.getVirtualItems() : [];

  return (
    <div ref={scrollRef} className="preview-grid-scroll" id="sidebar-search-preview">
      <SpecimenPreviewScope>
        <div
          className={`preview-grid-virtual${isSingle ? ' is-single' : ''}`}
          role="listbox"
          aria-label="All matching specimen previews"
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
                className="preview-virtual-row"
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  transform: `translateY(${virtualRow.start}px)`,
                  paddingBottom: isLastRow ? 0 : `${PREVIEW_ROW_GAP_PX}px`
                }}
              >
                <div className={`preview-row-grid${isSingle ? ' is-single' : ''}`}>
                  {row.map((entry, colIdx) => {
                    const flatIdx = virtualRow.index * cols + colIdx;
                    return (
                      <PreviewTile
                        key={entry.id}
                        entry={entry}
                        index={flatIdx}
                        isSingle={isSingle}
                        isActive={flatIdx === highlightIdx}
                        isCurrent={activeJumpId === entry.id}
                        searchQuery={searchQuery}
                        categoryName={categoryNameMap[entry.category] ?? entry.category}
                        onHighlight={onHighlight}
                        onJump={onJump}
                      />
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </SpecimenPreviewScope>
    </div>
  );
};
