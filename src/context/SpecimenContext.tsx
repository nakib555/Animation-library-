import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import { flushSync } from 'react-dom';
import {
  SPECIMEN_CATALOG,
  SPECIMEN_CATEGORIES,
  SpecimenCatalogEntry,
  SpecimenCategoryId
} from '../data/specimenCatalog';
import {
  computeMaxCircleRadius,
  computeObserverMargin,
  filterSpecimenCatalog
} from '../utils/numberMotion';
import { applyDocumentThemeMeta, formatDocumentTitle } from '../utils/documentMeta';

const CATEGORY_NAME_MAP: Readonly<Record<string, string>> = Object.fromEntries(
  SPECIMEN_CATEGORIES.map(c => [c.id, c.name])
);

export type SpeedMultiplier = 1.45 | 1 | 0.65;
export type SpecimenTheme = 'light' | 'dark' | 'christmas';
export type SidebarTab = 'specimen' | 'search';

export interface WaveOrigin {
  x: number;
  y: number;
  maxRadius: number;
  key: number;
}

interface RegisteredCell {
  id: number;
  paused: boolean;
  trigger: (manual: boolean) => void;
}

interface SpecimenContextValue {
  globalRunning: boolean;
  setGlobalRunning: React.Dispatch<React.SetStateAction<boolean>>;
  speedMul: SpeedMultiplier;
  setSpeedMul: (speed: SpeedMultiplier) => void;
  theme: SpecimenTheme;
  setTheme: (nextTheme: SpecimenTheme, origin?: { x: number; y: number }) => void;
  waveOrigin: WaveOrigin;
  colsCount: number;
  isPageHidden: boolean;
  isReducedMotion: boolean;
  searchQuery: string;
  setSearchQuery: React.Dispatch<React.SetStateAction<string>>;
  selectedCategory: SpecimenCategoryId;
  setSelectedCategory: React.Dispatch<React.SetStateAction<SpecimenCategoryId>>;
  filteredEntries: SpecimenCatalogEntry[];
  globalSearchMatches: SpecimenCatalogEntry[];
  categoryNameMap: Readonly<Record<string, string>>;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: React.Dispatch<React.SetStateAction<boolean>>;
  sidebarTab: SidebarTab;
  setSidebarTab: React.Dispatch<React.SetStateAction<SidebarTab>>;
  mobileDrawerOpen: boolean;
  setMobileDrawerOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeJumpId: number | null;
  jumpRequest: { id: number; key: number } | null;
  clearJumpRequest: () => void;
  jumpToCell: (id: number, options?: { preserveSearch?: boolean }) => void;
  resetFilters: () => void;
  registerPulseHandler: (id: number, handler: RegisteredCell) => () => void;
  observeCellElement: (id: number, el: HTMLElement | null) => () => void;
  subscribeCellVisibility: (id: number, cb: (visible: boolean) => void) => () => void;
  notifyCellStep: (id: number) => void;
  pulseAll: () => void;
}

const SpecimenContext = createContext<SpecimenContextValue | null>(null);

export const TOTAL_CELLS = SPECIMEN_CATALOG.length;

function computeColsForWidth(width: number): number {
  if (width <= 540) return 2;
  if (width <= 1080) return 4;
  return 5;
}

interface ViewTransitionLike {
  ready: Promise<void>;
  finished: Promise<void>;
  skipTransition: () => void;
}

