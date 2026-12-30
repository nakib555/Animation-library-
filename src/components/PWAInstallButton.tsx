import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { BrandMark } from './BrandMark';

interface PWAInstallButtonProps {
  variant?: 'header' | 'sidebar';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'sidebar' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  useEffect(() => {
    if (!showIOSGuide) return undefined;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowIOSGuide(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showIOSGuide]);

  // Never show install affordance when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  // Only show in the header when directly installable (Chrome/Edge/Android) or on iOS Safari
  if (variant === 'header' && !isInstallable && !isIOS) {
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      await install();
    } else if (isIOS) {
      setShowIOSGuide(true);
    }
  };

  const modal = showIOSGuide
    ? createPortal(
        <div
          className="pwa-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-ios-title"
          onClick={() => setShowIOSGuide(false)}
        >
          <div className="pwa-modal-card" onClick={e => e.stopPropagation()}>
            <div className="pwa-modal-head">
              <div className="pwa-modal-brand">
                <BrandMark size={38} />
                <div>
                  <h2 id="pwa-ios-title" className="pwa-modal-title">
                    Install 1,000 Ways
                  </h2>
                  <p className="pwa-modal-sub">Add to your Home Screen for offline access</p>
                </div>
              </div>
              <button
                type="button"
                className="sidebar-icon-btn"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Close install instructions"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            <ol className="pwa-ios-steps">
              <li>
                <span className="pwa-step-num">1</span>
                <span>
                  Tap the <strong>Share</strong>{' '}
                  <Share size={13} className="pwa-inline-icon" aria-hidden="true" /> button in Safari’s toolbar.
                </span>
              </li>
              <li>
                <span className="pwa-step-num">2</span>
                <span>
                  Scroll down and tap <strong>Add to Home Screen</strong>.
                </span>
              </li>
              <li>
                <span className="pwa-step-num">3</span>
                <span>
                  Tap <strong>Add</strong> to launch it full-screen like a native app.
                </span>
              </li>
            </ol>

            <button
              type="button"
              className="btn btn-primary pwa-modal-done"
              onClick={() => setShowIOSGuide(false)}
            >
              Got it
            </button>
          </div>
        </div>,
        document.body
      )
    : null;

  if (variant === 'header') {
    return (
      <>
        <button
          type="button"
          className="header-install-link"
          onClick={handleClick}
          aria-label={isIOS && !isInstallable ? 'Install on iOS' : 'Install app'}
        >
          <Download size={13} aria-hidden="true" />
          <span>Install</span>
        </button>
        {modal}
      </>
    );
  }

  // Sidebar footer: interactive install button when supported, omitted if neither installable nor iOS
  if (!isInstallable && !isIOS) {
    return null;
  }

  return (
    <div className="sidebar-pwa-footer">
      <div className="sidebar-pwa-row">
        <BrandMark size={28} />
        <div className="sidebar-pwa-copy">
          <span className="sidebar-pwa-title">1,000 Ways</span>
          <span className="sidebar-pwa-sub">Offline specimen app</span>
        </div>
        <button
          type="button"
          className="btn btn-primary sidebar-pwa-btn"
          onClick={handleClick}
          aria-label={isIOS && !isInstallable ? 'Install on iPhone or iPad' : 'Install app'}
        >
          <Download size={13} aria-hidden="true" />
          <span>{isIOS && !isInstallable ? 'Guide' : 'Install'}</span>
        </button>
      </div>
      {modal}
    </div>
  );
};
