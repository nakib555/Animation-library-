import React from 'react';
import {
  Menu,
  Moon,
  PanelLeftOpen,
  Pause,
  Play,
  Sun,
  TreePine,
  Zap
} from 'lucide-react';
import {
  SpecimenTheme,
  SpeedMultiplier,
  useSpecimen
} from '../context/SpecimenContext';

const SPEEDS: Array<{ value: SpeedMultiplier; label: string }> = [
  { value: 1.45, label: '0.7x' },
  { value: 1, label: '1x' },
  { value: 0.65, label: '1.5x' }
];

const THEMES: Array<{
  value: SpecimenTheme;
  label: string;
  Icon: React.ComponentType<{ size?: number; 'aria-hidden'?: boolean }>;
}> = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'christmas', label: 'Christmas', Icon: TreePine }
];

export const Toolbar: React.FC = () => {
  const {
    globalRunning,
    setGlobalRunning,
    speedMul,
    setSpeedMul,
    theme,
    setTheme,
    pulseAll,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileDrawerOpen,
    setMobileDrawerOpen
  } = useSpecimen();

  const speedIndex = Math.max(
    0,
    SPEEDS.findIndex(item => item.value === speedMul)
  );
  const themeIndex = Math.max(
    0,
    THEMES.findIndex(item => item.value === theme)
  );

  return (
    <div className="toolbar" role="region" aria-label="Animation and Theme Controls">
      <div className="toolbar-left">
        {sidebarCollapsed && (
          <button
            id="btnSidebarExpand"
            className="btn btn-quiet sidebar-toggle-desktop"
            type="button"
            aria-expanded={false}
            aria-controls="specimen-sidebar"
            onClick={() => {
              setSidebarCollapsed(false);
              window.requestAnimationFrame(() => {
                document.getElementById('btnSidebarCollapse')?.focus();
              });
            }}
          >
            <PanelLeftOpen size={14} aria-hidden="true" />
            <span>Index</span>
          </button>
        )}

        <button
          id="btnSidebarMobile"
          className="btn btn-quiet sidebar-toggle-mobile"
          type="button"
          aria-expanded={mobileDrawerOpen}
          aria-controls="specimen-sidebar"
          aria-label="Open specimen index"
          onClick={() => setMobileDrawerOpen(prev => !prev)}
        >
          <Menu size={14} aria-hidden="true" />
          <span className="btn-label-sm-hide">Index</span>
        </button>

        <button
          id="btnTriggerAll"
          className="btn btn-primary"
          type="button"
          onClick={pulseAll}
          aria-label="Pulse all visible animations"
        >
          <Zap size={13} aria-hidden="true" />
          <span>
            Pulse<span className="btn-label-xs-hide"> All</span>
          </span>
        </button>

        <button
          id="btnGlobalRun"
          className={`btn btn-state${globalRunning ? ' is-running' : ' is-paused'}`}
          type="button"
          aria-pressed={globalRunning}
          aria-label={globalRunning ? 'Pause all animations' : 'Resume all animations'}
          onClick={() => setGlobalRunning(prev => !prev)}
        >
          {globalRunning ? (
            <>
              <Pause size={13} aria-hidden="true" />
              <span className="btn-label-xs-hide">Pause</span>
            </>
          ) : (
            <>
              <Play size={13} aria-hidden="true" />
              <span className="btn-label-xs-hide">Resume</span>
            </>
          )}
        </button>
      </div>

      <div className="toolbar-right">
        <div
          className="seg-control speed-pills"
          role="group"
          aria-label="Animation speed"
          style={{ '--seg-count': SPEEDS.length, '--seg-index': speedIndex } as React.CSSProperties}
        >
          <span className="seg-thumb" aria-hidden="true" />
          {SPEEDS.map(item => (
            <button
              key={item.label}
              type="button"
              className={speedMul === item.value ? 'active' : ''}
              aria-pressed={speedMul === item.value}
              onClick={() => setSpeedMul(item.value)}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="control-divider" aria-hidden="true" />

        <div
          className="seg-control theme-pills"
          role="group"
          aria-label="Color theme"
          style={{ '--seg-count': THEMES.length, '--seg-index': themeIndex } as React.CSSProperties}
        >
          <span className="seg-thumb seg-thumb-theme" aria-hidden="true" />
          {THEMES.map(({ value, label, Icon }) => (
            <button
              key={value}
              type="button"
              data-theme-btn={value}
              className={theme === value ? 'active' : ''}
              aria-pressed={theme === value}
              aria-label={`${label} theme`}
              title={`${label} theme`}
              onClick={e => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = e.clientX > 0 ? e.clientX : rect.left + rect.width * 0.5;
                const y = e.clientY > 0 ? e.clientY : rect.top + rect.height * 0.5;
                setTheme(value, { x, y });
              }}
            >
              <Icon size={13} aria-hidden={true} />
              <span className="theme-btn-label">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
