import { useState } from "react";

type SettingsCardProps = {
  onCheckForUpdates: () => void;
};

export function SettingsCard({ onCheckForUpdates }: SettingsCardProps) {
  const [showAbout, setShowAbout] = useState(false);

  return (
    <section className="card bottom-card settings-card">
      <div className="card-header-row">
        <h2 className="card-heading">Settings</h2>
        <span className="card-chevron" aria-hidden="true">›</span>
      </div>

      {!showAbout ? (
        <div className="settings-list">
          <button type="button" className="settings-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <rect x="6" y="3" width="12" height="18" rx="3" />
              <line x1="12" y1="8" x2="12" y2="12" />
            </svg>
            <span>Device Info</span>
          </button>

          <button type="button" className="settings-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <span>Firmware Update</span>
          </button>

          <button type="button" className="settings-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
              <path d="M3 3v5h5" />
            </svg>
            <span>Reset to Default</span>
          </button>

          <button type="button" className="settings-item" onClick={() => setShowAbout(true)}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="9" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
            <span>About</span>
          </button>
        </div>
      ) : (
        <div className="settings-about-view">
          <div className="settings-about-text">
            <div className="settings-about-title">Cybeart Control Center</div>
            <div className="settings-about-sub">Nighthawk 75</div>
          </div>
          <div className="settings-about-actions">
            <button type="button" className="preset-chip" onClick={onCheckForUpdates}>
              Check for Updates
            </button>
            <button type="button" className="ghost-button" onClick={() => setShowAbout(false)}>
              Back
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
