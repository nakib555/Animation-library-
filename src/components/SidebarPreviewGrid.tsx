import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { SpecimenCatalogEntry } from '../data/specimenCatalog';
import { CELL_REGISTRY } from '../data/cellRegistry';
import { SpecimenPreviewScope } from '../context/SpecimenContext';
import { computeSkeletonWaveDelayMs } from '../utils/numberMotion';

const MOUNT_DELAY_BASE_MS = 85;
const MOUNT_DELAY_STAGGER_MS = 22;
const UNLOAD_GRACE_MS = 150;
const EAGER_TILE_COUNT = 6;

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
  isActiveTab: boolean;
  searchQuery: string;
  categoryName: string;
  eagerMount: boolean;
  observeTile: (id: number, el: HTMLElement | null) => () => void;
  subscribeTile: (id: number, cb: (visible: boolean) => void) => () => void;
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
    isActiveTab,
    searchQuery,
    categoryName,
    eagerMount,
    observeTile,
    subscribeTile,
    onHighlight,
    onJump
  }) => {
    const [mounted, setMounted] = useState<boolean>(isActiveTab && eagerMount);
    const tileRef = useRef<HTMLDivElement | null>(null);
    const mountTimerRef = useRef<number | null>(null);
    const unloadTimerRef = useRef<number | null>(null);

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

    const setInertRef = useCallback((el: HTMLDivElement | null) => {
      if (el) {
        el.setAttribute('inert', '');
      }
    }, []);

    useEffect(() => {
      if (!isActiveTab) {
        clearTimers();
        setMounted(false);
        return () => {};
      }
      return observeTile(entry.id, tileRef.current);
    }, [entry.id, isActiveTab, observeTile]);

    useEffect(() => {
      if (!isActiveTab) return () => {};
      if (eagerMount) {
        setMounted(true);
      }
      return subscribeTile(entry.id, visible => {
        if (visible) {
          if (unloadTimerRef.current !== null) {
            window.clearTimeout(unloadTimerRef.current);
            unloadTimerRef.current = null;
          }
          setMounted(already => {
            if (already) return true;
            if (mountTimerRef.current === null) {
              const delay = MOUNT_DELAY_BASE_MS + (index % 2) * MOUNT_DELAY_STAGGER_MS;
              mountTimerRef.current = window.setTimeout(() => {
                mountTimerRef.current = null;
                setMounted(true);
              }, delay);
            }
            return false;
          });
        } else {
          if (mountTimerRef.current !== null) {
            window.clearTimeout(mountTimerRef.current);
            mountTimerRef.current = null;
          }
          if (unloadTimerRef.current !== null) {
            window.clearTimeout(unloadTimerRef.current);
          }
          unloadTimerRef.current = window.setTimeout(() => {
            unloadTimerRef.current = null;
            setMounted(false);
          }, UNLOAD_GRACE_MS);
        }
      });
    }, [entry.id, index, isActiveTab, eagerMount, subscribeTile]);

    useEffect(() => {
      if (isActive && isActiveTab && tileRef.current) {
        tileRef.current.scrollIntoView({ block: 'nearest' });
      }
    }, [isActive, isActiveTab]);

    useEffect(() => clearTimers, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onJump(entry.id);
      }
    };

    const Component = CELL_REGISTRY[entry.id];
    const shimmerDelayMs = computeSkeletonWaveDelayMs(index, 2, 72);

    return (
      <div
        ref={tileRef}
        role="option"
        tabIndex={0}
        aria-selected={isActive}
        aria-label={`#${entry.paddedId} ${entry.label}, ${categoryName}`}
        className={`preview-tile${isSingle ? ' is-single' : ''}${isActive ? ' is-highlighted' : ''}${isCurrent ? ' is-current' : ''}`}
        data-preview-id={entry.id}
        data-current={isCurrent ? 'true' : undefined}
        data-preview-loaded={mounted ? 'true' : 'false'}
        onMouseEnter={() => onHighlight(index)}
        onFocus={() => onHighlight(index)}
        onClick={() => onJump(entry.id)}
        onKeyDown={handleKeyDown}
      >
        <div
          ref={setInertRef}
          className={`preview-tile-stage${mounted ? ' is-live' : ' is-skeleton'}`}
          aria-hidden="true"
          style={{ '--shimmer-delay': `${shimmerDelayMs}ms` } as React.CSSProperties}
        >
          {mounted && Component ? (
            <div className="preview-tile-scale">
              <Component />
            </div>
          ) : (
            <div className="preview-tile-skel">
              <span className="skel-block preview-tile-skel-num skel-shimmer" />
              <span className="skel-block preview-tile-skel-bar skel-shimmer" />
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
  const observerRef = useRef<IntersectionObserver | null>(null);
  const elToIdRef = useRef<WeakMap<Element, number>>(new WeakMap());
  const observedElsRef = useRef<Map<number, HTMLElement>>(new Map());
  const visMapRef = useRef<Map<number, boolean>>(new Map());
  const subsRef = useRef<Map<number, Set<(visible: boolean) => void>>>(new Map());

  // Reset scroll position when search query changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [searchQuery]);

  const hasEntries = entries.length > 0;

  // Scoped IntersectionObserver bound strictly to the sidebar Search scroll container
  useEffect(() => {
    if (!isActiveTab || !hasEntries || typeof IntersectionObserver === 'undefined') {
      observerRef.current?.disconnect();
      observerRef.current = null;
      return;
    }
    const rootEl = scrollRef.current;
    if (!rootEl) return;

    const obs = new IntersectionObserver(
      obsEntries => {
        for (const item of obsEntries) {
          const id = elToIdRef.current.get(item.target);
          if (id === undefined) continue;
          const visible = item.isIntersecting;
          const prev = visMapRef.current.get(id);
          if (prev !== visible) {
            visMapRef.current.set(id, visible);
            subsRef.current.get(id)?.forEach(cb => cb(visible));
          }
        }
      },
      { root: rootEl, rootMargin: '110px 0px', threshold: 0 }
    );
    observerRef.current = obs;
    observedElsRef.current.forEach(el => obs.observe(el));

    return () => {
      obs.disconnect();
      observerRef.current = null;
    };
  }, [isActiveTab, hasEntries]);

  const observeTile = useCallback((id: number, el: HTMLElement | null) => {
    if (!el) return () => {};
    observedElsRef.current.set(id, el);
    elToIdRef.current.set(el, id);
    observerRef.current?.observe(el);
    return () => {
      observerRef.current?.unobserve(el);
      elToIdRef.current.delete(el);
      if (observedElsRef.current.get(id) === el) {
        observedElsRef.current.delete(id);
        visMapRef.current.delete(id);
      }
    };
  }, []);

  const subscribeTile = useCallback((id: number, cb: (visible: boolean) => void) => {
    let set = subsRef.current.get(id);
    if (!set) {
      set = new Set();
      subsRef.current.set(id, set);
    }
    set.add(cb);
    const known = visMapRef.current.get(id);
    if (known !== undefined) {
      cb(known);
    }
    return () => {
      const curr = subsRef.current.get(id);
      if (curr) {
        curr.delete(cb);
        if (curr.size === 0) subsRef.current.delete(id);
      }
    };
  }, []);

  if (entries.length === 0) {
    return (
      <div className="search-empty-state" role="status">
        <p className="search-empty-title">No specimen found for “{searchQuery.trim()}”.</p>
        <p className="search-empty-sub">Try a number, range, animation name, or chapter.</p>
        <button type="button" className="sidebar-reset-link search-empty-reset" onClick={onClearSearch}>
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

  const isSingle = entries.length === 1;

  return (
    <div ref={scrollRef} className="preview-grid-scroll" id="sidebar-search-preview">
      <SpecimenPreviewScope>
        <div
          className={`preview-grid${isSingle ? ' is-single' : ''}`}
          role="listbox"
          aria-label="All matching specimen previews"
        >
          {entries.map((entry, idx) => (
            <PreviewTile
              key={entry.id}
              entry={entry}
              index={idx}
              isSingle={isSingle}
              isActive={idx === highlightIdx}
              isCurrent={activeJumpId === entry.id}
              isActiveTab={isActiveTab}
              searchQuery={searchQuery}
              categoryName={categoryNameMap[entry.category] ?? entry.category}
              eagerMount={idx < EAGER_TILE_COUNT}
              observeTile={observeTile}
              subscribeTile={subscribeTile}
              onHighlight={onHighlight}
              onJump={onJump}
            />
          ))}
        </div>
      </SpecimenPreviewScope>
    </div>
  );
};