export const SpecimenProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [globalRunning, setGlobalRunning] = useState(true);
  const [speedMul, setSpeedMulState] = useState<SpeedMultiplier>(1);
  const [theme, setThemeState] = useState<SpecimenTheme>('light');
  const [searchQuery, setSearchQueryState] = useState('');
  const [selectedCategory, setSelectedCategoryState] = useState<SpecimenCategoryId>('all');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>('specimen');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [activeJumpId, setActiveJumpId] = useState<number | null>(null);
  const [jumpRequest, setJumpRequest] = useState<{ id: number; key: number } | null>(null);

  const [waveOrigin, setWaveOrigin] = useState<WaveOrigin>({
    x: 640,
    y: 80,
    maxRadius: 1200,
    key: 0
  });
  const [ringState, setRingState] = useState<{
    active: boolean;
    x: number;
    y: number;
    radius: number;
    key: number;
  } | null>(null);

  const [colsCount, setColsCount] = useState(() =>
    typeof window !== 'undefined' ? computeColsForWidth(window.innerWidth) : 5
  );
  const [isPageHidden, setIsPageHidden] = useState(
    typeof document !== 'undefined' ? document.hidden : false
  );
  const [isReducedMotion, setIsReducedMotion] = useState(() =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  const registryRef = useRef<Map<number, RegisteredCell>>(new Map());
  const pulseTimersRef = useRef<number[]>([]);
  const waveTimerRef = useRef<number | null>(null);
  const ringTimerRef = useRef<number | null>(null);
  const themeRef = useRef<SpecimenTheme>('light');
  const activeTransitionRef = useRef<ViewTransitionLike | null>(null);
  const isReducedMotionRef = useRef(isReducedMotion);
  isReducedMotionRef.current = isReducedMotion;

  // Shared viewport IntersectionObserver for live cells' autonomous loop gating
  const observerRef = useRef<IntersectionObserver | null>(null);
  const observerMarginActiveRef = useRef<string>('');
  const observedElementsRef = useRef<Map<number, HTMLElement>>(new Map());
  const elToIdRef = useRef<WeakMap<Element, number>>(new WeakMap());
  const visibilityMapRef = useRef<Map<number, boolean>>(new Map());
  const visibilitySubsRef = useRef<Map<number, Set<(visible: boolean) => void>>>(new Map());

  const setSearchQuery: React.Dispatch<React.SetStateAction<string>> = useCallback(val => {
    setActiveJumpId(null);
    setSearchQueryState(val);
  }, []);

  const setSelectedCategory: React.Dispatch<React.SetStateAction<SpecimenCategoryId>> = useCallback(
    val => {
      setActiveJumpId(null);
      setSelectedCategoryState(val);
    },
    []
  );

  const globalSearchMatches = useMemo(
    () => filterSpecimenCatalog(SPECIMEN_CATALOG, searchQuery, 'all', CATEGORY_NAME_MAP),
    [searchQuery]
  );

  const filteredEntries = useMemo(
    () =>
      filterSpecimenCatalog(SPECIMEN_CATALOG, searchQuery, selectedCategory, CATEGORY_NAME_MAP),
    [searchQuery, selectedCategory]
  );

  const observerMargin = computeObserverMargin(colsCount);

  const ensureObserver = useCallback(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      return null;
    }
    if (!observerRef.current || observerMarginActiveRef.current !== observerMargin) {
      observerRef.current?.disconnect();
      observerMarginActiveRef.current = observerMargin;
      const obs = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            const id = elToIdRef.current.get(entry.target);
            if (id === undefined) continue;
            const visible = entry.isIntersecting;
            const prev = visibilityMapRef.current.get(id);
            if (prev !== visible) {
              visibilityMapRef.current.set(id, visible);
              const subs = visibilitySubsRef.current.get(id);
              if (subs) {
                subs.forEach(cb => cb(visible));
              }
            }
          }
        },
        { rootMargin: observerMargin, threshold: 0 }
      );
      observerRef.current = obs;
      observedElementsRef.current.forEach(el => obs.observe(el));
    }
    return observerRef.current;
  }, [observerMargin]);

  useEffect(() => {
    ensureObserver();
  }, [ensureObserver]);

  const observeCellElement = useCallback(
    (id: number, el: HTMLElement | null) => {
      if (!el) return () => {};
      const obs = ensureObserver();
      observedElementsRef.current.set(id, el);
      elToIdRef.current.set(el, id);
      obs?.observe(el);
      return () => {
        observerRef.current?.unobserve(el);
        elToIdRef.current.delete(el);
        if (observedElementsRef.current.get(id) === el) {
          observedElementsRef.current.delete(id);
          visibilityMapRef.current.delete(id);
        }
      };
    },
    [ensureObserver]
  );

  const subscribeCellVisibility = useCallback((id: number, cb: (visible: boolean) => void) => {
    let set = visibilitySubsRef.current.get(id);
    if (!set) {
      set = new Set();
      visibilitySubsRef.current.set(id, set);
    }
    set.add(cb);
    const known = visibilityMapRef.current.get(id);
    if (known !== undefined) {
      cb(known);
    }
    return () => {
      const currentSet = visibilitySubsRef.current.get(id);
      if (currentSet) {
        currentSet.delete(cb);
        if (currentSet.size === 0) {
          visibilitySubsRef.current.delete(id);
        }
      }
    };
  }, []);

  const setSpeedMul = useCallback((speed: SpeedMultiplier) => {
    setSpeedMulState(speed);
  }, []);

  const resetFilters = useCallback(() => {
    setSearchQueryState('');
    setSelectedCategoryState('all');
    setActiveJumpId(null);
    setJumpRequest(null);
  }, []);

  const clearJumpRequest = useCallback(() => {
    setJumpRequest(null);
  }, []);

  const jumpToCell = useCallback((id: number, options?: { preserveSearch?: boolean }) => {
    if (!options?.preserveSearch) {
      setSearchQueryState('');
    }
    setSelectedCategoryState('all');
    setActiveJumpId(id);
    setJumpRequest(prev => ({ id, key: (prev?.key ?? 0) + 1 }));
    setMobileDrawerOpen(false);
  }, []);

  const setTheme = useCallback(
    (nextTheme: SpecimenTheme, origin?: { x: number; y: number }) => {
      if (nextTheme === themeRef.current) return;
      themeRef.current = nextTheme;

      const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
      const vh = typeof window !== 'undefined' ? window.innerHeight : 900;
      const ox = origin ? origin.x : vw * 0.5;
      const oy = origin ? origin.y : 72;
      const maxRadius = computeMaxCircleRadius(ox, oy, vw, vh);

      const reducedMotion =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      // Cancel any in-flight transition cleanly so rapid switches never stall or glitch
      if (activeTransitionRef.current) {
        try {
          activeTransitionRef.current.skipTransition();
        } catch {
          // ignore skipped transition race
        }
        activeTransitionRef.current = null;
      }

      if (waveTimerRef.current !== null) {
        window.clearTimeout(waveTimerRef.current);
        waveTimerRef.current = null;
      }
      if (ringTimerRef.current !== null) {
        window.clearTimeout(ringTimerRef.current);
        ringTimerRef.current = null;
      }

      const applyThemeState = () => {
        flushSync(() => {
          applyDocumentThemeMeta(nextTheme);
          setThemeState(nextTheme);
          setWaveOrigin(prev => ({
            x: ox,
            y: oy,
            maxRadius,
            key: prev.key + 1
          }));
        });
      };

      const docWithVT = document as Document & {
        startViewTransition?: (cb: () => void) => ViewTransitionLike;
      };

      if (!reducedMotion && typeof docWithVT.startViewTransition === 'function') {
        document.documentElement.classList.add('is-theme-vt', 'is-theme-waving');

        let vt: ViewTransitionLike | null = null;
        try {
          vt = docWithVT.startViewTransition(() => {
            applyThemeState();
          });
        } catch {
          document.documentElement.classList.remove('is-theme-vt', 'is-theme-waving');
          applyThemeState();
          return;
        }

        activeTransitionRef.current = vt;

        vt.ready
          .then(() => {
            if (activeTransitionRef.current !== vt) return;
            document.documentElement.animate(
              {
                clipPath: [
                  `circle(0px at ${Math.round(ox)}px ${Math.round(oy)}px)`,
                  `circle(${Math.ceil(maxRadius)}px at ${Math.round(ox)}px ${Math.round(oy)}px)`
                ]
              },
              {
                duration: 580,
                easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
                pseudoElement: '::view-transition-new(root)'
              }
            );
          })
          .catch(() => {
            // Transition was skipped by a newer click; ignore safely
          });

        vt.finished
          .catch(() => {
            // Transition skipped; still clean up classes below
          })
          .finally(() => {
            if (activeTransitionRef.current === vt) {
              activeTransitionRef.current = null;
              document.documentElement.classList.remove('is-theme-vt', 'is-theme-waving');
              setRingState(null);
            }
          });

        // Safety net in case the browser never resolves finished
        waveTimerRef.current = window.setTimeout(() => {
          if (activeTransitionRef.current === vt) {
            activeTransitionRef.current = null;
          }
          document.documentElement.classList.remove('is-theme-vt', 'is-theme-waving');
          setRingState(null);
        }, 720);
        return;
      }

      // Clean fallback for browsers without View Transitions API or reduced motion
      document.documentElement.classList.remove('is-theme-vt');
      applyThemeState();
      if (!reducedMotion) {
        document.documentElement.classList.add('is-theme-waving');
        setRingState(prev => ({
          active: true,
          x: ox,
          y: oy,
          radius: maxRadius,
          key: (prev?.key ?? 0) + 1
        }));
        ringTimerRef.current = window.setTimeout(() => {
          setRingState(null);
        }, 620);
        waveTimerRef.current = window.setTimeout(() => {
          document.documentElement.classList.remove('is-theme-waving');
        }, 620);
      } else {
        setRingState(null);
        document.documentElement.classList.remove('is-theme-waving');
      }
    },
    []
  );

  useEffect(() => {
    applyDocumentThemeMeta(theme);
  }, [theme]);

  useEffect(() => {
    document.title = formatDocumentTitle({
      selectedCategory,
      categoryName: CATEGORY_NAME_MAP[selectedCategory],
      searchQuery
    });
  }, [selectedCategory, searchQuery]);

  useEffect(() => {
    document.documentElement.style.setProperty('--speed', String(speedMul));
  }, [speedMul]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    if (mobileDrawerOpen) {
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }
    return undefined;
  }, [mobileDrawerOpen]);

  useEffect(() => {
    const onResize = () => {
      const w = window.innerWidth;
      setColsCount(computeColsForWidth(w));
      if (w > 1080) {
        setMobileDrawerOpen(false);
      }
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTextInput =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        Boolean(target?.isContentEditable);

      if (e.key === '/' && !isTextInput && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setSidebarTab('search');
        if (window.innerWidth <= 1080) {
          setMobileDrawerOpen(true);
        } else if (sidebarCollapsed) {
          setSidebarCollapsed(false);
        }
        window.requestAnimationFrame(() => {
          const input = document.getElementById('specimen-search-input') as HTMLInputElement | null;
          input?.focus();
          input?.select();
        });
        return;
      }

      if (e.key === 'Escape') {
        if (target?.id === 'specimen-search-input' && searchQuery) {
          e.preventDefault();
          setSearchQuery('');
          return;
        }
        if (mobileDrawerOpen) {
          e.preventDefault();
          setMobileDrawerOpen(false);
          window.requestAnimationFrame(() => {
            document.getElementById('btnSidebarMobile')?.focus();
          });
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileDrawerOpen, sidebarCollapsed, searchQuery, setSearchQuery]);

  useEffect(() => {
    const onVisibility = () => {
      setIsPageHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => setIsReducedMotion(mq.matches);
    onChange();
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  const registerPulseHandler = useCallback((id: number, entry: RegisteredCell) => {
    registryRef.current.set(id, entry);
    return () => {
      registryRef.current.delete(id);
    };
  }, []);

  const notifyCellStep = useCallback((id: number) => {
    if (isReducedMotionRef.current) return;
    const el = observedElementsRef.current.get(id);
    animateReadoutCell(el);
  }, []);

  const pulseAll = useCallback(() => {
    pulseTimersRef.current.forEach(t => window.clearTimeout(t));
    pulseTimersRef.current = [];
    const prioritized = Array.from(registryRef.current.values()).sort((a, b) => {
      const av = visibilityMapRef.current.get(a.id) ? 0 : 1;
      const bv = visibilityMapRef.current.get(b.id) ? 0 : 1;
      return av !== bv ? av - bv : a.id - b.id;
    });
    let visibleIdx = 0;
    prioritized.forEach(entry => {
      const isVisible = Boolean(visibilityMapRef.current.get(entry.id));
      if (!isVisible) return;
      const delay = Math.min(visibleIdx * 22, 650);
      visibleIdx += 1;
      const timer = window.setTimeout(() => {
        const latest = registryRef.current.get(entry.id);
        if (latest && !latest.paused) {
          latest.trigger(true);
        }
      }, delay);
      pulseTimersRef.current.push(timer);
    });
  }, []);

  useEffect(() => {
    return () => {
      pulseTimersRef.current.forEach(t => window.clearTimeout(t));
      if (waveTimerRef.current !== null) window.clearTimeout(waveTimerRef.current);
      if (ringTimerRef.current !== null) window.clearTimeout(ringTimerRef.current);
      activeTransitionRef.current?.skipTransition();
      activeTransitionRef.current = null;
      document.documentElement.classList.remove('is-theme-vt', 'is-theme-waving');
      observerRef.current?.disconnect();
      observerRef.current = null;
    };
  }, []);

  return (
    <SpecimenContext.Provider
      value={{
        globalRunning,
        setGlobalRunning,
        speedMul,
        setSpeedMul,
        theme,
        setTheme,
        waveOrigin,
        colsCount,
        isPageHidden,
        isReducedMotion,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        filteredEntries,
        globalSearchMatches,
        categoryNameMap: CATEGORY_NAME_MAP,
        sidebarCollapsed,
        setSidebarCollapsed,
        sidebarTab,
        setSidebarTab,
        mobileDrawerOpen,
        setMobileDrawerOpen,
        activeJumpId,
        jumpRequest,
        clearJumpRequest,
        jumpToCell,
        resetFilters,
        registerPulseHandler,
        observeCellElement,
        subscribeCellVisibility,
        notifyCellStep,
        pulseAll
      }}
    >
      {children}
      {ringState?.active && (
        <div
          key={ringState.key}
          className="theme-circle-ring"
          aria-hidden="true"
          style={
            {
              left: `${ringState.x}px`,
              top: `${ringState.y}px`,
              width: `${ringState.radius * 2}px`,
              height: `${ringState.radius * 2}px`
            } as React.CSSProperties
          }
        />
      )}
    </SpecimenContext.Provider>
  );
};

const noopUnsubscribe = () => {};
const noopRegister = () => noopUnsubscribe;
const alwaysVisibleSubscribe = (_id: number, cb: (visible: boolean) => void) => {
  cb(true);
  return noopUnsubscribe;
};

const EXCLUDED_READOUT_SELECTOR = [
  '.flip-group',
  '.flip-card',
  '.slot-window',
  '.slot-reel',
  '.odo-box',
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
  '.spec-type-stage',
  '.skew-stage',
  '.wipe-stage',
  '.outline-stage',
  '.woodblock-chop'
].join(', ');

function animateReadoutCell(el: HTMLElement | undefined | null) {
  if (!el || typeof el.animate !== 'function') return;
  if (el.querySelector(EXCLUDED_READOUT_SELECTOR)) return;

  const host =
    (el.querySelector('.fib-wrap, .spec-stack, .spec-row') as HTMLElement | null) ??
    (el.querySelector('.cell-stage-btn') as HTMLElement | null);
  if (!host) return;

  const numEl =
    (host.querySelector('.gauge-val, .spec-readout') as HTMLElement | null) ??
    (el.dataset.readout === 'true' ? (host.firstElementChild as HTMLElement | null) : null);
  if (numEl && typeof numEl.animate === 'function') {
    numEl.getAnimations?.().forEach(anim => anim.cancel());
    numEl.animate(
      [
        { transform: 'translateY(1.5px)', opacity: 0.78 },
        { transform: 'translateY(0)', opacity: 1 }
      ],
      { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    );
  }
}

/**
 * Isolates live sidebar preview miniatures from the main grid's pulse handler
 * registry and viewport visibility map so duplicate cell instances never
 * overwrite or pause their main-grid counterparts.
 */
export const SpecimenPreviewScope: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const parent = useSpecimen();
  const previewElsRef = useRef<Map<number, HTMLElement>>(new Map());
  const reducedRef = useRef(parent.isReducedMotion);
  reducedRef.current = parent.isReducedMotion;

  const observePreviewEl = useCallback((id: number, el: HTMLElement | null) => {
    if (!el) return () => {};
    previewElsRef.current.set(id, el);
    return () => {
      if (previewElsRef.current.get(id) === el) {
        previewElsRef.current.delete(id);
      }
    };
  }, []);

  const notifyPreviewStep = useCallback((id: number) => {
    if (reducedRef.current) return;
    animateReadoutCell(previewElsRef.current.get(id));
  }, []);

  const scopedValue = useMemo<SpecimenContextValue>(
    () => ({
      ...parent,
      registerPulseHandler: noopRegister,
      observeCellElement: observePreviewEl,
      subscribeCellVisibility: alwaysVisibleSubscribe,
      notifyCellStep: notifyPreviewStep
    }),
    [parent, observePreviewEl, notifyPreviewStep]
  );
  return <SpecimenContext.Provider value={scopedValue}>{children}</SpecimenContext.Provider>;
};

export function useSpecimen(): SpecimenContextValue {
  const ctx = useContext(SpecimenContext);
  if (!ctx) {
    throw new Error('useSpecimen must be used within SpecimenProvider');
  }
  return ctx;
}
