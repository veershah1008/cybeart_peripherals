import mouseTempImage from "../assets/mouse-temp.svg";

export function MouseDeviceCard() {
  return (
    <section className="card device-card-panel">
      <div className="device-card-header">
        <div className="device-title-group">
          <h1 className="device-title">Artemis</h1>
          <div className="device-icon-row">
            <span className="device-mini-icon mouse-battery-pill" title="Battery">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="6" y="7" width="12" height="14" rx="2" />
                <line x1="10" y1="3" x2="14" y2="3" />
                <line x1="9" y1="11" x2="15" y2="11" />
                <line x1="9" y1="15" x2="15" y2="15" />
              </svg>
              <span>92%</span>
            </span>

            <span className="device-mini-icon" title="2.4G Wireless">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12.55a11 11 0 0 1 14.08 0" />
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
                <line x1="12" y1="20" x2="12.01" y2="20" />
              </svg>
            </span>

            <span className="device-mini-icon mouse-usb-pill" title="USB">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="7" y="3" width="10" height="18" rx="5" />
                <line x1="12" y1="7" x2="12" y2="10" />
              </svg>
              <span>USB</span>
            </span>
          </div>
        </div>

        <div className="connection-pill">
          <span className="connection-dot" />
          <span>Connected · 2.4G</span>
        </div>
      </div>

      <div className="mouse-preview-stage">
        <div className="mouse-callout-left">
          <div className="mouse-callout-row top">
            <span className="mouse-callout-pill">Left Click</span>
            <span className="mouse-callout-line" />
          </div>
          <div className="mouse-callout-row bottom">
            <span className="mouse-callout-pill">Back</span>
            <span className="mouse-callout-line" />
          </div>
        </div>

        <div className="mouse-image-wrap">
          <img src={mouseTempImage} alt="Artemis Mouse" className="mouse-preview-img" />
        </div>

        <div className="mouse-callout-right">
          <div className="mouse-callout-row top">
            <span className="mouse-callout-line" />
            <span className="mouse-callout-pill">Middle Click</span>
          </div>
          <div className="mouse-callout-row mid">
            <span className="mouse-callout-line" />
            <span className="mouse-callout-pill">Back</span>
          </div>
          <div className="mouse-callout-row bottom">
            <span className="mouse-callout-line" />
            <span className="mouse-callout-pill">Forward</span>
          </div>
        </div>
      </div>

      <div className="device-card-actions">
        <button type="button" className="square-icon-btn" aria-label="Lighting preset">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
          </svg>
        </button>
        <button type="button" className="square-icon-btn" aria-label="Mouse sliders">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <line x1="4" y1="6" x2="20" y2="6" />
            <circle cx="9" cy="6" r="2" />
            <line x1="4" y1="12" x2="20" y2="12" />
            <circle cx="15" cy="12" r="2" />
            <line x1="4" y1="18" x2="20" y2="18" />
            <circle cx="10" cy="18" r="2" />
          </svg>
        </button>
      </div>
    </section>
  );
}
